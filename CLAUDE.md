# percorsi-site · incubatore dei percorsi clinici (percorsi.ivanferrero.it)

> Regole tecniche del sito. Ultimo aggiornamento: 12/12/2026. Questo file è tracciato nel repo ed è escluso dalla build in `_config.yml`. Stato, date, strategia e divieti di progetto non stanno qui: vedi «Dove stanno le altre cose».

## Cosa è

Il terzo sito di Ivan: mette alla prova nicchie cliniche nuove a costo minimo, una cartella per percorso, prima di dare a ciascuna un sito proprio. `ivanferrero.it` qualifica e non converte, `equilibrio.ivanferrero.it` è il verticale che ha già vinto; questo sito sta in mezzo (decisione del 07/10/2026: un sito per nicchia sarebbe una cattedrale, tutto su ivanferrero.it porterebbe un genitore in ansia su un sito scuro di dashboard). Filo che lega i percorsi: si lavora con chi sta accanto al problema (genitore, partner, familiare), paziente a pieno titolo.

## Dove stanno le altre cose

Il retrobottega è `corpus/clinica/framework/percorsi_retrobottega/`.

| Che cosa | Dove |
|---|---|
| Stato di oggi, date, decisioni | `STATO.md` (unica fonte dello stato) |
| Azioni di Ivan senza data | `PERC-TASK.md` |
| Segmento, messaggio, parole fisse, scala di porte, calendario | `strategia/STRATEGIA-GENITORI.md` |
| Divieti di progetto (nomi dei metodi, costo della chiamata, figlio, email, misura) | `strategia/GUARDRAIL-PERCORSI.md` |
| Misura, annunci, primo contatto | `misura/`, `ads/`, `prenotazione/` |
| Metodo clinico, copione della chiamata, consenso | `corpus/clinica/framework/percorso_genitori/` |
| Voce e regole di scrittura | skill `copy-clinico`, ramo percorsi |

## Regole dell'incubatore

- **Formato e prezzo non cambiano fra una nicchia e l'altra**, cambia solo il contenuto: chiamata di conoscenza, incontro di valutazione, pacchetto a incontri contati, misure a metà e alla fine. Il listino sta solo in `_config.yml` (`prezzo_seduta`, `prezzo_valutazione`, `durata_seduta`, `nota_costi`) e si cambia lì. Motivo: con pochi contatti un esperimento si legge solo se varia una cosa alla volta.
- **Cancello**: 5 contatti clinici qualificati → la nicchia si guadagna sottodominio e repo propri; nessun contatto nel tempo fissato → la cartella passa in `_archivio/` (esclusa dalla build). Criterio, conteggio e date: strategia e `STATO.md`.
- **Si modifica il file originale, niente copie parallele.** Il repo si invia da solo ogni ora da Air e Mini (`corpus/_sistema/siti-sync.sh`): ogni modifica salvata va online entro un'ora.
- **Il testo visibile cambia solo per decisione di Ivan**: le regole di scrittura (parole fisse, costo della chiamata, nomi dei metodi, il figlio che non entra nel percorso) stanno in guardrail e in `copy-clinico`, non si ricopiano qui.

## Strumenti, consenso e privacy

- **Contatore delle aperture di Cloudflare** (Web Analytics, senza cookie e senza banner). Chiave `cf_beacon_token` in `_config.yml`; vuota = nessun contatore. Si accende solo su `/genitori/` e `/genitori/guida/` (l'elenco per indirizzo sta in `_layouts/default.html`), **mai su `/genitori/per-amore/`**, che promette che nessun dato lascia la pagina. I numeri si leggono nell'account Cloudflare di Ivan, sito `percorsi.ivanferrero.it`; come si leggono: `misura/piano-misura-genitori.md`.
- **Tag di conversione di Google Ads**, acceso dalle chiavi `ads_tag_id`, `ads_label_modulo`, `ads_label_whatsapp` in `_config.yml`. Vuote = niente tag, niente banner, footer e `/privacy/` tornano a «nessun cookie» da soli. Piene = banner di consenso (`_includes/consenso.html`), tag scaricato **solo dopo il sì** (Consent Mode di base, niente ping anonimi), niente remarketing, niente conversioni avanzate, cookie solo su questo sottodominio.
- **Conversioni**: «PERC Genitori · Modulo consegnato» parte in `contact-form.html`, dentro `consegnato()`, solo al `{"ok":true}` e solo per `source="Percorsi - Genitori"`; «Clic WhatsApp» (secondaria) da un ascoltatore in `head.html`, attivo solo sotto `/genitori/`. Passano entrambe da `window.percConv()`, che le scarta senza consenso. Una nicchia nuova con annunci propri ha azioni ed etichette proprie: non si riusano quelle dei genitori.
- **Vietato**: GA4 e ogni analytics che riconosca o segua le persone, font esterni, cookie senza consenso, pixel, remarketing.
- **Chi aggiunge o toglie un trattamento aggiorna `/privacy/` nello stesso push.**

## Modulo e provenienza

- `_includes/contact-form.html`: stesso Apps Script di Equilibrio. Parametri: `source` (nome della pagina) e `chips` (righe separate da `|` che diventano pulsanti facoltativi). Il successo si dichiara solo su `{"ok":true}` dal server.
- **Parametro `da`**: `?da=scheda-<slug>`, `?da=per-amore`, `?da=guida` (i tre valori ammessi) viene letto dal modulo in un campo nascosto e inviato come `da`. Lo script ha un ramo proprio per gli invii con `source` che comincia per «Percorsi»: oggetto `[Percorsi]` o `[Percorsi CCQ]` e riga `Da:`. Il valore arriva anche nella riga «Pagina:», insieme all'eventuale `gclid`.
- Il pulsante «Ha già rifiutato uno psicologo» ha un testo che lo script riconosce per segnare il contatto candidato: non si cambia senza aggiornare lo script.

## Struttura

| Percorso | Cosa è |
|---|---|
| `index.html` | Home dell'incubatore: elenco dei percorsi attivi, rimando a Equilibrio, modulo |
| `genitori/index.html` | Pagina del percorso per genitori di ragazzi di 6-17 anni che hanno detto no all'aiuto o alla scuola; modulo con `source="Percorsi - Genitori"` |
| `genitori/per-amore/index.html` e `assets/js/per-amore.js` | Questionario «Le cose che forse fate già per amore»: tutto nel browser, nessun dato inviato né salvato, nessun contatore; la lettura descrive i gesti del genitore e mai il figlio, senza punteggi; con una risposta di sicurezza l'unica porta è scrivere o i numeri d'urgenza |
| `genitori/guida/index.html` e `assets/guida-genitori.pdf` | Guida pubblica «Quando tuo figlio dice no all'aiuto», senza email. Il PDF si rigenera dalla pagina costruita (Chromium, A4) ogni volta che il testo cambia |
| `privacy/index.html` | Informativa; i paragrafi sugli annunci e sul contatore compaiono solo con le chiavi piene |
| `_layouts/default.html` | Struttura delle pagine; accende il banner (se `ads_tag_id`) e il contatore (solo sulle due pagine) |
| `_includes/head.html` | Meta, dati strutturati, tag Google Ads con consenso (`window.percConsenso`, chiave `perc_consenso_v1`, scade dopo 180 giorni), `window.percConv`, ascoltatore del clic WhatsApp |
| `_includes/consenso.html` | Banner: «Sì, va bene» e «No, grazie», identici; si riapre da «Preferenze sui cookie» nel footer |
| `_includes/contact-form.html` | Modulo di contatto (vedi sopra) |
| `_includes/nav.html`, `footer.html` | Menu («Chi sono» porta a `/genitori/#chi-sono`) e piè di pagina (domicilio, Albo, Codice, urgenze) |
| `_config.yml` | Dati di Ivan, listino, endpoint del modulo, chiavi di Cloudflare e Google Ads |
| `assets/css/main.css` | Foglio unico, palette crema e teal, font di sistema; in fondo gli stili di guida e questionario |
| `googled29362825b2f1d97.html` | Verifica di Search Console: non si cancella né si sposta |
| `CNAME`, `robots.txt` | Dominio e indicizzazione |

## Come si aggiunge un percorso

1. Copia `genitori/index.html` in `<nicchia>/index.html` e riscrivi i contenuti seguendo la sequenza di oggi: prima schermata con titolo, riga di presentazione e bottone → scene in cui riconoscersi → elenco dei gesti «per amore» → perché si comincia da chi sta accanto → che cosa dicono gli studi e fin dove arrivano (con fonti) → il primo passo raccontato → come si lavora incontro per incontro → quanto costa (prezzi da `_config.yml`) → chi vede che cosa → dirlo alla persona interessata, senza segreti → e se aspetto → quando non è la strada → domande → chi sono → modulo con `source="Percorsi - <Nicchia>"` e chips proprie. Il bottone si ripete lungo la pagina.
2. Aggiungi la card in `index.html`.
3. Prima di scrivere leggi `strategia/GUARDRAIL-PERCORSI.md` e la skill `leggi-comunicazione`; per i testi, `copy-clinico`.
4. Build e controllo a 1280 e 400 px prima di consegnare.

## Stato (12/12/2026)

- Sito online dal 07/10/2026; un solo percorso attivo, `/genitori/`, con le due porte basse `/genitori/per-amore/` e `/genitori/guida/` (pagina, questionario e guida rifatti e online il 12/12/2026).
- Nessun annuncio acceso: accensione lunedì 11/01/2027, cancello lunedì 08/03/2027. Dall'accensione al cancello il sito, il modulo e gli annunci restano fermi (guardrail 3).
- Contatore di Cloudflare e tag di conversione di Google Ads (dopo il sì al banner) sono in `_config.yml` e attivi come descritto sopra.
- Altre nicchie (familiari di chi gioca d'azzardo, altre): non costruite.
- Date, decisioni e azioni di Ivan: solo in `percorsi_retrobottega/STATO.md` e `PERC-TASK.md`, mai qui.

## Connessioni

- `corpus/clinica/framework/dipendenze-sessuali_framework/equilibrio_retrobottega/de_cartella_lavoro/sito/equilibrio-contatti.gs`: lo script che riceve il modulo, condiviso con Equilibrio; il campo `source` distingue le pagine.
- `corpus/clinica/framework/percorso_genitori/`: il metodo clinico; `corpus/clinica/framework/framework-schermi/`: il framework sistemico che questo sito volutamente non usa (qui il paziente è l'adulto).
- `corpus/divulgazione/schede_genitori/`: materiale per i genitori riutilizzabile.
