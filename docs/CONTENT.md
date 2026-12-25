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
- **Email:** info@northeastmagnate.com
- **Address:** H.No - 8, Lane No. 2, Vivekananda Road, Silchar, Cachar, Assam 788007
- **Hours:** Mon–Fri 10 AM – 6 PM · Sat 10 AM – 4 PM · Sunday closed
- **WhatsApp prefill:** "Hi Northeast Magnate, I'd like to know about a loan. (From: {page title})"

**Nav:** Home · Loans · About · Contact, then "Login / Register" (text link) and the gold pill [Book free consultation]. "Track my loan" is on the Login page and in the footer, not in the main nav. Mobile menu: Home, Loans, About, Contact, a divider, then EMI Calculator, Free Consultation and FAQ as smaller links, then "Login / Register" and "Talk on WhatsApp", with the gold button at the bottom.

**Footer disclosure (every page):**
> Northeast Magnate is a Direct Selling Agent (DSA). We are not a bank or a lender. Loans are approved and given by our partner banks and NBFCs, as per their own rules and checks. We never ask for money to "guarantee" a loan approval.

Footer links: Lending partners · Privacy policy · Terms · Refund Policy · Grievance · Contact

---

## Home

### Hero
- Label: `■ EST. 2025 · ASSAM & THE NORTHEAST`
- Headline: Loans that move / your life *upward.*
- Sub: We compare banks for you, prepare your file, and follow up until the money reaches your account. Across Assam and the Northeast.
- Primary CTA: Book free consultation
- Secondary CTA: Talk on WhatsApp
- Card caption: Sample illustration
- Meta row: HOME LOAN · BUSINESS LOAN · PERSONAL LOAN · LOAN AGAINST PROPERTY · BALANCE TRANSFER / TAKEOVER (left out on tablets, 768–1023px, where it doesn't fit on one line)

### Manifesto
- Label: `■ WHY WE EXIST`
- Text: Getting a loan shouldn't feel like a fight. We sit on *your side* of the table. We talk to the banks, chase every document, and explain every step in plain words. You just sign.

### Loan types
- Label: `■ WHAT WE HELP WITH`
- Title: Every kind of loan. *One* trusted door.
- Tabs: **All** · **For families** · **For business** · **Existing loan** (same gold sliding pill)

New loans (each has its own page at `/loans/{slug}`):

| # | Name | Line (short description) | Card muted line | Slug |
|---|---|---|---|---|
| 01 | Home *Loan* | Buy, build or extend the home your family deserves. | for the house your family deserves. | home-loan |
| 02 | Loan Against *Property* | Use the value of your land or house to raise funds. | unlock the value of what you own. | loan-against-property |
| 03 | Business *Loan* | Grow your shop, buy stock, or open a second branch. | to grow your shop or business. | business-loan |
| 04 | Personal *Loan* | For a wedding, treatment, education or anything urgent. | for life's big moments. | personal-loan |
| 05 | Car *Loan* | Drive home a new car with easy monthly payments. | drive home with easy EMIs. | car-loan |
| 06 | Vehicle *Refinance* | Already own a car, commercial vehicle or equipment like an excavator or JCB? Use it to raise funds, or move your loan to better terms. | raise funds on the vehicle you own. | vehicle-refinance |
| 07 | Education *Loan* | Higher studies in India or abroad. We help students and parents find the right education loan. | for the future you're working towards. | education-loan |
| 08 | Construction *Equipment* Loan | Buying an excavator, JCB, crane or other construction equipment? We find the right lender for your machine. | to buy the machines that build. | construction-equipment-loan |

Ninth card, always last: Balance Transfer / *Takeover*, muted line "could pay less on the loan you already have.", photo `loan-transfer`, opens `/loans/existing-loan` (it has no page of its own).

Card hover widgets (sample illustrations only): Home `HOME LOAN · SILCHAR` ₹ 28,00,000 "Sanctioned ✓" · LAP `PROPERTY VALUE` 60% "Funds unlocked" · Business `SHOP GROWTH` bars · Personal `FOR YOUR` Wedding / Treatment / Education / Emergency · Car `ESTIMATED EMI` ₹ 12,480 / month · Vehicle Refinance `VEHICLE VALUE` ₹ 3,50,000 "Funds available" · Education `COURSE FEES` ₹ 12,00,000 "Admission confirmed" · Construction Equipment `NEW EXCAVATOR` ₹ 35,00,000 "Funded" · Balance Transfer `YOUR RATE` with Old (longer, grey) / New (shorter, gold) bars and a down arrow.

Card icons (thin gold line): house · building with key · shopfront · person · car · car with refresh arrow · graduation cap · excavator · two curved arrows.

Tabs:
- **All:** the 8 loans + Balance Transfer / Takeover = 9 cards (3 × 3 on desktop, 2 columns on tablet, swipe row on phones; cards 4:5).
- **For families:** Home Loan · Personal Loan · Car Loan · Vehicle Refinance · Education Loan · Balance Transfer / Takeover.
- **For business:** Business Loan · Loan Against Property · Vehicle Refinance · Construction Equipment Loan · Balance Transfer / Takeover.
- **Existing loan:** two cards (same card design) and an info card:
  - Home Loan *Takeover*, muted line "move, top up or lower your rate.", photo `loan-takeover-home`, widget `YOUR RATE` with Old / New bars. Opens `/loans/existing-loan?tab=home`.
  - LAP *Takeover*, muted line "get more from your property loan.", photo `loan-takeover-lap`, widget `TOP-UP` ₹ 8,00,000 "Extra funds". Opens `/loans/existing-loan?tab=lap`.
  - Info card: One loan, *three* options. 01 **Takeover**: Move to a bank with a better rate or service. 02 **Enhancement**: Get a top-up on the same property. 03 **ROI review**: Check if your current rate can come down. Link: Learn more → (`/loans/existing-loan`)

"Not sure" banner (full width, directly under the cards, every tab):
- Text: Not sure *which* loan? Tell us your need and we'll suggest the right one.
- Button: Book free consultation → (opens the "Call me now" form in a dialog)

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
- Chips (example rates only; one row that scrolls sideways, never wraps): Home ₹25,00,000 · 8.5% · 20 yrs / Personal ₹5,00,000 · 12% · 5 yrs / Business ₹10,00,000 · 14% · 5 yrs / Car ₹8,00,000 · 9.5% · 7 yrs / Refinance ₹3,00,000 · 12% · 3 yrs / Property ₹20,00,000 · 10% · 15 yrs / Education ₹10,00,000 · 10% · 7 yrs / Equipment ₹30,00,000 · 11% · 4 yrs / Takeover ₹20,00,000 · 9% · 15 yrs
- Toggle: See yearly breakdown
- CTA: Book free consultation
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
2. **Do I have to pay you?** Your first consultation is always free. If you decide to go ahead with an application, we may charge a one-time service fee, and we'll tell you the exact amount before you pay. If the bank rejects your application, we refund the fee minus a ₹1,000 File Preparation Charge. See our [Refund Policy](/refund-policy) for full details.
3. **Can you guarantee my loan will be approved?** No one honestly can. The bank decides. What we do is match you with lenders where your chances are best and make sure your file is complete.
4. **What documents will I need?** It depends on the loan and whether you're salaried or self-employed. Usually ID proof, address proof, income proof and bank statements. Each loan page has a full list.
5. **How long does it take?** Personal loans can take a few days. Home loans and loans against property usually take a few weeks, depending on the bank and property checks.
6. **Is my information safe?** Yes. Your documents are stored privately, and only your advisor and the lender you apply to can see them. We never sell your data.
7. **I was rejected by a bank before. Can you still help?** Often, yes. Different lenders have different rules. Talk to us and we'll tell you honestly what's possible.
8. **Do you work outside Silchar?** Yes, across Assam and the Northeast. Our team can visit you, or we can do most of the work over phone and WhatsApp.

### Final CTA
- Title: Ready to take the *next step?*
- Sub: Talk to a real person today. No pressure, no hidden surprises.
- CTAs: Book free consultation · Talk on WhatsApp
- Big phone: +91 80111 14412

---

## Loan page template (example: Home Loan)

- Breadcrumb: Loans / Home Loan
- Headline: A home for your family, *without the stress.*
- Sub: Buying a flat, building on your land, or adding a floor? We find the right bank and handle the paperwork.
- Who it's for: Any salaried or retired person (age under 65 years) · Self-employed & business owners · Families building on their own land · NRIs with family in Assam
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Form 16 / ITR (2 years) · Property documents
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR with computation (3 years) · Last 12 months' bank statements · Business proof (trade licence / GST) · Property documents
- Note under documents: The exact list depends on the bank. We'll tell you exactly what's needed for your case.
- FAQ (4): Can I get a home loan to build on my own land? / How much can I borrow? / Can my spouse be a co-applicant? / Can I transfer my existing home loan?
- Form title: Get help with your home loan

### Shared on every loan page

- Breadcrumb: Loans / {loan name}
- Buttons: Book free consultation → (/free-consultation, loan preselected) · Talk on WhatsApp
- WhatsApp message: "Hi Northeast Magnate, I'd like help with a {loan}. (From: {page})"
- Under the photo: Sample illustration
- Who it's for: `■ WHO IT'S FOR` · Made for people *like you.*
- Documents: `■ DOCUMENTS YOU'LL NEED` · Simple paperwork. *We'll guide you.* · two lists show as tabs (e.g. Salaried / Self-employed); one list shows with no tabs (Personal Loan is for salaried customers only, so it has one list)
- Help card: **Don't have everything? That's okay.** Send what you have and we'll tell you what's missing. Button: Send on WhatsApp
- How it works: `■ HOW IT WORKS` (the home page steps)
- Form: `■ FREE CONSULTATION` · Get help with your {loan}
- `■ OTHER LOANS`: three related loan cards (a takeover card can appear here too)

### Loan page: Home Loan (/loans/home-loan)

- SEO title: **Home Loan in Assam | Compare Banks | Northeast Magnate**
- SEO description: Buying a flat, building on your land or adding a floor? We compare home loans from banks and NBFCs, prepare your file and follow up until disbursal.
- Headline: A home for your family, *without the stress.*
- Sub: Buying a flat, building on your land, or adding a floor? We find the right bank and handle the paperwork.
- Who it's for:
  - **Any salaried or retired person (age under 65 years)**: A steady salary or pension, from government, private or bank service.
  - **Self-employed & business owners**: Shop owners, traders and professionals who file their returns.
  - **Families building on their own land**: Already have the plot? Borrow for the construction, in stages.
  - **NRIs with family in Assam**: Working abroad and buying or building a home back here.
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Form 16 / ITR (2 years) · Property documents
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR with computation (3 years) · Last 12 months' bank statements · Business proof (trade licence / GST) · Property documents
- Note under documents: The exact list depends on the bank. We'll tell you exactly what's needed for your case.
- FAQ (4):
  - **Can I get a home loan to build on my own land?** Yes. Most banks give construction loans when the land is in your name and its papers are clear. The money is usually released in parts as the building goes up.
  - **How much can I borrow?** It depends on your income, the EMIs you already pay, your age and the property's value. Banks also expect you to put in part of the cost yourself. We'll work out a realistic figure with you before you apply.
  - **Can my spouse be a co-applicant?** Yes, and it often helps. An earning spouse can raise the amount you qualify for. If the property is jointly owned, the co-owner usually has to join the loan too.
  - **Can I transfer my existing home loan?** Yes. This is called a home loan takeover: another bank takes over your loan on its own terms, and can add a top-up. We'll compare and tell you whether the move is worth the charges.
- EMI calculator prefilled: ₹25,00,000 · 8.5% · 20 years (the "Home" chip)
- Other loans: Loan Against Property · Home Loan Takeover · Personal Loan
- Form title: Get help with your home loan

### Loan page: Loan Against Property (/loans/loan-against-property)

- SEO title: **Loan Against Property in Assam | Compare Lenders | Northeast Magnate**
- SEO description: Raise funds against your house, shop or land in Assam. We compare banks and NBFCs, check your property papers and stay with you until the money arrives.
- Headline: Your property can open *new doors.*
- Sub: Use the house, shop or building you own to raise funds for your business, your children's studies or a big family need. You keep living in it or using it. We find a lender that fits and look after the papers.
- Who it's for:
  - **Home owners and flat owners**: Own a house or flat in your name and need a larger sum for the family.
  - **Business owners**: Need working capital or money to expand, repaid over more years.
  - **Landlords**: Own a rented shop or flat? The rent can often count as income.
  - **Salaried professionals**: Need more than an unsecured loan can give, at a gentler EMI.
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Form 16 (2 years) · Property papers (sale deed, mutation, land records) · Latest property tax receipt
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR with computation (3 years) · Last 12 months' bank statements · Business proof (trade licence / GST) · Property papers (sale deed, mutation, land records) · Latest property tax receipt
- Note under documents: Lenders send someone to value the property and a lawyer to check its papers. Clear, up-to-date land records make this smoother.
- FAQ (4):
  - **What kind of property can I use?** Usually a house, flat, shop or commercial building in your name with clear papers. Some lenders also accept residential plots. Farm land is generally not accepted.
  - **Can I keep living in the house?** Yes. The property stays yours and you carry on using it. The lender keeps the original papers until the last EMI is paid, then hands them back.
  - **Does the property have to be in my name?** It must belong to you or to a co-applicant. If several people own it together, all of them usually sign the loan.
  - **What can I use the money for?** Most genuine needs: business, education, a wedding, medical bills or clearing costlier debts. The lender will ask the purpose, and a few uses, such as buying shares, aren't allowed.
- EMI calculator prefilled: ₹20,00,000 · 10% · 15 years (the "Property" chip)
- Other loans: Business Loan · Home Loan · LAP Takeover
- Form title: Get help with your loan against property

### Loan page: Business Loan (/loans/business-loan)

- SEO title: **Business Loan in Assam | For Shops & Small Businesses | Northeast Magnate**
- SEO description: Funds for stock, machinery or a new branch. We match shops, traders and small firms in Assam with a suitable bank or NBFC and prepare a complete file.
- Headline: Room for your business *to grow.*
- Sub: Stock for the festive season, a new machine, or a second branch? We match your business with lenders who understand it, and get your papers in order.
- Who it's for:
  - **Shop owners and traders**: Grocery, hardware, cloth or medical shops with a regular counter.
  - **Small manufacturers**: Units that need a machine, raw material or a bigger shed.
  - **Doctors and professionals**: Clinics and practices buying equipment or setting up a new room.
  - **Contractors and transporters**: Firms that wait on payments and need cash to keep work moving.
- Documents tab "Proprietor": PAN card · Aadhaar card · Trade licence / GST returns / labour licence for the last 3 years or more (business vintage proof) · ITR with computation (2 years) · Last 12 months' current account statements · Proof of business address
- Documents tab "Partnership / company": PAN of the firm or company · KYC of all partners or directors · Partnership deed, or MOA and AOA · Trade licence / GST returns / labour licence for the last 3 years or more (business vintage proof) · GST returns (last 12 months) · Audited financials (2 years) · Last 12 months' bank statements
- Note under documents: Lenders look closely at how long the business has been running and how money moves through its account.
- FAQ (4):
  - **Do I need to give security?** Not always. Many lenders give smaller business loans without security, judging your turnover and bank statements instead. Larger amounts may need property as cover.
  - **My business is small and doesn't file GST. Can I still apply?** Some lenders work with small businesses that have only a trade licence and bank records. The choice is narrower, but it isn't zero. Tell us about your business and we'll be straight about your chances.
  - **How is this different from a loan against property?** A business loan is judged mainly on what your business earns and usually runs for a few years. A loan against property is backed by your building, so it can be larger and spread over longer.
  - **Can I start a new business with a loan?** It's harder. Most lenders want to see a business that is already trading. For a brand-new venture, a government scheme or a loan against property is often the more realistic route.
- EMI calculator prefilled: ₹10,00,000 · 14% · 5 years (the "Business" chip)
- Other loans: Loan Against Property · Construction Equipment Loan · Vehicle Refinance
- Form title: Get help with your business loan

### Loan page: Personal Loan (/loans/personal-loan)

- SEO title: **Personal Loan in Assam | For Salaried People | Northeast Magnate**
- SEO description: For a wedding, treatment, studies or an urgent need. For salaried people, no property needed. We compare personal loans from banks and NBFCs and keep the paperwork light.
- Headline: Help for the moments *that matter.*
- Sub: A wedding in the family, a hospital bill, college fees, or simply a cushion when money is tight. For salaried people, with no property needed. We compare lenders and keep the paperwork light.
- Who it's for:
  - **Government and PSU staff**: A steady service record is something lenders look on well.
  - **Private-sector employees**: Working at an established company, with salary paid into your bank.
  - **Teachers and healthcare staff**: School, college or hospital staff with a salary credited every month.
  - **Families facing a big expense**: A wedding, an operation or an admission that needs money now.
- Documents (one list, no tabs): PAN card · Aadhaar card · Last 3 months' salary slips · Latest 6 months' salary-credited bank statement · Employee ID card · Recent passport-size photo
- Note under documents: No security is needed. Your credit score and income matter most, so keep your other EMIs and card bills paid on time.
- FAQ (4):
  - **What credit score do I need?** There's no single cut-off; each lender sets its own. A higher score gives you more choice. If yours is low, tell us. We'll explain what's possible and what could help.
  - **Do I need a guarantor or security?** Usually not. A personal loan is given on your salary and repayment record. Now and then a lender may ask for a co-applicant.
  - **Can I repay early?** Most lenders allow it, though some charge a fee, especially in the first months. We'll show you the prepayment terms before you sign anything.
  - **Will applying to many lenders hurt my score?** Lots of applications in a short time can pull your score down. That's one reason to come to us: we shortlist first and apply only where you fit.
- EMI calculator prefilled: ₹5,00,000 · 12% · 5 years (the "Personal" chip)
- Other loans: Home Loan · Car Loan · Education Loan
- Form title: Get help with your personal loan

### Loan page: Car Loan (/loans/car-loan)

- SEO title: **Car Loan in Assam | New Cars | Compare Banks | Northeast Magnate**
- SEO description: Buying a new car? We compare car loans from banks and NBFCs for the best rate available to you, coordinate with your dealer and keep you updated until you drive home.
- Headline: The keys to your next car, *sorted.*
- Sub: A new car from the showroom, with an EMI that fits your budget. We compare banks to find you the best interest rate (ROI) available. We coordinate with your dealer and keep you posted until you drive out.
- Who it's for:
  - **First-time car buyers**: Moving up from a two-wheeler and want each step explained simply.
  - **Monthly salary earners**: Looking for an EMI that sits comfortably inside the budget.
  - **Traders and shopkeepers**: Buying a car for the family, or one to run the business with.
  - **Families moving to a bigger car**: Trading up to more seats and more boot space as the family grows.
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Proforma invoice from the dealer · Address proof, if different from Aadhaar
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR (2 years) · Last 12 months' bank statements · Proforma invoice from the dealer · Business address proof
- Note under documents: After delivery, the lender will also want a copy of the car's RC and insurance in your name.
- FAQ (4):
  - **Which bank will give me the lowest rate?** It changes with your income, your credit score, the car and each bank's offers at the time. We compare several banks for your profile and show you the rate (ROI) each one offers, so you can choose.
  - **How much do I need to pay as down payment?** It varies with the lender, the car and your profile. Some finance most of the on-road price; others want a bigger share from you. A larger down payment means a smaller EMI.
  - **Can I buy from any dealer?** Almost any authorised dealer works. Tell us the showroom you've chosen and we'll coordinate with them on the invoice and the payment.
  - **Will the car be in my name?** Yes, it's registered to you from day one. The RC also notes the lender's interest. Once you finish paying, you get a no-objection letter and have that note taken off.
- EMI calculator prefilled: ₹8,00,000 · 9.5% · 7 years (the "Car" chip)
- Other loans: Vehicle Refinance · Personal Loan · Home Loan
- Form title: Get help with your car loan

### Loan page: Vehicle Refinance (/loans/vehicle-refinance)

- SEO title: **Vehicle Refinance in Assam | Cars, Trucks & JCBs | Northeast Magnate**
- SEO description: Raise funds on the car, truck, excavator or JCB you own, or move your loan on it to better terms. We find the lender and handle the paperwork across Assam.
- Headline: Your vehicle can do *more* for you.
- Sub: Raise funds against the car, commercial vehicle or construction equipment you already own, or move your existing loan on it to better terms. We find the right lender and handle the paperwork.
- Who it's for:
  - **Car owners who need funds**: Your car is paid off, or nearly, and you need money for something else.
  - **Taxi and commercial vehicle owners**: A taxi, pickup or truck can back a loan for repairs or another vehicle.
  - **Owners of commercial equipment like excavators and JCBs**: A machine you already own can raise funds for your next contract.
  - **Anyone paying a high-rate vehicle loan**: Moving to a lender with better terms could ease your monthly outgo.
- Under "Who it's for": Buying new equipment? [See Construction Equipment Loan →](/loans/construction-equipment-loan)
- Documents tab "Salaried": PAN card · Aadhaar card · RC book (registration certificate) · Valid vehicle insurance · Last 3 months' salary slips · Last 6 months' bank statements
- Documents tab "Self-employed": PAN card · Aadhaar card · RC book · Valid vehicle insurance · ITR (2 years) · Last 12 months' bank statements · Business proof
- Note under documents: The lender will check your vehicle's age and value. The exact list depends on the bank.
- FAQ (4):
  - **How much can I get against my vehicle?** It depends on what your vehicle is worth today, how old it is, and your income. The lender values the vehicle and decides the amount. We'll tell you honestly what to expect before you apply.
  - **Can I refinance a commercial vehicle or a machine like a JCB?** Yes. Many lenders refinance taxis, pickups and trucks, and construction equipment such as excavators and JCBs. They look at its age and condition, and at how much it earns for you. Buying a new machine instead? See our Construction Equipment Loan page.
  - **My vehicle loan isn't fully paid yet. Can I still refinance?** Often, yes. The new lender pays off your current loan and you continue with them. Most lenders want to see some months of regular EMIs first. Your current bank may charge a fee to close the loan early, so we'll check together whether the move is worth it.
  - **Will the vehicle stay with me?** Yes. You keep using it as usual. The lender's name is added to your RC until the loan is repaid, and then it is removed.
- EMI calculator prefilled: ₹3,00,000 · 12% · 3 years (the "Refinance" chip)
- Other loans: Car Loan · Construction Equipment Loan · Business Loan
- Form title: Get help with your vehicle refinance

### Loan page: Education Loan (/loans/education-loan)

- SEO title: **Education Loan in Assam | Study in India or Abroad | Northeast Magnate**
- SEO description: Planning higher studies in India or abroad? We help students and parents compare education loans from banks and NBFCs and get the paperwork right.
- Headline: The course you want, *the support you need.*
- Sub: Got your admission, in India or abroad? We help students and parents find a lender that fits, explain the terms in plain words, and get the file ready before the fees fall due.
- Who it's for:
  - **Students going for higher studies in India**: Degree, postgraduate or professional courses at a recognised college.
  - **Students going abroad**: Admitted to a university overseas, with tuition, travel and living costs to plan.
  - **Parents applying as co-applicants**: Most education loans need a parent or guardian to sign with the student.
  - **Working professionals going back to study**: Taking a break from work for a master's or a specialised course.
- Documents (one list, no tabs): Admission letter from the college or university · Fee structure · Mark sheets and certificates · Student's PAN and Aadhaar · Co-applicant's (parent's) PAN and Aadhaar · Co-applicant's income proof · Last 6 months' bank statements of the co-applicant · Property documents (only for larger loan amounts, if the bank asks for security)
- Note under documents: Lenders look at the course, the college and the co-applicant's income. The exact list depends on the bank and the amount you need.
- FAQ (4):
  - **Can I get an education loan for studying abroad?** Yes. Many banks and NBFCs fund courses abroad once you have an admission letter. They look at the university, the course and the co-applicant's income. Larger amounts may need property as security.
  - **Do my parents need to be co-applicants?** Usually, yes. Most lenders want a parent, guardian or spouse with an income to sign along with the student, because the student isn't earning yet.
  - **When do I start repaying?** Most education loans give a break during the course and for a short time after it, called the moratorium. Some lenders ask for the interest to be paid during this time. The terms differ by bank, and we'll explain them before you sign.
  - **Does the loan cover hostel and other costs?** Often, yes. Besides tuition, many lenders cover hostel or living costs, books, a laptop, exam fees and travel for courses abroad, as long as they are part of the college's cost estimate.
- EMI calculator prefilled: ₹10,00,000 · 10% · 7 years (the "Education" chip)
- Other loans: Personal Loan · Loan Against Property · Home Loan
- Form title: Get help with your education loan

### Loan page: Construction Equipment Loan (/loans/construction-equipment-loan)

- SEO title: **Construction Equipment Loan in Assam | Excavators, JCBs & Cranes | Northeast Magnate**
- SEO description: Buying an excavator, JCB, crane or other construction machine? We compare equipment loans from banks and NBFCs and prepare a complete file for you.
- Headline: The right machine, *on the right terms.*
- Sub: Taking on a bigger contract or adding to your fleet? Tell us the machine you want. We find a lender that finances it, work with your dealer on the quotation, and keep the file moving.
- Who it's for:
  - **Contractors and construction companies**: Firms taking on bigger work that needs machines of their own.
  - **Equipment rental businesses**: Adding machines to hire out to builders and project sites.
  - **Road and infrastructure project workers**: Roads, bridges and public works that need heavy machines on site.
  - **First-time equipment buyers with work experience**: You've run machines for others and now want one of your own.
- Documents (one list, no tabs): Quotation or proforma invoice for the equipment · PAN and Aadhaar · Business vintage proof (trade licence / GST returns for 3+ years) · ITR for the last 2-3 years · Last 12 months' bank statements · RC of existing equipment (if any) · Work orders or contracts (if available)
- Note under documents: Lenders look at your experience with machines, the work you have lined up, and the make and model you're buying.
- FAQ (4):
  - **Can I buy used construction equipment?** Some lenders do finance used machines, depending on their age, condition and papers. The amount is based on the machine's valued price, not the seller's asking price. Tell us about the machine and we'll check which lenders consider it.
  - **Do I need experience to get this loan?** It helps a lot. Lenders like to see that you have run or owned machines before, or have work orders lined up. First-time buyers with a few years of site experience can still apply.
  - **What machines can I finance?** Most construction and earth-moving equipment: excavators, backhoe loaders like JCBs, cranes, road rollers, tippers and concrete mixers. The lender will want a quotation from an authorised dealer.
  - **Will the machine itself be the security?** Usually, yes. The lender's interest is noted on the machine's papers until the loan is repaid. For larger amounts or newer businesses, some lenders may ask for extra security.
- EMI calculator prefilled: ₹30,00,000 · 11% · 4 years (the "Equipment" chip)
- Other loans: Vehicle Refinance · Business Loan · Loan Against Property
- Form title: Get help with your construction equipment loan

Every loan page's copy is unique; don't reuse sentences between pages.

## Existing loan (/loans/existing-loan)

This is the balance transfer (takeover) service. `/loans/balance-transfer` 301-redirects here. Two tabs, `?tab=home` (default) and `?tab=lap`; everything below the hero text follows the open tab, and the tab is kept in the URL.

- SEO title: **Home Loan & LAP Takeover in Assam | Top-up & Rate Review | Northeast Magnate**
- SEO description: Already paying a home loan or loan against property? We help you move it to another bank, get a top-up on the same property, or have your interest rate reviewed.
- Breadcrumb: Loans / Existing loan
- Label: `■ BALANCE TRANSFER / TAKEOVER`
- Headline: Already paying a loan? Make it *work better* for you.
- Sub: For existing home loans and loans against property. We help you move your loan, get extra funds, or get your interest rate reviewed.
- Buttons: Book free consultation → (to the form) · Talk on WhatsApp
- Tabs (label "Your current loan", same gold sliding pill): Existing Home Loan · Existing LAP
- Hero photo card: `loan-takeover-home` (Existing Home Loan tab, widget `YOUR RATE` Old / New) · `loan-takeover-lap` (Existing LAP tab, widget `TOP-UP` ₹ 8,00,000 "Extra funds") · caption "Sample illustration"
- Services section: `■ HOW WE CAN HELP` · One loan, *three options.*
- Documents (same for both tabs, one list): Current loan sanction letter · Latest loan account statement (12 months) · List of documents held by the current bank · Property documents · PAN and Aadhaar · Income proof · Last 6 months' bank statements
- EMI calculator prefilled: ₹20,00,000 · 9% · 15 years (the "Takeover" chip)
- WhatsApp message: "Hi Northeast Magnate, I'd like help with a {loan}. (From: {page})" ({loan} = home loan takeover / LAP takeover)
- Order under the hero: services · who it's for · documents · FAQ · EMI calculator · enquiry form · final CTA

### Tab: Existing Home Loan

- Service cards:
  1. **Takeover**: Move your home loan to a bank offering a better interest rate or better service. We handle the transfer paperwork.
  2. **Enhancement (top-up)**: Need extra funds? Get a top-up on your existing home loan using the same property.
  3. **ROI review**: Paying a high interest rate on your home loan? We check if your rate can be reduced, with your current bank or another one.
- Who it's for:
  - **Home loan borrowers on a high rate**: Your rate has stayed up while new borrowers are offered less.
  - **Families who need extra funds**: Repairs, a child's studies or a wedding, using the home you're already paying for.
  - **Borrowers unhappy with their bank**: Slow replies, unclear statements, or no one to call when you need help.
  - **Borrowers with a clean EMI record**: Regular payments on your current loan make a move much easier.
- Note under documents: A new bank will want to see regular EMIs on your current home loan. Missed payments make a takeover harder.
- FAQ (4):
  - **Will moving my loan cost me anything?** Usually there are some costs: the new bank's processing fee, legal and valuation charges, and stamp duty on the new papers. Your current bank may also charge a fee to close the loan, depending on your loan terms. We add up every cost with you before you decide.
  - **How much can I save?** It depends on your current rate and the new bank's offer, along with the balance and the years left on your loan. We'll show you the numbers side by side, after all costs, so you can see whether the move is worth it.
  - **Can I take a top-up and move my loan at the same time?** Often, yes. The new bank takes over your balance and can add a top-up on the same home, if your income and the property's value allow it. You then pay one EMI for both.
  - **How long does a takeover take?** It depends on both banks: the new bank's checks, and how quickly your current bank closes the loan and hands over the original papers. We follow up with both so the file doesn't stall.
- Enquiry form: loan type preselected "Home Loan Takeover" · title "Get help with your home loan takeover"

### Tab: Existing LAP

- Service cards:
  1. **Takeover**: Move your loan against property to a bank offering a better interest rate or better service. We handle the transfer paperwork.
  2. **Enhancement (top-up)**: Need extra funds? Get a top-up on your existing loan against property using the same property.
  3. **ROI review**: Paying a high interest rate on your loan against property? We check if your rate can be reduced, with your current bank or another one.
- Who it's for:
  - **Business owners with a LAP**: Need more working capital from the property already pledged.
  - **Borrowers paying a high LAP rate**: Property loans are often priced higher. It's worth checking yours.
  - **Owners whose property value has gone up**: A higher value today can support a larger top-up.
  - **Anyone who wants a lighter EMI**: Spreading the balance over more years can ease the monthly outgo.
- Note under documents: The new lender will value your property again and check its papers. Any top-up depends on that new value and your income.
- FAQ (4):
  - **Will moving my loan cost me anything?** Expect a few charges: the new lender's processing fee, a fresh property valuation, legal checks and stamp duty on the new mortgage papers. Your current lender may charge a closure fee, depending on your loan terms. We list every charge before you decide.
  - **How much can I save?** That depends on your current rate and what the new lender offers, as well as the balance and the years left. We'll lay out the numbers for you, after every charge, so you can judge whether the switch makes sense.
  - **Can I take a top-up and move my loan at the same time?** Yes, if the property's current value and your income support it. The new lender pays off your old loan and adds the extra funds on top, all against the same property, in one loan.
  - **How long does a takeover take?** It varies with the new lender's valuation and legal checks, and with how fast your current lender releases the property papers. We stay on both sides of the handover until it's done.
- Enquiry form: loan type preselected "LAP Takeover" · title "Get help with your LAP takeover"

## Loans overview (/loans)

- SEO title: All Loans | Home, Business, Personal & More | Northeast Magnate
- SEO description: Home, property, business, personal, car, vehicle refinance, education and construction equipment loans, plus takeovers and top-ups. Compare banks and NBFCs with one advisor in Assam and the Northeast.
- Hero: breadcrumb "Home / Loans" · label "■ ALL LOANS" · headline "Find the right loan for your *next step.*" · sub "Eight kinds of loans, help with the one you already have, and one advisor who does the running around for you." · buttons "Book free consultation →" and "Talk on WhatsApp"
- All loans grid: same tabs and cards as the home page (All · For families · For business · Existing loan), swipe row on phones.
- Quick guide: label "■ QUICK GUIDE" · title "Not sure? Start with *what you need.*"
  - I want to buy, build or extend a house → Home Loan
  - I need funds and I own land or a house → Loan Against Property
  - I want to grow my shop or business → Business Loan
  - I need money for a wedding, treatment or emergency → Personal Loan
  - I want to buy a new car → Car Loan
  - I need funds and I own a vehicle, excavator or JCB → Vehicle Refinance
  - I'm going for higher studies, in India or abroad → Education Loan
  - I want to buy an excavator, JCB or other machine → Construction Equipment Loan
  - I'm paying a loan and want better terms → Balance Transfer / Takeover
- At a glance: label "■ AT A GLANCE" · columns Loan · Best for · Needs security? · Typical documents ("6 documents · View list", linking to the loan page's documents section)

  | Loan | Best for | Needs security? |
  |---|---|---|
  | Home Loan | Buying, building or extending a home | Yes, the property |
  | Loan Against Property | Raising funds on land or a house you own | Yes, your property |
  | Business Loan | Stock, growth or a new branch | Depends on the lender |
  | Personal Loan | A wedding, treatment, studies or an emergency | Usually no |
  | Car Loan | A new car | Yes, the car |
  | Vehicle Refinance | Raising funds on a vehicle or machine you own | Yes, your vehicle |
  | Education Loan | Higher studies in India or abroad | Depends on the amount |
  | Construction Equipment Loan | Buying an excavator, JCB or other machine | Yes, the equipment |
  | Balance Transfer / Takeover | Moving, topping up or re-pricing a home loan or LAP | Same property as your current loan |

  Note: "General guide only. Every bank has its own rules, and we'll tell you exactly what applies to you."
- Help panel: "Still deciding? Tell us your situation in one message and we'll suggest the right loan." · "Book free consultation →" · "Talk on WhatsApp"
- FAQ:
  - **Can I apply for more than one loan?** Yes, you can hold more than one loan, for example a home loan and a car loan. Each bank looks at the EMIs you already pay before saying yes to a new one. Tell us everything you're paying today and we'll tell you honestly what is likely to work.
  - **What's the difference between a home loan and a loan against property?** A home loan is for buying, building or extending a home, and the money goes into that home. A loan against property uses a house or land you already own as security, and you can use the money for other needs, such as your business or your children's studies.
  - **Does checking my options affect my credit score?** Talking to us and comparing options doesn't. A bank usually checks your credit report when you formally apply, and many applications in a short time can lower your score. That's why we shortlist first and apply only where you're likely to fit.
  - **How do I know which bank is best for me?** It depends on your income, your documents, the loan amount and what you're offering as security. No single bank is best for everyone. We compare the options that fit your situation and explain the differences in plain words, so the final choice is yours.
- Final CTA: same as the home page.

## City page template (example: Home Loan in Silchar)

- Headline: Home loans in Silchar, *handled locally.*
- Sub: A Silchar team that knows local banks, local property papers, and local people.
- Sections: Why a local advisor helps · Areas we serve in and around Silchar [[PLACEHOLDER: localities]] · Documents · FAQ (local) · Form
- Each city page needs at least 400 words of unique copy.

## About

- SEO title: About Northeast Magnate | Loan Advisor in Silchar, Assam
- SEO description: Northeast Magnate is a loan advisor (DSA) in Silchar, Assam, started in 2025. We compare banks and NBFCs, prepare your file and stay with you until the loan is paid out.
- Breadcrumb: Home / About
- Sub: Northeast Magnate was started in 2025 with a simple idea: getting a loan should feel like having someone on your side, not like a fight with paperwork.
- Buttons: Book free consultation → · Talk on WhatsApp
- Photo chip: `■ EST. 2025 · SILCHAR, ASSAM`
- Our story label: `■ OUR STORY` · facts: FOUNDED · 2025 / BASED IN · SILCHAR / SERVING · ASSAM & THE NORTHEAST
- How we work label: `■ HOW WE WORK` · title: We sit between you and the bank, *on your side.*
  - You: You tell us what you need.
  - Northeast Magnate: We find the right bank, prepare and submit your file, and follow up.
  - The bank: Approves and gives the loan.
  - Note: We are a Direct Selling Agent (DSA), not a lender. The bank makes the final decision.
- Values label: `■ WHAT WE STAND FOR`
  - Honesty first. We tell you what's possible, even when it's not what you hoped.
  - Plain words. No jargon, no fine print surprises. We explain every step.
  - We show up. At your home, your shop or your office, wherever suits you.
  - Your data is sacred. Your documents are private and never sold.
- Team label: `■ THE TEAM` · title: Real people. *Local faces.* (hidden until real photos arrive)
- Registration panel: `■ REGISTRATION` · registration text · footer disclosure · Lending partners · Grievance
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
- SEO title: Contact Northeast Magnate | Silchar, Assam
- SEO description: Call, WhatsApp or visit our office in Silchar, Assam. Talk to a loan advisor about home, business, personal and other loans.
- Contact rows: CALL US · WHATSAPP · EMAIL
- Photo chip: office hours · OPEN NOW / CLOSED
- Form: loan type optional, extra option "General question"
- Office card: Visit the office · ADDRESS · OFFICE HOURS · Get directions · "Have a complaint? Reach our grievance officer:" (name · email) · How we handle complaints →
- Map: Show map (Google Maps loads only after the click) · then "Open in Google Maps" stays on the frame
- FAQ:
  - **Where is your office?** Our office is in Silchar, Assam. The address, office hours and a directions link are on this page. Please call before you visit, so the right person is there to meet you.
  - **Can you visit me instead?** Often, yes. Our team can meet you at your home, shop or office in and around Silchar. If you're further away, call us and we'll tell you what's possible.
  - **What should I keep ready before calling?** Nothing is needed for the first call. If it's handy, know roughly how much you need, what it's for and your monthly income. Documents come later, and we'll tell you exactly which ones.

## Track my loan

- `/track` title: Track your *loan.*
- `/track` sub: Already working with us? Open the tracking link your advisor sent you on WhatsApp, or continue with Google.
- Google button: Continue with Google
- No link: Didn't get a link? Message us on WhatsApp
- New visitor: New here? Book free consultation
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

## Login (/login)

Not indexed (noindex). Linked from the header (after "Track my loan"), the mobile menu and the footer.

- Title: Welcome *back.*
- Sub: Choose how you'd like to sign in.
- Three cards (side by side, stacked on phones), each with a thin gold line icon:
  - **Customer**: Track your loan, see pending documents and upload them. Button: "Track my loan →" → /track
  - **Employee**: Sign in to manage leads, follow-ups, documents and attendance. Button: "Employee sign in →" → `NEXT_PUBLIC_ADMIN_URL/sign-in?role=employee`
  - **Admin**: Full access for Northeast Magnate administrators. Button: "Admin sign in →" → `NEXT_PUBLIC_ADMIN_URL/sign-in?role=admin`
- Note under the cards: Staff accounts are created by your administrator. Customers never need a password. By continuing, you agree to our [Terms] and [Privacy Policy].
- Until the staff panel exists (`NEXT_PUBLIC_ADMIN_URL` empty), the Employee and Admin buttons open `/login/staff`: "Staff panel *coming soon.*" · "Employee and admin sign-in will open here once the staff panel is ready. Customers can track their loan any time." · buttons "Track my loan →" and "Back to login".
- Employee and admin screens are never built in this website; they live in the separate staff panel.

## Free consultation (/free-consultation)

- SEO title: Free Loan Consultation | Book a Call or Appointment | Northeast Magnate
- Hero: breadcrumb "Home / Free consultation" · label "■ FREE CONSULTATION" · headline "Talk to a loan expert, *free.*" · sub "Book a time that suits you, or ask us to call you right away. No charges, no obligation."
- Tabs (gold sliding pill): Call me now · Book an appointment
- **Call me now:** Full name · Mobile number (+91) · Loan type (optional) · Details / message (optional) · consent. Button: Request a call back
- **Book an appointment:** Full name · Mobile number · Loan type (optional) · Preferred date (next 14 days, Sundays disabled; hint "Next 14 days. We're closed on Sundays.") · Preferred time slot (10–12 · 12–2 · 2–4 · 4–7) · Meeting type (Phone call · Office visit · Home/shop visit) · Details (optional) · consent. Button: Book appointment
- Details placeholder: Anything you'd like us to know before we talk
- Side card "What happens next": 1. We confirm your booking on WhatsApp or by call. 2. A loan expert talks to you about your needs. 3. We suggest the best options. This first consultation is free, and any service fee is explained before you pay.
- Success: Thank you, {firstName}! Your request is received. We'll contact you soon. [Message us on WhatsApp]
- Errors: Please choose a date in the next 14 days (not a Sunday). · Please choose a time slot. · Please choose how you'd like to meet. · Please wait a moment while we check you're not a robot, then try again. · You've sent a few requests already. Please try again in a few minutes, or message us on WhatsApp. · Something went wrong and your request wasn't sent. Please try again, or message us on WhatsApp.

### Home: free consultation band (before the FAQ)
- Label: `■ FREE CONSULTATION`
- Title: Not sure where to start? Talk to us, *free.*
- Line: Leave your name and number, and a loan expert will call you back. No charges, no obligation.
- Inline "Call me now" form: Full name · Mobile number · Loan type (optional) · [Request a call back], consent underneath
- Link: Prefer a fixed time? Book an appointment → (/free-consultation?mode=appointment)

### "Not sure which loan?" dialog (banner under the loan cards)
- Title: Talk to a loan expert, *free.*
- Line: Tell us your name and number. We'll call you and suggest the right loan.

## FAQ page (/faq)

- SEO title: Loan FAQs | Fees, Documents, Approval & Privacy | Northeast Magnate
- Hero: label "■ FAQ" · headline "Questions, *answered.*" · sub "Plain answers about how we work. Can't find yours? Ask us on WhatsApp or book a free consultation." · buttons "Book free consultation →" · "Ask on WhatsApp"
- Groups (answers are the approved ones from Home FAQ, Contact and Loans overview, word for word):
  - **General:** Are you a bank? · Do I have to pay you? · Can you guarantee my loan will be approved? · Do you work outside Silchar? · Where is your office? · Can you visit me instead?
  - **Documents:** What documents will I need? · What should I keep ready before calling?
  - **Loans:** How long does it take? · I was rejected by a bank before. Can you still help? · Can I apply for more than one loan? · What's the difference between a home loan and a loan against property? · How do I know which bank is best for me?
  - **Privacy:** Is my information safe? · Does checking my options affect my credit score?

## EMI calculator page (/emi-calculator)

- Header: the EMI section's label, title and sub (see Home › EMI Instrument)
- **How EMI works** · label "■ HOW EMI WORKS" · title "Your EMI, *in plain words.*"
  1. **One fixed amount every month.** EMI means Equated Monthly Instalment. It's the same amount you pay the bank every month until the loan is fully repaid.
  2. **Part interest, part loan.** Each EMI pays some interest and some of the loan itself. In the early years most of it goes to interest; later, most of it reduces the loan.
  3. **Three things decide it.** The loan amount, the interest rate and the tenure (how many years). A longer tenure lowers the EMI but you pay more interest in total.
  - Note: The calculator gives an estimate. Your bank's final rate and charges decide the real EMI, and we'll confirm them before you apply.
- FAQ:
  1. **Is the EMI from the calculator final?** No, it's an estimate. The real EMI depends on the interest rate the bank offers you, which depends on your income, credit history and the loan type. We'll tell you the actual figure before you apply.
  2. **Should I choose a longer or shorter tenure?** A longer tenure gives a smaller EMI, which is easier each month, but you pay more interest overall. A shorter tenure costs less in total but needs a bigger EMI. Pick an EMI you can pay comfortably even in a tight month.
  3. **How much EMI can I afford?** Banks usually want your total EMIs, including any loans you already pay, to stay within a part of your monthly income. The limit differs by bank and income, so talk to us and we'll tell you what fits.
  4. **Can I reduce my EMI later?** Often, yes. You can pay part of the loan early, or move your loan to a lender with a lower rate. See our existing loan page, or ask us what's possible for your loan.
- Then the final CTA.

## Refund policy (/refund-policy)

Indexed. Linked from the footer's legal links and the FAQ; link it from the payment step and receipts too when those are built. The amounts and unconfirmed terms are in `refundTerms` in `src/content/site.ts`.

**Naming rule:** our ₹1,000 deduction is always the "File Preparation Charge". Never call it a "processing fee" or "processing charge": that is the bank's own, separate fee. Wherever the charge is described, use: "The ₹1,000 File Preparation Charge covers the work already done on your file: checking your documents, preparing your loan file and submitting it to the bank."

**Pricing rule:** never say or imply that the whole service is free. The *first consultation* is free, and any service fee is explained before you pay.

- SEO title: Refund Policy | Northeast Magnate
- SEO description: What our service fee covers and what you get back if the bank rejects your loan application: your fee minus a ₹1,000 File Preparation Charge.
- Label: `■ REFUND POLICY`
- Title: Clear terms. *No surprises.*
- Intro: We believe you should know exactly what you're paying for and what happens to your money, before you pay anything. This page explains our service fee and our refund promise in plain words.
- Last updated: [[PLACEHOLDER: date]]
- Contents list: On this page

**1. What the *service fee* is for**
When you choose to go ahead with a loan application through Northeast Magnate, we may charge a one-time service fee. This fee covers the work our team does for you:
- Understanding your needs and checking which loans and banks suit your profile
- Collecting, checking and organising your documents
- Preparing your loan file and submitting it to the bank
- Following up with the bank at every step until a decision is made

Our first consultation is always free. You pay the service fee only if you decide to go ahead with an application.

The exact fee for your case is told to you before you pay, and you'll get a receipt for every payment. [[PLACEHOLDER: fee amount or how it is calculated, whether GST applies, and when it is collected]]

**2. Our *refund promise* if the bank rejects your application**
We work hard to send your file to the banks where your chances are best, but the final decision is always the bank's. If the bank rejects your loan application, we refund your service fee minus a fixed File Preparation Charge of ₹1,000.

The ₹1,000 File Preparation Charge covers the work already done on your file: checking your documents, preparing your loan file and submitting it to the bank. Everything else comes back to you.

Card "How your *refund* works": Fee paid ₹10,000 − File Preparation Charge ₹1,000 = You get back ₹9,000

More examples:

| Service fee paid | File Preparation Charge | Refund to you |
|---|---|---|
| ₹10,000 | ₹1,000 | ₹9,000 |
| ₹5,000 | ₹1,000 | ₹4,000 |
| ₹2,500 | ₹1,000 | ₹1,500 |

Note: If the service fee paid is ₹1,000 or less, it covers the File Preparation Charge and no refund is due.

**3. How to get your *refund***
1. When the bank rejects your application, we'll inform you by phone or WhatsApp and share the bank's decision with you.
2. Your refund is started automatically. You don't need to fill in a separate request. If you prefer, you can also ask for it by calling us, messaging us on WhatsApp or emailing us.
3. The refund is paid to [[PLACEHOLDER: the same payment method you used / your bank account]] within [[PLACEHOLDER: number]] working days of the bank's rejection being confirmed.
4. You'll receive a confirmation message once the refund is sent.

**4. When the refund *doesn't apply***
To be fair and transparent, these situations are handled differently:
- If your loan is approved (sanctioned) by the bank, the service fee is not refundable, because the service has been completed.
- [[PLACEHOLDER: what happens if the customer cancels or withdraws the application themselves, before or after submission]]
- [[PLACEHOLDER: what happens if the application is rejected because of incorrect, incomplete or false information given by the customer]]
- [[PLACEHOLDER: what happens if the customer applies to more than one bank through us]]

**5. What we will *never* do**
- We never charge any fee without telling you the amount first and giving you a receipt.
- We never ask for money to "guarantee" a loan approval. No one can guarantee approval, because only the bank decides.
- We never ask you to pay in cash to a personal account. [[PLACEHOLDER: accepted payment methods, e.g. UPI to the company account, bank transfer]]
- Any fees charged by the bank itself (such as the bank's processing fee, stamp duty or valuation charges) are separate, are decided by the bank, and are not covered by this policy.

**6. Questions or *complaints***
If you have any question about a payment or a refund, we're happy to help. Call or WhatsApp us on the number below, or email us. If you're not satisfied with our response, you can reach our grievance officer.
(Call us · WhatsApp · Email · Grievance officer · How we handle complaints → · Privacy Policy →)

Closing panel: Our promise is simple: you'll always know what you're paying, why, and what comes back to you.

## Privacy policy (/privacy-policy)

Indexed. Linked from the footer, every form's consent checkbox, the login page, the Refund Policy and the Grievance page. Link it from the chat assistant's footer and the registration page when those are built. Dates and time limits are in `privacyTerms`, and the companies that process data for us are in `serviceProviders`, both in `src/content/site.ts`; company details come from `getSiteSettings()`.

**Keep it true:** update this page whenever a service is added or dropped, or what we collect changes.

- SEO title: Privacy Policy | Northeast Magnate
- SEO description: What personal information Northeast Magnate collects, why, who we share it with, how long we keep it, and your rights under India's DPDP Act.
- Label: `■ PRIVACY POLICY`
- Title: Your information, handled *with care.*
- Intro: Northeast Magnate helps people find the right loan from banks and NBFCs. To do that, we need some of your personal information. This page explains, in plain words, what we collect, why, who we share it with, how long we keep it, and the rights you have. It follows India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025.
- Last updated: [[PLACEHOLDER: date]]
- Who we are: NorthEast Magnate, (address from settings). We are a Direct Selling Agent (DSA), not a bank or lender.

Card "The *short* version" (gold check icons):
- We collect only what we need to help you with a loan.
- We share your details with a bank or NBFC only for your loan, and only with your consent.
- We never sell your data.
- Our AI chat assistant never asks for Aadhaar, PAN, bank details or documents.
- You can ask us to see, correct or delete your data at any time.

Contents list: On this page

**1. What we collect, *and when***

| When | What we collect |
|---|---|
| Enquiry, call-back and free consultation forms | Name, mobile number, city or district, loan type, approximate amount, preferred date and time, and your message |
| AI chat assistant (Magna) | Your chat messages, and if you agree, your name, mobile number, loan type, loan purpose, city, approximate amount and preferred call time. Numbers that look like Aadhaar, PAN, card or bank account numbers are automatically hidden. |
| Creating an account (Google or email sign-in) | Your name, email address, and the mobile number and city you give us |
| Loan applications | Loan details, date of birth, employment type, monthly income, existing EMIs and contact details |
| Document uploads (only in your secure account or tracking page, never in chat) | The documents your loan needs, such as identity proof, address proof, income proof, bank statements and property documents |
| Tracking links | A verification detail (your date of birth or the last 4 characters of your PAN) to confirm it's you. We store it only in a protected (hashed) form. |
| Complaints | The details you give in the grievance form |
| When you visit the website | Basic technical information (device, browser, pages visited, approximate location from your IP address) through analytics and security tools |

**2. Why we *use it***
- To contact you about your enquiry or loan, and to book consultations
- To understand your needs and suggest suitable loans and lenders
- To prepare your loan file and submit it to the bank or NBFC you choose
- To keep you updated on your application status
- To answer your questions through our AI assistant
- To handle refunds and complaints
- To keep the website secure and prevent fraud or misuse
- To improve our website and services (using anonymous usage data)
- To meet legal and regulatory requirements

We do not use your information for anything unrelated to these purposes without asking you first.

**3. Your *consent***
We ask for your consent before we collect your details through forms, the chat assistant or account registration. You can withdraw your consent at any time by contacting us (details below). Withdrawing consent won't affect anything we did before you withdrew it, but we may not be able to continue helping with your loan without the information we need.

**4. Who we *share it with***
- **Banks and NBFCs:** only the lenders you agree to apply with, and only the information needed for your loan application.
- **Service providers** who help us run the website, under strict confidentiality and only for these purposes:
  - Vercel (website hosting)
  - Supabase (secure database and document storage)
  - Clerk (account sign-in)
  - Google (Gemini AI for the chat assistant, Google sign-in, and Google Analytics)
  - Cloudflare (security and bot protection)
  - Resend (email notifications to our team)
  - Upstash (security and rate limiting)
- **Government or regulators:** only when the law requires it.

We never sell, rent or trade your personal information.

**5. Information stored *outside India***
Some of our service providers may store or process data on servers outside India. We use only well-known providers with strong security, and any such transfer follows the DPDP Act and any restrictions the Government of India notifies.

**6. How long we *keep it***
- **Enquiries and leads that don't become an application:** [[PLACEHOLDER: e.g. 12 months]]
- **Chat history:** 90 days, then deleted automatically
- **Loan application details and documents:** as long as your loan file is active, and afterwards only as long as the law or our agreements with banks require [[PLACEHOLDER: retention period]]
- **Complaints:** [[PLACEHOLDER: e.g. 3 years]]

When we no longer need your information, we delete it or make it anonymous.

**7. How we *protect it***
- Documents are stored in private storage and are never publicly accessible. They're opened only through short-lived secure links.
- Each customer can see only their own information.
- Every access to documents is logged.
- Our team only sees what they need for their work.
- Sensitive numbers are hidden in chat, and verification details are stored in protected (hashed) form.
- The website uses encrypted connections (HTTPS) and security protections against attacks.

If a data breach affects you, we'll inform you and the Data Protection Board as required by law, explaining what happened and what we're doing about it.

**8. Your *rights***
Under the DPDP Act, you have the right to:

- **Access:** ask what personal data we hold about you and how we use it
- **Correction:** ask us to correct or update inaccurate information
- **Erasure:** ask us to delete your information (unless we must keep it by law or for an active loan file)
- **Withdraw consent:** at any time
- **Grievance redressal:** complain to us and get a response
- **Nominate:** name someone to exercise your rights if you're unable to

You can use the "Request deletion of my data" option in your account, or contact us using the details below. We'll respond within [[PLACEHOLDER: e.g. 30 days]].

**9. Cookies and *analytics***
We use essential cookies to keep the website working and secure (for example, keeping you signed in). We use Google Analytics to understand how visitors use the site, in aggregate. We don't use advertising cookies. You can block cookies in your browser settings, but some features may not work.

**10. *Children***
Our services are for adults. We don't knowingly collect information from anyone under 18. For education loans, the parent or guardian applies as co-applicant and gives consent.

**11. Complaints and *contact***
If you have a question or concern about your privacy, contact our Grievance Officer:

(Card: Name · Email · Phone. Link: How we handle complaints →)

If you're not satisfied with our response, you can complain to the Data Protection Board of India.

**12. Changes to *this policy***
We may update this policy when our services or the law change. We'll show the new date at the top, and for important changes we'll inform registered users by email.

Closing panel: Your trust matters more to us than anything. If anything here is unclear, just ask us.

---

## Terms of use (/terms)

Indexed. Linked from the footer, the login page and (when built) the registration page. Unconfirmed details are in `termsDetails` in `src/content/site.ts`; company details come from `getSiteSettings()`.

- SEO title: Terms of Use | Northeast Magnate
- SEO description: The terms for using the Northeast Magnate website and loan services: what we do, what the bank decides, fees and refunds, and your responsibilities.
- Label: `■ TERMS OF USE`
- Title: Simple rules, *fair for everyone.*
- Intro: These terms explain how you can use the Northeast Magnate website and our services, and what you can expect from us. By using this website, you agree to these terms. Please read them along with our [Privacy Policy](/privacy-policy) and [Refund Policy](/refund-policy).
- Last updated: [[PLACEHOLDER: date]]

Card "In *short*" (gold check icons):
- We're a loan advisor (DSA), not a bank. The bank makes the final loan decision.
- Please give us true information and genuine documents.
- EMI figures and examples on this site are estimates, not offers.
- Your first consultation is free. Any service fee is explained before you pay.
- If something goes wrong, talk to us. We'll make it right where we can.

Contents list: On this page

**1. Who *we are***
NorthEast Magnate, (address from settings), is a Direct Selling Agent (DSA). We help customers find suitable loans from our partner banks and NBFCs, prepare their loan files and follow up with the lender. We do not lend money, and we do not approve, sanction or disburse loans.

**2. No guarantee *of approval***
Loan approval, the loan amount, the interest rate, charges and terms are decided only by the bank or NBFC, based on their own rules and checks. We do our best to match you with lenders where your chances are good, but we cannot guarantee approval or any specific rate, amount or timeline. Anyone who promises a guaranteed approval in our name is not authorised to do so. Please [report it to us](#contact-us).

**3. Information on *this website***
- Loan information, eligibility, document lists, EMI calculations and examples on this website are general guidance and estimates only. They are not loan offers.
- Example widgets and numbers shown on loan cards are sample illustrations.
- Each lender has its own rules, which can change. We'll confirm what applies to you personally.
- We try to keep everything accurate and up to date, but we can't promise the website is free of errors.

**4. Your *responsibilities***
When you use our services, you agree to:

- Give true, complete and up-to-date information
- Provide only genuine documents that belong to you (or that you're authorised to share)
- Tell us if your details change during your application
- Use the website only for lawful purposes

Giving false information or forged documents can lead to rejection by the bank and may be a criminal offence. We'll stop working on any application where we find false information.

**5. Fees and *refunds***
Your first consultation is always free. If you choose to go ahead with an application, we may charge a one-time service fee, and we'll tell you the exact amount before you pay. If the bank rejects your application, we refund the fee minus the ₹1,000 File Preparation Charge, as explained in our [Refund Policy](/refund-policy). Charges made by the bank itself (such as the bank's processing fee, stamp duty or valuation charges) are separate and decided by the bank.

**6. Your account and *tracking links***
- You can create an account using Google or an email code. Keep access to your email and Google account secure.
- Tracking links sent by our team are personal to you. Please don't share them.
- You're responsible for activity in your account. Tell us immediately if you think someone else has accessed it.
- We may suspend access if we see misuse or a security risk.

**7. Our *AI chat* assistant**
Our website has an AI assistant (Magna) to answer general questions and arrange call backs. It can make mistakes. Its answers are general information, not financial advice or a loan offer. Please don't share Aadhaar, PAN, bank, card details or documents in the chat. Our team will collect what's needed securely. For anything important, please confirm with our team.

**8. Calls and *messages***
When you share your mobile number or email with us and agree to be contacted, you allow us to call, WhatsApp, SMS or email you about your enquiry, consultation or loan application. We won't send unrelated promotional messages without your consent. You can ask us to stop contacting you at any time.

**9. Things you *must not do***
- Copy, scrape or misuse the website's content or data
- Try to access other people's information or accounts
- Upload viruses, harmful files or someone else's documents without permission
- Pretend to be someone else, or misuse our name or brand
- Interfere with the website's security or normal working

**10. Our *content***
The Northeast Magnate name, rhino logo, website design, text and images belong to Northeast Magnate or are used with permission. You may not copy or use them without our written permission.

**11. Links to *other websites***
Our website may link to other websites (such as banks, WhatsApp or Google Maps). We're not responsible for their content or privacy practices.

**12. Limitation of *liability***
We provide our services with care and in good faith. To the extent permitted by law, we're not responsible for losses caused by a lender's decision, by delays or actions of banks or third parties, by information you gave us that was incorrect, or by temporary problems with the website. Nothing in these terms limits any rights you have under Indian consumer protection law.

**13. *Privacy***
How we collect and use your personal information is explained in our [Privacy Policy](/privacy-policy).

**14. *Complaints***
If you have a complaint, please contact us first. Our Grievance Officer's details and the complaint process are on our [Grievance page](/grievance).

**15. Governing *law***
These terms are governed by the laws of India. Any dispute will be subject to the courts at [[PLACEHOLDER: Silchar, Assam]].

**16. Changes to *these terms***
We may update these terms from time to time. The latest version will always be on this page, with the date at the top.

**17. Contact *us***
(Large rows: Call us · WhatsApp · Email · Office address)

Closing panel: We'd rather explain than surprise you. If anything here isn't clear, just ask.

---

## Grievance redressal (/grievance)

Indexed. Linked from the footer's legal links, the Refund Policy, the Privacy Policy, Contact and About. The response times are in `grievanceTerms` in `src/content/site.ts`; every contact detail comes from `getSiteSettings()`.

- SEO title: Grievance Redressal | Northeast Magnate
- SEO description: How to raise a complaint with Northeast Magnate: who to contact, how we handle it, and where to go if it's about a bank or your privacy.
- Label: `■ GRIEVANCE REDRESSAL`
- Title: We're *listening.*
- Intro: If something hasn't gone the way it should, we want to know, and we want to fix it. This page explains how to raise a complaint and what you can expect from us.
- Contents list: On this page

**1. Talk to us *first***
Most issues are solved quickly with a simple call or message. Reach our team on the phone or WhatsApp number below, or email us. Tell us your name, mobile number and what went wrong.
(Large rows: Call us · WhatsApp · Email)

**2. Our *Grievance Officer***
If your issue isn't solved, or you'd like to make a formal complaint, contact our Grievance Officer directly:
(Card: Name · Email · Phone · Office address · Hours)

**3. How we *handle* your complaint**
1. We acknowledge your complaint within [[PLACEHOLDER: 2 working days]] and give you a reference number.
2. We look into it and keep you updated.
3. We give you a written response within [[PLACEHOLDER: 15 working days]].

**4. What you can *raise* with us**
- Our service, staff behaviour or communication
- Fees and refunds (see our Refund Policy)
- How we've handled your personal information (privacy)
- Wrong or misleading information you received from us

**5. If your complaint is about the *bank's decision***
Loans are approved and given by our partner banks and NBFCs, not by us. If your complaint is about the bank's decision, interest rate, charges or loan account, we'll help you take it to the bank's own grievance team. You can also use the bank's grievance redressal process directly. If the bank doesn't resolve it, you can approach the Reserve Bank of India through its complaint management system (cms.rbi.org.in).

**6. *Privacy* complaints**
If your complaint is about your personal data and you're not satisfied with our response, you have the right to approach the Data Protection Board of India under the Digital Personal Data Protection Act, 2023.

Our [Privacy Policy] explains what we collect, why, and your rights.

**7. Raise a complaint *online*** (hidden until the admin panel is set up: `flags.showGrievanceForm`)
- Note above the form: Please don't include Aadhaar, PAN, bank account or card numbers in your message.
- Fields: Full name · Mobile number · Email (optional) · Complaint type (Service / Fees and refunds / Privacy / Wrong information / About a bank / Other) · Loan or application reference (optional) · Describe the issue (max 2,000 characters)
- Consent: I agree that Northeast Magnate may use my details to look into my complaint and contact me about it, and I have read the [privacy policy].
- Button: Submit complaint
- Success: Thank you. Your complaint has been received. Your reference number is NM-G-2026-0001. We'll get back to you within [[PLACEHOLDER: 2 working days]].

Closing line: Every complaint is read by a real person, and every customer is treated with respect.

---

## Chatbot: privacy

The chat window's footer must link to /privacy-policy. The policy also promises that the assistant never asks for Aadhaar, PAN, bank details or documents, hides numbers that look like them, and deletes chats after 90 days, so build it that way.

## Chatbot: balance transfer

For the chatbot's system prompt when it is built (`chatbotTakeoverInstructions` in `src/content/site.ts`):

- "Balance transfer", "loan transfer", "BT" and "takeover" all mean the same service: moving a loan the customer is already paying to another bank with a better rate or better service.
- We do this for existing home loans and loans against property (LAP). On the same page we also help with a top-up (enhancement) and a review of the current interest rate (ROI review).
- Always link to /loans/existing-loan when you answer a question about a balance transfer or takeover. If the loan is against property, link to /loans/existing-loan?tab=lap.
- If the loan is on a car, commercial vehicle or construction equipment, link to /loans/vehicle-refinance instead.
- Never promise a lower rate, a saving or an approval. The bank decides.

## Chatbot: fees and refunds

There is no chatbot yet. When it is built, its system prompt must include these rules (`chatbotFeeInstructions` in `src/content/site.ts`):

- If someone asks about fees: the first consultation is free. Any service fee is explained by the team before payment.
- If the bank rejects the application, the service fee is refunded minus a ₹1,000 File Preparation Charge. The ₹1,000 File Preparation Charge covers the work already done on your file: checking your documents, preparing your loan file and submitting it to the bank.
- Always link to /refund-policy when you answer a question about fees or refunds.
- Never quote a specific service fee amount unless one is set in the site settings.
- Always call the ₹1,000 deduction the "File Preparation Charge". Don't use any other name for it, so it isn't confused with the bank's own fees.

## Enquiry form

- Fields: Full name · Mobile number · City / district · Loan type · Approximate amount (optional) · Best time to call (optional) · Anything else? (optional)
- Consent: I agree that Northeast Magnate may use my details to contact me about my enquiry and help me find a suitable loan, and I have read the [privacy policy].
- Button: Request a call back
- Success: Thank you, {firstName}! Our team will call you soon. Want a faster reply? Message us on WhatsApp.
- Errors: Please enter a valid 10-digit mobile number. · Please tell us your name. · Please accept to continue. · Please choose your city or district. · Please choose a loan type.
- Placeholders: Choose your city · Choose a loan · Any time; optional fields are marked "Optional"
- City list: the coverage cities, plus "Other" (shows a text field). Loan type list: Home Loan · Loan Against Property · Business Loan · Personal Loan · Car Loan · Vehicle Refinance · Education Loan · Construction Equipment Loan · Balance Transfer / Takeover (saved as `home_loan_takeover`) · Home Loan Takeover · LAP Takeover · Not sure yet
- Best time to call: Morning · Afternoon · Evening

## SEO meta (examples)

- Home: **Northeast Magnate | Loan Advisor in Silchar & Assam** | "Home, business, personal and property loans from top banks. We compare lenders, handle your documents and follow up until disbursal."
- Home loan: **Home Loan in Assam | Compare Banks | Northeast Magnate**
- EMI page: **EMI Calculator | Home, Personal & Business Loans | Northeast Magnate**
- Silchar: **Home Loan in Silchar | Local Loan Advisor | Northeast Magnate**
