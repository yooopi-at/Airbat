/**
 * Company master data used in the contact blocks and the legal pages.
 * Source: Czech commercial register (obchodní rejstřík) extract.
 */
export const company = {
	name: 'Airbat',
	legalName: 'Airbat s.r.o.',
	street: 'Jičínská 226/17, Žižkov',
	postalCode: '130 00',
	city: 'Praha 3',
	country: 'Tschechien',
	email: 'office@airbatsro.com',
	website: 'airbatsro.com',
	/** Company ID (IČO). */
	companyId: '30236631',
	registerNumber: 'C 459371',
	registerCourt: 'Městský soud v Praze'
} as const;
