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
    "Across five festive days, enjoy campus traditions, playful activities and a week-long act of giving. Event times and venues will be shared once confirmed.",
};

export type EventEntry = {
  id: string;
  day: string;
  date: string;
  title: string;
  subtitle: string;
  organizer: string;
  description: string;
  time: string;
  location: string;
  icon: "tree" | "hunt" | "sparkles" | "gift" | "heart";
};

// Public programme details stay editable here; unconfirmed logistics remain explicit.
export const events: EventEntry[] = [
  {
    id: "tree-decoration",
    day: "Monday",
    date: "7 December 2026",
    title: "Christmas Tree Decoration",
    subtitle: "A little festive magic, made together.",
    organizer: "Student Council / CASO",
    description:
      "Join the campus tree decoration and help bring a festive feeling to the week.",
    time: "To be confirmed",
    location: "To be confirmed",
    icon: "tree",
  },
  {
    id: "treasure-hunt",
    day: "Tuesday",
    date: "8 December 2026",
    title: "Treasure Hunt",
    subtitle: "Recreational Activities",
    organizer: "Innovation Circuit Sports Club",
    description:
      "Follow the clues in a campus treasure hunt as part of the week’s recreational activities.",
    time: "To be confirmed",
    location: "To be confirmed",
    icon: "hunt",
  },
  {
    id: "kala-katha",
    day: "Wednesday",
    date: "9 December 2026",
    title: "Kala Katha",
    subtitle: "Entrepreneurship Activities",
    organizer: "Kala Katha Entrepreneurship Club",
    description:
      "Enjoy a day of Kala Katha and entrepreneurship activities led by the Kala Katha Entrepreneurship Club.",
    time: "To be confirmed",
    location: "To be confirmed",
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
    time: "To be confirmed",
    location: "To be confirmed",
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
    time: "To be confirmed",
    location: "To be confirmed",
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
