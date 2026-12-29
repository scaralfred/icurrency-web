// Consigli pratici sul contante per paese, scritti a mano: solo cose vere in
// generale, niente tassi promessi, niente nomi di negozi presentati come
// "i migliori". Chiave = codice valuta della destinazione.
export const DESTINATIONS = {
  THB: { country: "Thailand", demonym: "Thai", cash: "high", tips: [
    "Exchange booths in city centres and shopping malls are usually within 1–2% of the mid-market rate; airport counters and hotel desks are often 3–6% worse.",
    "Bring clean, unfolded €50 / €100 or $100 notes: large notes get a better rate than small ones, and torn or marked notes are refused.",
    "Thai ATMs add a fixed fee of about 220 baht per withdrawal for foreign cards, so withdraw larger amounts less often.",
    "At card terminals choose to pay in baht, never in your home currency: the \"convert for you\" option hides a 3–6% markup.",
    "Street food, markets and taxis are still largely cash; cards work in malls, hotels and chains.",
  ]},
  JPY: { country: "Japan", demonym: "Japanese", cash: "medium", tips: [
    "Cash is still normal in Japan: small restaurants, temples and rural shops may not take cards.",
    "7-Eleven (Seven Bank) and Japan Post ATMs accept most foreign cards and are everywhere, including stations and airports.",
    "Exchange counters at major airports are reasonable; banks are slow and closed on weekends.",
    "A transit IC card (Suica, Pasmo, Icoca) also pays at convenience stores and vending machines.",
    "Always pay in yen when a terminal offers your home currency: the conversion offered is a markup.",
  ]},
  VND: { country: "Vietnam", demonym: "Vietnamese", cash: "high", tips: [
    "Vietnam runs on cash outside hotels and chains; keep small notes for street food, coffee and motorbike taxis.",
    "Gold and jewellery shops in the old quarters change money at competitive rates; banks are safe but slower.",
    "ATM withdrawal limits are low (often 2–5 million dong per withdrawal) with a fee each time; use bank-branch ATMs.",
    "Notes look alike at a glance: the 20,000 and 500,000 are both blue. Check the zeros twice.",
    "Pay in dong, not dollars: prices quoted in USD are usually rounded against you.",
  ]},
  IDR: { country: "Indonesia", demonym: "Indonesian", cash: "high", tips: [
    "Use authorised money changers (look for the licence sign) and count the notes yourself before leaving the counter.",
    "Rates that look too good on a street sign usually are: sleight-of-hand counting is a known trick in tourist areas.",
    "ATMs cap withdrawals at 1.5–2.5 million rupiah; bank-branch ATMs are safer than standalone ones.",
    "Cards work in hotels, malls and bigger restaurants; warungs, markets and drivers want cash.",
    "Keep an eye on the zeros: 100,000 rupiah notes and 10,000 notes are easy to mix up when tired.",
  ]},
  MYR: { country: "Malaysia", demonym: "Malaysian", cash: "medium", tips: [
    "Licensed money changers inside shopping malls give some of the best rates in Southeast Asia; airport counters are worse.",
    "Cards and contactless are widely accepted in cities; hawker centres and markets are cash.",
    "ATMs charge a small fixed fee per withdrawal; your own bank may add more.",
    "Pay in ringgit when the terminal asks: dynamic currency conversion adds a markup.",
  ]},
  SGD: { country: "Singapore", demonym: "Singaporean", cash: "low", tips: [
    "Cards and contactless work almost everywhere; hawker stalls and some taxis still prefer cash.",
    "Money changers in the city centre beat airport and hotel counters; compare two before changing a large amount.",
    "ATMs are everywhere and rarely add their own fee; your bank's fee still applies.",
    "Choose to pay in Singapore dollars at terminals, not in your home currency.",
  ]},
  KRW: { country: "South Korea", demonym: "Korean", cash: "low", tips: [
    "Cards are accepted nearly everywhere, including street vendors with mobile terminals.",
    "Exchange booths in central Seoul (Myeongdong, Itaewon) are known for good rates; airport counters are worse.",
    "Look for ATMs marked \"Global\" or at convenience stores: not every Korean ATM takes foreign cards.",
    "A T-money card pays for transit and convenience stores.",
  ]},
  CNY: { country: "China", demonym: "Chinese", cash: "low", tips: [
    "Payment runs on Alipay and WeChat Pay; both now accept foreign cards linked in the app, so set one up before landing.",
    "Cash is legal everywhere but increasingly rare; keep some small notes for taxis and markets.",
    "Bank of China and major banks exchange money; bring your passport.",
    "Foreign cards work at big-bank ATMs; check for the Visa/Mastercard logo on the machine.",
  ]},
  HKD: { country: "Hong Kong", demonym: "Hong Kong", cash: "medium", tips: [
    "Money changers in Sheung Wan and Mong Kok are known for tight spreads; avoid the airport and hotel counters.",
    "An Octopus card pays transit, convenience stores and many cafés.",
    "Cards are common in malls and restaurants; dai pai dongs, markets and minibuses are cash.",
    "Notes are issued by three banks and look different for the same value: all are valid.",
  ]},
  TWD: { country: "Taiwan", demonym: "Taiwanese", cash: "high", tips: [
    "Night markets, small eateries and scooter rentals are cash; convenience stores and chains take cards.",
    "7-Eleven and FamilyMart ATMs accept foreign cards 24/7.",
    "Bank of Taiwan counters at the airport are fair for a first exchange; banks in the city are better.",
    "An EasyCard covers metro, buses and small purchases.",
  ]},
  PHP: { country: "Philippines", demonym: "Filipino", cash: "high", tips: [
    "Outside Manila and Cebu, plan on cash: islands, tricycles and small resorts rarely take cards.",
    "Money changers inside large malls generally beat banks and airport counters.",
    "ATMs charge a fixed fee per withdrawal (around 250 pesos) and often cap at 10,000–20,000 pesos.",
    "Keep small notes: large bills are hard to break in provincial towns.",
  ]},
  INR: { country: "India", demonym: "Indian", cash: "high", tips: [
    "Cash still matters for rickshaws, markets, temples and small towns; cards work in cities and hotels.",
    "Use ATMs at bank branches; withdraw in daytime and keep the receipt.",
    "Airport forex counters are convenient but poor value; city forex dealers and banks are better.",
    "Keep a stock of small notes: change for a 500 is often \"not available\".",
    "Notes older than the 2016 series are no longer legal tender: refuse them in change.",
  ]},
  AED: { country: "the United Arab Emirates", demonym: "UAE", cash: "low", tips: [
    "Cards and contactless work everywhere, from taxis to souks.",
    "Exchange houses in malls and city streets are plentiful and competitive; compare two.",
    "ATMs are fee-free from many local banks; your bank's charge still applies.",
    "Pay in dirhams at terminals, never in your home currency.",
  ]},
  TRY: { country: "Türkiye", demonym: "Turkish", cash: "medium", tips: [
    "The lira moves quickly: exchange small amounts often rather than a lot at once.",
    "Döviz bureaus in city centres beat airports and hotels; the Grand Bazaar area has many.",
    "Cards are widely accepted; markets and small cafés prefer cash.",
    "Euros and dollars are often quoted for tours and rentals; paying in lira is usually cheaper.",
  ]},
  EGP: { country: "Egypt", demonym: "Egyptian", cash: "high", tips: [
    "Change money at banks or bank-run ATMs; keep receipts in case you want to change back.",
    "Small notes are essential for tips, which are expected almost everywhere.",
    "Tourist sites and shops often quote in dollars or euros; pounds in cash are the cheaper way to pay.",
    "Cards work in hotels and bigger restaurants; souks and taxis are cash.",
  ]},
  MAD: { country: "Morocco", demonym: "Moroccan", cash: "high", tips: [
    "The dirham cannot be bought abroad: exchange after arrival, at banks or licensed bureaux.",
    "Change back before you leave; keep exchange receipts, banks may ask for them.",
    "Medinas, taxis and small restaurants are cash; keep coins and small notes.",
    "ATMs are reliable in cities; fees vary by bank.",
  ]},
  ZAR: { country: "South Africa", demonym: "South African", cash: "low", tips: [
    "Cards work almost everywhere, including petrol stations and markets with mobile terminals.",
    "Use ATMs inside banks or malls, in daylight, and decline any offer of help at the machine.",
    "Tipping car guards and petrol attendants is customary: keep small notes and coins.",
    "Exchange at banks or airport bureaux is fine for small amounts; cards are usually the better rate.",
  ]},
  KES: { country: "Kenya", demonym: "Kenyan", cash: "medium", tips: [
    "M-Pesa mobile money is how Kenya pays; some visitors register a local SIM to use it.",
    "Cards work in Nairobi hotels, malls and lodges; markets and matatus are cash.",
    "Forex bureaux in the city beat airport counters; US dollars printed after 2009 are preferred if you carry dollars.",
    "Use bank ATMs in secure locations.",
  ]},
  MXN: { country: "Mexico", demonym: "Mexican", cash: "medium", tips: [
    "Casas de cambio in cities beat airport counters; banks need your passport.",
    "Use ATMs attached to real banks, not standalone machines in tourist zones.",
    "Pay in pesos at terminals: conversion to dollars or euros is a markup.",
    "Markets, street food and small hotels are cash; keep small notes and coins.",
  ]},
  BRL: { country: "Brazil", demonym: "Brazilian", cash: "low", tips: [
    "Cards are everywhere and locals pay with Pix; some visitors can link a foreign card to Pix apps.",
    "Avoid airport exchange counters; casas de câmbio in the city are better.",
    "ATM withdrawals are limited after 10pm in many cities, a security rule.",
    "Keep small cash for beach vendors and taxis.",
  ]},
  ARS: { country: "Argentina", demonym: "Argentine", cash: "medium", tips: [
    "Argentina has several dollar rates (official, MEP, \"blue\"); iCurrency shows them side by side.",
    "Foreign cards are generally settled at a rate close to the MEP, better than the official rate.",
    "Western Union transfers to yourself in pesos are a common way to get cash at a good rate.",
    "Bring crisp $100 notes if you plan to exchange cash; small or worn notes get a worse rate.",
  ]},
  CLP: { country: "Chile", demonym: "Chilean", cash: "low", tips: [
    "Cards are accepted nearly everywhere; keep some cash for markets and rural areas.",
    "Casas de cambio in Santiago give better rates than the airport.",
    "Foreign ATM fees are high in Chile; withdraw larger amounts less often.",
  ]},
  COP: { country: "Colombia", demonym: "Colombian", cash: "medium", tips: [
    "Cards are common in cities; cash rules in markets, small towns and for taxis.",
    "Exchange at casas de cambio in the city, not at the airport; avoid street changers.",
    "Prices carry many zeros: 50,000 pesos is roughly the cost of a meal, not a fortune.",
  ]},
  PEN: { country: "Peru", demonym: "Peruvian", cash: "medium", tips: [
    "Cash for markets, buses and small towns; cards work in Lima and Cusco restaurants and hotels.",
    "Casas de cambio and licensed street changers (in vests) in city centres beat the airport.",
    "Check notes against the light: counterfeit soles are a known problem, and shops will refuse damaged notes.",
  ]},
  GBP: { country: "the United Kingdom", demonym: "British", cash: "low", tips: [
    "Contactless cards and phones pay for almost everything, including buses and the Tube.",
    "Airport and high-street bureaux have wide spreads; a card with no foreign fee is usually cheaper than cash.",
    "Scotland and Northern Ireland issue their own notes: valid, but sometimes questioned in England.",
    "Pay in pounds at terminals, not in your home currency.",
  ]},
  USD: { country: "the United States", demonym: "American", cash: "low", tips: [
    "Cards are universal; cash is mostly for tips and small vendors.",
    "Tipping 15–20% in restaurants is expected and not included in the bill; prices exclude sales tax.",
    "ATMs charge $3–5 per withdrawal on top of your bank's fee; bank-branch ATMs are safest.",
    "Avoid airport exchange counters: paying by card gives a far better rate.",
  ]},
  EUR: { country: "the Eurozone", demonym: "European", cash: "medium", tips: [
    "Cards are accepted widely, but Germany, Austria and Italy still have many cash-only cafés and small shops.",
    "At ATMs choose \"without conversion\": the \"with conversion\" option adds a markup.",
    "Bank ATMs are cheaper than the bright yellow or blue standalone machines in tourist areas.",
    "€200 and €500 notes are refused in many shops; carry €50 or smaller.",
  ]},
  CHF: { country: "Switzerland", demonym: "Swiss", cash: "low", tips: [
    "Cards work everywhere; many places accept euros but give change in francs at a poor rate.",
    "Exchange at banks or the railway station counters; the spread is usually small.",
    "Switzerland is expensive: budget with the real rate, not a rounded one.",
  ]},
  AUD: { country: "Australia", demonym: "Australian", cash: "low", tips: [
    "Tap-to-pay covers nearly everything, including public transport in most cities.",
    "Airport exchange counters have wide spreads; a card is usually the better deal.",
    "Some cafés add a card surcharge of 1–2%; cash avoids it.",
  ]},
  NZD: { country: "New Zealand", demonym: "New Zealand", cash: "low", tips: [
    "Cards and contactless are standard; cash is rarely needed.",
    "Watch for card surcharges on contactless in small shops.",
    "Bank ATMs are fee-free from the machine side; your bank may charge.",
  ]},
  CAD: { country: "Canada", demonym: "Canadian", cash: "low", tips: [
    "Tap-to-pay is everywhere; prices exclude sales tax, added at the till.",
    "Tipping 15–18% in restaurants is expected.",
    "Avoid airport exchange; bank ATMs are the cheap way to get cash.",
  ]},
  LKR: { country: "Sri Lanka", demonym: "Sri Lankan", cash: "high", tips: [
    "Cash for tuk-tuks, markets and small guesthouses; cards work in hotels and city restaurants.",
    "Bank ATMs are reliable in towns; carry cash for the hill country and the coast.",
    "Exchange at banks or licensed dealers; keep receipts to change back.",
  ]},
  NPR: { country: "Nepal", demonym: "Nepali", cash: "high", tips: [
    "Trekking regions are cash only: withdraw enough in Kathmandu or Pokhara before you go.",
    "Licensed money changers in Thamel are convenient; banks are slower but safe.",
    "Indian 500 and 2000 rupee notes are not accepted in Nepal.",
  ]},
  KHR: { country: "Cambodia", demonym: "Cambodian", cash: "high", tips: [
    "US dollars are used everywhere alongside riel; change under a dollar comes back in riel.",
    "ATMs dispense dollars with a fee of several dollars per withdrawal.",
    "Bring clean, unmarked dollar notes: damaged ones are refused.",
  ]},
  LAK: { country: "Laos", demonym: "Lao", cash: "high", tips: [
    "Cash country: cards work only in bigger hotels and some restaurants.",
    "ATM fees are high and limits low; exchange cash at banks or licensed dealers.",
    "Thai baht and US dollars are often accepted along the border and in tourist towns.",
  ]},
  GEL: { country: "Georgia", demonym: "Georgian", cash: "medium", tips: [
    "Exchange booths are everywhere in Tbilisi with narrow spreads; banks are fine too.",
    "Cards work in cities; markets, marshrutkas and villages are cash.",
  ]},
  PLN: { country: "Poland", demonym: "Polish", cash: "low", tips: [
    "Cards and BLIK are everywhere; kantors (exchange offices) in the city give good rates.",
    "Decline \"conversion\" at ATMs and terminals; pay in złoty.",
  ]},
  CZK: { country: "Czechia", demonym: "Czech", cash: "low", tips: [
    "Cards are standard; the yellow-blue tourist exchange offices in Prague are notorious for poor rates, use a bank.",
    "Pay in koruna at terminals, never in euros.",
  ]},
  HUF: { country: "Hungary", demonym: "Hungarian", cash: "low", tips: [
    "Cards are accepted almost everywhere; exchange offices in central Budapest are competitive, the airport is not.",
    "Prices in forint have many zeros; the app rounds for you.",
  ]},
  SEK: { country: "Sweden", demonym: "Swedish", cash: "low", tips: [
    "Sweden is close to cashless: many shops and museums refuse cash entirely.",
    "A card with no foreign fee is all you need.",
  ]},
  NOK: { country: "Norway", demonym: "Norwegian", cash: "low", tips: [
    "Cards and phones pay for everything; cash is rarely seen.",
    "Budget with the real rate: Norway is among the most expensive destinations.",
  ]},
  DKK: { country: "Denmark", demonym: "Danish", cash: "low", tips: [
    "Cards are universal; some shops add a small fee on foreign cards.",
    "Pay in kroner at terminals, not in euros.",
  ]},
  ISK: { country: "Iceland", demonym: "Icelandic", cash: "low", tips: [
    "Entirely card-based, down to hot-dog stands and remote campsites.",
    "You can visit without ever touching cash.",
  ]},
  ILS: { country: "Israel", demonym: "Israeli", cash: "low", tips: [
    "Cards work nearly everywhere; markets prefer cash.",
    "Exchange booths in city centres beat banks on rate and speed.",
  ]},
  SAR: { country: "Saudi Arabia", demonym: "Saudi", cash: "low", tips: [
    "Cards and mobile payments are standard; cash remains common in markets.",
    "Exchange houses in malls are competitive.",
  ]},
  QAR: { country: "Qatar", demonym: "Qatari", cash: "low", tips: [
    "Cards everywhere; exchange houses in malls for cash.",
  ]},
  RUB: { country: "Russia", demonym: "Russian", cash: "high", tips: [
    "Foreign Visa and Mastercard do not work in Russia; bring cash to exchange at banks.",
    "Cards issued in Russia (Mir) are the only cards accepted.",
  ]},
  UAH: { country: "Ukraine", demonym: "Ukrainian", cash: "medium", tips: [
    "Cards work in cities; exchange booths and bank ATMs for cash.",
  ]},
  KZT: { country: "Kazakhstan", demonym: "Kazakh", cash: "medium", tips: [
    "Cards and Kaspi QR are common in cities; exchange booths are plentiful and competitive.",
  ]},
  UZS: { country: "Uzbekistan", demonym: "Uzbek", cash: "high", tips: [
    "Cash still rules outside Tashkent; exchange at banks or licensed booths, no longer on the street.",
    "Notes have many zeros: the app rounds for you.",
  ]},
  PKR: { country: "Pakistan", demonym: "Pakistani", cash: "high", tips: [
    "Cash for most daily spending; cards in hotels and malls.",
    "Licensed exchange companies give better rates than banks.",
  ]},
  BDT: { country: "Bangladesh", demonym: "Bangladeshi", cash: "high", tips: [
    "Cash country; exchange at banks or licensed dealers in Dhaka.",
  ]},
  MMK: { country: "Myanmar", demonym: "Myanmar", cash: "high", tips: [
    "Cash only in practice; bring clean, new US dollar notes to exchange.",
  ]},
  MUR: { country: "Mauritius", demonym: "Mauritian", cash: "medium", tips: [
    "Cards in hotels and restaurants; markets and taxis are cash. Exchange at banks in Port Louis.",
  ]},
  MVR: { country: "the Maldives", demonym: "Maldivian", cash: "low", tips: [
    "Resorts bill in dollars by card; rufiyaa are only needed on local islands.",
  ]},
  FJD: { country: "Fiji", demonym: "Fijian", cash: "medium", tips: [
    "Cards in resorts; cash for markets, taxis and villages.",
  ]},
  JOD: { country: "Jordan", demonym: "Jordanian", cash: "medium", tips: [
    "Cards in Amman and hotels; cash for Petra vendors, taxis and small towns. Exchange at banks or licensed bureaux.",
  ]},
  OMR: { country: "Oman", demonym: "Omani", cash: "low", tips: [
    "Cards are common; exchange houses in Muscat are competitive. The rial is a high-value unit: 1 rial is several dollars.",
  ]},
  KWD: { country: "Kuwait", demonym: "Kuwaiti", cash: "low", tips: [
    "Cards everywhere. The dinar is the highest-valued currency unit in the world: check the decimals.",
  ]},
  BHD: { country: "Bahrain", demonym: "Bahraini", cash: "low", tips: [
    "Cards are standard; the dinar is a high-value unit with three decimals.",
  ]},
  TND: { country: "Tunisia", demonym: "Tunisian", cash: "high", tips: [
    "The dinar is a closed currency: exchange after arrival and change back before leaving, with receipts.",
  ]},
  DZD: { country: "Algeria", demonym: "Algerian", cash: "high", tips: [
    "Cash country with a closed currency; exchange at banks and keep receipts.",
  ]},
  NGN: { country: "Nigeria", demonym: "Nigerian", cash: "medium", tips: [
    "Cards and transfers are common in Lagos; cash elsewhere. Exchange at banks or licensed bureaux de change.",
  ]},
  GHS: { country: "Ghana", demonym: "Ghanaian", cash: "medium", tips: [
    "Mobile money and cash dominate; licensed forex bureaux in Accra are competitive.",
  ]},
  TZS: { country: "Tanzania", demonym: "Tanzanian", cash: "high", tips: [
    "Cash for most things; safari lodges take cards. US dollars printed after 2009 are widely accepted for tours.",
  ]},
  ETB: { country: "Ethiopia", demonym: "Ethiopian", cash: "high", tips: [
    "Cash country; exchange only at banks and keep receipts.",
  ]},
  XOF: { country: "West Africa (CFA zone)", demonym: "West African", cash: "high", tips: [
    "Cash and mobile money; the CFA franc is pegged to the euro, so euros exchange at a fixed rate at banks.",
  ]},
  XAF: { country: "Central Africa (CFA zone)", demonym: "Central African", cash: "high", tips: [
    "Cash economy; the CFA franc is pegged to the euro at a fixed rate.",
  ]},
  DOP: { country: "the Dominican Republic", demonym: "Dominican", cash: "medium", tips: [
    "Resorts take cards; towns, taxis and markets are cash. Exchange at banks, not at the resort desk.",
  ]},
  CRC: { country: "Costa Rica", demonym: "Costa Rican", cash: "medium", tips: [
    "Cards work in most places; dollars are widely accepted but colones are cheaper for small purchases.",
  ]},
  GTQ: { country: "Guatemala", demonym: "Guatemalan", cash: "high", tips: [
    "Cash for markets, chicken buses and small towns; cards in Antigua and the capital.",
  ]},
  JMD: { country: "Jamaica", demonym: "Jamaican", cash: "medium", tips: [
    "Resorts bill in dollars; Jamaican dollars for local shops, taxis and markets. Exchange at cambios.",
  ]},
  UYU: { country: "Uruguay", demonym: "Uruguayan", cash: "low", tips: [
    "Cards everywhere, with VAT refunds for foreign cards in restaurants.",
  ]},
  BOB: { country: "Bolivia", demonym: "Bolivian", cash: "high", tips: [
    "Cash for most spending; exchange at casas de cambio in city centres.",
  ]},
  PYG: { country: "Paraguay", demonym: "Paraguayan", cash: "high", tips: [
    "Cash country; the guaraní has many zeros.",
  ]},
  RON: { country: "Romania", demonym: "Romanian", cash: "low", tips: [
    "Cards are common; exchange offices in the city centre are competitive, the airport is not.",
  ]},
  BGN: { country: "Bulgaria", demonym: "Bulgarian", cash: "medium", tips: [
    "Cards in cities; cash in markets and small towns. The lev is pegged to the euro.",
  ]},
  RSD: { country: "Serbia", demonym: "Serbian", cash: "medium", tips: [
    "Exchange offices (menjačnica) are everywhere with small spreads; cards in cities.",
  ]},
  HRK: { country: "Croatia", demonym: "Croatian", cash: "low", tips: [
    "Croatia uses the euro since 2023; kuna are no longer accepted.",
  ]},
  ALL: { country: "Albania", demonym: "Albanian", cash: "high", tips: [
    "Cash for most spending; exchange at banks or licensed bureaux, euros widely accepted along the coast.",
  ]},
  MKD: { country: "North Macedonia", demonym: "Macedonian", cash: "medium", tips: [
    "Exchange offices in Skopje are competitive; cash for markets and small towns.",
  ]},
  BAM: { country: "Bosnia and Herzegovina", demonym: "Bosnian", cash: "medium", tips: [
    "The mark is pegged to the euro; cash for most places outside Sarajevo.",
  ]},
};

export function destinationFor(code) {
  return DESTINATIONS[code] || null;
}
