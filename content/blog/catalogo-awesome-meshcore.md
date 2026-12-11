<!--meta
{
  "slug": "catalogo-awesome-meshcore",
  "title": "Awesome MeshCore diventa un catalogo: ricerca, filtri per paese e stelle GitHub",
  "description": "awesome-meshcore passa da un lungo README a un catalogo web: 483 risorse MeshCore cercabili, filtrabili per categoria, piattaforma e paese, con stelle e attività dei repository aggiornate due volte al giorno.",
  "h1": "Awesome MeshCore diventa un catalogo",
  "lede": "Un README di quasi 800 righe non si legge più: si cerca. Le 483 voci di awesome-meshcore ora vivono in un catalogo web con ricerca, filtri per categoria e paese, stelle GitHub e un indicatore di attività per ogni progetto.",
  "published": "2026-12-12",
  "time": "10:00",
  "tags": ["risorse", "software", "contribuire"]
}
-->
## Perché cambiare

Quando abbiamo [presentato awesome-meshcore](../awesome-meshcore/) le voci
erano 160. A ottobre, nel [percorso tra le risorse](../percorso-awesome-meshcore/),
erano 470. Oggi sono **483**, in 12 categorie, con community di **42 paesi**.

Un elenco in Markdown così lungo ha due problemi. Chi lo legge deve
scorrere centinaia di righe per trovare il client giusto per il suo
telefono o il gruppo della sua zona. Chi lo mantiene deve controllare a
mano che una voce non sia duplicata, che sia nella sezione giusta e che il
progetto sia ancora vivo.

Per questo l'elenco ha preso la stessa forma di
[awesome-gpui](https://github.com/zed-industries/awesome-gpui), il catalogo
che il team di Zed usa per i progetti GPUI: un file per progetto e un sito
generato da quei file.

## Il catalogo

Il catalogo è su
[meshcore-ita.github.io/awesome-meshcore](https://meshcore-ita.github.io/awesome-meshcore/).
Ogni progetto è una scheda con nome, descrizione, categoria e i link al
repository e al sito. Sopra le schede ci sono:

- **la ricerca**, che guarda nome, descrizione e gruppo: scrivi «Italy» o
  «T-Deck» e restano solo le voci che ti interessano;
- **il filtro per categoria**: client, librerie, integrazioni e bot,
  dashboard, analisi dei pacchetti, firmware, hardware, mappe, guide,
  community e così via;
- **il filtro per gruppo**, che compare quando scegli una categoria: la
  piattaforma per i client (Android, iOS, desktop, web, terminale), il tipo
  per firmware e hardware, il **paese** per le community;
- **l'ordinamento per stelle o per nome**.

Ogni scelta finisce nell'indirizzo della pagina, quindi si può condividere.
Per esempio, i
[gruppi italiani](https://meshcore-ita.github.io/awesome-meshcore/?category=Communities&subcategory=Italy)
o i
[client Android](https://meshcore-ita.github.io/awesome-meshcore/?category=Clients&subcategory=Android).

## Stelle e attività

Due volte al giorno, alle 08:37 e alle 20:37 UTC, il catalogo viene
ricostruito e per ogni repository GitHub chiede le stelle e la data
dell'ultimo aggiornamento. Accanto alle stelle c'è un pallino:

- **verde** se il repository è stato aggiornato negli ultimi 30 giorni;
- **giallo** se l'ultimo aggiornamento è di 31–90 giorni fa;
- **grigio** se è fermo da più di 90 giorni;
- **vuoto** se il repository è archiviato.

Le stelle dicono quanto è diffuso un progetto, il pallino se qualcuno ci
sta ancora lavorando. Nel [percorso di ottobre](../percorso-awesome-meshcore/)
questo controllo l'avevamo fatto a mano, una voce alla volta: ora lo fa la
build. Per i progetti fuori da GitHub (Codeberg, GitLab, siti) stelle e
pallino non ci sono.

Le app senza sorgente pubblico hanno un'etichetta rossa **Closed source**.
Oggi sono il 2% delle voci: fra queste l'app ufficiale, gratuita ma non
open source.

## Lo stesso stile del sito

Il catalogo usa i colori e i caratteri di questo sito e della
[galleria delle antenne](https://meshcore-ita.github.io/antenne/): fondo
nero, verde per le etichette, Geist per il testo e JetBrains Mono per i
dettagli. Come la galleria, il catalogo non carica nulla da domini esterni:
i font sono ospitati nel repository, e le uniche immagini esterne sono le
icone e gli screenshot dei progetti che li indicano.

## Come aggiungere un progetto

Ogni voce è un piccolo file JSON nella cartella
[`projects/`](https://github.com/meshcore-ita/awesome-meshcore/tree/main/projects).
Questo, per esempio, è il gruppo Telegram di MeshCore ITA:

```json
{
  "name": "MeshCore ITA Telegram group",
  "category": "Communities",
  "subcategory": "Italy",
  "description": "Public group, per-region topics.",
  "website_url": "https://t.me/meshcore_ita"
}
```

Per proporre un progetto basta copiare un file esistente, cambiare i campi
e aprire una pull request. A ogni pull request un controllo automatico
verifica che il file rispetti lo
[schema](https://github.com/meshcore-ita/awesome-meshcore/blob/main/projects.schema.json):
categoria valida, almeno un link, solo indirizzi `https://`, nessun URL già
presente in un'altra voce. Una volta alla settimana un altro controllo
cerca i link morti in tutte le schede.

Le regole sono le stesse di prima: la risorsa deve riguardare MeshCore,
funzionare ed essere mantenuta. Le trovi nella
[guida per contribuire](https://github.com/meshcore-ita/awesome-meshcore/blob/main/CONTRIBUTING.md),
in inglese come il resto del catalogo.

## Manca qualcosa?

Se il tuo progetto, il tuo repeater o il gruppo della tua città non c'è,
apri una pull request o una issue sul
[repository](https://github.com/meshcore-ita/awesome-meshcore), oppure
scrivici nel gruppo Telegram [MeshCore ITA](https://t.me/meshcore_ita).
