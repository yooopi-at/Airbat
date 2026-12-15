<script lang="ts">
	import { company } from '#lib/content/company.ts';
	import { m } from '#lib/paraglide/messages.js';

	const name = company.legalName;
	const postalAddress = `${company.street}, ${company.postalCode} ${company.city}, ${company.country}`;
	const customerCareEmail = `customercare@${company.website}`;
	const phone = { display: '+43 (0) 1 585 4050 19', e164: '+431585405019' };
</script>

<p>{m.legal_updated({ date: '14. Dezember 2026' })}</p>

<p>
	Bitte lesen Sie diese AGB sorgfältig, bevor Sie auf die Leistungen und Anwendungen zugreifen oder
	sie nutzen. Wir empfehlen Ihnen, ein Exemplar dieser AGB für Ihre Unterlagen auszudrucken.
</p>

<h2>1. Einleitung</h2>
<p>
	Die Erbringung von Leistungen durch die {name}, die den Kauf von Prepaid-Mobilfunk- und/oder
	Datenguthaben („Aufladung“) und Prepaid-Gutscheinen („Gutscheine“) (zusammen die „Produkte“)
	ermöglichen („Leistungen“), in Bezug auf Leistungen, die von Mobilfunkbetreibern und anderen
	Dritten erbracht werden, über die Website www.{company.website}, gegenwärtig oder künftig
	(zusammen die „Anwendungen“), sowie Ihre Nutzung der Anwendungen und Ihr Zugang zu den Leistungen
	setzen voraus, dass Sie diese Allgemeinen Geschäftsbedingungen („Vereinbarung“ oder „AGB“)
	akzeptieren. Durch die Nutzung der Anwendungen erklären Sie sich ausdrücklich mit diesen AGB
	einverstanden.
</p>
<p>
	Wenn Sie mit einer Bestimmung dieser Vereinbarung oder späteren Änderungen nicht einverstanden
	sind oder mit Ihrer Nutzung der Anwendungen oder Leistungen in irgendeiner Weise unzufrieden sind,
	können Sie: a) die Nutzung der Anwendungen und/oder Leistungen einstellen und b) Ihr {company.name}-Konto
	(„Konto“) schließen, indem Sie uns schriftlich per E-Mail oder auf anderem Weg benachrichtigen
	(siehe Kontaktdaten unten). Abgesehen von a) und b) stehen Ihnen keine weiteren rechtlichen oder
	sonstigen Rechtsbehelfe zur Verfügung.
</p>

<h2>2. Über uns</h2>
<p>
	Die Anwendungen werden von der {name}, handelnd unter {company.website} („{name}“, „wir“ oder
	„uns“), betrieben, die auch die Leistungen erbringt. Die {name} ist in der {company.country} unter der
	Identifikationsnummer IČO {company.companyId} eingetragen und hat ihren Sitz in {postalAddress}.
</p>
<p>Sie erreichen die {name} über die in Abschnitt 25 genannten Kontaktdaten.</p>
<p>
	Sämtliche Korrespondenz in Bezug auf ein Unternehmen der {name} ist an {postalAddress} zu richten.
</p>

<h2>3. Registrierung</h2>
<p>
	Um die Leistungen zu nutzen, können Sie sich für ein Konto registrieren. Dazu senden Sie uns die
	erforderlichen Angaben per E-Mail. Nach der Registrierung erhalten Sie ein Konto. Bei der
	Registrierung können Sie personenbezogene Daten angeben, darunter Ihre E-Mail-Adresse oder
	Telefonnummer, sowie Angaben zu Ihrem Unternehmen. Nach der ersten Anmeldung in Ihrem Konto
	sollten Sie ein Passwort festlegen.
</p>
<p>
	Alle Daten, die Sie uns als Kund:in zur Verfügung stellen, werden gemäß unserer
	Datenschutzerklärung behandelt.
</p>
<p>
	Sie versichern, dass die bei der Registrierung gemachten Angaben wahrheitsgemäß, richtig und
	vollständig sind. Es liegt in Ihrer Verantwortung, uns über Änderungen dieser Angaben zu
	informieren. Sie sind allein verantwortlich für alle Aktivitäten, die unter Verwendung Ihrer
	E-Mail-Adresse, Telefonnummer und/oder Ihres Passworts („Zugangsdaten“) im Zusammenhang mit Ihrem
	Konto erfolgen, einschließlich einer unbefugten Nutzung Ihres Kontos oder eines Zahlungsmittels.
	Sie dürfen Ihr Passwort weder direkt noch indirekt an Dritte weitergeben. Es liegt in Ihrer
	Verantwortung, Ihr Passwort zu schützen. Sie müssen uns unverzüglich über die Kontaktdaten in
	Abschnitt 25 informieren, wenn Sie von einer unbefugten Nutzung Ihrer Zugangsdaten Kenntnis
	erlangen.
</p>
<p>Zugangsdaten dürfen nur von einer einzigen Person genutzt werden und sind nicht übertragbar.</p>
<p>
	Bitte beachten Sie, dass Ihre Zugangsdaten nur in der dafür vorgesehenen Anwendung verwendet
	werden können. Diese AGB gelten für die Nutzung der Leistungen in der Anwendung.
</p>
<p>
	Wenn Sie jünger als 16 Jahre sind, sichern Sie der {name} zu, dass Sie die Einwilligung eines Elternteils
	oder einer erziehungsberechtigten Person eingeholt haben und dass diese Person diese AGB vor der Nutzung
	der Anwendungen geprüft und ihnen zugestimmt hat. Wenn Sie bei einem Unternehmen oder einer anderen
	Organisation beschäftigt sind oder im Namen eines Unternehmens oder einer Organisation handeln, müssen
	Sie befugt sein, diese AGB im Namen dieser Arbeitgeberin, dieses Unternehmens oder dieser Organisation
	anzunehmen.
</p>

<h2>4. Ihre Daten</h2>
<p>
	Die {name} erfüllt alle ihre Pflichten nach dem anwendbaren Datenschutzrecht in Bezug auf die Sie betreffenden
	Daten in ihrem Besitz. Daten, die wir im Rahmen der Leistungen erheben, werden gemäß unserer Datenschutzerklärung
	und unserer Cookie-Richtlinie behandelt. Diese Dokumente beschreiben, wie wir die von Ihnen bereitgestellten
	Informationen verwenden und schützen. Wir empfehlen Ihnen, die Datenschutzerklärung und die Cookie-Richtlinie
	sorgfältig zu lesen.
</p>

<h2>5. Nutzung der Leistungen und Kosten</h2>
<p>
	Sie verpflichten sich, die Anwendungen und Leistungen ausschließlich gemäß diesen AGB zu nutzen
	und das anwendbare Recht sowie die Bestimmungen dieser AGB einzuhalten.
</p>
<p>
	Sie dürfen die Anwendungen oder Leistungen nicht nutzen: (i) unter Verstoß gegen Gesetze,
	Vorschriften, Regeln oder Verordnungen; oder (ii) im Zusammenhang mit rechtswidrigen,
	betrügerischen, anstößigen, gewalttätigen, unmoralischen oder unsittlichen Aktivitäten; oder (iii)
	in einer Weise, die andere zu rechtswidrigen, betrügerischen, anstößigen, gewalttätigen,
	unmoralischen oder unsittlichen Aktivitäten ermutigt, diese fördert, erleichtert oder anleitet.
	Die
	{name} erbringt die Leistungen nur in Bezug auf die Mobilfunkbetreiber und anderen Dienstleister, die
	in den Anwendungen verfügbar sind (Änderungen und Verfügbarkeit vorbehalten).
</p>
<p>
	Sie überweisen der {name} die Mittel im Voraus. Nach Eingang wird der überwiesene Betrag Ihrem Guthaben
	auf der dafür vorgesehenen Plattform gutgeschrieben und steht für den Kauf und die Nutzung der von {company.name}
	angebotenen Leistungen zur Verfügung.
</p>
<p>
	Das verfügbare Guthaben wird in Ihrem Konto im Online-Portal von {company.name} angezeigt. Anfallende
	Servicegebühren und Entgelte werden vom verfügbaren Guthaben der Kundin bzw. des Kunden abgezogen, sobald
	die jeweiligen Leistungen in Anspruch genommen werden.
</p>
<p>
	Die Kundin bzw. der Kunde kann das verfügbare Guthaben jederzeit durch Überweisung weiterer Mittel
	an das Unternehmen aufstocken.
</p>
<p>
	Für die Leistungen oder die Anwendungen müssen Sie bestimmte Angaben machen (z. B. die
	Mobilfunknummer oder E-Mail-Adresse der Empfängerin bzw. des Empfängers). Es liegt in Ihrer
	Verantwortung, diese Angaben korrekt einzugeben. Bei Aufladungen und Gutscheinen wählen Sie
	anschließend den Betrag der Aufladung, die zugestellt werden soll, bzw. den Wert des Gutscheins,
	den Sie kaufen möchten.
</p>
<p>
	Darüber hinaus können Sie das verfügbare Guthaben nutzen, um über das Online-Portal von
	{company.name} Gutscheine zu erstellen. Diese Gutscheine können an Mitarbeitende oder andere Empfänger:innen
	als Geschenke, Anreize oder Mitarbeitervorteile weitergegeben werden.
</p>
<p>
	Der Gesamtbetrag (einschließlich aller anfallenden Steuern und Entgelte), den Sie zahlen müssen,
	wird in den Anwendungen deutlich angezeigt, bevor Sie Ihre Transaktion bestätigen; ob Sie die
	Transaktion an dieser Stelle fortsetzen, ist Ihnen freigestellt. Bei Aufladungen und Gutscheinen
	richten sich die Kosten nach dem Betrag der Aufladung, die Sie senden möchten, bzw. nach dem Wert
	des Gutscheins, den Sie kaufen möchten, gemäß den in den Anwendungen angezeigten Stückelungen.
	Wird die gekaufte Aufladung in einer anderen Währung gutgeschrieben als der Währung Ihres
	gewählten Zahlungsmittels, unterliegt der Zahlungsbetrag dem am Zahlungstag geltenden Wechselkurs,
	und es wird eine Umrechnungsgebühr für das Guthaben erhoben. Für Produkte, die Sie über die
	Anwendungen kaufen, kann zudem eine Gebühr für die sichere Online-Abwicklung anfallen. Wenn Sie
	der Empfängerin bzw. dem Empfänger der Aufladung eine optionale SMS senden, kann dafür eine
	zusätzliche Nachrichtengebühr anfallen.
</p>
<p>
	Die {name} erbringt die Leistungen nach erfolgreicher Zahlung durch Sie. Gelegentlich kann es zu einer
	kurzen Verzögerung kommen, bevor der betreffende Dritte das Produkt an die Empfängerin bzw. den Empfänger
	liefert. Sofern Kontaktdaten angegeben wurden, senden wir Ihnen eine Bestätigung per E-Mail oder SMS
	mit den Einzelheiten der Leistungen, sobald Ihre Transaktion erfolgreich abgeschlossen ist. Bei Aufladungen
	oder Gutscheinen erklären Sie sich damit einverstanden, dass die
	{name} lediglich auf Ihre Anweisung hin die Aufladung oder den Gutschein versendet und dass ausschließlich
	der betreffende Dritte Ihnen und gegebenenfalls der Empfängerin bzw. dem Empfänger gegenüber für die
	Erbringung der mit der Aufladung oder dem Gutschein verbundenen Leistungen haftet. Sobald eine Aufladung
	oder ein Gutschein versendet wurde, kann sie bzw. er sofort genutzt werden und daher weder erstattet
	noch rückgängig gemacht werden. Damit Produkte nicht an eine falsche Telefonnummer oder E-Mail-Adresse
	geliefert werden, bittet die {name} Sie gegebenenfalls, die Richtigkeit der eingegebenen Empfängerdaten
	zu bestätigen.
</p>
<p>
	Wenn Sie als Verbraucher:in handeln, können Sie von einem über die Anwendungen geschlossenen
	Vertrag innerhalb von vierzehn (14) Tagen nach Vertragsschluss ohne Angabe von Gründen gemäß §
	1829 Abs. 1 des Gesetzes Nr. 89/2012 Slg., Bürgerliches Gesetzbuch, in der jeweils geltenden
	Fassung, zurücktreten. Mit der Bestätigung Ihrer Bestellung verlangen Sie ausdrücklich, dass die {name}
	vor Ablauf der Rücktrittsfrist sofort mit der Erbringung der Leistungen beginnt, und bestätigen, dass
	Ihnen bekannt ist, dass Sie Ihr Rücktrittsrecht verlieren, sobald die Leistungen vollständig erbracht
	wurden. Da eine Aufladung oder ein Gutschein sofort zugestellt wird und unmittelbar genutzt werden kann,
	sind die Leistungen mit der Zustellung vollständig erbracht, und Sie haben gemäß § 1837 Buchst. a des
	Bürgerlichen Gesetzbuchs kein Recht, vom Vertrag zurückzutreten oder eine Erstattung zu verlangen. Treten
	Sie nach Beginn, aber vor Abschluss der Leistungserbringung zurück, zahlen Sie der {name} einen Betrag,
	der den bis zu Ihrer Mitteilung über den Rücktritt erbrachten Leistungen entspricht. Bitte beachten
	Sie, dass die Anwendungen die Anzahl und den Wert der Produkte begrenzen, die gekauft oder empfangen
	werden können, auch innerhalb eines bestimmten Zeitraums (z. B. täglich, wöchentlich, monatlich). Weitere
	Begrenzungen und Ausschlüsse in Bezug auf die Nutzung der Anwendungen und den Kauf von Produkten können
	von Zeit zu Zeit gelten.
</p>

<h2>6. Ihre Anweisungen</h2>
<p>
	Sie stellen sicher, dass alle Anweisungen, die Sie der {name} über die Anwendung erteilen, richtig,
	vollständig und wahrheitsgemäß sind. Insbesondere muss die Mobilfunknummer, der eine Aufladung gutgeschrieben
	werden soll, korrekt angegeben werden. Sie stellen sicher, dass Anweisungen, die Ihnen zur Bestätigung
	angezeigt werden, korrekt, richtig und wahrheitsgemäß sind. Alle bestätigten Anweisungen sind endgültig
	und für Sie verbindlich. Die {name} und/oder ihre Dienstleister haften nicht für die Folgen unrichtiger,
	ungenauer oder falscher Angaben durch Sie. Sie allein sind verantwortlich für alle Folgen, die sich
	daraus ergeben, dass Sie keine korrekten, richtigen und wahrheitsgemäßen Angaben machen oder ungenaue
	Angaben nicht vor der endgültigen Bestätigung korrigieren.
</p>

<h2>7. Transaktionen mit Ihrem gewählten Zahlungsmittel</h2>
<p>
	Sie können über die Leistungen der {name} beliebige Beträge mit den jeweils in der Anwendung verfügbaren
	Zahlungsmitteln einzahlen. Jede Zahlung muss vom Konto des registrierten Unternehmens erfolgen.
</p>
<p>
	Nach Eingang einer ordnungsgemäßen und vollständigen Anfrage nach Leistungen belastet die {name}
	Ihr Guthaben mit dem Betrag und leitet eine elektronische Anfrage an den betreffenden Drittanbieter
	(z. B. Mobilfunkbetreiber oder Herausgeber des Gutscheins) weiter, die Produkte in Höhe des übermittelten
	Betrags zugunsten der von Ihnen benannten Empfängerin bzw. des von Ihnen benannten Empfängers bereitzustellen.
</p>
<p>
	Sie ermächtigen die {name}, jede Anweisung zur Belastung des Betrags einer von Ihnen über die
	Anwendung erteilten Bestellung auszuführen, die unter Verwendung Ihres Passworts und/oder eines
	anderen Authentifizierungs- oder Identitätsprüfungsverfahrens übermittelt wurde, dessen Nutzung
	Sie im Zusammenhang mit den Anwendungen verlangen. Die {name} ist nicht verpflichtet, zusätzliche Authentifizierungs-
	oder Identitätsprüfungsmaßnahmen durchzuführen, außer solchen, die nach geltendem Recht erforderlich
	sind oder die die {name} für angemessen und ausreichend hält, um Betrug oder Geldwäsche zu verhindern,
	die Sicherheit und ordnungsgemäße Nutzung der Anwendungen zu gewährleisten und interne Richtlinien einzuhalten.
	Alle nach erfolgreicher Authentifizierung oder Identitätsprüfung vorgenommenen Belastungen liegen allein
	in Ihrer Verantwortung und Haftung.
</p>
<p>
	Die {name} haftet für die Nichtausführung oder fehlerhafte Ausführung von über die Anwendungen gekauften
	Leistungen, sofern Sie diese AGB einhalten, die Anwendung gemäß den Anweisungen der
	{name} ordnungsgemäß nutzen und keine Falschdarstellung, kein Betrug und keine Fahrlässigkeit Ihrerseits
	vorliegt. Eine solche Haftung ist, sofern sie besteht, streng auf den Betrag der nicht ausgeführten
	oder fehlerhaften Leistungen beschränkt.
</p>

<h2>8. Aktionen</h2>
<p>
	Die {name} oder Partnerdienstleister führen von Zeit zu Zeit Aktionen in der Anwendung durch. Diese
	Aktionen unterliegen zusätzlichen Bedingungen, die (einschließlich des Enddatums einer Aktion) deutlich
	in der Anwendung angezeigt werden. Die {name} ist nicht verantwortlich für Aktionen von Partnerdienstleistern,
	und Sie müssen sich direkt bei dem betreffenden Dienstleister erkundigen, bevor Sie eine solche Aktion
	in Anspruch nehmen und sich auf deren Bedingungen verlassen. Sie nehmen Aktionen in gutem Glauben in
	Anspruch und dürfen Ihnen zur Verfügung gestellte Aktionscodes nicht missbrauchen.
</p>

<h2>9. Ihre Pflichten</h2>
<p>
	Die für den Zugriff auf die Anwendungen erforderlichen Geräte und Ausrüstungen stellen Sie
	ausschließlich auf eigene Kosten bereit und warten sie. Wenn Sie über ein Mobilgerät auf die
	Anwendungen zugreifen, kann Ihr Mobilfunkanbieter Ihnen den Internetzugang auf Ihrem Gerät in
	Rechnung stellen.
</p>
<p>
	Die {name} behält sich vor, die Anforderungen an Geräte und Software zu ändern, soweit dies für die
	Fortführung oder Verbesserung der Leistungen über die Anwendung erforderlich ist.
</p>
<p>
	Sie nehmen zur Kenntnis, dass die Einhaltung dieser AGB das Risiko einer unbefugten Nutzung der
	Anwendungen und eines Schadens für Sie, die {name} oder andere verringern soll, und sind daher verpflichtet,
	diese AGB strikt einzuhalten. Soweit gesetzlich zulässig, haften Sie für alle Verbindlichkeiten, Verluste,
	Kosten oder Schäden, die der {name} oder Dritten dadurch entstehen, dass Sie diese AGB nicht einhalten.
</p>

<h2>10. Leistungen Dritter</h2>
<p>
	Die {name} prüft weder die Richtigkeit oder Vollständigkeit der Informationen noch die Eignung oder
	Qualität der von Dritten angebotenen Produkte und Leistungen. Für Gutscheine, die über die Leistungen
	gekauft werden, gelten eigene Bedingungen, einschließlich Ablaufdaten und sonstiger Einschränkungen
	und Anforderungen. Die {name} empfiehlt Ihnen, sich vor dem Kauf von Gutscheinen über die Leistungen
	mit diesen Bedingungen vertraut zu machen. Sie müssen sich direkt bei dem betreffenden Drittanbieter
	erkundigen, bevor Sie sich auf Informationen Dritter verlassen oder eine Transaktion in Bezug auf die
	in den Anwendungen genannten Produkte und Leistungen Dritter eingehen. Die Dienstleister sind für alle
	Aspekte ihrer Produkte vollumfänglich verantwortlich.
</p>

<h2>11. Einstellung der Leistungen</h2>
<p>
	Diese AGB gelten für jedes Produkt, das Sie über die Anwendungen kaufen. Die {name} kann Ihr Konto deaktivieren
	und die Nutzung der Anwendungen und/oder der darüber erbrachten Leistungen aussetzen oder einstellen:
</p>
<ul>
	<li>(i) nach angemessener vorheriger Ankündigung;</li>
	<li>
		(ii) sofort, wenn Sie gegen diese AGB verstoßen oder die {name} begründet annimmt, dass Sie gegen
		diese AGB verstoßen;
	</li>
	<li>
		(iii) sofort bei Ihrer Insolvenz oder Zahlungsunfähigkeit oder Unfähigkeit, fällige Beträge zu
		zahlen, unabhängig davon, ob diese durch einen ordnungsgemäßen förmlichen Antrag festgestellt
		wurde oder nicht, oder bei sonstiger Vertragsunfähigkeit. Die {name} behält sich vor, unter diesen
		Umständen im gesetzlichen Rahmen Inkassomaßnahmen einzuleiten;
	</li>
	<li>
		(iv) sofort, wenn die {name} begründet annimmt, dass Sie die Anwendungen und/oder Leistungen (a) unter
		Verstoß gegen Gesetze, Regeln, Vorschriften oder Verordnungen; oder (b) im Zusammenhang mit rechtswidrigen,
		betrügerischen, anstößigen, gewalttätigen, unmoralischen oder unsittlichen Aktivitäten oder in einer
		Weise genutzt haben, die andere zu solchen Aktivitäten ermutigt, diese fördert, erleichtert oder anleitet;
		oder (c) unter Überschreitung der von der {name} jeweils festgelegten Anzahl- oder Wertgrenzen genutzt
		haben.
	</li>
</ul>
<p>
	Diese AGB haben keine Mindest- oder feste Laufzeit und bleiben für Sie verbindlich, solange Sie
	ein Konto bei der {name} haben. Sie können die Nutzung der Anwendungen oder Leistungen jederzeit ohne
	Angabe von Gründen einstellen und/oder Ihr Konto schließen, indem Sie die {name} schriftlich darüber
	informieren; Ihre Haftung für offene Verbindlichkeiten auf einem Konto oder anderweitig vor dem Datum
	der Beendigung bleibt davon unberührt.
</p>
<p>
	Die {name} behält sich vor, nach Beendigung dieser Vereinbarung oder nach Aussetzung oder Einstellung
	der Leistungen bei angemessenem Handeln die Bearbeitung von Transaktionen abzulehnen oder diese zu stornieren.
	Die {name} ist nicht verantwortlich für Verluste, die Ihnen dadurch entstehen, dass eine Transaktion
	nach Beendigung der Vereinbarung oder nach einer Aussetzung oder Einstellung der Leistungen nicht im
	Rahmen der Leistungen bearbeitet wird.
</p>

<h2>12. Ihre Beiträge</h2>
<p>
	Wenn Sie der {name} Feedback, Vorschläge, Ideen oder andere Materialien in Bezug auf die Anwendungen
	oder die erbrachten Leistungen oder über diese zusenden, erklären Sie sich damit einverstanden, dass
	die {name} diese Mitteilung unentgeltlich und uneingeschränkt nutzen, vervielfältigen, veröffentlichen,
	ändern, anpassen und an andere übermitteln darf, vorbehaltlich der Pflichten der {name} gemäß der Datenschutzerklärung.
</p>

<h2>13. Änderungen dieser AGB</h2>
<p>
	Die {name} behält sich vor, diese AGB aus geschäftlichen oder rechtlichen Gründen zu ändern, anzupassen
	oder abzuwandeln. Eine solche Änderung wird wirksam und für Sie verbindlich vierzehn (14) Tage, nachdem
	Ihnen die Änderung auf einem der folgenden Wege mitgeteilt wurde: per E-Mail oder durch Veröffentlichung
	einer Mitteilung in den Anwendungen. Nach Erhalt einer Mitteilung über eine Änderung dieser AGB sind
	Sie berechtigt, die Nutzung der Leistungen und/oder der Anwendungen sofort einzustellen und/oder Ihr
	Konto durch schriftliche Mitteilung an die {name} zu schließen; Ihre Haftung für Verbindlichkeiten auf
	einem Konto oder sonstige finanzielle, rechtliche oder andere Verpflichtungen, die vor der Schließung
	Ihres Kontos entstanden sind, bleibt davon unberührt.
</p>

<h2>14. Links zu anderen Websites</h2>
<p>
	Der Zugriff auf und die Nutzung der Anwendungen erfolgen auf Ihr eigenes Risiko. Die {name}
	sichert nicht zu und gewährleistet nicht, dass die Nutzung der Anwendungen oder daraus heruntergeladener
	Materialien keine Sachschäden verursacht, einschließlich, aber nicht beschränkt auf Datenverlust oder
	Infektion mit Computerviren.
</p>
<p>
	Einige Seiten der Anwendungen können auf Websites oder Anwendungen verlinken, die nicht von der
	{name} erstellt oder betrieben werden. Sie werden hiermit ausdrücklich darauf hingewiesen, dass beim
	Aufrufen anderer Websites oder Anwendungen über solche Links die Bedingungen, Vorteile und Datenschutzgarantien
	unserer Anwendungen nicht gelten und Sie sich mit den Anforderungen dieser unabhängig betriebenen Websites
	oder Anwendungen vertraut machen und diese einhalten müssen. Die
	{name} haftet in keiner Weise für den Inhalt, die Verfügbarkeit oder die Nutzung solcher verlinkten
	Websites, und Sie erklären sich damit einverstanden, dass Sie solche Links ausschließlich auf eigenes
	Risiko aufrufen.
</p>

<h2>15. Mitteilungen</h2>
<p>
	Soweit nicht ausdrücklich anders geregelt, sind Mitteilungen, die Sie der {name} im Zusammenhang mit
	diesen AGB machen müssen, schriftlich per E-Mail an
	<a href="mailto:{customerCareEmail}">{customerCareEmail}</a> oder per Post an Customer Operations,
	{name}, {postalAddress} zu richten.
</p>
<p>
	Soweit nicht ausdrücklich anders geregelt, kann die {name} Ihnen Mitteilungen im Zusammenhang mit dem
	Gegenstand dieser AGB per E-Mail oder durch Veröffentlichung einer Mitteilung in den Anwendungen machen.
</p>
<p>
	Mit Ihrer Einwilligung kann die {name} Sie von Zeit zu Zeit kontaktieren, um Sie über ihre Leistungen
	zu informieren, einschließlich neuer Produkte, Kampagnen und Aktionen. Weitere Informationen finden
	Sie in unserer Datenschutzerklärung.
</p>

<h2>16. Geistiges Eigentum</h2>
<p>
	Im Sinne dieser Vereinbarung bezeichnet „Rechte des geistigen Eigentums“ alle Urheberrechte,
	Patente, eingetragenen und nicht eingetragenen Marken, eingetragenen und nicht eingetragenen
	Designrechte, Datenbankrechte und Topografierechte sowie sonstige Rechte des geistigen Eigentums,
	alle Rechte, Ansprüche wegen Kennzeichenanmaßung (passing off) geltend zu machen, alle Rechte,
	Schutz für eines der vorgenannten Rechte zu beantragen, sowie alle sonstigen Schutzrechte
	ähnlicher Art oder mit gleicher oder ähnlicher Wirkung, die irgendwo auf der Welt bestehen.
</p>
<p>
	Sie dürfen die Anwendungen (und die daran bestehenden Rechte des geistigen Eigentums)
	ausschließlich zur Nutzung der Leistungen und gemäß dieser Vereinbarung herunterladen, nutzen,
	ansehen und anzeigen. Soweit nicht anders angegeben, stehen die Rechte des geistigen Eigentums an
	den Anwendungen und deren Inhalten der {name} oder ihren Lizenzgebern zu. Die Vervielfältigung, das
	Kopieren, die Änderung, Abwandlung oder Bearbeitung der Inhalte der Anwendungen ganz oder teilweise
	(einschließlich Grafiken oder Marken) in jeglicher Form ist ohne vorherige Zustimmung der
	{name} untersagt, mit Ausnahme dessen, was Sie mit Erlaubnis der {name} für den persönlichen, nicht
	kommerziellen Gebrauch ausdrucken oder herunterladen dürfen.
</p>
<p>
	Die {name} ist Inhaberin aller Rechte des geistigen Eigentums an der Bezeichnung „{company.website}“
	in jedem dazugehörigen Logo. Die {name} ist zudem Inhaberin aller Rechte des geistigen Eigentums an
	den Domainnamen www.{company.website} und ihren Unterseiten. Die {name} nimmt Domain-Grabbing (Cybersquatting)
	sehr ernst. Bitte melden Sie Verdachtsfälle an
	<a href="mailto:{customerCareEmail}">{customerCareEmail}</a>.
</p>

<h2>17. Aussetzung der Leistungen</h2>
<p>
	Bei einer Störung, einem Ausfall, einer Nichtverfügbarkeit, einem Fehler oder einer Fehlfunktion
	eines Produkts oder Systems, das im Zusammenhang mit den Anwendungen oder den Leistungen genutzt
	wird oder damit verbunden ist, oder bei einem tatsächlichen oder möglichen Sicherheitsrisiko ist
	die
	{name} berechtigt, ohne Haftung Ihnen gegenüber die betreffenden Leistungen oder den Zugang zu den Anwendungen
	oder zu Ihrem Konto vorübergehend für einen angemessenen Zeitraum auszusetzen, der zur Behebung, Bearbeitung
	oder Lösung des Problems erforderlich ist. Die {name} kann den Zugang zu den Anwendungen und/oder Ihrem
	Konto und/oder den Leistungen auch aussetzen, soweit dies für (dringende oder geplante) Wartungs- oder
	Aktualisierungsarbeiten erforderlich ist. Unbeschadet der Rechte der {name} nach Abschnitt 11 erklären
	Sie sich ferner damit einverstanden, dass Ihr Zugang zu den Anwendungen und/oder Ihrem Konto und/oder
	den Leistungen sofort ausgesetzt werden kann, wenn die
	{name} begründet annimmt, dass Sie die Anwendungen und/oder Leistungen (a) unter Verstoß gegen Gesetze,
	Regeln, Vorschriften oder Verordnungen; oder (b) im Zusammenhang mit rechtswidrigen, betrügerischen,
	anstößigen, gewalttätigen, unmoralischen oder unsittlichen Aktivitäten oder in einer Weise genutzt haben,
	die andere zu solchen Aktivitäten ermutigt, diese fördert, erleichtert oder anleitet; oder (c) unter
	Überschreitung der von der {name} jeweils festgelegten Anzahl- oder Wertgrenzen genutzt haben. Im Fall
	einer solchen Aussetzung kann die {name} den Zugang zu Ihrem Konto nach eigenem Ermessen wiederherstellen
	und die Erbringung der Leistungen wieder aufnehmen.
</p>

<h2>18. Höhere Gewalt</h2>
<p>
	Die {name} haftet nicht und verletzt ihre Pflichten aus dieser Vereinbarung nicht, wenn die Erfüllung
	ihrer Pflichten ganz oder teilweise ausbleibt aufgrund höherer Gewalt, Feuer, Handlungen von Regierungen,
	Staaten oder sonstigen Dritten, Krieg, Unruhen, Aufständen, Embargos, der Unmöglichkeit, gleich aus
	welchem Grund, mit Dritten zu kommunizieren, des Ausfalls eines Computers, Netzwerks oder Abrechnungssystems,
	des Ausfalls oder der Verzögerung eines Mobilfunknetzes, der Verhinderung oder Behinderung beim Bezug
	von Guthaben, Energie oder sonstigen Lieferungen, Arbeitskämpfen jeglicher Art, verspäteter oder fehlerhafter
	Zahlung durch eine Vertreterin bzw. einen Vertreter oder sonstiger Gründe (ob den vorgenannten ähnlich
	oder nicht), die außerhalb des Einflussbereichs der {name} liegen.
</p>

<h2>19. Sicherheit, Wartung und Verfügbarkeit</h2>
<p>
	Sie nehmen zur Kenntnis und akzeptieren, dass elektronische Kommunikation, das Internet,
	Telefonleitungen oder SMS-basierte Telekommunikationsmedien möglicherweise nicht sicher sind und
	Mitteilungen über solche Medien von Unbefugten abgefangen oder falsch zugestellt werden können.
	Daher kann die {name} die Vertraulichkeit von Mitteilungen über solche Medien nicht garantieren, wird
	jedoch (und wird dafür sorgen, dass ihre Dienstleister) angemessene Sicherheitsmaßnahmen zum Schutz
	dieser Kommunikationswege ergreifen.
</p>
<p>
	Von Zeit zu Zeit kann es aus Sicherheitsgründen, wegen (dringender oder geplanter) Wartung,
	Aktualisierungen oder aus anderen Gründen notwendig oder wünschenswert sein:
</p>
<ul>
	<li>
		bestimmte oder alle Anwendungen oder Leistungen für Sie nicht verfügbar zu machen; und/oder
	</li>
	<li>die Einführung neuer Leistungen zu verzögern; und/oder</li>
	<li>Ihr Passwort zu entziehen, zu ersetzen oder neu auszustellen; und/oder</li>
	<li>
		Authentifizierungsverfahren oder -prozesse für den Zugang zu den Anwendungen oder Leistungen zu
		ändern,
	</li>
</ul>
<p>wobei angemessene Anstrengungen unternommen werden, um Unannehmlichkeiten gering zu halten.</p>
<p>
	Sie nehmen zur Kenntnis und erklären sich damit einverstanden, dass solche Ereignisse eintreten
	können und die {name} in diesem Fall nicht haftet. Ändert die {name} die Authentifizierungsverfahren
	für den Zugang zu den Anwendungen oder den darin enthaltenen Leistungen, kann sie diese Verfahren ungeachtet
	sonstiger Bestimmungen dieser Vereinbarung einführen, indem sie Ihnen über die betreffenden Anwendungen
	entsprechende Anweisungen erteilt.
</p>

<h2>20. Vertretung und Abtretung</h2>
<p>
	Sie erklären, dass Sie diese Vereinbarung zu Ihrem eigenen Vorteil und nicht zugunsten einer
	anderen Person geschlossen haben und dass Sie Ihre Rechte oder Pflichten aus dieser Vereinbarung
	weder an Subunternehmer vergeben noch abtreten dürfen.
</p>

<h2>21. Haftungsbeschränkung</h2>
<p>
	Die {name} übernimmt keine Verantwortung für die Nutzung der Anwendungen und/oder Leistungen im Zusammenhang
	mit unbefugten, rechtswidrigen, betrügerischen, anstößigen, gewalttätigen, unmoralischen oder unsittlichen
	Aktivitäten. Vorbehaltlich Abschnitt 7 schließen die {name}, ihre Geschäftsführer:innen,
	Mitarbeitenden, leitenden Angestellten oder Vertreter:innen jede Haftung und Verantwortung für
	Verluste oder Schäden jeder Höhe und Art aus, die Ihnen oder Dritten aus oder im Zusammenhang mit
	Ihrer Nutzung der Anwendungen, Produkte oder Leistungen entstehen können (einschließlich, ohne
	Einschränkung, direkter, indirekter, beiläufiger, besonderer Schäden oder Folgeschäden,
	Schadensersatz mit Straf- oder Abschreckungscharakter sowie entgangener Einnahmen, Gelder, Daten
	oder Geschäftswerte). Dies schränkt unsere Haftung für Tod oder Körperverletzung infolge unserer
	Fahrlässigkeit oder für sonstige Fälle, in denen ein Haftungsausschluss rechtswidrig wäre, in
	keiner Weise ein.
</p>
<p>
	Die {name} haftet ausschließlich auf Ersatz des tatsächlichen Schadens, streng begrenzt auf den Betrag
	der Aufladung oder den sonstigen Wert, der für über die Anwendungen erbrachte Leistungen gezahlt wurde,
	und nur, wenn das Verschulden allein bei der {name} liegt. Ein Freistellungsanspruch gegen die {name}
	besteht nicht.
</p>
<p>
	Darüber hinaus übernimmt die {name} keine eigene, Dritt- oder Gehilfenhaftung dafür, dass Sie die hierin
	enthaltenen oder in Bezug genommenen Bedingungen oder die Bedingungen anderer verbundener und verlinkter,
	von Dritten unabhängig betriebener Websites nicht einhalten.
</p>
<p>
	Sie erklären sich damit einverstanden, dass die Anwendungen sowie die darüber bereitgestellten
	Leistungen und Inhalte „wie besehen“ zur Verfügung gestellt werden. Soweit gesetzlich zulässig,
	übernimmt die {name} keine Gewährleistung für die Nutzung und Verfügbarkeit der Anwendungen oder der
	darüber erbrachten Leistungen.
</p>

<h2>22. Anwendbares Recht</h2>
<p>
	Diese Vereinbarung, die Anwendungen und die Erbringung der Leistungen unterliegen dem Recht der
	Tschechischen Republik. Ergibt sich ein Anspruch oder eine Streitigkeit aus oder im Zusammenhang
	mit dieser Vereinbarung und/oder Ihrer Nutzung der Anwendungen oder von Leistungen, erklären Sie
	sich damit einverstanden, dass die Gerichte der Tschechischen Republik für alle solchen Ansprüche
	oder Streitigkeiten ausschließlich zuständig sind, unbeschadet Ihrer Rechte nach geltendem Recht.
</p>

<h2>23. Salvatorische Klausel</h2>
<p>
	Ist oder wird eine Bestimmung dieser Vereinbarung (oder ein Teil einer Bestimmung) zu irgendeinem
	Zeitpunkt rechtswidrig, ungültig oder nicht durchsetzbar, so berührt dies nicht die
	Rechtmäßigkeit, Gültigkeit oder Durchsetzbarkeit der übrigen Bestimmungen dieser Vereinbarung
	(einschließlich des übrigen Teils einer Bestimmung, von der nur ein Teil rechtswidrig, ungültig
	oder nicht durchsetzbar ist oder geworden ist).
</p>

<h2>24. Verzicht</h2>
<p>
	Der Verzicht auf die Geltendmachung eines Verstoßes gegen eine Bestimmung dieser Vereinbarung gilt
	nicht als Verzicht auf die Geltendmachung späterer Verstöße gegen dieselbe oder andere
	Bestimmungen, und eine Verzögerung oder Unterlassung der {name} bei der Ausübung eines Rechts, einer
	Befugnis oder eines Vorrechts gilt nicht als Verzicht auf die Geltendmachung eines Verstoßes durch Sie.
</p>

<h2>25. Kundenservice und Kontakt</h2>
<p>
	Wenn Sie Fragen zu dieser Vereinbarung oder Beschwerden haben oder Unterstützung bei den
	Anwendungen oder Leistungen benötigen, sind wir jederzeit für Sie da. Sie erreichen uns rund um
	die Uhr an 365 Tagen im Jahr über eine der folgenden Möglichkeiten.
</p>
<p>
	Verbraucher:innen können Streitigkeiten zudem an die zuständige Stelle für außergerichtliche
	Streitbeilegung richten: Česká obchodní inspekce, ADR-Abteilung, Gorazdova 1969/24, 120 00 Praha 2
	(<a href="https://adr.coi.gov.cz" rel="noopener">adr.coi.gov.cz</a>). Weitere Möglichkeiten finden
	Sie unter
	<a href="https://consumer-redress.ec.europa.eu" rel="noopener"
		>https://consumer-redress.ec.europa.eu</a
	>.
</p>
<p>
	Telefon: <a href="tel:{phone.e164}">{phone.display}</a><br />
	E-Mail: <a href="mailto:{company.email}">{company.email}</a>
</p>
