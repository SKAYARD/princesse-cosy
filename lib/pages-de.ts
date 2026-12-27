// Pages d'information en allemand (/de/…).
const M = "contact@princessecosy.com";

export const PAGES_DE: Record<string, { title: string; subtitle?: string; html: string }> = {
  livraison: {
    title: "Versand",
    subtitle: "Deine kuscheligen Abende sind unterwegs.",
    html: `<h2>Wohin liefern wir?</h2><p>Wir liefern weltweit.</p>
<h2>Versandkosten</h2><p><strong>Kostenloser Versand</strong> für alle Bestellungen, in jedes Land.</p>
<h2>Lieferzeiten</h2><p>Unsere Bademäntel werden in Losen gefertigt, da die Nachfrage hoch ist.</p><ul><li><strong>Vorbereitung:</strong> Dein Bademantel wird innerhalb von 2 Wochen nach deiner Bestellung fertiggestellt, geprüft und verschickt.</li><li><strong>Transport:</strong> Die Lieferung dauert anschließend 6 bis 9 Werktage. Diese Zeit kann je nach Zielland variieren.</li></ul><p>Diese Fristen werden vor der Bestellung angegeben. Bei Verzögerung kannst du eine Lieferung innerhalb einer angemessenen Nachfrist verlangen und andernfalls deine Bestellung stornieren und innerhalb von 14 Tagen vollständig erstattet bekommen.</p>
<h2>Zoll und Steuern</h2><p>Bei Lieferung außerhalb der Europäischen Union können bei Empfang Zollgebühren oder lokale Steuern anfallen. Diese trägt der Empfänger.</p>
<h2>Sendungsverfolgung</h2><p>Sobald dein Bademantel an den Versanddienst übergeben wird, erhältst du eine E-Mail mit deiner Sendungsnummer. Du findest sie auch jederzeit auf der Seite <a href="/de/suivi">Bestellung verfolgen</a>.</p>
<h2>Lieferadresse</h2><p>Prüfe deine Adresse sorgfältig, bevor du bestätigst. Zur Korrektur schreib uns so schnell wie möglich an ${M}: Wir können sie ändern, solange das Paket noch nicht verschickt ist.</p>
<h2>Beschädigtes oder unvollständiges Paket</h2><p>Schreib uns an ${M} mit einem Foto des Pakets und des Produkts. Wir finden schnell eine Lösung.</p><p>Für Rücksendungen siehe unsere Seite <a href="/de/retours">Rückgabe und Erstattung</a>.</p>`,
  },
  retours: {
    title: "Rückgabe und Erstattung",
    subtitle: "14 Tage Bedenkzeit, 30 Tage mit der 30-Tage-Garantie.",
    html: `<h2>14 Tage, um es dir anders zu überlegen</h2><p>Du hast 14 Tage ab Erhalt deiner Bestellung, um sie ohne Angabe von Gründen zurückzuschicken (gesetzliches Widerrufsrecht).</p><p>Hast du die Option <strong>30-Tage-Garantie</strong> zu deiner Bestellung hinzugefügt, verlängert sich diese Frist auf 30 Tage: Umtausch oder Rückerstattung ohne Begründung, 30 Tage lang ab Erhalt.</p>
<h2>So geht die Rücksendung</h2><ol><li>Schreib uns über die <a href="/de/contact">Kontaktseite</a> mit deiner Bestellnummer. Du kannst auch das Widerrufsformular in unseren <a href="/de/cgv">Allgemeinen Geschäftsbedingungen</a> verwenden.</li><li>Wir nennen dir die Rücksendeadresse.</li><li>Schick das vollständige Produkt (Bademantel, Fernbedienung, Kabel, Netzteil und ggf. Powerbank und erhaltene Geschenke) innerhalb von 14 Tagen nach deiner Anfrage zurück.</li></ol>
<h2>Zustand des Produkts</h2><p>Du kannst den Bademantel wie im Geschäft anprobieren. Das Produkt muss sauber und vollständig zurückgeschickt werden. Eine Nutzung, die über das bloße Anprobieren hinausgeht, kann zu einer Minderung der Erstattung führen.</p>
<h2>Rücksendekosten</h2><p>Die Rücksendekosten trägst du, außer das Produkt ist fehlerhaft oder entspricht nicht der Bestellung. Wir empfehlen einen Versand mit Sendungsverfolgung.</p>
<h2>Erstattung</h2><p>Wir erstatten dir den gezahlten Preis spätestens 14 Tage nach deiner Rücksendeanfrage. Wir können warten, bis wir das Produkt oder einen Versandnachweis erhalten haben. Die Erstattung erfolgt auf das bei der Bestellung verwendete Zahlungsmittel.</p>
<h2>Fehlerhaftes oder nicht vertragsgemäßes Produkt</h2><p>Alle unsere Produkte unterliegen der gesetzlichen Gewährleistung von 2 Jahren. Kontaktiere uns mit einem Foto oder Video: Wir reparieren, ersetzen oder erstatten das Produkt ohne Kosten für dich.</p>
<h2>Bestellung stornieren oder ändern</h2><p>Schreib uns so schnell wie möglich. Solange die Bestellung nicht verschickt ist, können wir sie ändern oder stornieren und dir den vollen Betrag erstatten.</p>`,
  },
  tailles: {
    title: "Passform und Größen",
    subtitle: "Ein weiter Schnitt, gemacht für Gemütlichkeit.",
    html: `<p>Unsere beheizbaren Bademäntel sind für Erwachsene gemacht, mit weitem Oversize-Schnitt und verstellbarem Bindegürtel.</p>
<h2>Wie er ausfällt</h2><p>Eine weite Einheitsgröße, die den meisten Erwachsenen passt, mit reichlich Platz über dem Pyjama.</p><p>Brauchst du Hilfe bei der Wahl? Schreib uns vor der Bestellung an <a href="mailto:${M}">${M}</a>.</p><p>Rückgabe und Umtausch ungetragener Artikel innerhalb von 14 Tagen nach Lieferung möglich (30 Tage mit der Option 30-Tage-Garantie). Die Rücksendekosten trägst du: siehe <a href="/de/retours">Rückgabe und Umtausch</a>.</p>`,
  },
  confidentialite: {
    title: "Datenschutzerklärung",
    html: `<h2>Verantwortlicher</h2><p>Verantwortlich für die Verarbeitung deiner Daten ist der Betreiber der Website Princesse Cosy, genannt im <a href="/de/mentions-legales">Impressum</a>. Kontakt: ${M}.</p>
<h2>Erhobene Daten</h2><ul><li>Bestelldaten: Name, Adresse, E-Mail, Telefon, bestellte Produkte.</li><li>Nutzungsdaten: IP-Adresse, Browsertyp, aufgerufene Seiten.</li><li>Nachrichten, die du uns schickst.</li></ul><p>Wir haben keinen Zugriff auf deine Bankdaten: Die Zahlung wird von Stripe abgewickelt, einem PCI-DSS-zertifizierten sicheren Zahlungsdienstleister.</p>
<h2>Zwecke der Verarbeitung</h2><ul><li>Bearbeitung und Lieferung deiner Bestellungen, Kundenservice (Vertragserfüllung).</li><li>Erfüllung unserer buchhalterischen und gesetzlichen Pflichten (rechtliche Verpflichtung).</li><li>Betrugsprävention und Verbesserung der Website (berechtigtes Interesse).</li><li>Zusendung von Angeboten per E-Mail, nur mit deiner Einwilligung. Du kannst dich jederzeit abmelden.</li></ul>
<h2>Empfänger</h2><p>Deine Daten werden nur an die notwendigen Dienstleister übermittelt: Vercel (Hosting), Neon (Datenbank), Stripe (Zahlung), Resend (E-Mail-Versand), Versanddienste und Logistikpartner. Einige können sich außerhalb der Europäischen Union befinden; in diesem Fall erfolgt die Übermittlung mit den von der DSGVO vorgesehenen Garantien.</p>
<h2>Speicherdauer</h2><ul><li>Kundendaten: für die Dauer der Geschäftsbeziehung und 3 Jahre nach dem letzten Kontakt.</li><li>Rechnungen und Buchhaltungsunterlagen: 10 Jahre.</li></ul>
<h2>Deine Rechte</h2><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit. Schreib dazu an ${M}. Du kannst dich auch bei einer Datenschutzaufsichtsbehörde beschweren, etwa bei der für dich zuständigen deutschen Landesbehörde oder der französischen CNIL (www.cnil.fr).</p>
<h2>Cookies</h2><p>Die Website nutzt nur die für ihren Betrieb unbedingt notwendige Speicherung (Inhalt deines Warenkorbs in deinem Browser, gewählte Sprache, Stripe-Zahlungssitzung). Ohne deine Einwilligung werden keine Werbe-Cookies gesetzt.</p>
<h2>Aktualisierung</h2><p>Diese Erklärung kann geändert werden. Es gilt die auf dieser Seite veröffentlichte Fassung.</p>`,
  },
  cgv: {
    title: "Allgemeine Geschäftsbedingungen",
    html: `<h2>Artikel 1 – Verkäufer</h2><p>Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für Verkäufe über die Website Princesse Cosy, betrieben vom im <a href="/de/mentions-legales">Impressum</a> genannten Verkäufer. Kontakt: ${M}.</p>
<h2>Artikel 2 – Geltungsbereich</h2><p>Die AGB gelten für jede Bestellung, die ein Verbraucher auf der Website aufgibt. Maßgeblich sind die am Tag der Bestellung gültigen AGB. Mit der Bestellung werden die AGB akzeptiert.</p>
<h2>Artikel 3 – Produkte</h2><p>Die Website verkauft beheizbare Bademäntel und Zubehör. Die wesentlichen Merkmale stehen auf der jeweiligen Produktseite. Die Fotos sind so originalgetreu wie möglich, je nach Bildschirm können leichte Farbabweichungen auftreten.</p>
<h2>Artikel 4 – Preise</h2><p>Die Preise sind in Euro inklusive aller Steuern angegeben. Der Versand ist kostenlos. Es gilt der zum Zeitpunkt der Bestellung angezeigte Preis. Aktionsangebote gelten für die auf der Website angegebene Dauer.</p>
<h2>Artikel 5 – Bestellung</h2><p>Der Kunde wählt seine Produkte, prüft seinen Warenkorb, gibt seine Daten ein, wählt seine Zahlungsart und bestätigt. Der Kaufvertrag kommt mit der Zahlungsbestätigung zustande. Der Kunde erhält eine Bestätigungs-E-Mail.</p>
<h2>Artikel 6 – Zahlung</h2><p>Die Zahlung erfolgt online über die bei der Bestellung angebotenen Zahlungsarten (Kreditkarte, Apple Pay, Google Pay usw.). Die Zahlungen werden von Stripe, einem sicheren Dienstleister, abgewickelt. Der Verkäufer hat keinen Zugriff auf die Bankdaten des Kunden.</p>
<h2>Artikel 7 – Lieferung</h2><p>Der Verkäufer liefert weltweit an die vom Kunden angegebene Adresse. Der Versand ist kostenlos: Da die Produkte in Losen gefertigt werden, werden sie innerhalb von 2 Wochen nach der Bestellung verschickt und dann innerhalb von 6 bis 9 Werktagen geliefert, wobei diese Zeit je nach Zielland variieren kann. Die Fristen sind auf der Seite <a href="/de/livraison">Versand</a> beschrieben. Bei Lieferung außerhalb der Europäischen Union trägt der Kunde eventuelle Zollgebühren und lokale Steuern. Bei Verzögerung kann der Kunde die Lieferung innerhalb einer angemessenen Nachfrist verlangen und andernfalls vom Vertrag zurücktreten; er erhält dann alle gezahlten Beträge innerhalb von 14 Tagen zurück. Die Gefahr des Verlusts oder der Beschädigung geht mit Erhalt des Pakets auf den Kunden über.</p>
<h2>Artikel 8 – Widerrufsrecht</h2><p>Der Verbraucher hat ab Erhalt 14 Tage Zeit, ohne Angabe von Gründen zu widerrufen. Kunden, die bei der Bestellung die kostenpflichtige Option „30-Tage-Garantie“ gewählt haben, erhalten eine auf 30 Tage verlängerte Rückgabefrist zu denselben Bedingungen. Der Kunde teilt dem Verkäufer seine Entscheidung durch eine eindeutige Erklärung (E-Mail oder untenstehendes Formular) mit und schickt das Produkt innerhalb der folgenden 14 Tage zurück. Die Rücksendekosten trägt der Kunde. Der Verkäufer erstattet alle gezahlten Beträge spätestens 14 Tage nach Eingang der Widerrufserklärung; er kann die Erstattung bis zum Erhalt des Produkts oder eines Versandnachweises zurückhalten. Der Kunde haftet für einen Wertverlust des Produkts, der auf einen zur Prüfung von Beschaffenheit und Funktionsweise nicht notwendigen Umgang zurückzuführen ist.</p><h3>Widerrufsformular</h3><p>An Princesse Cosy, ${M}:</p><p>Hiermit widerrufe ich den von mir abgeschlossenen Vertrag über den Kauf der folgenden Ware:</p><p>Bestellt am / erhalten am:<br>Bestellnummer:<br>Name des Kunden:<br>Anschrift des Kunden:<br>Datum:<br>Unterschrift (nur bei Mitteilung auf Papier):</p>
<h2>Artikel 9 – Gesetzliche Gewährleistung</h2><p>Der Kunde hat Anspruch auf die gesetzliche Gewährleistung von 2 Jahren ab Lieferung der Ware (§§ 434 ff. BGB) sowie auf die Gewährleistung für versteckte Mängel. Bei einem Mangel kann der Kunde Nachbesserung oder Ersatzlieferung verlangen oder andernfalls den Preis mindern oder vom Vertrag zurücktreten, ohne Kosten. Zur Geltendmachung schreib an ${M}.</p>
<h2>Artikel 10 – Nutzung und Sicherheit</h2><p>Der Kunde nutzt das Produkt gemäß der mitgelieferten Anleitung. Fernbedienung, Kabel und Powerbank müssen vor jedem Waschen entfernt werden.</p>
<h2>Artikel 11 – Haftung</h2><p>Der Verkäufer haftet nicht bei Nichterfüllung aufgrund höherer Gewalt oder einer nicht anleitungsgemäßen Nutzung des Produkts. Nichts in diesen AGB schränkt die gesetzlichen Verbraucherrechte ein.</p>
<h2>Artikel 12 – Personenbezogene Daten</h2><p>Die Daten des Kunden werden gemäß unserer <a href="/de/confidentialite">Datenschutzerklärung</a> verarbeitet.</p>
<h2>Artikel 13 – Kundenservice und Streitbeilegung</h2><p>Bei Reklamationen wende dich zuerst an unseren Kundenservice unter ${M}. Wird keine Lösung gefunden, kann der Verbraucher die europäische Plattform zur Online-Streitbeilegung (ec.europa.eu/consumers/odr) oder eine Verbraucherschlichtungsstelle nutzen: <strong>[AUSZUFÜLLEN: Name, Adresse und Website der Schlichtungsstelle, der sich der Verkäufer angeschlossen hat]</strong>.</p>
<h2>Artikel 14 – Anwendbares Recht</h2><p>Diese AGB unterliegen französischem Recht, unbeschadet zwingender Verbraucherschutzvorschriften des Wohnsitzlandes des Kunden. Im Streitfall kann der Kunde die Gerichte seines Wohnsitzes anrufen.</p>`,
  },
  cgu: {
    title: "Nutzungsbedingungen",
    html: `<h2>Gegenstand</h2><p>Diese Nutzungsbedingungen regeln den Zugang zur Website Princesse Cosy und ihre Nutzung. Mit dem Besuch der Website akzeptierst du sie.</p>
<h2>Zugang zur Website</h2><p>Die Website ist kostenlos rund um die Uhr zugänglich, außer bei Unterbrechungen wegen Wartung oder höherer Gewalt. Wir tun unser Bestes, um sie verfügbar zu halten, können dies aber nicht garantieren.</p>
<h2>Nutzung</h2><p>Du verpflichtest dich, die Website nach Treu und Glauben zu nutzen, bei Bestellungen korrekte Angaben zu machen und ihren Betrieb nicht zu stören.</p>
<h2>Kundenbewertungen</h2><p>Die auf der Website veröffentlichten Bewertungen stammen von Kunden, die unsere Produkte gekauft haben. Mit dem Senden einer Bewertung oder eines Fotos erlaubst du uns deren Veröffentlichung auf der Website. Du kannst die Entfernung jederzeit verlangen.</p>
<h2>Geistiges Eigentum</h2><p>Die Inhalte der Website sind geschützt. Jede Vervielfältigung ohne schriftliche Genehmigung ist untersagt.</p>
<h2>Externe Links</h2><p>Die Website kann Links zu anderen Websites enthalten. Für deren Inhalte sind wir nicht verantwortlich.</p>
<h2>Käufe</h2><p>Käufe unterliegen unseren <a href="/de/cgv">Allgemeinen Geschäftsbedingungen</a>.</p>
<h2>Personenbezogene Daten</h2><p>Siehe unsere <a href="/de/confidentialite">Datenschutzerklärung</a>.</p>
<h2>Anwendbares Recht</h2><p>Diese Nutzungsbedingungen unterliegen französischem Recht.</p>`,
  },
  "mentions-legales": {
    title: "Impressum",
    html: `<h2>Betreiber der Website</h2><p>Die Website Princesse Cosy wird betrieben von: <strong>Timse</strong></p><p>Adresse: 47 rue Vivienne 75002 Paris, Frankreich</p><p>E-Mail: ${M}</p>
<h2>Hosting</h2><p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Website: vercel.com</p>
<h2>Geistiges Eigentum</h2><p>Alle Elemente der Website (Texte, Bilder, Logos, Gestaltung) sind urheberrechtlich geschützt. Jede vollständige oder teilweise Vervielfältigung ohne vorherige schriftliche Genehmigung ist untersagt.</p>
<h2>Personenbezogene Daten</h2><p>Die Verarbeitung deiner Daten ist in unserer <a href="/de/confidentialite">Datenschutzerklärung</a> beschrieben.</p>
<h2>Kontakt</h2><p>Bei Fragen schreib uns an ${M} oder über die <a href="/de/contact">Kontaktseite</a>.</p>`,
  },
};
