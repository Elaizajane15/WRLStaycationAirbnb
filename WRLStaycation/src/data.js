// Studio first, then the building and its amenities.
export const photos = [
  "/photos/bed-swan.jpg",
  "/photos/studio-wide.jpg",
  "/photos/sofa.jpg",
  "/photos/balcony.jpg",
  "/photos/kitchen-bar.jpg",
  "/photos/aerial-pool.jpg",
  "/photos/bed-swan-2.jpg",
  "/photos/tv-desk.jpg",
  "/photos/kitchen-appliances.jpg",
  "/photos/pool.jpg",
  "/photos/pool-tower.jpg",
  "/photos/garden.jpg",
  "/photos/gym.jpg",
  "/photos/gym-2.jpg",
  "/photos/playground.jpg",
  "/photos/basketball.jpg",
  "/photos/clubhouse.jpg",
  "/ds.jpg",          // pool view (night)
];

// Matches the Airbnb listing (airbnb.com/h/wrlcondoforrent).
export const amenities = [
  { icon: "bed", label: "1 Double Bed with Pull-out Bed" },
  { icon: "sofa", label: "Sofa Bed" },
  { icon: "foam", label: "2 Extra Single Foams" },
  { icon: "users", label: "Sleeps up to 10 Guests" },
  { icon: "snowflake", label: "Fully Air-Conditioned" },
  { icon: "balcony", label: "Private Balcony with Pool View" },
  { icon: "tv", label: "Smart TV" },
  { icon: "wifi", label: "Fast WiFi" },
  { icon: "flame", label: "Induction Cooker" },
  { icon: "pot", label: "Rice Cooker" },
  { icon: "fridge", label: "Refrigerator" },
  { icon: "kettle", label: "Electric Kettle" },
  { icon: "utensils", label: "Kitchen Utensils" },
  { icon: "shower", label: "Hot & Cold Shower" },
  { icon: "towel", label: "Fresh Towels & Bidet" },
  { icon: "lock", label: "Lock on Bedroom Door" },
  { icon: "key", label: "Self Check-in" },
];

export const buildingAmenities = [
  { icon: "pool", label: "Swimming Pool" },
  { icon: "dumbbell", label: "Gym" },
  { icon: "child", label: "Children's Playground" },
  { icon: "parking", label: "Free Parking on Premises" },
  { icon: "building", label: "Lobby Access" },
];

export const buildingNote = "Some building amenities may require prior reservation or follow the condominium schedule. Parking is in the open space area, subject to availability.";

export const houseRules = [
  { icon: "noSmoking", text: "Strictly no smoking inside the unit (designated areas only)" },
  { icon: "mute", text: "No parties or loud noise, out of respect for neighbors" },
  { icon: "sparkle", text: "Keep the unit clean and dispose of trash properly" },
  { icon: "key", text: "Lost keys or access cards will be charged accordingly" },
  { icon: "clock", text: "Early check-in is subject to availability and may have extra fees" },
  { icon: "building", text: "Please follow all condominium rules and regulations" },
];

export const nearby = [
  { icon: "plane", label: "Mactan Int'l Airport", dist: "5–10 mins" },
  { icon: "coffee", label: "Starbucks", dist: "Nearby" },
  { icon: "cart", label: "Gaisano Mall & Robinsons", dist: "Nearby" },
  { icon: "hospital", label: "Mactan Doctor's Hospital", dist: "Nearby" },
  { icon: "store", label: "7/11 & Mini Stores", dist: "Walking" },
  { icon: "bridge", label: "CCLEX Access Road", dist: "Nearby" },
];

// Prices in PHP. Edit here and the Rates section on the About page updates.
export const rates = [
  {
    icon: "calendar",
    label: "Short Term",
    price: 1800,
    per: "night",
    notes: ["Good for 2 guests", "₱300 per extra guest", "₱300 cleaning fee", "Up to 10 guests"],
  },
  {
    icon: "home",
    label: "Long Term",
    price: 35000,
    per: "month",
    notes: ["Monthly rental", "Monthly dues not included", "Or ₱1,300 per night, all in"],
  },
];

export const facebook = {
  url: "https://www.facebook.com/profile.php?id=61570848771560",
  reviewsUrl: "https://www.facebook.com/profile.php?id=61570848771560&sk=reviews",
};

/*
  Real guest reviews, newest first. Add new ones at the top.
  source: "airbnb" (has a star rating) or "facebook" (a recommendation, no stars).
  tags: the highlights a Facebook guest picked.
  Reviews ending in "…" were cut off ("Show more") in the screenshot; paste the full text to replace them.
*/
export const reviews = [
  { source: "airbnb", rating: 5, name: "Lady Mae", date: "November 2026", text: "The place is much better in person. We love the atmosphere of the place. It really feels like home. The place is clean and pretty. I like how aesthetic it is. I highly recommend this place." },
  { source: "airbnb", rating: 5, name: "Frederic", date: "November 2026", text: "All good!" },
  { source: "airbnb", rating: 5, name: "Micah Kimberly", date: "October 2026", text: "A wonderful condo! The host responds very quickly and was very helpful. There's even water, shampoo and wonderful towels and shampoo! Really made our stay convenient…" },
  { source: "airbnb", rating: 5, name: "Justin Ian", date: "October 2026", text: "For a group of 9 people that stayed on the this place. Here's what we have observed so far: 1. the host - they were able to answer our questions properly…" },
  { source: "airbnb", rating: 5, name: "Jacek", date: "July 2026", text: "There is certainly no disappointment here. The place is spotless, I haven't even seen a single cockroach which is amazing and rarely seen. Peace and quiet, close to shops…" },
  { source: "facebook", name: "Athea B.", date: "June 2026", text: "Highly recommended! The place is cozyyy and neat, and the owner is very kind and approachable. A great place to visit!", tags: [] },
  { source: "facebook", name: "Laihzel M.", date: "June 2026", text: "I highly recommend this staycation for barkada or for couple!!!", tags: ["Spacious rooms", "Thoughtful amenities"] },
  { source: "airbnb", rating: 5, name: "Arjames B.", date: "June 2026", text: "Recommended for staycation." },
  { source: "facebook", name: "Ejycan B.", date: "May 2026", text: "Super kind ang owner and grabe ka hands-on sa mga guest. Very recommended!!!", tags: ["Spacious rooms"] },
  { source: "facebook", name: "Sheen Tina T.", date: "April 2026", text: "Accommodating, legit, fast booking.", tags: ["Spacious rooms", "Thoughtful amenities"] },
  { source: "facebook", name: "Zyra L.", date: "April 2026", text: "Been there last week! Highly recommended!! All the things we needed were there!", tags: [] },
];

export const reviewSourceLabel = (r) => (r.source === "airbnb" ? "Airbnb" : "Facebook");

export const initials = (name) => name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();

/*
  Bookings + availability calendar (see apps-script/SETUP.md).
  bookingScriptUrl: your Google Apps Script web app link (ends in /exec).
    - Booking requests from the website are emailed to your Gmail with Confirm / Decline buttons.
    - Confirming blocks those nights on the calendar automatically.
    - Booked dates come from the "Blocked" tab of your private Google Sheet.
  sheetCsvUrl: optional alternative to the script: a sheet published as CSV
    (columns: start date, end date, note). Not needed if bookingScriptUrl is set.
  blockedDates: extra blocked dates kept in code (used even if the sheet can't be reached).
    Examples: "2026-12-24"  or  ["2026-12-30", "2027-01-02"]
*/
export const availability = {
  bookingScriptUrl: "https://script.google.com/macros/s/AKfycbxFfAg47ylfRUo-Rh37vyUy0gOKa8leKfrCBC9-iV8sU9q7HNTmSOwSlFDOoSYQozZq6A/exec",
  sheetCsvUrl: "",
  blockedDates: [],
};

// Figures as shown on the Airbnb listing (airbnb.com/h/wrlcondoforrent).
export const airbnb = {
  url: "https://airbnb.com/h/wrlcondoforrent",
  rating: 5.0,
  reviewCount: 6,
  guestFavorite: true,
  categories: [
    ["Cleanliness", 5.0],
    ["Accuracy", 5.0],
    ["Check-in", 5.0],
    ["Communication", 5.0],
    ["Location", 4.8],
    ["Value", 5.0],
  ],
};
