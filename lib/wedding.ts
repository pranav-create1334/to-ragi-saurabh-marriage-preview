export const wedding = {
  bride: "Ragi Nandha",
  brideFirst: "Ragi",
  groom: "Saurabh Singh",
  groomFirst: "Saurabh",
  monogram: "R&S",
  hashtag: "#RagiWedsSaurabh",
  dateLong: "Sunday, 17 January 2027",
  dateShort: "17 · 01 · 2027",
  dateNumeric: "17.01.2027",
  city: "Rajkot",
  region: "Gujarat, India",
  venue: "Rajkot, Gujarat",
  dateISO: "2027-01-17T19:30:00+05:30",
  dateEndISO: "2027-01-17T23:30:00+05:30",
  price: "₹1,499",
} as const;

export type EventAccent = "green" | "maroon" | "gold" | "rose";

export type WeddingEvent = {
  id: string;
  act: string;
  name: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  dress: string;
  description: string;
  note: string;
  image: string;
  alt: string;
  accent: EventAccent;
};

export const events: WeddingEvent[] = [
  {
    id: "mehndi",
    act: "Act I",
    name: "Mehndi",
    subtitle: "The Opening Act",
    date: "Friday, 15 January 2027",
    time: "4:00 PM onwards",
    venue: "The Courtyard",
    location: "Rajkot, Gujarat",
    dress: "Marigold & Mint",
    description:
      "An afternoon of henna, marigolds and unhurried laughter. Come for the intricate patterns; stay for the stories that come with them.",
    note: "Henna artists · Live folk music · Chai & chaat",
    image: "/images/4.webp",
    alt: "Marigold garlands and hanging lanterns above a decorated courtyard swing in Rajkot",
    accent: "green",
  },
  {
    id: "sangeet",
    act: "Act II",
    name: "Sangeet",
    subtitle: "The Musical",
    date: "Saturday, 16 January 2027",
    time: "7:00 PM onwards",
    venue: "The Grand Ballroom",
    location: "Rajkot, Gujarat",
    dress: "Bollywood Glam",
    description:
      "A night of film songs, choreographed chaos and friendly rivalry. The dance floor is calling — bring your best moves and your loudest cheer.",
    note: "Live band · Dance-offs · Late-night bites",
    image: "/images/3.webp",
    alt: "Vintage film projector and an Our Wedding clapperboard against red velvet curtains",
    accent: "maroon",
  },
  {
    id: "wedding",
    act: "Act III",
    name: "The Wedding",
    subtitle: "The Grand Finale",
    date: "Sunday, 17 January 2027",
    time: "7:30 PM",
    venue: "The Wedding Mandap",
    location: "Rajkot, Gujarat",
    dress: "Traditional Formal",
    description:
      "Vows beneath a thousand lights, sealed with a garland and a promise. The scene we have been waiting for, and the one we will never forget.",
    note: "Pheras · Dinner · First dance",
    image: "/images/5.webp",
    alt: "An illuminated wedding mandap with chandeliers, floral arches and a sofa at dusk",
    accent: "gold",
  },
  {
    id: "reception",
    act: "Act IV",
    name: "The Reception",
    subtitle: "The After-Party",
    date: "Sunday, 17 January 2027",
    time: "10:00 PM onwards",
    venue: "The Red Carpet",
    location: "Rajkot, Gujarat",
    dress: "Black Tie & Bling",
    description:
      "The credits may roll, but the night is young. One last dance, one last toast, one unforgettable goodbye before the sun comes up.",
    note: "Cocktails · Dessert bar · Dancing till late",
    image: "/images/1.webp",
    alt: "A red carpet aisle lined with candles and flowers beneath a glowing floral arch",
    accent: "rose",
  },
];

export const includes = [
  "Our story, scene by scene",
  "The complete celebration schedule",
  "Venue addresses & guest guide",
  "The wedding gallery",
  "RSVP & personal guest book",
] as const;
