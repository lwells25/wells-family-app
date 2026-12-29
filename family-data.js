// Standard shirt sizes & dietary restriction tags used across the app
const SHIRT_SIZES = ["XL", "L", "M", "S", "XS", "YL", "YM", "YS", "YXS", "2T"];
const DIETARY_OPTIONS = ["GF", "DF", "NF", "V"];

// Seeded from the Wells Family Count spreadsheet (7 Households, 38 Members)
const DEFAULT_HOUSEHOLDS = [
  {
    id: "original-wells",
    name: "Original Wells (Lance/Lisa)",
    shortName: "Lance/Lisa",
    role: "Admin",
    members: [
      { id: "m1", name: "Lance Laroy", birthdate: "1961-04-19", shirt: "L", dietary: [] },
      { id: "m2", name: "Lisa Jan", birthdate: "1965-03-26", shirt: "S", dietary: [] }
    ]
  },
  {
    id: "steck",
    name: "Steck (Leah/Kenley)",
    shortName: "Leah/Kenley",
    role: "Admin",
    members: [
      { id: "m3", name: "Kenley J", birthdate: "1985-06-17", shirt: "XL", dietary: [] },
      { id: "m4", name: "Leah Marie", birthdate: "1988-05-06", shirt: "L", dietary: [] },
      { id: "m5", name: "Kaydence Marie", birthdate: "2010-08-05", shirt: "S", dietary: [] },
      { id: "m6", name: "Deklan Jack", birthdate: "2012-07-28", shirt: "S", dietary: [] },
      { id: "m7", name: "Elizabeth Jan", birthdate: "2014-01-18", shirt: "YL", dietary: [] },
      { id: "m8", name: "James Knight", birthdate: "2015-11-03", shirt: "YM", dietary: [] },
      { id: "m9", name: "Chloe Ester", birthdate: "2018-12-17", shirt: "YXS", dietary: [] },
      { id: "m10", name: "Ava Grace", birthdate: "2021-07-22", shirt: "YXS", dietary: [] }
    ]
  },
  {
    id: "anderson",
    name: "Anderson (Lacey/John)",
    shortName: "Lacey/John",
    role: "Admin",
    members: [
      { id: "m11", name: "John Daniel", birthdate: "1989-11-10", shirt: "L", dietary: [] },
      { id: "m12", name: "Lacey Jo", birthdate: "1989-12-07", shirt: "S", dietary: [] },
      { id: "m13", name: "Emma Rose", birthdate: "2013-07-01", shirt: "S", dietary: [] },
      { id: "m14", name: "Nolan Lance", birthdate: "2015-05-18", shirt: "YL", dietary: [] },
      { id: "m15", name: "Scarlett Ruth", birthdate: "2017-05-15", shirt: "YS", dietary: [] },
      { id: "m16", name: "Clara Eve", birthdate: "2019-04-28", shirt: "YS", dietary: [] },
      { id: "m17", name: "Milo Clyde", birthdate: "2021-09-14", shirt: "YXS", dietary: [] }
    ]
  },
  {
    id: "tall-wells",
    name: "Tall Wells (Landon/Lisa)",
    shortName: "Landon/Lisa",
    role: "Admin",
    members: [
      { id: "m18", name: "Landon Shane", birthdate: "1991-09-01", shirt: "L", dietary: [] },
      { id: "m19", name: "Lisa", birthdate: "1988-05-16", shirt: "M", dietary: [] },
      { id: "m20", name: "Griffin Shane", birthdate: "2019-06-02", shirt: "YS", dietary: [] },
      { id: "m21", name: "Royce Dixon", birthdate: "2022-04-28", shirt: "YXS", dietary: [] },
      { id: "m22", name: "Quincy May", birthdate: "2022-04-28", shirt: "YXS", dietary: [] }
    ]
  },
  {
    id: "peterson",
    name: "Peterson (Loni/John)",
    shortName: "Loni/John",
    role: "Admin",
    members: [
      { id: "m23", name: "John Tony", birthdate: "1991-03-26", shirt: "XL", dietary: [] },
      { id: "m24", name: "Loni Alyn", birthdate: "1993-09-15", shirt: "S", dietary: [] },
      { id: "m25", name: "Jace Tony", birthdate: "2016-05-01", shirt: "YM", dietary: [] },
      { id: "m26", name: "Camden John", birthdate: "2018-07-23", shirt: "YM", dietary: [] },
      { id: "m27", name: "Dallas Lance", birthdate: "2020-04-26", shirt: "YS", dietary: [] },
      { id: "m28", name: "Linken Wells", birthdate: "2022-10-13", shirt: "YXS", dietary: [] }
    ]
  },
  {
    id: "wells",
    name: "Wells (Luke/Josie)",
    shortName: "Luke/Josie",
    role: "Admin",
    members: [
      { id: "m29", name: "Luke Laroy", birthdate: "1995-07-25", shirt: "L", dietary: [] },
      { id: "m30", name: "Josie Lynn", birthdate: "1994-08-07", shirt: "S", dietary: [] },
      { id: "m31", name: "Aelwyn Laroy", birthdate: "2017-12-12", shirt: "YM", dietary: [] },
      { id: "m32", name: "Araminna Jo", birthdate: "2020-03-29", shirt: "YS", dietary: [] },
      { id: "m33", name: "Adrius King", birthdate: "2022-04-27", shirt: "YXS", dietary: [] },
      { id: "m34", name: "Azallia Lynn", birthdate: "2025-07-09", shirt: "2T", dietary: [] }
    ]
  },
  {
    id: "allen",
    name: "Allen (Larissa/Scott)",
    shortName: "Larissa/Scott",
    role: "Admin",
    members: [
      { id: "m35", name: "Scott Tyler", birthdate: "1993-12-02", shirt: "XL", dietary: [] },
      { id: "m36", name: "Larissa Pearl", birthdate: "1998-04-22", shirt: "M", dietary: [] },
      { id: "m37", name: "Rowan Paul", birthdate: "2020-09-04", shirt: "YS", dietary: [] },
      { id: "m38", name: "Gwynn Pearl", birthdate: "2025-01-14", shirt: "2T", dietary: [] }
    ]
  }
];