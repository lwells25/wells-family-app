// 9 Distinct Holiday & Gathering Themes
const EVENT_THEMES = {
  thanksgiving: { label: "Thanksgiving" },
  christmas: { label: "Christmas" },
  july4: { label: "4th of July" },
  camping: { label: "Camping" },
  summer: { label: "Summer" },
  lake: { label: "Lake" },
  birthday: { label: "Birthday" },
  baptism: { label: "Baptism" },
  orangeday: { label: "Orange Day" }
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
          { id: "pi-1", name: "Turkey", claimedBy: "Lance/Lisa", dietary: ["GF", "DF"] },
          { id: "pi-2", name: "Ham", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { id: "pi-3", name: "Potatoes", claimedBy: "Luke/Josie", dietary: ["GF"] },
          { id: "pi-4", name: "Dairy-Free Mashed Potatoes", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { id: "pi-5", name: "Gravy", claimedBy: "Leah/Kenley", dietary: [] },
          { id: "pi-6", name: "GF + DF Gravy", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { id: "pi-7", name: "Stuffing", claimedBy: "Lance/Lisa", dietary: [] },
          { id: "pi-8", name: "Rolls", claimedBy: "Landon/Lisa", dietary: [] },
          { id: "pi-9", name: "Monkey Bread", claimedBy: "Lacey/John", dietary: [] },
          { id: "pi-10", name: "Relish Tray", claimedBy: "Leah/Kenley", dietary: ["GF", "DF", "V"] },
          { id: "pi-11", name: "Deviled Eggs", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { id: "pi-12", name: "Sweet Potato Casserole", claimedBy: "Lance/Lisa", dietary: [] },
          { id: "pi-13", name: "Fresh Green Beans", claimedBy: "Loni/John", dietary: ["GF", "V"] },
          { id: "pi-14", name: "Corn", claimedBy: "Larissa/Scott", dietary: ["GF", "V"] },
          { id: "pi-15", name: "Apple Juice", claimedBy: "Larissa/Scott", dietary: ["GF", "DF", "V"] },
          { id: "pi-16", name: "Baked Mac and Cheese", claimedBy: "Luke/Josie", dietary: ["V"] }
        ]
      },
      {
        id: "comm-desserts",
        title: "Desserts",
        items: [
          { id: "pi-17", name: "Loni's Lemon Pie", claimedBy: "Loni/John", dietary: [] },
          { id: "pi-18", name: "GF & DF Apple Crisp", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { id: "pi-19", name: "Pumpkin Pie", claimedBy: "Lance/Lisa", dietary: [] },
          { id: "pi-20", name: "Chocolate Cream Pie", claimedBy: "Lance/Lisa", dietary: [] },
          { id: "pi-21", name: "GF + DF Pumpkin Pie", claimedBy: "Lacey/John", dietary: ["GF", "DF"] },
          { id: "pi-22", name: "Apple Pie", claimedBy: "Lacey/John", dietary: [] },
          { id: "pi-23", name: "Vanilla Ice Cream", claimedBy: "Lacey/John", dietary: ["GF"] },
          { id: "pi-24", name: "Cheesecake", claimedBy: "Landon/Lisa", dietary: [] },
          { id: "pi-25", name: "Oreo Delight", claimedBy: "Luke/Josie", dietary: [] },
          { id: "pi-26", name: "Pumpkin Roll", claimedBy: "Luke/Josie", dietary: [] }
        ]
      },
      {
        id: "comm-lunch-goods",
        title: "Lunch Items, Snacks & Paper Goods",
        items: [
          { id: "pi-27", name: "White Bread", claimedBy: "Leah/Kenley", dietary: [] },
          { id: "pi-28", name: "Wheat Bread", claimedBy: "Lance/Lisa", dietary: [] },
          { id: "pi-29", name: "Deli Meat", claimedBy: "Lance/Lisa", dietary: ["GF", "DF"] },
          { id: "pi-30", name: "Sliced Pepperjack Cheese", claimedBy: "Larissa/Scott", dietary: ["GF"] },
          { id: "pi-31", name: "Sliced Cheddar Cheese", claimedBy: "Luke/Josie", dietary: ["GF"] },
          { id: "pi-32", name: "Mayo & Mustard", claimedBy: "Loni/John", dietary: ["GF", "DF"] },
          { id: "pi-33", name: "Chips & Salsa", claimedBy: "Luke/Josie", dietary: ["GF", "DF", "V"] },
          { id: "pi-34", name: "Paper Plates & Bowls", claimedBy: "Luke/Josie", dietary: [] },
          { id: "pi-35", name: "Plastic Cups", claimedBy: "Landon/Lisa", dietary: [] },
          { id: "pi-36", name: "Napkins & Forks", claimedBy: "Leah/Kenley", dietary: [] }
        ]
      }
    ],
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
    ],
    // Milestone 4C: Shared Games, Bedding & Gear Inventory
    packingCategories: [
      {
        id: "pack-games",
        title: "🎲 Games & Entertainment",
        items: [
          { id: "gear-1", name: "Karaoke speaker and mic", claimedBy: "Luke/Josie", packed: false },
          { id: "gear-2", name: "Pando", claimedBy: "Larissa/Scott", packed: false },
          { id: "gear-3", name: "Ravine", claimedBy: "Larissa/Scott", packed: false },
          { id: "gear-4", name: "Panda Royale", claimedBy: "Lacey/John", packed: false },
          { id: "gear-5", name: "Sounds Fishy", claimedBy: "Lacey/John", packed: false }
        ]
      },
      {
        id: "pack-gear",
        title: "🛏️ Bedding, Towels & Misc Gear",
        items: [
          { id: "gear-6", name: "Towels", claimedBy: "Lance/Lisa", packed: false },
          { id: "gear-7", name: "Mattress", claimedBy: "Lance/Lisa", packed: false },
          { id: "gear-8", name: "Air mattress", claimedBy: "Lance/Lisa", packed: false },
          { id: "gear-9", name: "Sleeping Pads (2)", claimedBy: "Lance/Lisa", packed: false }
        ]
      }
    ],
    householdLists: {}
  }
];