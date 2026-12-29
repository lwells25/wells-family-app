// Holiday themes tied directly to each event
const EVENT_THEMES = {
  thanksgiving: { label: "🍂 Thanksgiving Theme" },
  christmas: { label: "🎄 Christmas Theme" },
  summer: { label: "☀️ Summer Reunion Theme" },
  camping: { label: "🏕️ Camping Theme" }
};

const MEAL_MODES = [
  { value: "single", label: "Single Household" },
  { value: "communal", label: "Communal / Potluck" },
  { value: "none", label: "On Your Own / Leftovers" }
];

// Seeded from your Thanksgiving 2026 spreadsheet
const DEFAULT_EVENTS = [
  {
    id: "evt-thanksgiving-2026",
    title: "Thanksgiving 2026",
    theme: "thanksgiving",
    startDate: "2026-11-25",
    endDate: "2026-11-29",
    locationName: "Capitol Reef Area Gathering",
    address: "Capitol Reef National Park, Torrey, UT",
    wifiInfo: "Add rental Wi-Fi name & password in Event Setup",
    checkinNotes: "Dad & Mom arriving Wednesday with RV in tow; Peties arriving Wednesday morning.",
    roomNotes: "Luke will post room assignments here (RV + cabin bedrooms + air mattresses).",
    mealDays: [
      {
        date: "2026-11-25",
        breakfast: { mode: "none", dish: "", chef: "", dietary: [] },
        lunch: { mode: "none", dish: "On your own", chef: "", dietary: [] },
        dinner: { mode: "single", dish: "Carnitas", chef: "Larissa/Scott", dietary: ["GF"] }
      },
      {
        date: "2026-11-26",
        breakfast: { mode: "single", dish: "Breakfast Cass & Amish Oat", chef: "Leah/Kenley", dietary: [] },
        lunch: { mode: "communal", dish: "Thanksgiving Dinner Feast", chef: "Potluck", dietary: [] },
        dinner: { mode: "none", dish: "Leftover Thanksgiving Food", chef: "", dietary: [] }
      },
      {
        date: "2026-11-27",
        breakfast: { mode: "single", dish: "Yogurt, granola, bagels", chef: "Lacey/John", dietary: [] },
        lunch: { mode: "communal", dish: "Sandwiches & Lunch Spread", chef: "Potluck", dietary: [] },
        dinner: { mode: "single", dish: "Pulled Pork Sandwiches & Salad", chef: "Loni/John", dietary: [] }
      },
      {
        date: "2026-11-28",
        breakfast: { mode: "single", dish: "Pancakes & Eggs", chef: "Landon/Lisa", dietary: [] },
        lunch: { mode: "communal", dish: "Sandwiches & Lunch Spread", chef: "Potluck", dietary: [] },
        dinner: { mode: "single", dish: "Cafe Rio Style Salad", chef: "Lance/Lisa", dietary: [] }
      },
      {
        date: "2026-11-29",
        breakfast: { mode: "single", dish: "Breakfast Burrito", chef: "Luke/Josie", dietary: [] },
        lunch: { mode: "none", dish: "Heading home", chef: "", dietary: [] },
        dinner: { mode: "none", dish: "", chef: "", dietary: [] }
      }
    ],
    communalLists: [
      {
        id: "comm-tg-dinner",
        title: "Thanksgiving Dinner Sign-Ups",
        items: [
          { name: "Turkey", claimedBy: "Lance/Lisa", dietary: ["GF", "DF"] },
          { name: "Ham", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { name: "Potatoes", claimedBy: "Luke/Josie", dietary: ["GF"] },
          { name: "Dairy-Free Mashed Potatoes", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { name: "Gravy", claimedBy: "Leah/Kenley", dietary: [] },
          { name: "GF + DF Gravy", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { name: "Stuffing", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "Rolls", claimedBy: "Landon/Lisa", dietary: [] },
          { name: "Sweet Potato Casserole", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "Baked Mac and Cheese", claimedBy: "Luke/Josie", dietary: [] }
        ]
      },
      {
        id: "comm-desserts",
        title: "Desserts",
        items: [
          { name: "Loni's Lemon Pie", claimedBy: "Loni/John", dietary: [] },
          { name: "GF & DF Apple Crisp", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { name: "Pumpkin Pie", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "GF + DF Pumpkin Pie", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { name: "Cheesecake", claimedBy: "Landon/Lisa", dietary: [] },
          { name: "Oreo Delight", claimedBy: "Luke/Josie", dietary: [] }
        ]
      }
    ]
  }
];