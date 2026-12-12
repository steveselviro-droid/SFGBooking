// ============================================================
//  SF&G ROUTES — the only file you need to edit.
//
//  TO OPEN A ROUTE:   change "coming soon" to "open" next to the town.
//  TO CLOSE A ROUTE:  change "open" back to "coming soon".
//  Keep the quotes and the comma at the end of each line.
//  Every town works both ways (Windhoek to town, town to Windhoek).
//  Then click "Commit changes". The site updates in about 1 minute.
//
//  LATE-NIGHT TRIPS: the times in "lateSlots" stop taking bookings at "lateCutoff"
//  (18:00) on the day of the trip. Change either line to adjust. Use [] for none.
//
//  TO CHANGE A PRICE: edit the number next to the town in "prices" below
//  (price per seat, in N$, one way, same both directions).
//  Prices show in "Where we go" and under From/To on the booking form.
//  homePrices = price per seat when the passenger is taken all the way home.
//  Customers get an "Until home" tick box on the form; ticking it uses this price.
//  The price and total are also written into the WhatsApp booking message.
//  Delete a town's line to hide its price. Keep the quotes and the commas.
// ============================================================
window.SFG = {
  whatsapp: "264812385723",       // secretary WhatsApp (no + and no leading 0)
  callNumber: "264812128606",     // alternative number for calls
  email: "sfgbooking97@gmail.com",
  instagram: "https://www.instagram.com/sfgbooking/",   // Instagram link (Talk to us button + footer icon)
  facebook: "https://www.facebook.com/profile.php?id=61596604636439",   // Facebook link (Talk to us button + footer icon)
  sheetUrl: "https://script.google.com/macros/s/AKfycbzh95bP6meg_uw3Cjls-FkKlMopnEbmDC1xsSTvMATUf6nHg-kUoqZum3QTweL9Hl_txg/exec",                   // paste your Google Apps Script "Web app" URL here (see SETUP.md). Leave "" to switch saving off.
  sheetToken: "Darknight27",    // must match TOKEN in the Apps Script (stops strangers posting to your sheet)
  hub: "Windhoek",
  maxSeats: 12,                   // most seats one booking can ask for
  maxAheadDays: 90,               // how many days ahead people can book
  cutoffMinutes: 60,              // bookings close 1 hour before departure
  lateSlots: ["20:00", "21:00"],  // late-night trips: on the day, booking closes at lateCutoff
  lateCutoff: "18:00",            // closing time (24h) for the late trips above, on the day of the trip
  slots: ["06:00", "07:00", "08:00", "11:00", "14:00", "17:00", "18:00", "20:00", "21:00"],

  currency: "N$",
  homeLabel: "Until home",

  prices: {
    "Rehoboth": 80,
    "Keetmanshoop": 300,
    "Groot Aub": 70,
    "Mariental": 200,
    "Osona Village": 70,
    "Otjiwarongo": 250,
    "Outjo": 350,
    "Karibib": 170,
    "Gobabis": 230,
    "Okahandja": 90,
    "Oshakati": 450,
    "Grootfontein": 350,
    "Swakopmund": 250,
    "Walvis Bay": 250
  },

  homePrices: {
    "Swakopmund": 260,
    "Rehoboth": 90,
    "Keetmanshoop": 310,
    "Groot Aub": 80,
    "Mariental": 210,
    "Osona Village": 80,
    "Otjiwarongo": 260,
    "Outjo": 360,
    "Karibib": 180,
    "Gobabis": 240,
    "Okahandja": 100,
    "Oshakati": 460,
    "Grootfontein": 360,
    "Walvis Bay": 260
  },

  towns: {
    "Rehoboth": "open",
    "Okahandja": "open",
    "Swakopmund": "open",
    "Walvis Bay": "open",
    "Otjiwarongo": "open",
    "Tsumeb": "coming soon",
    "Mariental": "open",
    "Keetmanshoop": "open",
    "Gobabis": "open",
    "Osona Village": "open",
    "Groot Aub": "open",
    "Oshakati": "coming soon",
    "Grootfontein": "open",
    "Karibib": "open",
    "Okakarara": "coming soon",
    "Khorixas": "coming soon",
    "Rundu": "coming soon",
    "Outjo": "open",
    "Kalkrand": "coming soon"
  }
};
