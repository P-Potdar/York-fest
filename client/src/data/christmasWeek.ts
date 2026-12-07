export const campusIdentity = {
  name: "University of York",
  campus: "Mumbai Campus",
  eventName: "Christmas Week 2026",
  startDate: "2026-12-07",
  endDate: "2026-12-11",
  dateLabel: "7–11 December 2026",
  timezone: "Asia/Kolkata",
  supportingLine:
    "Celebrate the season of joy, togetherness, creativity and unforgettable campus memories.",
  aboutLine:
    "Across five festive days, enjoy campus traditions, playful activities and a week-long act of giving.",
};

export type EventEntry = {
  id: string;
  day: string;
  date: string;
  title: string;
  subtitle: string;
  organizer: string;
  description: string;
  icon: "tree" | "hunt" | "sparkles" | "gift" | "heart";
};

// Public programme details stay editable here; unconfirmed logistics remain explicit.
export const events: EventEntry[] = [
  {
    id: "kala-katha-tree-decoration",
    day: "Monday",
    date: "7 December 2026",
    title: "Christmas Tree Decoration",
    subtitle: "Kala Katha — Mistletoe Market",
    organizer: "Kala Katha Entrepreneurship Club / Student Council / CASO",
    description:
      "Kala Katha brings a Mistletoe Market with Clickmas, Mangfu, Candycane Lane and Sleigh the Game.",
    icon: "tree",
  },
  {
    id: "sports-activities",
    day: "Tuesday",
    date: "8 December 2026",
    title: "Innovation Circuit & Sports Club",
    subtitle: "Treasure Hunt, Sports and Recreational Activities",
    organizer: "Innovation Circuit and Sports Club",
    description:
      "Join the Treasure Hunt hosted by Innovation Circuit, and take part in fun, active sports activities led by the Sports Club.",
    icon: "hunt",
  },
  {
    id: "entrepreneurship-brand-quiz",
    day: "Wednesday",
    date: "9 December 2026",
    title: "Entrepreneurship Activities",
    subtitle: "Brand Quiz",
    organizer: "Entrepreneurship Club",
    description:
      "Take part in a brand quiz hosted by the Entrepreneurship Club.",
    icon: "sparkles",
  },
  {
    id: "secret-santa",
    day: "Thursday",
    date: "10 December 2026",
    title: "Secret Santa",
    subtitle: "Together with Prof. Bob Doherty’s Farewell",
    organizer: "Interaction Circuit Commons",
    description:
      "Share a thoughtful gift and a personal message for a little end-of-term cheer.",
    icon: "gift",
  },
  {
    id: "hope-drive",
    day: "Friday",
    date: "11 December 2026",
    title: "HOPE — Donation Drive",
    subtitle: "Culminating in an orphanage visit",
    organizer: "HOPE",
    description:
      "The HOPE donation drive continues throughout Christmas Week and culminates in an orphanage visit.",
    icon: "heart",
  },
];

// Additional activity categories remain clearly unconfirmed until details are available.
export const otherActivityIdeas = [
  "Christmas Carnival",
  "Festive Games and Challenges",
  "Music, Dance and Performances",
  "Christmas Photography Corner",
  "Christmas Party and Celebrations",
].map((title) => ({
  title,
  status: "Details to be confirmed",
}));

export const secretSanta = {
  rules: ["Include a written card or personal message with each gift."],
};

export const galleryPlaceholders = [
  { id: "decorations", title: "Campus decorations", caption: "Add a real campus photo" },
  { id: "together", title: "Together on campus", caption: "Add a real student photo" },
  { id: "moments", title: "Week highlights", caption: "Add a real event photo" },
];

export const contactDetails = {
  email: "",
  note: "Event contact details to be confirmed.",
};
