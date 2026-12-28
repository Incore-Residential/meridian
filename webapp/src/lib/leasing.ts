// Meridian Rental Rates, December 28. Codes are scoped to each bed/bath group.
// Keep the reference illustrations separate until their plan names are confirmed.
export const residences = [
  {
    beds: 1, baths: 1,
    plans: [
      { code: "A", sqft: 775, rent: 1599 },
      { code: "B", sqft: 852, rent: 1655 },
      { code: "C", sqft: 838, rent: 1755 },
    ],
    illustrations: [1, 2, 3],
  },
  {
    beds: 2, baths: 2,
    plans: [
      { code: "A", sqft: 1090, rent: 2125 },
      { code: "B", sqft: 1136, rent: 2225 },
    ],
    illustrations: [4],
  },
  {
    beds: 3, baths: 2,
    plans: [{ code: "A", sqft: 1318, rent: 2525 }],
    illustrations: [6],
  },
];

export const formatRent = (rent: number) => `$${rent.toLocaleString("en-US")}`;
export const startingRent = formatRent(Math.min(...residences.flatMap(group => group.plans.map(plan => plan.rent))));
export const openingSpecial = "2 months free on a 14-month lease";
