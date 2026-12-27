// Pages d'information en italien (/it/…).
const M = "contact@princessecosy.com";

export const PAGES_IT: Record<string, { title: string; subtitle?: string; html: string }> = {
  livraison: {
    title: "Spedizione",
    subtitle: "Le tue serate al caldo sono in arrivo.",
    html: `<h2>Dove spediamo?</h2><p>Spediamo in tutto il mondo.</p>
<h2>Costi di spedizione</h2><p><strong>Spedizione gratuita</strong> su tutti gli ordini, qualunque sia il paese.</p>
<h2>Tempi</h2><p>I nostri accappatoi sono prodotti a lotti, perché la richiesta è alta.</p><ul><li><strong>Preparazione:</strong> il tuo accappatoio viene completato, controllato e spedito entro 2 settimane dall'ordine.</li><li><strong>Trasporto:</strong> la consegna richiede poi 6-9 giorni lavorativi. Questo tempo può variare a seconda del paese di destinazione.</li></ul><p>Questi tempi sono indicati prima dell'ordine. In caso di ritardo, puoi chiederci la consegna entro un termine supplementare ragionevole e, in mancanza, annullare l'ordine ed essere rimborsato integralmente entro 14 giorni.</p>
<h2>Dogana e tasse</h2><p>Per una consegna fuori dall'Unione europea, dazi doganali o tasse locali possono essere richiesti alla ricezione. Sono a carico del destinatario.</p>
<h2>Tracciamento</h2><p>Appena il tuo accappatoio viene consegnato al corriere, ricevi un'e-mail con il numero di tracciamento. Puoi anche ritrovarlo in qualsiasi momento nella pagina <a href="/it/suivi">Traccia il mio ordine</a>.</p>
<h2>Indirizzo di consegna</h2><p>Controlla bene il tuo indirizzo prima di confermare. Per correggerlo, scrivici al più presto a ${M}: possiamo modificarlo finché il pacco non è spedito.</p>
<h2>Pacco danneggiato o incompleto</h2><p>Scrivici a ${M} con una foto del pacco e del prodotto. Troviamo rapidamente una soluzione.</p><p>Per i resi, consulta la nostra pagina <a href="/it/retours">Resi e rimborsi</a>.</p>`,
  },
  retours: {
    title: "Resi e rimborsi",
    subtitle: "14 giorni per cambiare idea, 30 con la Garanzia 30 giorni.",
    html: `<h2>14 giorni per cambiare idea</h2><p>Hai 14 giorni dalla ricezione dell'ordine per restituircelo, senza dover dare una motivazione (diritto legale di recesso).</p><p>Se hai aggiunto l'opzione <strong>Garanzia 30 giorni</strong> al tuo ordine, questo termine è esteso a 30 giorni: cambio o rimborso senza giustificazione per 30 giorni dalla ricezione.</p>
<h2>Come effettuare un reso</h2><ol><li>Scrivici dalla <a href="/it/contact">pagina Contatti</a>, con il tuo numero d'ordine. Puoi anche usare il modulo di recesso presente nelle nostre <a href="/it/cgv">Condizioni generali di vendita</a>.</li><li>Ti indichiamo l'indirizzo di reso.</li><li>Rispedisci il prodotto completo (accappatoio, telecomando, cavo, alimentatore e, se presenti, power bank e regali ricevuti) entro 14 giorni dalla tua richiesta.</li></ol>
<h2>Stato del prodotto</h2><p>Puoi provare l'accappatoio come in negozio. Il prodotto deve essere restituito pulito e completo. Un uso che vada oltre una semplice prova può comportare una riduzione del rimborso.</p>
<h2>Costi di reso</h2><p>I costi di reso sono a tuo carico, salvo se il prodotto è difettoso o non conforme. Ti consigliamo una spedizione tracciata.</p>
<h2>Rimborso</h2><p>Ti rimborsiamo il prezzo pagato entro 14 giorni dalla tua richiesta di reso. Possiamo attendere di aver ricevuto il prodotto o una prova di spedizione. Il rimborso avviene sul mezzo di pagamento usato per l'ordine.</p>
<h2>Prodotto difettoso o non conforme</h2><p>Tutti i nostri prodotti sono coperti dalla garanzia legale di conformità di 2 anni e dalla garanzia per vizi occulti. Contattaci con una foto o un video: ripariamo, sostituiamo o rimborsiamo il prodotto, senza costi per te.</p>
<h2>Annullare o modificare un ordine</h2><p>Scrivici il prima possibile. Finché l'ordine non è spedito, possiamo modificarlo o annullarlo e rimborsarti integralmente.</p>`,
  },
  tailles: {
    title: "Vestibilità e taglie",
    subtitle: "Un taglio ampio, pensato per il comfort.",
    html: `<p>I nostri accappatoi riscaldati sono pensati per adulti, con un taglio ampio e oversize e una cintura regolabile da annodare.</p>
<h2>Come veste</h2><p>Taglia unica e ampia, adatta alla maggior parte degli adulti, con tutto lo spazio per indossarlo sopra il pigiama.</p><p>Hai bisogno di aiuto per scegliere? Scrivici a <a href="mailto:${M}">${M}</a> prima di ordinare.</p><p>Resi e cambi di articoli non indossati accettati entro 14 giorni dalla consegna (30 giorni con l'opzione Garanzia 30 giorni). I costi di reso sono a tuo carico: vedi <a href="/it/retours">Resi e cambi</a>.</p>`,
  },
  confidentialite: {
    title: "Informativa sulla privacy",
    html: `<h2>Titolare del trattamento</h2><p>Il titolare del trattamento dei tuoi dati è l'editore del sito Princesse Cosy, identificato nelle <a href="/it/mentions-legales">Note legali</a>. Contatto: ${M}.</p>
<h2>Dati raccolti</h2><ul><li>Dati dell'ordine: nome, indirizzo, e-mail, telefono, prodotti ordinati.</li><li>Dati di navigazione: indirizzo IP, tipo di browser, pagine visitate.</li><li>Messaggi che ci invii.</li></ul><p>Non abbiamo accesso ai tuoi dati bancari: il pagamento è gestito da Stripe, fornitore di pagamento sicuro certificato PCI-DSS.</p>
<h2>Perché li usiamo</h2><ul><li>Gestire e consegnare i tuoi ordini, gestire il servizio clienti (esecuzione del contratto).</li><li>Rispettare i nostri obblighi contabili e legali (obbligo legale).</li><li>Prevenire le frodi e migliorare il sito (legittimo interesse).</li><li>Inviarti offerte via e-mail, solo con il tuo consenso. Puoi disiscriverti in qualsiasi momento.</li></ul>
<h2>Destinatari</h2><p>I tuoi dati sono trasmessi solo ai fornitori necessari: Vercel (hosting del sito), Neon (database), Stripe (pagamento), Resend (invio e-mail), corrieri e partner logistici. Alcuni possono trovarsi fuori dall'Unione europea; in tal caso, il trasferimento è regolato dalle garanzie previste dal GDPR.</p>
<h2>Durata di conservazione</h2><ul><li>Dati clienti: per la durata del rapporto commerciale e per 3 anni dopo l'ultimo contatto.</li><li>Fatture e documenti contabili: 10 anni.</li></ul>
<h2>I tuoi diritti</h2><p>Hai diritto di accesso, rettifica, cancellazione, limitazione, opposizione e portabilità. Per esercitarli, scrivi a ${M}. Puoi anche presentare un reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it) o alla CNIL francese (www.cnil.fr).</p>
<h2>Cookie</h2><p>Il sito usa solo la memorizzazione strettamente necessaria al suo funzionamento (contenuto del carrello nel tuo browser, lingua scelta, sessione di pagamento Stripe). Nessun cookie pubblicitario viene installato senza il tuo consenso.</p>
<h2>Aggiornamento</h2><p>Questa informativa può essere modificata. La versione in vigore è quella pubblicata in questa pagina.</p>`,
  },
  cgv: {
    title: "Condizioni generali di vendita",
    html: `<h2>Articolo 1 – Venditore</h2><p>Le presenti condizioni generali di vendita (CGV) si applicano alle vendite concluse sul sito Princesse Cosy, gestito dal venditore identificato nelle <a href="/it/mentions-legales">Note legali</a>. Contatto: ${M}.</p>
<h2>Articolo 2 – Ambito di applicazione</h2><p>Le CGV si applicano a ogni ordine effettuato sul sito da un cliente consumatore. Le CGV applicabili sono quelle in vigore il giorno dell'ordine. Effettuare un ordine comporta l'accettazione delle CGV.</p>
<h2>Articolo 3 – Prodotti</h2><p>Il sito vende accappatoi riscaldati e accessori. Le caratteristiche essenziali figurano nella scheda di ogni prodotto. Le foto sono il più fedeli possibile, ma lievi differenze di colore possono esistere a seconda degli schermi.</p>
<h2>Articolo 4 – Prezzi</h2><p>I prezzi sono indicati in euro, tasse incluse. La spedizione è gratuita. Il prezzo applicabile è quello visualizzato al momento dell'ordine. Le offerte promozionali sono valide per la durata indicata sul sito.</p>
<h2>Articolo 5 – Ordine</h2><p>Il cliente sceglie i prodotti, verifica il carrello, inserisce i propri dati, sceglie il metodo di pagamento e conferma. La vendita è conclusa alla conferma del pagamento. Un'e-mail di conferma viene inviata al cliente.</p>
<h2>Articolo 6 – Pagamento</h2><p>Il pagamento avviene online con i mezzi proposti al momento dell'ordine (carta di credito, Apple Pay, Google Pay, ecc.). I pagamenti sono gestiti da Stripe, fornitore sicuro. Il venditore non ha accesso ai dati bancari del cliente.</p>
<h2>Articolo 7 – Consegna</h2><p>Il venditore consegna in tutto il mondo, all'indirizzo indicato dal cliente. La spedizione è gratuita: poiché i prodotti sono fabbricati a lotti, vengono spediti entro 2 settimane dall'ordine e consegnati entro 6-9 giorni lavorativi, termine che può variare a seconda del paese di destinazione. Questi tempi sono dettagliati nella pagina <a href="/it/livraison">Spedizione</a>. Per una consegna fuori dall'Unione europea, eventuali dazi doganali e tasse locali sono a carico del cliente. In caso di ritardo, il cliente può richiedere la consegna entro un termine supplementare ragionevole e, in mancanza, risolvere il contratto; viene allora rimborsato della totalità delle somme versate entro 14 giorni. Il rischio di perdita o danneggiamento passa al cliente alla ricezione del pacco.</p>
<h2>Articolo 8 – Diritto di recesso</h2><p>Il cliente consumatore dispone di 14 giorni dalla ricezione per recedere, senza motivazione. Il cliente che ha sottoscritto l'opzione a pagamento « Garanzia 30 giorni » al momento dell'ordine beneficia di un termine di reso esteso a 30 giorni, alle stesse condizioni. Il cliente informa il venditore della sua decisione con una dichiarazione chiara (e-mail o modulo sottostante), poi rispedisce il prodotto entro i 14 giorni successivi. I costi di reso sono a carico del cliente. Il venditore rimborsa tutte le somme versate entro 14 giorni dall'informazione del recesso; può differire il rimborso fino alla ricezione del prodotto o di una prova di spedizione. Il cliente può essere responsabile della diminuzione di valore del prodotto dovuta a manipolazioni diverse da quelle necessarie per verificarne natura e funzionamento.</p><h3>Modulo di recesso</h3><p>All'attenzione di Princesse Cosy, ${M}:</p><p>Con la presente notifico il recesso dal contratto di vendita del bene seguente:</p><p>Ordinato il / ricevuto il:<br>Numero d'ordine:<br>Nome del cliente:<br>Indirizzo del cliente:<br>Data:<br>Firma (solo in caso di modulo cartaceo):</p>
<h2>Articolo 9 – Garanzie legali</h2><p>Il cliente beneficia della garanzia legale di conformità per 2 anni dalla consegna del bene (Codice del consumo, d.lgs. 206/2005) e della garanzia per vizi occulti. In caso di difetto di conformità, il cliente può chiedere la riparazione o la sostituzione del bene o, in mancanza, una riduzione del prezzo o la risoluzione del contratto, senza spese. Per far valere queste garanzie, scrivi a ${M}.</p>
<h2>Articolo 10 – Uso e sicurezza</h2><p>Il cliente usa il prodotto conformemente alle istruzioni fornite. Telecomando, cavo e power bank devono essere rimossi prima di ogni lavaggio.</p>
<h2>Articolo 11 – Responsabilità</h2><p>Il venditore non è responsabile in caso di inadempimento dovuto a forza maggiore o a un uso del prodotto non conforme alle istruzioni. Nulla nelle presenti CGV limita i diritti che la legge riconosce al consumatore.</p>
<h2>Articolo 12 – Dati personali</h2><p>I dati del cliente sono trattati conformemente alla nostra <a href="/it/confidentialite">Informativa sulla privacy</a>.</p>
<h2>Articolo 13 – Servizio clienti e mediazione</h2><p>Per qualsiasi reclamo, contatta prima il nostro servizio clienti a ${M}. Se non si trova una soluzione, il cliente consumatore può ricorrere alla piattaforma europea di risoluzione delle controversie online (ec.europa.eu/consumers/odr) o a un mediatore dei consumatori: <strong>[DA COMPLETARE: nome, indirizzo e sito web del mediatore a cui il venditore ha aderito]</strong>.</p>
<h2>Articolo 14 – Legge applicabile</h2><p>Le presenti CGV sono regolate dal diritto francese, fatte salve le disposizioni imperative di tutela del consumatore del paese di residenza del cliente. In caso di controversia, il cliente può rivolgersi ai tribunali del proprio domicilio.</p>`,
  },
  cgu: {
    title: "Condizioni d'uso",
    html: `<h2>Oggetto</h2><p>Le presenti condizioni generali d'uso (CGU) regolano l'accesso al sito Princesse Cosy e il suo utilizzo. Navigando sul sito, le accetti.</p>
<h2>Accesso al sito</h2><p>Il sito è accessibile gratuitamente, 24 ore su 24 e 7 giorni su 7, salvo interruzioni per manutenzione o forza maggiore. Facciamo il possibile per mantenerlo disponibile, senza poterlo garantire.</p>
<h2>Utilizzo</h2><p>Ti impegni a usare il sito in buona fede, a fornire informazioni esatte nei tuoi ordini e a non disturbarne il funzionamento.</p>
<h2>Recensioni dei clienti</h2><p>Le recensioni pubblicate sul sito provengono da clienti che hanno acquistato i nostri prodotti. Inviandoci una recensione o una foto, ci autorizzi a pubblicarle sul sito. Puoi chiederne la rimozione in qualsiasi momento.</p>
<h2>Proprietà intellettuale</h2><p>I contenuti del sito sono protetti. Ogni riproduzione senza autorizzazione scritta è vietata.</p>
<h2>Link esterni</h2><p>Il sito può contenere link verso altri siti. Non siamo responsabili del loro contenuto.</p>
<h2>Acquisti</h2><p>Gli acquisti sono regolati dalle nostre <a href="/it/cgv">Condizioni generali di vendita</a>.</p>
<h2>Dati personali</h2><p>Consulta la nostra <a href="/it/confidentialite">Informativa sulla privacy</a>.</p>
<h2>Legge applicabile</h2><p>Le presenti CGU sono regolate dal diritto francese.</p>`,
  },
  "mentions-legales": {
    title: "Note legali",
    html: `<h2>Editore del sito</h2><p>Il sito Princesse Cosy è gestito da: <strong>Timse</strong></p><p>Indirizzo: 47 rue Vivienne 75002 Parigi, Francia</p><p>E-mail: ${M}</p>
<h2>Hosting</h2><p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, Stati Uniti. Sito: vercel.com</p>
<h2>Proprietà intellettuale</h2><p>L'insieme degli elementi del sito (testi, immagini, loghi, impaginazione) è protetto dal diritto della proprietà intellettuale. Ogni riproduzione, totale o parziale, senza previa autorizzazione scritta è vietata.</p>
<h2>Dati personali</h2><p>Il trattamento dei tuoi dati è descritto nella nostra <a href="/it/confidentialite">Informativa sulla privacy</a>.</p>
<h2>Contatti</h2><p>Per qualsiasi domanda, scrivici a ${M} o dalla <a href="/it/contact">pagina Contatti</a>.</p>`,
  },
};
