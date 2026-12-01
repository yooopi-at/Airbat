import * as env from '$app/env/private';
import nodemailer, { type Transporter } from 'nodemailer';
import type { LeadSource } from '#lib/content/lead.ts';
import type { Lead } from './lead.ts';

let transporter: Transporter | undefined;

function requireEnv(name: string, value: string | undefined): string {
	if (!value) throw new Error(`Missing environment variable ${name}`);
	return value;
}

function getTransporter(): Transporter {
	transporter ??= nodemailer.createTransport({
		host: requireEnv('SMTP_HOST', env.SMTP_HOST),
		port: env.SMTP_PORT,
		secure: env.SMTP_SECURE,
		auth: env.SMTP_USER
			? { user: env.SMTP_USER, pass: requireEnv('SMTP_PASS', env.SMTP_PASS) }
			: undefined
	});
	return transporter;
}

/** Summarises a send failure without personal data, e.g. `code=EAUTH responseCode=535 command=AUTH PLAIN`. */
function describeError(error: unknown): string {
	if (!(error instanceof Error)) return 'unknown';
	if (error.message.startsWith('Missing environment variable')) return error.message;
	const { code, responseCode, command } = error as Error & {
		code?: string;
		responseCode?: number;
		command?: string;
	};
	const parts = [
		code && `code=${code}`,
		responseCode && `responseCode=${responseCode}`,
		// Strip any address that follows the verb, e.g. "RCPT TO:<x@y>".
		command && `command=${command.replace(/[:<].*$/, '').trim()}`
	].filter(Boolean);
	return parts.length > 0 ? parts.join(' ') : error.name;
}

async function send(subject: string, text: string, replyTo?: string): Promise<boolean> {
	try {
		await getTransporter().sendMail({
			from: requireEnv('MAIL_FROM', env.MAIL_FROM),
			to: requireEnv('MAIL_TO', env.MAIL_TO),
			replyTo,
			subject,
			text
		});
		return true;
	} catch (error) {
		// Never log form contents or addresses (personal data). SMTP error messages can echo
		// addresses, so only log nodemailer's diagnostic fields, plus our own config errors.
		console.error(`[mailer] failed to send "${subject}" (${describeError(error)})`);
		return false;
	}
}

/** Sends a lead from the contact / sign-up form to the sales inbox. */
export function sendLead(lead: Lead, source: LeadSource): Promise<boolean> {
	const body = [
		`Source: ${source}`,
		`Monthly volume: ${lead.turnover}`,
		`Name: ${lead.name}`,
		`Email: ${lead.email}`,
		`Company: ${lead.company}`,
		`Phone: ${lead.phone || '(none)'}`,
		'',
		'Message:',
		lead.message || '(none)'
	].join('\n');

	return send(`New lead via website (${source})`, body, lead.email);
}
