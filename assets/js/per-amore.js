/* «Le cose che forse fate già per amore» (/genitori/per-amore/).
   Tutto gira qui, nel browser: nessuna richiesta di rete, niente localStorage,
   niente cookie, niente risposte nell'indirizzo. Ricaricando la pagina sparisce tutto.
   Regole della lettura (decisioni del 12/12/2026): descrive solo i gesti del
   genitore e mai il figlio; nessuna rassicurazione; nessun punteggio e nessuna
   soglia; le porte in fondo sono sempre le stesse (la guida, scrivere due righe,
   o niente), tranne quando una risposta di sicurezza o di umore è «sì» o «non so»
   (o «preferisco non rispondere» sulla sicurezza in casa): allora in testa c'è il
   riquadro «Prima di tutto» e la sola porta è scrivere, con i numeri d'urgenza. */
(function () {
  'use strict';

  var LAVORO = 'È una cosa su cui si può lavorare, senza toglierla di colpo e senza farlo da soli.';

  var VOCI = [
    { id: 'v1', nome: 'Rispondere al posto suo',
      perche: 'Di solito un genitore lo fa per risparmiare al figlio un momento di imbarazzo o di paura, e a sé l\'attesa di vederlo in difficoltà.',
      effetto: 'Quando diventa un\'abitudine, in generale le occasioni in cui a parlare è il figlio si fanno più rare, e le risposte passano sempre più spesso dal genitore.' },
    { id: 'v2', nome: 'Rispondere più volte alla stessa domanda per tranquillizzarlo',
      perche: 'Di solito lo si fa per calmare un\'agitazione che si vede, e perché una risposta sembra il modo più rapido di riportare la pace.',
      effetto: 'In generale la rassicurazione calma per un po\', poi la domanda torna, e in molte case le domande finiscono per aumentare invece di diminuire, insieme al tempo che ci si passa.' },
    { id: 'v3', nome: 'Restare con lui o accompagnarlo dove potrebbe andare da solo',
      perche: 'Di solito lo si fa perché quei momenti, senza un adulto accanto, sembrano troppo difficili, e restare è il modo più diretto di proteggere.',
      effetto: 'Con il tempo la presenza del genitore tende a diventare la condizione per affrontare quella situazione, e le giornate del genitore si organizzano intorno a questa presenza.' },
    { id: 'v4', nome: 'Tenerlo a casa da scuola, o giustificarlo, quando non se la sente',
      perche: 'Di solito lo si fa per evitare una mattina di pianti o di scontri, e perché in quel momento sembra la scelta più umana.',
      effetto: 'In generale ogni mattina evitata dà sollievo a tutti e rende un po\' più difficile la mattina dopo, e la decisione finisce per prendersi ogni giorno sulla porta di casa.' },
    { id: 'v5', nome: 'Rinunciare a ospiti, uscite, viaggi o feste',
      perche: 'Di solito lo si fa per non metterlo in difficoltà e per non rovinare la giornata a nessuno.',
      effetto: 'A poco a poco la vita di tutti, compresa la tua e quella di eventuali fratelli o sorelle, tende a stringersi dentro confini che nessuno ha deciso.' },
    { id: 'v6', nome: 'Portargli da mangiare in camera, o adattare pasti e orari ai suoi',
      perche: 'Di solito lo si fa per evitare tensioni a tavola e per essere sicuri che mangi.',
      effetto: 'Sono gesti piccoli, che con il tempo tendono a tenere la giornata del figlio separata da quella della famiglia.',
      extra: 'Se a preoccuparti è il suo modo di mangiare, o il peso, i pasti non si toccano: prima si parla con il medico o con il pediatra.' },
    { id: 'v7', nome: 'Evitare certi argomenti',
      perche: 'Di solito lo si fa perché parlarne finisce in angoscia o in uno scontro, e il silenzio sembra il prezzo della pace.',
      effetto: 'Con il tempo gli argomenti che non si toccano tendono ad aumentare, e certe decisioni restano sospese.' },
    { id: 'v8', nome: 'Fare al posto suo cose che potrebbe fare lui',
      perche: 'Di solito lo si fa perché è il modo più rapido di far andare avanti le giornate.',
      effetto: 'In generale ogni cosa fatta dal genitore è un\'occasione in meno, per il figlio, di provarci da sé, e intanto il carico del genitore cresce.' },
    { id: 'v9', nome: 'Ritirare un no dopo le urla, le porte sbattute o le minacce',
      perche: 'Di solito succede perché, dopo una serata di urla o di porte sbattute, chiunque cerca la pace, e cedere la riporta subito.',
      effetto: 'Quando succede spesso, in generale i no tendono a reggere sempre meno, e le discussioni a diventare più dure prima di finire.',
      lavoro: 'È una cosa su cui si può lavorare, ma non da soli e non di colpo: un no che regge si prepara prima, con qualcuno accanto, perché la prima reazione può essere più forte.' },
    { id: 'v10', nome: 'Non chiedergli più alcune cose',
      perche: 'Di solito succede perché il prezzo di chiederle, in discussioni e tensione, è diventato troppo alto.',
      effetto: 'Con il tempo lo spazio delle regole di casa tende a restringersi, e con lui quello che ci si aspetta l\'uno dall\'altro.' }
  ];

  var MOTIVO = {
    A: 'Hai scritto che lo fai soprattutto per risparmiargli di stare peggio. È un motivo che nasce dall\'affetto, e per questo, quando ci si lavora, la protezione non si toglie, si trasforma in un sostegno diverso.',
    B: 'Hai scritto che lo fai soprattutto perché altrimenti si arrabbia, alza la voce o minaccia. Quando un gesto nasce per evitare uno scontro, cambiarlo da soli o di colpo può far salire la tensione, ed è una delle ragioni per cui queste cose si preparano prima, con qualcuno accanto. Se in casa ci sono state spinte, colpi o minacce, prima di cambiare qualunque cosa è meglio parlarne con qualcuno.',
    AB: 'Hai scritto che dipende dai giorni: a volte per proteggerlo, a volte per evitare lo scontro. Le due ragioni si mescolano spesso, e per tutte e due vale la stessa cosa, cioè che i cambiamenti non si fanno da soli né di colpo.',
    NS: 'Hai scritto che non sai dire perché lo fai, ed è una risposta onesta. Nei prossimi giorni puoi provare a notare che cosa senti un attimo prima di farlo, se è pena e voglia di proteggerlo, o stanchezza e timore della scenata; nessuna delle due risposte è sbagliata.'
  };

  var SPAZIO = 'Hai scritto che queste cose prendono {X} spazio nelle tue giornate e in quelle della famiglia. Anche tu fai parte della casa che si è ristretta, e un genitore stanco ha meno da dare proprio quando servirebbe di più: occuparti di questo peso non viene dopo, è parte del lavoro.';

  var NON_DICE = 'Questa lettura descrive i gesti che hai indicato e che cosa tendono a fare, in generale, nella vita di una casa. Non dice niente su tuo figlio, su che cosa ha o su come sta: non è una diagnosi e non è un test validato, perché le domande le ho scritte io. Non dice se e quando le cose cambieranno. E non ti chiede di cambiare niente domani: togliere di colpo un aiuto a cui un figlio si appoggia, senza averglielo detto prima e senza un piano, può scatenare reazioni forti, e per questo si prepara.';

  var URGENZA_S1 = 'Se tuo figlio dice, anche una volta sola e anche in tono leggero, che vorrebbe farsi del male o non esserci più, non aspettare e non cercare di capirlo da solo. Chiediglielo direttamente: nominare la cosa non la provoca, la rende dicibile. Poi cerca aiuto oggi stesso, non la settimana prossima: parlane con il tuo medico o con il pediatra; Telefono Azzurro, al 19696 o in chat, risponde a ogni ora anche agli adulti che chiamano per un bambino o un ragazzo; e se ti sembra che la situazione sia immediata, chiama il 112. Nel frattempo restagli vicino e non lasciarlo solo.';

  var SICUREZZA = {
    s1si: '<strong>Hai indicato che ha parlato di farsi del male o di non esserci più.</strong> ' + URGENZA_S1,
    s1ns: '<strong>Hai risposto che non sai se abbia mai parlato di farsi del male.</strong> È una domanda che si può fare: chiederglielo direttamente, in un momento tranquillo, non gli mette in testa idee e rende la cosa dicibile. Se la risposta è sì, o se qualcosa ti fa temere, cerca aiuto oggi stesso: il tuo medico o il pediatra, Telefono Azzurro al 19696 a ogni ora, il 112 se la situazione ti sembra immediata.',
    s2figlio: '<strong>Hai indicato che in casa qualcuno è stato spinto o colpito, o ha avuto paura, per un comportamento di tuo figlio o tua figlia.</strong> Se qualcuno rischia di farsi male adesso, chiama il 112. Per il resto, prima di cambiare qualunque cosa in casa, compreso il modo di parlargli, è meglio parlarne con qualcuno: scrivimi due righe, o parlane con il tuo medico, perché in una casa così un cambiamento fatto da soli o di colpo può far salire la tensione.',
    s2adulto: '<strong>Hai indicato che in casa un adulto ha usato la forza o ha fatto paura.</strong> Prima di tutto viene la sicurezza tua e dei figli: se c\'è un pericolo adesso, chiama il 112. Il 1522, il numero nazionale contro la violenza sulle donne e lo stalking, risponde a ogni ora, anche in chat; se a subire sono i figli, anche Telefono Azzurro, al 19696, ascolta gli adulti. In questa situazione il lavoro sulle abitudini di casa non è il primo passo. Questa pagina non salva le tue risposte, ma il suo indirizzo resta nella cronologia del browser.',
    s2nr: '<strong>Hai preferito non rispondere alla domanda sulla sicurezza in casa</strong>, ed è un tuo diritto. Vale comunque una cosa: se c\'è un pericolo adesso, il 112; se la paura viene da un adulto di casa, il 1522 risponde a ogni ora, anche in chat. Questa pagina non salva le tue risposte, ma il suo indirizzo resta nella cronologia del browser.',
    s3si: '<strong>Hai indicato che da almeno due settimane le cose che gli piacevano non gli interessano quasi più.</strong> Prima di cambiare qualunque abitudine di casa conviene capire che cosa sta succedendo, con il medico o con il pediatra, perché togliere i piccoli aiuti di ogni giorno a un ragazzo in quello stato rischia di isolarlo invece di aiutarlo.',
    s3ns: '<strong>Hai risposto che non sai se le cose che gli piacevano gli interessino ancora.</strong> Da fuori non è facile accorgersene, e proprio per questo conviene parlarne prima di cambiare qualunque abitudine di casa: con il medico o con il pediatra, oppure scrivendomi.',
    s4si: '<strong>Hai indicato che temi che usi alcol o sostanze.</strong> Il primo passo è il medico, per capire che cosa sta succedendo, prima di cambiare qualunque cosa in casa; in un pericolo, il 112.',
    s4ns: '<strong>Hai risposto che non sai se usi alcol o sostanze.</strong> Se il dubbio c\'è, il primo passo è parlarne con il medico, prima di cambiare qualunque cosa in casa.'
  };

  var OBBLIGATORIE = VOCI.map(function (v) { return v.id; }).concat(['s1', 's2', 's3', 's4']);

  function val(nome) {
    var x = document.querySelector('input[name="' + nome + '"]:checked');
    return x ? x.value : '';
  }
  function p(t, cls) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</p>'; }

  /* Esposta per le prove: riceve le risposte e restituisce l'HTML della lettura. */
  function leggi(a) {
    var frequenti = VOCI.filter(function (v) { return +a[v.id] >= 2; });
    var aVolte = VOCI.filter(function (v) { return a[v.id] === '1'; });

    var avvisi = [];
    if (a.s1 === 'si') avvisi.push(SICUREZZA.s1si);
    if (a.s1 === 'ns') avvisi.push(SICUREZZA.s1ns);
    if (a.s2 === 'adulto') avvisi.push(SICUREZZA.s2adulto);
    if (a.s2 === 'figlio') avvisi.push(SICUREZZA.s2figlio);
    if (a.s2 === 'nr') avvisi.push(SICUREZZA.s2nr);
    if (a.s3 === 'si') avvisi.push(SICUREZZA.s3si);
    if (a.s3 === 'ns') avvisi.push(SICUREZZA.s3ns);
    if (a.s4 === 'si') avvisi.push(SICUREZZA.s4si);
    if (a.s4 === 'ns') avvisi.push(SICUREZZA.s4ns);
    var sicurezza = avvisi.length > 0;

    var out = '<h2 id="esitoTitolo" tabindex="-1">Che cosa hai indicato</h2>';

    if (sicurezza) {
      out += '<div class="riquadro-prima" role="note"><h3>Prima di tutto</h3>'
        + avvisi.map(function (t) { return p(t); }).join('')
        + p('Quello che trovi più sotto resta una descrizione dei gesti che hai indicato, ma viene dopo.')
        + '</div>';
    }

    if (frequenti.length) {
      out += p('Qui sotto ci sono le voci che hai indicato come frequenti, cioè «spesso» o «quasi ogni giorno». Per ciascuna trovi il gesto, il motivo per cui di solito un genitore lo fa, l\'effetto che tende ad avere nel tempo sulla vita di una casa, detto in generale e non su di voi, e che cosa se ne può fare.');
      out += '<ul class="esito-voci">' + frequenti.map(function (v) {
        return '<li><h3>' + v.nome + '</h3>'
          + p(v.perche) + p(v.effetto) + (v.extra ? p(v.extra) : '')
          + p(v.lavoro || LAVORO, 'esito-lavoro') + '</li>';
      }).join('') + '</ul>';
    } else {
      out += p('Fra le voci proposte non ne hai indicata nessuna come frequente, cioè «spesso» o «quasi ogni giorno». L\'elenco è per forza generico, e le cose che si fanno in casa per un figlio in difficoltà possono essere altre, che qui non ci sono; questa lettura, comunque, non dice niente su come sta lui.');
    }
    if (aVolte.length) {
      out += p('Hai indicato come «qualche volta»: ' + aVolte.map(function (v) { return v.nome.charAt(0).toLowerCase() + v.nome.slice(1); }).join('; ') + '.', 'quiet');
    }

    if (frequenti.length && MOTIVO[a.perche]) out += p(MOTIVO[a.perche]);
    if (a.spazio === 'abbastanza' || a.spazio === 'molto') out += p(SPAZIO.replace('{X}', a.spazio));

    out += '<h3>Che cosa questa lettura non dice</h3>' + p(NON_DICE);

    out += '<h3>Da qui, se vuoi</h3>';
    if (sicurezza) {
      out += '<ul class="porte">'
        + '<li><strong>Se c\'è un pericolo adesso</strong>, non aspettare: chiama il 112. Telefono Azzurro risponde a ogni ora al 19696, anche agli adulti.</li>'
        + '<li><a href="/genitori/?da=per-amore#contatto">Scrivimi due righe</a>: ti rispondo io, entro 24 ore lavorative, e ti dico che cosa viene prima per la vostra situazione. Se è urgente, non aspettare la mia risposta: il tuo medico o il pediatra, il 19696, il 112.</li>'
        + '</ul>';
    } else {
      out += '<ul class="porte">'
        + '<li><a href="/genitori/guida/">Leggi la guida «Quando tuo figlio dice no all\'aiuto»</a>: si legge in una mezz\'ora, senza lasciare l\'email, e finisce con un passo di dieci minuti per stasera.</li>'
        + '<li><a href="/genitori/?da=per-amore#contatto">Scrivimi due righe</a>, anche solo «ho fatto le domande e mi riconosco in alcune voci»: ti rispondo io, entro 24 ore lavorative.</li>'
        + '<li>O niente, per ora: anche chiudere la pagina e pensarci è una scelta. Quando la chiudi, le risposte spariscono.</li>'
        + '</ul>';
    }
    return { html: out, sicurezza: sicurezza, frequenti: frequenti.map(function (v) { return v.id; }) };
  }
  window.perAmoreLeggi = leggi;

  var form = document.getElementById('qForm');
  if (!form) return;
  var bottone = document.getElementById('qInvia');
  var nota = document.getElementById('qNota');
  var errore = document.getElementById('qErr');
  var esito = document.getElementById('esito');
  bottone.hidden = false;
  nota.hidden = false;

  function pulisci(fs) {
    fs.classList.remove('q-manca');
    fs.removeAttribute('aria-invalid');
    var m = fs.querySelector('.q-manca-msg');
    if (m) m.parentNode.removeChild(m);
  }

  form.addEventListener('change', function (e) {
    var fs = e.target.closest ? e.target.closest('fieldset') : null;
    if (fs) pulisci(fs);
    if (!form.querySelector('.q-manca')) errore.textContent = '';
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = { perche: val('perche'), spazio: val('spazio') };
    OBBLIGATORIE.forEach(function (n) { a[n] = val(n); });
    var mancano = OBBLIGATORIE.filter(function (n) { return !a[n]; });

    form.querySelectorAll('fieldset.q').forEach(pulisci);
    if (mancano.length) {
      mancano.forEach(function (n) {
        var fs = document.getElementById('f-' + n);
        fs.classList.add('q-manca');
        fs.setAttribute('aria-invalid', 'true');
        var m = document.createElement('p');
        m.className = 'q-manca-msg';
        m.textContent = 'Manca la risposta a questa domanda.';
        fs.querySelector('legend').insertAdjacentElement('afterend', m);
      });
      errore.textContent = (mancano.length === 1 ? 'Manca una risposta' : 'Mancano ' + mancano.length + ' risposte')
        + ': per una lettura che abbia senso servono tutte, tranne le due facoltative. Le domande senza risposta sono segnate.';
      var primo = document.querySelector('#f-' + mancano[0] + ' input');
      if (primo) primo.focus();
      return;
    }
    errore.textContent = '';
    var r = leggi(a);
    esito.innerHTML = r.html;
    esito.hidden = false;
    var titolo = document.getElementById('esitoTitolo');
    if (titolo) { titolo.focus(); titolo.scrollIntoView({ block: 'start' }); }
  });
})();
