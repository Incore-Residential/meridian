// Meridian Rental Rates, December 28. Codes are scoped to each bed/bath group.
// The Convergence and The Pinnacle share the same sample illustration.
export const residences = [
  {
    beds: 1, baths: 1,
    plans: [
      { code: "A", name: "The Zenith", sqft: 775, rent: 1599, illustration: 2 },
      { code: "B", name: "The Meridian", sqft: 852, rent: 1655, illustration: 3 },
      { code: "C", name: "The Longitude", sqft: 838, rent: 1755, illustration: 1 },
    ],
  },
  {
    beds: 2, baths: 2,
    plans: [
      { code: "A", name: "The Convergence", sqft: 1090, rent: 2125, illustration: 4 },
      { code: "B", name: "The Pinnacle", sqft: 1136, rent: 2225, illustration: 4 },
    ],
  },
  {
    beds: 3, baths: 2,
    plans: [{ code: "A", name: "The Summit", sqft: 1318, rent: 2525, illustration: 6 }],
  },
];

export const formatRent = (rent: number) => `$${rent.toLocaleString("en-US")}`;
export const startingRent = formatRent(Math.min(...residences.flatMap(group => group.plans.map(plan => plan.rent))));
export const openingSpecial = "2 months free on a 14-month lease";
