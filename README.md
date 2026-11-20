# ParallaxRCM website

Marketing site for a medical billing and revenue cycle company. Next.js (App Router), JavaScript, hand written CSS, no Tailwind.

## Run it

```bash
npm install
cp .env.example .env.local     # then add your GEMINI_API_KEY
npm run dev                    # http://localhost:3000
npm run build && npm start     # production
```

## What is inside

- 55 pages: home, about, services, blog, contact, legal, 11 service pages, 23 specialty pages, 13 blog posts and a Nevada page. Every URL matches the sitemap you supplied.
- `app/sitemap.js` and `app/robots.js` generate `/sitemap.xml` and `/robots.txt`.
- Chat assistant: floating button at the bottom left of the home page. The browser calls `/api/chat`, which calls Gemini on the server so the key never reaches the client. Model id is `gemini-3.5-flash-lite` and can be changed with `GEMINI_MODEL`.
- Contact form posts to `/api/contact`. It currently logs the lead on the server. Connect it to email or a CRM where the TODO is.

## Edit content

| What | Where |
| --- | --- |
| Phone, email, address, hours, social links, chat pages | `lib/site.js` |
| Service pages | `lib/services.js` |
| Specialty pages | `lib/specialties.js` |
| Blog posts | `lib/blog.js` |
| Home FAQs and lists | `lib/faqs.js` |
| Nevada page | `lib/local.js` |
| Colors, fonts, spacing | `:root` in `app/globals.css` |

## Before launch

1. Replace the placeholder phone, email and address in `lib/site.js`.
2. Review the four commitment figures in `lib/site.js` and keep only claims you can support.
3. Add real client testimonials and case results if you have them.
4. Have a lawyer review the privacy policy and terms.
5. Review the Nevada page. It says you serve Nevada practices remotely, so confirm that is true or delete `lib/local.js` and its entries.
6. Add a rate limit store (Redis or similar) for `/api/chat` if you run more than one server instance.

## The no dash rule

No em dashes or en dashes appear in the site code or content. The chat route also strips them from model replies, and the system prompt tells the model not to use them. To re-check after edits:

```bash
grep -rnP "[\x{2013}\x{2014}]" --include="*.js" --include="*.css" --include="*.md" . --exclude-dir=node_modules --exclude-dir=.next
```
