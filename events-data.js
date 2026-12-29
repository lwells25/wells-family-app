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
    roomNotes: "RV parked outside + main cabin bedrooms & air mattresses.",
    mealDays: [
      {
        date: "2026-11-25",
        breakfast: { mode: "none", dish: "", chef: "", dietary: [], note: "" },
        lunch: { mode: "none", dish: "On your own", chef: "", dietary: [], note: "" },
        dinner: {
          mode: "single",
          dish: "Carnitas",
          chef: "Larissa/Scott",
          dietary: ["GF"],
          note: "6 lbs pork shoulder + 3 packs corn tortillas worked great for arrival night."
        }
      },
      {
        date: "2026-11-26",
        breakfast: {
          mode: "single",
          dish: "Breakfast Cass & Amish Oat",
          chef: "Leah/Kenley",
          dietary: [],
          note: "Two 9x13 pans of casserole + big pot of baked oatmeal."
        },
        lunch: {
          mode: "communal",
          dish: "Thanksgiving Dinner Feast",
          chef: "Potluck",
          dietary: [],
          note: "Main holiday meal — claim individual dishes below!"
        },
        dinner: { mode: "none", dish: "Leftover Thanksgiving Food", chef: "", dietary: [], note: "" }
      },
      {
        date: "2026-11-27",
        breakfast: { mode: "single", dish: "Yogurt, granola, bagels", chef: "Lacey/John", dietary: [], note: "" },
        lunch: { mode: "communal", dish: "Sandwiches & Lunch Spread", chef: "Potluck", dietary: [], note: "" },
        dinner: {
          mode: "single",
          dish: "Pulled Pork Sandwiches & Salad",
          chef: "Loni/John",
          dietary: [],
          note: "36 slider/hamburger buns + 2 family-size bagged salads."
        }
      },
      {
        date: "2026-11-28",
        breakfast: { mode: "single", dish: "Pancakes & Eggs", chef: "Landon/Lisa", dietary: [], note: "5 dozen eggs + double batch pancake mix." },
        lunch: { mode: "communal", dish: "Sandwiches & Lunch Spread", chef: "Potluck", dietary: [], note: "" },
        dinner: { mode: "single", dish: "Cafe Rio Style Salad", chef: "Lance/Lisa", dietary: ["GF"], note: "" }
      },
      {
        date: "2026-11-29",
        breakfast: { mode: "single", dish: "Breakfast Burrito", chef: "Luke/Josie", dietary: [], note: "" },
        lunch: { mode: "none", dish: "Heading home", chef: "", dietary: [], note: "" },
        dinner: { mode: "none", dish: "", chef: "", dietary: [], note: "" }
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
          { name: "Monkey Bread", claimedBy: "Lacey/John", dietary: [] },
          { name: "Relish Tray", claimedBy: "Leah/Kenley", dietary: ["GF", "DF", "V"] },
          { name: "Deviled Eggs", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { name: "Sweet Potato Casserole", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "Fresh Green Beans", claimedBy: "Loni/John", dietary: ["GF", "V"] },
          { name: "Corn", claimedBy: "Larissa/Scott", dietary: ["GF", "V"] },
          { name: "Apple Juice", claimedBy: "Larissa/Scott", dietary: ["GF", "DF", "V"] },
          { name: "Baked Mac and Cheese", claimedBy: "Luke/Josie", dietary: ["V"] }
        ]
      },
      {
        id: "comm-desserts",
        title: "Desserts",
        items: [
          { name: "Loni's Lemon Pie", claimedBy: "Loni/John", dietary: [] },
          { name: "GF & DF Apple Crisp", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { name: "Pumpkin Pie", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "Chocolate Cream Pie", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "GF + DF Pumpkin Pie", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { name: "Apple Pie", claimedBy: "Lacey/John", dietary: [] },
          { name: "Vanilla Ice Cream", claimedBy: "Lacey/John", dietary: ["GF"] },
          { name: "Cheesecake", claimedBy: "Landon/Lisa", dietary: [] },
          { name: "Oreo Delight", claimedBy: "Luke/Josie", dietary: [] },
          { name: "Pumpkin Roll", claimedBy: "Luke/Josie", dietary: [] }
        ]
      },
      {
        id: "comm-lunch-goods",
        title: "Lunch Items, Snacks & Paper Goods",
        items: [
          { name: "White Bread", claimedBy: "Leah/Kenley", dietary: [] },
          { name: "Wheat Bread", claimedBy: "Lance/Lisa", dietary: [] },
          { name: "Deli Meat", claimedBy: "Lance/Lisa", dietary: ["GF", "DF"] },
          { name: "Sliced Pepperjack Cheese", claimedBy: "Larissa/Scott", dietary: ["GF"] },
          { name: "Sliced Cheddar Cheese", claimedBy: "Luke/Josie", dietary: ["GF"] },
          { name: "Mayo & Mustard", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { name: "Chips & Salsa", claimedBy: "Luke/Josie", dietary: ["GF", "DF", "V"] },
          { name: "Paper Plates & Bowls", claimedBy: "Luke/Josie", dietary: [] },
          { name: "Plastic Cups", claimedBy: "Landon/Lisa", dietary: [] },
          { name: "Napkins & Forks", claimedBy: "Leah/Kenley", dietary: [] }
        ]
      }
    ],
    // Milestone 4B: Day-by-Day Itinerary, Travel Plans, Rooms & Ideas Board
    itineraryDays: [
      {
        date: "2026-11-25",
        items: [
          { id: "it-1", time: "Morning", title: "Peties arriving", note: "Peterson family rolling in first" },
          { id: "it-2", time: "Afternoon", title: "Dad & Mom arriving with RV in tow", note: "Settle in & hook up RV" },
          { id: "it-3", time: "Afternoon", title: "Tall Wells arriving", note: "Unpack & Carnitas dinner" }
        ]
      },
      {
        date: "2026-11-26",
        items: [
          { id: "it-4", time: "10:00 AM", title: "Ladies Refit! 💃", note: "Morning group workout" },
          { id: "it-5", time: "2:00 PM", title: "Thanksgiving Dinner Feast", note: "Big communal family meal" },
          { id: "it-6", time: "4:00 PM", title: "Family Pictures", note: "Group & household photos while dressed up" },
          { id: "it-7", time: "7:00 PM", title: "Family Games Night", note: "Pando, Ravine, Panda Royale & Sounds Fishy" }
        ]
      },
      {
        date: "2026-11-27",
        items: [
          { id: "it-8", time: "10:00 AM", title: "Men's Bench Press Competition 💪", note: "Max bench showdown" },
          { id: "it-9", time: "1:30 PM", title: "Hike to Capitol Reef", note: "Weather permitting" },
          { id: "it-10", time: "7:00 PM", title: "Come, Follow Me Family Night", note: "Evening devotional & treats" }
        ]
      },
      {
        date: "2026-11-28",
        items: [
          { id: "it-11", time: "4:00 PM", title: "Kids Christmas Piano \"Recital\"", note: "Holiday music showcase" }
        ]
      },
      {
        date: "2026-11-29",
        items: [
          { id: "it-12", time: "Morning", title: "Breakfast Burritos & Pack Up", note: "Clean up rental & load cars" },
          { id: "it-13", time: "Midday", title: "Departures", note: "Mom & Dad after church; Peties to Hanksville; Allens heading home" }
        ]
      }
    ],
    travelPlans: {
      "original-wells": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Arriving with RV in tow", departureDate: "2026-11-29", departureNote: "Heading home after church" },
      "steck": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Wednesday arrival", departureDate: "2026-11-29", departureNote: "Sunday departure" },
      "anderson": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Wednesday arrival", departureDate: "2026-11-29", departureNote: "Sunday departure" },
      "tall-wells": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Wednesday afternoon", departureDate: "2026-11-29", departureNote: "Sunday departure" },
      "peterson": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Wednesday morning", departureDate: "2026-11-29", departureNote: "Heading for Hanksville" },
      "wells": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Wednesday arrival", departureDate: "2026-11-29", departureNote: "Sunday departure" },
      "allen": { attending: true, arrivalDate: "2026-11-25", arrivalNote: "Wednesday arrival", departureDate: "2026-11-29", departureNote: "Leaving Sunday" }
    },
    roomAssignments: {
      "original-wells": "RV outside (self-contained)",
      "steck": "TBD — Luke will confirm",
      "anderson": "TBD — Luke will confirm",
      "tall-wells": "TBD — Luke will confirm",
      "peterson": "TBD — Luke will confirm",
      "wells": "TBD — Luke will confirm",
      "allen": "TBD — Luke will confirm"
    },
    ideasBoard: [
      { id: "idea-1", text: "Family trivia night hosted by Luke and Josie", addedBy: "Luke/Josie", votes: ["Luke/Josie", "Larissa/Scott"] },
      { id: "idea-2", text: "Max bench press competition 💪", addedBy: "Landon/Lisa", votes: ["Landon/Lisa", "Luke/Josie"] },
      { id: "idea-3", text: "Refit dance workout for the ladies 💃", addedBy: "Leah/Kenley", votes: ["Leah/Kenley", "Lacey/John", "Loni/John"] }
    ]
  }
];