export interface NearbyPerson {
  initials: string;
  name: string;
  skill: string;
  distanceKm: number;
  top: string;
  left: string;
}

export const nearbyPeople: NearbyPerson[] = [
  { initials: "AO", name: "Aoife O'Brien", skill: "Brand Design", distanceKm: 0.3, top: "8%", left: "18%" },
  { initials: "CK", name: "Ciarán Kelly", skill: "Backend · Go", distanceKm: 0.7, top: "62%", left: "6%" },
  { initials: "SM", name: "Saoirse M.", skill: "UX Research", distanceKm: 1.1, top: "40%", left: "70%" },
];

export interface ExchangeListing {
  initials: string;
  name: string;
  offering: string;
  wanting: string;
}

export const exchangeListings: ExchangeListing[] = [
  { initials: "SM", name: "Saoirse M.", offering: "Brand design", wanting: "Backend dev" },
  { initials: "DF", name: "Darragh F.", offering: "React / TS", wanting: "Accounting" },
  { initials: "LB", name: "Liam B.", offering: "Legal advice", wanting: "UI design" },
];
