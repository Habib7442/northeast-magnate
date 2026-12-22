# CONTENT.md — Site Copy

Write in **plain, warm English**. Our visitors are shop owners, salaried workers and families, not finance experts. Short sentences. No jargon (if a term is needed, explain it). Never promise approval, rates or timelines we don't control.

Put all copy in `src/content/site.ts` (typed objects) so it's easy to edit or translate later. Anything in `[[PLACEHOLDER: …]]` must be confirmed by the client; render it as-is in development, with a visible dashed outline in dev mode only.

---

## Global

- **Brand:** Northeast Magnate
- **Tagline:** We Serve Mankind
- **Since:** 2025
- **Phone:** +91 80111 14412
- **WhatsApp:** +91 80111 14412
- **Email:** [[PLACEHOLDER: email]]
- **Address:** [[PLACEHOLDER: office address, Silchar, Assam]]
- **Hours:** [[PLACEHOLDER: Mon–Sat, 10:00 AM – 7:00 PM]]
- **WhatsApp prefill:** "Hi Northeast Magnate, I'd like to know about a loan. (From: {page title})"

**Nav:** Loans · How it works · EMI Calculator · About · Contact · Track my loan · [Get a call back]

**Footer disclosure (every page):**
> Northeast Magnate is a Direct Selling Agent (DSA). We are not a bank or a lender. Loans are approved and given by our partner banks and NBFCs, as per their own rules and checks. We never ask for money to "guarantee" a loan approval.

Footer links: Lending partners · Privacy policy · Terms · Grievance · Contact

---

## Home

### Hero
- Label: `■ EST. 2025 · ASSAM & THE NORTHEAST`
- Headline: Loans that move / your life *upward.*
- Sub: We compare banks for you, prepare your file, and follow up until the money reaches your account. Across Assam and the Northeast.
- Primary CTA: Get a free call back
- Secondary CTA: Talk on WhatsApp
- Card caption: Sample illustration
- Meta row: HOME · BUSINESS · PERSONAL · PROPERTY

### Manifesto
- Label: `■ WHY WE EXIST`
- Text: Getting a loan shouldn't feel like a fight. We sit on *your side* of the table. We talk to the banks, chase every document, and explain every step in plain words. You just sign.

### Loan types
- Label: `■ WHAT WE HELP WITH`
- Title: Every kind of loan. *One* trusted door.

| # | Name | Line | Slug |
|---|---|---|---|
| 01 | Home *Loan* | Buy, build or extend the home your family deserves. | home-loan |
| 02 | Loan Against *Property* | Use the value of your land or house to raise funds. | loan-against-property |
| 03 | Business *Loan* | Grow your shop, buy stock, or open a second branch. | business-loan |
| 04 | Personal *Loan* | For a wedding, treatment, education or anything urgent. | personal-loan |
| 05 | Car *Loan* | Drive home a new or used car with easy monthly payments. | car-loan |
| 06 | Vehicle *Refinance* | Already own a car or commercial vehicle? Use it to raise funds, or move your vehicle loan to better terms. | vehicle-refinance |
| 07 | Balance *Transfer* | Already paying a loan? Move it to a lower rate, and top up if needed. | balance-transfer |

Card muted line (Vehicle Refinance): raise funds on the vehicle you own.
Card hover widget (Vehicle Refinance): label `VEHICLE VALUE` · ₹ 3,50,000 · chip "Funds available". Sample illustration only.
Tabs: Vehicle Refinance shows under both "For families" and "For business".

Card 08 (not a loan, always last, under every tab):
- Title: Not sure *which* loan?
- Line: Tell us your need. We'll suggest the right one.
- Button: Get a free call back → (opens the enquiry form)

[[PLACEHOLDER: confirm exact products with the client]]

### The Climb (How it works)
- Label: `■ HOW IT WORKS`
- Title: From first call to *money in hand.*
1. **Tell us what you need.** One call or a short form. No paperwork yet.
2. **We compare the banks.** We match you with the lenders most likely to say yes, at fair terms.
3. **We prepare your file.** We collect your documents, check them, and submit everything properly.
4. **Money in your account.** We follow up with the bank at every step until your loan is disbursed.

### EMI Instrument
- Label: `■ EMI CALCULATOR`
- Title: Know your EMI *before* you apply.
- Labels: Loan amount · Interest rate (per year) · Loan tenure
- Results: Monthly EMI · Total interest · Total amount payable
- Chips (example rates only): Home ₹25,00,000 · 8.5% · 20 yrs / Personal ₹5,00,000 · 12% · 5 yrs / Business ₹10,00,000 · 14% · 5 yrs / Car ₹8,00,000 · 9.5% · 7 yrs / Refinance ₹3,00,000 · 12% · 3 yrs / Property ₹20,00,000 · 10% · 15 yrs
- Toggle: See yearly breakdown
- CTA: Get a free call back
- Disclaimer: This is only an estimate. Your final EMI depends on the bank's approval, your profile and the rate offered.

### Why us (bento)
- Label: `■ WHY NORTHEAST MAGNATE`
- Title: Many banks. *One* honest advisor.
- A. **We come to you.** Home, shop or office. Our team visits across [[PLACEHOLDER: districts]].
- B. **Many lenders, one form.** Fill your details once. We take them to the right banks.
- C. **We chase the paperwork.** We tell you exactly what's needed and collect it ourselves.
- D. **Track it on your phone.** See where your loan stands any time. No need to keep calling.
- E. **Your data stays private.** Your documents are stored securely and seen only by your advisor.

### Partners
- Label: `■ WE WORK WITH`
- [[PLACEHOLDER: lender logos, only with client confirmation]]

### Proof
- Label: `■ TRUST, EARNED`
- Title: Families across the Northeast, *moving up.*
- Stats: [[PLACEHOLDER: ₹__ crore in loans facilitated]] · [[PLACEHOLDER: __+ families helped]] · [[PLACEHOLDER: __ lending partners]]
- Testimonials: [[PLACEHOLDER: 3–6 real testimonials with permission: quote, name, town, loan type]]
  - Format example (do not publish): "They handled *everything* with the bank. I only had to sign." — Name, Silchar · Home Loan

### Coverage
- Label: `■ WHERE WE WORK`
- Title: Rooted in the *Northeast.*
- Sub: Born in Assam, serving families and businesses across the region.
- Cities: [[PLACEHOLDER: Silchar, Guwahati, Karimganj, Hailakandi, Shillong, Agartala, Aizawl, Imphal; confirm]]

### FAQ
- Label: `■ FAQ`
- Title: Questions, *answered.*
1. **Are you a bank?** No. We are a Direct Selling Agent (DSA). We work with banks and NBFCs and help you get a loan from them. The loan itself comes from the bank.
2. **Do I have to pay you?** [[PLACEHOLDER: client to confirm fee policy, e.g. "Our service is free for you. The bank pays us after your loan is disbursed."]]
3. **Can you guarantee my loan will be approved?** No one honestly can. The bank decides. What we do is match you with lenders where your chances are best and make sure your file is complete.
4. **What documents will I need?** It depends on the loan and whether you're salaried or self-employed. Usually ID proof, address proof, income proof and bank statements. Each loan page has a full list.
5. **How long does it take?** Personal loans can take a few days. Home loans and loans against property usually take a few weeks, depending on the bank and property checks.
6. **Is my information safe?** Yes. Your documents are stored privately, and only your advisor and the lender you apply to can see them. We never sell your data.
7. **I was rejected by a bank before. Can you still help?** Often, yes. Different lenders have different rules. Talk to us and we'll tell you honestly what's possible.
8. **Do you work outside Silchar?** Yes, across Assam and the Northeast. Our team can visit you, or we can do most of the work over phone and WhatsApp.

### Final CTA
- Title: Ready to take the *next step?*
- Sub: Talk to a real person today. No pressure, no hidden surprises.
- CTAs: Get a free call back · Talk on WhatsApp
- Big phone: +91 80111 14412

---

## Loan page template (example: Home Loan)

- Breadcrumb: Loans / Home Loan
- Headline: A home for your family, *without the stress.*
- Sub: Buying a flat, building on your land, or adding a floor? We find the right bank and handle the paperwork.
- Who it's for: Salaried employees · Self-employed & business owners · Families building on their own land · NRIs with family in Assam
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Form 16 / ITR (2 years) · Property documents
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR with computation (3 years) · Last 12 months' bank statements · Business proof (trade licence / GST) · Property documents
- Note under documents: The exact list depends on the bank. We'll tell you exactly what's needed for your case.
- FAQ (4): Can I get a home loan to build on my own land? / How much can I borrow? / Can my spouse be a co-applicant? / Can I transfer my existing home loan?
- Form title: Get help with your home loan

### Loan page: Vehicle Refinance

- Breadcrumb: Loans / Vehicle Refinance
- Headline: Your vehicle can do *more* for you.
- Sub: Raise funds against the car or commercial vehicle you already own, or move your existing vehicle loan to better terms. We find the right lender and handle the paperwork.
- Who it's for: Car owners who need funds · Taxi and commercial vehicle owners · Business owners with company vehicles · Anyone paying a high-rate vehicle loan
- Documents tab "Salaried": PAN card · Aadhaar card · RC book (registration certificate) · Valid vehicle insurance · Last 3 months' salary slips · Last 6 months' bank statements
- Documents tab "Self-employed": PAN card · Aadhaar card · RC book · Valid vehicle insurance · ITR (2 years) · Last 12 months' bank statements · Business proof
- Note under documents: The lender will check your vehicle's age and value. The exact list depends on the bank.
- FAQ (4):
  - **How much can I get against my vehicle?** It depends on what your vehicle is worth today, how old it is, and your income. The lender values the vehicle and decides the amount. We'll tell you honestly what to expect before you apply.
  - **Can I refinance a commercial vehicle like a taxi or truck?** Yes. Many lenders refinance taxis, pickups and trucks. They look at the vehicle's age and condition, and at how much it earns for you.
  - **My vehicle loan isn't fully paid yet. Can I still refinance?** Often, yes. The new lender pays off your current loan and you continue with them. Most lenders want to see some months of regular EMIs first. Your current bank may charge a fee to close the loan early, so we'll check together whether the move is worth it.
  - **Will the vehicle stay with me?** Yes. You keep using it as usual. The lender's name is added to your RC until the loan is repaid, and then it is removed.
- EMI calculator prefilled: ₹3,00,000 · 12% · 3 years (the "Refinance" chip)
- Form title: Get help with your vehicle refinance

Write similar, **unique** copy for the other loan types following this structure. Keep it specific to each product. No copy-pasting between pages.

## City page template (example: Home Loan in Silchar)

- Headline: Home loans in Silchar, *handled locally.*
- Sub: A Silchar team that knows local banks, local property papers, and local people.
- Sections: Why a local advisor helps · Areas we serve in and around Silchar [[PLACEHOLDER: localities]] · Documents · FAQ (local) · Form
- Each city page needs at least 400 words of unique copy.

## About

- Headline: We serve *mankind.* One family at a time.
- Story: [[PLACEHOLDER: founder story, why the firm was started in 2025]]
- What a DSA does: **You** tell us what you need → **We** find the right bank and prepare your file → **The bank** approves and pays the loan. We stay with you the whole way.
- Values: Honesty first · Plain words · We show up · Your data is sacred
- Team: [[PLACEHOLDER: names, roles, photos]]
- Registration: [[PLACEHOLDER: registration / GSTIN]]

## Contact

- Headline: Let's *talk.*
- Sub: Call, WhatsApp or drop by the office. We usually reply within a few working hours.
- Form title: Send us a message

## Track my loan

- `/track` title: Track your *loan.*
- `/track` sub: Already working with us? Open the tracking link your advisor sent you on WhatsApp, or continue with Google.
- Google button: Continue with Google
- No link: Didn't get a link? Message us on WhatsApp
- New visitor: New here? Get a free call back
- Identity check title: Hi {firstName}, please confirm it's you.
- DOB label: Your date of birth
- PAN label: Last 4 characters of your PAN
- Wrong attempt: That doesn't match. {n} tries left.
- Locked: For your safety, this link is locked. Please message your advisor for a new one.
- Expired: This link has expired. Ask your advisor for a fresh link. It only takes a minute.
- Google no match: We couldn't find a loan file for this email. Ask your advisor to add your email, or use the tracking link they sent you.
- Greeting: Good {morning|afternoon|evening}, {firstName}.
- Advisor card: Your advisor · {name} · Call · WhatsApp
- Status labels: Enquiry received · Collecting documents · Submitted to bank · Under bank review · Sanctioned · Disbursed · Closed · Not approved
- Document statuses: Pending · Uploaded · Verified · Needs re-upload
- Upload hint: PDF, JPG or PNG, up to 10 MB. Make sure all corners are visible and the text is readable.
- Log out: Log out
- Delete data: Request deletion of my data. We'll remove it unless the law or an active loan file requires us to keep it, and we'll tell you either way.
- WhatsApp message staff send (admin panel template): "Hi {firstName}, this is {advisorName} from Northeast Magnate. You can track your {loanType} and upload documents here: {link}. You'll be asked for your date of birth to confirm it's you. Please don't share this link."

## Enquiry form

- Fields: Full name · Mobile number · City / district · Loan type · Approximate amount (optional) · Best time to call (optional) · Anything else? (optional)
- Consent: I agree that Northeast Magnate may contact me about my enquiry, and I have read the [privacy policy].
- Button: Request a call back
- Success: Thank you, {firstName}! Our team will call you soon. Want a faster reply? Message us on WhatsApp.
- Errors: Please enter a valid 10-digit mobile number. · Please tell us your name. · Please accept to continue.

## SEO meta (examples)

- Home: **Northeast Magnate | Loan Advisor in Silchar & Assam** | "Home, business, personal and property loans from top banks. We compare lenders, handle your documents and follow up until disbursal."
- Home loan: **Home Loan in Assam | Compare Banks | Northeast Magnate**
- EMI page: **EMI Calculator | Home, Personal & Business Loans | Northeast Magnate**
- Silchar: **Home Loan in Silchar | Local Loan Advisor | Northeast Magnate**
