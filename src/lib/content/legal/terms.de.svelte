<script lang="ts">
	import { company } from '#lib/content/company.ts';
	import { m } from '#lib/paraglide/messages.js';

	const name = company.legalName;
	const postalAddress = `${company.street}, ${company.postalCode} ${company.city}, ${company.country}`;
</script>

{#snippet address()}
	{name}<br />
	{company.street}<br />
	{company.postalCode}
	{company.city}, {company.country}<br />
	E-Mail: <a href="mailto:{company.email}">{company.email}</a>
{/snippet}

<p>{m.legal_updated({ date: '1. Dezember 2026' })}</p>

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
	Bitte lesen Sie diese AGB sorgfältig, bevor Sie auf die Leistungen und Anwendungen zugreifen oder
	sie nutzen. Wir empfehlen Ihnen, ein Exemplar dieser AGB für Ihre Unterlagen auszudrucken.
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
	„uns“), betrieben, und die Leistungen werden von ihr erbracht. Die {name} ist eine in der Tschechischen
	Republik gegründete Gesellschaft mit der Identifikationsnummer (IČO) {company.companyId} und Sitz in
	{postalAddress}.
</p>
<p>Sie erreichen die {name} über die in Abschnitt 25 genannten Kontaktdaten.</p>
<p>Sämtliche Korrespondenz an die {name} ist an folgende Adresse zu richten: {postalAddress}.</p>
<p>
	{@render address()}<br />
	Identifikationsnummer (IČO): {company.companyId}<br />
	Handelsregister: {company.registerNumber}<br />
	Registergericht: {company.registerCourt}
</p>

<h2>3. Registrierung</h2>
<p>
	Um die Leistungen zu nutzen, können Sie ein Konto registrieren. Dazu senden Sie uns die
	erforderlichen Angaben über das Registrierungsformular auf unserer Website. Nach der Registrierung
	erhalten Sie ein Konto. Bei der Registrierung können Sie personenbezogene Daten angeben, darunter
	Ihre E-Mail-Adresse oder Telefonnummer sowie Finanzinformationen. Nach der ersten Anmeldung
	sollten Sie ein Passwort für Ihr Konto festlegen.
</p>
<p>
	Alle Daten, die Sie uns als Kund:in zur Verfügung stellen, werden gemäß unserer
	Datenschutzerklärung behandelt.
</p>
<p>
	Sie sichern zu, dass die bei der Registrierung gemachten Angaben wahrheitsgemäß, richtig und
	vollständig sind. Es liegt in Ihrer Verantwortung, uns über Änderungen dieser Angaben zu
	informieren. Sie sind allein verantwortlich für alle Aktivitäten, die unter Verwendung Ihrer
	E-Mail-Adresse, Telefonnummer und/oder Ihres Passworts („Zugangsdaten“) im Zusammenhang mit Ihrem
	Konto erfolgen, einschließlich einer unbefugten Nutzung Ihres Kontos oder eines Zahlungsmittels.
	Sie dürfen Ihr Passwort weder direkt noch indirekt an Dritte weitergeben. Es liegt in Ihrer
	Verantwortung, Ihr Passwort zu schützen. Sie müssen uns unverzüglich über die Kontaktdaten in
	Abschnitt 25 benachrichtigen, wenn Sie von einer unbefugten Nutzung Ihrer Zugangsdaten erfahren.
</p>
<p>Zugangsdaten dürfen nur von einer einzelnen Person genutzt werden und sind nicht übertragbar.</p>
<p>
	Bitte beachten Sie, dass Ihre Zugangsdaten nur in der dafür vorgesehenen Anwendung verwendet
	werden können. Für die Nutzung der Leistungen in der Anwendung gelten diese AGB.
</p>
<p>
	Wenn Sie Mitarbeiter:in eines Unternehmens oder einer anderen Organisation sind oder im Namen
	eines Unternehmens oder einer Organisation handeln, müssen Sie berechtigt sein, diese AGB im Namen
	dieses Arbeitgebers, Unternehmens oder dieser Organisation zu akzeptieren.
</p>

<h2>4. Ihre Daten</h2>
<p>
	Die {name} erfüllt alle ihre Pflichten nach dem anwendbaren Datenschutzrecht in Bezug auf die Daten
	über Sie, die sich in ihrem Besitz befinden. Daten, die wir im Rahmen der Leistungen erheben, werden
	gemäß unserer Datenschutzerklärung behandelt, die beschreibt, wie wir die von Ihnen bereitgestellten
	Informationen verwenden und schützen. Wir empfehlen Ihnen, die Datenschutzerklärung sorgfältig zu lesen.
</p>

<h2>5. Nutzung der Leistungen und Kosten</h2>
<p>
	Sie verpflichten sich, die Anwendungen und Leistungen ausschließlich gemäß diesen AGB zu nutzen
	und das anwendbare Recht sowie die Bestimmungen dieser AGB einzuhalten.
</p>
<p>
	Sie dürfen die Anwendungen oder Leistungen nicht nutzen: (i) unter Verstoß gegen Gesetze,
	Vorschriften oder Verordnungen; (ii) im Zusammenhang mit rechtswidrigen, betrügerischen,
	anstößigen, gewalttätigen, unmoralischen oder unsittlichen Aktivitäten; oder (iii) in einer Weise,
	die andere zu rechtswidrigen, betrügerischen, anstößigen, gewalttätigen, unmoralischen oder
	unsittlichen Aktivitäten ermutigt, sie fördert, erleichtert oder anleitet. Die {name} erbringt die Leistungen
	nur in Bezug auf die Mobilfunkbetreiber und anderen Dienstanbieter, die in den Anwendungen verfügbar
	sind (Änderungen und Verfügbarkeit vorbehalten).
</p>
<p>
	Sie müssen im Zusammenhang mit den Leistungen oder Anwendungen bestimmte Angaben machen (z. B. die
	Mobilfunknummer oder E-Mail-Adresse der Empfänger:in). Es liegt in Ihrer Verantwortung, diese
	Angaben korrekt einzugeben. Bei Aufladungen und Gutscheinen wählen Sie anschließend den Betrag der
	Aufladung, die zugestellt werden soll, bzw. den Wert des Gutscheins, den Sie kaufen möchten.
</p>
<p>
	Der Gesamtbetrag (einschließlich aller anwendbaren Steuern und Gebühren), den Sie zahlen müssen,
	wird in den Anwendungen deutlich angezeigt, bevor Sie Ihre Transaktion bestätigen. Ob Sie die
	Transaktion an dieser Stelle fortsetzen, ist allein Ihre Entscheidung. Bei Aufladungen und
	Gutscheinen richten sich die Kosten nach dem Betrag der Aufladung, den Sie senden möchten, bzw.
	nach dem Wert des Gutscheins, den Sie kaufen möchten, entsprechend den in den Anwendungen
	angezeigten Stückelungen. Wird die gekaufte Aufladung in einer anderen Währung als der Währung
	Ihres gewählten Zahlungsmittels gutgeschrieben, unterliegt der Zahlungsbetrag dem am Zahlungstag
	geltenden Wechselkurs, und es wird eine Umrechnungsgebühr für das Guthaben erhoben. Für Produkte,
	die Sie über die Anwendungen kaufen, kann außerdem eine Gebühr für die sichere Online-Abwicklung
	anfallen.
</p>
<p>
	Die {name} erbringt die Leistungen nach erfolgreicher Zahlung durch Sie. Gelegentlich kann es zu einer
	kurzen Verzögerung kommen, bis der jeweilige Dritte das Produkt an die Empfänger:in liefert. Sofern
	Kontaktdaten angegeben wurden, senden wir Ihnen eine Bestätigung per E-Mail oder SMS mit den Einzelheiten
	der Leistungen, sobald Ihre Transaktion erfolgreich abgeschlossen ist. Bei Aufladungen oder Gutscheinen
	erkennen Sie an, dass die {name} lediglich auf Ihre Anweisung hin die Aufladung oder den Gutschein versendet
	und dass der jeweilige Dritte gegenüber Ihnen und gegebenenfalls der Empfänger:in allein für die Erbringung
	der mit der Aufladung oder dem Gutschein verbundenen Leistungen haftet. Eine versendete Aufladung oder
	ein versendeter Gutschein kann sofort genutzt werden und kann daher weder erstattet noch rückgängig
	gemacht werden. Damit Produkte nicht an eine falsche Telefonnummer oder E-Mail-Adresse geliefert werden,
	bittet die {name} Sie gegebenenfalls, die eingegebenen Empfängerdaten zu bestätigen.
</p>
<p>
	Sie erkennen an, dass Sie das Recht verlieren, die Leistungen zu stornieren, sobald die {name} sie vollständig
	erbracht hat. Bitte beachten Sie, dass die Anwendungen die Anzahl und den Wert der Produkte begrenzen,
	die gekauft oder empfangen werden können, auch innerhalb bestimmter Zeiträume (z. B. täglich, wöchentlich,
	monatlich). Weitere Beschränkungen und Ausschlüsse in Bezug auf die Nutzung der Anwendungen und den
	Kauf von Produkten können von Zeit zu Zeit gelten.
</p>

<h2>6. Ihre Anweisungen</h2>
<p>
	Sie stellen sicher, dass alle Anweisungen, die Sie der {name} über die Anwendung erteilen, richtig,
	vollständig und wahr sind. Insbesondere muss die Mobilfunknummer oder E-Mail-Adresse, der eine Aufladung
	gutgeschrieben werden soll, korrekt angegeben werden. Sie stellen sicher, dass alle Anweisungen, die
	Ihnen zur Bestätigung angezeigt werden, korrekt, richtig und wahr sind. Alle bestätigten Anweisungen
	sind endgültig und für Sie verbindlich. Die {name} und/oder ihre Dienstleister übernehmen keine Haftung
	oder Folgen für unrichtige, ungenaue oder falsche Angaben, die Sie machen. Sie allein tragen die Folgen,
	wenn Sie keine korrekten, richtigen und wahren Angaben machen oder solche unrichtigen Angaben nicht
	vor der endgültigen Bestätigung berichtigen.
</p>

<h2>7. Zahlungen mit Ihrem gewählten Zahlungsmittel</h2>
<p>
	Sie können über die Leistungen der {name} beliebige Beträge mit den jeweils in der Anwendung verfügbaren
	Zahlungsmitteln einzahlen. Jede Zahlung muss vom Konto des registrierten Unternehmens erfolgen.
</p>
<p>
	Nach Eingang einer ordnungsgemäßen und vollständigen Anfrage für Leistungen belastet die {name} den
	Betrag Ihrem Guthaben und leitet eine elektronische Anfrage an den jeweiligen Drittanbieter (z. B. Mobilfunkbetreiber
	oder Herausgeber des Gutscheins) weiter, damit dieser die Produkte in Höhe des übermittelten Betrags
	zugunsten der von Ihnen benannten Empfänger:in bereitstellt.
</p>
<p>
	Sie ermächtigen die {name}, jede Anweisung zur Belastung des Betrags einer von Ihnen über die
	Anwendung aufgegebenen Bestellung auszuführen, die unter Verwendung Ihres Passworts und/oder eines
	anderen Authentifizierungs- oder Identitätsprüfungsverfahrens übermittelt wurde, das im
	Zusammenhang mit den Anwendungen verwendet werden muss. Die {name} ist nicht verpflichtet, zusätzliche
	Authentifizierungs- oder Identitätsprüfungen durchzuführen, außer solchen, die gesetzlich vorgeschrieben
	sind oder die die {name} für angemessen und ausreichend hält, um Betrug oder Geldwäsche zu verhindern,
	die Sicherheit und ordnungsgemäße Nutzung der Anwendungen zu gewährleisten und interne Richtlinien einzuhalten.
	Alle Belastungen nach erfolgreicher Authentifizierung oder Identitätsprüfung liegen allein in Ihrer
	Verantwortung und Haftung.
</p>
<p>
	Die {name} haftet für die Nichtausführung oder fehlerhafte Ausführung von Leistungen, die über die Anwendungen
	gekauft wurden, sofern Sie diese AGB einhalten, die Anwendung gemäß den Anweisungen der
	{name} ordnungsgemäß nutzen und keine Falschdarstellung, kein Betrug und keine Fahrlässigkeit Ihrerseits
	vorliegt. Eine solche Haftung ist streng auf den Betrag der nicht ausgeführten oder fehlerhaften Leistungen
	beschränkt.
</p>

<h2>8. Aktionen</h2>
<p>
	Von Zeit zu Zeit führen die {name} oder Partner-Dienstanbieter Aktionen in der Anwendung durch. Für
	diese Aktionen gelten zusätzliche Bedingungen, die (einschließlich des Enddatums der jeweiligen Aktion)
	in der Anwendung deutlich angezeigt werden. Die {name} ist nicht für Aktionen von Partner-Dienstanbietern
	verantwortlich. Bevor Sie eine solche Aktion in Anspruch nehmen und sich auf deren Bedingungen verlassen,
	müssen Sie sich direkt beim jeweiligen Dienstanbieter informieren. Sie nehmen Aktionen in gutem Glauben
	in Anspruch und missbrauchen keine Ihnen zur Verfügung gestellten Aktionscodes.
</p>

<h2>9. Ihre Pflichten</h2>
<p>
	Die für den Zugang zu den Anwendungen erforderliche Ausstattung und Geräte stellen Sie auf eigene
	Kosten bereit und warten sie. Wenn Sie über ein Mobilgerät auf die Anwendungen zugreifen, kann Ihr
	Mobilfunkanbieter Ihnen Kosten für den Internetzugang auf Ihrem Gerät berechnen.
</p>
<p>
	Die {name} behält sich vor, die Anforderungen an Ausstattung und Software zu ändern, soweit dies erforderlich
	ist, um die Erbringung der Leistungen über die Anwendung fortzusetzen oder zu verbessern.
</p>
<p>
	Sie erkennen an, dass die Einhaltung dieser AGB dazu dient, das Risiko einer unbefugten Nutzung
	der Anwendungen und von Schäden für Sie, die {name} oder Dritte zu minimieren, und dass Sie diese AGB
	daher strikt einhalten müssen. Soweit gesetzlich zulässig, haften Sie für alle Verbindlichkeiten, Verluste,
	Kosten oder Schäden, die der {name} oder Dritten dadurch entstehen, dass Sie diese AGB nicht einhalten.
</p>

<h2>10. Leistungen Dritter</h2>
<p>
	Die {name} prüft weder die Richtigkeit oder Vollständigkeit der Informationen noch die Eignung oder
	Qualität der von Dritten angebotenen Produkte und Leistungen. Für alle über die Leistungen gekauften
	Gutscheine gelten eigene Bedingungen, einschließlich Ablaufdaten und sonstiger Einschränkungen und Anforderungen.
	Die {name} empfiehlt Ihnen, sich vor dem Kauf von Gutscheinen über die Leistungen mit diesen Bedingungen
	vertraut zu machen. Bevor Sie sich auf Informationen Dritter verlassen oder eine Transaktion in Bezug
	auf die in den Anwendungen genannten Produkte und Leistungen Dritter eingehen, müssen Sie sich direkt
	beim jeweiligen Drittanbieter informieren. Die Dienstanbieter sind für alle Aspekte ihrer Produkte vollständig
	verantwortlich.
</p>

<h2>11. Einstellung der Leistungen</h2>
<p>
	Diese AGB gelten für jedes Produkt, das Sie über die Anwendungen kaufen. Die {name} kann Ihr Konto deaktivieren
	und die Nutzung der Anwendungen und/oder der darüber erbrachten Leistungen aussetzen oder einstellen:
</p>
<ul>
	<li>(i) nach angemessener vorheriger Mitteilung an Sie;</li>
	<li>
		(ii) sofort, wenn Sie gegen diese AGB verstoßen oder die {name} begründet annimmt, dass Sie gegen
		diese AGB verstoßen;
	</li>
	<li>
		(iii) sofort bei Ihrer Insolvenz oder Zahlungsunfähigkeit, unabhängig davon, ob ein förmlicher
		Antrag gestellt wurde, oder bei sonstiger Vertragsunfähigkeit. Die {name} behält sich vor, unter diesen
		Umständen im gesetzlichen Rahmen Inkassomaßnahmen einzuleiten;
	</li>
	<li>
		(iv) sofort, wenn die {name} begründet annimmt, dass Sie die Anwendungen und/oder Leistungen (a) unter
		Verstoß gegen Gesetze, Vorschriften oder Verordnungen; oder (b) im Zusammenhang mit rechtswidrigen,
		betrügerischen, anstößigen, gewalttätigen, unmoralischen oder unsittlichen Aktivitäten oder in einer
		Weise, die andere dazu ermutigt, sie fördert, erleichtert oder anleitet; oder (c) unter Überschreitung
		der von der {name} jeweils festgelegten Anzahl- oder Wertgrenzen genutzt haben.
	</li>
</ul>
<p>
	Diese AGB haben keine Mindest- oder feste Laufzeit und bleiben für Sie verbindlich, solange Sie
	ein Konto bei der {name} haben. Sie können die Nutzung der Anwendungen oder Leistungen jederzeit ohne
	Angabe von Gründen einstellen und/oder Ihr Konto schließen, indem Sie die {name} schriftlich darüber
	informieren. Ihre Haftung für offene Verbindlichkeiten auf einem Konto oder sonstige Verbindlichkeiten
	vor dem Kündigungsdatum bleibt davon unberührt.
</p>
<p>
	Die {name} behält sich vor, nach Beendigung dieser Vereinbarung oder nach Aussetzung oder Einstellung
	der Leistungen nach billigem Ermessen die Bearbeitung von Transaktionen abzulehnen oder diese zu stornieren.
	Die {name} haftet nicht für Verluste, die Ihnen dadurch entstehen, dass eine Transaktion nach Beendigung
	der Vereinbarung oder nach Aussetzung oder Einstellung der Leistungen nicht im Rahmen der Leistungen
	bearbeitet wird.
</p>

<h2>12. Ihre Beiträge</h2>
<p>
	Wenn Sie der {name} Feedback, Vorschläge, Ideen oder sonstige Materialien in Bezug auf die Anwendungen
	oder die erbrachten Leistungen oder über diese übermitteln, erklären Sie sich damit einverstanden, dass
	die {name} diese Mitteilungen unentgeltlich und uneingeschränkt nutzen, vervielfältigen, veröffentlichen,
	ändern, anpassen und an Dritte weitergeben darf, vorbehaltlich der Pflichten der
	{name} nach der Datenschutzerklärung.
</p>

<h2>13. Änderungen dieser AGB</h2>
<p>
	Die {name} behält sich vor, diese AGB aus geschäftlichen oder rechtlichen Gründen zu ändern, anzupassen
	oder abzuwandeln. Jede solche Änderung wird vierzehn (14) Tage, nachdem Ihnen die Änderung per E-Mail
	oder durch eine Mitteilung in den Anwendungen bekanntgegeben wurde, wirksam und für Sie verbindlich.
	Nach Erhalt einer Mitteilung über eine Änderung dieser AGB sind Sie berechtigt, die Nutzung der Leistungen
	und/oder Anwendungen sofort einzustellen und/oder Ihr Konto durch schriftliche Mitteilung an die {name}
	zu schließen. Ihre Haftung für Verbindlichkeiten auf einem Konto oder sonstige finanzielle, rechtliche
	oder andere Verpflichtungen, die vor der Schließung Ihres Kontos entstanden sind, bleibt davon unberührt.
</p>

<h2>14. Links zu anderen Websites</h2>
<p>
	Der Zugang zu den Anwendungen und deren Nutzung erfolgen auf Ihr eigenes Risiko. Die {name} sichert
	nicht zu und gewährleistet nicht, dass die Nutzung der Anwendungen oder daraus heruntergeladener Materialien
	keine Sachschäden verursacht, einschließlich, aber nicht beschränkt auf Datenverlust oder Virenbefall.
</p>
<p>
	Einige Seiten der Anwendungen können auf Websites oder Anwendungen verlinken, die nicht von der
	{name} erstellt oder betrieben werden. Sie werden hiermit ausdrücklich darauf hingewiesen, dass beim
	Aufrufen anderer Websites oder Anwendungen über solche Links die Bedingungen, Vorteile und Datenschutzgarantien
	unserer Anwendungen nicht gelten und Sie sich selbst mit den Anforderungen dieser unabhängig betriebenen
	Websites oder Anwendungen vertraut machen und diese einhalten müssen. Die {name} haftet in keiner Weise
	für Inhalt, Verfügbarkeit oder Nutzung solcher verlinkten Websites, und Sie erklären sich damit einverstanden,
	dass Sie solche Links ausschließlich auf eigenes Risiko aufrufen.
</p>

<h2>15. Mitteilungen</h2>
<p>
	Soweit nicht ausdrücklich anders bestimmt, sind Mitteilungen, die Sie der {name} im Zusammenhang mit
	diesen AGB machen müssen, schriftlich per E-Mail an
	<a href="mailto:{company.email}">{company.email}</a> oder per Post an {name}, {postalAddress} zu richten.
</p>
<p>
	Soweit nicht ausdrücklich anders bestimmt, kann die {name} Ihnen Mitteilungen im Zusammenhang mit dem
	Gegenstand dieser AGB per E-Mail oder durch eine Mitteilung in den Anwendungen machen.
</p>
<p>
	Mit Ihrer Erlaubnis kann die {name} Sie von Zeit zu Zeit kontaktieren, um Sie über die Leistungen der
	{name}, einschließlich neuer Produkte, Kampagnen und Aktionen, auf dem Laufenden zu halten.
	Weitere Informationen finden Sie in unserer Datenschutzerklärung.
</p>

<h2>16. Geistiges Eigentum</h2>
<p>
	Im Sinne dieser Vereinbarung bezeichnet „Rechte des geistigen Eigentums“ alle Urheberrechte,
	Patente, eingetragenen und nicht eingetragenen Marken, eingetragenen und nicht eingetragenen
	Designrechte, Datenbankrechte und Topografierechte sowie sonstigen Rechte des geistigen Eigentums,
	alle Rechte, wegen Kennzeichenanmaßung (passing off) vorzugehen, alle Rechte, Schutz für eines der
	vorgenannten Rechte zu beantragen, und alle sonstigen Schutzformen ähnlicher Art oder mit gleicher
	oder ähnlicher Wirkung, die irgendwo auf der Welt bestehen können.
</p>
<p>
	Sie dürfen die Anwendungen (und die darin bestehenden Rechte des geistigen Eigentums)
	ausschließlich zur Nutzung der Leistungen und gemäß dieser Vereinbarung herunterladen, nutzen,
	ansehen und anzeigen. Soweit nicht anders angegeben, stehen die Rechte des geistigen Eigentums an
	den Anwendungen und deren Inhalte der {name} oder ihren Lizenzgebern zu. Die Vervielfältigung, das Kopieren,
	Ändern, Abwandeln oder Anpassen der Inhalte der Anwendungen (einschließlich Grafiken oder Marken), ganz
	oder teilweise, in jeglicher Form ist ohne vorherige Zustimmung der {name} untersagt, ausgenommen Inhalte,
	die Sie mit Erlaubnis der {name} für den persönlichen, nicht kommerziellen Gebrauch ausdrucken oder
	herunterladen dürfen.
</p>
<p>
	Die {name} ist Inhaberin aller Rechte des geistigen Eigentums an der Bezeichnung „{company.website}“
	und an jedem zugehörigen Logo. Die {name} ist außerdem Inhaberin aller Rechte des geistigen Eigentums
	an der Domain www.{company.website} und ihren Unterseiten. Die {name} nimmt Domain-Grabbing (Cybersquatting)
	sehr ernst. Bitte melden Sie Verdachtsfälle an
	<a href="mailto:{company.email}">{company.email}</a>.
</p>

<h2>17. Aussetzung der Leistungen</h2>
<p>
	Bei Störungen, Ausfällen, Nichtverfügbarkeit, Fehlern oder Fehlfunktionen eines Produkts oder
	Systems, das im Zusammenhang mit den Anwendungen oder Leistungen verwendet wird oder damit
	verbunden ist, oder bei einem tatsächlichen oder möglichen Sicherheitsrisiko ist die {name} berechtigt,
	ohne Haftung Ihnen gegenüber die betreffenden Leistungen oder den Zugang zu den Anwendungen oder Ihrem
	Konto vorübergehend für einen angemessenen Zeitraum auszusetzen, der zur Behebung, Bearbeitung oder
	Lösung des Problems erforderlich ist. Die {name} kann den Zugang zu den Anwendungen und/oder Ihrem Konto
	und/oder den Leistungen auch für (geplante oder dringende) Wartungs- oder Aktualisierungsarbeiten aussetzen.
	Unbeschadet der Rechte der {name} nach Abschnitt 11 erkennen Sie ferner an, dass Ihr Zugang zu den Anwendungen
	und/oder Ihrem Konto und/oder den Leistungen sofort ausgesetzt werden kann, wenn die {name} begründet
	annimmt, dass Sie die Anwendungen und/oder Leistungen (a) unter Verstoß gegen Gesetze, Vorschriften
	oder Verordnungen; oder (b) im Zusammenhang mit rechtswidrigen, betrügerischen, anstößigen, gewalttätigen,
	unmoralischen oder unsittlichen Aktivitäten oder in einer Weise, die andere dazu ermutigt, sie fördert,
	erleichtert oder anleitet; oder (c) unter Überschreitung der von der {name} jeweils festgelegten Anzahl-
	oder Wertgrenzen genutzt haben. Im Fall einer solchen Aussetzung kann die {name} nach eigenem Ermessen
	den Zugang zu Ihrem Konto wiederherstellen und die Leistungen für Sie wieder aufnehmen.
</p>

<h2>18. Höhere Gewalt</h2>
<p>
	Die {name} haftet nicht und verletzt ihre Pflichten aus dieser Vereinbarung nicht, wenn die Erfüllung
	ihrer Aufgaben und Pflichten ganz oder teilweise ausbleibt aufgrund von Naturereignissen, Feuer, Handlungen
	von Regierungen, Staaten oder sonstigen Dritten, Krieg, inneren Unruhen, Aufständen, Embargos, der Unmöglichkeit,
	mit Dritten zu kommunizieren (aus welchem Grund auch immer), dem Ausfall eines Computers, Netzwerks
	oder Abwicklungssystems, Ausfällen oder Verzögerungen in einem Mobilfunknetz, der Verhinderung oder
	Behinderung beim Bezug von Guthaben, Energie oder sonstigen Versorgungsleistungen, Arbeitskämpfen jeglicher
	Art, verspäteten oder fehlerhaften Zahlungen durch Vermittler oder aus sonstigen Gründen (ob den vorgenannten
	ähnlich oder nicht), die außerhalb der Kontrolle der {name} liegen.
</p>

<h2>19. Sicherheit, Wartung und Verfügbarkeit</h2>
<p>
	Sie erkennen an und akzeptieren, dass elektronische Kommunikation, das Internet, Telefonleitungen
	oder SMS-basierte Telekommunikationsmedien möglicherweise nicht sicher sind und Mitteilungen über
	solche Medien von Unbefugten abgefangen oder fehlerhaft zugestellt werden können. Daher kann die
	{name} die Vertraulichkeit von Mitteilungen über solche Medien nicht garantieren, wird jedoch (und stellt
	sicher, dass ihre Dienstleister dies tun) angemessene Sicherheitsmaßnahmen zum Schutz dieser Kommunikationswege
	treffen.
</p>
<p>
	Von Zeit zu Zeit kann es aus Sicherheitsgründen, wegen (geplanter oder dringender) Wartung,
	Aktualisierungen oder aus anderen Gründen notwendig oder wünschenswert sein:
</p>
<ul>
	<li>
		einzelne oder alle Anwendungen oder Leistungen für Sie nicht verfügbar zu machen; und/oder
	</li>
	<li>die Einführung neuer Leistungen zu verzögern; und/oder</li>
	<li>Ihr Passwort zu sperren, zu ersetzen oder neu auszustellen; und/oder</li>
	<li>Authentifizierungsverfahren für den Zugang zu den Anwendungen oder Leistungen zu ändern,</li>
</ul>
<p>
	wobei wir uns in angemessener Weise bemühen, Unannehmlichkeiten so gering wie möglich zu halten.
</p>
<p>
	Sie erkennen an, dass diese Ereignisse eintreten können und die {name} dafür nicht haftet. Ändert die
	{name} die Authentifizierungsverfahren für den Zugang zu den Anwendungen oder den darin enthaltenen
	Leistungen, kann sie diese Verfahren ungeachtet anderer Bestimmungen dieser Vereinbarung durch Anweisungen
	an Sie über die betreffenden Anwendungen einführen.
</p>

<h2>20. Vertretung und Abtretung</h2>
<p>
	Sie erklären, dass Sie diese Vereinbarung zu Ihrem eigenen Nutzen und nicht zugunsten einer
	anderen Person abgeschlossen haben, und dass Sie Ihre Rechte oder Pflichten aus dieser
	Vereinbarung weder an Subunternehmer vergeben noch abtreten dürfen.
</p>

<h2>21. Haftungsbeschränkung</h2>
<p>
	Die {name} übernimmt keine Verantwortung für die Nutzung der Anwendungen und/oder Leistungen im Zusammenhang
	mit unbefugten, rechtswidrigen, betrügerischen, anstößigen, gewalttätigen, unmoralischen oder unsittlichen
	Aktivitäten. Vorbehaltlich Abschnitt 7 schließen die {name}, ihre Geschäftsführer:innen,
	Mitarbeiter:innen, Organe oder Vertreter:innen jede Haftung und Verantwortung für Verluste oder
	Schäden jeglicher Art und Höhe aus, die Ihnen oder Dritten aus oder im Zusammenhang mit Ihrer
	Nutzung der Anwendungen, Produkte oder Leistungen entstehen können (einschließlich, aber nicht
	beschränkt auf unmittelbare, mittelbare, zufällige, besondere, Folge-, exemplarische oder
	Strafschäden sowie entgangene Einnahmen, Gelder, Daten oder Geschäftswerte). Unsere Haftung für
	Tod oder Körperverletzung infolge unserer Fahrlässigkeit oder für sonstige Fälle, in denen ein
	Haftungsausschluss gesetzlich unzulässig wäre, bleibt davon unberührt.
</p>
<p>
	Die {name} leistet keinen anderen Schadenersatz als den Ersatz des tatsächlichen Schadens, streng begrenzt
	auf den Betrag der Aufladung oder sonstigen Wert, der für über die Anwendungen erbrachte Leistungen
	gezahlt wurde, und nur, wenn das Verschulden allein bei der {name} liegt. Ihnen steht gegenüber der
	{name} kein Anspruch auf Freistellung zu.
</p>
<p>
	Darüber hinaus übernimmt die {name} keine eigene, fremde oder stellvertretende Haftung dafür, dass Sie
	die hierin enthaltenen oder in Bezug genommenen Bedingungen oder die Bedingungen anderer verbundener
	und verlinkter, von Dritten unabhängig betriebener Websites nicht einhalten.
</p>
<p>
	Sie erkennen an, dass die Anwendungen sowie die darüber bereitgestellten Leistungen und Inhalte
	„wie besehen“ bereitgestellt werden. Soweit gesetzlich zulässig, übernimmt die {name} keine Gewährleistung
	für die Nutzung und Verfügbarkeit der Anwendungen oder der darüber erbrachten Leistungen.
</p>

<h2>22. Anwendbares Recht</h2>
<p>
	Diese Vereinbarung, die Anwendungen und die Erbringung der Leistungen unterliegen dem Recht der
	Tschechischen Republik. Für alle Ansprüche oder Streitigkeiten aus oder im Zusammenhang mit dieser
	Vereinbarung und/oder Ihrer Nutzung der Anwendungen oder Leistungen sind ausschließlich die
	Gerichte der Tschechischen Republik zuständig, unbeschadet Ihrer Rechte nach geltendem Recht.
</p>

<h2>23. Salvatorische Klausel</h2>
<p>
	Ist oder wird eine Bestimmung dieser Vereinbarung (oder ein Teil davon) rechtswidrig, unwirksam
	oder nicht durchsetzbar, berührt dies nicht die Rechtmäßigkeit, Wirksamkeit oder Durchsetzbarkeit
	der übrigen Vereinbarung (einschließlich des übrigen Teils einer Bestimmung, wenn nur ein Teil
	davon rechtswidrig, unwirksam oder nicht durchsetzbar ist oder geworden ist).
</p>

<h2>24. Verzicht</h2>
<p>
	Der Verzicht auf die Geltendmachung eines Verstoßes gegen eine Bestimmung dieser Vereinbarung gilt
	nicht als Verzicht auf die Geltendmachung späterer Verstöße gegen dieselbe oder andere
	Bestimmungen. Ebenso gilt eine Verzögerung oder Unterlassung der {name} bei der Ausübung eines Rechts,
	einer Befugnis oder eines Vorrechts nicht als Verzicht auf die Geltendmachung eines Verstoßes durch
	Sie.
</p>

<h2>25. Kundenservice und Kontakt</h2>
<p>
	Wenn Sie Fragen zu dieser Vereinbarung oder Beschwerden haben oder Unterstützung bei den
	Anwendungen oder Leistungen benötigen, helfen wir Ihnen gerne. Sie erreichen uns über die
	folgenden Kontaktdaten.
</p>
<p>{@render address()}</p>
