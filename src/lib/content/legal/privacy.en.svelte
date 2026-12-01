<script lang="ts">
	import { company } from '#lib/content/company.ts';
	import { m } from '#lib/paraglide/messages.js';
</script>

{#snippet address()}
	{company.legalName}<br />
	{company.street}<br />
	{company.postalCode}
	{company.city}, Czech Republic<br />
	Email: <a href="mailto:{company.email}">{company.email}</a>
{/snippet}

<p>{m.legal_updated({ date: '1 December 2026' })}</p>

<h2>1. Introduction</h2>
<p>
	{company.legalName} is a wholesale provider of mobile top-ups and prepaid vouchers for businesses. You
	can use the products we mediate through our platform and our website {company.website} (our “Website”).
	In order for you to use our services, we need to process certain personal data about you. The protection
	of your data and the transparency of our data processing are very important to us. This document describes
	the data processing activities we conduct so that you can use our services in the usual quality.
</p>
<p><strong>Controller</strong><br />{@render address()}</p>

<h2>2. Data we process</h2>
<p>We use the following data:</p>
<ul>
	<li>Your first and last name.</li>
	<li>Your mobile phone number.</li>
	<li>Your email address.</li>
	<li>
		Your order information (including the type and quantity of the ordered product, order time, and
		payment method used).
	</li>
	<li>Your IP address.</li>
</ul>
<p>
	The data entered by you for the payment of the ordered products (e.g., credit card or account
	information) is processed exclusively by our respective payment service provider, and we do not
	have access to it.
</p>

<h2>3. Contact and sign-up forms</h2>
<p>
	When you send us a message through the contact form or request onboarding through the sign-up form
	on our Website, we process the data you enter: your name, work email address, company name,
	company turnover, your message and, if you provide it, your phone number. We use this data only to
	answer your request and, for sign-up requests, to prepare your onboarding. The legal basis is your
	consent, which you give when you submit the form.
</p>
<p>
	Your submission is sent by email to our company inbox through our email service provider. It is
	not stored on the Website itself.
</p>

<h2>4. Processors</h2>
<p>
	Even when we engage a data processor, we remain responsible for the protection of your data. We
	only use data processors outside the European Union if there is an adequacy decision by the
	European Commission for the respective third country or if we have agreed on appropriate
	guarantees or binding internal data protection regulations with the data processor.
</p>

<h2>5. How long we keep data</h2>
<p>We delete:</p>
<ul>
	<li>
		Your name, mobile phone number, email address and order information after the retention period
		required by Czech accounting and tax law, counted from the completion of your order.
	</li>
	<li>Your IP address three years after the completion of your order.</li>
</ul>
<p>
	There is the possibility that instead of deletion, data anonymization may be carried out. In this
	case, any personal reference is irretrievably removed, and, therefore, data protection deletion
	obligations are also waived.
</p>

<h2>6. Why we process data</h2>
<p>
	We use your mobile phone number, email address and order information to carry out the delivery of
	the mediated product through the channel you have chosen. In case of any issues with the
	transaction, we can also contact you through these channels.
</p>
<p>
	If you obtain products through our platform, we also store your IP address based on our legitimate
	interest in preventing fraud or misuse of our services.
</p>
<p>
	The above-mentioned processing of your data is necessary for providing our services. If you do not
	provide us with this data or provide it incompletely, we may not be able to fully fulfill our
	contractual obligations to you or may be unable to enter into a contract with you.
</p>
<p>
	We also process your order information internally based on our legitimate interest in
	understanding how our customers use our services, so that we can continuously improve and expand
	them.
</p>

<h2>7. Withdrawing your consent</h2>
<p>
	You can revoke consents given to us at any time. Simply contact us at
	<a href="mailto:{company.email}">{company.email}</a>. Revoking a given consent does not affect the
	fulfillment of our contractual obligations. If you revoke your consent, we will no longer use your
	personal data for the purposes mentioned.
</p>

<h2>8. Cookies</h2>
<p>
	Cookies are small text files that are placed on your device and recognize you when you revisit a
	website. Our Website does not use cookies for analytics, advertising or tracking. At most, a
	technically necessary cookie may be used to remember the language you have chosen. You can make
	settings in your browser to control the use of cookies, such as requiring your consent before a
	cookie is used or blocking cookies altogether.
</p>

<h2>9. Your rights</h2>
<p>You can exercise the following rights regarding the processing of your data:</p>
<p>
	<strong>Right to information:</strong> You can request confirmation from us as to whether and to
	what extent we process your data. To do this, simply contact us by post at {company.legalName},
	{company.street}, {company.postalCode}
	{company.city}, Czech Republic, or by email at
	<a href="mailto:{company.email}">{company.email}</a>. Please sign personally and enclose a legible
	copy of a valid photo ID with a signature.
</p>
<p>
	<strong>Right to correction:</strong> If we process your personal data that is incomplete or incorrect,
	you can request their correction or completion from us at any time.
</p>
<p>
	<strong>Right to deletion:</strong> You can request the deletion of your personal data from us if we
	process it unlawfully or if the processing disproportionately interferes with your legitimate protection
	interests. Please note that there may be reasons that preclude immediate deletion, such as legally regulated
	retention obligations.
</p>
<p>
	<strong>Right to restriction of processing:</strong> You can request us to restrict the processing of
	your data if you dispute the accuracy of the data, for a period that allows us to verify the accuracy
	of the data, if the processing of the data is unlawful but you reject deletion and instead demand a
	restriction of data use, if we no longer need the data for the intended purpose, but you still need
	this data for the assertion or defense of legal claims, or if you have objected to the processing of
	the data.
</p>
<p>
	<strong>Right to data portability:</strong> You can request us to provide you with your data, which
	you have entrusted to us for storage, in a structured, common, and machine-readable format, provided
	that we process this data based on your consent or for the fulfillment of a contract between us, and
	this processing takes place using automated procedures.
</p>
<p>
	<strong>Right to object:</strong> If we process your data to perform tasks in the public interest, exercise
	public authority, or if we base the processing on the need to protect our legitimate interests, you
	can object to this data processing if there is a predominant protection interest in your data. You can
	object to the sending of a quotation or advertising at any time without giving reasons.
</p>
<p>
	<strong>Right to complain:</strong> If you believe that we violate national or European data protection
	law when processing your data, we ask you to contact us so that we can clarify any questions. Of course,
	you also have the right to complain to the national data protection authority in your country or to
	another supervisory authority within the EU.
</p>

<h2>10. Exercising your rights</h2>
<p>
	<strong>Exercise of rights:</strong> If you want to assert one of the mentioned rights against us, simply
	use the contact details provided below.
</p>
<p>
	<strong>Confirmation of identity:</strong> In case of doubt, we can request additional information to
	confirm your identity, e.g., a legible copy of a valid photo ID with a signature. This serves to protect
	your rights and your privacy.
</p>
<p>
	<strong>Exercising rights excessively:</strong> If one of the mentioned rights is obviously unfounded
	or particularly frequent, we can charge a reasonable processing fee or refuse to process your request.
</p>
<p>{@render address()}</p>

<h2>11. Scope of consent</h2>
<p>
	Please inform co-users of your contact details (e.g., relatives) about the processing and
	transmission of your data to the extent of your consent. Do not give consents to us unless
	co-users of your contact details also agree.
</p>
