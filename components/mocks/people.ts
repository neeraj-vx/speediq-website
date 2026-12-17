/* The people in the mockups. The product screens show a fictional Brightwater Home Services workspace,
   and every person in them (customers, staff) has a profile photo instead of an initials circle.
   Photos are free stock portraits (see public/people/CREDITS.md), 256px face crops, one file per person:
   public/people/<first-last>.jpg. Swap a photo by replacing its file.

   `personPhoto(name)` takes a full name ("Daniela Reyes"), a staff first name ("Maya") or a staff
   initials badge ("MC"). A name with no photo returns undefined and the avatar falls back to initials. */

const FULL: Record<string, string> = {
  // customers
  "Daniela Reyes": "daniela-reyes",
  "Marcus Bell": "marcus-bell",
  "Nora Hughes": "nora-hughes",
  "Alan Rowe": "alan-rowe",
  "Lena Ortiz": "lena-ortiz",
  "Priya Nair": "priya-nair",
  "Carlos Mendez": "carlos-mendez",
  "Jordan Park": "jordan-park",
  "Wendy Cho": "wendy-cho",
  "Tom Whitaker": "tom-whitaker",
  "Sofia Marin": "sofia-marin",
  "Hannah Kim": "hannah-kim",
  "Isabel Moreno": "isabel-moreno",
  "Greg Sullivan": "greg-sullivan",
  "Beatrice Lang": "beatrice-lang",
  "Raymond Ellis": "raymond-ellis",
  "Dale Foster": "dale-foster",
  "Hannah Brooks": "hannah-brooks",
  // team
  "Maya Collins": "maya-collins",
  "Sam Ortega": "sam-ortega",
  "Jess Whitfield": "jess-whitfield",
  "Marco Diaz": "marco-diaz",
  "Andre Powell": "andre-powell",
  "Alex Morgan": "alex-morgan",
  "Raj Chopra": "raj-chopra",
  "Taylor Brooks": "taylor-brooks",
  "Riley Chen": "riley-chen",
  "Casey Marlow": "casey-marlow",
  "Jamie Okafor": "jamie-okafor",
};

/** Staff are sometimes shown by first name only (a rep in a routing diagram, "Assigned to Maya"). */
const FIRST: Record<string, string> = {
  Maya: "maya-collins",
  Sam: "sam-ortega",
  Jess: "jess-whitfield",
  Marco: "marco-diaz",
  Andre: "andre-powell",
  Alex: "alex-morgan",
  Raj: "raj-chopra",
  Taylor: "taylor-brooks",
  Riley: "riley-chen",
};

/** The two-letter owner badges on lead cards. */
const BADGE: Record<string, string> = { MC: "maya-collins", RC: "riley-chen", TB: "taylor-brooks", SO: "sam-ortega" };

export function personPhoto(name: string): string | undefined {
  const slug = FULL[name] ?? FIRST[name] ?? BADGE[name];
  return slug ? `/people/${slug}.jpg` : undefined;
}
