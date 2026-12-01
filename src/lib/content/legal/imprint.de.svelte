<script lang="ts">
	import { company } from '#lib/content/company.ts';
</script>

<h2>Unternehmen</h2>
<p>
	{company.legalName}<br />
	{company.street}<br />
	{company.postalCode}
	{company.city}, {company.country}<br />
	E-Mail: <a href="mailto:{company.email}">{company.email}</a>
</p>

<h2>Unternehmensangaben</h2>
<ul>
	<li>Identifikationsnummer (IČO): {company.companyId}</li>
	<li>Handelsregister: {company.registerNumber}, {company.registerCourt}</li>
	<li>Unternehmensgegenstand: Großhandel mit Prepaid-Telekommunikations- und Digitalprodukten</li>
</ul>
