// Which picture each service uses. The files are in public/images/light/home/ (without .webp here).
// A service is matched by its slug first, then by its menu group, then by its icon.
const BY_SLUG = {
  "lease-rent-agreement": "property",
  "property-registry": "property",
  "contract-drafting": "legal-ca-cs",
  "business-contracts": "networking",
  "franchise-agreement": "networking",
  "legal-notices": "legal-ca-cs",
  "police-cyber-fraud-complaint": "compliance",
  "consumer-complaint-rti": "legal-ca-cs",
  "copyright-registration": "ipr-export-import",
  "document-attestation": "global-services",
  "loan-project-reports": "global-compliance",
  "import-export-code": "import-export",
  "lmpc-certificate": "lmpc-wpc",
  "epr-certificate": "environmental",
  "pims-registration": "import-export",
  "apeda-registration": "import-export",
  "sims-registration": "import-export",
  "chims-registration": "import-export",
  "psara-license": "compliance",
  "wpc-vno": "lmpc-wpc",
  "bpo-license": "offices",
  "certificate-of-origin": "import-export",
  "freight-forwarding": "freight",
  "model-approval": "lmpc-wpc",
  "weight-and-measurement": "lmpc-wpc",
  "gem-registration": "global-compliance",
  "director-nomination": "business-setup",
};
const BY_GROUP = {
  "IPR Registration": "trademark",
  "Company Setup": "business-setup",
  "Taxation & Filing": "global-compliance",
  Litigation: "legal-ca-cs",
  "Criminal Cases": "legal-ca-cs",
};
const BY_ICON = {
  Globe: "business-setup",
  Copyright: "trademark",
  ShieldCheck: "compliance",
  Plane: "immigration",
  Scale: "legal-ca-cs",
  Building2: "offices",
  Factory: "manufacturing",
  Ship: "import-export",
  Home: "property",
  Handshake: "networking",
};

export const imageFor = (s) =>
  `/images/light/home/${BY_SLUG[s.slug] || BY_GROUP[s.group] || BY_ICON[s.icon] || "legal-licences"}.webp`;
