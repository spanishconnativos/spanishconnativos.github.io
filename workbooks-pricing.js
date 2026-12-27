/* Spanish con Nativos — ÚNICO ARCHIVO DE PRECIOS / SINGLE PRICING FILE.
   mode: "scheduled" = automático por fecha; "regular" = precio normal;
   "launch" = promoción manual hasta cambiar el modo.
   Fechas ISO con el desfase de Ciudad de México (-06:00 en diciembre).
   endsAt EXCLUYE la fecha indicada: 26 de diciembre 00:00 termina la oferta.
   Cantidades en centavos de USD: 2499 representa $24.99.
*/
window.SCN_PRICING = {
  promotion: {
    mode: "scheduled",
    startsAt: "2026-12-19T00:00:00-06:00",
    endsAt: "2026-12-26T00:00:00-06:00",
    timeZone: "America/Mexico_City"
  },
  individual: {
    listening: { regular: 799, launch: 599 },
    survival: { regular: 1499, launch: 999 },
    A1: { regular: 2499, launch: 1999 },
    A2: { regular: 2499, launch: 1999 },
    B1: { regular: 2999, launch: 2499 },
    B2: { regular: 2999, launch: 2499 },
    C1: { regular: 3499, launch: 2999 },
    C2: { regular: 3499, launch: 2999 }
  },
  // Independent offer for María. Does not reopen the December campaign.
  productOffers: {
    "B1B2-EP01": {
      regular: 1199, launch: 899,
      promotion: {
        mode: "scheduled",
        startsAt: "2027-01-03T00:00:00-06:00",
        endsAt: "2027-01-10T00:00:00-06:00",
        timeZone: "America/Mexico_City"
      }
    }
  },
  bundles: [
    { id: "BEGINNER-PACK", levels: ["A1", "A2"], regular: 4499, launch: 3499,
      title: { en: "Beginner Pack", es: "Paquete Beginner" },
      desc: { en: "The A1 and A2 reading workbooks: everyday situations, core vocabulary, grammar and conversation.", es: "Los cuadernillos A1 y A2: situaciones cotidianas, vocabulario esencial, gramática y conversación." } },
    { id: "INTERMEDIATE-PACK", levels: ["B1", "B2"], regular: 5499, launch: 4499,
      title: { en: "Intermediate Pack", es: "Paquete Intermediate" },
      desc: { en: "The B1 and B2 reading workbooks: Mexican culture, narration, hypotheses and fluent conversation.", es: "Los cuadernillos B1 y B2: cultura mexicana, narración, hipótesis y conversación fluida." } },
    { id: "ADVANCED-PACK", levels: ["C1", "C2"], regular: 6499, launch: 5499,
      title: { en: "Advanced Pack", es: "Paquete Advanced" },
      desc: { en: "The C1 and C2 reading workbooks: critical reading, nuanced language, argument and writing.", es: "Los cuadernillos C1 y C2: lectura crítica, matices del idioma, argumentación y escritura." } }
  ]
};
