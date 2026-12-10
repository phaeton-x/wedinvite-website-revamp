export type FunctionId = "wedding" | "reception" | "engagement";

export const FUNCTION_STATS: Record<
  FunctionId,
  {
    label: string;
    attending: number;
    awaiting: number;
    declined: number;
    unsent: number;
    invites: number;
    guests: number;
  }
> = {
  wedding: {
    label: "Wedding",
    attending: 250,
    awaiting: 80,
    declined: 50,
    unsent: 150,
    invites: 350,
    guests: 565,
  },
  reception: {
    label: "Reception",
    attending: 310,
    awaiting: 95,
    declined: 40,
    unsent: 120,
    invites: 420,
    guests: 680,
  },
  engagement: {
    label: "Engagement",
    attending: 140,
    awaiting: 36,
    declined: 22,
    unsent: 50,
    invites: 248,
    guests: 390,
  },
};

export const FUNCTION_ORDER: FunctionId[] = [
  "reception",
  "wedding",
  "engagement",
];

export const SAMPLE_GUESTS = [
  {
    name: "Ashvin Raj",
    by: "Priya",
    tag: "Friend",
    headcount: 2,
    statuses: [
      { event: "Wedding", state: "Yet to invite" as const },
      { event: "Reception", state: "Attending" as const },
      { event: "Engagement", state: "Yet to invite" as const },
    ],
  },
  {
    name: "Ashoke family",
    by: "Host",
    tag: "Family",
    headcount: 4,
    statuses: [
      { event: "Wedding", state: "Attending" as const },
      { event: "Reception", state: "Attending" as const },
      { event: "Engagement", state: "Attending" as const },
    ],
  },
  {
    name: "Meera Iyer",
    by: "Karthik",
    tag: "Relative",
    headcount: 3,
    statuses: [
      { event: "Wedding", state: "Yet to invite" as const },
      { event: "Reception", state: "Yet to invite" as const },
      { event: "Engagement", state: "Attending" as const },
    ],
  },
];
