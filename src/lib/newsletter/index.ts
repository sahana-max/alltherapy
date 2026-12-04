/** Provider-agnostic newsletter adapter. Pick one with NEWSLETTER_PROVIDER=buttondown|mailchimp|convertkit|none. */
export interface NewsletterProvider { name: string; subscribe(email: string, tag?: string): Promise<void> }

const env = (k: string) => process.env[k] ?? '';

const buttondown: NewsletterProvider = {
  name: 'buttondown',
  async subscribe(email, tag) {
    const r = await fetch('https://api.buttondown.com/v1/subscribers', { method: 'POST', headers: { Authorization: `Token ${env('BUTTONDOWN_API_KEY')}`, 'content-type': 'application/json' }, body: JSON.stringify({ email_address: email, tags: tag ? [tag] : [] }) });
    if (!r.ok && r.status !== 409) throw new Error(`Buttondown ${r.status}`);
  },
};
const mailchimp: NewsletterProvider = {
  name: 'mailchimp',
  async subscribe(email, tag) {
    const r = await fetch(`https://${env('MAILCHIMP_SERVER_PREFIX')}.api.mailchimp.com/3.0/lists/${env('MAILCHIMP_LIST_ID')}/members`, { method: 'POST', headers: { Authorization: `Bearer ${env('MAILCHIMP_API_KEY')}`, 'content-type': 'application/json' }, body: JSON.stringify({ email_address: email, status: 'subscribed', tags: tag ? [tag] : [] }) });
    if (!r.ok) { const j = await r.json().catch(() => ({})); if (j.title !== 'Member Exists') throw new Error(`Mailchimp ${r.status}`); }
  },
};
const convertkit: NewsletterProvider = {
  name: 'convertkit',
  async subscribe(email) {
    const r = await fetch(`https://api.convertkit.com/v3/forms/${env('CONVERTKIT_FORM_ID')}/subscribe`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ api_key: env('CONVERTKIT_API_KEY'), email }) });
    if (!r.ok) throw new Error(`ConvertKit ${r.status}`);
  },
};
const none: NewsletterProvider = {
  name: 'none',
  async subscribe(email) { console.info('[newsletter:stub] would subscribe', email.replace(/(.).+(@.+)/, '$1***$2')); },
};

export function getNewsletterProvider(): NewsletterProvider {
  return ({ buttondown, mailchimp, convertkit } as Record<string, NewsletterProvider>)[env('NEWSLETTER_PROVIDER')] ?? none;
}
