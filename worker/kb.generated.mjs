// File generato automaticamente da build.mjs — NON modificare a mano.
// Per rigenerare: node build.mjs
//
// Frammenti (sezioni <h2>/<h3> e domande FAQ) delle pagine content/*.html,
// usati da worker/worker.mjs come base di conoscenza aggiuntiva per le
// risposte generate dal modello AI del bot Telegram.
export const KB_CHUNKS = [
  {
    "id": "guida--cosa-serve",
    "page": "Guida",
    "title": "Cosa serve",
    "url": "https://meshcore-ita.github.io/guida/#cosa-serve",
    "text": "Per configurare il primo nodo MeshCore servono tre cose: una board LoRa compatibile, un cavo USB dati funzionante (non solo di ricarica) e uno smartphone o un computer con un browser aggiornato. Non serve installare nessuna toolchain: il flash del firmware si fa interamente dal browser tramite il web flasher ufficiale. Questa guida copre l'intero percorso, dalla scelta della board al primo scambio di messaggi sulla mesh italiana. In circa mezz'ora, dal primo collegamento USB al primo messaggio ricevuto, puoi avere un nodo companion funzionante e allineato alla mesh italiana; se scegli di configurare anche un repeater o un room server, i passaggi iniziali di flash e accoppiamento restano gli…"
  },
  {
    "id": "guida--dal-firmware-al-primo-advert",
    "page": "Guida",
    "title": "Dal firmware al primo advert",
    "url": "https://meshcore-ita.github.io/guida/#dal-firmware-al-primo-advert",
    "text": "Otto passaggi, in ordine, per portare un nodo nuovo sulla mesh italiana."
  },
  {
    "id": "guida--scegli-la-board",
    "page": "Guida",
    "title": "Scegli la board",
    "url": "https://meshcore-ita.github.io/guida/#scegli-la-board",
    "text": "Procurati una board LoRa supportata. Per una panoramica completa dei modelli e delle differenze tra chip ESP32 e nRF52 consulta la guida hardware alle board LoRa compatibili con MeshCore ; l'elenco sempre aggiornato delle board supportate è comunque sul web flasher."
  },
  {
    "id": "guida--flasha-il-firmware-companion",
    "page": "Guida",
    "title": "Flasha il firmware Companion",
    "url": "https://meshcore-ita.github.io/guida/#flasha-il-firmware-companion",
    "text": "Collega la board al computer via USB e apri flasher.meshcore.io ↗ da un browser desktop con supporto Web Serial (Chrome, Edge o altri basati su Chromium, oppure Firefox 151 o successivo). Seleziona la board dall'elenco e installa il firmware Companion. Su Linux, se il flasher non vede la porta seriale, è quasi sempre un problema di permessi: dai i permessi con sudo setfacl -m u:$USER:rw /dev/ttyUSB0 (adatta il device path al tuo caso, ad esempio /dev/ttyACM0 ) e ricarica la pagina. Se il problema persiste, consulta la pagina soluzioni ai problemi più comuni di MeshCore ."
  },
  {
    "id": "guida--installa-l-app-o-usa-il-client-web",
    "page": "Guida",
    "title": "Installa l'app o usa il client web",
    "url": "https://meshcore-ita.github.io/guida/#installa-l-app-o-usa-il-client-web",
    "text": "Su Android o iOS installa l'app MeshCore dallo store del tuo dispositivo. In alternativa, senza installare nulla, puoi usare il client web su app.meshcore.nz ↗ , che funziona anche da computer collegando il nodo via USB."
  },
  {
    "id": "guida--accoppia-il-nodo",
    "page": "Guida",
    "title": "Accoppia il nodo",
    "url": "https://meshcore-ita.github.io/guida/#accoppia-il-nodo",
    "text": "Dall'app cerca il nodo via Bluetooth (companion BLE) e accoppialo inserendo il PIN: sulle board con schermo è casuale e compare sul display, su quelle senza schermo il default è 123456 . Se preferisci non usare il Bluetooth, o se il firmware installato è la variante \"USB-only\", collega il nodo via cavo USB: l'app Android e il client web supportano la connessione seriale (l'app iOS si collega via Bluetooth)."
  },
  {
    "id": "guida--imposta-il-preset-radio-italiano",
    "page": "Guida",
    "title": "Imposta il preset radio italiano",
    "url": "https://meshcore-ita.github.io/guida/#imposta-il-preset-radio-italiano",
    "text": "Dal client, entra nelle impostazioni radio e scegli il preset EU/UK (Narrow) , che corrisponde a 869.618 MHz · BW 62.5 kHz · SF8 · CR8 . Da riga di comando, via seriale o da un client admin, lo stesso risultato si ottiene con set radio 869.618,62.5,8,8 seguito da reboot . Tutti i dettagli, incluso perché il vecchio preset è deprecato, sono nella pagina dedicata al preset radio italiano per MeshCore ."
  },
  {
    "id": "guida--scegli-il-nome-del-nodo",
    "page": "Guida",
    "title": "Scegli il nome del nodo",
    "url": "https://meshcore-ita.github.io/guida/#scegli-il-nome-del-nodo",
    "text": "Assegna un nome riconoscibile: la convenzione usata dalla community italiana è IT-<citta>-NN per un companion, IT-<citta>-RPT-NN per un repeater e IT-<citta>-ROOM-NN per un room server (esempio: IT-TORINO-RPT-01 ). Da riga di comando si imposta con set name <nome> ; l'elenco completo dei comandi disponibili è nella pagina comandi CLI per amministrare un nodo MeshCore ."
  },
  {
    "id": "guida--invia-il-primo-advert-e-verifica-i-contatti",
    "page": "Guida",
    "title": "Invia il primo advert e verifica i contatti",
    "url": "https://meshcore-ita.github.io/guida/#invia-il-primo-advert-e-verifica-i-contatti",
    "text": "Dopo aver riavviato il nodo con il nuovo preset, invia un advert dal client (su un repeater o room server c'è anche il comando CLI advert ) e chiedi a un altro membro della community di verificare che il tuo nodo compaia tra i suoi contatti. Se non succede, il problema quasi sempre è un preset radio non allineato: la pagina soluzioni ai problemi più comuni di MeshCore copre anche questo caso."
  },
  {
    "id": "guida--presentati-nel-gruppo-telegram",
    "page": "Guida",
    "title": "Presentati nel gruppo Telegram",
    "url": "https://meshcore-ita.github.io/guida/#presentati-nel-gruppo-telegram",
    "text": "Unisciti al gruppo Telegram MeshCore ITA ↗ , pubblico e senza bisogno di invito, e presenta il tuo nodo nel topic dedicato ai nuovi membri o in quello della tua regione. Per dubbi non coperti da questa guida, la pagina domande frequenti su MeshCore in italiano raccoglie le domande più comuni della community. Dopo il primo nodo"
  },
  {
    "id": "guida--companion-repeater-o-room-server",
    "page": "Guida",
    "title": "Companion, repeater o room server?",
    "url": "https://meshcore-ita.github.io/guida/#companion-repeater-o-room-server",
    "text": "Il ruolo di un nodo dipende solo da come lo configuri, non dall'hardware."
  },
  {
    "id": "guida--companion",
    "page": "Guida",
    "title": "Companion",
    "url": "https://meshcore-ita.github.io/guida/#companion",
    "text": "Il client collegato via BLE o USB tramite app mobile o interfaccia web, quello configurato in questa guida. Di default non ripete i pacchetti degli altri nodi: serve per leggere e inviare messaggi, ed è il ruolo giusto per iniziare finché non hai familiarità con la mesh e con il preset radio condiviso."
  },
  {
    "id": "guida--repeater-e-room-server",
    "page": "Guida",
    "title": "Repeater e room server",
    "url": "https://meshcore-ita.github.io/guida/#repeater-e-room-server",
    "text": "Un repeater estende la copertura della mesh inoltrando i pacchetti sui percorsi appresi dal routing ibrido; un room server conserva gli ultimi 32 messaggi e invia a ogni utente quelli non ancora letti, come una bacheca in stile BBS. Entrambi i ruoli danno il meglio se restano sempre accesi e raggiungibili, con lo stesso preset radio e lo stesso firmware aggiornato del resto della mesh."
  },
  {
    "id": "preset-radio--il-preset-radio-e-obbligatorio-per-usare-meshcore-in-italia",
    "page": "Preset radio",
    "title": "Il preset radio è obbligatorio per usare MeshCore in Italia?",
    "url": "https://meshcore-ita.github.io/preset-radio/#il-preset-radio-e-obbligatorio-per-usare-meshcore-in-italia",
    "text": "Non è obbligatorio dal punto di vista tecnico: puoi impostare qualsiasi frequenza e parametri consentiti dalla normativa. È però fortemente raccomandato, perché è l'unico modo per sentire e farsi sentire dagli altri nodi della mesh italiana: due nodi con preset diversi semplicemente non si vedono."
  },
  {
    "id": "preset-radio--perche-il-vecchio-preset-869-525-mhz-e-deprecato",
    "page": "Preset radio",
    "title": "Perché il vecchio preset 869.525 MHz è deprecato?",
    "url": "https://meshcore-ita.github.io/preset-radio/#perche-il-vecchio-preset-869-525-mhz-e-deprecato",
    "text": "Il vecchio preset EU/UK (869.525 MHz, SF11, BW 250 kHz, CR5) è oggi etichettato come Deprecato nell'elenco ufficiale dei preset del client MeshCore. La community internazionale è passata a un preset narrow, con banda più stretta e spreading factor più basso, per una migliore interoperabilità: per l'Italia il preset attuale è 869.618 MHz, BW 62.5 kHz, SF8, CR8, corrispondente a EU/UK (Narrow) nel client."
  },
  {
    "id": "preset-radio--cosa-succede-se-resto-sul-preset-vecchio",
    "page": "Preset radio",
    "title": "Cosa succede se resto sul preset vecchio?",
    "url": "https://meshcore-ita.github.io/preset-radio/#cosa-succede-se-resto-sul-preset-vecchio",
    "text": "Un nodo rimasto sul preset deprecato non riceve né trasmette pacchetti verso i nodi allineati al preset attuale: frequenza, banda e spreading factor devono coincidere esattamente perché due radio LoRa si sentano. Il nodo resta isolato dalla mesh italiana finché non viene riallineato."
  },
  {
    "id": "preset-radio--serve-una-licenza-radioamatoriale-per-usare-questo-preset",
    "page": "Preset radio",
    "title": "Serve una licenza radioamatoriale per usare questo preset?",
    "url": "https://meshcore-ita.github.io/preset-radio/#serve-una-licenza-radioamatoriale-per-usare-questo-preset",
    "text": "No. Entro i limiti di potenza, ERP e duty cycle della sub-banda 869.4-869.65 MHz previsti da ETSI EN 300 220 e dal Piano Nazionale di Ripartizione delle Frequenze, l'uso è libero e non richiede licenza. La responsabilità del rispetto di questi limiti resta comunque dell'operatore del nodo."
  },
  {
    "id": "preset-radio--i-parametri-condivisi-dalla-community-italiana",
    "page": "Preset radio",
    "title": "I parametri condivisi dalla community italiana",
    "url": "https://meshcore-ita.github.io/preset-radio/#i-parametri-condivisi-dalla-community-italiana",
    "text": "Una radio LoRa sente solo un'altra radio impostata sugli stessi parametri: frequenza, banda e spreading factor devono coincidere esattamente. Il coding rate viaggia nell'header di ogni pacchetto, quindi il ricevitore lo legge da lì, ma va comunque allineato al preset. Preset radio EU/Italia — EU/UK (Narrow) Parametro Valore Note Frequenza 869.618 MHz Banda occupata 869.587–869.649 MHz Bandwidth 62.5 kHz — Spreading Factor SF8 — Coding Rate CR8 — Potenza max 500 mW ERP Entro la sub-banda 869.4–869.65 MHz Duty cycle 10% Limite di legge: max 6 minuti di trasmissione per ora. Il default del firmware è 50% e il preset non lo cambia: va impostato a mano con set dutycycle 10 Nel client MeshCore…"
  },
  {
    "id": "preset-radio--come-impostarlo",
    "page": "Preset radio",
    "title": "Come impostarlo",
    "url": "https://meshcore-ita.github.io/preset-radio/#come-impostarlo",
    "text": "Il modo più diretto è da riga di comando, via USB seriale o da un client MeshCore autenticato come admin su repeater e room server: Comandi CLI Comando Cosa fa set radio 869.618,62.5,8,8 Imposta frequenza, banda, SF e CR in un colpo solo. Richiede reboot per applicarsi. get radio Legge i parametri radio correnti, per verificare che il preset sia stato applicato. Imposta anche il duty cycle. Il firmware parte dal 50% su tutti i ruoli e né set radio né il preset dell'app lo modificano, mentre la sub-banda 869.4-869.65 MHz ammette al massimo il 10%. Su repeater e room server usa set dutycycle 10 (fw 1.15+; sulle versioni precedenti set af 9 ); sui companion lo stesso comando è disponibile dal…"
  },
  {
    "id": "preset-radio--il-vecchio-preset-e-deprecato",
    "page": "Preset radio",
    "title": "Il vecchio preset è deprecato",
    "url": "https://meshcore-ita.github.io/preset-radio/#il-vecchio-preset-e-deprecato",
    "text": "Il preset precedente — 869.525 MHz , SF11 , BW 250 kHz , CR5 — è oggi etichettato come Deprecato nell'elenco ufficiale dei preset del client MeshCore. La community internazionale è passata a un preset \"narrow\", con banda più stretta e spreading factor più basso, per migliorare l'interoperabilità tra reti nazionali diverse. Chi resta sul preset vecchio non è in errore di configurazione in senso stretto, ma è semplicemente su una frequenza e con parametri che nessun altro nodo italiano ascolta più: frequenza, banda e SF devono coincidere esattamente perché due radio LoRa si sentano, quindi un nodo disallineato resta isolato dalla mesh anche se acceso e funzionante. Se hai un nodo configurato…"
  },
  {
    "id": "preset-radio--cosa-significano-frequenza-banda-sf-e-cr",
    "page": "Preset radio",
    "title": "Cosa significano frequenza, banda, SF e CR",
    "url": "https://meshcore-ita.github.io/preset-radio/#cosa-significano-frequenza-banda-sf-e-cr",
    "text": "Ogni parametro sposta l'equilibrio tra portata, robustezza del segnale e velocità di trasmissione."
  },
  {
    "id": "preset-radio--frequenza-e-banda-bandwidth",
    "page": "Preset radio",
    "title": "Frequenza e banda (bandwidth)",
    "url": "https://meshcore-ita.github.io/preset-radio/#frequenza-e-banda-bandwidth",
    "text": "La frequenza (869.618 MHz) è il canale su cui i nodi trasmettono e ricevono. La banda (62.5 kHz) è l'ampiezza dello spettro occupato attorno a quella frequenza: una banda più stretta concentra l'energia del segnale, aumentando la sensibilità in ricezione a scapito della velocità dati."
  },
  {
    "id": "preset-radio--spreading-factor-sf",
    "page": "Preset radio",
    "title": "Spreading Factor (SF)",
    "url": "https://meshcore-ita.github.io/preset-radio/#spreading-factor-sf",
    "text": "Determina quanto ogni bit viene \"diffuso\" nel tempo. Uno spreading factor più alto (es. SF11 del preset vecchio) aumenta la portata e la resistenza al rumore, ma allunga il tempo di trasmissione di ogni pacchetto. SF8, usato nel preset attuale, è un compromesso più veloce, adatto a mesh dense con più nodi che condividono lo stesso canale."
  },
  {
    "id": "preset-radio--coding-rate-cr",
    "page": "Preset radio",
    "title": "Coding Rate (CR)",
    "url": "https://meshcore-ita.github.io/preset-radio/#coding-rate-cr",
    "text": "Aggiunge ridondanza al pacchetto per correggere errori di trasmissione dovuti a interferenze o rumore. Un coding rate più alto protegge meglio il pacchetto ma aumenta l'airtime, cioè il tempo che il pacchetto occupa sul canale radio."
  },
  {
    "id": "preset-radio--il-compromesso-airtime-portata",
    "page": "Preset radio",
    "title": "Il compromesso airtime/portata",
    "url": "https://meshcore-ita.github.io/preset-radio/#il-compromesso-airtime-portata",
    "text": "Parametri che favoriscono la portata (SF alto, banda stretta, CR alto) allungano l'airtime di ogni pacchetto, riducendo quanti pacchetti la mesh può scambiare per unità di tempo entro i limiti di duty cycle. Il preset condiviso dalla community è la scelta di compromesso ritenuta migliore per l'uso tipico in Italia: cambiarlo unilateralmente isola il tuo nodo dal resto della rete. Quadro normativo"
  },
  {
    "id": "preset-radio--limiti-di-potenza-e-duty-cycle",
    "page": "Preset radio",
    "title": "Limiti di potenza e duty cycle",
    "url": "https://meshcore-ita.github.io/preset-radio/#limiti-di-potenza-e-duty-cycle",
    "text": "Il preset condiviso opera nella sub-banda 869.4–869.65 MHz , dove la normativa europea (ETSI EN 300 220) e il Piano Nazionale di Ripartizione delle Frequenze consentono l'uso libero, senza licenza, entro precisi limiti: potenza massima 500 mW ERP e duty cycle del 10% , cioè al massimo 6 minuti di trasmissione ogni ora per ogni dispositivo. Il preset da solo non garantisce il rispetto di questi limiti: il duty cycle di default del firmware è 50% e va abbassato con set dutycycle 10 . La responsabilità resta di chi configura e gestisce il nodo, in particolare se si aumenta la potenza di trasmissione oltre i valori di default con il comando set tx . Per i termini tecnici usati in questa pagina…"
  },
  {
    "id": "hardware--una-scelta-ampia-tutta-a-basso-costo",
    "page": "Hardware",
    "title": "Una scelta ampia, tutta a basso costo",
    "url": "https://meshcore-ita.github.io/hardware/#una-scelta-ampia-tutta-a-basso-costo",
    "text": "MeshCore gira su firmware Arduino/PlatformIO open source, portato soprattutto su due famiglie di chip, ESP32 e nRF52 (esistono anche board STM32 e RP2040). La scelta della board dipende dall'uso che vuoi farne, non da vincoli del protocollo. Non esiste una board \"ufficiale\" per MeshCore: il firmware Companion, Repeater e Room Server è compilato per decine di dispositivi LoRa diversi, dalle economiche Heltec ESP32 ai moduli nRF52840 a basso consumo di RAK e Seeed. Questa pagina confronta le board che la community italiana usa più spesso, indicate anche nella guida passo passo per configurare un nodo MeshCore . Qualunque board tu scelga, dopo il primo flash dovrai comunque allinearti al…"
  },
  {
    "id": "hardware--le-board",
    "page": "Hardware",
    "title": "Le board",
    "url": "https://meshcore-ita.github.io/hardware/#le-board",
    "text": "Board LoRa supportate dal firmware MeshCore Board Chip BLE / USB Uso tipico Heltec V3 ESP32-S3 BLE, USB, Wi-Fi Companion o repeater, buon punto di partenza Heltec T114 nRF52840 BLE, USB Repeater da tavolo (con display) o companion Heltec T190 ESP32-S3 BLE, USB Companion con display o repeater (senza firmware precompilato recente: va compilato dai sorgenti) LilyGO T-Deck ESP32-S3 BLE, USB Companion portatile, con tastiera e schermo LilyGO T-Beam ESP32 BLE, USB Companion o repeater, con GPS integrato LilyGO T3S3 ESP32-S3 BLE, USB Repeater compatto o companion RAK4631 / WisBlock nRF52840 BLE, USB (Ethernet opzionale) Repeater o room server per installazioni permanenti Seeed XIAO nRF52840 +…"
  },
  {
    "id": "hardware--esp32-o-nrf52840",
    "page": "Hardware",
    "title": "ESP32 o nRF52840?",
    "url": "https://meshcore-ita.github.io/hardware/#esp32-o-nrf52840",
    "text": "La differenza principale non è la copertura radio, ma il consumo energetico e cosa il chip fa quando il nodo non sta trasmettendo."
  },
  {
    "id": "hardware--consumo-e-autonomia",
    "page": "Hardware",
    "title": "Consumo e autonomia",
    "url": "https://meshcore-ita.github.io/hardware/#consumo-e-autonomia",
    "text": "I chip nRF52840 (Heltec T114, RAK4631, Seeed XIAO) consumano molto meno in idle rispetto a un ESP32, e sono la scelta più comune per un repeater a batteria o pannello solare. Sulle board ESP32 il comando powersaving on aiuta a ridurre il consumo mettendo il nodo in sospensione tra una trasmissione e l'altra, ma resta comunque più alto di un nRF52 equivalente."
  },
  {
    "id": "hardware--connettivita-e-display",
    "page": "Hardware",
    "title": "Connettività e display",
    "url": "https://meshcore-ita.github.io/hardware/#connettivita-e-display",
    "text": "Tutte le board di questa lista supportano sia BLE sia USB per il firmware Companion, e alcune (Heltec V3, Station G2) anche il Wi-Fi per l'app companion o l'aggiornamento OTA. Le board con display integrato (Heltec T114, T190, LilyGO T-Beam, T3S3) mostrano stato radio e contatti senza bisogno di un client collegato; il Seeed XIAO nRF52840 non ha display ed è pensato per installazioni headless. Installazione"
  },
  {
    "id": "hardware--antenne-e-connettori",
    "page": "Hardware",
    "title": "Antenne e connettori",
    "url": "https://meshcore-ita.github.io/hardware/#antenne-e-connettori",
    "text": "La maggior parte delle board monta un connettore SMA o U.FL/IPEX per l'antenna LoRa in sub-banda 868 MHz. Un'antenna esterna correttamente accordata sulla banda 869 MHz incide sulla portata più della potenza di trasmissione: prima di aumentare il tx conviene verificare che l'antenna in dotazione sia adatta all'uso outdoor previsto. Se vuoi autocostruirla, la galleria delle antenne raccoglie modelli simulati a 869.618 MHz con misure, istruzioni e una guida per chi inizia."
  },
  {
    "id": "hardware--alimentazione-e-installazione-outdoor",
    "page": "Hardware",
    "title": "Alimentazione e installazione outdoor",
    "url": "https://meshcore-ita.github.io/hardware/#alimentazione-e-installazione-outdoor",
    "text": "Per un repeater fisso, l'alimentazione tipica è un pannello solare con batteria tampone (LiPo o LiFePO4) collegato alle board nRF52 a basso consumo, oppure alimentazione a rete per installazioni indoor stabili. In esterno serve sempre una custodia con grado di protezione adeguato: né le board né le antenne standard sono impermeabili di fabbrica. Dove comprare"
  },
  {
    "id": "hardware--reperire-l-hardware-in-italia",
    "page": "Hardware",
    "title": "Reperire l'hardware in Italia",
    "url": "https://meshcore-ita.github.io/hardware/#reperire-l-hardware-in-italia",
    "text": "Le board elencate in questa pagina sono prodotti generici, non legati a MeshCore: si trovano tramite i normali canali di vendita di elettronica e componentistica, sia su marketplace internazionali sia tramite rivenditori italiani di elettronica per hobbisti. Non esistono negozi o distributori ufficiali della community MeshCore ITA, e la community non gestisce né consiglia link affiliati: verifica sempre che il venditore indichi chiaramente il modello esatto (ad esempio \"Heltec WiFi LoRa 32 V3\" e non semplicemente \"Heltec LoRa\") prima di acquistare, perché board con nomi simili possono montare chip o moduli radio diversi. Dopo l'acquisto"
  },
  {
    "id": "hardware--prossimi-passi",
    "page": "Hardware",
    "title": "Prossimi passi",
    "url": "https://meshcore-ita.github.io/hardware/#prossimi-passi",
    "text": "Una volta scelta e ricevuta la board, il percorso di configurazione è lo stesso per tutti i modelli: flash del firmware Companion, accoppiamento e impostazione del preset radio, descritti passo passo nella guida passo passo per configurare un nodo MeshCore . Se hai dubbi su comandi specifici per repeater e room server, ad esempio per attivare powersaving o regolare la potenza TX, la pagina comandi CLI per amministrare un nodo MeshCore li elenca tutti. In caso di problemi di flash o accoppiamento, la pagina soluzioni ai problemi più comuni di MeshCore copre i casi più frequenti segnalati dalla community, e il glossario dei termini MeshCore spiega i termini tecnici usati in questa pagina come…"
  },
  {
    "id": "comandi--come-raggiungere-la-console-del-nodo",
    "page": "Comandi",
    "title": "Come raggiungere la console del nodo",
    "url": "https://meshcore-ita.github.io/comandi/#come-raggiungere-la-console-del-nodo",
    "text": "Ogni repeater e room server MeshCore espone una console di comandi testuali, raggiungibile in due modi. Il primo è via USB seriale: colleghi il nodo al computer con un cavo dati (non solo di ricarica) e apri una console seriale, ad esempio il web flasher ufficiale dal browser oppure picocom da terminale su Linux. Questo metodo funziona anche prima di aver mai configurato il nodo, perché non richiede una rete mesh già funzionante. Il secondo è da remoto, tramite un client MeshCore (app o web) già autenticato come amministratore sul nodo target: utile per un repeater o un room server già installato in un punto alto o difficile da raggiungere fisicamente. Da remoto serve la password admin (via…"
  },
  {
    "id": "comandi--nome-e-password-amministrativa",
    "page": "Comandi",
    "title": "Nome e password amministrativa",
    "url": "https://meshcore-ita.github.io/comandi/#nome-e-password-amministrativa",
    "text": "Identità e nome nodo Comando Effetto set name <nome> Cambia il nome del nodo mostrato negli advert e nei contatti degli altri nodi. password <nuova-password> Cambia la password amministrativa della console (default password ). Esempio per un repeater a Torino, seguendo la convenzione di naming della community: set name IT-Torino-RPT-01 . Dopo un cambio nome è buona norma inviare subito un nuovo advert (vedi sotto) così che i nodi vicini aggiornino il contatto. Per la password, scegline una che non condividi con altri servizi: la console non offre un modo per leggerla in chiaro, solo per sovrascriverla. Radio"
  },
  {
    "id": "comandi--preset-potenza-e-diagnostica-radio",
    "page": "Comandi",
    "title": "Preset, potenza e diagnostica radio",
    "url": "https://meshcore-ita.github.io/comandi/#preset-potenza-e-diagnostica-radio",
    "text": "Configurazione e diagnostica radio Comando Effetto get radio / set radio <freq>,<bw>,<sf>,<cr> Legge o imposta frequenza, banda, spreading factor e coding rate in un solo comando. Richiede reboot per applicarsi. get freq / set freq <MHz> Legge o cambia la sola frequenza, senza toccare banda, SF o CR. set freq funziona solo via USB seriale e richiede reboot . get tx / set tx <dbm> Legge o imposta la potenza di trasmissione in dBm (1–22). set lat <lat> / set lon <lon> Imposta la posizione GPS del nodo, usata per la mappa pubblica e per l'advert. advert Invia subito un advert flood, senza aspettare l'intervallo periodico. set flood.advert.interval <ore> Cambia l'intervallo dell'advert flood…"
  },
  {
    "id": "comandi--risparmio-energetico-e-stato-del-nodo",
    "page": "Comandi",
    "title": "Risparmio energetico e stato del nodo",
    "url": "https://meshcore-ita.github.io/comandi/#risparmio-energetico-e-stato-del-nodo",
    "text": "Alimentazione e risparmio Comando Effetto powersaving <on|off> Solo repeater. Attiva o disattiva il risparmio energetico: il nodo dorme tra una trasmissione e l'altra (su ESP32 non prima di 2 minuti dall'avvio). stats-core (solo seriale) Mostra stato batteria, uptime e coda messaggi del nodo. Comando USB seriale, non disponibile da remoto. Su un repeater alimentato a batteria o pannello solare, powersaving on è spesso la prima leva da usare se l'autonomia non basta, insieme a una potenza TX ( set tx ) non più alta del necessario per la copertura richiesta. Se la batteria si scarica comunque troppo in fretta, stats-core aiuta a capire se il problema è di consumo o se il nodo si sta…"
  },
  {
    "id": "comandi--sincronizzazione-dell-ora",
    "page": "Comandi",
    "title": "Sincronizzazione dell'ora",
    "url": "https://meshcore-ita.github.io/comandi/#sincronizzazione-dell-ora",
    "text": "Orologio Comando Effetto time <epoch> Imposta manualmente l'orologio del nodo, utile su board senza GPS o senza fix. L'orologio può solo andare avanti: se è in anticipo usa prima clkreboot , che lo azzera e riavvia. clock sync Sincronizza l'orologio del nodo con quello del dispositivo collegato (companion o client admin). Un orologio sbagliato è una delle cause più comuni per cui un nodo sembra \"sparito\": gli advert non risultano validi e il nodo smette di comparire come recente nei contatti altrui. Su una board con GPS (ad esempio LilyGO T-Beam o T-Deck) con il GPS attivo ( gps on , spento di default sui repeater) il fix corregge l'ora da solo appena disponibile; su una board senza GPS, o…"
  },
  {
    "id": "comandi--riavvio-e-aggiornamento-firmware",
    "page": "Comandi",
    "title": "Riavvio e aggiornamento firmware",
    "url": "https://meshcore-ita.github.io/comandi/#riavvio-e-aggiornamento-firmware",
    "text": "Amministrazione e OTA Comando Effetto reboot Riavvia il nodo: necessario dopo aver cambiato i parametri radio (il nuovo nome ha effetto subito). start ota Avvia l'aggiornamento firmware via OTA (Wi-Fi su ESP32, DFU su nRF52). Su board ESP32 come Heltec V3, start ota apre un hotspot Wi-Fi chiamato \"MeshCore-OTA\": ti colleghi a quell'hotspot dal telefono o dal computer e vai su 192.168.4.1/update per caricare il nuovo firmware (per l'OTA usa sempre il bin \"non-merged\"). Su board nRF52 (RAK4631, Heltec T114, Seeed XIAO) lo stesso comando prepara il nodo, ma il caricamento avviene con l'app nRF DFU dello smartphone. In entrambi i casi non scollegare l'alimentazione del nodo durante il…"
  },
  {
    "id": "comandi--firmware-recenti-path-hash-loop-detect-e-region-scoping",
    "page": "Comandi",
    "title": "Firmware recenti: path hash, loop detect e region scoping",
    "url": "https://meshcore-ita.github.io/comandi/#firmware-recenti-path-hash-loop-detect-e-region-scoping",
    "text": "Path hash e loop detect (firmware 1.14+), region scoping (firmware 1.10+) Comando Effetto set path.hash.mode <0-2> Dimensione dell'ID/hash con cui il repeater si annuncia negli advert: 0 = 1 byte (default, max 64 hop), 1 = 2 byte (max 32 hop), 2 = 3 byte (max 21 hop). Non cambia cosa il repeater inoltra: dalla 1.14 inoltra tutte le dimensioni. set loop.detect <off|minimal|moderate|strict> Scarta i pacchetti flood in cui l'ID del repeater compare già troppe volte nel percorso, per fermare le tempeste di pacchetti causate da firmware difettosi (default minimal sui repeater dal firmware 1.18, off prima). set flood.max.unscoped <hop> Numero massimo di hop per i pacchetti in flood non associati…"
  },
  {
    "id": "problemi--il-metodo-veloce-in-tre-passaggi",
    "page": "Problemi",
    "title": "Il metodo veloce, in tre passaggi",
    "url": "https://meshcore-ita.github.io/problemi/#il-metodo-veloce-in-tre-passaggi",
    "text": "Prima di cercare il caso specifico, verifica questi tre punti: da soli risolvono la maggior parte delle segnalazioni."
  },
  {
    "id": "problemi--controlla-il-preset-radio",
    "page": "Problemi",
    "title": "Controlla il preset radio",
    "url": "https://meshcore-ita.github.io/problemi/#controlla-il-preset-radio",
    "text": "Il motivo più comune per cui due nodi non si sentono è un preset diverso. Lancia get radio da un client admin e confronta il risultato con il preset radio condiviso per l'Italia : deve restituire 869.618,62.5,8,8 ."
  },
  {
    "id": "problemi--controlla-l-orologio",
    "page": "Problemi",
    "title": "Controlla l'orologio",
    "url": "https://meshcore-ita.github.io/problemi/#controlla-l-orologio",
    "text": "Molti nodi \"invisibili\" hanno semplicemente l'ora sbagliata. Sincronizza con clock sync da un client admin, oppure imposta l'epoch manualmente con time <epoch> via seriale."
  },
  {
    "id": "problemi--controlla-i-permessi-usb-solo-linux",
    "page": "Problemi",
    "title": "Controlla i permessi USB (solo Linux)",
    "url": "https://meshcore-ita.github.io/problemi/#controlla-i-permessi-usb-solo-linux",
    "text": "Se il web flasher non vede la board, quasi sempre è un problema di permessi sulla porta seriale: il caso dedicato più sotto spiega il comando esatto da usare. Troubleshooting"
  },
  {
    "id": "problemi--nove-casi-comuni-diagnosi-causa-soluzione",
    "page": "Problemi",
    "title": "Nove casi comuni: diagnosi, causa, soluzione",
    "url": "https://meshcore-ita.github.io/problemi/#nove-casi-comuni-diagnosi-causa-soluzione",
    "text": "Ogni caso segue lo stesso schema: cosa osservi, perché succede, come risolverlo."
  },
  {
    "id": "problemi--il-nodo-non-compare-in-app",
    "page": "Problemi",
    "title": "Il nodo non compare in app",
    "url": "https://meshcore-ita.github.io/problemi/#il-nodo-non-compare-in-app",
    "text": "Diagnosi: il nodo è acceso e nel raggio radio ma non compare nella lista contatti o discover del client. Causa: quasi sempre un problema di orologio: su un T-Deck può mancare il fix GPS o il baud rate GPS è sbagliato, oppure il nodo remoto ha l'ora sbagliata e i suoi advert vengono scartati. Soluzione: da un client admin lancia clock sync per sincronizzare l'orologio del nodo collegato, oppure imposta l'ora manualmente con time <epoch> via seriale; poi lancia advert per forzare un nuovo annuncio."
  },
  {
    "id": "problemi--il-bluetooth-ble-non-si-accoppia",
    "page": "Problemi",
    "title": "Il Bluetooth (BLE) non si accoppia",
    "url": "https://meshcore-ita.github.io/problemi/#il-bluetooth-ble-non-si-accoppia",
    "text": "Diagnosi: il client MeshCore non trova il nodo tra i dispositivi Bluetooth disponibili, oppure il pairing fallisce. Causa: sul nodo è stato flashato il firmware Companion USB-only invece di Companion BLE: solo un companion accetta connessioni Bluetooth, un repeater o un room server non ne aprono mai una. Soluzione: verifica con il web flasher di aver installato il firmware Companion BLE corretto per la tua board; il PIN di pairing di default è 123456 (sulle board con schermo è invece casuale e compare sul display)."
  },
  {
    "id": "problemi--il-web-flasher-non-vede-la-board-linux",
    "page": "Problemi",
    "title": "Il web flasher non vede la board (Linux)",
    "url": "https://meshcore-ita.github.io/problemi/#il-web-flasher-non-vede-la-board-linux",
    "text": "Diagnosi: il browser mostra un errore del tipo “Failed to open serial port” quando provi a collegarti alla board dal web flasher. Causa: su Linux l'utente non ha i permessi di lettura e scrittura sulla porta seriale USB assegnata alla board. Soluzione: assegna i permessi con sudo setfacl -m u:$USER:rw /dev/ttyUSB0 (adatta il device path, ad esempio /dev/ttyACM0 per una board nRF), poi ricarica la pagina del web flasher e riprova la connessione."
  },
  {
    "id": "problemi--nessun-nodo-e-raggiungibile",
    "page": "Problemi",
    "title": "Nessun nodo è raggiungibile",
    "url": "https://meshcore-ita.github.io/problemi/#nessun-nodo-e-raggiungibile",
    "text": "Diagnosi: il nodo trasmette regolarmente ma non riesce a sentire né a farsi sentire da nessun altro nodo della mesh. Causa: il preset radio — frequenza, banda, spreading factor o coding rate — non corrisponde a quello del resto della mesh: due nodi su preset diversi non comunicano, anche se vicini. Soluzione: controlla il preset attuale con get radio e riallinealo con set radio 869.618,62.5,8,8 , poi riavvia con reboot ."
  },
  {
    "id": "problemi--la-batteria-dura-poco",
    "page": "Problemi",
    "title": "La batteria dura poco",
    "url": "https://meshcore-ita.github.io/problemi/#la-batteria-dura-poco",
    "text": "Diagnosi: un repeater alimentato a batteria si scarica molto più rapidamente del previsto. Causa: il risparmio energetico non è attivo, oppure la potenza di trasmissione è impostata più alta del necessario per la copertura richiesta. Soluzione: attiva il risparmio energetico con powersaving on — il nodo dorme tra una trasmissione e l'altra — e riduci la potenza TX con set tx <dbm> (intervallo 1–22 dBm); controlla il valore attuale con get tx ."
  },
  {
    "id": "problemi--il-firmware-va-aggiornato-via-ota-dfu",
    "page": "Problemi",
    "title": "Il firmware va aggiornato via OTA/DFU",
    "url": "https://meshcore-ita.github.io/problemi/#il-firmware-va-aggiornato-via-ota-dfu",
    "text": "Diagnosi: la board è già installata in un punto scomodo da raggiungere via USB e serve aggiornare il firmware da remoto. Causa: gli aggiornamenti via cavo richiedono accesso fisico alla board a ogni versione. Soluzione: su ESP32 lancia start ota dal client admin, collegati all'hotspot Wi-Fi “MeshCore-OTA” e vai su 192.168.4.1/update ; su board nRF (RAK, T114, Seeed XIAO) usa start ota insieme all'app nRF DFU sullo smartphone."
  },
  {
    "id": "problemi--il-bluetooth-si-disconnette-in-continuazione-heltec-v3",
    "page": "Problemi",
    "title": "Il Bluetooth si disconnette in continuazione (Heltec V3)",
    "url": "https://meshcore-ita.github.io/problemi/#il-bluetooth-si-disconnette-in-continuazione-heltec-v3",
    "text": "Diagnosi: il collegamento BLE tra companion e app cade spesso, anche a pochi metri di distanza. Causa: su Heltec V3 l'antenna Bluetooth/Wi-Fi integrata è una piccola bobina sul circuito stampato, con portata di pochi metri. Soluzione: resta vicino al nodo durante l'uso; in alternativa, chi ha dimestichezza con la saldatura può sostituire l'antenna a bobina con un filo di circa 31 mm per migliorare la portata BLE — è una modifica hardware da valutare con cautela."
  },
  {
    "id": "problemi--il-repeater-sembra-sordo-non-sente-piu-i-nodi-vicini",
    "page": "Problemi",
    "title": "Il repeater sembra sordo, non sente più i nodi vicini",
    "url": "https://meshcore-ita.github.io/problemi/#il-repeater-sembra-sordo-non-sente-piu-i-nodi-vicini",
    "text": "Diagnosi: un repeater che prima funzionava smette di sentire nodi che dovrebbero essere in portata, pur restando acceso e configurato correttamente. Causa: può trattarsi dell'AGC (Automatic Gain Control) del chip radio SX1262, che può bloccarsi in presenza di forti interferenze vicine alla frequenza usata. Soluzione: imposta un reset periodico dell'AGC con set agc.reset.interval <numero> — il valore è in secondi, in multipli di 4; set agc.reset.interval 4 è un buon punto di partenza."
  },
  {
    "id": "problemi--il-dispositivo-sembra-corrotto-o-bloccato",
    "page": "Problemi",
    "title": "Il dispositivo sembra corrotto o bloccato",
    "url": "https://meshcore-ita.github.io/problemi/#il-dispositivo-sembra-corrotto-o-bloccato",
    "text": "Diagnosi: il nodo non risponde più correttamente o non entra più in funzionamento normale. Causa: una configurazione o un firmware corrotti, spesso dopo un aggiornamento interrotto. Soluzione: se riesci a collegarti dall'app, esporta le impostazioni, esegui un factory reset e poi reimportale dopo aver ripristinato il pairing Bluetooth; se non riesci a collegarti, usa il web flasher per entrare in modalità DFU, esegui “Erase Flash” e poi reinstalla il firmware con “Flash!”. Dalla versione firmware 1.7.0, le board companion con pulsante utente (alcune RAK, T114) hanno anche una modalità di recovery: tienilo premuto entro 8 secondi dall'accensione per accedere alla console del web flasher.…"
  },
  {
    "id": "problemi--se-il-problema-persiste",
    "page": "Problemi",
    "title": "Se il problema persiste",
    "url": "https://meshcore-ita.github.io/problemi/#se-il-problema-persiste",
    "text": "Non tutti i problemi rientrano in uno schema fisso: a volte serve ispezionare lo stato del nodo o confrontarsi con chi ha già affrontato lo stesso caso. Il riferimento completo dei comandi CLI ti permette di ispezionare lo stato del nodo con neighbors (vicini diretti uditi di recente, funziona anche da remoto) e, se sei collegato via USB, con stats-radio (noise floor, RSSI/SNR, airtime; è un comando solo seriale, non disponibile da remoto — da remoto usa la richiesta di Status del repeater nell'app). Le domande frequenti su MeshCore coprono altri dubbi comuni su portata, preset e mappa pubblica, mentre la pagina hardware elenca le board supportate se il problema dipende dal modello…"
  },
  {
    "id": "faq--quanto-costa-iniziare-con-meshcore",
    "page": "FAQ",
    "title": "Quanto costa iniziare con MeshCore?",
    "url": "https://meshcore-ita.github.io/faq/#quanto-costa-iniziare-con-meshcore",
    "text": "Il firmware MeshCore è gratuito e open source con licenza MIT: nessun costo di licenza o abbonamento. Il costo iniziale è solo quello dell'hardware — una board LoRa economica come la Heltec V3 basta per iniziare come companion, mentre una seconda board dedicata serve per un repeater che estenda la copertura. GPS o schermo (T-Beam, T-Deck) fanno salire il prezzo della singola board, ma non sono necessari per comunicare. Elenco completo delle board nella pagina hardware ."
  },
  {
    "id": "faq--che-differenza-c-e-tra-i-ruoli-companion-repeater-room-server-e-sensor",
    "page": "FAQ",
    "title": "Che differenza c'è tra i ruoli companion, repeater, room server e sensor?",
    "url": "https://meshcore-ita.github.io/faq/#che-differenza-c-e-tra-i-ruoli-companion-repeater-room-server-e-sensor",
    "text": "Sono i quattro ruoli che un nodo MeshCore può assumere, a seconda del firmware flashato. Un companion è un client via BLE o USB con app mobile o interfaccia web, e di default non ripete i pacchetti altrui (la modalità opzionale off-grid repeat funziona solo su frequenze dedicate, non su quella del preset italiano). Un repeater estende la copertura inoltrando i pacchetti sui percorsi appresi dal routing ibrido. Un room server funziona come una bacheca in stile BBS: conserva gli ultimi 32 messaggi e invia a ogni utente quelli che non ha ancora letto. Un sensor trasmette telemetria o payload personalizzati sulla mesh. Per configurare ciascun ruolo vedi la pagina comandi CLI per repeater e room…"
  },
  {
    "id": "faq--serve-una-licenza-radio-per-usare-meshcore-in-italia",
    "page": "FAQ",
    "title": "Serve una licenza radio per usare MeshCore in Italia?",
    "url": "https://meshcore-ita.github.io/faq/#serve-una-licenza-radio-per-usare-meshcore-in-italia",
    "text": "No, l'uso è libero senza licenza, a condizione di restare entro i limiti di potenza, ERP e duty cycle della sub-banda 869.4–869.65 MHz. Questi limiti sono definiti dalla norma ETSI EN 300 220 e dal Piano Nazionale di Ripartizione delle Frequenze italiano. La responsabilità di rispettare questi limiti resta comunque dell'operatore del singolo nodo, non della community."
  },
  {
    "id": "faq--quanta-portata-reale-ha-un-nodo-meshcore",
    "page": "FAQ",
    "title": "Quanta portata reale ha un nodo MeshCore?",
    "url": "https://meshcore-ita.github.io/faq/#quanta-portata-reale-ha-un-nodo-meshcore",
    "text": "Non esiste un numero di copertura garantito: la portata reale dipende da diversi fattori concomitanti. L'orografia del terreno e la presenza di ostacoli — edifici, vegetazione, colline — contano più della distanza in linea d'aria, e l'altezza dell'antenna sopra gli ostacoli locali è spesso il fattore singolo più determinante, soprattutto per un repeater in quota. La potenza di trasmissione (comando set tx , tipicamente 1–22 dBm) e i parametri del preset radio (spreading factor e coding rate) influiscono sulla sensibilità del collegamento, a scapito della velocità di trasmissione. Per questo ogni installazione va valutata sul campo, non stimata a tavolino."
  },
  {
    "id": "faq--serve-una-connessione-internet-per-usare-meshcore",
    "page": "FAQ",
    "title": "Serve una connessione internet per usare MeshCore?",
    "url": "https://meshcore-ita.github.io/faq/#serve-una-connessione-internet-per-usare-meshcore",
    "text": "No: MeshCore funziona interamente via radio LoRa, senza SIM, senza Wi-Fi e senza infrastruttura centrale — è pensato esplicitamente per la comunicazione off-grid. L'unico uso opzionale di internet è caricare il proprio nodo sulla mappa pubblica o consultarla da un browser: sono funzioni accessorie, non necessarie per inviare e ricevere messaggi sulla mesh."
  },
  {
    "id": "faq--che-differenza-c-e-tra-meshcore-e-meshtastic",
    "page": "FAQ",
    "title": "Che differenza c'è tra MeshCore e Meshtastic?",
    "url": "https://meshcore-ita.github.io/faq/#che-differenza-c-e-tra-meshcore-e-meshtastic",
    "text": "MeshCore usa un routing ibrido: gli advert e i messaggi di canale viaggiano in flood, mentre i messaggi privati sfruttano un path-discovery che scopre e poi riutilizza un percorso diretto tra mittente e destinatario. Un client MeshCore di default non ripete il traffico degli altri nodi: lo fanno i repeater, il che riduce il traffico ripetuto e il consumo energetico dei client. Per un confronto tecnico completo vedi la pagina MeshCore vs Meshtastic ."
  },
  {
    "id": "faq--come-sono-protetti-i-messaggi-su-meshcore",
    "page": "FAQ",
    "title": "Come sono protetti i messaggi su MeshCore?",
    "url": "https://meshcore-ita.github.io/faq/#come-sono-protetti-i-messaggi-su-meshcore",
    "text": "Ogni nodo ha un'identità basata su una coppia di chiavi Ed25519, usata per firmare gli advert ed evitare lo spoofing. Le chiavi condivise tra due nodi che comunicano vengono derivate con uno scambio ECDH su curva X25519, e i messaggi vengono cifrati simmetricamente con AES-128. In pratica i contenuti restano privati anche quando un pacchetto viene ripetuto da un repeater, che non ne conosce il contenuto in chiaro."
  },
  {
    "id": "faq--quanti-hop-puo-percorrere-un-messaggio-su-meshcore",
    "page": "FAQ",
    "title": "Quanti hop può percorrere un messaggio su MeshCore?",
    "url": "https://meshcore-ita.github.io/faq/#quanti-hop-puo-percorrere-un-messaggio-su-meshcore",
    "text": "Il firmware limita a 64 hop il flood generico per pacchetto ( flood.max , default). Gli advert dei repeater/room server non vengono però rilanciati oltre 8 hop ( flood.max.advert ). Se si abilitano path hash multi-byte il limite scende ulteriormente: 32 hop con path.hash.mode 1 , 21 hop con path.hash.mode 2 (il default è path.hash.mode 0 , a 1 byte, con il tetto di 64). In condizioni reali è raro avvicinarsi a questi limiti: orografia, densità di repeater e tempi di trasmissione rendono già significativo un percorso di pochi hop."
  },
  {
    "id": "faq--ogni-quanto-un-nodo-manda-il-proprio-advert",
    "page": "FAQ",
    "title": "Ogni quanto un nodo manda il proprio advert?",
    "url": "https://meshcore-ita.github.io/faq/#ogni-quanto-un-nodo-manda-il-proprio-advert",
    "text": "Ci sono due timer distinti. Il flood advert ( flood.advert.interval ) è quello dei repeater/room server, di default ogni 47 ore dal firmware 1.16 (12 ore nelle versioni precedenti; un nodo aggiornato mantiene il valore che aveva), regolabile con set flood.advert.interval <ore> (3-168). Esiste anche un advert a zero hop ( advert.interval ), non rilanciato dagli altri nodi: su un'installazione nuova parte ogni 2 minuti, si disattiva al primo salvataggio di un'impostazione e per tenerlo attivo va impostato in minuti (60-240). Un companion, invece, si annuncia solo quando l'utente lo richiede esplicitamente dall'app o dal client web: non c'è un annuncio periodico automatico lato client."
  },
  {
    "id": "faq--il-preset-radio-e-obbligatorio",
    "page": "FAQ",
    "title": "Il preset radio è obbligatorio?",
    "url": "https://meshcore-ita.github.io/faq/#il-preset-radio-e-obbligatorio",
    "text": "Non è obbligatorio in senso tecnico — un nodo MeshCore può funzionare su qualunque combinazione di frequenza, banda, SF e CR entro i limiti normativi — ma è fortemente raccomandato per la community italiana. Un preset condiviso è ciò che permette a nodi diversi di sentirsi tra loro: due nodi su preset differenti semplicemente non comunicano, anche se vicini. Per i dettagli vedi la pagina dedicata al preset radio italiano ."
  },
  {
    "id": "faq--perche-il-preset-radio-e-cambiato",
    "page": "FAQ",
    "title": "Perché il preset radio è cambiato?",
    "url": "https://meshcore-ita.github.io/faq/#perche-il-preset-radio-e-cambiato",
    "text": "Il vecchio preset EU/UK (869.525 MHz · SF11 · BW 250 kHz · CR5) è oggi etichettato come Deprecato nell'elenco ufficiale dei preset del client MeshCore. La community internazionale è passata a preset “narrow”, a banda più stretta e SF più basso, per una migliore interoperabilità. In Italia il preset attuale è 869.618 MHz · BW 62.5 kHz · SF8 · CR8, corrispondente a EU/UK (Narrow): i nodi rimasti sul vecchio preset non sentono più la rete e vanno riallineati con set radio 869.618,62.5,8,8 ."
  },
  {
    "id": "faq--posso-lasciare-un-nodo-acceso-h24",
    "page": "FAQ",
    "title": "Posso lasciare un nodo acceso H24?",
    "url": "https://meshcore-ita.github.io/faq/#posso-lasciare-un-nodo-acceso-h24",
    "text": "Sì, ed è anzi consigliato per repeater e room server: sono utili alla mesh solo se restano sempre accesi e raggiungibili dagli altri nodi. Il limite di duty cycle è per-dispositivo, non aggregato sulla mesh: la sub-banda usata in Italia impone il 10%, massimo 6 minuti di trasmissione per ora per ciascun nodo. Sui repeater e room server con firmware >= 1.15 si imposta con set dutycycle 10 (sulle versioni precedenti con set af 9 ); sui companion lo stesso comando è disponibile dal firmware 1.18. Il default del firmware è 50% e il preset radio non lo cambia, quindi va abbassato a mano."
  },
  {
    "id": "faq--come-entro-nel-gruppo-telegram",
    "page": "FAQ",
    "title": "Come entro nel gruppo Telegram?",
    "url": "https://meshcore-ita.github.io/faq/#come-entro-nel-gruppo-telegram",
    "text": "Il gruppo Telegram MeshCore ITA è pubblico e aperto a chiunque, senza bisogno di un invito: basta aprire t.me/meshcore_ita ↗ . Il gruppo è organizzato in topic tematici e in un topic per ogni regione italiana, dove si discutono installazioni e copertura locale."
  },
  {
    "id": "faq--come-aggiorno-il-firmware",
    "page": "FAQ",
    "title": "Come aggiorno il firmware?",
    "url": "https://meshcore-ita.github.io/faq/#come-aggiorno-il-firmware",
    "text": "Il metodo dipende dal chip della board. Su ESP32 (es. Heltec V3) usa il web flasher via USB, oppure aggiorna via OTA lanciando start ota dal client admin e collegandoti all'hotspot Wi-Fi “MeshCore-OTA” su 192.168.4.1/update . Su board nRF (RAK4631, Heltec T114, Seeed XIAO) usa start ota insieme all'app nRF DFU sullo smartphone. Il bin “non-merged” mantiene l'abbinamento Bluetooth esistente; il “merged” lo azzera ma mantiene nome, chiavi e preset salvati. Se qualcosa va storto, la pagina sulla risoluzione dei problemi copre i casi più comuni."
  },
  {
    "id": "faq--il-mio-nodo-e-visibile-sulla-mappa-pubblica",
    "page": "FAQ",
    "title": "Il mio nodo è visibile sulla mappa pubblica?",
    "url": "https://meshcore-ita.github.io/faq/#il-mio-nodo-e-visibile-sulla-mappa-pubblica",
    "text": "Non automaticamente: devi caricarlo tu. Per un companion, apri l'app MeshCore, vai su “Internet Map” e scegli “Add me to the Map”. Per un repeater o room server, aprilo dalla lista contatti, tocca “Share” e poi “Upload to Internet Map”. Una volta caricato, il nodo è consultabile sulla mappa pubblica su map.meshcore.io."
  },
  {
    "id": "faq--iniziare-con-meshcore",
    "page": "FAQ",
    "title": "Iniziare con MeshCore",
    "url": "https://meshcore-ita.github.io/faq/#iniziare-con-meshcore",
    "text": "Le domande più comuni di chi si avvicina per la prima volta alla rete. Sotto il cofano"
  },
  {
    "id": "faq--rete-e-sicurezza",
    "page": "FAQ",
    "title": "Rete e sicurezza",
    "url": "https://meshcore-ita.github.io/faq/#rete-e-sicurezza",
    "text": "Come funziona il routing, la cifratura e il preset radio condiviso. Uso quotidiano"
  },
  {
    "id": "faq--uso-quotidiano",
    "page": "FAQ",
    "title": "Uso quotidiano",
    "url": "https://meshcore-ita.github.io/faq/#uso-quotidiano",
    "text": "Gruppo, mappa pubblica e aggiornamenti firmware."
  },
  {
    "id": "meshcore-vs-meshtastic--meshcore-e-meshtastic-sono-compatibili-tra-loro",
    "page": "Confronti",
    "title": "MeshCore e Meshtastic sono compatibili tra loro?",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#meshcore-e-meshtastic-sono-compatibili-tra-loro",
    "text": "No. Anche se entrambi usano radio LoRa, i protocolli, il formato dei pacchetti e le chiavi di cifratura sono diversi e incompatibili: un nodo MeshCore e un nodo Meshtastic non si sentono, anche sulla stessa frequenza e con lo stesso hardware."
  },
  {
    "id": "meshcore-vs-meshtastic--posso-usare-lo-stesso-hardware-per-entrambe-le-reti",
    "page": "Confronti",
    "title": "Posso usare lo stesso hardware per entrambe le reti?",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#posso-usare-lo-stesso-hardware-per-entrambe-le-reti",
    "text": "Sì, ma non nello stesso momento: board come Heltec V3 o RAK4631 sono supportate da entrambi i firmware, quindi puoi dedicare una board a MeshCore e un'altra a Meshtastic, oppure riflashare la stessa board passando da un progetto all'altro."
  },
  {
    "id": "meshcore-vs-meshtastic--qual-e-la-differenza-principale-nel-modo-in-cui-instradano-i-messaggi",
    "page": "Confronti",
    "title": "Qual è la differenza principale nel modo in cui instradano i messaggi?",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#qual-e-la-differenza-principale-nel-modo-in-cui-instradano-i-messaggi",
    "text": "MeshCore separa nettamente flood (per advert e canali) e routing diretto scoperto via path-discovery (per i messaggi privati), con i repeater a ripetere il traffico. Meshtastic gestisce tutto con un unico meccanismo di managed flooding con backoff basato sull'SNR, a cui dalla versione 2.6 si affianca un next-hop routing per i messaggi diretti."
  },
  {
    "id": "meshcore-vs-meshtastic--due-filosofie-di-routing-diverse",
    "page": "Confronti",
    "title": "Due filosofie di routing diverse",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#due-filosofie-di-routing-diverse",
    "text": "Entrambi i sistemi risolvono lo stesso problema — far arrivare un messaggio su una rete LoRa senza infrastruttura — ma con meccanismi diversi. In MeshCore gli advert e i messaggi di canale viaggiano sempre in flood: un repeater li ritrasmette a chiunque sia in ascolto, con un annuncio periodico predefinito ogni 47 ore dal firmware 1.16, 12 ore nelle versioni precedenti (regolabile con set flood.advert.interval <ore> ). I messaggi privati, invece, usano un meccanismo diverso: il primo invio raggiunge il destinatario in flood, ma la conferma di consegna che torna al mittente porta con sé l'elenco dei repeater attraversati. Da quel momento il mittente incorpora quel percorso nei pacchetti…"
  },
  {
    "id": "meshcore-vs-meshtastic--meshcore-vs-meshtastic-punto-per-punto",
    "page": "Confronti",
    "title": "MeshCore vs Meshtastic, punto per punto",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#meshcore-vs-meshtastic-punto-per-punto",
    "text": "Le differenze tecniche principali, senza dichiarare un vincitore assoluto: dipende dall'uso. Routing, ruoli e licenza a confronto Parametro MeshCore Meshtastic Chi ripete i pacchetti I repeater; di default client (companion) e room server non ripetono Ogni nodo può ritrasmettere fino al limite di hop, con priorità maggiore per i ruoli Router/Router Late Messaggi diretti Path-discovery: il primo invio usa il flood, la conferma di consegna stabilisce il percorso diretto da riusare Dalla v2.6, next-hop routing: il flood iniziale stabilisce un nodo di inoltro successivo, con fallback al flood se il percorso smette di rispondere Traffico broadcast (canali/annunci) Sempre in flood, gestito dai…"
  },
  {
    "id": "meshcore-vs-meshtastic--ruoli-e-hardware-condiviso",
    "page": "Confronti",
    "title": "Ruoli e hardware condiviso",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#ruoli-e-hardware-condiviso",
    "text": "Il concetto di \"ruolo\" esiste in entrambi i progetti, ma è applicato in modo diverso."
  },
  {
    "id": "meshcore-vs-meshtastic--ruoli-in-meshcore",
    "page": "Confronti",
    "title": "Ruoli in MeshCore",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#ruoli-in-meshcore",
    "text": "Un nodo assume uno di quattro ruoli scelti al momento del flash del firmware: companion (client BLE/USB, di default non ripete), repeater (estende la copertura), room server (bacheca stile BBS che conserva gli ultimi 32 messaggi e invia a ogni utente quelli non letti) o sensor (telemetria). Per la configurazione di ciascuno vedi la pagina comandi CLI per repeater e room server ."
  },
  {
    "id": "meshcore-vs-meshtastic--ruoli-in-meshtastic",
    "page": "Confronti",
    "title": "Ruoli in Meshtastic",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#ruoli-in-meshtastic",
    "text": "Meshtastic assegna un ruolo software a ogni nodo (tra cui Client, Client Mute e Router) che ne modifica il comportamento nel flooding: i ruoli Router e Router Late hanno priorità più alta nel ritrasmettere un pacchetto anche se hanno già sentito un'altra ritrasmissione, mentre un Client segue il normale backoff basato sull'SNR. Sul piano dell'hardware, i due ecosistemi si sovrappongono molto: entrambi girano su board LoRa economiche e diffuse come Heltec V3, RAK4631/WisBlock o LilyGO T-Beam. Questo non significa che le reti siano compatibili tra loro: un nodo va flashato con il firmware dell'uno o dell'altro progetto, non con entrambi contemporaneamente, e le due mesh non si sentono anche…"
  },
  {
    "id": "meshcore-vs-meshtastic--meshcore-o-meshtastic-dipende-dall-uso",
    "page": "Confronti",
    "title": "MeshCore o Meshtastic: dipende dall'uso",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#meshcore-o-meshtastic-dipende-dall-uso",
    "text": "Nessuna delle due reti è oggettivamente \"migliore\": rispondono bene a esigenze diverse."
  },
  {
    "id": "meshcore-vs-meshtastic--meshcore-e-indicato-quando",
    "page": "Confronti",
    "title": "MeshCore è indicato quando…",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#meshcore-e-indicato-quando",
    "text": "Comunichi spesso in messaggi diretti con un gruppo di contatti noti e vuoi che l'airtime della rete si concentri sui percorsi effettivamente usati, con pochi repeater dedicati a fare da infrastruttura e client che restano leggeri sul traffico condiviso."
  },
  {
    "id": "meshcore-vs-meshtastic--meshtastic-e-indicato-quando",
    "page": "Confronti",
    "title": "Meshtastic è indicato quando…",
    "url": "https://meshcore-ita.github.io/meshcore-vs-meshtastic/#meshtastic-e-indicato-quando",
    "text": "Vuoi che ogni nodo del gruppo veda automaticamente posizione e stato di tutti gli altri via broadcast periodico, con un ecosistema maturo di moduli e integrazioni costruito nel tempo dalla community Meshtastic. Chi arriva da MeshCore e vuole approfondire i primi passi pratici può partire dalla guida a MeshCore passo passo , mentre chi ha già un nodo configurato ma non riesce a farlo comunicare con il resto della mesh italiana dovrebbe controllare il preset radio condiviso per l'Italia . Le domande più comuni su costi, portata e sicurezza sono raccolte nella pagina FAQ MeshCore . Domande frequenti"
  },
  {
    "id": "glossario--radio-e-lora",
    "page": "Glossario",
    "title": "Radio e LoRa",
    "url": "https://meshcore-ita.github.io/glossario/#radio-e-lora",
    "text": "I termini che descrivono come MeshCore trasmette fisicamente sull'aria."
  },
  {
    "id": "glossario--lora",
    "page": "Glossario",
    "title": "LoRa",
    "url": "https://meshcore-ita.github.io/glossario/#lora",
    "text": "Modulazione radio a spettro allargato (chirp spread spectrum) su cui si basa la trasmissione fisica di MeshCore. Permette portate lunghe con potenze basse, a scapito della velocità di trasmissione."
  },
  {
    "id": "glossario--lorawan",
    "page": "Glossario",
    "title": "LoRaWAN",
    "url": "https://meshcore-ita.github.io/glossario/#lorawan",
    "text": "Protocollo di rete a stella costruito sopra LoRa, con gateway e server centrali a cui i dispositivi si collegano. È un'architettura diversa da MeshCore, che è invece una mesh peer-to-peer senza gateway obbligatorio né backend internet."
  },
  {
    "id": "glossario--frequenza-e-banda-bandwidth",
    "page": "Glossario",
    "title": "Frequenza e banda (bandwidth)",
    "url": "https://meshcore-ita.github.io/glossario/#frequenza-e-banda-bandwidth",
    "text": "La frequenza è il canale su cui opera un nodo; il preset condiviso dalla community italiana usa 869.618 MHz. La banda è la larghezza di spettro occupata da ogni trasmissione, 62.5 kHz nello stesso preset. Il preset radio è la combinazione condivisa di frequenza, banda, SF e CR: deve essere identica su tutti i nodi per potersi sentire tra loro. Tutti i dettagli sono nella pagina dedicata al preset radio italiano per MeshCore ."
  },
  {
    "id": "glossario--spreading-factor-sf-e-coding-rate-cr",
    "page": "Glossario",
    "title": "Spreading Factor (SF) e Coding Rate (CR)",
    "url": "https://meshcore-ita.github.io/glossario/#spreading-factor-sf-e-coding-rate-cr",
    "text": "Lo spreading factor allunga o accorcia la durata di ogni simbolo radio, scambiando portata con velocità e airtime: più alto è l'SF, più lontano arriva il segnale ma più a lungo occupa il canale. Il coding rate aggiunge ridondanza per la correzione d'errore. Il preset italiano usa SF8 e CR8."
  },
  {
    "id": "glossario--erp-e-duty-cycle",
    "page": "Glossario",
    "title": "ERP e duty cycle",
    "url": "https://meshcore-ita.github.io/glossario/#erp-e-duty-cycle",
    "text": "L'ERP è la potenza radiata effettiva dall'antenna: nella sotto-banda usata in Italia il limite è 500 mW ERP. Il duty cycle è la percentuale di tempo per cui un nodo può trasmettere in un'ora: il limite di banda è il 10%, cioè al massimo 6 minuti di trasmissione ogni ora."
  },
  {
    "id": "glossario--rssi-snr-e-airtime",
    "page": "Glossario",
    "title": "RSSI, SNR e airtime",
    "url": "https://meshcore-ita.github.io/glossario/#rssi-snr-e-airtime",
    "text": "L'RSSI misura la potenza del segnale ricevuto in dBm; l'SNR misura quanto quel segnale sia pulito rispetto al rumore di fondo. L'airtime è il tempo effettivo che il radio passa in trasmissione, il valore che conta ai fini del duty cycle. Entrambi RSSI e SNR dell'ultimo pacchetto ricevuto, insieme all'airtime, si leggono su un repeater con il comando stats-radio (disponibile solo via seriale, non da remoto), descritto nella pagina dei comandi CLI per amministrare un nodo MeshCore ."
  },
  {
    "id": "glossario--antenna-guadagno-e-ros-swr",
    "page": "Glossario",
    "title": "Antenna, guadagno e ROS/SWR",
    "url": "https://meshcore-ita.github.io/glossario/#antenna-guadagno-e-ros-swr",
    "text": "L'antenna irradia e riceve il segnale: la sua altezza e posizione contano spesso più della potenza di trasmissione. Il guadagno, in dBi, indica quanto un'antenna concentra l'energia in una direzione. Il ROS (o SWR) misura quanto bene antenna e cavo siano adattati al radio: valori alti indicano energia riflessa e sprecata, e nel tempo possono danneggiare lo stadio di uscita. Terminologia"
  },
  {
    "id": "glossario--rete-mesh-e-ruoli-dei-nodi",
    "page": "Glossario",
    "title": "Rete mesh e ruoli dei nodi",
    "url": "https://meshcore-ita.github.io/glossario/#rete-mesh-e-ruoli-dei-nodi",
    "text": "Come i pacchetti si muovono tra i nodi e quali ruoli può assumere un dispositivo MeshCore."
  },
  {
    "id": "glossario--mesh-flood-e-path-discovery",
    "page": "Glossario",
    "title": "Mesh, flood e path discovery",
    "url": "https://meshcore-ita.github.io/glossario/#mesh-flood-e-path-discovery",
    "text": "La mesh è la topologia in cui i nodi si scambiano e ripetono pacchetti tra loro senza infrastruttura centrale. Il flood è la modalità con cui un pacchetto viene ritrasmesso verso tutti i vicini, usata da MeshCore per advert e messaggi di canale. Il path discovery è invece il meccanismo con cui MeshCore scopre un percorso diretto tra due nodi per i messaggi privati, evitando di inondare l'intera rete."
  },
  {
    "id": "glossario--hop-e-advert",
    "page": "Glossario",
    "title": "Hop e advert",
    "url": "https://meshcore-ita.github.io/glossario/#hop-e-advert",
    "text": "Un hop è ogni passaggio di un pacchetto attraverso un repeater: il flood generico ha un limite interno di 64 hop, ma gli advert dei repeater/room server non vengono rilanciati oltre 8 hop, e con path hash multi-byte il tetto scende a 32 o 21 hop. L'advert è il pacchetto con cui un nodo annuncia la propria presenza e identità: un repeater o un room server lo invia periodicamente (default ogni 47 ore dal firmware 1.16, 12 ore nelle versioni precedenti), un companion solo su richiesta esplicita dell'utente."
  },
  {
    "id": "glossario--nodo-repeater-room-server-companion-sensor",
    "page": "Glossario",
    "title": "Nodo, repeater, room server, companion, sensor",
    "url": "https://meshcore-ita.github.io/glossario/#nodo-repeater-room-server-companion-sensor",
    "text": "Nodo è il termine generico per qualsiasi dispositivo che esegue il firmware MeshCore. Un repeater estende la copertura inoltrando i pacchetti sui percorsi appresi. Un room server funziona come una bacheca condivisa, conservando gli ultimi 32 messaggi e inviando a ogni utente quelli non ancora letti. Un companion è collegato via BLE o USB a un'app o a un client web e di default non ripete i pacchetti altrui. Un sensor trasmette telemetria o payload personalizzati sulla mesh. I dettagli su hardware e configurazione di ciascun ruolo sono nella guida passo passo a MeshCore in italiano ."
  },
  {
    "id": "glossario--routing-ibrido-e-path-hash",
    "page": "Glossario",
    "title": "Routing ibrido e path hash",
    "url": "https://meshcore-ita.github.io/glossario/#routing-ibrido-e-path-hash",
    "text": "Il routing ibrido è la strategia che MeshCore usa per instradare i pacchetti: flood per advert e messaggi di canale, path-discovery con instradamento diretto per i messaggi privati. Il percorso appreso viene codificato con un path hash da 1, 2 o 3 byte per hop ( path.hash.mode 0/1/2 ), che riduce il limite massimo di hop rispettivamente a 64, 32 o 21."
  },
  {
    "id": "glossario--mappa-pubblica",
    "page": "Glossario",
    "title": "Mappa pubblica",
    "url": "https://meshcore-ita.github.io/glossario/#mappa-pubblica",
    "text": "La mappa pubblica, consultabile su map.meshcore.io, mostra i nodi che i loro proprietari hanno scelto volontariamente di condividere. Terminologia"
  },
  {
    "id": "glossario--sicurezza-e-crittografia",
    "page": "Glossario",
    "title": "Sicurezza e crittografia",
    "url": "https://meshcore-ita.github.io/glossario/#sicurezza-e-crittografia",
    "text": "Come MeshCore protegge identità e contenuto dei messaggi senza un server centrale."
  },
  {
    "id": "glossario--ed25519-e-chiave-pubblica",
    "page": "Glossario",
    "title": "Ed25519 e chiave pubblica",
    "url": "https://meshcore-ita.github.io/glossario/#ed25519-e-chiave-pubblica",
    "text": "Ed25519 è la curva ellittica usata da MeshCore per l'identità e la firma di ogni nodo. La chiave pubblica che ne deriva è l'identificativo crittografico del nodo, condiviso per stabilire fiducia e instradare i messaggi verso il destinatario corretto."
  },
  {
    "id": "glossario--x25519-ecdh-e-aes-128",
    "page": "Glossario",
    "title": "X25519 / ECDH e AES-128",
    "url": "https://meshcore-ita.github.io/glossario/#x25519-ecdh-e-aes-128",
    "text": "X25519 (ECDH su curva ellittica) è lo scambio di chiavi con cui due nodi derivano una chiave condivisa senza mai trasmetterla in chiaro. Quella chiave viene poi usata con AES-128 per cifrare il contenuto dei messaggi, che restano privati anche senza rete internet o cellulare."
  },
  {
    "id": "glossario--pin-di-pairing",
    "page": "Glossario",
    "title": "PIN di pairing",
    "url": "https://meshcore-ita.github.io/glossario/#pin-di-pairing",
    "text": "Il PIN di pairing è il codice numerico richiesto per accoppiare via Bluetooth un nodo companion: sulle board con schermo è casuale e compare sul display, su quelle senza schermo il default è 123456 . Se l'accoppiamento fallisce, la pagina soluzioni ai problemi più comuni di MeshCore elenca le cause più frequenti."
  },
  {
    "id": "glossario--cli-e-pairing",
    "page": "Glossario",
    "title": "CLI e pairing",
    "url": "https://meshcore-ita.github.io/glossario/#cli-e-pairing",
    "text": "La CLI è l'interfaccia a riga di comando del firmware, usata via seriale o da remoto per leggere lo stato e impostare i parametri di un nodo. Il pairing è l'accoppiamento Bluetooth tra un nodo companion e un'app o client, protetto da un PIN numerico (casuale a display sulle board con schermo, default 123456 sulle altre). Terminologia"
  },
  {
    "id": "glossario--firmware-e-aggiornamenti",
    "page": "Glossario",
    "title": "Firmware e aggiornamenti",
    "url": "https://meshcore-ita.github.io/glossario/#firmware-e-aggiornamenti",
    "text": "I termini che incontri flashando o aggiornando un nodo."
  },
  {
    "id": "glossario--web-flasher",
    "page": "Glossario",
    "title": "Web flasher",
    "url": "https://meshcore-ita.github.io/glossario/#web-flasher",
    "text": "Lo strumento ufficiale nel browser, su flasher.meshcore.io, per installare il firmware MeshCore via USB senza bisogno di toolchain locali."
  },
  {
    "id": "glossario--ota-e-dfu",
    "page": "Glossario",
    "title": "OTA e DFU",
    "url": "https://meshcore-ita.github.io/glossario/#ota-e-dfu",
    "text": "OTA è l'aggiornamento firmware over-the-air, avviato con il comando start ota : su board ESP32 apre un hotspot Wi-Fi dedicato, su board nRF52 prepara il nodo per il DFU (Device Firmware Update), completato tramite l'app nRF DFU dello smartphone."
  },
  {
    "id": "glossario--bin-merged-non-merged",
    "page": "Glossario",
    "title": "Bin merged / non-merged",
    "url": "https://meshcore-ita.github.io/glossario/#bin-merged-non-merged",
    "text": "Due varianti del firmware compilato per l'aggiornamento: il bin merged azzera l'abbinamento Bluetooth esistente ma mantiene nome, chiavi e preset radio salvati; il bin non-merged mantiene invece il pairing Bluetooth già stabilito. La procedura completa, comando per comando, è nella pagina dei comandi CLI per amministrare un nodo MeshCore ; per il confronto con altri sistemi mesh vedi la pagina MeshCore a confronto con Meshtastic ."
  },
  {
    "id": "community--una-community-indipendente-aperta-e-documentata",
    "page": "Community",
    "title": "Una community indipendente, aperta e documentata",
    "url": "https://meshcore-ita.github.io/community/#una-community-indipendente-aperta-e-documentata",
    "text": "MeshCore ITA esiste per dare a chi usa MeshCore in Italia un punto di riferimento in italiano, verificato e aperto a tutti. MeshCore ITA è una community indipendente: non è affiliata al progetto upstream MeshCore né lo rappresenta ufficialmente. MeshCore, il progetto su cui ci basiamo, è open source: il firmware è rilasciato con licenza MIT (le app ufficiali per smartphone invece non sono open source); la nostra community italiana esiste per tre ragioni concrete. La prima è avere un preset radio condiviso, così che i nodi installati da persone diverse in città diverse si sentano davvero tra loro invece di restare isole isolate. La seconda è offrire documentazione tecnica in italiano,…"
  },
  {
    "id": "community--il-gruppo-telegram-e-pubblico",
    "page": "Community",
    "title": "Il gruppo Telegram è pubblico",
    "url": "https://meshcore-ita.github.io/community/#il-gruppo-telegram-e-pubblico",
    "text": "Non serve un invito: chiunque usi o voglia iniziare a usare MeshCore può entrare. Il gruppo Telegram MeshCore ITA è aperto e gratuito. Che tu stia configurando il tuo primo nodo seguendo la guida passo passo a MeshCore in italiano o gestisca già un repeater da mesi, il gruppo è il posto dove presentarsi, fare domande e coordinarsi con chi ha copertura vicino a te. ENTRA NEL GRUPPO TELEGRAM ↗ Struttura del gruppo"
  },
  {
    "id": "community--otto-topic-generali-uno-per-regione",
    "page": "Community",
    "title": "Otto topic generali, uno per regione",
    "url": "https://meshcore-ita.github.io/community/#otto-topic-generali-uno-per-regione",
    "text": "Il gruppo è organizzato in topic separati, per tenere le discussioni leggibili anche con molti membri attivi."
  },
  {
    "id": "community--annunci",
    "page": "Community",
    "title": "Annunci",
    "url": "https://meshcore-ita.github.io/community/#annunci",
    "text": "Comunicazioni ufficiali della community e aggiornamenti importanti."
  },
  {
    "id": "community--benvenuti-e-presentazioni",
    "page": "Community",
    "title": "Benvenuti e presentazioni",
    "url": "https://meshcore-ita.github.io/community/#benvenuti-e-presentazioni",
    "text": "Dove i nuovi membri si presentano al resto della community."
  },
  {
    "id": "community--supporto-e-troubleshooting",
    "page": "Community",
    "title": "Supporto e troubleshooting",
    "url": "https://meshcore-ita.github.io/community/#supporto-e-troubleshooting",
    "text": "Domande tecniche e aiuto per risolvere problemi di configurazione dei nodi."
  },
  {
    "id": "community--hardware-e-antenne",
    "page": "Community",
    "title": "Hardware e antenne",
    "url": "https://meshcore-ita.github.io/community/#hardware-e-antenne",
    "text": "Confronti su board, antenne, alimentazione e installazioni fisiche."
  },
  {
    "id": "community--firmware-e-configurazione",
    "page": "Community",
    "title": "Firmware e configurazione",
    "url": "https://meshcore-ita.github.io/community/#firmware-e-configurazione",
    "text": "Versioni firmware, preset radio e impostazioni dei dispositivi."
  },
  {
    "id": "community--repeater-e-room-server",
    "page": "Community",
    "title": "Repeater e room server",
    "url": "https://meshcore-ita.github.io/community/#repeater-e-room-server",
    "text": "Coordinamento di installazioni condivise e infrastruttura di rete."
  },
  {
    "id": "community--mappa-e-copertura",
    "page": "Community",
    "title": "Mappa e copertura",
    "url": "https://meshcore-ita.github.io/community/#mappa-e-copertura",
    "text": "Segnalazioni di copertura e aggiornamenti sulla mappa pubblica."
  },
  {
    "id": "community--off-topic",
    "page": "Community",
    "title": "Off-topic",
    "url": "https://meshcore-ita.github.io/community/#off-topic",
    "text": "Chiacchiere libere, non legate a MeshCore. Accanto a questi otto, ogni regione italiana ha un topic dedicato con prefisso IT · : Abruzzo, Basilicata, Calabria, Campania, Emilia-Romagna, Friuli-Venezia Giulia, Lazio, Liguria, Lombardia, Marche, Molise, Piemonte, Puglia, Sardegna, Sicilia, Toscana, Trentino-Alto Adige, Umbria, Valle d'Aosta e Veneto. Le discussioni locali — nuove installazioni, copertura di zona, incontri — vanno nel topic della propria regione; i topic generali restano per gli argomenti trasversali a tutta la community. Regole"
  },
  {
    "id": "community--convivenza-nel-gruppo",
    "page": "Community",
    "title": "Convivenza nel gruppo",
    "url": "https://meshcore-ita.github.io/community/#convivenza-nel-gruppo",
    "text": "Rispetto reciproco: niente spam, pubblicità non richiesta o offese. Usa il topic giusto per l'argomento, compreso quello della tua regione. Rispetta la normativa radio quando operi in banda 869 MHz: i limiti di potenza ed ERP e di duty cycle sono riassunti nella pagina del preset radio italiano per MeshCore . Niente contenuti illegali. Il regolamento completo, quando presente, è fissato in cima al gruppo. Per problemi tecnici puntuali il topic Supporto e troubleshooting resta il canale più veloce; per una diagnosi scritta, la pagina soluzioni ai problemi più comuni di MeshCore copre i casi più frequenti passo passo. Contribuire"
  },
  {
    "id": "community--sito-documentazione-e-coordinamento-infrastruttura",
    "page": "Community",
    "title": "Sito, documentazione e coordinamento infrastruttura",
    "url": "https://meshcore-ita.github.io/community/#sito-documentazione-e-coordinamento-infrastruttura",
    "text": "Questo sito, come tutto il resto della community, è open source. Se trovi un'imprecisione, un comando mancante o una pagina da migliorare, apri una issue o una pull request sul repository del sito ↗ ; le altre risorse della community sono nell'organizzazione github.com/meshcore-ita ↗ . Ogni modifica tecnica proposta va confrontata con le fonti ufficiali del progetto MeshCore o con la pagina dei comandi CLI per amministrare un nodo MeshCore , che elenchiamo con la stessa disciplina. Se invece vuoi coordinare un repeater o un room server con la community, il percorso è: verifica prima nel topic Repeater e room server se qualcuno copre già la tua zona, scegli hardware coerente con la guida…"
  },
  {
    "id": "community--un-marchio-una-community-indipendente",
    "page": "Community",
    "title": "Un marchio, una community indipendente",
    "url": "https://meshcore-ita.github.io/community/#un-marchio-una-community-indipendente",
    "text": "MeshCore ITA è una community indipendente: non è affiliata al progetto MeshCore né ne è sponsorizzata o approvata. Il nome MeshCore resta del suo progetto e dei suoi autori upstream; questo sito e il gruppo Telegram sono iniziative della community italiana, gestite volontariamente e senza scopo di lucro. I contenuti di questo sito sono pubblicati sotto licenza CC BY 4.0, il codice del sito sotto licenza MIT: puoi riusarli citando la fonte. Per qualsiasi dubbio su cosa sia ufficiale e cosa no, la pagina delle domande frequenti su MeshCore in italiano raccoglie anche questo tipo di domande."
  },
  {
    "id": "installare-repeater--quanto-guadagno-d-antenna-serve-per-un-repeater",
    "page": "Repeater",
    "title": "Quanto guadagno d'antenna serve per un repeater?",
    "url": "https://meshcore-ita.github.io/installare-repeater/#quanto-guadagno-d-antenna-serve-per-un-repeater",
    "text": "Dipende dal terreno intorno al repeater. Un'antenna omnidirezionale con guadagno più alto (in dBi) concentra l'energia in un lobo di irradiazione più schiacciato verso l'orizzonte: ottimo su un palo alto in pianura, meno adatto in collina dove serve irradiare anche verso il basso per raggiungere nodi a quote diverse. Un guadagno moderato con una posizione alta batte quasi sempre un guadagno alto con una posizione mediocre."
  },
  {
    "id": "installare-repeater--meglio-un-connettore-sma-o-rp-sma",
    "page": "Repeater",
    "title": "Meglio un connettore SMA o RP-SMA?",
    "url": "https://meshcore-ita.github.io/installare-repeater/#meglio-un-connettore-sma-o-rp-sma",
    "text": "Dipende da come è cablata la board: molte board LoRa montano un connettore RP-SMA (polarità invertita rispetto allo SMA standard), mentre alcuni cavi e antenne in commercio sono SMA. L'errore classico è comprare un'antenna o una prolunga con il connettore sbagliato e forzarla: verifica sempre la polarità prima dell'acquisto, un adattatore SMA/RP-SMA costa pochi euro e non introduce perdite significative."
  },
  {
    "id": "installare-repeater--un-pannello-solare-basta-per-un-repeater-sempre-acceso",
    "page": "Repeater",
    "title": "Un pannello solare basta per un repeater sempre acceso?",
    "url": "https://meshcore-ita.github.io/installare-repeater/#un-pannello-solare-basta-per-un-repeater-sempre-acceso",
    "text": "Nella maggior parte dei casi sì, se il nodo usa una board a basso consumo (chip nRF52) con powersaving on attivo e una potenza di trasmissione non superiore al necessario. Il dimensionamento va comunque fatto sul consumo medio reale del nodo e sulle ore di luce disponibili nella stagione peggiore, non sul consumo di picco: un pannello e una batteria sottodimensionati reggono in estate e si scaricano in inverno."
  },
  {
    "id": "installare-repeater--serve-una-licenza-o-un-tecnico-per-installare-un-repeater-su-un-palo-o-un-tetto",
    "page": "Repeater",
    "title": "Serve una licenza o un tecnico per installare un repeater su un palo o un tetto?",
    "url": "https://meshcore-ita.github.io/installare-repeater/#serve-una-licenza-o-un-tecnico-per-installare-un-repeater-su-un-palo-o-un-tetto",
    "text": "Per l'uso radio in sé non serve una licenza, entro i limiti di potenza e duty cycle del preset condiviso. L'installazione fisica in quota (tetti, pali, tralicci) comporta però rischi di caduta e richiede competenze e dispositivi di sicurezza adeguati: valuta di affidarti a chi ha esperienza specifica, e ricorda che la responsabilità della sicurezza dell'installazione resta sempre dell'installatore."
  },
  {
    "id": "installare-repeater--nove-passaggi-per-un-repeater-permanente",
    "page": "Repeater",
    "title": "Nove passaggi per un repeater permanente",
    "url": "https://meshcore-ita.github.io/installare-repeater/#nove-passaggi-per-un-repeater-permanente",
    "text": "Un repeater condiviso serve alla mesh più di un companion privato: ogni scelta qui sotto incide direttamente sulla copertura di chi ci si appoggia."
  },
  {
    "id": "installare-repeater--scegli-la-posizione",
    "page": "Repeater",
    "title": "Scegli la posizione",
    "url": "https://meshcore-ita.github.io/installare-repeater/#scegli-la-posizione",
    "text": "L'altezza dell'antenna sopra gli ostacoli locali conta più della potenza di trasmissione: un repeater su un tetto o traliccio con vista libera copre più lontano di uno a potenza massima ma circondato da edifici o vegetazione. Verifica cosa c'è tra il punto scelto e le direzioni da coprire — colline, palazzi, alberi maturi — perché un solo ostacolo vicino può bloccare più segnale di chilometri in linea d'aria."
  },
  {
    "id": "installare-repeater--scegli-l-antenna",
    "page": "Repeater",
    "title": "Scegli l'antenna",
    "url": "https://meshcore-ita.github.io/installare-repeater/#scegli-l-antenna",
    "text": "Per un repeater fisso la scelta tipica è un'antenna omnidirezionale esterna, accordata sulla sub-banda 868-870 MHz: un'antenna per un'altra banda ha un ROS/SWR alto, riflette energia verso il radio invece di irradiarla e nel tempo danneggia lo stadio di uscita. Il guadagno in dBi non è sempre \"più alto meglio è\": un guadagno maggiore schiaccia il lobo di irradiazione verso l'orizzonte, utile in pianura ma penalizzante in collina. Occhio ai connettori: molte board montano SMA o RP-SMA (polarità invertita), e scambiarli è l'errore più comune in fase d'acquisto."
  },
  {
    "id": "installare-repeater--scegli-il-cavo",
    "page": "Repeater",
    "title": "Scegli il cavo",
    "url": "https://meshcore-ita.github.io/installare-repeater/#scegli-il-cavo",
    "text": "Ogni metro di cavo coassiale introduce una perdita che si somma, in negativo, al guadagno dell'antenna: un cavo lungo e scadente può vanificare il beneficio di un'antenna con guadagno alto. Tienilo il più corto possibile — sposta il radio vicino all'antenna se serve — e scegli un cavo di qualità adeguata a 868 MHz."
  },
  {
    "id": "installare-repeater--dimensiona-l-alimentazione",
    "page": "Repeater",
    "title": "Dimensiona l'alimentazione",
    "url": "https://meshcore-ita.github.io/installare-repeater/#dimensiona-l-alimentazione",
    "text": "Tre opzioni pratiche: rete elettrica per un'installazione indoor con presa già disponibile; PoE se il punto ha già un cablaggio di rete; pannello solare con batteria tampone (LiPo o LiFePO4) per un palo o un tetto isolato. Dimensiona il consumo, non limitarti a collegare: attiva powersaving on per far dormire il nodo tra una trasmissione e l'altra, e non alzare set tx oltre la potenza necessaria per la copertura richiesta."
  },
  {
    "id": "installare-repeater--prepara-il-contenitore-stagno",
    "page": "Repeater",
    "title": "Prepara il contenitore stagno",
    "url": "https://meshcore-ita.github.io/installare-repeater/#prepara-il-contenitore-stagno",
    "text": "Né le board né le antenne standard sono impermeabili di fabbrica: in esterno serve una custodia con grado di protezione adeguato. Usa passacavi sigillati, orienta il contenitore perché l'acqua non ristagni sopra i passacavi, e lascia un minimo di ricambio d'aria per limitare condensa e sbalzi termici."
  },
  {
    "id": "installare-repeater--metti-a-terra-e-proteggi-dalle-scariche",
    "page": "Repeater",
    "title": "Metti a terra e proteggi dalle scariche",
    "url": "https://meshcore-ita.github.io/installare-repeater/#metti-a-terra-e-proteggi-dalle-scariche",
    "text": "Un'antenna esterna su un punto alto è un bersaglio naturale per le scariche atmosferiche: dove possibile, valuta una messa a terra e uno scaricatore di sovratensione sulla linea coassiale. L'installazione su tetti, pali o tralicci comporta rischi di caduta reali e richiede competenze e sicurezza adeguate: se non hai esperienza, fatti aiutare da chi ce l'ha. La responsabilità della sicurezza dell'installazione, e del rispetto dei limiti normativi, resta dell'operatore del nodo."
  },
  {
    "id": "installare-repeater--configura-il-nodo-come-repeater",
    "page": "Repeater",
    "title": "Configura il nodo come repeater",
    "url": "https://meshcore-ita.github.io/installare-repeater/#configura-il-nodo-come-repeater",
    "text": "Collegati alla console via USB o da un client admin e imposta un nome coerente con la convenzione della community, ad esempio set name IT-Torino-RPT-01 . Allinea il preset radio con set radio 869.618,62.5,8,8 , regola la potenza con set tx <dbm> senza eccedere il necessario, attiva powersaving on se il nodo è a batteria o solare, e limita il duty cycle al 10% con set dutycycle 10 (sui firmware precedenti alla 1.15 usa set af 9 ), come richiesto dalla sub-banda 869.4-869.65 MHz. Se serve cambia l'intervallo di annuncio con set flood.advert.interval <ore> . Aggiorna il repeater a un firmware recente (almeno 1.14, idealmente l'ultima release) prima di metterlo in servizio: le versioni…"
  },
  {
    "id": "installare-repeater--verifica-sul-campo",
    "page": "Repeater",
    "title": "Verifica sul campo",
    "url": "https://meshcore-ita.github.io/installare-repeater/#verifica-sul-campo",
    "text": "Dopo il riavvio, se hai accesso fisico usa neighbors via USB per controllare quali altri repeater il tuo sente direttamente (mostra solo gli ultimi 8 advert ricevuti). stats-radio e stats-core funzionano solo da collegamento seriale diretto: da remoto, tramite app o client admin, usa invece la richiesta di stato del repeater, che restituisce batteria, coda di trasmissione, noise floor, RSSI dell'ultimo pacchetto e contatori dei pacchetti inviati/ricevuti. Il riscontro più affidabile resta però quello umano: chiedi nel gruppo Telegram a chi ha un nodo nella tua zona di confermare che il tuo repeater compare tra i suoi contatti dopo l'advert."
  },
  {
    "id": "installare-repeater--pianifica-la-manutenzione",
    "page": "Repeater",
    "title": "Pianifica la manutenzione",
    "url": "https://meshcore-ita.github.io/installare-repeater/#pianifica-la-manutenzione",
    "text": "Un repeater condiviso va controllato periodicamente: verifica che compaia ancora negli advert altrui e tieni il firmware aggiornato via OTA (Wi-Fi su ESP32, DFU su nRF52), come descritto nella pagina dei comandi. Se il nodo sparisce, la causa più comune non è la radio ma l'alimentazione o l'orologio: la pagina soluzioni ai problemi più comuni di MeshCore copre entrambi i casi con diagnosi e comando risolutivo. Attenzione trasversale"
  },
  {
    "id": "installare-repeater--naming-coerente",
    "page": "Repeater",
    "title": "Naming coerente",
    "url": "https://meshcore-ita.github.io/installare-repeater/#naming-coerente",
    "text": "Usa la convenzione IT-<citta>-RPT-NN (ad esempio IT-Torino-RPT-01 ): rende immediato per chiunque nella mesh capire cosa vede tra i contatti."
  },
  {
    "id": "installare-repeater--preavviso-alla-community",
    "page": "Repeater",
    "title": "Preavviso alla community",
    "url": "https://meshcore-ita.github.io/installare-repeater/#preavviso-alla-community",
    "text": "Se il repeater è già in servizio, annuncia nel gruppo Telegram prima di cambiare preset radio o spostare l'antenna: un cambiamento non comunicato toglie copertura a chi non se lo aspetta."
  },
  {
    "id": "installare-repeater--cosa-succede-se-sparisce",
    "page": "Repeater",
    "title": "Cosa succede se sparisce",
    "url": "https://meshcore-ita.github.io/installare-repeater/#cosa-succede-se-sparisce",
    "text": "Un repeater che smette di comparire negli advert altrui non è necessariamente guasto: spesso è alimentazione esaurita o orologio disallineato. Da remoto controlla con la richiesta di stato del repeater da app; da collegamento USB diretto puoi usare anche stats-core e get radio . Scelte di alimentazione"
  },
  {
    "id": "installare-repeater--rete-poe-o-solare-quando-usarli",
    "page": "Repeater",
    "title": "Rete, PoE o solare: quando usarli",
    "url": "https://meshcore-ita.github.io/installare-repeater/#rete-poe-o-solare-quando-usarli",
    "text": "Opzioni di alimentazione per un repeater Alimentazione Quando usarla Note Rete elettrica Installazione indoor o punto con presa già disponibile. La più semplice e affidabile; nessun dimensionamento batteria. PoE Punto già raggiunto da un cablaggio di rete (tetto, sottotetto, armadio tecnico). Evita un secondo cavo di alimentazione separato dal dato. Pannello solare + batteria Palo o tetto isolato, senza rete elettrica nelle vicinanze. Richiede board a basso consumo (nRF52), powersaving on e dimensionamento sulla stagione peggiore. Domande frequenti"
  },
  {
    "id": "installare-repeater--faq-sull-installazione-di-un-repeater",
    "page": "Repeater",
    "title": "FAQ sull'installazione di un repeater",
    "url": "https://meshcore-ita.github.io/installare-repeater/#faq-sull-installazione-di-un-repeater",
    "text": "Per il quadro normativo vedi il preset radio italiano per MeshCore ; per le board adatte vedi la guida hardware ; per un problema dopo l'installazione vedi le soluzioni ai problemi più comuni . Per confrontarti con chi ha già installato un repeater vicino a te, il posto giusto è il gruppo Telegram MeshCore ITA ↗ ."
  },
  {
    "id": "mappa-copertura--il-mio-nodo-e-automaticamente-sulla-mappa-pubblica",
    "page": "Mappa",
    "title": "Il mio nodo è automaticamente sulla mappa pubblica?",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#il-mio-nodo-e-automaticamente-sulla-mappa-pubblica",
    "text": "Un companion no: devi caricarlo tu. Un repeater o un room server invece può comparire anche tramite il Map Auto Uploader di un altro utente, se trasmette la posizione nell'advert. Per un companion, apri l'app MeshCore, vai su \"Internet Map\" e scegli \"Add me to the Map\". Per un repeater o room server, aprilo dalla lista contatti, tocca \"Share\" e poi \"Upload to Internet Map\". Una volta caricato, il nodo è consultabile sulla mappa pubblica su map.meshcore.io."
  },
  {
    "id": "mappa-copertura--e-sicuro-pubblicare-la-posizione-di-un-nodo-domestico",
    "page": "Mappa",
    "title": "È sicuro pubblicare la posizione di un nodo domestico?",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#e-sicuro-pubblicare-la-posizione-di-un-nodo-domestico",
    "text": "È una scelta volontaria che va valutata caso per caso. Pubblicare la posizione esatta di un companion tenuto in casa rende identificabile pubblicamente dove abiti; per un nodo domestico molti preferiscono non caricarlo sulla mappa, oppure impostare una posizione approssimata invece delle coordinate precise. Per un repeater installato in un punto già pubblico (tetto condominiale, palo, sede di un'associazione) il rischio di privacy è minore."
  },
  {
    "id": "mappa-copertura--la-mappa-mostra-la-copertura-reale-della-mesh",
    "page": "Mappa",
    "title": "La mappa mostra la copertura reale della mesh?",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#la-mappa-mostra-la-copertura-reale-della-mesh",
    "text": "No. La mappa mostra solo i nodi che qualcuno ha caricato (il proprietario o, per repeater, room server e sensori, un auto uploader), non le aree effettivamente coperte dal segnale. Un'area senza puntini sulla mappa può comunque avere copertura da nodi non pubblicati, mentre un'area con più puntini non garantisce che i messaggi passino davvero tra quei nodi: per questo serve una verifica sul campo."
  },
  {
    "id": "mappa-copertura--come-verifico-la-copertura-reale-nella-mia-zona",
    "page": "Mappa",
    "title": "Come verifico la copertura reale nella mia zona?",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#come-verifico-la-copertura-reale-nella-mia-zona",
    "text": "Il modo più affidabile è un test con un secondo nodo: spostati nel punto che vuoi verificare. Se porti con te un secondo repeater, invia un advert e controlla con neighbors (funziona anche da remoto, ma elenca solo repeater) se quello fisso lo riceve; se porti un companion, richiedi da lì lo Status del tuo repeater e verifica che risponda. Per leggere RSSI e SNR da remoto usa la richiesta di Status del repeater nell'app, oppure stats-radio se sei collegato via USB (è un comando solo seriale). Sentire un advert non basta a garantire che un messaggio venga instradato con successo: conferma la copertura scambiando anche un messaggio di prova con un altro nodo della zona, e confrontati nel…"
  },
  {
    "id": "mappa-copertura--la-internet-map-di-meshcore",
    "page": "Mappa",
    "title": "La Internet Map di MeshCore",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#la-internet-map-di-meshcore",
    "text": "Una mappa pubblica e consultabile da chiunque, dove i proprietari dei nodi possono decidere di comparire. La Internet Map, consultabile su map.meshcore.io ↗ , è la mappa pubblica ufficiale dei nodi MeshCore. Ogni puntino rappresenta un companion, un repeater, un room server o un sensore con nome e posizione. Non sempre lo ha caricato chi gestisce il nodo: il Map Auto Uploader ↗ , collegato a un companion in ascolto, carica automaticamente i repeater, i room server e i sensori di cui riceve l'advert (mai i companion). Resta comunque un quadro parziale: un nodo acceso e perfettamente funzionante può non comparire semplicemente perché nessuno lo ha caricato. Serve principalmente per due cose:…"
  },
  {
    "id": "mappa-copertura--companion",
    "page": "Mappa",
    "title": "Companion",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#companion",
    "text": "Apri l'app MeshCore, vai su \"Internet Map\" e scegli \"Add me to the Map\". Il nodo comparirà sulla mappa pubblica con il nome e la posizione impostati sul companion."
  },
  {
    "id": "mappa-copertura--repeater-o-room-server",
    "page": "Mappa",
    "title": "Repeater o room server",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#repeater-o-room-server",
    "text": "Apri il nodo dalla lista contatti, tocca \"Share\" e poi \"Upload to Internet Map\". La posizione caricata è quella impostata sul nodo con set lat e set lon , descritti nella pagina dei comandi CLI per amministrare un nodo MeshCore . La pubblicazione manuale è reversibile: il nodo si rimuove dallo stesso companion usato per caricarlo. Un companion compare solo se lo carichi tu; un repeater o un room server può invece finire sulla mappa anche tramite l'auto uploader di qualcun altro, se il suo advert contiene la posizione. Per non trasmetterla usa set advert.loc none . Pubblicare il nodo sulla mappa conviene per un repeater o un room server pensato per servire altri, perché aiuta chi sta…"
  },
  {
    "id": "mappa-copertura--cosa-comporta-pubblicare-una-posizione",
    "page": "Mappa",
    "title": "Cosa comporta pubblicare una posizione",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#cosa-comporta-pubblicare-una-posizione",
    "text": "La mappa è pubblica: chiunque, non solo la community MeshCore, può consultarla su un browser. Caricare la posizione esatta di un companion tenuto in casa rende identificabile pubblicamente il tuo indirizzo, in modo permanente finché non rimuovi il nodo dalla mappa. Per un nodo domestico è ragionevole chiedersi se serva davvero comparire: se l'obiettivo è solo restare in contatto con la mesh locale, spesso non serve caricare il companion, mentre ha più senso caricare un eventuale repeater condiviso, la cui posizione fisica (un tetto, un palo, una sede) è già di fatto un punto pubblico e utile a chi vuole agganciarsi alla mesh. Se vuoi comunque comparire ma limitare l'esposizione, un…"
  },
  {
    "id": "mappa-copertura--mappa-dei-nodi-non-mappa-della-copertura",
    "page": "Mappa",
    "title": "Mappa dei nodi, non mappa della copertura",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#mappa-dei-nodi-non-mappa-della-copertura",
    "text": "Un puntino sulla mappa dice \"questo nodo esiste ed è stato dichiarato qui\", non \"questa zona è coperta dal segnale\". Questa distinzione è la fonte più comune di aspettative sbagliate. Un'area senza puntini può comunque avere copertura reale, garantita da repeater che i loro proprietari non hanno caricato: la mancanza di puntini non significa mancanza di rete. Al contrario, più puntini ravvicinati non garantiscono che i messaggi passino davvero tra quei nodi: la copertura LoRa dipende da altezza dell'antenna, ostacoli, orografia e potenza, fattori che la mappa non misura. Due nodi vicini sulla mappa possono essere separati da una collina che li rende reciprocamente sordi. C'è anche una…"
  },
  {
    "id": "mappa-copertura--come-stimare-la-copertura-reale",
    "page": "Mappa",
    "title": "Come stimare la copertura reale",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#come-stimare-la-copertura-reale",
    "text": "Segnali da controllare per stimare la copertura Comando Cosa dice sulla copertura neighbors Elenca gli altri repeater uditi direttamente di recente da un repeater (non i companion): dice chi è effettivamente in portata radio, non chi è sulla mappa. Funziona anche da remoto. stats-radio Mostra RSSI e SNR dell'ultimo pacchetto ricevuto, ma è un comando disponibile solo via USB (seriale): non puoi lanciarlo da remoto sull'app. Da remoto, usa la richiesta di Status del repeater nell'app, che riporta comunque l'ultimo RSSI. advert Forza un annuncio flood immediato, utile per un test rapido se il secondo nodo che porti nel punto da verificare è un repeater. Il test più affidabile resta pratico:…"
  },
  {
    "id": "mappa-copertura--faq-sulla-mappa-e-la-copertura",
    "page": "Mappa",
    "title": "FAQ sulla mappa e la copertura",
    "url": "https://meshcore-ita.github.io/mappa-copertura/#faq-sulla-mappa-e-la-copertura",
    "text": "Per approfondire i termini tecnici usati in questa pagina vedi il glossario MeshCore ; per confrontarti su copertura e installazioni nella tua zona vedi il gruppo Telegram MeshCore ITA ↗ ."
  },
  {
    "id": "app--qual-e-il-pin-per-accoppiare-il-nodo-via-bluetooth",
    "page": "App",
    "title": "Qual è il PIN per accoppiare il nodo via Bluetooth?",
    "url": "https://meshcore-ita.github.io/app/#qual-e-il-pin-per-accoppiare-il-nodo-via-bluetooth",
    "text": "Sulle board con schermo il PIN è casuale e compare sul display; su quelle senza schermo il default è 123456. Vale solo per un nodo con firmware Companion BLE: un repeater o room server non accetta mai connessioni Bluetooth, va amministrato via USB o da remoto via LoRa."
  },
  {
    "id": "app--perche-un-contatto-risulta-visto-molti-giorni-fa-anche-se-e-acceso",
    "page": "App",
    "title": "Perché un contatto risulta \"visto molti giorni fa\" anche se è acceso?",
    "url": "https://meshcore-ita.github.io/app/#perche-un-contatto-risulta-visto-molti-giorni-fa-anche-se-e-acceso",
    "text": "Quasi sempre è l'orologio, non la portata radio: se il nodo remoto ha l'ora sbagliata i suoi advert non aggiornano il \"last seen\". La pagina sui problemi comuni copre diagnosi e comandi per risincronizzarlo."
  },
  {
    "id": "app--posso-amministrare-un-repeater-via-bluetooth-come-un-companion",
    "page": "App",
    "title": "Posso amministrare un repeater via Bluetooth come un companion?",
    "url": "https://meshcore-ita.github.io/app/#posso-amministrare-un-repeater-via-bluetooth-come-un-companion",
    "text": "No: un repeater o room server non apre mai una connessione Bluetooth. Si amministra via USB con un client admin, oppure da remoto via LoRa collegandoti dall'app a un tuo companion."
  },
  {
    "id": "app--il-client-web-funziona-anche-da-smartphone",
    "page": "App",
    "title": "Il client web funziona anche da smartphone?",
    "url": "https://meshcore-ita.github.io/app/#il-client-web-funziona-anche-da-smartphone",
    "text": "Dipende dal browser: usa il Web Bluetooth, supportato da Chrome su Android e desktop ma non da Safari su iOS. Su iPhone conviene l'app nativa; da computer il client web si collega anche via USB."
  },
  {
    "id": "app--come-so-se-un-messaggio-diretto-e-arrivato-davvero",
    "page": "App",
    "title": "Come so se un messaggio diretto è arrivato davvero?",
    "url": "https://meshcore-ita.github.io/app/#come-so-se-un-messaggio-diretto-e-arrivato-davvero",
    "text": "Il client segnala inviato o consegnato in base alla conferma che torna dal destinatario; senza conferma entro il timeout ritenta da solo. Un messaggio di canale non ha invece conferma di consegna."
  },
  {
    "id": "app--non-il-primo-setup-come-si-usa-meshcore-ogni-giorno",
    "page": "App",
    "title": "Non il primo setup: come si usa MeshCore ogni giorno",
    "url": "https://meshcore-ita.github.io/app/#non-il-primo-setup-come-si-usa-meshcore-ogni-giorno",
    "text": "Se il nodo non è ancora flashato o accoppiato, parti dalla guida; questa pagina presuppone un nodo già configurato e allineato al preset radio condiviso. Una volta completata la guida passo passo a MeshCore in italiano , l'uso quotidiano passa quasi sempre da un client: l'app sul telefono o il client web dal computer. Il nodo LoRa resta acceso e fa da modem radio; il client è l'interfaccia con cui leggi e scrivi messaggi, gestisci i contatti e cambi le impostazioni. Questa pagina copre l'uso di tutti i giorni, non il flash del firmware né il primo accoppiamento. Client"
  },
  {
    "id": "app--tre-strade-per-parlare-col-nodo",
    "page": "App",
    "title": "Tre strade per parlare col nodo",
    "url": "https://meshcore-ita.github.io/app/#tre-strade-per-parlare-col-nodo",
    "text": "Il nodo companion resta lo stesso; cambia solo il dispositivo con cui ti ci colleghi."
  },
  {
    "id": "app--app-android",
    "page": "App",
    "title": "App Android",
    "url": "https://meshcore-ita.github.io/app/#app-android",
    "text": "Si installa dallo store del dispositivo e si collega al nodo companion via Bluetooth Low Energy: la strada più comoda per l'uso mobile quotidiano."
  },
  {
    "id": "app--app-ios",
    "page": "App",
    "title": "App iOS",
    "url": "https://meshcore-ita.github.io/app/#app-ios",
    "text": "Stessa app, stessa interfaccia, stesso accoppiamento BLE: su iPhone e iPad la connessione Bluetooth funziona come su Android."
  },
  {
    "id": "app--client-web",
    "page": "App",
    "title": "Client web",
    "url": "https://meshcore-ita.github.io/app/#client-web",
    "text": "Su app.meshcore.nz ↗ , senza installare nulla: Web Bluetooth del browser oppure connessione USB seriale, comoda da computer. Accoppiamento"
  },
  {
    "id": "app--connettersi-al-nodo-bluetooth-o-usb",
    "page": "App",
    "title": "Connettersi al nodo: Bluetooth o USB",
    "url": "https://meshcore-ita.github.io/app/#connettersi-al-nodo-bluetooth-o-usb",
    "text": "Un nodo con firmware Companion BLE si accoppia cercandolo tra i dispositivi Bluetooth e inserendo il PIN: sulle board con schermo è casuale e compare sul display, su quelle senza schermo il default è 123456 . Un nodo Companion USB-only, o semplicemente collegato via cavo, si raggiunge invece con una connessione seriale, supportata dall'app Android e dal client web (l'app iOS si collega via Bluetooth). Un dettaglio spesso frainteso: un nodo con firmware repeater o room server non apre mai una connessione Bluetooth diretta; per amministrarlo servono un client admin via USB oppure la gestione remota via LoRa dall'app, collegandoti prima a un tuo companion. Interfaccia"
  },
  {
    "id": "app--contatti-messaggi-diretti-canali-e-room-server",
    "page": "App",
    "title": "Contatti, messaggi diretti, canali e room server",
    "url": "https://meshcore-ita.github.io/app/#contatti-messaggi-diretti-canali-e-room-server",
    "text": "L'elenco contatti è il punto centrale del client: raccoglie ogni nodo di cui hai ricevuto un advert, con l'indicazione di quando è stato \"visto\" l'ultima volta. Un contatto normale apre una chat diretta uno-a-uno; i canali funzionano invece come una bacheca condivisa in flood, dove chiunque nel canale legge tutti i messaggi. Un room server è diverso da entrambi: è un server BBS che conserva gli ultimi 32 messaggi e ti invia quelli non ancora letti, così puoi tornare online più tardi e recuperarli, invece di perderli come accade con un canale se sei fuori portata al momento dell'invio. Contatti"
  },
  {
    "id": "app--come-si-aggiunge-e-si-riscopre-un-contatto",
    "page": "App",
    "title": "Come si aggiunge (e si riscopre) un contatto",
    "url": "https://meshcore-ita.github.io/app/#come-si-aggiunge-e-si-riscopre-un-contatto",
    "text": "Un contatto compare automaticamente quando il tuo nodo riceve il suo advert, diretto o ripetuto da un repeater della mesh; da lì puoi salvarlo in modo permanente. Un companion invia il proprio advert solo su richiesta esplicita dell'utente, non periodicamente: se un nodo vicino non ti trova tra i suoi contatti, la soluzione più semplice è inviarne uno nuovo dal client. Se invece un contatto già noto risulta \"visto\" molti giorni fa pur essendo acceso, la causa quasi sempre non è la portata radio ma l'orologio: un advert con timestamp non plausibile non aggiorna il \"last seen\". La pagina sulla risoluzione dei problemi più comuni di MeshCore copre diagnosi e comandi per risincronizzare l'ora.…"
  },
  {
    "id": "app--canale-o-messaggio-diretto-cosa-cambia-in-pratica",
    "page": "App",
    "title": "Canale o messaggio diretto: cosa cambia in pratica",
    "url": "https://meshcore-ita.github.io/app/#canale-o-messaggio-diretto-cosa-cambia-in-pratica",
    "text": "Un messaggio di canale viaggia sempre in flood: parte, viene ripetuto da ogni repeater che lo sente e raggiunge chiunque sia nel canale in quel momento, senza conferma di consegna. Un messaggio diretto funziona diversamente: il primo invio raggiunge comunque il destinatario in flood, ma la conferma di consegna che torna indietro porta con sé i repeater attraversati, e da quel momento il client riusa quel percorso per i messaggi successivi. In pratica un canale è immediato ma \"spara e spera\"; un diretto è più lento al primo invio — deve scoprire il percorso — ma più affidabile e più veloce in seguito, perché non deve più floodare l'intera mesh. Il confronto tecnico completo con il \"managed…"
  },
  {
    "id": "app--cosa-puoi-cambiare-sul-nodo-dal-client",
    "page": "App",
    "title": "Cosa puoi cambiare sul nodo dal client",
    "url": "https://meshcore-ita.github.io/app/#cosa-puoi-cambiare-sul-nodo-dal-client",
    "text": "Dal client puoi modificare le impostazioni principali del nodo senza toccare la CLI: il nome (convenzione IT-<citta>-NN descritta nella guida), il preset radio — frequenza, banda, spreading factor e coding rate, sempre allineati al preset radio italiano per MeshCore — e la potenza di trasmissione, da tenere solo quanto serve per la copertura richiesta. Le stesse impostazioni sono raggiungibili via riga di comando; l'elenco completo è nella pagina comandi CLI per amministrare un nodo MeshCore , utile soprattutto per un repeater che il client BLE non raggiunge direttamente. Mappa e batteria"
  },
  {
    "id": "app--mappa-pubblica-e-autonomia-del-companion",
    "page": "App",
    "title": "Mappa pubblica e autonomia del companion",
    "url": "https://meshcore-ita.github.io/app/#mappa-pubblica-e-autonomia-del-companion",
    "text": "Dal client puoi caricare il tuo nodo sulla mappa pubblica map.meshcore.io: la procedura, diversa per un companion rispetto a un repeater o room server, è nella pagina delle domande frequenti su MeshCore in italiano ; per leggere cosa mostra la mappa vedi la pagina dedicata alla mappa di copertura MeshCore . Sul fronte batteria, un companion connesso via Bluetooth consuma più di un nodo lasciato solo in ricezione: se lo usi come base fissa, alimentarlo via USB evita sorprese; in mobilità il consumo dipende soprattutto da quanto a lungo l'app resta connessa via BLE. Domande frequenti"
  },
  {
    "id": "regioni--perche-meshcore-cresce-regione-per-regione",
    "page": "Regioni",
    "title": "Perché MeshCore cresce regione per regione",
    "url": "https://meshcore-ita.github.io/regioni/#perche-meshcore-cresce-regione-per-regione",
    "text": "Un nodo LoRa parla con chi ha vicino, non con l'Italia intera: la mesh si costruisce a partire da isole locali che si allargano. MeshCore non ha un server centrale: ogni nodo comunica solo con chi riesce a sentire in radio, direttamente o attraverso repeater intermedi. Due nodi a 400 km di distanza semplicemente non si sentono direttamente, qualunque sia il preset radio impostato (per collegarli serve una catena continua di repeater): non è un limite di configurazione, è fisica della propagazione LoRa. Per questo la community italiana organizza il gruppo Telegram con un topic per ciascuna regione: le discussioni utili — chi ha già copertura, dove serve un repeater, chi cerca un aggancio —…"
  },
  {
    "id": "regioni--tutte-le-regioni-italiane-nel-gruppo-telegram",
    "page": "Regioni",
    "title": "Tutte le regioni italiane nel gruppo Telegram",
    "url": "https://meshcore-ita.github.io/regioni/#tutte-le-regioni-italiane-nel-gruppo-telegram",
    "text": "Ogni regione ha un topic dedicato con prefisso IT · , dove si discute copertura, installazioni e aggancio tra nodi vicini. Topic regionali del gruppo Telegram MeshCore ITA Regione Topic Telegram Abruzzo Topic Abruzzo ↗ Basilicata Topic Basilicata ↗ Calabria Topic Calabria ↗ Campania Topic Campania ↗ Emilia-Romagna Topic Emilia-Romagna ↗ Friuli-Venezia Giulia Topic Friuli-Venezia Giulia ↗ Lazio Topic Lazio ↗ Liguria Topic Liguria ↗ Lombardia Topic Lombardia ↗ Marche Topic Marche ↗ Molise Topic Molise ↗ Piemonte Topic Piemonte ↗ Puglia Topic Puglia ↗ Sardegna Topic Sardegna ↗ Sicilia Topic Sicilia ↗ Toscana Topic Toscana ↗ Trentino-Alto Adige Topic Trentino-Alto Adige ↗ Umbria Topic Umbria ↗…"
  },
  {
    "id": "regioni--cosa-scrivere-quando-arrivi-nel-topic-della-tua-regione",
    "page": "Regioni",
    "title": "Cosa scrivere quando arrivi nel topic della tua regione",
    "url": "https://meshcore-ita.github.io/regioni/#cosa-scrivere-quando-arrivi-nel-topic-della-tua-regione",
    "text": "Un messaggio di presentazione utile è breve ma specifico: indica la zona di massima (comune o area, non serve l'indirizzo esatto), il tipo di nodo che hai — companion, repeater o room server — e il tipo di antenna e installazione, ad esempio \"companion portatile con antenna stock\" oppure \"repeater fisso in terrazzo a 15 metri con antenna 5.8 dBi\". Specifica anche cosa cerchi: se stai solo verificando se c'è copertura vicino a te, se cerchi un aggancio con un nodo esistente, o se hai un repeater da proporre come punto condiviso di zona. Più il messaggio è concreto, più è facile per chi è già attivo nella tua area capire se e come collegarti, invece di dover fare domande di chiarimento.…"
  },
  {
    "id": "regioni--da-nodi-isolati-a-mesh-locale",
    "page": "Regioni",
    "title": "Da nodi isolati a mesh locale",
    "url": "https://meshcore-ita.github.io/regioni/#da-nodi-isolati-a-mesh-locale",
    "text": "Un aggancio tra due nodi vicini si verifica concretamente, non si stima a tavolino: dopo esservi messi d'accordo nel topic regionale, allineate entrambi i nodi allo stesso preset radio italiano per MeshCore — nodi su preset diversi non si sentono anche se a pochi metri — e poi inviate un advert da entrambe le parti per verificare che ciascuno compaia nei contatti dell'altro. Se l'aggancio diretto non funziona per orografia o distanza, il passo successivo è capire se un repeater esistente nella zona può fare da ponte tra i due nodi: chi lo gestisce può confermarlo nel topic. Da qui la mesh locale cresce per aggiunte successive: ogni nuovo nodo che si aggancia a uno già presente estende…"
  },
  {
    "id": "regioni--proporre-un-repeater-di-zona",
    "page": "Regioni",
    "title": "Proporre un repeater di zona",
    "url": "https://meshcore-ita.github.io/regioni/#proporre-un-repeater-di-zona",
    "text": "Se hai una posizione in quota o comunque sopraelevata rispetto agli ostacoli locali — un tetto, un traliccio, un'altura — puoi valutare di installare un repeater condiviso invece di un secondo companion. Prima di procedere, verifica nel topic della tua regione se qualcuno copre già la tua zona: un repeater doppione a poca distanza da uno esistente aggiunge poco e complica la disambiguazione dei percorsi sulla mesh. Se la copertura manca davvero, la pagina come installare un repeater MeshCore copre l'installazione passo passo, dalla scelta della board all'amministrazione via CLI; una volta operativo, annuncialo nel topic regionale e valuta di caricarlo sulla mappa pubblica, così chi è nella…"
  },
  {
    "id": "regioni--la-copertura-non-e-garantita-va-verificata-sul-campo",
    "page": "Regioni",
    "title": "La copertura non è garantita: va verificata sul campo",
    "url": "https://meshcore-ita.github.io/regioni/#la-copertura-non-e-garantita-va-verificata-sul-campo",
    "text": "Nessuna delle informazioni raccolte nei topic regionali, né la presenza di un repeater sulla mappa pubblica, sostituisce una verifica reale. Orografia, ostacoli, altezza dell'antenna e persino le condizioni atmosferiche influiscono sulla portata effettiva più della distanza in linea d'aria: un repeater segnalato come attivo può non raggiungere un punto che sembra vicino sulla carta. Prima di contare su una copertura per un uso critico, verificala di persona con un contatto reale e uno scambio di messaggi, e tienila aggiornata nel topic regionale se cambia: un nodo spento o rimosso senza avviso lascia altri a fare affidamento su una copertura che non c'è più. Per approfondire i fattori che…"
  },
  {
    "id": "normativa--meshcore-sul-preset-869-618-mhz-richiede-una-licenza-radioamatoriale",
    "page": "Normativa",
    "title": "MeshCore sul preset 869.618 MHz richiede una licenza radioamatoriale?",
    "url": "https://meshcore-ita.github.io/normativa/#meshcore-sul-preset-869-618-mhz-richiede-una-licenza-radioamatoriale",
    "text": "No. La sub-banda 869.4-869.65 MHz è ad uso libero per apparati a corto raggio entro i limiti di potenza (500 mW ERP) e duty cycle (10%) fissati dalla norma armonizzata ETSI EN 300 220-2 e recepiti nel Piano Nazionale di Ripartizione delle Frequenze. Non serve nominativo né autorizzazione generale."
  },
  {
    "id": "normativa--posso-alzare-la-potenza-di-trasmissione-oltre-il-default-con-set-tx",
    "page": "Normativa",
    "title": "Posso alzare la potenza di trasmissione oltre il default con set tx?",
    "url": "https://meshcore-ita.github.io/normativa/#posso-alzare-la-potenza-di-trasmissione-oltre-il-default-con-set-tx",
    "text": "Solo restando entro il limite di 500 mW ERP della sub-banda 869.4-869.65 MHz, calcolato sottraendo il guadagno dell'antenna (in dBd) e sommando la perdita di cavo alla potenza in uscita dal radio. Il rispetto del limite resta responsabilità di chi configura il nodo."
  },
  {
    "id": "normativa--posso-usare-meshcore-in-banda-radioamatoriale-con-il-mio-nominativo",
    "page": "Normativa",
    "title": "Posso usare MeshCore in banda radioamatoriale con il mio nominativo?",
    "url": "https://meshcore-ita.github.io/normativa/#posso-usare-meshcore-in-banda-radioamatoriale-con-il-mio-nominativo",
    "text": "Non in modo conforme: MeshCore cifra canali e messaggi diretti, mentre le trasmissioni radioamatoriali non possono essere rese volutamente incomprensibili a terzi, salvo il controllo di satelliti. Restare sulla sub-banda 869.4-869.65 MHz ad uso libero, oppure sulla banda LPD 433 MHz, evita il conflitto."
  },
  {
    "id": "normativa--chi-controlla-che-il-duty-cycle-del-10-sia-rispettato",
    "page": "Normativa",
    "title": "Chi controlla che il duty cycle del 10% sia rispettato?",
    "url": "https://meshcore-ita.github.io/normativa/#chi-controlla-che-il-duty-cycle-del-10-sia-rispettato",
    "text": "Nessun ente misura in automatico il duty cycle dei singoli nodi: il limite è normativo e la sua osservanza è responsabilità dell'operatore. Il traffico tipico di una mesh resta sotto il 10%, ma un uso anomalo (ad esempio un loop di flood) può superarlo: il firmware di default interviene solo al 50% e il preset radio non cambia questo valore, quindi va impostato a mano con set dutycycle 10."
  },
  {
    "id": "normativa--le-sub-bande-863-870-mhz-rilevanti-per-meshcore",
    "page": "Normativa",
    "title": "Le sub-bande 863-870 MHz rilevanti per MeshCore",
    "url": "https://meshcore-ita.github.io/normativa/#le-sub-bande-863-870-mhz-rilevanti-per-meshcore",
    "text": "Solo tre sub-bande contano per un nodo MeshCore in Italia: quella del preset condiviso e le due adiacenti spesso confuse con essa. Limiti di potenza e duty cycle, apparati a corto raggio non specifici 1 Sub-banda Potenza max Duty cycle Uso per MeshCore 868.000–868.600 MHz 25 mW e.r.p. ≤ 1% Non usata dal preset condiviso: potenza troppo bassa per un repeater. 869.400–869.650 MHz 500 mW e.r.p. ≤ 10% Sub-banda del preset radio condiviso (869.618 MHz). 869.700–870.000 MHz 5 mW e.r.p. (oppure 25 mW con duty cycle ≤ 1%) Nessun limite (oppure ≤ 1%) Non usata: 5 mW è troppo poco, 25 mW impone un duty cycle più stretto di quello della sub-banda del preset. Il preset condiviso 869.618 MHz, BW 62.5…"
  },
  {
    "id": "normativa--erp-eirp-e-come-si-calcola-la-potenza-massima-consentita",
    "page": "Normativa",
    "title": "ERP, EIRP e come si calcola la potenza massima consentita",
    "url": "https://meshcore-ita.github.io/normativa/#erp-eirp-e-come-si-calcola-la-potenza-massima-consentita",
    "text": "L'ERP ( effective radiated power ) è la potenza misurata rispetto a un'antenna dipolo a mezz'onda di riferimento: è la grandezza usata dalla norma ETSI EN 300 220 e quindi il limite che conta per MeshCore in Italia. L'EIRP ( equivalent isotropically radiated power ), usata più spesso nelle schede tecniche dei chip radio, è invece riferita a un'antenna isotropica ideale. La differenza tra i due riferimenti è una costante fisica: EIRP = ERP + 2.15 dB . La norma definisce l'ERP come la potenza in uscita dal connettore d'antenna corretta per il guadagno dell'antenna stessa, espresso in dBd (relativo al dipolo) 2 . Le antenne in commercio dichiarano però il guadagno in dBi: va convertito…"
  },
  {
    "id": "normativa--cosa-conta-per-il-10-di-duty-cycle",
    "page": "Normativa",
    "title": "Cosa conta per il 10% di duty cycle",
    "url": "https://meshcore-ita.github.io/normativa/#cosa-conta-per-il-10-di-duty-cycle",
    "text": "Il duty cycle del 10% nella sub-banda 869.4–869.65 MHz 1 è una frazione di tempo, non di pacchetti: significa al massimo 6 minuti di trasmissione effettiva ogni ora, per singolo dispositivo, indipendentemente da quanti pacchetti vengono inviati in quella finestra. Un pacchetto LoRa più lungo (SF alto, banda stretta, CR alto) consuma più duty cycle di uno breve a parità di dati trasmessi, perché il limite è sul tempo che il trasmettitore resta acceso, non sui byte inviati. Il firmware limita il duty cycle con set dutycycle <1-100> (default 50%, firmware ≥ 1.15) o il parametro deprecato set af <0-9> sulle versioni precedenti. Il default supera ampiamente il 10% consentito dalla sub-banda…"
  },
  {
    "id": "normativa--perche-queste-frequenze-sono-ad-uso-libero",
    "page": "Normativa",
    "title": "Perché queste frequenze sono ad uso libero",
    "url": "https://meshcore-ita.github.io/normativa/#perche-queste-frequenze-sono-ad-uso-libero",
    "text": "Le tre sub-bande della tabella sopra rientrano nella categoria degli apparati a corto raggio non specifici (SRD), disciplinata a livello europeo dalla decisione di armonizzazione dello spettro 2006/771/CE (aggiornata da ultimo dalla decisione di esecuzione (UE) 2025/105) e dalla relativa norma tecnica armonizzata ETSI EN 300 220-2 1 . In Italia questa allocazione è recepita nel Piano Nazionale di Ripartizione delle Frequenze (PNRF), approvato con decreto ministeriale del 31 agosto 2022 e pubblicato nel Supplemento ordinario n. 35 alla Gazzetta Ufficiale n. 214 del 13 settembre 2022 3 , ai sensi del Codice delle comunicazioni elettroniche (decreto legislativo 1° agosto 2003, n. 259) 4 . Per…"
  },
  {
    "id": "normativa--lpd-433-mhz-libero-uso-ma-non-e-la-banda-radioamatoriale",
    "page": "Normativa",
    "title": "LPD 433 MHz: libero uso, ma non è la banda radioamatoriale",
    "url": "https://meshcore-ita.github.io/normativa/#lpd-433-mhz-libero-uso-ma-non-e-la-banda-radioamatoriale",
    "text": "La sub-banda 433.050–434.790 MHz è anch'essa ad uso libero per SRD, con potenza massima 10 mW e.r.p. e duty cycle massimo del 10% sull'intera banda 1 : è la stessa banda su cui operano i dispositivi LPD (Low Power Device) commerciali. Fino a 434 MHz si sovrappone alla banda 430-434 MHz, attribuita in Italia in via secondaria anche al servizio di radioamatore 3 : stessa porzione di spettro, ma due statuti giuridici diversi. Un nodo MeshCore configurato su questa sub-banda a 10 mW e.r.p. resta nell'uso libero SRD, senza bisogno di nominativo; usare invece i privilegi di potenza più alta della banda radioamatoriale richiederebbe una licenza e ricadrebbe nel problema descritto nella sezione…"
  },
  {
    "id": "normativa--perche-meshcore-non-e-compatibile-con-l-uso-radioamatoriale",
    "page": "Normativa",
    "title": "Perché MeshCore non è compatibile con l'uso radioamatoriale",
    "url": "https://meshcore-ita.github.io/normativa/#perche-meshcore-non-e-compatibile-con-l-uso-radioamatoriale",
    "text": "MeshCore cifra il contenuto dei canali e dei messaggi diretti per progetto. Il Regolamento delle radiocomunicazioni dell'ITU, che integra la Costituzione e la Convenzione ITU ratificate dall'Italia con legge 31 gennaio 1996, n. 61 ed è richiamato nel PNRF 3 , vieta nelle trasmissioni tra stazioni radioamatoriali di paesi diversi le codifiche il cui scopo sia nascondere il significato delle comunicazioni, con la sola eccezione dei segnali di controllo verso satelliti radioamatoriali 6 . La normativa italiana sui radioamatori (allegato 26 al Codice delle comunicazioni elettroniche, sostituito dal decreto ministeriale 1° marzo 2021) impone inoltre che le comunicazioni fra stazioni di…"
  },
  {
    "id": "normativa--faq-sulla-normativa",
    "page": "Normativa",
    "title": "FAQ sulla normativa",
    "url": "https://meshcore-ita.github.io/normativa/#faq-sulla-normativa",
    "text": "Per la configurazione del preset radio vedi preset radio MeshCore Italia ; per l'installazione di un nodo fisso vedi installare un repeater ; per altri dubbi tecnici vedi le FAQ . Riferimenti"
  },
  {
    "id": "normativa--fonti",
    "page": "Normativa",
    "title": "Fonti",
    "url": "https://meshcore-ita.github.io/normativa/#fonti",
    "text": "ETSI, EN 300 220-2 V3.2.1 — Short Range Devices (SRD) operating in the frequency range 25 MHz to 1 000 MHz; Part 2 , Annex B, 2018-06. etsi.org ↗ ETSI, EN 300 220-1 V3.1.1 — Short Range Devices (SRD) operating in the frequency range 25 MHz to 1 000 MHz; Part 1 , clausola 5.2.1-5.2.2, 2017-02. etsi.org ↗ Ministero dello Sviluppo Economico, decreto 31 agosto 2022, Piano nazionale di ripartizione delle frequenze tra 0 e 3000 GHz , Gazzetta Ufficiale n. 214 del 13 settembre 2022, Supplemento ordinario n. 35. gazzettaufficiale.it ↗ Decreto legislativo 1° agosto 2003, n. 259, Codice delle comunicazioni elettroniche . normattiva.it ↗ Ministero dello Sviluppo Economico, decreto 1° marzo 2021,…"
  },
  {
    "id": "link-budget--perche-due-nodi-con-margine-di-segnale-abbondante-a-volte-non-si-sentono-comunque",
    "page": "Portata e link budget",
    "title": "Perché due nodi con margine di segnale abbondante a volte non si sentono comunque?",
    "url": "https://meshcore-ita.github.io/link-budget/#perche-due-nodi-con-margine-di-segnale-abbondante-a-volte-non-si-sentono-comunque",
    "text": "Perché il calcolo di margine basato sulla sola perdita di spazio libero (FSPL) ignora gli ostacoli reali. Anche con decine di dB di margine teorico, un edificio, una collina o della vegetazione che invadono la prima zona di Fresnel introducono una perdita di diffrazione aggiuntiva non compresa nella FSPL: in pratica è quasi sempre la linea di vista libera, non la potenza disponibile, a limitare la portata reale in Italia."
  },
  {
    "id": "link-budget--qual-e-la-sensibilita-reale-del-preset-radio-italiano",
    "page": "Portata e link budget",
    "title": "Qual è la sensibilità reale del preset radio italiano?",
    "url": "https://meshcore-ita.github.io/link-budget/#qual-e-la-sensibilita-reale-del-preset-radio-italiano",
    "text": "Il datasheet del chip SX1262 tabula la sensibilità LoRa in guadagno boosted solo per SF7 e SF12 a banda 10.4, 125, 250 e 500 kHz, non per la combinazione SF8/62.5 kHz del preset italiano. Interpolando linearmente tra i due estremi tabulati a 125 kHz e scalando di circa 3 dB per il dimezzamento della banda a 62.5 kHz si stima una sensibilità di circa -130 dBm."
  },
  {
    "id": "link-budget--conviene-un-cavo-coassiale-lungo-per-portare-l-antenna-piu-in-alto",
    "page": "Portata e link budget",
    "title": "Conviene un cavo coassiale lungo per portare l'antenna più in alto?",
    "url": "https://meshcore-ita.github.io/link-budget/#conviene-un-cavo-coassiale-lungo-per-portare-l-antenna-piu-in-alto",
    "text": "Solo se il guadagno di quota supera la perdita del cavo aggiuntivo. Un cavo economico come l'RG-58 perde oltre 4 dB ogni 10 metri a 869 MHz, cioè più che dimezzare la potenza trasmessa: per run superiori a pochi metri conviene un cavo a bassa perdita come l'LMR-400, oppure spostare il radio vicino all'antenna e portare giù solo l'alimentazione e i dati."
  },
  {
    "id": "link-budget--un-piccolo-pannello-solare-basta-per-un-nodo-nrf52-sempre-acceso",
    "page": "Portata e link budget",
    "title": "Un piccolo pannello solare basta per un nodo nRF52 sempre acceso?",
    "url": "https://meshcore-ita.github.io/link-budget/#un-piccolo-pannello-solare-basta-per-un-nodo-nrf52-sempre-acceso",
    "text": "Nell'esempio di dimensionamento con un consumo medio di 30 mA a 3.7 V (circa 2.7 Wh al giorno) e l'irraggiamento di dicembre nel Nord Italia su un pannello inclinato per l'inverno, bastano pochi Watt di picco per coprire il fabbisogno con margine; la scelta pratica tipica da 5-10 W lascia comunque ampio margine per giornate nuvolose consecutive e perdite del regolatore di carica."
  },
  {
    "id": "link-budget--perche-la-portata-non-si-stima-in-chilometri",
    "page": "Portata e link budget",
    "title": "Perché la portata non si stima in chilometri",
    "url": "https://meshcore-ita.github.io/link-budget/#perche-la-portata-non-si-stima-in-chilometri",
    "text": "Un collegamento radio funziona se, sommando guadagni e perdite in dB, il segnale arriva al ricevitore sopra la sua soglia minima di sensibilità. Il link budget di un collegamento wireless è la somma algebrica di tutti i guadagni e le perdite tra il trasmettitore e il ricevitore. Nella forma generale usata dalle note applicative Semtech per LoRa 1 è: P_rx = P_tx + G_sistema − L_sistema − L_canale − M dove M è un margine di fading aggiuntivo. Per un collegamento punto-punto con antenna e cavo distinti su entrambi i lati, la stessa equazione si riscrive nella forma pratica usata in questa pagina: P_tx + G_tx − L_cavo_tx + G_rx − L_cavo_rx − L_path ≥ sensibilità del ricevitore Se il risultato…"
  },
  {
    "id": "link-budget--sensibilita-del-chip-sx1262-sul-preset-italiano",
    "page": "Portata e link budget",
    "title": "Sensibilità del chip SX1262 sul preset italiano",
    "url": "https://meshcore-ita.github.io/link-budget/#sensibilita-del-chip-sx1262-sul-preset-italiano",
    "text": "Il datasheet non tabula direttamente SF8 a 62.5 kHz: la sensibilità del preset condiviso va ricavata per interpolazione. La Tabella 3-8 \"Receive Mode Specifications\" del datasheet Semtech SX1261/2 (pagina 19 di 111) riporta la sensibilità LoRa a guadagno boosted solo per gli estremi SF7 e SF12, alle bande 10.4, 125, 250 e 500 kHz 2 . Né SF8 né la banda 62.5 kHz del preset italiano compaiono come riga propria. Il valore più vicino tabulato è la banda 125 kHz: -124 dBm a SF7, -137 dBm a SF12. Interpolando linearmente tra i due estremi (passo di circa 2.6 dB per spreading factor) e poi scalando di -3 dB per il dimezzamento della banda da 125 a 62.5 kHz — dimezzare la banda dimezza la potenza…"
  },
  {
    "id": "link-budget--perdita-di-spazio-libero-a-869-mhz",
    "page": "Portata e link budget",
    "title": "Perdita di spazio libero a 869 MHz",
    "url": "https://meshcore-ita.github.io/link-budget/#perdita-di-spazio-libero-a-869-mhz",
    "text": "La FSPL da sola lascia margini enormi anche a 50 km: quasi mai è lei a fermare un collegamento MeshCore in Italia. La perdita di spazio libero (free space path loss, FSPL) in decibel è FSPL = 20·log₁₀(d_km) + 20·log₁₀(f_MHz) + 32.44 . Applicandola a 869.618 MHz, con 27 dBm irradiati da antenne a 0 dBi, entro il limite di potenza di 500 mW ERP (27 dBm ERP) della sub-banda 869.4-869.65 MHz 3 — limiti approfonditi nella pagina sulla normativa delle sub-bande libere — e la sensibilità stimata di circa -129.6 dBm per SF8/BW62.5 kHz: FSPL e margine teorico a 869.618 MHz, 27 dBm EIRP, sensibilità -129.6 dBm Distanza FSPL Margine (antenne unitarie, no ostacoli) 1 km 91.2 dB +65.4 dB 5 km 105.2 dB…"
  },
  {
    "id": "link-budget--quanto-costa-in-db-il-cavo-coassiale",
    "page": "Portata e link budget",
    "title": "Quanto costa in dB il cavo coassiale",
    "url": "https://meshcore-ita.github.io/link-budget/#quanto-costa-in-db-il-cavo-coassiale",
    "text": "Un cavo economico può vanificare in pochi metri il guadagno di un'antenna migliore. Perdita indicativa per 10 m di cavo coassiale a ~869-900 MHz Cavo Perdita / 10 m Fonte RG-58 ≈4.3 dB Crown Electronics, 13 dB/100 ft a 900 MHz (valore tabulato più vicino) 7 RG-213 ≈2.5 dB FeedFlex RG213/U, 24.9 dB/100 m a 900 MHz (valore tabulato più vicino) 6 LMR-400 ≈1.3 dB Times Microwave, formula datasheet a 869.618 MHz 5 4.3 dB persi in soli 10 m di RG-58 equivalgono a lasciare a terra quasi due terzi della potenza trasmessa. La regola pratica resta la stessa: tenere il cavo il più corto possibile, e se la distanza tra radio e antenna è superiore a qualche metro conviene un cavo a bassa perdita come…"
  },
  {
    "id": "link-budget--strumenti-gratuiti-per-simulare-la-copertura",
    "page": "Portata e link budget",
    "title": "Strumenti gratuiti per simulare la copertura",
    "url": "https://meshcore-ita.github.io/link-budget/#strumenti-gratuiti-per-simulare-la-copertura",
    "text": "Simulano il percorso su un modello del terreno, non sostituiscono una verifica sul campo."
  },
  {
    "id": "link-budget--heywhatsthat-8",
    "page": "Portata e link budget",
    "title": "HeyWhatsThat 8",
    "url": "https://meshcore-ita.github.io/link-budget/#heywhatsthat-8",
    "text": "Calcola il profilo altimetrico e la linea di vista da un punto verso qualsiasi direzione, gratis e senza installazione, usando dati di elevazione globali. Utile per un primo controllo rapido degli ostacoli tra due siti candidati."
  },
  {
    "id": "link-budget--radio-mobile-online-9",
    "page": "Portata e link budget",
    "title": "Radio Mobile Online 9",
    "url": "https://meshcore-ita.github.io/link-budget/#radio-mobile-online-9",
    "text": "Software dedicato alla radioamatoriale che simula un collegamento punto-punto o la copertura di un repeater su terreno digitale, con parametri di frequenza, potenza e antenna configurabili."
  },
  {
    "id": "link-budget--splat-10",
    "page": "Portata e link budget",
    "title": "SPLAT! 10",
    "url": "https://meshcore-ita.github.io/link-budget/#splat-10",
    "text": "Strumento open source a riga di comando (Longley-Rice) per l'analisi di percorso e la mappa di copertura di un repeater, tra 20 MHz e 20 GHz. Più tecnico dei precedenti, adatto a chi vuole automatizzare più simulazioni. Questi strumenti stimano la copertura teorica sul modello del terreno: non sanno nulla di un edificio costruito di recente, della vegetazione stagionale o di un'antenna montata più bassa del previsto. Il riscontro definitivo resta il confronto con la mappa pubblica dei nodi effettivamente attivi e, meglio ancora, un test sul campo con neighbors (funziona anche da remoto, ma mostra solo gli 8 annunci più recenti) e stats-radio , comando disponibile solo via collegamento USB…"
  },
  {
    "id": "link-budget--dimensionare-un-pannello-solare-con-pvgis",
    "page": "Portata e link budget",
    "title": "Dimensionare un pannello solare con PVGIS",
    "url": "https://meshcore-ita.github.io/link-budget/#dimensionare-un-pannello-solare-con-pvgis",
    "text": "Esempio di calcolo per un nodo nRF52 a basso consumo nel mese più sfavorevole, dicembre nel Nord Italia. Il tool gratuito PVGIS della Commissione Europea 11 fornisce l'irraggiamento medio mensile per qualunque punto, su un piano inclinato a scelta. Esempio di dimensionamento, con ipotesi esplicite: Esempio: nodo nRF52, consumo medio dichiarato 30 mA a 3.7 V, dicembre, Torino Grandezza Valore Ipotesi Consumo medio 30 mA × 3.7 V = 111 mW Valore medio dichiarato dall'utente con powersaving on , non il picco in trasmissione Fabbisogno giornaliero 111 mW × 24 h ≈ 2.7 Wh/giorno Consumo costante nelle 24 ore Irraggiamento dicembre ≈3.6 kWh/m²/giorno Pannello inclinato 60° verso sud, media…"
  },
  {
    "id": "link-budget--faq-su-portata-e-link-budget",
    "page": "Portata e link budget",
    "title": "FAQ su portata e link budget",
    "url": "https://meshcore-ita.github.io/link-budget/#faq-su-portata-e-link-budget",
    "text": "Scelta dell'antenna"
  },
  {
    "id": "link-budget--direttivita-perche-il-guadagno-non-e-gratis",
    "page": "Portata e link budget",
    "title": "Direttività: perché il guadagno non è gratis",
    "url": "https://meshcore-ita.github.io/link-budget/#direttivita-perche-il-guadagno-non-e-gratis",
    "text": "Un'antenna non amplifica: ridistribuisce. Ogni dB di guadagno è energia tolta a una direzione e data a un'altra. Il guadagno di un'antenna passiva nasce solo dal restringere il diagramma di radiazione: il dipolo a mezz'onda irradia 2.15 dBi verso l'orizzonte perché non irradia nulla lungo il proprio asse 12 ; una Yagi arriva a 10-13 dBi perché concentra la stessa potenza in un cono di 35-50° e attenua tutto il resto di decine di dB. La relazione approssimata di Kraus lo quantifica: G ≈ 41253 / (HPBW_az · HPBW_el) , con le aperture a -3 dB in gradi 13 . Per una mesh la conseguenza è pratica: in città , con nodi in tutte le direzioni, un'antenna direttiva \"perde\" la maggior parte dei vicini,…"
  },
  {
    "id": "link-budget--fonti",
    "page": "Portata e link budget",
    "title": "Fonti",
    "url": "https://meshcore-ita.github.io/link-budget/#fonti",
    "text": "Semtech Corporation, AN1200.22 LoRa Modulation Basics , Revision 2, maggio 2015 (§5.3 Link Budget, §4.2 rumore/sensibilità). ea1jao.com/wp-content/uploads/2024/02/an1200.22.pdf Semtech Corporation, SX1261/2 datasheet , Rev. 1.2, giugno 2019, Tabella 3-8 \"Receive Mode Specifications\" (p. 19/111), §6.1.4 \"LoRa Time-on-Air\" (p. 41/111), nota LDRO (p. 39/111). cdn.sparkfun.com/assets/6/b/5/1/4/SX1262_datasheet.pdf ETSI, EN 300 220-2 V3.2.1 , giugno 2018 (limiti di potenza ERP e duty cycle per SRD 863-876 MHz). etsi.org/deliver/.../en_30022002v030201p.pdf ITU-R, Recommendation ITU-R P.526-16, Propagation by diffraction , novembre 2025 (§2.1 raggio zona di Fresnel, §2.3/2.5 criterio del 60% di…"
  },
  {
    "id": "blog/vesuvio-venezia-strumenti--cosa-e-successo",
    "page": "Blog",
    "title": "Cosa è successo",
    "url": "https://meshcore-ita.github.io/blog/vesuvio-venezia-strumenti/#cosa-e-successo",
    "text": "Il 22 dicembre Pietro, dal Veneto ma in quei giorni a Palermo, chiede nel gruppo se qualcuno ha già pensato a un ripetitore sul Faito, per collegare la Sicilia alla Campania. Giuliano risponde che il giorno dopo ne installano uno sul Vesuvio. Il 23, poco prima delle 13, IQ8GT-RPT-VESUVIO è acceso. Il 25 dicembre alle 23:46 il nodo di Pietro a Venezia riceve un suo annuncio. In linea d'aria sono 547 km , attraversati con 11 ripetitori : Napoli, T_Rotonda e Monte Calvo in Abruzzo, Ostia, Roma nord, Foligno, Gubbio, Urbino, un nodo di cui non si conosce la posizione, Monte Cesen e un ultimo ripetitore nel Veneziano. Uno degli 11 all'inizio era un mistero: Pietro ne aveva solo il codice, 5518 .…"
  },
  {
    "id": "blog/vesuvio-venezia-strumenti--cosa-dimostra-e-cosa-no",
    "page": "Blog",
    "title": "Cosa dimostra, e cosa no",
    "url": "https://meshcore-ita.github.io/blog/vesuvio-venezia-strumenti/#cosa-dimostra-e-cosa-no",
    "text": "È un bel risultato, ma va letto per quello che è: un annuncio, ricevuto in una direzione . Non è una conversazione fra Napoli e Venezia. Un messaggio diretto deve arrivare e la conferma deve tornare indietro, e con 11 passaggi basta che ne manchi uno. C'è poi un dettaglio nel firmware. Dalla versione 1.16.0 un ripetitore, con le impostazioni predefinite, non inoltra più gli annunci che hanno già fatto 8 passaggi ( flood.max.advert ). Questo ne ha fatti 11: almeno gli ultimi tre ripetitori, quindi, non applicavano quel limite, perché hanno un firmware precedente o un valore più alto. Il limite serve a risparmiare aria, come spiegato in Un canale per tutti , e non è un buon motivo per…"
  },
  {
    "id": "blog/vesuvio-venezia-strumenti--meshcore-tratte-la-cartolina-del-percorso",
    "page": "Blog",
    "title": "MeshCore Tratte: la cartolina del percorso",
    "url": "https://meshcore-ita.github.io/blog/vesuvio-venezia-strumenti/#meshcore-tratte-la-cartolina-del-percorso",
    "text": "Web app · codice (MIT) La mappa del percorso è piaciuta, e in due hanno chiesto come fosse fatta. Pietro ha risposto: «con un po' di codice e l'aiuto dell'AI». Il 29 dicembre, poco più di un giorno dopo la richiesta di poterla rifare, lo script era ripulito e pubblico. Ha due parti. La web app disegna la tratta e la esporta in PNG. Il percorso si può: comporre a mano, cercando i ripetitori per nome o per prefisso; ricavare dagli hop letti sul nodo, a 1 o 2 byte. Se più ripetitori hanno lo stesso prefisso, l'app propone il più coerente con la rotta e si può cambiare; importare da un file JSON prodotto dallo script. Le posizioni arrivano dalla mappa ufficiale e si aggiornano una volta al…"
  },
  {
    "id": "blog/vesuvio-venezia-strumenti--meshcore-tools-fin-dove-arriva-il-segnale",
    "page": "Blog",
    "title": "MeshCore Tools: fin dove arriva il segnale",
    "url": "https://meshcore-ita.github.io/blog/vesuvio-venezia-strumenti/#meshcore-tools-fin-dove-arriva-il-segnale",
    "text": "meshcore.sa-robotics.com Andrea, da Pesaro, non aveva ancora una radio quando ha presentato il suo servizio: lo ha creato per capire la copertura del segnale. Sono due strumenti, più una guida per chi comincia: Copertura : scegli un punto e l'altezza dell'antenna, e la mappa si colora dove il segnale dovrebbe arrivare; Percorso : scegli due punti, fino a 1.200 km di distanza, e il pianificatore dice se si sentono direttamente. Altrimenti cerca una catena di ripetitori già attivi e propone dove metterne di nuovi. Il calcolo considera il terreno, gli edifici e la vegetazione di OpenStreetMap. Il preset già selezionato è EU/UK Narrow, quello che usiamo in Italia. Senza registrarsi si possono…"
  },
  {
    "id": "blog/vesuvio-venezia-strumenti--in-lavorazione-un-nodo-che-muove-le-cose",
    "page": "Blog",
    "title": "In lavorazione: un nodo che muove le cose",
    "url": "https://meshcore-ita.github.io/blog/vesuvio-venezia-strumenti/#in-lavorazione-un-nodo-che-muove-le-cose",
    "text": "Un altro membro del gruppo sta lavorando a un firmware MeshCore per XIAO nRF52 che comanda relè e motori passo-passo . L'idea di partenza è orientare da soli i pannelli solari di un ripetitore. I comandi arrivano dalla CLI, da un'interfaccia web o da un altro nodo, con un messaggio come PASSWORD:RELAY1_ON . Il problema sono i pin: il modulo LoRa li occupa quasi tutti. Per ora ne ha recuperati due disattivando la UART e uno riservato al GPS, e i prossimi candidati sono i due dell'NFC. Il prototipo funziona, ma è fermo in attesa di nuove schede. Il codice non è ancora pubblico: quando lo sarà, ne riparleremo."
  },
  {
    "id": "blog/vesuvio-venezia-strumenti--se-stai-costruendo-qualcosa",
    "page": "Blog",
    "title": "Se stai costruendo qualcosa",
    "url": "https://meshcore-ita.github.io/blog/vesuvio-venezia-strumenti/#se-stai-costruendo-qualcosa",
    "text": "Oggi, con l'aiuto dell'AI, uno script nato per curiosità può diventare uno strumento in un paio di giorni. Va benissimo. Qualche accortezza lo rende utile anche agli altri: Pubblica il codice, con una licenza. È il modo più semplice per ricevere correzioni. L'avvertimento sui messaggi qui sopra viene proprio dal codice che Pietro ha pubblicato. Dichiara cosa trasmette. Uno strumento che ascolta non pesa su nessuno. Uno che invia messaggi o annunci consuma aria di tutti. Attenzione alle posizioni. Arrotonda quelle di casa, come fa lo script di Pietro. Rispetta i servizi degli altri. Scarica i dati una volta e conservali, e leggi le regole: l'EU MeshCore Analyzer, per esempio, non permette la…"
  },
  {
    "id": "blog/catalogo-awesome-meshcore--perche-cambiare",
    "page": "Blog",
    "title": "Perché cambiare",
    "url": "https://meshcore-ita.github.io/blog/catalogo-awesome-meshcore/#perche-cambiare",
    "text": "Quando abbiamo presentato awesome-meshcore le voci erano 160. A ottobre, nel percorso tra le risorse , erano 470. Oggi sono 483 , in 12 categorie, con community di 42 paesi . Un elenco in Markdown così lungo ha due problemi. Chi lo legge deve scorrere centinaia di righe per trovare il client giusto per il suo telefono o il gruppo della sua zona. Chi lo mantiene deve controllare a mano che una voce non sia duplicata, che sia nella sezione giusta e che il progetto sia ancora vivo. Per questo l'elenco ha preso la stessa forma di awesome-gpui , il catalogo che il team di Zed usa per i progetti GPUI: un file per progetto e un sito generato da quei file."
  },
  {
    "id": "blog/catalogo-awesome-meshcore--il-catalogo",
    "page": "Blog",
    "title": "Il catalogo",
    "url": "https://meshcore-ita.github.io/blog/catalogo-awesome-meshcore/#il-catalogo",
    "text": "Il catalogo è su meshcore-ita.github.io/awesome-meshcore . Ogni progetto è una scheda con nome, descrizione, categoria e i link al repository e al sito. Sopra le schede ci sono: la ricerca , che guarda nome, descrizione e gruppo: scrivi «Italy» o «T-Deck» e restano solo le voci che ti interessano; il filtro per categoria : client, librerie, integrazioni e bot, dashboard, analisi dei pacchetti, firmware, hardware, mappe, guide, community e così via; il filtro per gruppo , che compare quando scegli una categoria: la piattaforma per i client (Android, iOS, desktop, web, terminale), il tipo per firmware e hardware, il paese per le community; l'ordinamento per stelle o per nome . Ogni scelta…"
  },
  {
    "id": "blog/catalogo-awesome-meshcore--stelle-e-attivita",
    "page": "Blog",
    "title": "Stelle e attività",
    "url": "https://meshcore-ita.github.io/blog/catalogo-awesome-meshcore/#stelle-e-attivita",
    "text": "Due volte al giorno, alle 08:37 e alle 20:37 UTC, il catalogo viene ricostruito e per ogni repository GitHub chiede le stelle e la data dell'ultimo aggiornamento. Accanto alle stelle c'è un pallino: verde se il repository è stato aggiornato negli ultimi 30 giorni; giallo se l'ultimo aggiornamento è di 31–90 giorni fa; grigio se è fermo da più di 90 giorni; vuoto se il repository è archiviato. Le stelle dicono quanto è diffuso un progetto, il pallino se qualcuno ci sta ancora lavorando. Nel percorso di ottobre questo controllo l'avevamo fatto a mano, una voce alla volta: ora lo fa la build. Per i progetti fuori da GitHub (Codeberg, GitLab, siti) stelle e pallino non ci sono. Le app senza…"
  },
  {
    "id": "blog/catalogo-awesome-meshcore--lo-stesso-stile-del-sito",
    "page": "Blog",
    "title": "Lo stesso stile del sito",
    "url": "https://meshcore-ita.github.io/blog/catalogo-awesome-meshcore/#lo-stesso-stile-del-sito",
    "text": "Il catalogo usa i colori e i caratteri di questo sito e della galleria delle antenne : fondo nero, verde per le etichette, Geist per il testo e JetBrains Mono per i dettagli. Come la galleria, il catalogo non carica nulla da domini esterni: i font sono ospitati nel repository, e le uniche immagini esterne sono le icone e gli screenshot dei progetti che li indicano."
  },
  {
    "id": "blog/catalogo-awesome-meshcore--come-aggiungere-un-progetto",
    "page": "Blog",
    "title": "Come aggiungere un progetto",
    "url": "https://meshcore-ita.github.io/blog/catalogo-awesome-meshcore/#come-aggiungere-un-progetto",
    "text": "Ogni voce è un piccolo file JSON nella cartella projects/ . Questo, per esempio, è il gruppo Telegram di MeshCore ITA: { \"name\": \"MeshCore ITA Telegram group\", \"category\": \"Communities\", \"subcategory\": \"Italy\", \"description\": \"Public group, per-region topics.\", \"website_url\": \"https://t.me/meshcore_ita\" } Per proporre un progetto basta copiare un file esistente, cambiare i campi e aprire una pull request. A ogni pull request un controllo automatico verifica che il file rispetti lo schema : categoria valida, almeno un link, solo indirizzi https:// , nessun URL già presente in un'altra voce. Una volta alla settimana un altro controllo cerca i link morti in tutte le schede. Le regole sono le…"
  },
  {
    "id": "blog/catalogo-awesome-meshcore--manca-qualcosa",
    "page": "Blog",
    "title": "Manca qualcosa?",
    "url": "https://meshcore-ita.github.io/blog/catalogo-awesome-meshcore/#manca-qualcosa",
    "text": "Se il tuo progetto, il tuo repeater o il gruppo della tua città non c'è, apri una pull request o una issue sul repository , oppure scrivici nel gruppo Telegram MeshCore ITA ."
  },
  {
    "id": "blog/mesh-node-configurator-qrmesh--da-dove-nascono",
    "page": "Blog",
    "title": "Da dove nascono",
    "url": "https://meshcore-ita.github.io/blog/mesh-node-configurator-qrmesh/#da-dove-nascono",
    "text": "Chi passa dal gruppo conosce le due domande: cosa mettere in un nodo autonomo e dove trovare la chiave di un canale. Due strumenti, presentati nel gruppo da Alessandro, provano a rispondere in modo self-service. Sono due siti web statici, gratuiti e senza registrazione. Il codice è pubblico nel profilo GitHub arkanet , e la presentazione completa sta sul blog di Loracity: Mesh Node Configurator e QRMesh ."
  },
  {
    "id": "blog/mesh-node-configurator-qrmesh--mesh-node-configurator-la-distinta-del-nodo",
    "page": "Blog",
    "title": "Mesh Node Configurator: la distinta del nodo",
    "url": "https://meshcore-ita.github.io/blog/mesh-node-configurator-qrmesh/#mesh-node-configurator-la-distinta-del-nodo",
    "text": "meshnode.vercel.app · codice Un nodo autonomo sul tetto non è solo una scheda LoRa: servono batteria, pannello solare, antenna, magari un filtro e una scatola stagna. Il configuratore fa scegliere questi pezzi uno alla volta: piattaforma LoRa , batteria, pannello e accessori di montaggio; antenna e filtro RF , con avvisi quando specifiche o compatibilità non tornano; alla fine, una distinta con il costo stimato, i link di ricerca e l'esportazione in CSV. Due avvertenze, scritte dall'autore stesso. I prezzi sono stime indicative , non quotazioni aggiornate. I link portano ad AliExpress solo per comodità di ricerca: niente affiliazioni e nessuna commissione. Il configuratore non è legato a…"
  },
  {
    "id": "blog/mesh-node-configurator-qrmesh--qrmesh-il-canale-in-un-qr",
    "page": "Blog",
    "title": "QRMesh: il canale in un QR",
    "url": "https://meshcore-ita.github.io/blog/mesh-node-configurator-qrmesh/#qrmesh-il-canale-in-un-qr",
    "text": "allqrmesh.vercel.app · codice · bot @allqrmesh_bot Copiare a mano nome e chiave di un canale è il modo più sicuro per sbagliare un carattere. QRMesh genera il QR di importazione, da inquadrare con l'app. SINGOLO , per MeshCore e Meshtastic: si sceglie il protocollo, la community e il canale dal catalogo, oppure si inseriscono i dati a mano, e si ottiene QR e link. MULTI , solo Meshtastic: da uno a otto canali (CH0 primario, CH1–CH7 secondari), anche di community diverse, in un unico QR. Si possono aggiungere regione, preset del modem e potenza. Le stesse funzioni ci sono nel bot Telegram: /start apre il menu, /qr e /link danno il canale, /multi avvia la procedura multicanale, /help spiega…"
  },
  {
    "id": "blog/mesh-node-configurator-qrmesh--contribuire",
    "page": "Blog",
    "title": "Contribuire",
    "url": "https://meshcore-ita.github.io/blog/mesh-node-configurator-qrmesh/#contribuire",
    "text": "Entrambi i progetti sono aperti: un dispositivo che manca nel configuratore, un canale da aggiungere al catalogo di QRMesh o un prezzo sbagliato si segnalano con una issue sui rispettivi repository."
  },
  {
    "id": "blog/yagi-10-paolo--cos-e-una-yagi",
    "page": "Blog",
    "title": "Cos'è una Yagi",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#cos-e-una-yagi",
    "text": "Una Yagi ha un solo elemento collegato al cavo, il radiatore . Tutti gli altri sono parassiti : pezzi di metallo non collegati a niente che irradiano di nuovo il segnale che ricevono. Dietro il radiatore sta un riflettore , un po' più lungo; davanti, una fila di direttori , un po' più corti. Se lunghezze e distanze sono giuste, ogni elemento sfasa quanto basta perché il segnale si sommi in avanti e si annulli indietro. Più direttori ci sono, più stretto e più guadagnoso è il fascio. Costa solo lunghezza di boom: a 869 MHz la lunghezza d'onda è di 34,5 cm, e questa Yagi è lunga 74 cm, poco più di due lunghezze d'onda. Nella galleria c'erano già quattro Yagi di Fabrizio (compresa la LFA a tre…"
  },
  {
    "id": "blog/yagi-10-paolo--i-numeri-della-scheda",
    "page": "Blog",
    "title": "I numeri della scheda",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#i-numeri-della-scheda",
    "text": "La scheda di Paolo contiene il modello NEC derivato dal calcolatore DL6WU. Il riflettore e gli otto direttori sono tondini da 4 mm; il radiatore è un dipolo ripiegato di filo da 1 mm. Parte Misura nel modello Riflettore 167 mm, in posizione 0 Dipolo ripiegato 146 × 20 mm, a 34 mm dal riflettore Direttori 8, da 146 a 134 mm Posizione dell'ultimo direttore 740 mm dal riflettore Le posizioni lungo il boom sono cumulative, a partire dal riflettore. I direttori stanno a 95, 157, 231, 317, 414, 517, 626 e 740 mm: la distanza tra l'uno e l'altro cresce da 62 a 114 mm, perché più si va avanti e meno serve tenerli stretti. A 869,618 MHz, in spazio libero, la scheda riporta: Guadagno 14,1 dBi (11,9…"
  },
  {
    "id": "blog/yagi-10-paolo--il-calcolatore-e-dove-non-basta",
    "page": "Blog",
    "title": "Il calcolatore, e dove non basta",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#il-calcolatore-e-dove-non-basta",
    "text": "Paolo parte dal calcolatore online di 3G-Aerial basato su DL6WU . Non è un dettaglio neutro: il calcolatore chiede il tipo di boom , e sbagliare questa scelta dà un'antenna sbagliata. Paolo ha scelto un boom non conduttivo (legno verniciato o plastica rigida, di sezione quadra da 20 mm) con gli elementi che lo attraversano. Gli altri parametri: Parametro Valore Forma del radiatore dritto (poi ripiegato, vedi sotto) Frequenza 869 MHz Elementi 10 Diametro degli elementi 4 mm Boom quadro, 20 mm, dielettrico Il calcolatore dà 744 mm di boom e circa 13,9 dBi; la scheda ne simula 14,1 con il radiatore spostato. Ma Paolo mette in guardia: DL6WU non garantisce 50 Ω al radiatore. E una Yagi lunga e…"
  },
  {
    "id": "blog/yagi-10-paolo--il-problema-del-radiatore",
    "page": "Blog",
    "title": "Il problema del radiatore",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#il-problema-del-radiatore",
    "text": "A 869 MHz fare un adattamento di impedenza, hairpin o gamma match, è difficile: le misure sono millimetriche e un contatto approssimativo toglie resa senza dare nessun segnale. Il ROS può anche risultare perfetto mentre l'antenna rende meno di quanto potrebbe. E il dipolo dritto del calcolatore va montato attraverso il boom , aperto al centro, in modo che le viti non facciano da contatto. La strada di Paolo è un'altra: un dipolo ripiegato (folded) di filo di rame da 1 mm, un rettangolo chiuso di 146 × 20 mm, a cui si saldano direttamente i capi del coassiale. È molto più semplice da montare. Ma ha un difetto: l'impedenza di un dipolo ripiegato è circa quattro volte quella di uno dritto.…"
  },
  {
    "id": "blog/yagi-10-paolo--il-prezzo-da-pagare",
    "page": "Blog",
    "title": "Il prezzo da pagare",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#il-prezzo-da-pagare",
    "text": "Paolo dice chiaramente cosa si perde: il diagramma peggiora, in particolare il rapporto avanti/dietro , che rispetto a un modello perfetto cala di circa 10 dB. Il guadagno invece non scende, anzi sembra salire. La banda larga, che di solito è il pregio di una Yagi ottimizzata, a un nodo MeshCore non serve: il canale è uno solo. Per il nostro uso è un buon compromesso. Un avanti/dietro di 20 dB è più che sufficiente per un collegamento punto-punto, e non c'è nessuna rete di adattamento da costruire a 869 MHz. Un altro punto, di mestiere: i capi del coassiale vanno saldati al dipolo il più corti possibile e in linea con il dipolo , a formare una T e non una V. Paolo non mette il balun, e…"
  },
  {
    "id": "blog/yagi-10-paolo--dal-modello-al-banco",
    "page": "Blog",
    "title": "Dal modello al banco",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#dal-modello-al-banco",
    "text": "Paolo ha costruito diverse antenne come descritte. Una è stata misurata con il NanoVNA e confrontata con una ground plane tarata alla perfezione : sul campo la Yagi ha dato circa 12 dB in più di RSSI . Il conto torna: 14,1 dBi di guadagno contro i 2,2 dBi della ground plane fanno 11,9 dB. Il materiale è quello che si trova ovunque: barra piena di alluminio da 4 mm per riflettore e direttori; filo di rame da 1 mm per il radiatore; un quadrello di legno da verniciare, o un tubo di plastica rigido, come boom; staffe da antenna TV per il montaggio; un trapano a colonna, o almeno una guida, per i fori: gli elementi storti non sono belli da vedere, anche se ci sono margini prima che il diagramma…"
  },
  {
    "id": "blog/yagi-10-paolo--il-confronto-con-le-altre-yagi",
    "page": "Blog",
    "title": "Il confronto con le altre Yagi",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#il-confronto-con-le-altre-yagi",
    "text": "Antenna Elementi Guadagno Avanti/dietro ROS Yagi di Paolo 10 (boom 740 mm) 14,1 dBi 20,1 dB 1,15 Yagi di Fabrizio 10 (boom circa 583 mm) 12,5 dBi 22,3 dB 1,82 Yagi LFA 3 elementi 3 8,8 dBi 15,1 dB 1,02 Yagi 3 elementi MeshCore ITA 3 8,1 dBi 5,9 dB 1,23 Il confronto non è del tutto alla pari: la Yagi di Fabrizio è un progetto tedesco a 432 MHz riscalato, con boom metallico e un radiatore da 14 mm, ed è più corta di 16 cm. Ma serve a mettere a fuoco una cosa: i 14 dBi di Paolo non vengono da trucchi di modellazione. Vengono da due lunghezze d'onda di boom e da una taratura molto ben fatta del radiatore."
  },
  {
    "id": "blog/yagi-10-paolo--attenzione-alla-potenza",
    "page": "Blog",
    "title": "Attenzione alla potenza",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#attenzione-alla-potenza",
    "text": "Con 11,9 dBd di guadagno questa antenna va sul nodo a potenza ridotta . Il preset italiano consente 27 dBm ERP (500 mW, vedi la normativa ): Perdita nel cavo TX massima 0 dB 15,1 dBm (32 mW) 1 dB 16,1 dBm (41 mW) 2 dB 17,1 dBm (51 mW) Un SX1262 si ferma a 22 dBm, quindi qui la potenza va abbassata di 5-7 dB rispetto al massimo. Si perde poco: la portata la dà l'antenna, anche in ricezione, e nessun limite di ERP tocca il guadagno in ricezione."
  },
  {
    "id": "blog/yagi-10-paolo--dove-usarla",
    "page": "Blog",
    "title": "Dove usarla",
    "url": "https://meshcore-ita.github.io/blog/yagi-10-paolo/#dove-usarla",
    "text": "Una Yagi a 10 elementi con un fascio di 40° è un'antenna da collegamento punto-punto , o da nodo in valle che deve raggiungere l'unica cima da cui si vede la rete. Non copre un quartiere. Per un ripetitore che serve la zona è meglio una collineare o un dipolo. Per un collegamento tra due ripetitori lontani, o per un bersaglio in una direzione sola, è la scelta giusta. La scheda con vista 3D, grafici e file NEC è nella galleria; il tutorial completo di Paolo, con il calcolo e le foto, è Yagi-Uda 1926-2026 (pubblicato anche su Lora Italia). Hai una tua antenna? Le istruzioni sono nell'articolo sulla galleria , oppure mandala nel gruppo Telegram MeshCore ITA . Grazie a Paolo."
  },
  {
    "id": "blog/galleria-antenne-novita--cosa-vedi-nella-vista-3d",
    "page": "Blog",
    "title": "Cosa vedi nella vista 3D",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne-novita/#cosa-vedi-nella-vista-3d",
    "text": "La vista 3D delle schede non mostra più solo il diagramma di irradiazione: ora c'è anche l'antenna, e si capisce come lavora. Le correnti. Ogni segmento dei fili è colorato in base all'intensità della corrente: grigio-blu quasi zero, arancio e giallo il massimo. Si vede subito dove l'antenna \"lavora\": nel centro di un dipolo la corrente è alta, alle punte va a zero. La fase. Il pulsante Fase anima la corrente nel tempo: i tratti sfasati pulsano in momenti diversi. È il modo più rapido per capire perché una collineare ha bisogno di una bobina tra i due elementi. Il punto di alimentazione e il lobo principale , indicati nella scena, con una legenda per corrente e guadagno. Le linee di…"
  },
  {
    "id": "blog/galleria-antenne-novita--il-3d-e-il-file-nec-parlano-tra-loro",
    "page": "Blog",
    "title": "Il 3D e il file NEC parlano tra loro",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne-novita/#il-3d-e-il-file-nec-parlano-tra-loro",
    "text": "Il file .nec di ogni scheda è spiegato riga per riga. Adesso è collegato alla vista: passando il mouse su un filo nel 3D si vedono numero di filo, riga e corrente; un clic porta alla riga GW che lo definisce; passando o cliccando su una riga GW o EX del listato, il filo si illumina nel 3D. Il listato ha anche i colori per tipo di scheda (geometria, sorgente, controlli, commenti), la sintassi evidenziata per le variabili SY , un pulsante Copia accanto a Scarica antenna.nec e una legenda in cima. Per chi sta imparando a leggere un modello NEC è la differenza tra guardare una tabella di numeri e vedere cosa fa ciascuna riga."
  },
  {
    "id": "blog/galleria-antenne-novita--un-parser-piu-robusto",
    "page": "Blog",
    "title": "Un parser più robusto",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne-novita/#un-parser-piu-robusto",
    "text": "Con i modelli di Paolo, esportati da 4nec2, il parser interno è stato messo sotto stress e migliorato: Più schede supportate : ora anche TL (linee di trasmissione) e NT (reti a due porte), oltre a CM CE SY GW GS GE EK GN EX LD FR . Le schede di sola visualizzazione ( RP , PT , PL , XQ , NE , NH ) vengono ignorate, perché il diagramma lo calcola la galleria. Espressioni complete nelle SY : + - * / ^ e funzioni come sqrt , sin , cos , atan , log , exp , pi . Controlli più severi : il build si ferma se mancano campi obbligatori in meta.json , se una foto non c'è o se EX , LD o TL puntano a fili o segmenti inesistenti. Segnala con un avviso (senza fermarsi) i segmenti troppo lunghi, oltre λ/20,…"
  },
  {
    "id": "blog/galleria-antenne-novita--le-foto",
    "page": "Blog",
    "title": "Le foto",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne-novita/#le-foto",
    "text": "Le miniature delle schede hanno ora un rapporto 4:3 uniforme e, con un clic, si aprono in una lightbox a schermo intero: frecce per scorrere, Esc o un clic fuori dall'immagine per chiudere. Le foto di costruzione e taratura della biquad si guardano finalmente come meritano."
  },
  {
    "id": "blog/galleria-antenne-novita--caricare-un-modello",
    "page": "Blog",
    "title": "Caricare un modello",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne-novita/#caricare-un-modello",
    "text": "Le regole per aggiungere un'antenna sono in CONTRIBUTING.md del repository. Due consigli pratici dopo questi cambiamenti: se esporti da 4nec2 o EZNEC, i campi sono separati da TAB e non ci sono commenti: riscrivi il file nello stile della galleria prima della pull request; usa righe terminate con LF (non CRLF) e UTF-8, così gli accenti nei commenti si leggono bene. Non serve installare nulla: il 3D usa three.js incluso nel repository, e la galleria non carica niente da servizi esterni. Se la vista non parte perché il browser ha WebGL disattivato, i grafici e il file NEC restano comunque visibili."
  },
  {
    "id": "blog/collineare-paolo--cos-e-una-collineare",
    "page": "Blog",
    "title": "Cos'è una collineare",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#cos-e-una-collineare",
    "text": "Una collineare è una pila di radiatori a mezz'onda, uno sopra l'altro sullo stesso asse. Perché i loro campi si sommino, le correnti nei vari elementi devono essere in fase . Due mezz'onde semplicemente in fila non lo sono: tra l'una e l'altra serve qualcosa che sfasi il segnale di 180°. Nella versione di Paolo questo compito lo svolge una bobina di filo di rame. Il risultato è un'antenna verticale e omnidirezionale, come il dipolo di partenza, ma con un lobo più schiacciato verso l'orizzonte. Quello che si perde verso il cielo, dove a un nodo MeshCore non serve, si guadagna verso i nodi vicini."
  },
  {
    "id": "blog/collineare-paolo--il-punto-di-partenza",
    "page": "Blog",
    "title": "Il punto di partenza",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#il-punto-di-partenza",
    "text": "Paolo non è partito da zero. La base è uno sleeve dipole LoRaWAN con radome in fibra e connettore N, comprato online e già recensito sul suo blog . Il piano è semplice: aprire il radome in cima, saldare sulla punta del dipolo la bobina e un secondo radiatore verticale, poi richiudere il tutto in un radome allungato."
  },
  {
    "id": "blog/collineare-paolo--il-modello-nella-galleria",
    "page": "Blog",
    "title": "Il modello nella galleria",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#il-modello-nella-galleria",
    "text": "La scheda di Paolo contiene il modello NEC esportato da 4nec2. Le parti sono queste: Parte Misura nel modello Dipolo di base 161 mm, filo da 2 mm, alimentato al centro Bobina di sfasamento 7,65 spire, diametro 11 mm, alta circa 77 mm Secondo radiatore 184 mm, fino a 421 mm di altezza totale Il dipolo del modello è di filo da 2 mm, mentre quello vero è un tubo da 10 mm. Paolo lo spiega nel tutorial: EZNEC rifiuta di collegare la bobina, fatta di filo sottile, a un elemento cinque volte più grosso. Il dipolo è stato quindi ricalcolato come se fosse anche lui di filo da 2 mm, con la lunghezza corretta per restare risonante. A 869,618 MHz, in spazio libero, il simulatore della galleria dà:…"
  },
  {
    "id": "blog/collineare-paolo--il-ros-sbagliato-che-non-e-sbagliato",
    "page": "Blog",
    "title": "Il ROS \"sbagliato\" che non è sbagliato",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#il-ros-sbagliato-che-non-e-sbagliato",
    "text": "Qui c'è la parte più istruttiva. Il modello originale di Paolo in EZNEC include un pezzo che il modello della galleria non ha: la linea di trasmissione dentro lo sleeve dipole. Il cavo che va dal connettore N al centro del dipolo è un coassiale lungo circa 19 cm, che a 869 MHz vale grosso modo tre quarti d'onda . Una linea a quarto d'onda (o a tre quarti) è un trasformatore di impedenza. I circa 75 Ω di un dipolo a mezz'onda, visti attraverso 3/4 d'onda di cavo a 50 Ω, diventano circa 33 Ω. Paolo aveva misurato 30,5 Ω al connettore dello sleeve dipole originale e all'inizio non tornava nulla: con questo modello torna tutto. La regola che ne esce è utile per chiunque usi un NanoVNA: Una…"
  },
  {
    "id": "blog/collineare-paolo--dal-modello-al-banco",
    "page": "Blog",
    "title": "Dal modello al banco",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#dal-modello-al-banco",
    "text": "La costruzione è descritta in Trasformazione in collineare dello sleeve dipole Arceli . Il materiale: lo sleeve dipole da sacrificare; uno spezzone di canalina elettrica da 20 mm di diametro esterno, più un breve tubo di plastica da 20 mm interni per raccordarla al radome originale, e un tappo; rame da 2 mm; un tubetto da 10 mm come forma per avvolgere la bobina; un raccordo tra bobina e radiatore superiore (Paolo ha usato 1 cm di tubetto di ottone; va bene anche l'interno di un mammut); saldatore e NanoVNA. Il radome originale si apre in cima con un Dremel e si allunga con la canalina fino a circa 55–60 cm. La bobina si avvolge lunga , una dozzina di spire distese su circa 8 cm, e si salda…"
  },
  {
    "id": "blog/collineare-paolo--attenzione-alla-potenza",
    "page": "Blog",
    "title": "Attenzione alla potenza",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#attenzione-alla-potenza",
    "text": "Con 2,7 dBd di guadagno, il limite di 27 dBm ERP del preset italiano (vedi la normativa ) lascia molto margine: Perdita nel cavo TX massima 0 dB 24,3 dBm (267 mW) 1 dB 25,3 dBm (336 mW) 2 dB 26,3 dBm (423 mW) Un SX1262 si ferma a 22 dBm, quindi con questa antenna lo si può usare al massimo senza superare il limite. Chi usa moduli con amplificatore più potente deve invece fare il conto."
  },
  {
    "id": "blog/collineare-paolo--dove-usarla",
    "page": "Blog",
    "title": "Dove usarla",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#dove-usarla",
    "text": "È un'antenna da nodo fisso : un ripetitore su un tetto, un room server, un nodo di casa che deve coprire tutto attorno. Rispetto a una direttiva come la biquad di Paolo non va puntata, e rispetto a uno sleeve dipole semplice guadagna qualche dB sull'orizzonte. Il prezzo è la lunghezza, circa 60 cm, e un lobo più stretto in verticale: un nodo in cima a una collina che deve raggiungere la valle molto più in basso può trovarsi meglio con un dipolo semplice."
  },
  {
    "id": "blog/collineare-paolo--e-ora",
    "page": "Blog",
    "title": "E ora?",
    "url": "https://meshcore-ita.github.io/blog/collineare-paolo/#e-ora",
    "text": "Le collineari, avverte Paolo già nella descrizione della scheda, \"sono sempre complesse da costruire e da tarare\". La parte delicata è la bobina, e il metodo per tararla è spiegato a fondo nell'articolo Verticali collineari, la storia infinita . La scheda con la vista 3D, i grafici di ROS e impedenza e il file NEC spiegato riga per riga è qui: Collineare 2 elementi . La teoria, compresa la parte sulle linee di trasmissione, è nella terza puntata del tutorial di Paolo, EZNEC, chi era costui (3) ; per gli strumenti open source equivalenti c'è il nostro articolo sulle antenne NEC senza Windows . Hai una tua antenna? Le istruzioni sono nell'articolo sulla galleria , oppure mandala nel gruppo…"
  },
  {
    "id": "blog/biquad-paolo--cos-e-una-biquad",
    "page": "Blog",
    "title": "Cos'è una biquad",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#cos-e-una-biquad",
    "text": "Una biquad sono due anelli quadrati di filo, ognuno lungo circa una lunghezza d'onda di perimetro, uniti al centro come un \"8\" coricato. Il cavo si collega nel punto in cui i due quadrati si toccano. Da sola irradia sia avanti sia indietro. Con una piastra metallica dietro, a pochi centimetri, l'energia che andrebbe all'indietro viene riflessa in avanti e l'antenna diventa direttiva . È un progetto classico del Wi-Fi fai-da-te a 2,4 GHz. A 869 MHz le misure crescono, ma restano da scrivania: un lato di circa 8,5 cm e una piastra di 30 × 20 cm."
  },
  {
    "id": "blog/biquad-paolo--il-modello-nella-galleria",
    "page": "Blog",
    "title": "Il modello nella galleria",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#il-modello-nella-galleria",
    "text": "La scheda di Paolo contiene il file NEC esportato da 4nec2. Le parti sono queste: Parte Misura nel modello Lato dei quadrati 84 mm, filo di rame da 2 mm Punto di alimentazione tratto verticale di 9 mm al centro Riflettore griglia di 350 × 262 mm, maglia da 29 mm Distanza radiatore–riflettore 35 mm I quadrati sono ruotati di 45°, a rombo, e il punto di alimentazione è verticale. Per questo la polarizzazione risulta verticale , la stessa di quasi tutti i nodi MeshCore. Paolo insiste sullo stesso punto nell'articolo: i capi del coassiale vanno orientati in verticale, perché \"fa tutta la differenza di questo mondo\". Ruotata di 90°, l'antenna parlerebbe in polarizzazione orizzontale, e verso un…"
  },
  {
    "id": "blog/biquad-paolo--cosa-dice-il-simulatore",
    "page": "Blog",
    "title": "Cosa dice il simulatore",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#cosa-dice-il-simulatore",
    "text": "A 869,618 MHz, in spazio libero: Guadagno 9,8 dBi (7,6 dBd), circa 5,8 volte la potenza di un dipolo nella direzione migliore. Avanti/dietro 18 dB : dietro la piastra arriva circa 1/60 della potenza che va in avanti. Impedenza 49,3 − j5,3 Ω, ROS 1,11 , con il cavo saldato direttamente sull'antenna e nessun adattatore. Minimo del ROS a 875 MHz : il modello è leggermente corto. Il ROS resta comunque ottimo nella sub-banda."
  },
  {
    "id": "blog/biquad-paolo--dal-modello-al-banco",
    "page": "Blog",
    "title": "Dal modello al banco",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#dal-modello-al-banco",
    "text": "La parte più interessante sta nell'articolo Biquad alla griglia . Paolo racconta un prototipo vero, misurato con il NanoVNA, con tutti gli aggiustamenti del caso. Il materiale è poco: un metro di rame nudo da 2 mm; una piastra di alluminio da almeno 30 × 20 cm; una barra filettata da lampadario, con i suoi dadi. Dentro la barra passa il coassiale, e la barra regge il radiatore davanti alla piastra; uno spezzone di buon cavo (Paolo ha usato LMR240 in una barra M10; con una M14 entrerebbe anche RG213); una staffa, possibilmente per un palo in plastica. Paolo ha piegato i quadrati con 85 mm di lato, apposta un po' lunghi. La prima misura gli ha dato torto: a 869 MHz c'erano troppa resistenza e…"
  },
  {
    "id": "blog/biquad-paolo--attenzione-alla-potenza",
    "page": "Blog",
    "title": "Attenzione alla potenza",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#attenzione-alla-potenza",
    "text": "Con 7,6 dBd di guadagno questa antenna va sul nodo a potenza ridotta . Il preset italiano consente 27 dBm ERP (500 mW, vedi la normativa ): Perdita nel cavo TX massima 0 dB 19,4 dBm (87 mW) 1 dB 20,4 dBm (109 mW) 2 dB 21,4 dBm (137 mW) Un SX1262 al massimo arriva a 22 dBm, cioè oltre il limite con qualunque cavo corto. Con questa antenna la potenza sul nodo va abbassata. Il guadagno non si perde: la portata la dà l'antenna, anche in ricezione, che nessun limite di ERP tocca."
  },
  {
    "id": "blog/biquad-paolo--dove-usarla",
    "page": "Blog",
    "title": "Dove usarla",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#dove-usarla",
    "text": "Una direttiva con 18 dB avanti/dietro non serve a coprire un quartiere. È fatta per un collegamento punto-punto : un ripetitore che deve raggiungere un altro ripetitore lontano, oppure un nodo in valle che deve puntare verso l'unica cima da cui si vede la rete. Rispetto a una Yagi della stessa resa è molto più corta, e la piastra posteriore protegge anche dai disturbi che arrivano da dietro."
  },
  {
    "id": "blog/biquad-paolo--e-ora",
    "page": "Blog",
    "title": "E ora?",
    "url": "https://meshcore-ita.github.io/blog/biquad-paolo/#e-ora",
    "text": "Paolo stesso considera questo un prototipo. Accorciando i lati, i quadrati sono venuti un po' storti, e per una versione definitiva propone due idee: un modo più pulito per tagliare gli elementi, oppure anelli circolari , più belli da vedere, con dimensioni ancora da verificare. Suggerisce anche di fissare il radiatore con una colata di resina e due supporti laterali isolanti, al posto del nastro autoagglomerante della prova. La scheda con la vista 3D, i grafici di ROS e impedenza e il file NEC spiegato riga per riga è qui: Biquad con riflettore . La teoria e l'uso di EZNEC sono nel tutorial di Paolo, EZNEC, chi era costui (2) ; per gli strumenti open source equivalenti c'è il nostro…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--da-dove-partiamo",
    "page": "Blog",
    "title": "Da dove partiamo",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#da-dove-partiamo",
    "text": "Nell'articolo sull'hardware mesh abbiamo citato ZephCore due volte: ha già i driver per i chip LoRa di nuova generazione (LR1110 e LR2021) e una build per l'nRF54L15, che il firmware ufficiale non può supportare perché gira su un core Arduino solo per nRF52. Lo abbiamo poi rimesso nel percorso tra le risorse di awesome-meshcore , fra i firmware alternativi. Il punto però non è solo l'hardware. ZephCore cambia il modo in cui il firmware passa il tempo. Il firmware ufficiale gira in un ciclo che controlla tutto, di continuo. ZephCore invece aspetta che succeda qualcosa. Questo articolo si basa sul codice di ZephCore 1.18.0 e sul ramo principale di MeshCore di metà ottobre 2026."
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--stesso-protocollo-sotto-e-tutto-diverso",
    "page": "Blog",
    "title": "Stesso protocollo, sotto è tutto diverso",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#stesso-protocollo-sotto-e-tutto-diverso",
    "text": "ZephCore non è un fork del protocollo. Un nodo ZephCore parla con i nodi MeshCore normali, si accoppia con le stesse app e risponde agli stessi comandi della CLI. Il formato dei pacchetti in aria è bloccato a quello ufficiale: il documento di progetto lo chiama frozen , e ogni funzione in più deve restare locale al nodo. Cambia quello che sta sotto. Al posto di Arduino c'è Zephyr , un sistema operativo real-time per microcontrollori della Linux Foundation. I driver radio, il Bluetooth, la USB e il file system sono quelli di Zephyr. Il codice della mesh ( Dispatcher , Mesh , Packet , le identità) è invece copiato da MeshCore quasi riga per riga: ogni modifica è marcata con un commento //…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--il-loop-del-firmware-ufficiale",
    "page": "Blog",
    "title": "Il loop del firmware ufficiale",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#il-loop-del-firmware-ufficiale",
    "text": "Un programma Arduino ha due funzioni: setup() , che parte una volta, e loop() , che viene chiamata all'infinito. Il repeater ufficiale fa così. A ogni giro loop() : legge la seriale, un carattere alla volta, per vedere se è arrivato un comando della CLI; chiama the_mesh.loop() , che a sua volta chiede alla radio se ha finito di trasmettere, se ha ricevuto un pacchetto, se c'è qualcosa da spedire; aggiorna sensori, display e orologio; se powersaving è attivo e non c'è lavoro in sospeso, mette il processore a dormire. La radio non chiama nessuno. Quando l'SX1262 riceve un pacchetto, alza il pin DIO1 e l'interrupt imposta un flag ( STATE_INT_READY nel wrapper di RadioLib). Sarà il giro…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--niente-loop-un-thread-che-aspetta",
    "page": "Blog",
    "title": "Niente loop: un thread che aspetta",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#niente-loop-un-thread-che-aspetta",
    "text": "In ZephCore la mesh vive in un solo thread, il thread principale di Zephyr. Quel thread passa quasi tutto il tempo fermo in una chiamata, k_event_wait() , che si sblocca solo quando qualcuno alza uno dei bit di evento: pacchetto LoRa ricevuto, trasmissione finita, comando arrivato da USB o Bluetooth, scadenza di manutenzione, azione del GPS. Il percorso di un pacchetto ricevuto è questo: la radio alza DIO1; il driver Zephyr legge il pacchetto e lo scrive in un buffer circolare da 8 posti; il driver alza l'evento MESH_EVENT_LORA_RX ; il thread principale si sveglia, guarda quali bit sono alzati e svuota il buffer con lo stesso Dispatcher del firmware ufficiale; finito il lavoro, torna ad…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--le-scadenze-al-posto-del-timer",
    "page": "Blog",
    "title": "Le scadenze al posto del timer",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#le-scadenze-al-posto-del-timer",
    "text": "Restava un pezzo di polling. Fino alla 1.16.7 il repeater ZephCore si svegliava comunque ogni 5 secondi, per fare la manutenzione: misurare il rumore di fondo, controllare il timer degli advert, rimettere a posto una configurazione radio temporanea. Dalla 1.16.8 il repeater è guidato dalle scadenze. Prima di addormentarsi chiede «quando è il prossimo lavoro?» e programma un'unica sveglia per quel momento. Una sveglia di sicurezza ogni 60 secondi copre il caso di una scadenza dimenticata. Il documento di progetto riporta circa 0,07 risvegli al secondo per un repeater fermo, cioè uno ogni 14 secondi circa. Oggi il room server condivide lo stesso ciclo del repeater, e quindi le stesse sveglie.…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--le-macchine-a-stati",
    "page": "Blog",
    "title": "Le macchine a stati",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#le-macchine-a-stati",
    "text": "Un firmware senza loop non può più scrivere «aspetta che la radio finisca» come una riga dentro un ciclo. Ogni componente che ha un'attesa deve sapere in che fase si trova e cosa la fa passare alla fase dopo. In pratica, diventa una macchina a stati esplicita. In ZephCore ce ne sono diverse: La radio ( LoRaRadio ): ricezione, ascolto prima di parlare, trasmissione, ritorno in ricezione. Ogni passaggio è innescato da un interrupt del chip, non da un controllo periodico. Il GPS : spento, in acquisizione, in attesa. Se è impostato un intervallo, dopo 5 posizioni buone spegne il modulo e lo riaccende alla scadenza successiva. Il Dispatcher : coda di trasmissione, controllo del canale libero,…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--il-ritardo-adattivo-al-posto-di-txdelay",
    "page": "Blog",
    "title": "Il ritardo adattivo al posto di txdelay",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#il-ritardo-adattivo-al-posto-di-txdelay",
    "text": "Nell'articolo sul tempo d'aria condiviso abbiamo visto come funziona il ritardo casuale prima di ritrasmettere un flood: la finestra è fissa, 5 × txdelay × tempo in aria, e alzare txdelay sui repeater in collina riduce le collisioni al prezzo di più latenza. ZephCore sostituisce quel parametro con tre meccanismi: Finestra adattiva. Il repeater misura quanto è affollato il suo intorno e allarga o stringe la finestra di conseguenza. Il tetto è il minore fra 2 secondi e 6 volte il tempo in aria del pacchetto. Rinvio a ogni doppione. Se mentre aspetta sente un altro nodo ritrasmettere lo stesso pacchetto, rimanda la propria trasmissione di una frazione del tempo in aria, fino a un massimo.…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--le-altre-differenze",
    "page": "Blog",
    "title": "Le altre differenze",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#le-altre-differenze",
    "text": "Più processori e chip radio. nRF52840, nRF54L15, la famiglia ESP32, EFR32MG24 e STM32WL; per le radio SX126x, SX127x, LR1110 e LR2021. Con l'LR2021 si può impostare una frequenza a 2,4 GHz. In Italia per ora non serve: nell'articolo sull'hardware abbiamo visto perché. Un ruolo in più, l'observer. Un nodo ESP32 che ascolta e basta, e pubblica tutto quello che sente su un server MQTT via Wi-Fi. Anche un repeater ESP32 può mandare i pacchetti a MQTT mentre ripete. Sincronizzazione dell'ora. I nodi senza GPS possono mettersi d'accordo sull'ora usando i timestamp firmati degli advert dei vicini. È spenta di default ( set meshtimesync on ). LED configurabili. set leds off li spegne tutti; si può…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--prima-di-installarlo",
    "page": "Blog",
    "title": "Prima di installarlo",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#prima-di-installarlo",
    "text": "Le impostazioni non passano. Fra firmware ufficiale e ZephCore, in entrambe le direzioni, contatti, canali e configurazione non vengono conservati. Su un repeater vuol dire rifare password, nome, preset radio e posizione. Se il nodo ha un'identità che i vicini conoscono, esportala prima. Su nRF52 il bootloader resta quello. Si installa trascinando il file UF2, come il firmware ufficiale, e si torna indietro allo stesso modo. L'installazione più semplice è il web flasher di ZephCore , da Chrome o Edge. Le schede nRF sono le più provate. Il manutentore prova le release soprattutto su schede nRF; le schede ESP32 sono provate in buona parte dalla community. Il codice è scritto quasi tutto da…"
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--cosa-ci-portiamo-a-casa",
    "page": "Blog",
    "title": "Cosa ci portiamo a casa",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#cosa-ci-portiamo-a-casa",
    "text": "Per chi usa un companion, ZephCore è soprattutto un modo di avere MeshCore su schede che il firmware ufficiale non supporta. Per chi gestisce un repeater, è un esperimento interessante su due fronti: un processore che dorme davvero quando non c'è traffico e un ritardo di ritrasmissione che si adatta da solo invece di essere regolato a mano. Il modo giusto di provarlo è su un nodo che controlli da vicino, non sul repeater in cima alla collina che serve mezza provincia. E se lo provi, raccontaci com'è andata nel gruppo: stabilità, consumi, cosa senti in più o in meno."
  },
  {
    "id": "blog/zephcore-firmware-senza-loop--fonti",
    "page": "Blog",
    "title": "Fonti",
    "url": "https://meshcore-ita.github.io/blog/zephcore-firmware-senza-loop/#fonti",
    "text": "Architettura, modello a thread unico, regole su attese e ripristini: docs/DESIGN.md di ZephCore. Ciclo a eventi del repeater e del room server: zephcore/src/server_main_common.cpp . Macchina a stati della radio, flusso di un pacchetto ricevuto e ripristini: docs/ARCHITECTURE.md . Ritardo adattivo e txdelay ignorato: ADR 0007 . Repeater guidati dalle scadenze: note di rilascio 1.16.8 . Loop del repeater ufficiale: examples/simple_repeater/main.cpp ; gestione dell'interrupt radio: src/helpers/radiolib/RadioLibWrappers.cpp ; sonno su nRF52: src/helpers/NRF52Board.cpp ."
  },
  {
    "id": "blog/aria-condivisa--da-dove-partiamo",
    "page": "Blog",
    "title": "Da dove partiamo",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#da-dove-partiamo",
    "text": "La normativa ci dà il 10% di duty cycle: al massimo 6 minuti di trasmissione all'ora per dispositivo . È il numero che tutti controllano, ed è giusto farlo. Però c'è un dettaglio che il limite per nodo non racconta. Tutti i nodi italiani usano lo stesso preset : 869.618 MHz, 62,5 kHz, SF8. Non ci sono canali alternativi su cui spostarsi. Quando un nodo trasmette, tutti quelli che lo sentono devono stare zitti o rischiare una collisione. Il canale è uno solo, e il suo tempo si divide fra tutti. Abbiamo aperto il codice del firmware (tag repeater-v1.17.1 ) per fare i conti: quanto pesa ogni pacchetto, quante copie ne girano e quando due trasmissioni si pestano i piedi."
  },
  {
    "id": "blog/aria-condivisa--quanto-pesa-un-pacchetto",
    "page": "Blog",
    "title": "Quanto pesa un pacchetto",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#quanto-pesa-un-pacchetto",
    "text": "Il tempo in aria si calcola con la formula del datasheet SX1262, la stessa che usiamo nella pagina sul link budget . Con il nostro preset un simbolo dura 4,1 ms. Il firmware usa un preambolo di 32 simboli quando SF è 8 o meno: prima ancora del primo byte utile passano 148 ms . Poi servono le dimensioni dei pacchetti, e quelle si leggono nel codice: un advert contiene la chiave pubblica (32 byte), un timestamp (4), la firma Ed25519 (64) e fino a 32 byte di dati: tipo di nodo, coordinate, nome. Un repeater chiamato IT-Torino-RPT-01 con la posizione impostata arriva a circa 127 byte, e ogni hop aggiunge un byte al percorso; un messaggio di canale porta un byte di hash del canale, 2 di MAC e il…"
  },
  {
    "id": "blog/aria-condivisa--un-pacchetto-tante-copie",
    "page": "Blog",
    "title": "Un pacchetto, tante copie",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#un-pacchetto-tante-copie",
    "text": "Advert e messaggi di canale viaggiano in flood. Ogni repeater che riceve un pacchetto flood lo ritrasmette una volta sola : il firmware tiene una tabella dei pacchetti già visti e scarta i doppioni. È quello che impedisce alla rete di andare in loop. Una volta sola per repeater, però, vuol dire che un singolo messaggio costa alla rete tante trasmissioni quanti sono i repeater che raggiunge. E chi sta in ascolto in un punto qualunque riceve una copia da ogni repeater che sente. Da qui la distinzione che conta: il duty cycle del nodo misura quanto trasmette lui; l' occupazione del canale misura quanto è occupata l'aria nel punto in cui si trova, sommando tutto quello che sente. Il primo…"
  },
  {
    "id": "blog/aria-condivisa--il-conto-degli-advert",
    "page": "Blog",
    "title": "Il conto degli advert",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#il-conto-degli-advert",
    "text": "Proviamo con un modello semplice. In una zona ci sono N repeater collegati fra loro, e chi ascolta ne sente k direttamente. Ogni repeater manda un advert flood ogni T ore. Gli advert dei repeater non vengono ripetuti oltre 8 hop ( flood.max.advert , default 8), quindi in una regione grande N è il numero di repeater entro 8 hop, non quello di tutta Italia. Ogni advert arriva in k copie, ognuna da 1,26 secondi: Repeater in zona (N) Ne sento (k) Advert ogni 12 h Advert ogni 47 h 50 5 0,7% 0,2% 150 8 3,5% 0,9% 150 20 8,8% 2,2% Perché due colonne? Fino alla versione 1.15 il default di flood.advert.interval era di 12 ore. Dalla 1.16.0 un repeater appena installato manda l'advert flood ogni 47 ore…"
  },
  {
    "id": "blog/aria-condivisa--il-conto-dei-canali",
    "page": "Blog",
    "title": "Il conto dei canali",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#il-conto-dei-canali",
    "text": "Gli advert si possono diradare. I messaggi di canale no: li manda la gente, quando ha qualcosa da dire. Un messaggio di canale va in flood fino a 64 hop, quindi attraversa tutta la parte di rete collegata, salvo che il canale sia limitato a una regione (lo vediamo più avanti). Con messaggi di 40 caratteri, ognuno da 0,8 secondi: Messaggi all'ora sul canale Repeater che sento (k) Canale occupato 30 8 5,4% 30 20 13,4% 60 20 26,8% Un messaggio ogni due minuti su un canale pubblico regionale non è tanto. Una serata vivace in chat lo supera facilmente. Ed è qui che la differenza fra un messaggio diretto e uno di canale diventa concreta. Come spieghiamo nella pagina sull' app , il primo messaggio…"
  },
  {
    "id": "blog/aria-condivisa--quando-due-parlano-insieme",
    "page": "Blog",
    "title": "Quando due parlano insieme",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#quando-due-parlano-insieme",
    "text": "Prima di trasmettere il firmware controlla se il radio sta ricevendo qualcosa. Se sì, aspetta qualche centinaio di millisecondi e riprova. È un \"ascolta prima di parlare\" e funziona bene fra nodi che si sentono fra loro : con 148 ms di preambolo c'è tutto il tempo per accorgersi che qualcuno ha cominciato. Non funziona fra nodi che non si sentono. Due repeater in due valli diverse possono trasmettere nello stesso istante, convinti di avere il canale libero. Il repeater sulla collina in mezzo li sente entrambi e riceve solo rumore. È il classico problema del nodo nascosto . Per chi non si sente vale il modello ALOHA: un pacchetto arriva intatto con probabilità di circa e^(−2G), dove G è il…"
  },
  {
    "id": "blog/aria-condivisa--il-ritardo-casuale-e-set-txdelay",
    "page": "Blog",
    "title": "Il ritardo casuale e set txdelay",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#il-ritardo-casuale-e-set-txdelay",
    "text": "C'è un momento in cui le collisioni sono quasi certe: subito dopo una trasmissione. Un repeater manda un pacchetto, e tutti i suoi vicini lo ricevono nello stesso istante. Se lo ritrasmettessero subito, partirebbero tutti insieme. Per questo, prima di ritrasmettere un flood, ogni repeater aspetta un tempo casuale. Nel codice la finestra va da zero a 5 × txdelay × tempo in aria del pacchetto . Con il default txdelay 0,5, la finestra è di 2,5 volte la durata del pacchetto. A parità di ritardo, inoltre, passano prima i pacchetti che hanno fatto meno hop. Fra vicini che si sentono basta che uno parta per primo: gli altri lo sentono e aspettano. Fra vicini nascosti decide solo il caso. Per due…"
  },
  {
    "id": "blog/aria-condivisa--cosa-possiamo-fare",
    "page": "Blog",
    "title": "Cosa possiamo fare",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#cosa-possiamo-fare",
    "text": "Nessuna di queste è una regola della community: sono conseguenze dei numeri. Non accorciare l'intervallo degli advert flood. Se il tuo repeater ha ancora le 12 ore di una versione vecchia, valuta di portarlo a 47 con set flood.advert.interval 47 . Un repeater fisso non cambia identità: farsi riannunciare spesso non serve a nessuno. Dal companion, l'advert flood solo quando serve. Ogni advert flood lanciato dal telefono costa 1,26 secondi per ogni repeater della zona. Messaggi diretti e room server per le conversazioni lunghe. Un canale pubblico è comodo, ma ogni battuta passa da tutta la rete. Canali limitati a una regione. Il region scoping (firmware 1.10+, comandi nella pagina della CLI )…"
  },
  {
    "id": "blog/aria-condivisa--i-limiti-del-conto",
    "page": "Blog",
    "title": "I limiti del conto",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#i-limiti-del-conto",
    "text": "Il modello è volutamente semplice. Considera i repeater distribuiti in modo uniforme e un traffico costante. Non conta i tentativi ripetuti dopo un messaggio non confermato, i pacchetti di percorso e gli ACK. Tratta le collisioni come se fossero tutte distruttive, ignorando l'effetto cattura. Il traffico vero arriva a raffiche: i picchi contano più della media oraria. Gli ordini di grandezza però reggono. Per la mesh italiana, il primo collo di bottiglia non è il 10% del singolo nodo: è il secondo d'aria condiviso da tutti quelli che si sentono. Gestire bene quel secondo, con meno advert, meno repeater inutili e più messaggi diretti, è qualcosa che possiamo fare subito, senza aspettare un…"
  },
  {
    "id": "blog/aria-condivisa--fonti",
    "page": "Blog",
    "title": "Fonti",
    "url": "https://meshcore-ita.github.io/blog/aria-condivisa/#fonti",
    "text": "Formato dell'advert e scarto dei doppioni: src/Mesh.cpp e limite di 32 byte di dati in src/MeshCore.h . Default del repeater ( txdelay 0,5, direct.txdelay 0,3, flood.advert.interval 47, flood.max.advert 8) e finestra del ritardo casuale: examples/simple_repeater/MyMesh.cpp . Passaggio da 12 a 47 ore, incluso dalla versione 1.16.0: commit 40180b8 . Ascolto prima della trasmissione: src/Dispatcher.cpp . Preambolo di 32 simboli fino a SF8: src/helpers/radiolib/RadioLibWrappers.h . Formula del tempo in aria: Semtech, datasheet SX1261/2, §6.1.4."
  },
  {
    "id": "blog/percorso-awesome-meshcore--perche-un-percorso",
    "page": "Blog",
    "title": "Perché un percorso",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#perche-un-percorso",
    "text": "Quando abbiamo presentato awesome-meshcore le voci erano 160. Oggi sono più di 470. Un elenco così lungo risponde bene alla domanda «esiste uno strumento per X?», ma non aiuta chi non sa ancora quale sia la X. Qui sotto trovi una selezione divisa per profilo. Per ogni progetto abbiamo controllato che il repository sia vivo: salvo dove indicato, tutti hanno ricevuto commit nelle ultime settimane. Le stelle GitHub sono quelle di oggi, 6 ottobre 2026, e servono solo a dare un'idea della diffusione."
  },
  {
    "id": "blog/percorso-awesome-meshcore--hai-appena-comprato-un-nodo",
    "page": "Blog",
    "title": "Hai appena comprato un nodo",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#hai-appena-comprato-un-nodo",
    "text": "Prima di tutto la nostra guida e il preset radio italiano : senza il preset giusto il nodo funziona, ma non sente nessuno. Per il firmware basta il web flasher ufficiale , dal browser. Per le app: l' app ufficiale è gratuita ma closed source, su Android, iOS e nel browser su app.meshcore.nz . È quella che descriviamo nella pagina MeshCore ogni giorno ; MeshCore Open è l'alternativa open source più diffusa (licenza MIT, circa 630 stelle): un client Flutter per Android, iOS e desktop; su iPhone, iPad e Mac c'è anche MeshCore One , nativo in Swift e sotto GPL-3.0. Se preferisci un video, How to get started with MeshCore di Andy Kirby fa vedere tutto il primo setup. È in inglese: i parametri…"
  },
  {
    "id": "blog/percorso-awesome-meshcore--gestisci-un-repeater",
    "page": "Blog",
    "title": "Gestisci un repeater",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#gestisci-un-repeater",
    "text": "Per la configurazione via USB c'è lo strumento ufficiale config.meshcore.io , che evita di scrivere a mano i comandi della CLI . Per aggiornare un repeater senza salire sul tetto, la guida OTA di Mraanderson spiega passo per passo l'aggiornamento via Wi-Fi ( start ota ) di repeater e room server ESP32. Quando il repeater è davvero irraggiungibile c'è Drone MeshCore Updater : un firmware Zephyr per le schede Seeed XIAO che si porta il pacchetto di aggiornamento fino al repeater, in volo su un drone o a piedi, e lo flasha via BLE DFU. È un progetto giovane, ma risolve un problema che chi ha un nodo su un traliccio conosce bene. (Aggiornamento del 31 dicembre 2026: ora gira anche su RAK4631 e…"
  },
  {
    "id": "blog/percorso-awesome-meshcore--vuoi-pianificare-una-tratta",
    "page": "Blog",
    "title": "Vuoi pianificare una tratta",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#vuoi-pianificare-una-tratta",
    "text": "La teoria è nella pagina su portata e link budget . Per i calcoli sul terreno vero: MeshKit lavora nel browser: profilo del terreno, linea di vista e zona di Fresnel fra due punti; Mesh Community Planner è un'applicazione desktop che, oltre alla propagazione, aiuta a scegliere l'hardware e produce la distinta dei materiali. L'ultimo commit è di giugno; MeshBench è il più ambizioso: simula una rete facendo girare il firmware vero su un canale LoRa simulato a livello di campione, con il terreno reale. È nuovo e ha ancora pochi utenti, ma è l'unico che risponde alla domanda «cosa succede alla rete se aggiungo questo repeater?». Prima di toccare la configurazione delle region, leggi Why…"
  },
  {
    "id": "blog/percorso-awesome-meshcore--scrivi-codice",
    "page": "Blog",
    "title": "Scrivi codice",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#scrivi-codice",
    "text": "Le tre basi ufficiali, tutte sotto licenza MIT e mantenute dal progetto: meshcore_py , i binding Python su seriale, BLE e TCP; meshcore.js , la libreria JavaScript; meshcore-cli , la riga di comando, utile anche solo per fare script. Sopra queste ci sono l'integrazione ufficiale per Home Assistant , installabile da HACS, e decine di bot e bridge. Uno è anche veneto: MeshBBS di Andrea Bernardi, una BBS con bacheche pubbliche e messaggi privati raggiungibile via MeshCore. Per studiare il protocollo: meshcore-decoder decodifica i pacchetti in TypeScript, il dissector per Wireshark li mostra come qualsiasi altro protocollo di rete, e meshcore_sim simula la logica di instradamento del firmware.…"
  },
  {
    "id": "blog/percorso-awesome-meshcore--cerchi-un-firmware-diverso",
    "page": "Blog",
    "title": "Cerchi un firmware diverso",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#cerchi-un-firmware-diverso",
    "text": "L'elenco ha più di 40 fork. Tre esempi di direzioni molto diverse: MeshCore Low-Power per Heltec V3, V4 e diverse altre schede: sonno profondo e BLE, USB e Wi-Fi nella stessa immagine, pensato per più giorni lontano da una presa; Wadamesh , interfaccia touch per T-Deck e Heltec V4 TFT; ZephCore , che riscrive MeshCore da Arduino al sistema operativo Zephyr e supporta già i chip LoRa di nuova generazione di cui abbiamo parlato nell'articolo sull'hardware mesh . Un fork non è il firmware ufficiale: quando qualcosa non va, la prima domanda nel gruppo sarà «succede anche con il firmware ufficiale?». Per i repeater sulla rete italiana consigliamo il firmware ufficiale."
  },
  {
    "id": "blog/percorso-awesome-meshcore--una-nota-sulla-cifratura",
    "page": "Blog",
    "title": "Una nota sulla cifratura",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#una-nota-sulla-cifratura",
    "text": "Fra le risorse c'è anche una issue del repository ufficiale, la #259 , aperta e con oltre 90 commenti. Vale la pena conoscerla. Nella nostra FAQ scriviamo che i messaggi sono cifrati con AES-128, ed è vero. Il codice del firmware però mostra due dettagli che la FAQ non dice: AES è usato in modalità ECB , cioè blocco per blocco, e l'autenticazione HMAC-SHA256 è troncata a 2 byte . In ECB due blocchi di testo uguali producono blocchi cifrati uguali, e un MAC di 2 byte protegge poco contro chi prova a modificare i pacchetti. Nella issue si discute una versione 2 della cifratura che sostituisca questa. In pratica: MeshCore va benissimo per comunicare quando manca la rete, ma non è uno strumento…"
  },
  {
    "id": "blog/percorso-awesome-meshcore--manca-qualcosa",
    "page": "Blog",
    "title": "Manca qualcosa?",
    "url": "https://meshcore-ita.github.io/blog/percorso-awesome-meshcore/#manca-qualcosa",
    "text": "L'elenco cresce con le segnalazioni. Apri una issue o una pull request sul repository , oppure scrivici nel gruppo Telegram MeshCore ITA ."
  },
  {
    "id": "blog/hardware-mesh-nel-passato--da-dove-partiamo",
    "page": "Blog",
    "title": "Da dove partiamo",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#da-dove-partiamo",
    "text": "Oggi Alex Beal ha pubblicato Why is mesh hardware living in the past? . La domanda è semplice. L' SX1262 , il chip LoRa che c'è in quasi tutti i nodi MeshCore e Meshtastic, è uscito a gennaio 2018. Da allora Semtech ha fatto due nuove generazioni di chip, eppure schede appena lanciate come la Heltec T1 o il kit da 1 W di RAK usano ancora quello. L'articolo ha due tesi: i chip nuovi sentono meglio, e i 2,4 GHz sono un'occasione sprecata. Il ragionamento sui 2,4 GHz però si basa sulle regole americane della FCC. Lo abbiamo rifatto con le regole europee, che sono quelle che valgono per noi."
  },
  {
    "id": "blog/hardware-mesh-nel-passato--i-chip-nuovi-sentono-di-piu",
    "page": "Blog",
    "title": "I chip nuovi sentono di più",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#i-chip-nuovi-sentono-di-piu",
    "text": "Beala confronta i chip a SF12 e 125 kHz. Abbiamo ricontrollato i datasheet Semtech e aggiunto SF7, l'altro valore che tutti e tre riportano: Chip Generazione LoRa SF7, 125 kHz SF12, 125 kHz SX1262 2ª (2018) −124 dBm −137 dBm LR1110 3ª −127 dBm −141 dBm LR2021 4ª −127,5 dBm −141,5 dBm A SF12 fra SX1262 e LR2021 ci sono 4,5 dB : il chip nuovo decodifica un segnale con circa il 35% della potenza che serve al vecchio, e in spazio libero arriva a circa 1,7 volte la distanza. A SF7 il vantaggio scende a 3,5 dB. Il nostro preset usa SF8 a 62,5 kHz. Per questa combinazione il datasheet dell'LR2021 dà −132 dBm . Quello dell'SX1262 non la riporta: nella pagina sul link budget la stimiamo intorno a…"
  },
  {
    "id": "blog/hardware-mesh-nel-passato--in-italia-la-sensibilita-conta-di-piu",
    "page": "Blog",
    "title": "In Italia la sensibilità conta di più",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#in-italia-la-sensibilita-conta-di-piu",
    "text": "Qui c'è la prima differenza con gli Stati Uniti, ed è a favore dei chip nuovi. Nella sub-banda 869,4–869,65 MHz il limite è 500 mW ERP , qualunque sia l'antenna (vedi la normativa ). Un'antenna con più guadagno non ci fa trasmettere più lontano: ci obbliga ad abbassare la potenza sul nodo. Lo abbiamo visto con la Yagi LFA di Fabrizio , dove con il cavo corto bastano 109 mW. In trasmissione, quindi, siamo già al tetto. Le leve che restano sono tutte in ricezione : il guadagno dell'antenna che riceve e la sensibilità del chip. Il limite di potenza non tocca nessuna delle due. I 2,5–4 dB di un LR2021 sono tra i pochi dB \"gratis\" che la legge ci lascia prendere, e un repeater in cima a una…"
  },
  {
    "id": "blog/hardware-mesh-nel-passato--i-2-4-ghz-il-trucco-americano",
    "page": "Blog",
    "title": "I 2,4 GHz: il trucco americano",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#i-2-4-ghz-il-trucco-americano",
    "text": "La seconda tesi di Beala è più audace. A 2,4 GHz la propagazione è peggiore: circa 9 dB di attenuazione in più rispetto a 869 MHz a parità di distanza, e gli ostacoli passano peggio. In cambio le antenne sono piccole: un pannello da 18 dBi sta in 31 × 31 cm. Negli Stati Uniti c'è anche una regola speciale per i collegamenti punto-punto a 2,4 GHz. Oltre i 6 dBi di antenna la potenza va ridotta solo di 1 dB ogni 3 dB di guadagno in più. Con quel pannello da 18 dBi si arriva a 44 dBm EIRP, cioè 25 W . Beala propone di usarlo per dorsali ad alta velocità fra una cima e l'altra, e l'idea ha senso."
  },
  {
    "id": "blog/hardware-mesh-nel-passato--da-noi-il-trucco-non-c-e",
    "page": "Blog",
    "title": "Da noi il trucco non c'è",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#da-noi-il-trucco-non-c-e",
    "text": "In Europa la banda 2400–2483,5 MHz segue la raccomandazione CEPT ERC/REC 70-03 e la norma ETSI EN 300 328 . Il tetto generale per i sistemi a banda larga è 100 mW EIRP (20 dBm), antenna compresa, e non esiste un'eccezione per il punto-punto. Per LoRa c'è un limite più stretto. Per le modulazioni a banda larga diverse dal salto di frequenza, la densità di potenza non può superare 10 mW per MHz . Un segnale LoRa a 2,4 GHz occupa al massimo 1,6 MHz, e con le bande più usate sta dentro un solo MHz: in pratica il limite scende a circa 10 mW EIRP (10 dBm). Con un pannello da 18 dBi la potenza sul nodo dovrebbe scendere a −8 dBm. Il confronto con Beala è impietoso: Stati Uniti Europa LoRa a 2,4…"
  },
  {
    "id": "blog/hardware-mesh-nel-passato--i-radioamatori",
    "page": "Blog",
    "title": "I radioamatori?",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#i-radioamatori",
    "text": "Chi ha la patente di radioamatore ha accesso alla banda dei 13 cm, con potenze molto più alte. Il problema è che il servizio di radioamatore non ammette comunicazioni cifrate, e MeshCore cifra i messaggi. Per una rete aperta a tutti non è una strada percorribile. Anche la banda \"personal communication\" a 1,9 GHz citata da Beala è una peculiarità americana: in Europa quella zona dello spettro è occupata dal DECT dei telefoni cordless."
  },
  {
    "id": "blog/hardware-mesh-nel-passato--e-i-169-mhz",
    "page": "Blog",
    "title": "E i 169 MHz?",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#e-i-169-mhz",
    "text": "Fabrizio ci ha ricordato che in Europa esiste anche una banda più bassa: 169,400–169,475 MHz , con lo stesso limite di 500 mW ERP ma un duty cycle dell' 1% . Lo prevede la stessa raccomandazione ERC/REC 70-03 , sulla base della decisione ECC/DEC/(05)02, e vale anche in Italia. Sulla carta è interessante. A 169 MHz si perdono circa 14 dB in meno che a 869 MHz a parità di distanza, e il segnale aggira meglio gli ostacoli: è per questo che la usano i contatori del gas. In pratica i limiti sono pesanti: 1% di duty cycle vuol dire 36 secondi di trasmissione all'ora, dieci volte meno che a 869,5 MHz. Un repeater che inoltra i messaggi degli altri li finisce in fretta. 75 kHz di banda : ci sta un…"
  },
  {
    "id": "blog/hardware-mesh-nel-passato--e-il-microcontrollore",
    "page": "Blog",
    "title": "E il microcontrollore?",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#e-il-microcontrollore",
    "text": "Beala chiude con una battuta: usiamo ancora il Nordic nRF52 , quando c'è già l' nRF54 . Qui la storia è simile, ma con qualche freno in più. nRF52840 nRF54L15 In produzione dal 2018 2024 Processore Cortex-M4F, 64 MHz Cortex-M33, 128 MHz Memoria di programma 1 MB flash 1,5 MB (RRAM) RAM 256 KB 256 KB USB sì no L'nRF54L15 è più veloce e ha più memoria, ma per un nodo MeshCore ci sono tre ostacoli: Niente USB. Oggi un nodo nRF52 si aggiorna trascinando un file UF2 sul computer, o si collega via USB all'app. Sull'nRF54L15 serve un convertitore seriale o un programmatore SWD. La documentazione di ZephCore lo dice chiaro: niente UF2, si programma via SWD. Il software. Il firmware MeshCore…"
  },
  {
    "id": "blog/hardware-mesh-nel-passato--cosa-ci-portiamo-a-casa",
    "page": "Blog",
    "title": "Cosa ci portiamo a casa",
    "url": "https://meshcore-ita.github.io/blog/hardware-mesh-nel-passato/#cosa-ci-portiamo-a-casa",
    "text": "Sì ai chip nuovi. Con il tetto di 500 mW ERP, la sensibilità in ricezione è una delle poche leve libere, e LR1110 e LR2021 ne danno qualche dB in più: da 2,5 a 4 con il nostro preset. Vale soprattutto per i repeater. Sì alle antenne con guadagno, per lo stesso motivo: aiutano in ricezione anche se in trasmissione vanno compensate abbassando la potenza. La galleria delle antenne serve proprio a questo. No , per ora, ai 2,4 GHz per la portata: in Europa LoRa lì resta intorno ai 10 mW. Resta interessante solo per collegamenti corti ad alta velocità. Nessuna fretta per l'nRF54: senza USB e senza il core Arduino costa più fatica di quanto renda, almeno finché il firmware non lo supporta bene. Da…"
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--il-problema-della-j-pole-sul-palo",
    "page": "Blog",
    "title": "Il problema della J-pole sul palo",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#il-problema-della-j-pole-sul-palo",
    "text": "La J-pole è una delle verticali più semplici da autocostruire. Un radiatore di circa mezza lunghezza d'onda viene alimentato attraverso una sezione di adattamento di un quarto d'onda, la gamba corta della \"J\". Non servono radiali e il cavo si collega a pochi millimetri dal fondo, nel punto in cui l'impedenza vale 50 Ω. Il difetto si vede al momento di montarla. Se la base tocca un palo metallico, il palo e la calza del cavo coassiale entrano a far parte dell'antenna. Impedenza e diagramma cambiano con la lunghezza del palo e con il percorso del cavo. Per questo di solito la J-pole va montata su un supporto isolante, con un choke sul cavo."
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--uno-stub-che-isola-il-palo",
    "page": "Blog",
    "title": "Uno stub che isola il palo",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#uno-stub-che-isola-il-palo",
    "text": "La Cactus J-Pole , ideata da John S. Huggins, aggiunge sotto la J un secondo stub, lungo circa un quarto d'onda e ripiegato verso l'alto accanto al palo. Alla frequenza di progetto questo stub crea un punto ad alta impedenza RF tra l'antenna e il palo. La corrente che scende verso il supporto si ferma lì, e il palo può essere lungo quanto serve. Nel modello che Fabrizio ha caricato nella galleria le misure sono queste: Parte Misura Elemento lungo (adattamento + radiatore) 238 mm Gamba corta della J 82 mm, a 8 mm dall'elemento lungo Punto di alimentazione 8 mm sopra il fondo della J Stub di disaccoppiamento 82 mm in giù e 82 mm di ritorno, a 8 mm Tutto in filo da 4 mm, per circa 32 cm di…"
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--cosa-dice-il-simulatore",
    "page": "Blog",
    "title": "Cosa dice il simulatore",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#cosa-dice-il-simulatore",
    "text": "A 869,618 MHz, la frequenza del preset italiano , in spazio libero e con 10 cm di palo: Guadagno 3,3 dBi , cioè 1,1 dB più di un dipolo. Il massimo cade circa 20° sopra l'orizzonte; sull'orizzonte, nella direzione migliore, si va da 2,7 a 3,1 dBi al variare del palo. Impedenza 51,6 − j1,3 Ω, ROS 1,04 , senza nessun adattatore oltre alla J. ROS sotto 2 da 848,5 a 891,5 MHz : 43 MHz di banda, ben oltre il margine che serve per la sub-banda 869,4–869,65 MHz. Omnidirezionale. Tra il lato migliore e quello opposto ci sono 2,9 dB, perché la gamba corta della J rende il diagramma un po' asimmetrico. Messa accanto alle altre verticali omnidirezionali della galleria: Antenna Guadagno ROS Cactus…"
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--la-prova-del-palo",
    "page": "Blog",
    "title": "La prova del palo",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#la-prova-del-palo",
    "text": "La scheda di Fabrizio dice che variando la lunghezza del palo l'antenna si comporta allo stesso modo. Lo abbiamo verificato con lo stesso motore NEC-2 della galleria. Abbiamo fatto variare il palo da 10 cm a 3 m e ripetuto la prova su una J-pole classica , cioè la stessa J senza lo stub e con il palo attaccato direttamente alla base. In tabella, «orizzonte» è il guadagno sull'orizzonte in dBi. Palo (m) ROS Cactus Orizzonte Cactus ROS classica Orizzonte classica 0,10 1,04 2,7 1,25 1,1 0,25 1,04 3,1 1,41 1,5 0,50 1,04 2,9 1,04 1,5 1,00 1,04 3,1 1,03 3,1 1,50 1,04 2,9 1,06 1,4 2,00 1,04 3,1 1,13 3,0 3,00 1,04 3,1 1,26 1,5 Con la Cactus l'impedenza non si muove: resta tra 51,5 e 51,6 Ω su tutte…"
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--potenza",
    "page": "Blog",
    "title": "Potenza",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#potenza",
    "text": "Con 1,1 dBd di guadagno, per restare nei 500 mW ERP della sub-banda (vedi la normativa ) sul nodo si possono impostare fino a circa 25,9 dBm anche senza perdite nel cavo. Un SX1262 si ferma a 22 dBm: con questa antenna le schede più diffuse restano nel limite anche alla potenza massima."
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--il-brevetto",
    "page": "Blog",
    "title": "Il brevetto",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#il-brevetto",
    "text": "La configurazione mast mountable antenna di Huggins è coperta dal brevetto statunitense US10468743B2 , concesso nel 2019. Fabrizio lo ha segnalato nella scheda. Pubblicare il modello, le foto e le misure di un prototipo non dà una licenza sul brevetto. I brevetti valgono per territorio, e la scheda consultata riporta gli Stati Uniti. Prima di produrre o vendere antenne basate su questo progetto bisogna verificare quali diritti sono in vigore nei paesi interessati. Per gli usi privati non commerciali e per le sperimentazioni la legge può prevedere eccezioni."
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--solo-una-simulazione-per-ora",
    "page": "Blog",
    "title": "Solo una simulazione, per ora",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#solo-una-simulazione-per-ora",
    "text": "Questi numeri vengono da un modello in spazio libero, senza il cavo coassiale. Indicano la tendenza, ma la verifica vera si fa sull'antenna montata. La scheda suggerisce di misurare il ROS con il palo e il cavo nella posizione definitiva e, se possibile, di confrontare la corrente sul palo con e senza lo stub."
  },
  {
    "id": "blog/cactus-j-pole-fabrizio--e-ora",
    "page": "Blog",
    "title": "E ora?",
    "url": "https://meshcore-ita.github.io/blog/cactus-j-pole-fabrizio/#e-ora",
    "text": "Il prototipo di Fabrizio, in filo di rame con il cavo che esce da un tubo bianco, è già in funzione sul suo nodo. Se ha voglia, aspettiamo una misura con il NanoVNA. Nel frattempo la scheda con la foto, la vista 3D, i grafici e il file spiegato riga per riga è qui: Cactus J-Pole . Per approfondire il progetto originale c'è l'articolo di John S. Huggins, Mast Mountable J-Pole Antenna . Hai una tua antenna? Le istruzioni sono nell'articolo sulla galleria , oppure mandala nel gruppo Telegram MeshCore ITA . Grazie ancora a Fabrizio."
  },
  {
    "id": "blog/yagi-lfa-fabrizio--un-anello-al-posto-del-dipolo",
    "page": "Blog",
    "title": "Un anello al posto del dipolo",
    "url": "https://meshcore-ita.github.io/blog/yagi-lfa-fabrizio/#un-anello-al-posto-del-dipolo",
    "text": "In una Yagi classica l'elemento alimentato è un dipolo, cioè un filo tagliato a metà. Quando ci si mettono vicino riflettore e direttore, però, la sua impedenza scende ben sotto i 50 Ω, e di solito per collegarlo al cavo serve un adattatore: un gamma match, un hairpin o un balun. La LFA ( Loop Fed Array , ideata dal radioamatore inglese Justin Johnson, G0KSC) fa diversamente. L'elemento alimentato è un anello rettangolare chiuso , lungo e basso, messo tra riflettore e direttore. Allungando o schiacciando l'anello si porta l'impedenza a 50 Ω, e il cavo si collega direttamente, senza altro in mezzo."
  },
  {
    "id": "blog/yagi-lfa-fabrizio--come-e-fatta",
    "page": "Blog",
    "title": "Come è fatta",
    "url": "https://meshcore-ita.github.io/blog/yagi-lfa-fabrizio/#come-e-fatta",
    "text": "Il modello che Fabrizio ha caricato nella galleria è piccolo: Elemento Lunghezza Distanza dal riflettore Riflettore 162 mm 0 Anello alimentato 141 × 28 mm da 47 a 75 mm Direttore 147 mm 124 mm Tutto in filo da 4 mm, su un boom di appena 12,4 cm . Il connettore va al centro del lato dell'anello più lontano dal riflettore."
  },
  {
    "id": "blog/yagi-lfa-fabrizio--cosa-dice-il-simulatore",
    "page": "Blog",
    "title": "Cosa dice il simulatore",
    "url": "https://meshcore-ita.github.io/blog/yagi-lfa-fabrizio/#cosa-dice-il-simulatore",
    "text": "A 869,618 MHz, la frequenza del preset italiano : Guadagno 8,8 dBi , cioè 6,6 dB più di un dipolo: nella direzione giusta arriva circa 4,6 volte la potenza. Rapporto avanti/dietro 15 dB : quello che arriva da dietro è attenuato di circa 30 volte. È utile se alle spalle del nodo c'è una città piena di disturbi. Impedenza 49,3 + j0,5 Ω, ROS 1,02. Praticamente 50 Ω, e senza adattatore. ROS sotto 2 da circa 855 fino a circa 881 MHz : resta un buon margine anche se in costruzione le misure non vengono perfette. Messa accanto alle altre Yagi della galleria: Antenna Guadagno Avanti/dietro ROS Yagi LFA 3 elementi, di Fabrizio 8,8 dBi 15,1 dB 1,02 Yagi 3 elementi di riferimento 8,1 dBi 5,9 dB 1,23…"
  },
  {
    "id": "blog/yagi-lfa-fabrizio--attenzione-alla-potenza",
    "page": "Blog",
    "title": "Attenzione alla potenza",
    "url": "https://meshcore-ita.github.io/blog/yagi-lfa-fabrizio/#attenzione-alla-potenza",
    "text": "Più guadagno vuol dire meno potenza da impostare sul nodo. Per restare nei 500 mW ERP della sub-banda 869,4–869,65 MHz (vedi la pagina sulla normativa ): Perdita del cavo Potenza massima sul nodo 0 dB 20,4 dBm (109 mW) 1 dB 21,4 dBm (138 mW) 2 dB 22,4 dBm (173 mW) Con il cavo corto, i 22 dBm di molte schede sono già troppi."
  },
  {
    "id": "blog/yagi-lfa-fabrizio--solo-una-simulazione-per-ora",
    "page": "Blog",
    "title": "Solo una simulazione, per ora",
    "url": "https://meshcore-ita.github.io/blog/yagi-lfa-fabrizio/#solo-una-simulazione-per-ora",
    "text": "Questi numeri vengono da una simulazione in spazio libero: indicano la tendenza, ma la verifica vera si fa con un NanoVNA sull'antenna montata."
  },
  {
    "id": "blog/yagi-lfa-fabrizio--e-ora",
    "page": "Blog",
    "title": "E ora?",
    "url": "https://meshcore-ita.github.io/blog/yagi-lfa-fabrizio/#e-ora",
    "text": "Aspettiamo le foto della costruzione e, se Fabrizio ha voglia, la misura del ROS reale. Nel frattempo la scheda con la vista 3D, i grafici e il file spiegato riga per riga è qui: Yagi LFA 3 elementi . Hai una tua antenna? Le istruzioni sono nell'articolo sulla galleria , oppure mandala nel gruppo Telegram MeshCore ITA . Grazie ancora a Fabrizio."
  },
  {
    "id": "blog/galleria-antenne--com-e-nata",
    "page": "Blog",
    "title": "Com'è nata",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne/#com-e-nata",
    "text": "Nell'articolo Simulare antenne senza Windows abbiamo mostrato come simulare un dipolo a 869 MHz con strumenti open source. Poche ore dopo Fabrizio ha risposto nel gruppo con la foto di una Yagi a 2 elementi in tubo di rame, montata sul tetto accanto al suo nodo solare pybot , e con i file .nec dei suoi modelli. Simulandoli ci siamo accorti che valeva la pena raccoglierli in un posto solo, insieme ad altre antenne, e spiegare bene cosa dice ogni numero. Così è nata la galleria delle antenne ."
  },
  {
    "id": "blog/galleria-antenne--cosa-trovi-in-ogni-scheda",
    "page": "Blog",
    "title": "Cosa trovi in ogni scheda",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne/#cosa-trovi-in-ogni-scheda",
    "text": "I numeri principali , calcolati a 869,618 MHz, la frequenza del preset italiano : guadagno, rapporto avanti/dietro, ROS, impedenza e frequenza di risonanza. Cosa dicono questi numeri , in parole semplici: quante volte l'antenna concentra la potenza rispetto a un dipolo, quanta potenza torna indietro per il ROS, se l'antenna è lunga o corta e va quindi accorciata o allungata. La potenza massima da impostare sul nodo per restare entro i 500 mW ERP della sub-banda 869,4–869,65 MHz, con 0, 1 o 2 dB di perdita nel cavo. I limiti sono spiegati nella pagina sulla normativa . Una vista 3D del diagramma di irradiazione con l'antenna dentro, da ruotare col mouse o col dito, e i grafici di ROS e…"
  },
  {
    "id": "blog/galleria-antenne--le-antenne-di-oggi",
    "page": "Blog",
    "title": "Le antenne di oggi",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne/#le-antenne-di-oggi",
    "text": "Antenna Guadagno ROS a 869,618 MHz Yagi 2 elementi con riflettore, di Fabrizio (in uso su pybot) 6,4 dBi 1,09 Yagi 2 elementi con direttore, di Fabrizio 5,3 dBi 1,02 Yagi 10 elementi, progetto da 432 MHz riscalato, di Fabrizio 12,4 dBi 1,91 Dipolo a mezz'onda 2,1 dBi 1,44 Ground plane λ/4 con 4 radiali a 45° 2,2 dBi 1,01 Yagi 3 elementi 8,1 dBi 1,23 Aggiornamento: il modello della Yagi a 10 elementi di Fabrizio è stato poi rivisto; oggi la scheda dà 12,5 dBi e ROS 1,82. Le ultime tre sono progetti di riferimento accordati da noi. Il dipolo risuona a 160,6 mm , gli stessi 161 mm a cui arriva il tutorial di Paolo su Lora Italia . Qualche numero è diverso da quello che si legge spesso in giro.…"
  },
  {
    "id": "blog/galleria-antenne--aggiungi-la-tua-antenna",
    "page": "Blog",
    "title": "Aggiungi la tua antenna",
    "url": "https://meshcore-ita.github.io/blog/galleria-antenne/#aggiungi-la-tua-antenna",
    "text": "La galleria vive su GitHub nel repository meshcore-ita/antenne . Per aggiungere un'antenna bastano una cartella con il file .nec , un piccolo meta.json con titolo e autore e, se vuoi, qualche foto e le note di costruzione. Le istruzioni sono in CONTRIBUTING.md . A ogni modifica il sito rifà da solo le simulazioni e rigenera le pagine. Se non usi GitHub, manda il file .nec e una foto nel gruppo Telegram MeshCore ITA : lo aggiungiamo noi, citandoti. Grazie a Fabrizio per aver aperto la strada."
  },
  {
    "id": "blog/antenne-nec-senza-windows--da-dove-partiamo",
    "page": "Blog",
    "title": "Da dove partiamo",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#da-dove-partiamo",
    "text": "Su Lora Italia Paolo ha pubblicato Eznec! Chi era costui? , un ottimo tutorial in italiano: un dipolo verticale a 869 MHz, prima nello spazio libero e poi sopra un terreno reale, simulato con EZNEC. Vi consigliamo di leggerlo: qui rifacciamo gli stessi passi con altri strumenti. L'articolo spiega che i due programmi più usati, EZNEC e 4nec2, sono gratuiti ma girano solo su Windows . E sono gratuiti, non open source: il codice non è disponibile. Entrambi però sono interfacce grafiche costruite sopra lo stesso motore, il Numerical Electromagnetics Code . La versione NEC-2 è di pubblico dominio, e da lì sono nati diversi progetti aperti."
  },
  {
    "id": "blog/antenne-nec-senza-windows--le-alternative-open-source",
    "page": "Blog",
    "title": "Le alternative open source",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#le-alternative-open-source",
    "text": "Strumento Cos'è Piattaforme xnec2c NEC-2 con interfaccia grafica: geometria, diagrammi, impedenza, ROS. Legge i file .nec di 4nec2, ma le versioni rilasciate (fino alla 4.4.18) ignorano le variabili SY . Linux, BSD, macOS nec2c Il motore NEC-2 tradotto in C, da riga di comando Ovunque necpp / PyNEC NEC-2 in C++ con binding Python, per simulazioni e ottimizzazioni via script Ovunque openEMS Solutore 3D alle differenze finite nel dominio del tempo (FDTD) Linux, Windows, macOS Per rifare il tutorial serve xnec2c , che è quello più vicino a EZNEC. PyNEC è utile se volete l'equivalente dell'ottimizzatore di 4nec2 scritto in Python. openEMS è un altro mondo: serve per antenne su circuito stampato…"
  },
  {
    "id": "blog/antenne-nec-senza-windows--installare-xnec2c",
    "page": "Blog",
    "title": "Installare xnec2c",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#installare-xnec2c",
    "text": "Debian, Ubuntu, Raspberry Pi OS: sudo apt install xnec2c Arch e derivate: dall'AUR, per esempio yay -S xnec2c Fedora: sudo dnf install xnec2c macOS: sudo port install xnec2c con MacPorts"
  },
  {
    "id": "blog/antenne-nec-senza-windows--il-dipolo-a-869-mhz",
    "page": "Blog",
    "title": "Il dipolo a 869 MHz",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#il-dipolo-a-869-mhz",
    "text": "A differenza di EZNEC, xnec2c descrive l'antenna con un file di testo a \"schede\", il formato originale di NEC. Sembra ostico, ma per un dipolo sono poche righe. Le misure sono in metri . Salvate questo come dipolo-869.nec : CM Dipolo verticale 869 MHz, spazio libero CE GW 1 11 0 0 -0.0805 0 0 0.0805 0.001 GE 0 EX 0 1 6 0 1 0 FR 0 1 0 0 869 0 RP 0 37 73 1000 0 0 5 5 EN Riga per riga: GW : un filo ( wire ) numero 1, diviso in 11 segmenti , da z = −80,5 mm a z = +80,5 mm, quindi lungo 161 mm , con raggio 1 mm (diametro 2 mm). Sono le misure a cui arriva il tutorial originale dopo aver accorciato da 172 mm. GE 0 : fine della geometria, nessun terreno (spazio libero). EX : alimentazione in…"
  },
  {
    "id": "blog/antenne-nec-senza-windows--piu-frequenze-in-un-colpo",
    "page": "Blog",
    "title": "Più frequenze in un colpo",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#piu-frequenze-in-un-colpo",
    "text": "Qui xnec2c ha un vantaggio comodo: con una scheda FR a più passi calcola una spazzata, e il grafico mostra subito dove l'antenna risuona. FR 0 41 0 0 849 1 Sono 41 frequenze da 849 a 889 MHz, a passi di 1 MHz. Il minimo del ROS vi dice se il dipolo è corto o lungo, senza tentativi."
  },
  {
    "id": "blog/antenne-nec-senza-windows--sopra-un-terreno-reale",
    "page": "Blog",
    "title": "Sopra un terreno reale",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#sopra-un-terreno-reale",
    "text": "Come nel tutorial, alziamo l'antenna di 1 metro e aggiungiamo il terreno. Il centro del dipolo va a 1,0805 m, così l'estremità bassa sta a 1 m: CM Dipolo verticale 869 MHz, 1 m sopra terreno reale CE GW 1 11 0 0 1.0 0 0 1.161 0.001 GE 1 GN 2 0 0 0 13 0.005 EX 0 1 6 0 1 0 FR 0 1 0 0 869 0 RP 0 19 73 1000 0 0 5 5 EN GE 1 : c'è un terreno. GN 2 : terreno reale calcolato con il metodo di Sommerfeld, il più accurato, con costante dielettrica 13 e conducibilità 0,005 S/m (un terreno \"medio\"). RP ora calcola solo la mezza sfera sopra il suolo. Vale lo stesso limite spiegato nell'articolo: NEC-2 non gestisce fili che toccano il terreno o finiscono sotto. Non è un difetto di xnec2c, è il motore: lo…"
  },
  {
    "id": "blog/antenne-nec-senza-windows--e-se-proprio-volete-eznec",
    "page": "Blog",
    "title": "E se proprio volete EZNEC",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#e-se-proprio-volete-eznec",
    "text": "EZNEC e 4nec2 funzionano in genere anche sotto Wine . Può bastare se dovete aprire un modello che vi ha passato qualcuno. Per iniziare da zero, però, un programma nativo e aperto è più comodo."
  },
  {
    "id": "blog/antenne-nec-senza-windows--per-saperne-di-piu",
    "page": "Blog",
    "title": "Per saperne di più",
    "url": "https://meshcore-ita.github.io/blog/antenne-nec-senza-windows/#per-saperne-di-piu",
    "text": "Il tutorial originale di Paolo su Lora Italia La documentazione di xnec2c Il manuale di NEC-2 con il significato di ogni scheda Se simulate un'antenna per un nodo MeshCore, aggiungetela alla galleria delle antenne : il file .nec è di testo, si legge e si modifica facilmente, e la galleria lo simula e lo spiega da sola. Come è nata lo raccontiamo in questo post ."
  },
  {
    "id": "blog/mesh-america-awesome-meshcore--l-articolo",
    "page": "Blog",
    "title": "L'articolo",
    "url": "https://meshcore-ita.github.io/blog/mesh-america-awesome-meshcore/#l-articolo",
    "text": "Il 23 settembre 2026 Mesh America , testata dedicata alle reti mesh off-grid negli Stati Uniti, ha pubblicato A Comprehensive MeshCore Directory Built by the Community , un articolo su awesome-meshcore , l'elenco curato che abbiamo presentato qualche giorno fa . L'articolo ci presenta come «il gruppo italiano dietro meshcore-ita.github.io e il preset radio italiano condiviso» e descrive l'elenco come una risorsa che mancava: MeshCore è cresciuto in fretta, e trovare un punto di partenza unico non era semplice."
  },
  {
    "id": "blog/mesh-america-awesome-meshcore--cosa-hanno-notato",
    "page": "Blog",
    "title": "Cosa hanno notato",
    "url": "https://meshcore-ita.github.io/blog/mesh-america-awesome-meshcore/#cosa-hanno-notato",
    "text": "I client : oltre 30 app open source, scritte in Electron, Flutter, Qt, Swift, Rust — fino a un client da terminale per Commodore 64. Librerie e SDK : i binding ufficiali Python, JavaScript e CLI, accanto ai port della community in Go, Rust, TypeScript, Java e MicroPython. L'infrastruttura : integrazione con Home Assistant, bridge Discord e Telegram, gateway MQTT ed email, una BBS store-and-forward, analizzatori di pacchetti, un dissector per Wireshark e diverse dashboard self-hosted. Hardware e firmware : dispositivi supportati, radio pronte, autocostruzioni con distinta dei materiali, case stampabili in 3D e decine di fork del firmware. Le community : la sezione più ampia, paese per paese…"
  },
  {
    "id": "blog/mesh-america-awesome-meshcore--grazie-e-avanti",
    "page": "Blog",
    "title": "Grazie, e avanti",
    "url": "https://meshcore-ita.github.io/blog/mesh-america-awesome-meshcore/#grazie-e-avanti",
    "text": "Ringraziamo Mesh America per la segnalazione. Per noi è la conferma che tenere l'elenco in inglese e aperto a tutti è stata la scelta giusta: serve anche fuori dall'Italia. L'elenco è sotto licenza CC0 e cresce con le pull request. Se conosci un progetto o una community che manca, apri una PR o una issue sul repository , oppure segnalacelo nel gruppo Telegram MeshCore ITA ."
  },
  {
    "id": "blog/awesome-meshcore--cos-e",
    "page": "Blog",
    "title": "Cos'è",
    "url": "https://meshcore-ita.github.io/blog/awesome-meshcore/#cos-e",
    "text": "awesome-meshcore è un elenco curato di risorse su MeshCore, nel formato delle awesome list : una pagina sola, voci brevi, ogni link verificato prima di entrare. Lo manteniamo noi della community italiana, ma è scritto in inglese e copre il progetto a livello internazionale: serve a chi cerca uno strumento e non sa da dove partire. Al momento raccoglie oltre 160 voci. Il repository è sotto licenza CC0: puoi riusarlo come vuoi, anche senza citarci."
  },
  {
    "id": "blog/awesome-meshcore--cosa-ci-trovi",
    "page": "Blog",
    "title": "Cosa ci trovi",
    "url": "https://meshcore-ita.github.io/blog/awesome-meshcore/#cosa-ci-trovi",
    "text": "Risorse ufficiali : sito, documentazione, blog, web flasher, mappa, FAQ e repository del firmware del progetto MeshCore. Client , divisi tra open source e closed source, per Android, iOS, desktop e browser. Librerie e SDK per chi vuole scriverci sopra qualcosa, in particolare in Python e JavaScript. Integrazioni e bot , incluse quelle verso altri sistemi di messaggistica. Dashboard self-hosted e strumenti di analisi dei pacchetti , utili per chi gestisce un repeater e vuole vedere cosa passa davvero sulla rete. Firmware e flashing : alternative e strumenti oltre al flasher ufficiale. Mappe, diagnostica e pianificazione RF , compresi i tool per stimare una tratta prima di salire sul tetto —…"
  },
  {
    "id": "blog/awesome-meshcore--perche-un-elenco-separato-dal-sito",
    "page": "Blog",
    "title": "Perché un elenco separato dal sito",
    "url": "https://meshcore-ita.github.io/blog/awesome-meshcore/#perche-un-elenco-separato-dal-sito",
    "text": "Questo sito è documentazione in italiano: spiega come si configura un nodo, qual è il preset condiviso, cosa fare quando qualcosa non funziona. Ogni dato che pubblichiamo deve essere verificabile su una fonte upstream, e le pagine restano poche e stabili. L'elenco awesome risponde a una domanda diversa — \"esiste già uno strumento per X?\" — ed è per sua natura in movimento: nascono client nuovi, alcuni progetti si fermano, le community regionali cambiano indirizzo. Tenerlo in un repository a parte, in inglese, permette di aggiornarlo spesso senza toccare la documentazione, e lo rende utile anche fuori dall'Italia."
  },
  {
    "id": "blog/awesome-meshcore--come-contribuire",
    "page": "Blog",
    "title": "Come contribuire",
    "url": "https://meshcore-ita.github.io/blog/awesome-meshcore/#come-contribuire",
    "text": "Manca un progetto? Un link non risponde più? Apri una pull request o una issue sul repository . Le regole sono quelle classiche delle awesome list: una riga per voce, con una descrizione breve di cosa fa, non di quanto è bello; niente link affiliati, niente progetti abbandonati senza dirlo; la voce va nella sezione giusta, e le community vanno sotto il proprio paese. Se preferisci, segnalacelo anche solo nel gruppo Telegram MeshCore ITA : a inserirlo nell'elenco ci pensiamo noi."
  },
  {
    "id": "blog/wiki-e-aggiornamenti--cosa-cambia",
    "page": "Blog",
    "title": "Cosa cambia",
    "url": "https://meshcore-ita.github.io/blog/wiki-e-aggiornamenti/#cosa-cambia",
    "text": "Da oggi il sito ha una sezione Blog (questa che stai leggendo, allora chiamata \"Aggiornamenti\" e in seguito rinominata): una serie di post per raccontare novità sul sito, sulla documentazione e sulla community, senza dover infilare tutto nelle pagine di riferimento esistenti. Insieme al blog arrivano tre cose: Un feed Atom , su /feed.xml . Se usi un lettore RSS/Atom puoi iscriverti lì e sapere quando esce un nuovo post, senza dover controllare il sito a mano. Ogni voce del feed contiene titolo, data di pubblicazione e riassunto del post. La ricerca interna , richiamabile dal pulsante di ricerca nell'header o dalla dialog che si apre in ogni pagina del sito. Cerca nel testo delle pagine di…"
  },
  {
    "id": "blog/wiki-e-aggiornamenti--cosa-non-cambia",
    "page": "Blog",
    "title": "Cosa non cambia",
    "url": "https://meshcore-ita.github.io/blog/wiki-e-aggiornamenti/#cosa-non-cambia",
    "text": "Nessun URL esistente è cambiato. /guida/ , /hardware/ , /preset-radio/ , /comandi/ e tutte le altre pagine restano agli stessi indirizzi di sempre. Se hai un link salvato o condiviso da qualche parte, continua a funzionare."
  },
  {
    "id": "blog/wiki-e-aggiornamenti--come-contribuire",
    "page": "Blog",
    "title": "Come contribuire",
    "url": "https://meshcore-ita.github.io/blog/wiki-e-aggiornamenti/#come-contribuire",
    "text": "Il modo per contribuire resta lo stesso di sempre: ogni pagina del sito ha in fondo il link \"Modifica questa pagina su GitHub\" , che apre l'editor GitHub sul file sorgente corretto. Al salvataggio, GitHub propone di aprire una pull request. La novità è che, oltre alle pagine di documentazione esistenti (scritte in HTML), ora è possibile scrivere nuovi contenuti in markdown : sia nuove pagine, sia post come questo. Il markdown è più semplice da scrivere e da revisionare in una pull request rispetto all'HTML, quindi è il formato consigliato per chi vuole proporre qualcosa di nuovo. Se vuoi scrivere un post per il blog, trovi la guida pratica nel prossimo post di questa sezione."
  },
  {
    "id": "blog/wiki-e-aggiornamenti--dove-trovarci",
    "page": "Blog",
    "title": "Dove trovarci",
    "url": "https://meshcore-ita.github.io/blog/wiki-e-aggiornamenti/#dove-trovarci",
    "text": "Le discussioni sulla documentazione, sul sito e sulla rete in generale avvengono su GitHub (repository meshcore-ita ) e sul gruppo Telegram pubblico MeshCore ITA , aperto a chiunque senza bisogno di invito. Se hai domande, correzioni o proposte, sono i due posti giusti dove portarle."
  },
  {
    "id": "blog/come-scrivere-un-post--dove-sta-il-file",
    "page": "Blog",
    "title": "Dove sta il file",
    "url": "https://meshcore-ita.github.io/blog/come-scrivere-un-post/#dove-sta-il-file",
    "text": "Ogni post del blog è un file markdown dentro content/blog/ . Il nome del file diventa l'URL del post: un file content/blog/mio-post.md finisce pubblicato su /blog/mio-post/ . Per scriverne uno nuovo: Crea un file content/blog/<slug>.md , dove <slug> è il nome che vuoi dare al post (minuscolo, parole separate da trattino). Il file inizia con un blocco di meta dati, poi il corpo in markdown. Rigenera il sito e committa l'output."
  },
  {
    "id": "blog/come-scrivere-un-post--il-blocco-meta",
    "page": "Blog",
    "title": "Il blocco meta",
    "url": "https://meshcore-ita.github.io/blog/come-scrivere-un-post/#il-blocco-meta",
    "text": "Come per le pagine di documentazione, il file inizia con un commento <!--meta { ... } --> contenente un oggetto JSON. Per un post servono queste chiavi: slug : deve essere identico al nome del file , senza estensione. Se il file è come-scrivere-un-post.md , slug deve valere \"come-scrivere-un-post\" . title : titolo per il tag <title> e per i motori di ricerca. description : riassunto breve, usato come meta description. h1 : titolo mostrato in cima al post. lede : sottotitolo/riassunto mostrato sotto l' h1 e nella lista dei post. published : data di pubblicazione, formato AAAA-MM-GG . Sono opzionali: updated : data di ultimo aggiornamento, se diversa da published . time : ora di pubblicazione…"
  },
  {
    "id": "blog/come-scrivere-un-post--i-tag",
    "page": "Blog",
    "title": "I tag",
    "url": "https://meshcore-ita.github.io/blog/come-scrivere-un-post/#i-tag",
    "text": "Ogni voce di tags deve essere uno slug già presente in content/blog/tags.json : un tag non registrato fa fallire la build. Gli slug attuali sono: antenne , autocostruzione , software , community , risorse , hardware , rete , sito , contribuire . Per ogni tag usato da almeno un post la build genera una pagina /blog/tag/<slug>/ (con paginazione e feed Atom propri), usando label e description del registro come titolo e testo introduttivo. Per aggiungere un tag nuovo: aggiungi una voce a tags.json con label e description , poi usane lo slug nell'array tags del post."
  },
  {
    "id": "blog/come-scrivere-un-post--il-corpo",
    "page": "Blog",
    "title": "Il corpo",
    "url": "https://meshcore-ita.github.io/blog/come-scrivere-un-post/#il-corpo",
    "text": "Dopo il blocco meta, il resto del file è markdown normale (GFM: titoli, liste, tabelle, link, blocchi di codice, grassetto/corsivo). Niente HTML grezzo: il markdown viene convertito automaticamente in HTML dalla build, seguendo lo stile del sito. Usa ## per i titoli di sezione (l' h1 lo genera già il layout dal campo h1 del meta). Mantieni lo stesso registro delle altre pagine del sito: italiano tecnico, diretto, frasi brevi, niente marketing."
  },
  {
    "id": "blog/come-scrivere-un-post--pubblicare-il-post",
    "page": "Blog",
    "title": "Pubblicare il post",
    "url": "https://meshcore-ita.github.io/blog/come-scrivere-un-post/#pubblicare-il-post",
    "text": "Dopo aver scritto il file: node build.mjs # rigenera il sito, incluso /blog/ e il feed node build.mjs --check # deve uscire 0: è lo stesso gate della CI Committa sia il file sorgente in content/blog/ sia tutti i file generati che cambiano ( blog/ , feed.xml , search-index.json , index.html , worker/kb.generated.mjs e l'eventuale sitemap). La CI esegue node build.mjs --check su ogni pull request e la rifiuta se i file generati non corrispondono ai sorgenti. Se preferisci non usare la riga di comando, il link \"Modifica questa pagina su GitHub\" in fondo a ogni pagina apre comunque l'editor web e produce una pull request: in quel caso è chi revisiona la PR a rigenerare e verificare i file di…"
  }
];
