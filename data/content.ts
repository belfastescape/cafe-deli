export const brand = {
  name: "Penny Lane",
  tagline: "Big sandwiches, good coffee.",
  eyebrow: "Deli · Bakery · Coffee — City Centre",
  heroLines: ["Big", "sandwiches,", "good coffee."],
  heroSub:
    "A proper corner deli — piled-high toasties, fresh bakes and a strong brew. Six things on the board, all of them the good stuff.",
  badge: "Baked fresh daily",
  accent: "#b5462f",
  gold: "#e0a52e",
  ink: "#2a1f18",
  cream: "#f6efe0",
  email: "hello@pennylane.deli",
  instagram: "https://instagram.com",
};

export const welcome = {
  eyebrow: "A word from us",
  heading: ["We put the good stuff", "in the middle."],
  paragraphs: [
    "Grandpa ran a deli for thirty years and taught us one rule: don't be stingy. So the toasties are stacked, the bread's baked out back, and the coffee's strong enough to mean it. Short menu, big portions.",
    "Pull up a stool. We saved you the corner one.",
  ],
  signature: "Joe & Dot",
  image: "/images/pennylane-welcome.jpg",
};

export const menu = [
  { name: "The Big Reuben", desc: "Salt beef, kraut, Swiss, mustard, griddled rye.", price: "9.50", img: "/images/pennylane-dish-1.jpg" },
  { name: "Meatball Sub", desc: "Slow-cooked pork & beef, marinara, melted provolone.", price: "9.00", img: "/images/pennylane-dish-2.jpg" },
  { name: "Egg & Bacon Bap", desc: "Fried egg, smoked back bacon, brown sauce, soft bun.", price: "6.50", img: "/images/pennylane-dish-3.jpg" },
  { name: "The Corner Toastie", desc: "Triple cheese, caramelised onion, cut on the diagonal.", price: "7.50", img: "/images/pennylane-dish-4.jpg" },
  { name: "Cinnamon Morning Bun", desc: "Baked out back, sticky, best while it lasts.", price: "3.80", img: "/images/pennylane-dish-5.jpg" },
  { name: "Proper Cappuccino", desc: "Strong house blend, dusted, no messing.", price: "3.40", img: "/images/pennylane-dish-6.jpg" },
];

export const gallery = {
  eyebrow: "the neighbourhood",
  heading: ["Our patch", "of the city."],
  caption: "On the market corner, next to the record shop. Grab a roll, take the long way round.",
  images: [
    { src: "/images/pennylane-area-1.jpg", colSpan: 2, rowSpan: 2 },
    { src: "/images/pennylane-area-2.jpg", colSpan: 1, rowSpan: 1 },
    { src: "/images/pennylane-area-3.jpg", colSpan: 1, rowSpan: 1 },
    { src: "/images/pennylane-area-4.jpg", colSpan: 2, rowSpan: 1 },
  ],
};

export const hours = [
  { day: "Tuesday – Friday", time: "7:00 – 15:30" },
  { day: "Saturday", time: "8:00 – 16:00" },
  { day: "Sunday", time: "9:00 – 14:00" },
  { day: "Monday", time: "Closed" },
];

export const location = {
  heading: "Find the deli",
  lines: ["21 Market Corner", "City Centre", "Open Tue – Sun"],
};

export const contact = {
  eyebrow: "say hello",
  heading: ["Book a table or", "just say hi."],
  thanks: "Thanks — we'll be in touch shortly!",
};

export const navLinks = [
  { id: "welcome", label: "Welcome" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "The Area" },
  { id: "hours", label: "Hours" },
];
