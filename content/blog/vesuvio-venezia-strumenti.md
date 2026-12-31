<!--meta
{
  "slug": "vesuvio-venezia-strumenti",
  "title": "Dal Vesuvio a Venezia in 11 ripetitori, e gli strumenti nati nel gruppo",
  "description": "Un annuncio del nuovo ripetitore sul Vesuvio è arrivato a Venezia: 547 km e 11 ripetitori. Da quella ricezione è nato MeshCore Tratte, che disegna i percorsi su una mappa. Con MeshCore Tools e un nodo che comanda relè, ecco cosa sta costruendo il gruppo.",
  "h1": "Dal Vesuvio a Venezia in 11 ripetitori",
  "lede": "Il 23 dicembre si accende un ripetitore sul Vesuvio. Due giorni dopo un nodo a Venezia sente il suo annuncio, e nel giro di una settimana lo script che ha disegnato quel percorso diventa uno strumento per tutti. Non è l'unico progetto nato nel gruppo.",
  "published": "2026-12-31",
  "updated": "2026-12-31",
  "tags": ["community", "software", "rete"]
}
-->
## Cosa è successo

Il 22 dicembre Pietro, dal Veneto ma in quei giorni a Palermo, chiede nel
gruppo se qualcuno ha già pensato a un ripetitore sul Faito, per collegare la
Sicilia alla Campania. Giuliano risponde che il giorno dopo ne installano uno
sul Vesuvio. Il 23, poco prima delle 13, `IQ8GT-RPT-VESUVIO` è acceso.

Il 25 dicembre alle 23:46 il nodo di Pietro a Venezia riceve un suo annuncio.
In linea d'aria sono **547 km**, attraversati con **11 ripetitori**: Napoli,
T_Rotonda e Monte Calvo in Abruzzo, Ostia, Roma nord, Foligno, Gubbio, Urbino,
un nodo di cui non si conosce la posizione, Monte Cesen e un ultimo
ripetitore nel Veneziano.

Uno degli 11 all'inizio era un mistero: Pietro ne aveva solo il codice,
`5518`. La mattina dopo Fabrizio lo ha trovato
sull'[EU MeshCore Analyzer](https://meshcore-analyzer.eu/): è `IR0FO`, della
sezione ARI di Foligno. Il giorno stesso, sempre passando da Foligno, a
Venezia sono arrivati anche un nodo campano da 545 km e San Marco in Puglia da
494 km.

## Cosa dimostra, e cosa no

È un bel risultato, ma va letto per quello che è: **un annuncio, ricevuto in
una direzione**. Non è una conversazione fra Napoli e Venezia. Un messaggio
diretto deve arrivare e la conferma deve tornare indietro, e con 11
passaggi basta che ne manchi uno.

C'è poi un dettaglio nel firmware. Dalla versione 1.16.0 un ripetitore, con
le impostazioni predefinite, non inoltra più gli annunci che hanno già fatto
8 passaggi (`flood.max.advert`). Questo ne ha fatti 11: almeno gli ultimi tre
ripetitori, quindi, non applicavano quel limite, perché hanno un firmware
precedente o un valore più alto.

Il limite serve a risparmiare aria, come spiegato in
[Un canale per tutti](../aria-condivisa/), e non è un buon motivo per
alzarlo. Riguarda solo gli annunci: per i messaggi in flood il massimo
predefinito resta 64 passaggi. Man mano che la rete si aggiorna, però,
ricezioni come questa diventeranno più rare, anche se i collegamenti radio
sono gli stessi.

## MeshCore Tratte: la cartolina del percorso

[Web app](https://pietromezzaroba.github.io/meshcore-tratte/) ·
[codice](https://github.com/PietroMezzaroba/meshcore-tratte) (MIT)

La mappa del percorso è piaciuta, e in due hanno chiesto come fosse fatta.
Pietro ha risposto: «con un po' di codice e l'aiuto dell'AI». Il 29 dicembre,
poco più di un giorno dopo la richiesta di poterla rifare, lo script era
ripulito e pubblico. Ha due parti.

La **web app** disegna la tratta e la esporta in PNG. Il percorso si può:

- comporre a mano, cercando i ripetitori per nome o per prefisso;
- ricavare dagli hop letti sul nodo, a 1 o 2 byte. Se più ripetitori hanno lo
  stesso prefisso, l'app propone il più coerente con la rotta e si può
  cambiare;
- importare da un file JSON prodotto dallo script.

Le posizioni arrivano dalla mappa ufficiale e si aggiornano una volta al
giorno. Chi non è sulla mappa, come Foligno, si aggiunge a mano; se la
posizione non è nota, il tratto diventa tratteggiato. All'apertura c'è già
l'esempio Vesuvio–Venezia.

Lo **script Python** resta collegato a un companion, via WiFi o USB, e
registra gli annunci ricevuti con il loro percorso. Quando esporta il file
arrotonda la posizione del tuo nodo a circa 1 km.

Un avvertimento, letto nel codice: la prima versione dello script scaricava
anche i messaggi in attesa sul companion senza salvarli, e il firmware li
cancella dalla coda appena vengono letti, quindi **si rischiava di non
ritrovarli nell'app**. Pietro l'ha corretto il 31 dicembre: se usi la versione
del 29, aggiornala.

## MeshCore Tools: fin dove arriva il segnale

[meshcore.sa-robotics.com](https://meshcore.sa-robotics.com/)

Andrea, da Pesaro, non aveva ancora una radio quando ha presentato il suo
servizio: lo ha creato per capire la copertura del segnale. Sono due
strumenti, più una guida per chi comincia:

- **Copertura**: scegli un punto e l'altezza dell'antenna, e la mappa si
  colora dove il segnale dovrebbe arrivare;
- **Percorso**: scegli due punti, fino a 1.200 km di distanza, e il
  pianificatore dice se si sentono direttamente. Altrimenti cerca una catena
  di ripetitori già attivi e propone dove metterne di nuovi.

Il calcolo considera il terreno, gli edifici e la vegetazione di
OpenStreetMap. Il preset già selezionato è EU/UK Narrow, quello che usiamo in
Italia. Senza registrarsi si possono fare 20 simulazioni al giorno. Il sito
è gratuito, ma il codice non è pubblico.

È una stima, e la guida del sito lo dice: riflessioni e fading non sono
modellati, e l'altezza delle antenne esistenti è ipotizzata. Serve a
scegliere dove provare, poi decide la prova sul campo. Per i conti a mano
c'è la nostra pagina sul [link budget](../../link-budget/).

## In lavorazione: un nodo che muove le cose

Un altro membro del gruppo sta lavorando a un firmware MeshCore per XIAO
nRF52 che comanda **relè e motori passo-passo**. L'idea di partenza è
orientare da soli i pannelli solari di un ripetitore. I comandi arrivano dalla
CLI, da un'interfaccia web o da un altro nodo, con un messaggio come
`PASSWORD:RELAY1_ON`.

Il problema sono i pin: il modulo LoRa li occupa quasi tutti. Per ora ne ha
recuperati due disattivando la UART e uno riservato al GPS, e i prossimi
candidati sono i due dell'NFC. Il prototipo funziona, ma è fermo in attesa di
nuove schede. Il codice non è ancora pubblico: quando lo sarà, ne
riparleremo.

## Se stai costruendo qualcosa

Oggi, con l'aiuto dell'AI, uno script nato per curiosità può diventare uno
strumento in un paio di giorni. Va benissimo. Qualche accortezza lo rende
utile anche agli altri:

1. **Pubblica il codice, con una licenza.** È il modo più semplice per
   ricevere correzioni. L'avvertimento sui messaggi qui sopra viene proprio
   dal codice che Pietro ha pubblicato.
2. **Dichiara cosa trasmette.** Uno strumento che ascolta non pesa su
   nessuno. Uno che invia messaggi o annunci consuma aria di tutti.
3. **Attenzione alle posizioni.** Arrotonda quelle di casa, come fa lo script
   di Pietro.
4. **Rispetta i servizi degli altri.** Scarica i dati una volta e
   conservali, e leggi le regole: l'EU MeshCore Analyzer, per esempio, non
   permette la raccolta automatica dal sito.

MeshCore Tratte e MeshCore Tools sono anche nel catalogo
[awesome-meshcore](https://meshcore-ita.github.io/awesome-meshcore/). Se hai
un progetto tuo, raccontalo nel [gruppo Telegram](https://t.me/meshcore_ita)
o [aggiungilo al catalogo](../catalogo-awesome-meshcore/).
