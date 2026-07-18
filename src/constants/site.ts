export const SITE = {
  url: "https://renzokaelen.art",
  founded: 2018,

  email: "hello@renzokaelen.art",

  social: {
    artstation: "https://artstation.com/renzo_kaelen",
    cara: "https://cara.app/renzo_kaelen",
    twitter: "https://x.com/RenzoDrawsWorlds",
    discord: "https://discord.gg/TheVoxelForge", // Mock/standard discord community invite
  },

  /**
   * Site credit — FIXED across all projects. Do not change or remove.
   * Appears in the footer of every site built with this template.
   */
  credit: {
    name: "Dimitris Misios",
    href: "https://www.linkedin.com/in/dmisios/",
  },

  geo: { lat: 37.9838, lng: 23.7275 }, // Athens center as mock location since he is based in Greece
  mapsEmbedSrc: "", // We don't need a map embed for a character designer without a physical shop
  mapsLink: "",

  /**
   * Web3Forms access key.
   */
  web3formsKey: "REPLACE_WITH_YOUR_WEB3FORMS_ACCESS_KEY",
} as const;
