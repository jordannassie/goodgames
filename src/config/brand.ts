/**
 * Temporary brand. Replace these values when the final company name is chosen.
 * Every public surface reads from this file.
 */
export const brand = {
  name: "Velora",
  legalName: "Velora Interactive",
  nameNote: "Velora is a working name until the final brand is selected.",
  tagline: "The Next Generation of Gaming.",
  subhead:
    "Premium browser-based games. Exceptional experiences. Seamless integration.",
  description:
    "Velora designs original HTML5 games and licenses the software to operators worldwide. Public demonstrations use virtual credits with no monetary value.",
  email: "partners@velora.example",
  supportEmail: "support@velora.example",
  location: "Distributed studio",
  startingCredits: 1000,
  simulationLabel:
    "Simulation only. Virtual credits have no monetary value and cannot be deposited, withdrawn, or redeemed.",
} as const;

export const navigation = [
  { href: "/#games", label: "Games" },
  { href: "/#technology", label: "Technology" },
  { href: "/#partners", label: "Partners" },
  { href: "/about", label: "About" },
] as const;
