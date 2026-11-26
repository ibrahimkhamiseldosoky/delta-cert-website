# Owner input required

The website now avoids unsupported claims and placeholder content. The items below are required before the corresponding facts, pages or features can be published. Until then, the site uses an honest interim state.

## 1. Accreditation, recognition and scheme authorisation

**Why it matters:** the previous site claimed “internationally accredited” status, “global recognition” and leadership without evidence. Those claims have been removed.

Please provide, for each scheme and scope:

- The accreditation body, accreditation number and scope of accreditation.
- The certificate or letter confirming the accreditation is current.
- The standards and scopes covered.
- Any scheme owner authorisation, licence or recognition.
- The countries or markets where the recognition applies.
- The exact wording that may be used publicly.
- Expiry or surveillance dates.

Specific schemes that need confirmation:

- GMP
- HACCP
- Halal
- DCS 28001
- DCS 22483
- DCS 18788
- Any scheme described as a “certification” rather than a guidance framework

Do not publish an accreditation claim until the evidence has been checked and the permitted wording agreed.

## 2. Certificate verification

**Current state:** a demonstration verifier is published on `/certified-company-search/`. It looks up the number in a mock register (`js/certificates.js`) and embeds the matching sample PDF from `/cert/pdf/<number>.pdf`. The page is labelled as demonstration data. It is not connected to an authoritative register, so its results must not be presented as confirmation of certification.

To restore online verification, provide:

- Access to the authoritative certificate register or API.
- The fields that may be shown publicly.
- The rules for valid, suspended, withdrawn, expired and replaced certificates.
- The process for correcting inaccurate records.
- The privacy basis for showing personal names.
- A named owner for verification disputes.
- A response-time commitment for manual checks, if one is to be published.

Do not connect the site to a demo, spreadsheet or manually edited JSON file and describe it as an authoritative register.

## 3. Contact route

**Current state:** the contact form has been removed. Messages go to `info@example.com` or the published phone numbers.

If a form is required, provide:

- A monitored form endpoint or service.
- The destination mailbox and escalation contact.
- Spam protection that does not create an accessibility barrier.
- A privacy notice covering form data.
- Confirmation that submissions are stored and retained appropriately.

Do not restore a form that posts to `#`.

## 4. Addresses and contact details

Confirmed and published:

- US head office: `100 Example Plaza, Suite 400, Springfield, IL 00000, USA`
- Middle East phone: `+20 100 000 0001`
- Second phone: `+20 100 000 0002`
- Email: `info@example.com`

Needs confirmation:

- The Egypt street address previously shown as `315 Gamal Abdel Nasser Street Miami, Alexandria`. It has been removed pending confirmation. Confirm the full address, floor/office, postal code and whether it may be published.
- Whether either phone number is a WhatsApp line.
- The legal entity name and registration details, if they should appear.
- Any additional offices that may be published.

## 5. Legal pages

The site does not link to `/privacy-policy/`, `/terms-conditions/` or `/sitemap/` because those pages do not exist.

Provide, if they are to be published:

- Privacy notice covering website enquiries, verification requests and any analytics.
- Terms and conditions for certification, training and verification services.
- Complaints and appeals policy.
- Impartiality policy.
- Certificate suspension, withdrawal and misuse policy.
- Cookie notice, if cookies or analytics are introduced.

Legal wording should be reviewed by the owner’s adviser.

## 6. Course information

**Current state:** the two course pages are enquiry outlines. Dates, fees, duration, prerequisites, assessment, trainer competence and any recognition are not published.

For each course, provide:

- Course title and level.
- Learning outcomes and detailed syllabus.
- Duration and delivery format.
- Prerequisites and pre-course work.
- Assessment method and pass criteria.
- Certificate issued and its status.
- Trainer qualifications and competence records.
- Accreditation, approval or recognition, with evidence.
- Current dates, locations and fees.
- Cancellation, transfer and refund terms.
- Minimum and maximum participant numbers.

Do not claim “internationally recognised” training without evidence and permission.

## 7. Personal certification

**Current state:** no personal certification catalogue or public register is published.

Provide:

- The personal certification schemes offered.
- Competence requirements and assessment process.
- The certification body or scheme owner.
- Accreditation or recognition evidence.
- The public register or verification route.
- The complaints and appeals process.
- The code of conduct and continuing professional development requirements.

## 8. Downloads

**Current state:** the downloads page is an interim notice. The previous catalogue contained dead links and placeholder files.

Provide current, version-controlled files for:

- Application forms.
- Certification agreements.
- Audit and assessment forms.
- Complaints and appeals forms.
- Policies that may be public.
- Training registration forms.
- Any scheme-specific documents.

Each file needs a title, version, date, owner and review date.

## 9. Insights / blog

**Current state:** no articles are published. The previous posts contained placeholder images, invented publication details and unsupported claims.

If the blog is to return, provide:

- Approved authors and reviewer names.
- A fact-checking and review process.
- Publication and review dates.
- Image rights and alt text.
- A correction policy.

## 10. Standard editions and status

The site intentionally avoids edition years for most standards. Please confirm the current editions and status of every standard and scheme before adding years or detailed requirements.

Priority checks:

- DCS 28001 — confirm the current edition, status and whether certification is offered.
- DCS 37001 — confirm the current edition.
- DCS 22483 — confirm the current edition and certification scope.
- DCS 18788 — confirm the current edition and scheme status.
- DCS 10002 and DCS 31000 — confirm they remain guidance frameworks and are not presented as certifiable.
- GMP, HACCP and Halal — confirm the applicable scheme, owner and authorisation.

## 11. Social media

No social links are published because no official profiles were confirmed.

Provide the official profile URLs and confirm who manages them. Do not add links to unverified accounts.

## 12. Photography, team and client evidence

The site uses a CSS-based editorial visual and no stock photography. If photographs, team profiles, client logos or testimonials are to be added, provide:

- Written permission for each image and logo.
- Names, roles and short biographies for team members.
- Client approval for any logo or testimonial.
- The date and scope of any statistic.
- Alt text and image credits.

Do not use stock photos as if they show Delta Cert staff or premises.

## 13. Arabic localisation

The site is English-only. If Arabic is required, confirm:

- Whether a full Arabic site or selected pages are needed.
- The translation and review owner.
- Right-to-left layout and typography requirements.
- Whether the Arabic and English sites need separate URLs and hreflang tags.

## 14. Analytics and consent

No analytics, advertising or consent tooling is installed.

If analytics is required, confirm:

- The platform and data controller.
- Whether consent is needed in the target markets.
- The privacy notice update.
- Cookie categories and retention.
- Whether IP anonymisation or a consent-free analytics option will be used.

## 15. Hosting and email authentication

Confirm:

- The production host and whether Apache `.htaccess` is supported.
- The canonical host (`https://deltacert.com/`).
- HTTPS and redirect behaviour.
- Whether `www.` is used.
- SPF, DKIM and DMARC status for `deltacert.com`.
- Who monitors `info@example.com`.

## 16. Content ownership

Name the person responsible for:

- Approving certification and accreditation wording.
- Approving course and training content.
- Responding to verification requests.
- Handling complaints and appeals.
- Reviewing legal and privacy content.
- Reviewing the site at least annually.
