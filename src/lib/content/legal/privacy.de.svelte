<script lang="ts">
	import { company } from '#lib/content/company.ts';
	import { m } from '#lib/paraglide/messages.js';
</script>

{#snippet address()}
	{company.legalName}<br />
	{company.street}<br />
	{company.postalCode}
	{company.city}, {company.country}<br />
	E-Mail: <a href="mailto:{company.email}">{company.email}</a>
{/snippet}

<p>{m.legal_updated({ date: '1. Dezember 2026' })}</p>

<h2>1. Einleitung</h2>
<p>
	Die {company.legalName} ist ein Großhandelsanbieter von Mobilfunk-Aufladungen und Prepaid-Gutscheinen
	für Unternehmen. Sie können die von uns vermittelten Produkte über unsere Plattform und unsere Website
	{company.website} (unsere „Website“) nutzen. Damit Sie unsere Leistungen nutzen können, müssen wir bestimmte
	personenbezogene Daten über Sie verarbeiten. Der Schutz Ihrer Daten und die Transparenz unserer Datenverarbeitung
	sind uns sehr wichtig. Dieses Dokument beschreibt die Datenverarbeitungen, die wir durchführen, damit
	Sie unsere Leistungen in gewohnter Qualität nutzen können.
</p>
<p><strong>Verantwortlicher</strong><br />{@render address()}</p>

<h2>2. Welche Daten wir verarbeiten</h2>
<p>Wir verwenden folgende Daten:</p>
<ul>
	<li>Ihren Vor- und Nachnamen.</li>
	<li>Ihre Mobilfunknummer.</li>
	<li>Ihre E-Mail-Adresse.</li>
	<li>
		Ihre Bestellinformationen (einschließlich Art und Menge des bestellten Produkts,
		Bestellzeitpunkt und verwendetem Zahlungsmittel).
	</li>
	<li>Ihre IP-Adresse.</li>
</ul>
<p>
	Die Daten, die Sie zur Bezahlung der bestellten Produkte eingeben (z. B. Kreditkarten- oder
	Kontodaten), werden ausschließlich von unserem jeweiligen Zahlungsdienstleister verarbeitet; wir
	haben keinen Zugriff darauf.
</p>

<h2>3. Kontakt- und Registrierungsformular</h2>
<p>
	Wenn Sie uns über das Kontaktformular eine Nachricht senden oder über das Registrierungsformular
	auf unserer Website ein Onboarding anfragen, verarbeiten wir die von Ihnen eingegebenen Daten:
	Ihren Namen, Ihre geschäftliche E-Mail-Adresse, den Namen Ihres Unternehmens, den Umsatz Ihres
	Unternehmens, Ihre Nachricht und, falls angegeben, Ihre Telefonnummer. Wir verwenden diese Daten
	ausschließlich, um Ihre Anfrage zu beantworten und, bei Registrierungsanfragen, Ihr Onboarding
	vorzubereiten. Rechtsgrundlage ist Ihre Einwilligung, die Sie mit dem Absenden des Formulars
	erteilen.
</p>
<p>
	Ihre Anfrage wird über unseren E-Mail-Dienstleister per E-Mail an unser Unternehmenspostfach
	gesendet. Sie wird nicht auf der Website selbst gespeichert.
</p>

<h2>4. Auftragsverarbeiter</h2>
<p>
	Auch wenn wir einen Auftragsverarbeiter einsetzen, bleiben wir für den Schutz Ihrer Daten
	verantwortlich. Auftragsverarbeiter außerhalb der Europäischen Union setzen wir nur ein, wenn für
	das jeweilige Drittland ein Angemessenheitsbeschluss der Europäischen Kommission vorliegt oder
	wenn wir mit dem Auftragsverarbeiter geeignete Garantien oder verbindliche interne
	Datenschutzvorschriften vereinbart haben.
</p>

<h2>5. Wie lange wir Daten speichern</h2>
<p>Wir löschen:</p>
<ul>
	<li>
		Ihren Namen, Ihre Mobilfunknummer, Ihre E-Mail-Adresse und Ihre Bestellinformationen nach Ablauf
		der nach tschechischem Buchhaltungs- und Steuerrecht vorgeschriebenen Aufbewahrungsfrist,
		gerechnet ab dem Abschluss Ihrer Bestellung.
	</li>
	<li>Ihre IP-Adresse drei Jahre nach Abschluss Ihrer Bestellung.</li>
</ul>
<p>
	Anstelle einer Löschung kann auch eine Anonymisierung der Daten erfolgen. In diesem Fall wird
	jeder Personenbezug unwiderruflich entfernt, sodass auch die datenschutzrechtlichen Löschpflichten
	entfallen.
</p>

<h2>6. Warum wir Daten verarbeiten</h2>
<p>
	Wir verwenden Ihre Mobilfunknummer, Ihre E-Mail-Adresse und Ihre Bestellinformationen, um das
	vermittelte Produkt über den von Ihnen gewählten Kanal zu liefern. Bei Problemen mit der
	Transaktion können wir Sie außerdem über diese Kanäle kontaktieren.
</p>
<p>
	Wenn Sie Produkte über unsere Plattform beziehen, speichern wir zudem Ihre IP-Adresse auf
	Grundlage unseres berechtigten Interesses, Betrug oder Missbrauch unserer Leistungen zu
	verhindern.
</p>
<p>
	Die oben genannte Verarbeitung Ihrer Daten ist für die Erbringung unserer Leistungen erforderlich.
	Wenn Sie uns diese Daten nicht oder nur unvollständig zur Verfügung stellen, können wir unsere
	vertraglichen Pflichten Ihnen gegenüber möglicherweise nicht vollständig erfüllen oder keinen
	Vertrag mit Ihnen abschließen.
</p>
<p>
	Darüber hinaus verarbeiten wir Ihre Bestellinformationen intern auf Grundlage unseres berechtigten
	Interesses, zu verstehen, wie unsere Kund:innen unsere Leistungen nutzen, damit wir sie laufend
	verbessern und erweitern können.
</p>

<h2>7. Widerruf Ihrer Einwilligung</h2>
<p>
	Sie können erteilte Einwilligungen jederzeit widerrufen. Wenden Sie sich dazu einfach an
	<a href="mailto:{company.email}">{company.email}</a>. Der Widerruf einer erteilten Einwilligung
	berührt nicht die Erfüllung unserer vertraglichen Pflichten. Nach Ihrem Widerruf verwenden wir
	Ihre personenbezogenen Daten nicht mehr für die genannten Zwecke.
</p>

<h2>8. Cookies</h2>
<p>
	Cookies sind kleine Textdateien, die auf Ihrem Gerät gespeichert werden und Sie wiedererkennen,
	wenn Sie eine Website erneut besuchen. Unsere Website verwendet keine Cookies für Analyse, Werbung
	oder Tracking. Höchstens wird ein technisch notwendiges Cookie verwendet, um sich die von Ihnen
	gewählte Sprache zu merken. In Ihrem Browser können Sie die Verwendung von Cookies steuern, etwa
	indem Sie vor dem Setzen eines Cookies um Ihre Zustimmung gebeten werden oder Cookies vollständig
	blockieren.
</p>

<h2>9. Ihre Rechte</h2>
<p>In Bezug auf die Verarbeitung Ihrer Daten können Sie folgende Rechte ausüben:</p>
<p>
	<strong>Recht auf Auskunft:</strong> Sie können von uns eine Bestätigung darüber verlangen, ob und
	in welchem Umfang wir Ihre Daten verarbeiten. Wenden Sie sich dazu einfach per Post an
	{company.legalName}, {company.street}, {company.postalCode}
	{company.city}, {company.country}, oder per E-Mail an
	<a href="mailto:{company.email}">{company.email}</a>. Bitte unterschreiben Sie persönlich und
	legen Sie eine gut lesbare Kopie eines gültigen Lichtbildausweises mit Unterschrift bei.
</p>
<p>
	<strong>Recht auf Berichtigung:</strong> Wenn wir unvollständige oder unrichtige personenbezogene Daten
	über Sie verarbeiten, können Sie jederzeit deren Berichtigung oder Vervollständigung verlangen.
</p>
<p>
	<strong>Recht auf Löschung:</strong> Sie können die Löschung Ihrer personenbezogenen Daten verlangen,
	wenn wir diese unrechtmäßig verarbeiten oder die Verarbeitung unverhältnismäßig in Ihre berechtigten
	Schutzinteressen eingreift. Bitte beachten Sie, dass Gründe einer sofortigen Löschung entgegenstehen
	können, etwa gesetzliche Aufbewahrungspflichten.
</p>
<p>
	<strong>Recht auf Einschränkung der Verarbeitung:</strong> Sie können verlangen, dass wir die Verarbeitung
	Ihrer Daten einschränken, wenn Sie die Richtigkeit der Daten bestreiten, und zwar für einen Zeitraum,
	der uns die Überprüfung der Richtigkeit ermöglicht; wenn die Verarbeitung unrechtmäßig ist, Sie aber
	eine Löschung ablehnen und stattdessen eine Einschränkung der Nutzung verlangen; wenn wir die Daten
	für den vorgesehenen Zweck nicht mehr benötigen, Sie diese aber zur Geltendmachung oder Abwehr von Rechtsansprüchen
	brauchen; oder wenn Sie Widerspruch gegen die Verarbeitung eingelegt haben.
</p>
<p>
	<strong>Recht auf Datenübertragbarkeit:</strong> Sie können verlangen, dass wir Ihnen die Daten, die
	Sie uns zur Speicherung anvertraut haben, in einem strukturierten, gängigen und maschinenlesbaren Format
	bereitstellen, sofern wir diese Daten auf Grundlage Ihrer Einwilligung oder zur Erfüllung eines Vertrags
	zwischen uns verarbeiten und die Verarbeitung mithilfe automatisierter Verfahren erfolgt.
</p>
<p>
	<strong>Widerspruchsrecht:</strong> Wenn wir Ihre Daten zur Wahrnehmung von Aufgaben im öffentlichen
	Interesse oder in Ausübung öffentlicher Gewalt verarbeiten oder die Verarbeitung auf unsere berechtigten
	Interessen stützen, können Sie dieser Verarbeitung widersprechen, sofern ein überwiegendes Schutzinteresse
	an Ihren Daten besteht. Der Zusendung von Angeboten oder Werbung können Sie jederzeit ohne Angabe von
	Gründen widersprechen.
</p>
<p>
	<strong>Beschwerderecht:</strong> Wenn Sie der Meinung sind, dass wir bei der Verarbeitung Ihrer Daten
	gegen nationales oder europäisches Datenschutzrecht verstoßen, bitten wir Sie, sich an uns zu wenden,
	damit wir offene Fragen klären können. Selbstverständlich haben Sie auch das Recht, sich bei der nationalen
	Datenschutzbehörde in Ihrem Land oder bei einer anderen Aufsichtsbehörde in der EU zu beschweren.
</p>

<h2>10. Ausübung Ihrer Rechte</h2>
<p>
	<strong>Ausübung der Rechte:</strong> Wenn Sie eines der genannten Rechte uns gegenüber geltend machen
	möchten, verwenden Sie einfach die unten angegebenen Kontaktdaten.
</p>
<p>
	<strong>Identitätsnachweis:</strong> Im Zweifelsfall können wir zusätzliche Informationen zur Bestätigung
	Ihrer Identität anfordern, z. B. eine gut lesbare Kopie eines gültigen Lichtbildausweises mit Unterschrift.
	Dies dient dem Schutz Ihrer Rechte und Ihrer Privatsphäre.
</p>
<p>
	<strong>Übermäßige Inanspruchnahme:</strong> Ist ein Antrag offenkundig unbegründet oder wird ein Recht
	besonders häufig ausgeübt, können wir ein angemessenes Bearbeitungsentgelt verlangen oder die Bearbeitung
	ablehnen.
</p>
<p>{@render address()}</p>

<h2>11. Umfang der Einwilligung</h2>
<p>
	Bitte informieren Sie Mitnutzer:innen Ihrer Kontaktdaten (z. B. Angehörige) im Umfang Ihrer
	Einwilligung über die Verarbeitung und Übermittlung Ihrer Daten. Erteilen Sie uns keine
	Einwilligungen, wenn nicht auch die Mitnutzer:innen Ihrer Kontaktdaten damit einverstanden sind.
</p>
