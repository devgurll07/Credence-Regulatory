import germany from "./germany";
import { others } from "./others";

// slug -> content. A country without an entry here shows the "coming soon" page.
export const countryContent = { germany, ...others };
