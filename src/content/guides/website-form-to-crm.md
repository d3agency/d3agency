## How a form reaches a CRM

When someone fills in an enquiry form, the details have to travel from their browser to the place your team works. There are three common ways to set this up.

- **Use the CRM's own form.** Most CRMs can generate a form for you to embed. Zoho calls them [webforms](https://help.zoho.com/portal/en/kb/crm/connect-with-customers/webforms/articles/web-forms-introduction) and Salesforce calls it [Web-to-Lead](https://help.salesforce.com/s/articleView?id=sales.setting_up_web-to-lead.htm&language=en_US&type=5). It is the quickest route, but the form follows the CRM's rules and styling.
- **Use a form tool with a connector.** A form plugin or form service collects the enquiry, and an add-on or an automation tool such as Zapier passes it to the CRM. This works with almost any pair of tools, but there are now two or three services that each have to keep working.
- **Send the form straight to the CRM.** Your own form posts the details to the CRM's form endpoint or API. HubSpot's [form submission API](https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-unauthenticated) works this way. It takes more work to build, but the form looks like the rest of your site and you decide exactly what the visitor sees when something goes wrong.

The contact form on this site uses the third route. It sends enquiries to D3CRM, the CRM we built for our own enquiries, and it is the worked example in the rest of this guide.

## What to collect

Every extra field makes the form a little harder to finish and gives you more personal data to look after. Ask for what you need to reply and to route the enquiry, and no more.

India's [Digital Personal Data Protection Act, 2023](https://www.trai.gov.in/sites/default/files/2024-09/DPDT_11082024.pdf) says consent must be "limited to such personal data as is necessary for such specified purpose". The EU's [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) has the same idea under the name "data minimisation". Say what you collect and why in your [privacy policy](/privacy/).

Our form asks for three things:

| Field | Why | Limit |
| --- | --- | --- |
| Name | To address the reply | 120 characters |
| Email | To reply | Must look like an email address |
| Message | What the person needs | 3000 characters |

It also sends two kinds of hidden detail:

- **Context.** The address of the page the visitor was on, the page that linked to it if the browser shares it, and any campaign tags in the link. These are the `utm_` parameters described in Google's guide to [campaign URLs](https://support.google.com/analytics/answer/10917952), such as `utm_source` and `utm_campaign`. Only web addresses are kept, addresses that contain a username or password are dropped, and each tag is cut to 200 characters. This tells us how people find us without cookies or tracking scripts.
- **A honeypot.** A field called `_gotcha` that people can't see, and so leave empty. Simple spam bots tend to fill in every field. The [Drupal Honeypot module's documentation](https://www.drupal.org/docs/contributed-modules/honeypot/using-honeypot) describes the same technique, and warns that many bots can detect hidden fields, so treat it as one layer, not the whole defence.

For a quote form you might add a phone number, a service or a budget range. Make the CRM's form match the website's form field for field. D3CRM stores each form's schema with its field names, types, required flags and length limits, and checks every submission against it.

## The worked example: our contact form

When a visitor presses Send, the form does this:

1. **Checks the fields in the browser.** Empty fields, a malformed email address or a message over 3000 characters get an error beside the field, and focus moves to the first problem. Nothing is sent.
2. **Builds the payload.** The three fields, the honeypot and the context go into one JSON object.
3. **Locks the button.** The Send button is disabled and reads "Sending…" so a second press can't send a second copy.
4. **Posts to the CRM.** One request goes to the form's submission address with a timeout of 20 seconds.
5. **Reads the answer** and tells the visitor what happened, in words.

The request looks like this, simplified from the code on this site:

```js
const response = await fetch('https://d3crm.tech/api/v1/forms/contact-form-ce9edd40/submissions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-Form-Key': formKey },
  body: JSON.stringify({ name, email, message, _gotcha, _context }),
  signal: controller.signal, // aborted after 20 seconds
  credentials: 'omit',       // no cookies are sent
});
```

The `X-Form-Key` is a publishable key. It names the form, which is why it is safe to put in the page. It isn't an account password. On its side, D3CRM checks that the form is live, that the key matches and that the fields fit the schema before it accepts the enquiry.

Because the form sends JSON to a different domain, the browser first asks the CRM for permission with a preflight request. MDN's guide to [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) explains how this works. If the CRM doesn't allow your site, the request fails before any enquiry is sent, so test from the real domain.

## Handling failures

A form that says "Thanks!" when the enquiry never arrived is worse than a form that says it failed. Two rules cover most of it.

- **Only show success when the CRM confirms it.** MDN notes that a `fetch()` promise ["does not reject if the server responds with HTTP status codes that indicate errors"](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch). Your code has to check the status itself.
- **Never throw away what the visitor typed.** If sending fails, the message stays in the form so they can try again or copy it into an email.

This is how our form reads each answer:

| Answer from the CRM | What the visitor sees | Why |
| --- | --- | --- |
| 201 or 202 | "Thanks! We received your message." The form clears. | 201 means the record was created. Under [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3), 202 means the request was accepted for processing. |
| 422 | The CRM's message beside the field it rejected, with focus on that field | [422](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.21) means the server understood the request but couldn't process it, such as an email address it won't accept. |
| 429 | "Too many attempts. Please wait a minute before trying again." | [429](https://www.rfc-editor.org/rfc/rfc6585.html#section-4) is rate limiting: too many requests in a short time. |
| 401, 403 or 404 | "This form is temporarily unavailable" and our email address | The key, the form or its status is wrong. This is our problem to fix, not the visitor's. |
| Any other answer | "Couldn't be sent", with a retry and our email address | Something unexpected happened, so we don't claim success. |
| No answer within 20 seconds | "The request timed out. Delivery couldn't be confirmed" and our email address | The request is cancelled with an [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController). The enquiry may or may not have arrived, and the message says so honestly. |
| No connection | "Connection lost. Delivery couldn't be confirmed" | The visitor is offline or the network dropped. |

Two smaller details matter in practice. If the visitor edits the form while it is sending, a successful send keeps their newer edits instead of clearing them. And a field error from the CRM is only shown if that field hasn't changed since it was sent, so the visitor never sees an error about text they have already fixed.

## Duplicates and spam

**Duplicates.** HTTP doesn't treat a POST as safe to repeat. [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) lists PUT, DELETE and the safe methods as idempotent, and POST isn't among them. Sending the same POST twice can create two leads. Our form prevents the common cause, a double press, by ignoring presses while a request is pending. APIs that must never act twice use an idempotency key, a random value sent with each request so the server can recognise a retry. [Stripe's documentation](https://docs.stripe.com/api/idempotent_requests) explains the pattern.

**Spam.** Spam fills the inbox and can use up limits. Salesforce, for example, says Web-to-Lead can ["Generate up to 500 leads per day"](https://help.salesforce.com/s/articleView?id=sales.setting_up_web-to-lead.htm&language=en_US&type=5) and turns on reCAPTCHA by default. Zoho lets you set the address where a webform is hosted so that only forms submitted from your domain are captured ([Zoho's setup guide](https://help.zoho.com/portal/en/kb/crm/connect-with-customers/webforms/articles/set-up-web-forms)). Use more than one layer: a honeypot, checks on the server, rate limits and, if spam keeps coming, a challenge such as reCAPTCHA.

## Testing before launch

Test the form the way visitors will break it, before a real enquiry depends on it.

1. **Automated tests with a fake CRM.** Our form's tests never contact D3CRM. They replace the network with a stand-in and check validation, the exact payload, duplicate presses, 201 and 202 success, 422 field errors, configuration errors, rate limits, network failures, timeouts and edits made while sending.
2. **A connection check.** D3CRM has a verify endpoint that takes the same headers and payload and checks the form's status, key and schema without creating a lead or sending notifications. Run it from your website's domain so the browser's CORS rules are tested too.
3. **Hands-on checks in a browser.** Press Send with empty fields. Try a bad email address. Paste a very long message. Use the keyboard only. Try it on a phone. Turn off the network and press Send.
4. **Campaign tags.** Open the site from a link with `utm_source` and `utm_campaign` and check they arrive with the enquiry.
5. **One real enquiry from the live site,** agreed with whoever handles enquiries so it isn't mistaken for a customer. Check it appears in the CRM, that any notification or confirmation email goes out, and that the right person sees it.

After launch, look out for failures. A sudden drop in enquiries can mean the form broke. Keep a direct email address next to the form so people can still reach you.

## A checklist

- Every field you collect has a reason, and the privacy policy says what it is.
- The website form and the CRM's form have the same fields and limits.
- The visitor only sees "received" when the CRM confirms it.
- Every failure keeps the visitor's text and offers another way to reach you.
- The button can't send the same enquiry twice.
- Spam has more than one barrier.
- You have tested the failures, not just the success.

If you'd like help connecting your forms, see [CRM integration and enquiry follow-up](/services/crm-automation/).
