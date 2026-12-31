#!/usr/bin/env node
// Runtime del bot Telegram di MeshCore ITA: long polling, zero dipendenze.
// Token: TELEGRAM_BOT_TOKEN (env) oppure TELEGRAM_BOT_TOKEN_FILE (percorso a un file).
// Opzionale: TELEGRAM_CHAT_ID per rispondere solo in quel gruppo.
// Opzionale: TELEGRAM_HELP_TOPIC_ID per cambiare il topic in cui il bot risponde
// (default: 17, "Supporto e troubleshooting"); altrove rimanda a quel topic. In
// chat privata risponde sempre.

import { readFileSync } from 'node:fs';
import process from 'node:process';
import { setTimeout as delay } from 'node:timers/promises';
import { HELP_TEXT, REDIRECT_TEXT, REPLIES } from './content.mjs';
import { DEFAULT_HELP_TOPIC_ID, isAllowedChat, isAllowedThread, isHelpCommand, parseCommand, replyTarget, sendWithRetry } from './routing.mjs';

const COMMANDS = new Set(Object.keys(REPLIES));

function readTokenFile(path) {
  try {
    return readFileSync(path, 'utf8').trim();
  } catch (err) {
    console.error(`Impossibile leggere il token da "${path}": ${err.message}`);
    process.exit(1);
  }
}

function getToken() {
  const envToken = process.env.TELEGRAM_BOT_TOKEN;
  if (envToken && envToken.trim()) return envToken.trim();

  const tokenFile = process.env.TELEGRAM_BOT_TOKEN_FILE;
  if (tokenFile && tokenFile.trim()) return readTokenFile(tokenFile.trim());

  console.error(
    'Token mancante: imposta TELEGRAM_BOT_TOKEN oppure TELEGRAM_BOT_TOKEN_FILE (percorso a un file con il token).'
  );
  process.exit(1);
}

const TOKEN = getToken();
const API = `https://api.telegram.org/bot${TOKEN}`;
const ALLOWED_CHAT_ID = process.env.TELEGRAM_CHAT_ID ? String(process.env.TELEGRAM_CHAT_ID) : null;
const HELP_TOPIC_ID = Number(process.env.TELEGRAM_HELP_TOPIC_ID ?? DEFAULT_HELP_TOPIC_ID);
// Un update recapitato in ritardo (bot fermo, riavvio, backlog dopo un
// incidente) non deve generare una risposta fuori contesto: oltre questa
// soglia il messaggio viene scartato invece che gestito.
const STALE_MESSAGE_MS = 10 * 60 * 1000;

// Ritorna il risultato Telegram; su risposta non ok solleva, tranne quando il
// chiamante chiede l'esito grezzo (raw) per decidere se ritentare.
async function tg(method, payload, options = {}) {
  const res = await fetch(`${API}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload ?? {}),
    signal: options.signal,
  });
  const data = await res.json().catch(() => ({}));
  if (options.raw) {
    return {
      ok: Boolean(data.ok),
      status: res.status,
      retryAfter: data.parameters && data.parameters.retry_after,
      description: data.description,
    };
  }
  if (!data.ok) {
    throw new Error(`${method} fallita: ${data.description ?? res.status}`);
  }
  return data.result;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function handleMessage(message) {
  if (!isAllowedChat(message, ALLOWED_CHAT_ID)) return;
  const chatId = message.chat && message.chat.id;

  const cmd = isHelpCommand(message) ? 'help' : parseCommand(message.text, COMMANDS);
  if (!cmd) return;

  // Fuori dal topic di supporto il bot rimanda soltanto a quel topic. Il thread
  // finisce nei log, così si ricava l'id giusto se i topic vengono ricreati.
  const inThread = isAllowedThread(message, HELP_TOPIC_ID);
  if (!inThread) {
    console.log(
      `${new Date().toISOString()} /${cmd} rimandato al supporto chat=${chatId} thread=${message.message_thread_id ?? 'none'}`
    );
  }

  const payload = {
    chat_id: chatId,
    text: !inThread ? REDIRECT_TEXT : cmd === 'help' ? HELP_TEXT : REPLIES[cmd],
    parse_mode: 'HTML',
    link_preview_options: { is_disabled: true },
  };
  if (!inThread) Object.assign(payload, replyTarget(message));
  else if (message.message_thread_id) payload.message_thread_id = message.message_thread_id;

  const user = message.from && message.from.username
    ? `@${message.from.username}`
    : String((message.from && message.from.id) ?? 'sconosciuto');

  // Un 429 o un 5xx transitorio non deve far perdere la risposta: l'update è
  // già stato consumato e Telegram non lo riproporrà.
  const sent = await sendWithRetry(() => tg('sendMessage', payload, { raw: true }), { sleep });
  if (!sent.ok) {
    console.error(`${new Date().toISOString()} /${cmd} NON inviato chat=${chatId} user=${user}: ${sent.error}`);
    return;
  }
  console.log(`${new Date().toISOString()} /${cmd} chat=${chatId} user=${user}`);
}

let running = true;
let offset = 0;
let abortController = new AbortController();

async function pollLoop() {
  let backoff = 3000;
  while (running) {
    let updates;
    try {
      updates = await tg(
        'getUpdates',
        { offset, timeout: 30, allowed_updates: ['message'] },
        { signal: abortController.signal }
      );
      backoff = 3000;
    } catch (err) {
      if (err.name === 'AbortError' || !running) break;
      console.error(`${new Date().toISOString()} errore getUpdates: ${err.message}`);
      try {
        // Abortabile: allo shutdown non si aspetta il backoff residuo.
        await delay(backoff, undefined, { signal: abortController.signal });
      } catch (sleepErr) {
        if (sleepErr.name === 'AbortError' || !running) break;
        throw sleepErr;
      }
      backoff = Math.min(backoff * 2, 60000);
      continue;
    }

    for (const update of updates) {
      offset = update.update_id + 1;
      if (!update.message) continue;
      // Un update di un messaggio troppo vecchio (bot rimasto fermo a lungo)
      // non va gestito: risponderebbe fuori contesto molto tempo dopo.
      if (typeof update.message.date === 'number' && Date.now() - update.message.date * 1000 > STALE_MESSAGE_MS) {
        console.log(`${new Date().toISOString()} messaggio scartato (troppo vecchio) chat=${update.message.chat?.id}`);
        continue;
      }
      try {
        await handleMessage(update.message);
      } catch (err) {
        console.error(`${new Date().toISOString()} errore gestione messaggio: ${err.message}`);
      }
    }
  }
  console.log(`${new Date().toISOString()} loop di polling terminato`);
  // Conferma a Telegram l'ultimo offset gestito, così i messaggi già
  // processati non vengono riconsegnati al prossimo avvio: best-effort, non
  // deve bloccare né far fallire lo shutdown.
  try {
    await tg('getUpdates', { offset, timeout: 0, limit: 1 });
  } catch (err) {
    console.error(`${new Date().toISOString()} conferma offset finale fallita: ${err.message}`);
  }
}

function shutdown(signal) {
  console.log(`${new Date().toISOString()} ricevuto ${signal}, arresto in corso...`);
  running = false;
  abortController.abort();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

console.log(`${new Date().toISOString()} meshcore-ita-bot avviato, comandi: ${[...COMMANDS].join(', ')}`);
pollLoop();
