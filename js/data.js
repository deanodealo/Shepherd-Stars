/* =========================================================
   SITE DATA — edit this file to update prices, totals and
   payment details. Everything else reads from here.
   ========================================================= */

window.SITE = {
  // Cedis per £1, used for the approximate £ figures. Update now and then.
  rate: 15.5,
  rateNote: "£ amounts are approximate, at about GH₵15.5 to £1.",

  contact: {
    phone: "+233 24 446 9028",
    phoneAlt: "+233 55 003 2612",
    whatsapp: "233244469028", // international format, no + or spaces
    email: "bishopaddeik@yahoo.com",
    address: "Good Shepherd Child Care, P.O. Box 12504, Accra North, Ghana",
    location: "Odupong Ofaakor, Bɔhyɛ Asaaseso, Awutu Senya East, Central Region, Ghana"
  },

  // Fixtures, results and league table come from Sofascore.
  // To show the league table on the site, paste the iframe `src` from Sofascore's
  // embed code into `widgetUrl` (and adjust `widgetHeight` if it's cut off).
  sofascore: {
    teamUrl: "https://www.sofascore.com/football/team/shepherd-stars/502454",
    widgetUrl: "https://widgets.sofascore.com/en/embed/tournament/125241/season/84671/standings/CRFA%20Division%20Two%20-%20Zone%205%2025%2F26?widgetTitle=CRFA%20Division%20Two%20-%20Zone%205%2025%2F26&showCompetitionLogo=true",
    widgetHeight: 1003,
    leagueUrl: "https://www.sofascore.com/football/tournament/ghana/crfa-division-two-zone-5/21782#id:84671",
    // Shown above the table. Change when Sofascore adds the new season.
    widgetNote: "Final 2025/26 table (Zone 5). This season Shepherd Stars play in Zone 6, and the new table will appear here once Sofascore adds it."
  },

  registration: {
    company: "CG034612016",
    dswLicence: "DSW/7349",
    dswValidUntil: "17 September 2027"
  },

  bank: {
    bank: "First Bank Ghana (FBNBank)",
    branch: "Kasoa",
    accountName: "Good Shepherd Child Care",
    accountNumber: "0022030001531",
    swift: "INCEGHAC"
  },

  momo: {
    network: "MTN Mobile Money",
    number: "024 442 4741",
    name: "Paul Kwaku Addei Jnr"
  },

  // Payment references help the team see what each gift is for.
  // Prices are in Ghana cedis (GH₵), as supplied by the club and orphanage.
  wishlist: {
    team: [
      { id: "KIT", icon: "👕", img: "assets/img/team/first-team-grass.jpg", title: "A full team kit", text: "25 shirts with the club crest, names and numbers. Kits the whole squad out for the season.", ghs: 2500 },
      { id: "BOOTS", icon: "👟", img: "assets/img/team/players-pair.jpg", title: "A pair of boots", text: "Proper boots for one player. Many train in worn-out or borrowed pairs.", ghs: 500 },
      { id: "BALL", icon: "⚽", title: "A match ball", text: "Good-quality footballs for training and matches.", ghs: 250 },
      { id: "AWAY", icon: "🚌", title: "An away match", text: "Covers travel and costs for one away fixture in the Division Two league.", ghs: 700 },
      { id: "FEE", icon: "📋", title: "The season's affiliation fee", text: "The annual fee that keeps Shepherd Stars registered to play in the regional league.", ghs: 1000 },
      { id: "COACH", icon: "🧢", title: "A month's coaching", text: "Pays the head coach for one month.", ghs: 1000 },
      { id: "REG", icon: "🧾", title: "Renew the club's registration", text: "The club's registration with the Registrar General has lapsed. This renews it.", ghs: 3500 }
    ],
    children: [
      { id: "FEES-KG", icon: "🎒", title: "A term at nursery or KG", text: "One term's school fees for a young child at Oak Tree Academy.", ghs: 400 },
      { id: "FEES-PRI", icon: "✏️", img: "assets/img/school/girls-uniform-bus.jpg", title: "A term at primary school", text: "One term's school fees for a primary pupil.", ghs: 500 },
      { id: "FEES-JHS", icon: "📐", title: "A term at junior high", text: "One term's school fees for a JHS pupil.", ghs: 700 },
      { id: "BOOKS-PRI", icon: "📚", title: "Books for a primary pupil", text: "A full set of books for one primary school child.", ghs: 800 },
      { id: "BOOKS-JHS", icon: "📖", title: "Books for a JHS pupil", text: "A full set of books for one junior high pupil.", ghs: 1300 },
      { id: "UNIFORM", icon: "👔", title: "A school uniform", text: "One Oak Tree Academy uniform for a child from the home.", ghs: 250 },
      { id: "FOOD", icon: "🍲", img: "assets/img/orphanage/whole-group-visit.jpg", title: "A month of food", text: "Feeds all 65 children at the orphanage for a month.", ghs: 5000 },
      { id: "POWER", icon: "💡", title: "A month of electricity", text: "Keeps the lights on at the home for a month.", ghs: 700 },
      { id: "GAS", icon: "🔥", title: "A month of cooking gas", text: "Cooking gas for the children's meals for a month.", ghs: 500 }
    ]
  },

  // Good Shepherd Clinic appeal. `raised` is in GH₵ — update as money comes in.
  clinic: [
    { id: "CLINIC-ROOF", title: "Roof & ceiling", text: "Timber, nails, roofing sheets, labour and delivery. The build is at roofing level, so this is the urgent next step.", ghs: 237440, raised: 0 },
    { id: "CLINIC-FINISH", title: "Plastering, screeding & tiling", text: "Sand, cement, septic tank, floor and wall tiles, and the masons' labour.", ghs: 132770, raised: 0 },
    { id: "CLINIC-SERVICES", title: "Electrics & plumbing", text: "Wiring, sockets, lighting, toilets, pipework and fittings.", ghs: 58782, raised: 0 }
  ],

  // Longer-term needs from the orphanage's own list — shown as "ask us" items.
  otherNeeds: [
    "A new dining hall block for Oak Tree Academy (builder's estimate GH₵372,500, about £24,000)",
    "Additional dormitories",
    "Beds and mattresses",
    "A school bus",
    "Computers and office equipment",
    "A poultry farm",
    "A mower for the grounds",
    "Support for staff salaries"
  ]
};
