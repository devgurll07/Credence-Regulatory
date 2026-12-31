// The countries shown in the moving flag section on the home page.
// Order = order in the slider. The first one is in the centre when the page opens.
//
// ready: false -> the country page shows "Coming soon" with the enquiry form.
// ready: true  -> the card says "View services". Set it only when that country's content is live.
// href         -> optional. Sends the card to another page instead of /countries/<slug>.
//
// Large flag images are in public/flags/large/ and are named by the iso code in small letters.
export const countryPages = [
  { slug: "india", iso: "IN", name: "India", ready: true, href: "/services" },
  { slug: "germany", iso: "DE", name: "Germany", ready: false },
  { slug: "united-states", iso: "US", name: "United States", ready: false },
  { slug: "united-kingdom", iso: "GB", name: "United Kingdom", ready: false },
  { slug: "united-arab-emirates", iso: "AE", name: "United Arab Emirates", ready: false },
  { slug: "singapore", iso: "SG", name: "Singapore", ready: false },
  { slug: "australia", iso: "AU", name: "Australia", ready: false },
  { slug: "canada", iso: "CA", name: "Canada", ready: false },
  { slug: "japan", iso: "JP", name: "Japan", ready: false },
  { slug: "france", iso: "FR", name: "France", ready: false },
  { slug: "netherlands", iso: "NL", name: "Netherlands", ready: false },
  { slug: "italy", iso: "IT", name: "Italy", ready: false },
  { slug: "spain", iso: "ES", name: "Spain", ready: false },
  { slug: "switzerland", iso: "CH", name: "Switzerland", ready: false },
  { slug: "south-korea", iso: "KR", name: "South Korea", ready: false },
  { slug: "brazil", iso: "BR", name: "Brazil", ready: false },
];

export const countryHref = (c) => c.href || `/countries/${c.slug}`;
export const largeFlag = (c) => `/flags/large/${c.iso.toLowerCase()}.webp`;
