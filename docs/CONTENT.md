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

### Shared on every loan page

- Breadcrumb: Loans / {loan name}
- Buttons: Get a free call back → (opens the form on the page, loan preselected) · Talk on WhatsApp
- WhatsApp message: "Hi Northeast Magnate, I'd like help with a {loan}. (From: {page})"
- Under the photo: Sample illustration
- Who it's for: `■ WHO IT'S FOR` · Made for people *like you.*
- Documents: `■ DOCUMENTS YOU'LL NEED` · Simple paperwork. *We'll guide you.* · tabs Salaried / Self-employed
- Help card: **Don't have everything? That's okay.** Send what you have and we'll tell you what's missing. Button: Send on WhatsApp
- How it works: `■ HOW IT WORKS` (the home page steps)
- Form: `■ GET A CALL BACK` · Get help with your {loan}
- `■ OTHER LOANS`: three related loan cards

### Loan page: Home Loan (/loans/home-loan)

- SEO title: **Home Loan in Assam | Compare Banks | Northeast Magnate**
- SEO description: Buying a flat, building on your land or adding a floor? We compare home loans from banks and NBFCs, prepare your file and follow up until disbursal.
- Headline: A home for your family, *without the stress.*
- Sub: Buying a flat, building on your land, or adding a floor? We find the right bank and handle the paperwork.
- Who it's for:
  - **Salaried employees**: Government, private or bank staff with a steady monthly salary.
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
  - **Can I transfer my existing home loan?** Yes. This is called a balance transfer: another bank takes over your loan on its own terms. We'll compare and tell you whether the switch is worth the charges.
- EMI calculator prefilled: ₹25,00,000 · 8.5% · 20 years (the "Home" chip)
- Other loans: Loan Against Property · Balance Transfer · Personal Loan
- Form title: Get help with your home loan

### Loan page: Loan Against Property (/loans/loan-against-property)

- SEO title: **Loan Against Property in Assam | Compare Lenders | Northeast Magnate**
- SEO description: Raise funds against your house, shop or land in Assam. We compare banks and NBFCs, check your property papers and stay with you until the money arrives.
- Headline: Your property can open *new doors.*
- Sub: Use the house, shop or building you own to raise funds for your business, your children's studies or a big family need. You keep living in it or using it. We find a lender that fits and look after the papers.
- Who it's for:
  - **Business owners**: Need working capital or money to expand, repaid over more years.
  - **Homeowners**: Own a house in your name and need a larger sum for the family.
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
- Other loans: Business Loan · Home Loan · Balance Transfer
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
- Documents tab "Proprietor": PAN card · Aadhaar card · GST registration or trade licence · ITR with computation (2 years) · Last 12 months' current account statements · Proof of business address
- Documents tab "Partnership / company": PAN of the firm or company · KYC of all partners or directors · Partnership deed, or MOA and AOA · GST returns (last 12 months) · Audited financials (2 years) · Last 12 months' bank statements
- Note under documents: Lenders look closely at how long the business has been running and how money moves through its account.
- FAQ (4):
  - **Do I need to give security?** Not always. Many lenders give smaller business loans without security, judging your turnover and bank statements instead. Larger amounts may need property as cover.
  - **My business is small and doesn't file GST. Can I still apply?** Some lenders work with small businesses that have only a trade licence and bank records. The choice is narrower, but it isn't zero. Tell us about your business and we'll be straight about your chances.
  - **How is this different from a loan against property?** A business loan is judged mainly on what your business earns and usually runs for a few years. A loan against property is backed by your building, so it can be larger and spread over longer.
  - **Can I start a new business with a loan?** It's harder. Most lenders want to see a business that is already trading. For a brand-new venture, a government scheme or a loan against property is often the more realistic route.
- EMI calculator prefilled: ₹10,00,000 · 14% · 5 years (the "Business" chip)
- Other loans: Loan Against Property · Vehicle Refinance · Personal Loan
- Form title: Get help with your business loan

### Loan page: Personal Loan (/loans/personal-loan)

- SEO title: **Personal Loan in Assam | Compare Banks & NBFCs | Northeast Magnate**
- SEO description: For a wedding, treatment, studies or an urgent need. No property needed. We compare personal loans from banks and NBFCs and keep the paperwork light.
- Headline: Help for the moments *that matter.*
- Sub: A wedding in the family, a hospital bill, college fees, or simply a cushion when money is tight. No property needed. We compare lenders and keep the paperwork light.
- Who it's for:
  - **Government and PSU staff**: A steady service record is something lenders look on well.
  - **Private-sector employees**: Working at an established company, with salary paid into your bank.
  - **Self-employed professionals**: Doctors, lawyers and consultants with a few years of returns filed.
  - **Families facing a big expense**: A wedding, an operation or an admission that needs money now.
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 3 months' salary account statements · Employee ID card · Recent passport-size photo
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR (2 years) · Last 6 months' bank statements · Proof of office or practice · Professional registration, if you have one
- Note under documents: No security is needed. Your credit score and income matter most, so keep your other EMIs and card bills paid on time.
- FAQ (4):
  - **What credit score do I need?** There's no single cut-off; each lender sets its own. A higher score gives you more choice. If yours is low, tell us. We'll explain what's possible and what could help.
  - **Do I need a guarantor or security?** Usually not. A personal loan is given on your income and repayment record. Now and then a lender may ask for a co-applicant.
  - **Can I repay early?** Most lenders allow it, though some charge a fee, especially in the first months. We'll show you the prepayment terms before you sign anything.
  - **Will applying to many lenders hurt my score?** Lots of applications in a short time can pull your score down. That's one reason to come to us: we shortlist first and apply only where you fit.
- EMI calculator prefilled: ₹5,00,000 · 12% · 5 years (the "Personal" chip)
- Other loans: Home Loan · Car Loan · Balance Transfer
- Form title: Get help with your personal loan

### Loan page: Car Loan (/loans/car-loan)

- SEO title: **Car Loan in Assam | New & Used Cars | Northeast Magnate**
- SEO description: Buying a new or used car? We compare car loans from banks and NBFCs, coordinate with your dealer and keep you updated until you drive home.
- Headline: The keys to your next car, *sorted.*
- Sub: New from the showroom or a good used car from a seller you trust. We compare lenders, coordinate with your dealer, and keep you posted until you drive out.
- Who it's for:
  - **First-time car buyers**: Moving up from a two-wheeler and want each step explained simply.
  - **Monthly salary earners**: Looking for an EMI that sits comfortably inside the budget.
  - **Traders and shopkeepers**: Buying a car for the family, or one to run the business with.
  - **Used car buyers**: Found a good second-hand car and need the financing arranged.
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Proforma invoice from the dealer · Address proof, if different from Aadhaar
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR (2 years) · Last 12 months' bank statements · Proforma invoice from the dealer · Business address proof
- Note under documents: Buying used? The lender will also want the car's RC, its insurance and a valuation report.
- FAQ (4):
  - **Can I get a loan for a used car?** Yes. Several lenders finance used cars, depending on the car's age and condition. The amount is based on what the car is worth, not the asking price.
  - **How much do I need to pay as down payment?** It varies with the lender, the car and your profile. Some finance most of the on-road price; others want a bigger share from you. A larger down payment means a smaller EMI.
  - **Can I buy from any dealer?** For a new car, almost any authorised dealer works. For a used one, lenders may prefer known dealers, or ask for extra checks on a private sale.
  - **Will the car be in my name?** Yes, it's registered to you from day one. The RC also notes the lender's interest. Once you finish paying, you get a no-objection letter and have that note taken off.
- EMI calculator prefilled: ₹8,00,000 · 9.5% · 7 years (the "Car" chip)
- Other loans: Vehicle Refinance · Personal Loan · Home Loan
- Form title: Get help with your car loan

### Loan page: Vehicle Refinance (/loans/vehicle-refinance)

- SEO title: **Vehicle Refinance in Assam | Cars, Taxis & Trucks | Northeast Magnate**
- SEO description: Raise funds on the car, taxi or truck you own, or move your vehicle loan to better terms. We find the lender and handle the paperwork across Assam.
- Headline: Your vehicle can do *more* for you.
- Sub: Raise funds against the car or commercial vehicle you already own, or move your existing vehicle loan to better terms. We find the right lender and handle the paperwork.
- Who it's for:
  - **Car owners who need funds**: Your car is paid off, or nearly, and you need money for something else.
  - **Taxi and commercial vehicle owners**: A taxi, pickup or truck can back a loan for repairs or another vehicle.
  - **Business owners with company vehicles**: Vehicles in the firm's name can help raise working capital.
  - **Anyone paying a high-rate vehicle loan**: Moving to a lender with better terms could ease your monthly outgo.
- Documents tab "Salaried": PAN card · Aadhaar card · RC book (registration certificate) · Valid vehicle insurance · Last 3 months' salary slips · Last 6 months' bank statements
- Documents tab "Self-employed": PAN card · Aadhaar card · RC book · Valid vehicle insurance · ITR (2 years) · Last 12 months' bank statements · Business proof
- Note under documents: The lender will check your vehicle's age and value. The exact list depends on the bank.
- FAQ (4):
  - **How much can I get against my vehicle?** It depends on what your vehicle is worth today, how old it is, and your income. The lender values the vehicle and decides the amount. We'll tell you honestly what to expect before you apply.
  - **Can I refinance a commercial vehicle like a taxi or truck?** Yes. Many lenders refinance taxis, pickups and trucks. They look at the vehicle's age and condition, and at how much it earns for you.
  - **My vehicle loan isn't fully paid yet. Can I still refinance?** Often, yes. The new lender pays off your current loan and you continue with them. Most lenders want to see some months of regular EMIs first. Your current bank may charge a fee to close the loan early, so we'll check together whether the move is worth it.
  - **Will the vehicle stay with me?** Yes. You keep using it as usual. The lender's name is added to your RC until the loan is repaid, and then it is removed.
- EMI calculator prefilled: ₹3,00,000 · 12% · 3 years (the "Refinance" chip)
- Other loans: Car Loan · Business Loan · Balance Transfer
- Form title: Get help with your vehicle refinance

### Loan page: Balance Transfer (/loans/balance-transfer)

- SEO title: **Loan Balance Transfer in Assam | Switch Lenders | Northeast Magnate**
- SEO description: Paying too much on an existing loan? We check whether switching is worth it after charges, then handle the move to a new lender, with a top-up if you need one.
- Headline: Your loan, *on fairer terms.*
- Sub: Already paying a home, property or personal loan? If another lender offers better terms, we help you move it, with a top-up if you need extra funds. We check the numbers first, so you only switch when it's worth it.
- Who it's for:
  - **Home loan borrowers**: Your rate hasn't come down while new borrowers are offered less.
  - **Property loan borrowers**: Want a longer tenure, a lighter EMI or simply better service.
  - **Personal loan borrowers**: Carrying a costly personal loan you'd like to make lighter.
  - **Anyone who needs a top-up**: Want extra funds added on top of the balance you're moving.
- Documents tab "Salaried": PAN card · Aadhaar card · Last 3 months' salary slips · Last 6 months' bank statements · Statement of your current loan · Foreclosure letter from your current lender · Property papers (home and property loans)
- Documents tab "Self-employed": PAN card · Aadhaar card · ITR with computation (2 years) · Last 12 months' bank statements · Statement of your current loan · Foreclosure letter from your current lender · Property papers (home and property loans)
- Note under documents: A new lender will want to see a clean record of EMIs on the loan you're moving. Missed payments make a switch harder.
- FAQ (4):
  - **When is a balance transfer worth it?** When what you save over the remaining years is clearly more than the cost of switching: processing fees, legal and valuation charges, and any foreclosure fee. We do this sum with you before anything is filed.
  - **What is a top-up loan?** Extra money the new lender adds on top of the balance it takes over. It's repaid with the same EMI schedule and can work out cheaper than a separate personal loan.
  - **Will my current bank try to stop me?** It can't stop you, but it may offer you a lower rate to stay. If it does, that might be the simplest win of all. We'll help you compare both options honestly.
  - **What happens to my property papers?** When the old loan is closed, your current lender hands the original papers over to the new one. We follow up on this handover so nothing is left hanging.
- EMI calculator prefilled: ₹20,00,000 · 9% · 15 years (no chip selected)
- Other loans: Home Loan · Loan Against Property · Personal Loan
- Form title: Get help with your balance transfer

Every loan page's copy is unique; don't reuse sentences between pages.

## Loans overview (/loans)

- SEO title: All Loans | Home, Business, Personal & More | Northeast Magnate
- SEO description: Home, property, business, personal, car, vehicle refinance and balance transfer loans. Compare banks and NBFCs with one advisor in Assam and the Northeast.
- Hero: breadcrumb "Home / Loans" · label "■ ALL LOANS" · headline "Find the right loan for your *next step.*" · sub "Seven kinds of loans, many banks, one advisor who does the running around for you." · buttons "Get a free call back →" and "Talk on WhatsApp"
- All loans grid: same tabs and cards as the home page (All · For families · For business), with the "Not sure which loan?" card last.
- Quick guide: label "■ QUICK GUIDE" · title "Not sure? Start with *what you need.*"
  - I want to buy, build or extend a house → Home Loan
  - I need funds and I own land or a house → Loan Against Property
  - I want to grow my shop or business → Business Loan
  - I need money for a wedding, treatment or emergency → Personal Loan
  - I want to buy a new or used car → Car Loan
  - I need funds and I own a car or commercial vehicle → Vehicle Refinance
  - I'm paying a loan and want better terms → Balance Transfer
- At a glance: label "■ AT A GLANCE" · columns Loan · Best for · Needs security? · Typical documents ("6 documents · View list", linking to the loan page's documents section)

  | Loan | Best for | Needs security? |
  |---|---|---|
  | Home Loan | Buying, building or extending a home | Yes, the property |
  | Loan Against Property | Raising funds on land or a house you own | Yes, your property |
  | Business Loan | Stock, growth or a new branch | Depends on the lender |
  | Personal Loan | A wedding, treatment, studies or an emergency | Usually no |
  | Car Loan | A new or used car | Yes, the car |
  | Vehicle Refinance | Raising funds on a car or commercial vehicle you own | Yes, your vehicle |
  | Balance Transfer | Moving a loan you're paying to better terms | Same as your current loan |

  Note: "General guide only. Every bank has its own rules, and we'll tell you exactly what applies to you."
- Help panel: "Still deciding? Tell us your situation in one message and we'll suggest the right loan." · "Get a free call back →" · "Talk on WhatsApp"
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
- Buttons: Get a free call back → · Talk on WhatsApp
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
- Errors: Please enter a valid 10-digit mobile number. · Please tell us your name. · Please accept to continue. · Please choose your city or district. · Please choose a loan type.
- Placeholders: Choose your city · Choose a loan · Any time; optional fields are marked "Optional"
- City list: the coverage cities, plus "Other" (shows a text field). Loan type list: every loan, plus "Not sure yet"
- Best time to call: Morning · Afternoon · Evening

## SEO meta (examples)

- Home: **Northeast Magnate | Loan Advisor in Silchar & Assam** | "Home, business, personal and property loans from top banks. We compare lenders, handle your documents and follow up until disbursal."
- Home loan: **Home Loan in Assam | Compare Banks | Northeast Magnate**
- EMI page: **EMI Calculator | Home, Personal & Business Loans | Northeast Magnate**
- Silchar: **Home Loan in Silchar | Local Loan Advisor | Northeast Magnate**
