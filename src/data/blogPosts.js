// Articles that ship with the website. They need no database.
// Articles written in the admin panel are added to these on the blog page. If both have the same slug, the admin one is shown.
//
// Text format of "content": ## heading, ### small heading, - list, > note, **bold**, [link](/page), ![text](/image.png)
// Keep one empty line between blocks. Rules were checked on 31 December 2026. Have an expert review an article before it goes live.
const author = "Credence Regulatory";
const date = "2026-12-31T12:00:00+05:30";
const img = (f) => `/images/light/blog/${f}.webp`;
const post = (p) => ({ author, published_at: date, updated_at: date, featured: false, ...p, content: p.content.trim() });

const note = "> This article is general information, not legal advice. Rules, dates and fees change. Check the official source or ask us before you act.";

export const blogPosts = [
  post({
    slug: "lmpc-certificate-guide-2026",
    title: "LMPC Certificate in 2026: Who Needs It, What the Label Must Show and What Changed",
    category: "LMPC",
    cover_url: img("lmpc"),
    excerpt: "Registration for importers, packers and manufacturers of packaged goods, the label declarations and the new yearly update.",
    content: `
If you import, pack or manufacture goods that are sold in a sealed retail pack in India, the label is a legal document. The Legal Metrology (Packaged Commodities) Rules, 2011 decide what must be printed on it and who has to register. The registration is commonly called the LMPC certificate.

The rules changed in 2026, and older guides still describe a certificate that has to be renewed. Here is the current picture.

## Who needs the LMPC registration

- Importers of pre-packed goods that are sold at retail in India
- Manufacturers who pack their own products
- Packers who pack goods for themselves or for another brand

Rule 27 gives 90 days from the start of the activity to apply. For importers it is safer to apply before the first shipment, because customs can ask for the registration and for a correct label at clearance.

Some packs fall outside the main rules. Examples are very small packs of 10 g or 10 ml and less, with exceptions such as tobacco and pan masala, and many packs above 25 kg or 25 litres. Do not assume an exemption. Check it for your product.

## What the label must show

![Key declarations on a retail pack](/images/blog/lmpc-label.png)

- Name and address of the manufacturer, packer or importer
- Common or generic name of the product
- Net quantity in standard units, or the number of pieces
- Month and year of manufacture
- Maximum retail price including all taxes
- Unit sale price, where the rule applies
- Consumer care contact details
- Country of origin for imported goods
- Dimensions, when the size matters to the buyer

Online listings need the same information, except the month and year of manufacture. The delivered pack must still carry everything.

## What changed in 2026

### No more renewal, but a yearly update

Since the amendment of 29 May 2026, a registration stays valid until it is cancelled. In return, registered companies and firms must update their details online every year. This covers the address, the products and quantities of the previous year and the country of origin.

### A named director

A company has to name the director who is responsible for compliance. Decide this inside the company before you apply.

### Labelling in some bonded warehouses

Importers may add the declarations in bonded warehouses run by certain certified operators (AEO Tier 2 and Tier 3). Every pack must be fully labelled before it leaves the warehouse.

### Country of origin filter for online sellers

E-commerce companies that sell imported products must offer a searchable and sortable country of origin filter from 1 July 2027. The start was first planned for 2026 and was then moved.

## Documents to keep ready

- PAN, GST registration and company documents
- Import Export Code, for importers
- Address proof of the office and of each place where goods are packed, stored or labelled
- List of products
- Sample label with all declarations
- Name and details of the responsible director
- Authorisation of the person who signs

## Common mistakes

- Printing a foreign label and planning to add the Indian sticker after sale has started
- Showing the net quantity in units that are not permitted
- Leaving out the unit sale price
- Using an old address on the pack after the office has moved
- Forgetting the yearly update because there is no renewal any more

## How we can help

We check whether your product is covered, review the label before you print it, and prepare the application. See our [LMPC service page](/services/lmpc-certificate) or [send us your label](/contact) for a first check.

${note}

**Official source:** [Department of Consumer Affairs, Legal Metrology](https://consumeraffairs.nic.in)
`,
  }),

  post({
    slug: "epr-registration-india-guide-2026",
    title: "EPR Registration in India: Plastic, E-Waste, Batteries and the New Common Portal",
    category: "EPR",
    cover_url: img("epr"),
    excerpt: "Who has to register with CPCB, how the targets work and what changed for producers, importers and brand owners in 2026.",
    content: `
Extended Producer Responsibility, or EPR, means that a business stays responsible for its product or packaging after the customer has thrown it away. In India the system is run by the Central Pollution Control Board (CPCB). You register, receive a target, meet it through registered recyclers and file a return.

## Which products are covered

- **Plastic packaging:** rigid, flexible, multilayered and compostable packaging
- **E-waste:** electrical and electronic equipment
- **Batteries:** portable, automotive, industrial and electric vehicle batteries, also when they are inside a device
- **Waste tyres**
- **Used oil**
- **Non-ferrous metal scrap:** aluminium, copper, zinc and their alloys, since 1 April 2026

One product can fall under several streams. A Bluetooth speaker, for example, can need e-waste, battery and plastic packaging compliance at the same time.

## Who has to register for plastic packaging

- **Producers**, who make plastic packaging
- **Importers**, who bring in packaging or packaged goods
- **Brand owners**, who sell products under their own brand

There is special treatment for micro and small brand owners. Their EPR obligation passes to the supplier of the packaging. Exceptions differ between the waste rules, so check each stream on its own. Micro enterprises, for instance, are outside the E-Waste Rules, but the battery rules have no similar general exemption.

## How it works in four steps

![EPR for plastic packaging in four steps](/images/blog/epr-process.png)

### Step 1: Find your role and stream

List your products, the packaging materials and your role for each of them. The same company can be a producer for one item and an importer for another.

### Step 2: Register

The application is made online with company documents, product details and quantities.

### Step 3: Meet the target

The target depends on the material and on past quantities. It is met with certificates from registered recyclers or processors. Plastic packaging also has recycled content and reuse targets.

### Step 4: File the return

Returns have fixed dates for each stream. A missed target can lead to environmental compensation, and paying it does not cancel the obligation.

## What changed in 2026

- **Common EPR Portal:** the separate plastic portal was closed on 28 June 2026. Plastic packaging registration, returns and certificates moved to the [Common EPR Portal](https://epr.cpcb.gov.in).
- **New plastic rules:** the amendment of 31 March 2026 revised the recycled content and reuse targets.
- **Unregistered suppliers:** a CPCB notice of 27 August 2026 restricts dealings with plastic businesses that are not registered. Ask your packaging supplier for the registration number.
- **Return dates:** the plastic return is normally due on 30 June after the financial year. For 2025-26 the date for producers, importers and brand owners was moved to 31 December 2026. Always check the latest CPCB notice, because dates have been extended more than once.

## Documents to keep ready

- PAN, GST and company registration
- Import Export Code, for importers
- Product and packaging list with material and weight
- Purchase and sales data by year
- Details of packaging suppliers and their registration numbers
- Authorised person and signature

## Common mistakes

- Registering for packaging and forgetting the battery inside the product
- Estimating packaging weight without weighing a sample
- Buying certificates from a recycler without checking its registration
- Waiting for the return date to start collecting data

## Selling abroad as well

EPR exists in many countries, but each registration is national. An Indian registration does not cover Germany or France. Read about [packaging registration in Germany](/countries/germany/packaging-epr-lucid) if you export there.

Need help with your stream and target? See our [EPR service page](/services/epr-certificate) or [contact us](/contact).

${note}

**Official source:** [CPCB Common EPR Portal](https://epr.cpcb.gov.in)
`,
  }),

  post({
    slug: "trademark-registration-india-step-by-step",
    title: "Trademark Registration in India: Steps, Fees and Mistakes to Avoid",
    category: "Trademark",
    cover_url: img("trademark"),
    excerpt: "From the first search to the certificate: classes, government fees, objections, opposition and renewal explained simply.",
    content: `
A trademark protects the name, logo or other sign that customers use to recognise your business. Registering a company or buying a domain does not give you this protection. The trademark application is a separate step with the Trade Marks Registry.

## What can be registered

- Brand names and product names
- Logos
- Slogans that are distinctive
- Shapes, sounds and colour combinations, when customers connect them with one business

A mark that only describes the product is hard to register. "Fresh Milk" for milk tells the buyer what is inside, not who sells it.

## The process step by step

### 1. Search

Look for identical and similar marks in the same field, including marks that sound alike. A search does not guarantee registration, but it can save you from changing a brand after launch.

### 2. Choose the classes

Goods and services are divided into 45 classes. Clothing is in class 25 and software services are in class 42, for example. The protection covers what you list, so think about what you will sell in the next few years.

### 3. File the application

The application is made on Form TM-A. The government fee is charged per mark and per class:

- **₹4,500** online for individuals, recognised startups and small enterprises
- **₹9,000** online for other applicants, such as larger companies

Paper filing costs more. To use the lower fee, a business needs proof of its status, such as Udyam registration or startup recognition.

After filing you may use the ™ sign. The ® sign is allowed only after registration.

### 4. Examination

The examiner checks the application and may raise objections, usually because the mark is descriptive or similar to an earlier one. The reply has a strict deadline, normally 30 days from receiving the report.

### 5. Publication and opposition

An accepted mark is published in the Trade Marks Journal. Other people have four months to oppose it.

### 6. Registration

If nobody opposes, or the opposition fails, the certificate is issued. The whole process often takes a year or longer, and more if there is an objection or opposition.

## Validity

A registration lasts ten years, counted from the filing date, and can be renewed again and again. A mark that is not used for a long period can be challenged, so keep invoices, packaging and advertisements as proof of use.

## Documents to keep ready

- Name, address and type of applicant
- Word mark or a clear logo file
- List of goods and services
- Date of first use, with proof if the mark is already in use
- Udyam or startup certificate for the lower fee
- Signed authorisation for the agent

## Common mistakes

- Printing packaging before the search
- Filing only the logo when the name is what customers remember
- Choosing the wrong class because it looks similar
- Missing the deadline for the reply
- Using the ® sign before registration

## Protection outside India

Trademark rights are territorial. An Indian registration does not stop someone in Germany or the UAE from using the name. You can file in each country or use the Madrid System, which extends an Indian application or registration to selected countries. Our page on [trademarks in Germany and the EU](/countries/germany/trademark-registration) explains the routes.

Want to check a name before you print it? See our [trademark service](/services/trademark-registration) or [send us the name](/contact).

${note}

**Official source:** [IP India: trade mark forms and fees](https://www.ipindia.gov.in/pages/trade-marks/learn/forms-and-official-fees)
`,
  }),

  post({
    slug: "bis-hallmark-huid-guide-jewellers",
    title: "BIS Hallmark and HUID: A Practical Guide for Jewellers and Buyers",
    category: "BIS Hallmark",
    cover_url: img("hallmark"),
    excerpt: "Who must register with BIS, how the six-digit HUID works, what is exempt and where silver hallmarking stands.",
    content: `
A hallmark tells the buyer how pure a piece of jewellery is. In India it is given under the Bureau of Indian Standards (BIS). For gold, it is no longer only a sign of quality. In a large part of the country, a jeweller may sell gold jewellery only when it carries a hallmark.

## What you see on hallmarked gold

- The BIS mark
- The purity in carat and fineness, for example 22K916 or 18K750
- The **HUID**, a six-digit code of letters and numbers

The HUID is different for every piece. It links the article to the jeweller, the testing centre and the purity. Since 1 April 2023, hallmarked gold has to carry it.

## Where hallmarking is mandatory

Mandatory gold hallmarking started in June 2021 and has been extended district by district. After the amendment of 3 August 2026 it covers 392 districts. Look at the current BIS list before you open a new shop, because the list grows.

## Who has to register

Every business that sells hallmarked gold or silver articles needs a BIS registration. This includes retailers, wholesalers, distributors and manufacturers. The jeweller registers. The testing and marking is done by a recognised Assaying and Hallmarking Centre.

BIS charges no fee for the jeweller registration and it is valid for lifetime. Each selling location needs attention, so list all your outlets correctly.

## What is outside the mandatory rule

- Jewellers with a yearly turnover of up to ₹40 lakh
- Articles that weigh less than 2 grams
- Kundan, Polki and Jadau jewellery
- Articles made for export
- Gold bullion

A small jeweller may still register voluntarily. Without registration it cannot sell hallmarked jewellery.

## And silver?

Hallmarking of silver is voluntary at present. Since 1 September 2025, silver that is hallmarked also carries a HUID. A jeweller who offers hallmarked silver has to be registered for it.

## Steps for a jeweller

### 1. Check the district and turnover

These two points show whether the mandatory rule applies to you.

### 2. Register with BIS

The application is made online with business, address and turnover details.

### 3. Work with a recognised centre

Send the articles with a proper request. The centre tests the metal, applies the mark and records the HUID.

### 4. Write a complete bill

The bill should show the description of each article, the net weight of the precious metal, the purity and the hallmarking charge.

### 5. Display the information

Customers must be able to see the registration and check the mark. Keep a magnifying glass at the counter.

## How a buyer can check a piece

Open the **BIS Care app**, choose the HUID check and enter the six characters. Compare the type of article, the purity and the jeweller with the piece in your hand and with the bill. If the details do not match, do not buy it before the shop has explained the difference.

## Common mistakes

- Thinking that the hallmarking centre's recognition covers the jeweller as well
- Selling old stock that has a mark but no HUID
- Leaving the purity or the net weight off the bill
- Opening a branch without updating the registration

We help jewellers with registration, documents and changes. See our [BIS and hallmark service](/services/bis-hallmark) or [contact us](/contact).

${note}

**Official source:** [Bureau of Indian Standards: hallmarking](https://www.bis.gov.in)
`,
  }),

  post({
    slug: "global-compliance-checklist-exporters-2027",
    title: "Global Compliance Checklist for 2027: What to Check Before You Sell Abroad",
    category: "Global Compliance",
    cover_url: img("global-compliance"),
    excerpt: "Seven checks for exporters and online sellers, with new rules in Germany, France, the UAE, the UK and Japan.",
    content: `
Many exporters start with the customer and look at compliance when the goods are already at the port. That order is expensive. A missing registration can block a marketplace listing, hold a shipment or make the seller pay for a return.

This checklist shows what to clear before the first order.

## 1. Who is the legal seller?

Decide whether you sell from India, through a local importer or with your own company abroad. This decides who pays import duty, who registers for tax and whose name goes on the label.

## 2. Does the product need approval?

Electronics, toys, cosmetics, food and medical products have their own rules almost everywhere. Some examples:

- **European Union:** CE marking for listed product groups, and a responsible person inside the EU for consumer goods
- **Great Britain:** UKCA or CE marking for many products, plus importer details
- **United States:** FDA, FCC or CPSC steps, depending on the product
- **Japan:** PSE mark for listed electrical products

An Indian certificate or test report rarely replaces these steps, although some test data can be reused.

## 3. Is there an EPR registration?

Packaging, electronics and batteries need a separate registration in many countries.

- **Germany** replaced its packaging act on 12 August 2026. Foreign companies without a branch that ship directly to German customers now need an authorised representative. Small sellers from other EU states have a relief, companies from outside the EU do not.
- **France** has required an authorised representative for every foreign producer since 10 July 2026. From 1 January 2027, producer responsibility for professional packaging covers all sectors, with a few exceptions.
- **United States:** seven states have packaging laws, and the rules differ by state.

## 4. Where do you owe tax?

Stock in a foreign warehouse often creates a VAT duty from the first day. Check the registration threshold, and whether it applies to foreign sellers at all. In the UK and Germany, for example, businesses from outside do not get the normal small-business threshold.

## 5. Are your invoices ready?

Electronic invoicing is spreading. In the **UAE** it becomes mandatory on 1 January 2027 for businesses with yearly revenue of AED 50 million or more, and on 1 July 2027 for smaller businesses in scope. Ask your software provider early.

## 6. Is your brand protected there?

An Indian trademark protects you in India. File in the target country before you launch, because in many countries the first to file has the stronger position.

## 7. Are website and labels in the right language?

Germany expects German safety instructions and a complete legal notice on the website. France requires French for consumer information. Quebec in Canada has strict rules for French on products and packaging.

## Build one calendar

Write every duty into one list with five columns: country, registration, responsible person, next date and proof. Go through it once a month. Most penalties come from a forgotten date and not from a difficult rule.

- Yearly EPR quantities and returns
- VAT and tax returns
- Company accounts and annual filings
- Trademark renewals
- Expiry dates of test reports and certificates
- Contracts with representatives

## Where to read more

We have prepared pages for [ten countries](/countries), with a detailed section on [Germany](/countries/germany). If you already know the product and the country, [send us both](/contact) and we will tell you which registrations to look at first.

${note}
`,
  }),

  post({
    slug: "fssai-licence-new-rules-2026",
    title: "FSSAI Registration or Licence? The New 2026 Limits Explained",
    category: "FSSAI",
    cover_url: img("fssai"),
    excerpt: "The turnover limits rose in April 2026 and renewal is gone. See which category fits your food business now.",
    content: `
Every food business in India needs an FSSAI registration or licence. That includes home kitchens, restaurants, cloud kitchens, traders, transporters, manufacturers and importers. What changed in 2026 is the limit between the categories and the way a licence is kept alive.

If you read an article that still mentions a limit of ₹12 lakh, it is out of date.

## The new turnover limits

These limits apply since 1 April 2026:

- **Basic registration:** yearly turnover up to ₹1.5 crore
- **State licence:** above ₹1.5 crore and up to ₹50 crore
- **Central licence:** above ₹50 crore

## When turnover does not decide

Some activities need a central licence whatever the turnover is. Examples are:

- Importers and exporters of food
- E-commerce food businesses
- Health supplements and nutraceuticals
- Proprietary and non-specified foods
- Food businesses at airports and seaports
- The head office of a business that works in two or more states

Always check your exact kind of business on the FoSCoS portal before you apply. The turnover alone can point you to the wrong category.

## Renewal is gone, the yearly duty is not

Licences and registrations issued from 1 April 2026 have no expiry date. You still have to pay a yearly fee and file the returns that apply to you. If you do not, the licence is treated as suspended until the fee and the penalty are paid.

So the reminder in your calendar should not say "renew licence". It should say "pay the fee and file the return".

## What existing businesses should do

An existing business can move to its new category on the FoSCoS portal. The change is based on a self-declaration, is free of charge, and the licence number stays the same. Check:

- Is the turnover band still right?
- Is the kind of business correct?
- Are the address and the responsible person up to date?
- Do the labels, bills and delivery apps show the right number?

## Street vendors

Vendors, hawkers and food carts that are registered under the Street Vendors Act of 2014 are treated as registered with FSSAI. They do not need a second registration, but the hygiene rules still apply.

## Documents to keep ready

- Photo and identity proof of the owner or responsible person
- Proof of the business address
- List of food products and the kind of business
- Company or partnership documents, where they apply
- Kitchen or plant layout and list of equipment, for manufacturers
- Water test report, for manufacturers and processors
- Import Export Code, for importers

## Steps to apply

### 1. Choose the kind of business

This choice decides the form, the fee and the authority.

### 2. Apply on FoSCoS

Fill in the form, upload the documents and pay the fee.

### 3. Answer questions and inspection

For a licence, the authority can ask for more details or inspect the site.

### 4. Display the certificate

Place it where customers can see it, and print the number on labels and bills as required.

## Common mistakes

- Applying for basic registration although the business sells online or imports
- Using one licence for kitchens at different addresses
- Changing the product range without updating the licence
- Believing that "no renewal" means "no fee"

Not sure which category fits? See our [FSSAI service page](/services/fssai-license) or [ask our team](/contact).

${note}

**Official source:** [FSSAI FoSCoS portal](https://foscos.fssai.gov.in)
`,
  }),
];
