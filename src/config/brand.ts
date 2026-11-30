/**
 * Public brand. Every public surface reads from this file.
 */
export const brand = {
  name: "ONLY GOOD GAMES",
  legalName: "Only Good Games",
  nameNote: "Original HTML5 games, licensed to operators.",
  tagline: "Premium games for licensed operators.",
  subhead:
    "A cinematic catalog of original browser games, built for partners who want software they can evaluate and license.",
  description:
    "Only Good Games designs original HTML5 games and licenses the software to operators worldwide. Public demonstrations use virtual credits with no monetary value.",
  email: "partners@onlygoodgames.example",
  supportEmail: "support@onlygoodgames.example",
  location: "Distributed studio",
  startingCredits: 1000,
  simulationLabel:
    "Simulation only. Virtual credits have no monetary value and cannot be deposited, withdrawn, or redeemed.",
} as const;

export const navigation = [
  { href: "/#games", label: "Play" },
  { href: "/#games", label: "Games" },
  { href: "/technology", label: "Technology" },
  { href: "/partners", label: "Partners" },
  { href: "/about", label: "About" },
] as const;
