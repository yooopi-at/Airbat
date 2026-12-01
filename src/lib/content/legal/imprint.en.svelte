<script lang="ts">
	import { company } from '#lib/content/company.ts';
</script>

<h2>Company</h2>
<p>
	{company.legalName}<br />
	{company.street}<br />
	{company.postalCode}
	{company.city}, Czechia<br />
	Email: <a href="mailto:{company.email}">{company.email}</a>
</p>

<h2>Company details</h2>
<ul>
	<li>Company ID (IČO): {company.companyId}</li>
	<li>Commercial register: {company.registerNumber}, {company.registerCourt}</li>
	<li>
		Business purpose: wholesale distribution of prepaid telecommunication and digital products
	</li>
</ul>
