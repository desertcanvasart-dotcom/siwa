/**
 * scripts/seed-journal-batch-dec2026.mjs
 *
 * Inserts the 12 new Soléi journal posts (Dec 2026 batch) into the
 * blog_posts table. Idempotent — matches on slug, INSERTs if missing,
 * otherwise SKIPS (leaves any manually-edited row alone), same pattern
 * as scripts/seed-curated-journeys.mjs.
 *
 * IMPORTANT — scheduling note:
 * This repo's storage layer now gates visibility on publishedAt as well
 * as isPublished (see server/storage.ts), so a row below with a future
 * publishedAt date and isPublished:true will sit inserted-but-invisible
 * until that date arrives, then go live on its own with no further
 * action needed.
 *
 * The publishedAt dates below are a PLACEHOLDER twice-weekly (Mon/Thu)
 * cadence starting 28 Dec 2026 — Faris has not yet confirmed the
 * real publishing cadence. Edit the dates in the array below before running
 * this for real.
 *
 * coverImage is null on every row: no photos have been sourced yet for
 * this batch (see each post's -open-items.md file).
 *
 * Run with:
 *   DATABASE_URL=postgres://... node scripts/seed-journal-batch-dec2026.mjs
 */

import pg from "pg";

const { Pool } = pg;

const posts = [
  {
    slug: "where-to-stay-in-siwa",
    title: "Where to stay in Siwa: which Sol\u00e9i property fits you",
    excerpt: "Siwa doesn't have a hotel district the way a resort town does. Accommodation sits wherever the oasis put it \u2014 in the old town, out past the palm groves, against the dunes, inside the salt rock\u2026",
    content: [],
    category: "Siwa",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2026-12-28"),
    readTime: 4,
    featured: false,
    tags: [
      "Accommodation",
      "Siwa",
      "Hotels"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: null,
    isPublished: true,
    metaTitle: "Where to stay in Siwa: which Sol\u00e9i property fits you",
    metaDescription: "Siwa has no single hotel district. Here's what each of our four properties actually offers, and which one fits the trip you're planning.",
    bodyHtml: "<p>Siwa doesn't have a hotel district the way a resort town does. Accommodation sits wherever the oasis put it \u2014 in the old town, out past the palm groves, against the dunes, inside the salt rock itself. We run four properties, each built around a different way to experience the oasis, and the right one depends less on budget than on what kind of stay you actually want.</p>\n<h2>Sol\u00e9i Old Town \u2014 from $70/night, breakfast included</h2>\n<p>Built inside Old Shali, a two-minute walk from the fortress itself, with a rooftop terrace that looks straight across at it. Five room types are available here, from a $70 double up to a $180 two-bedroom suite \u2014 this is the one property in the collection with real room-to-room variety, so it suits a couple and a small family equally well.</p>\n<p>It suits a shorter stay \u2014 two or three nights built around sightseeing \u2014 more than a full week of total disconnection. You won't need a car for most of it, and the Oracle Temple and the salt lakes are both a short private transfer away when you want them.</p>\n<h2>Sol\u00e9i Royal \u2014 from $650/night, entire villa only</h2>\n<p>Royal isn't a room, it's the whole property: a private six-acre estate with two bedrooms, four natural pools \u2014 including a lake-view pool and a natural spring pool \u2014 a private garden, and even a horse stable. It sleeps up to four across a king bed, a twin room and a sofa bed, and nobody books just part of it; it's booked whole or not at all.</p>\n<p>That makes it as suited to two families travelling together or a small private group as it is to a couple wanting the place entirely to themselves. It's a ten-to-fifteen-minute transfer from Siwa town \u2014 close enough to visit, far enough to feel like your own.</p>\n<h2>Sol\u00e9i Desert Retreat \u2014 from $120/night, breakfast included</h2>\n<p>Six private rooms set around an infinity pool, 13 km out on the edge of the Great Sand Sea, with panoramic views of the dunes, mountains and the lake. Breakfast comes with every stay; lunch and dinner can be arranged on request rather than being built into the rate, which is part of what keeps it priced well below Royal while still delivering real seclusion.</p>\n<p>This is the property for travellers who came for the sky more than the garden: a night here pairs naturally with our Desert Stargazing or Desert Night Experience add-ons, since you're already sleeping under the same dark sky those experiences are built around.</p>\n<h2>Sol\u00e9i Salt Caves \u2014 from $45/night, breakfast included</h2>\n<p>Rooms carved directly into Siwa's natural salt formations \u2014 each about 20 square metres, with its own private bathroom just outside the cave to preserve the salt structure inside. The climate is naturally regulated by the salt itself, electricity is kept minimal by design, and a daily salt-cave session is included in every stay.</p>\n<p>It's also our most affordable property, and the one we'd suggest first for a wellness-focused trip rather than a sightseeing one. A short private transfer puts you in Siwa town in under fifteen minutes when you want it, but the point of staying here is mostly not wanting it.</p>\n<h2>How booking actually works</h2>\n<p>All four properties book directly on their own page \u2014 choose your dates, pick a room (or the whole villa, at Royal), and pay securely. Every one of them carries the same cancellation terms: free cancellation up to seven days before arrival. Partner-lodge arrangements (see below) go through our concierge instead, by request.</p>\n<h2>Want something we don't build ourselves?</h2>\n<p>Our concierge also arranges stays at two partner lodges on request \u2014 Adr\u00e8re Amellal, for a lakeside setting, and Taziry Ecolodge, for a more eco-focused stay \u2014 when none of our four properties is quite the fit. Tell us your dates and what you're after, and we'll check availability on your behalf as a courtesy; these aren't properties we run day to day, which is exactly why we're upfront that it's a different kind of arrangement.</p>\n<h2>Choosing between them</h2>\n<p>If you're weighing two options, the honest shorthand is this: Old Town for culture, walkability and family-sized rooms, Royal for an entire private estate at the top end, Desert Retreat for the sky at a gentler price, Salt Caves for slowing down on the smallest budget. Most first-time guests do better with three to four nights at one property than splitting a short trip across two \u2014 Siwa is compact enough that any of the four puts you within reach of the salt lakes, the Great Sand Sea and Shali Fortress.</p>\n<p>If you're still not sure, tell us how you travel and what you're hoping to feel by the end of the trip, and we'll point you to the right one.</p>\n<h2>After you book</h2>\n<p>Accommodation is the start, not the whole stay. Once your property is confirmed, you can add on a salt lake float, a desert sunset drive, or a night in the dunes \u2014 nothing required, all of it optional, arranged around whichever property you've chosen.</p>\n<p><a href=\"/siwa-oasis/accommodation\">See all four properties, check dates and book directly \u2192</a></p>",
  },
  {
    slug: "2027-solar-eclipse-in-siwa",
    title: "The 2027 total solar eclipse in Siwa: what to know before you book",
    excerpt: "On Monday 2 August 2027, the Moon will fully cover the Sun over Siwa for roughly five and a half minutes \u2014 one of the longest totalities anywhere on the eclipse's path that day. Siwa is one of a\u2026",
    content: [],
    category: "Siwa",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2026-12-31"),
    readTime: 3,
    featured: false,
    tags: [
      "Eclipse",
      "2027",
      "Siwa",
      "Astronomy"
    ],
    destination: "siwa",
    articleType: "experience",
    linkedExperience: "total-solar-eclipse-siwa-2027",
    isPublished: true,
    metaTitle: "The 2027 total solar eclipse in Siwa: what to know before you book",
    metaDescription: "Siwa sits in the path of totality for the 2 August 2027 eclipse, with around five and a half minutes of darkness. Here's the timing and where to watch it from.",
    bodyHtml: "<p>On Monday 2 August 2027, the Moon will fully cover the Sun over Siwa for roughly five and a half minutes \u2014 one of the longest totalities anywhere on the eclipse's path that day. Siwa is one of a handful of places on Earth where you can watch this specific eclipse from a desert horizon rather than a crowd.</p>\n<h2>Why this particular eclipse matters</h2>\n<p>This is being called the longest total solar eclipse of the century on land, and the next one to run longer anywhere won't happen until 2114. The Moon sits close enough to Earth on this date that it covers the Sun for far longer than most eclipses manage \u2014 which is also why Siwa's roughly five and a half minutes is considered long by eclipse standards, even sitting short of Luxor's figure on the same day.</p>\n<h2>Why this eclipse, why Siwa</h2>\n<p>The path of totality enters Egypt from the northwest, crosses the Western Desert through Siwa, then continues down the Nile Valley toward Luxor, where totality runs longer still. Siwa won't have the single longest totality in Egypt, but it has something Luxor can't offer: an open desert horizon with no monument crowds between you and the sky. That's our own read on it, not a claim anyone's measured \u2014 if what you want is the single longest minute count, Luxor is the better number.</p>\n<h2>The timing, for Siwa specifically</h2>\n<p>The eclipse begins just after 11:22 local time, with totality itself running from roughly 12:42 to 12:48 and the Sun high overhead at that point. The whole event, partial phases included, is over by around 14:08. These times are drawn from eclipse-prediction sources and should be treated as accurate to the minute, not the second, until closer to the date.</p>\n<h2>Where to watch it from</h2>\n<p>We've built a dedicated eclipse-day experience at Sol\u00e9i Desert Retreat, standing in open desert with wide views over the oasis, the lake and the Great Sand Sea \u2014 no buildings in your line of sight, just land and sky. The day runs from a 10am welcome drink through totality at 12:42pm to a long lunch that closes at 2:30pm, with eclipse glasses, shade, a light lunch and a short briefing on what to expect all included. It's priced at $250 per guest, capped at 50 guests, and bookable now \u2014 though a deposit is required to hold your place and is non-refundable, with the balance due 30 days before the event. Accommodation and transport to the Retreat aren't included in that price; you book your stay separately.</p>\n<p>If you'd rather watch from somewhere entirely your own instead of a shared event, Sol\u00e9i Royal is the alternative \u2014 the whole property is a private villa, so you'd be viewing from your own garden rather than joining a group.</p>\n<p>Either way, you don't need a telescope or any special setup to see totality. Outside the dedicated experience (which supplies glasses for every guest), you'll need your own proper eclipse glasses for every phase except totality itself \u2014 we'll have more specific safety guidance closer to the date.</p>\n<p><a href=\"/siwa-oasis/experiences/total-solar-eclipse-siwa-2027\">See the eclipse-day experience \u2192</a></p>\n<h2>Book earlier than you think you need to</h2>\n<p>Early August is outside Siwa's usual high season, which cuts both ways: fewer crowds, but also a genuine unknown for how far in advance rooms will fill once eclipse travel planning picks up through 2027. The eclipse-day experience above has its own confirmed price. For the rooms themselves, a two-night minimum stay applies across eclipse week \u2014 plan your dates around that rather than a single overnight.</p>\n<p>What we can tell you now: all four properties take advance reservation requests for August 2027 dates, the same as any other date on the calendar.</p>\n<p><a href=\"/siwa-oasis/accommodation\">Check dates for August 2027 \u2192</a></p>",
  },
  {
    slug: "looking-for-an-adrere-amellal-alternative",
    title: "Looking for an Adr\u00e8re Amellal alternative?",
    excerpt: "If you've been researching Siwa for more than ten minutes, you've found Adr\u00e8re Amellal. It's the lodge most travel writers point to first \u2014 lakeside, built from kershef (the salt-and-clay material\u2026",
    content: [],
    category: "Siwa",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-04"),
    readTime: 4,
    featured: false,
    tags: [
      "Accommodation",
      "Siwa",
      "Eco Lodge"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: null,
    isPublished: true,
    metaTitle: "Looking for an Adr\u00e8re Amellal alternative?",
    metaDescription: "Adr\u00e8re Amellal is Siwa's best-known eco-luxury lodge, and seasonal availability is limited. Here's what else is actually worth considering, honestly compared.",
    bodyHtml: "<p>If you've been researching Siwa for more than ten minutes, you've found Adr\u00e8re Amellal. It's the lodge most travel writers point to first \u2014 lakeside, built from kershef (the salt-and-clay material Siwan houses are made from), lit by candlelight because it runs with no mains electricity, and served full board as part of the stay. It's a genuine benchmark for what an eco-luxury desert stay can be, and we're not going to pretend otherwise.</p>\n<p>We don't own it, we don't earn anything when we send guests there, and we can still arrange a stay there for you through our concierge if it's genuinely the right fit. But if you're looking because it's booked out for your dates, outside your budget, or you're simply weighing it against other options before deciding, here's an honest look at what else is on the table.</p>\n<h2>What Adr\u00e8re Amellal actually offers</h2>\n<p>Worth being specific, since \"eco-lodge\" gets used loosely. Adr\u00e8re Amellal sits on the edge of Siwa's salt lake, built without electricity at all \u2014 no fridges humming, no visible wiring, nothing but candlelight after dark. Meals are included as part of the stay (full board), drawn largely from the lodge's own organic garden. It's a particular kind of remoteness: no screens, no power outlets, nothing to plug in even if you wanted to.</p>\n<p>That's a real and deliberate choice, and for some travellers it's exactly the point of coming to Siwa at all.</p>\n<h2>If what you want is that same off-grid, stripped-back feeling</h2>\n<p>Sol\u00e9i Salt Caves is the closer match in spirit, and it starts at a fraction of the price. Rooms are carved directly into natural salt formations \u2014 not built to look that way, actually cut into the salt itself \u2014 and the property runs with minimal electricity by design, not as a marketing line. Bathrooms sit just outside the cave rooms rather than inside them, specifically to preserve the cave structure. A daily salt-cave session is included in every stay. Breakfast is included; from $45 a night.</p>\n<p>It isn't lakeside, and we haven't confirmed how it compares to Adr\u00e8re Amellal on electricity specifically \u2014 we can tell you it's minimal, not that there's none at all. But if the draw is somewhere quiet, unpolished, and built from the landscape rather than placed on top of it, this is where to look.</p>\n<h2>If what you want is total privacy rather than total off-grid</h2>\n<p>Sol\u00e9i Royal is a different kind of alternative \u2014 not a room, but an entire private villa on roughly six acres at the desert's edge, booked as a whole property rather than shared with other guests. Four natural pools, including one with a lake view and one fed by a natural spring, a private garden, and a horse stable. From $650 a night for the whole villa, sleeping up to four across two bedrooms.</p>\n<p>This isn't a no-electricity stay, and we won't pretend it is. What it offers instead is a different version of exclusivity: nobody else on the property at all, which Adr\u00e8re Amellal \u2014 built as a hotel with other guests present \u2014 doesn't offer in the same way.</p>\n<h2>If what actually drew you to Adr\u00e8re Amellal was the lake</h2>\n<p>Sol\u00e9i doesn't currently have a lakeside property of its own. Worth saying plainly rather than redirecting you to something that isn't really the same thing. Taziry Ecolodge is the other partner lodge we arrange through our concierge, suited to eco-conscious travellers in a similar spirit to Adr\u00e8re Amellal, though we haven't visited and compared the two side by side ourselves.</p>\n<h2>Comparing them plainly</h2>\n<table>\n<thead>\n<tr>\n<th></th>\n<th>Adr\u00e8re Amellal</th>\n<th>Sol\u00e9i Salt Caves</th>\n<th>Sol\u00e9i Royal</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Setting</td>\n<td>Lakeside</td>\n<td>Edge of town</td>\n<td>Desert edge</td>\n</tr>\n<tr>\n<td>Electricity</td>\n<td>None</td>\n<td>Minimal, by design</td>\n<td>Standard</td>\n</tr>\n<tr>\n<td>Meals</td>\n<td>Full board included</td>\n<td>Breakfast included</td>\n<td>Not stated \u2014 ask when booking</td>\n</tr>\n<tr>\n<td>Booking unit</td>\n<td>Room</td>\n<td>Room</td>\n<td>Entire private villa</td>\n</tr>\n<tr>\n<td>From</td>\n<td>\u2014 (ask our concierge)</td>\n<td>$45/night</td>\n<td>$650/night</td>\n</tr>\n</tbody>\n</table>\n<h2>How to actually decide</h2>\n<p>If the lake and the full off-grid experience are non-negotiable, Adr\u00e8re Amellal is still the honest recommendation, and we'll help you book it. If you want that same spirit of restraint and remoteness at a very different price point, Salt Caves is worth a close look. If privacy \u2014 an entire property to yourselves, not shared with anyone \u2014 is the actual priority, Royal is built for exactly that, even though it isn't off-grid.</p>\n<p><a href=\"/siwa-oasis/accommodation\">See all Siwa accommodation \u2192</a></p>",
  },
  {
    slug: "a-siwa-honeymoon-why-solei-royal-is-built-for-it",
    title: "A Siwa honeymoon: why Sol\u00e9i Royal is built for it",
    excerpt: "Most hotel rooms, however good, still put you one wall away from other guests. Sol\u00e9i Royal doesn't \u2014 it's booked as an entire private villa, roughly six acres at the desert's edge, and for the\u2026",
    content: [],
    category: "Siwa",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-07"),
    readTime: 3,
    featured: false,
    tags: [
      "Honeymoon",
      "Siwa",
      "Accommodation"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: null,
    isPublished: true,
    metaTitle: "A Siwa honeymoon: why Sol\u00e9i Royal is built for it",
    metaDescription: "Sol\u00e9i Royal is a whole private villa, not a room. Here's why that makes it one of Siwa's better honeymoon bases, and who else it suits.",
    bodyHtml: "<p>Most hotel rooms, however good, still put you one wall away from other guests. Sol\u00e9i Royal doesn't \u2014 it's booked as an entire private villa, roughly six acres at the desert's edge, and for the length of your stay nobody else is on the property at all. That single fact does more for a honeymoon than any amenity list could.</p>\n<h2>What you're actually booking</h2>\n<p>Royal isn't a room type within a larger hotel. It's the whole thing: two bedrooms (one king, one twin, with a sofa bed), four natural pools \u2014 including one with views over the lake and one fed by a natural spring \u2014 a private garden, and a horse stable, ten to fifteen minutes outside Siwa town. It sleeps up to four, which matters less for a honeymoon than the fact that the entire six acres is yours either way, whether it's two of you or four.</p>\n<p>From $650 a night for the whole property. Said plainly, because the number only makes sense once you know it's not a per-room rate \u2014 if you're travelling with another couple or your closest family, that figure covers everyone, not one bedroom's worth.</p>\n<h2>Why it works for a honeymoon specifically</h2>\n<p>Privacy you don't have to request. No shared pool deck, no breakfast room with other couples at the next table, no explaining to reception that you'd rather not be disturbed. The four pools mean there's always one with nobody else's footprints around it. The desert-edge setting means sunset and sunrise happen over open horizon, not over a car park or a neighbouring building.</p>\n<p>It also means the usual honeymoon tension \u2014 wanting somewhere both romantic and not completely isolated from things to do \u2014 resolves itself. You're private, but Siwa town, its market and its heritage sites, are a short drive away whenever you want them.</p>\n<h2>How to actually spend the time</h2>\n<p>A slow first full day around the property makes sense before you add anything external \u2014 the pools and garden are worth sitting in rather than rushing past. From there, two experiences pair naturally with a Royal stay:</p>\n<p><strong>Salt &amp; Spring Escape</strong> ($60 per person, 2\u20133 hours) \u2014 an afternoon floating in a quiet salt lake away from the busier spots, followed by Cleopatra's Spring. A gentle, unhurried pairing that suits a honeymoon pace rather than a checklist.</p>\n<p><strong>Desert Stargazing</strong> ($40 per person, 3 hours) \u2014 Siwa sits under some of the darkest skies in North Africa, and a guided night under them, with a telescope and no light pollution, is the kind of evening that photographs badly and remembers well.</p>\n<p>If you'd rather go further into the desert together, the <strong>Desert Night Experience</strong> ($175 per person) adds a full evening-into-morning in a Bedouin camp with fire-cooked dinner and a night under the stars \u2014 worth considering as a one-night departure from the villa rather than your whole stay, since Royal itself is hard to beat for comfort.</p>\n<h2>What to check before booking</h2>\n<p>Meals aren't stated on Royal's own booking page the way they are for Sol\u00e9i's other three properties \u2014 we don't yet have a confirmed answer on whether catering is included, available on request, or arranged separately, so ask us directly when you book and we'll give you a straight answer rather than assume.</p>\n<p>Booking is for the entire property, directly through Sol\u00e9i, with free cancellation up to seven days before arrival.</p>\n<h2>Who else Royal suits</h2>\n<p>Not only honeymooners. Because it books as a whole villa rather than individual rooms, it suits small families and close friend groups just as well \u2014 the privacy and the four pools aren't honeymoon-specific features, they're just features. If your group is larger than four, or your budget sits well below $650 a night, Sol\u00e9i Old Town is the better starting point: individual heritage rooms inside Siwa's old town, from $70 a night.</p>\n<p><a href=\"/siwa-oasis/accommodation/solei-royal\">See Sol\u00e9i Royal \u2192</a></p>",
  },
  {
    slug: "sand-bathing-in-siwa-how-it-works",
    title: "Sand bathing in Siwa: how it works, the season, who shouldn't do it",
    excerpt: "Siwans have been burying people in hot sand for generations, and the tradition is still very much alive at Dakrour Mountain, just outside town. It's worth understanding what it actually is before\u2026",
    content: [],
    category: "Wellness",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-11"),
    readTime: 3,
    featured: false,
    tags: [
      "Wellness",
      "Sand Bathing",
      "Siwa"
    ],
    destination: "siwa",
    articleType: "experience",
    linkedExperience: "wellness-and-sand-ritual",
    isPublished: true,
    metaTitle: "Sand bathing in Siwa: how it works, the season, who shouldn't do it",
    metaDescription: "Sand bathing is one of Siwa's oldest traditions. Here's how the ritual actually works, when to do it, and who should sit this one out.",
    bodyHtml: "<p>Siwans have been burying people in hot sand for generations, and the tradition is still very much alive at Dakrour Mountain, just outside town. It's worth understanding what it actually is before you book it, because \"sand bathing\" covers two somewhat different things \u2014 a local, seasonal, multi-day tradition, and the shorter wellness version most visitors actually experience.</p>\n<h2>The traditional version</h2>\n<p>At Dakrour Mountain, sand bathing is a summer practice, concentrated in the hottest months \u2014 June through August \u2014 when the desert sand reaches its highest temperatures. A person is buried neck-deep in the heated sand for around fifteen minutes at a time, usually repeated daily over a course of three to nine days. The practice has been passed down through Siwan families for generations, and locals believe it eases rheumatism, joint pain and circulation problems.</p>\n<p>We want to be straightforward about what that is: a long-held local tradition and belief, not a medical treatment we're recommending or a claim we're making about what it can cure. If you have a genuine health condition you're hoping to address, that's a conversation for your doctor, not a travel post.</p>\n<h2>What you'll actually book through Sol\u00e9i</h2>\n<p>Our own Wellness &amp; Sand Ritual is a shorter, single-session version of the same idea, held with a local healer whose family has practised it for three generations. You're buried in warm sand for twenty to thirty minutes under shade \u2014 not the full multi-day summer regimen, and not restricted to the hottest months the way the traditional practice is. Afterwards: tea, fresh dates and rest in the shade while your body settles.</p>\n<p>It runs about half a day with transfer included, from $150 per person, in small groups of up to six. An optional private massage extends the experience for an additional fee.</p>\n<h2>Who shouldn't do it</h2>\n<p>Sand temperature is controlled by the healer, and you're never fully buried \u2014 your head and shoulders stay clear throughout. Even so, it isn't recommended for guests with heart conditions or uncontrolled high blood pressure, since the combination of heat and restricted movement puts real strain on the body. If either applies to you, it's worth having this conversation with your doctor before booking, not after.</p>\n<h2>What it actually feels like</h2>\n<p>Most guests describe the twenty minutes itself as intense \u2014 properly hot, properly still \u2014 followed by something closer to relief once you're out: joints loosened, muscles slower to tense back up. The effect is commonly described as lasting for days afterward, though that's a description of how people say it feels, not a claim about any medical outcome.</p>\n<h2>Booking it</h2>\n<p>Pickup is from your Siwa accommodation at 11:30am, with the sand bath itself around midday \u2014 the hour when, traditionally, the sand holds the most heat. Bring swimwear or light cotton clothing you don't mind getting sandy, a towel, a change of clothes, and water. Free cancellation up to 24 hours before.</p>\n<p>It pairs naturally with a stay at Sol\u00e9i Salt Caves, where the wellness theme of the stay carries through from the cave rooms themselves into the daily salt-cave session included with every booking.</p>\n<p><a href=\"/siwa-oasis/experiences/wellness-and-sand-ritual\">Book the Wellness &amp; Sand Ritual \u2192</a></p>",
  },
  {
    slug: "siwa-hot-springs-guide",
    title: "Siwa hot springs guide: Cleopatra's Spring, Bir Wahed and the quiet ones",
    excerpt: "Siwa sits on hundreds of natural springs, though only a handful are genuinely worth building a trip around. Three come up again and again \u2014 Cleopatra's Spring, Bir Wahed, and Fatnas Island \u2014 and\u2026",
    content: [],
    category: "Siwa",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-14"),
    readTime: 3,
    featured: false,
    tags: [
      "Hot Springs",
      "Siwa",
      "Water"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: "salt-and-spring-escape",
    isPublished: true,
    metaTitle: "Siwa hot springs guide: Cleopatra's Spring, Bir Wahed and the quiet ones",
    metaDescription: "Cleopatra's Spring isn't Siwa's only hot spring worth visiting. Here's what else is out there, and how to actually get to each one.",
    bodyHtml: "<p>Siwa sits on hundreds of natural springs, though only a handful are genuinely worth building a trip around. Three come up again and again \u2014 Cleopatra's Spring, Bir Wahed, and Fatnas Island \u2014 and each one asks something different of you to reach it.</p>\n<h2>Cleopatra's Spring: the easy one</h2>\n<p>An ancient stone-carved pool, cool and clear, shaded by palms. The Cleopatra connection is a nice story rather than a historical fact \u2014 there's no real evidence she ever bathed here \u2014 but the spring itself is genuinely old and genuinely good: shallow enough to stand in, no swimming ability required.</p>\n<p>It's the easiest of the three to actually visit, which is exactly why we've built it into our own Salt &amp; Spring Escape: an afternoon that pairs a quiet salt lake float with a visit here to close the loop, towels and a local guide included, from $60 per person.</p>\n<h2>Bir Wahed: the one that needs planning</h2>\n<p>Out in the Great Sand Sea, Bir Wahed is two springs in one place \u2014 a cold freshwater lake and a sulphurous hot spring, sitting side by side. The story locals tell is that the hot spring was found by accident, during oil drilling decades ago. You'll need a permit to visit, which in practice means going with a guide rather than under your own steam, and it's at its best around sunset, when the light sits low over the dunes and the heat of the day has eased.</p>\n<p>Our Great Sand Sea Sunset Ritual, a private 4\u00d74 journey into the dunes, includes an optional stop at a desert hot spring along the route \u2014 we haven't confirmed whether this is specifically Bir Wahed or a different spring further into the desert, so ask when booking if that's the one you're after. One honest note: bring something for mosquitoes, which tend to come out around the same time the light gets good.</p>\n<h2>Fatnas Island: the sunset one</h2>\n<p>Known locally as Fantasy Island, Fatnas is a small island in Siwa's main salt lake, reached by a narrow causeway, with its own freshwater spring shaded by palms. It's the quietest of the three in spirit \u2014 less a destination to tick off than a place to sit with tea and watch the colour change over the lake as the sun goes down.</p>\n<p>We don't currently have a named Sol\u00e9i experience built specifically around Fatnas. If it's the one you're set on, ask us when you book accommodation and we'll help arrange it directly rather than leave you to find your own way there.</p>\n<h2>Planning around all three</h2>\n<p>If you only have time for one, Cleopatra's Spring is the easy win \u2014 closest to town, no permit, pairs naturally with a salt lake float. Bir Wahed rewards the travellers willing to build a whole afternoon or evening around the Great Sand Sea. Fatnas suits anyone who wants an unhurried sunset over tea rather than another checklist stop.</p>\n<p>Across all three: bring a change of clothes, sunscreen, and don't expect facilities beyond what your guide brings \u2014 these are springs in the desert, not resorts.</p>\n<p><a href=\"/siwa-oasis/experiences/salt-and-spring-escape\">Book the Salt &amp; Spring Escape \u2192</a></p>",
  },
  {
    slug: "a-wellness-retreat-in-siwa-a-week-at-salt-caves",
    title: "A wellness retreat in Siwa: what a week at Salt Caves actually looks like",
    excerpt: "\"Wellness retreat\" gets used loosely enough that it's worth showing, not just claiming. Here's what an actual week at Sol\u00e9i Salt Caves looks like, built around what the property and its nearby\u2026",
    content: [],
    category: "Wellness",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-18"),
    readTime: 3,
    featured: false,
    tags: [
      "Wellness",
      "Salt Caves",
      "Siwa"
    ],
    destination: "siwa",
    articleType: "experience",
    linkedExperience: null,
    isPublished: true,
    metaTitle: "A wellness retreat in Siwa: what a week at Salt Caves actually looks like",
    metaDescription: "Wondering what a wellness-focused week in Siwa really looks like. Here's a day-by-day look at staying at our lowest-priced, most restorative property.",
    bodyHtml: "<p>\"Wellness retreat\" gets used loosely enough that it's worth showing, not just claiming. Here's what an actual week at Sol\u00e9i Salt Caves looks like, built around what the property and its nearby experiences genuinely offer \u2014 not an idealised version of it.</p>\n<h2>Where you're staying</h2>\n<p>Salt Caves is built into natural salt formations outside Siwa town \u2014 rooms are carved directly into the salt, not styled to look that way. Each room is 20 square metres, with its own bathroom positioned just outside the cave itself, kept separate deliberately to preserve the cave structure inside. A daily salt-cave session is included in every stay \u2014 in practice, this is simply time in the cave room itself, not a separate scheduled treatment: the stay is the session. The property runs on minimal electricity by design, which is worth knowing before you arrive, not after: don't plan on heavy device charging or expect air conditioning to behave like it would at a conventional hotel. From $45 a night, breakfast included, about ten to fifteen minutes from Siwa town.</p>\n<h2>The week, day by day</h2>\n<p><strong>Day 1 \u2014 Arrive and do nothing.</strong> Settle into the cave room, let your eyes adjust to the quiet. No experiences booked. The daily salt-cave session is already part of the stay, so this is as good a day as any to use it.</p>\n<p><strong>Day 2 \u2014 Local rhythm.</strong> A slow morning, breakfast included, a walk toward town if you want company and noise, or another session in the cave if you don't.</p>\n<p><strong>Day 3 \u2014 Salt &amp; Spring Escape.</strong> An afternoon out: a quiet salt lake away from the busier spots, floating effortlessly in water that holds you up without effort, followed by Cleopatra's Spring to close the loop. From $60 per person, half a day, transfer included.</p>\n<p><strong>Day 4 \u2014 Rest.</strong> Deliberately nothing booked. A week built entirely around activities isn't a retreat, it's an itinerary. This is the day to feel the difference.</p>\n<p><strong>Day 5 \u2014 Wellness &amp; Sand Ritual.</strong> A traditional Siwan sand-bathing session with a local healer, twenty to thirty minutes buried in warm sand under shade, followed by tea, dates and rest. From $150 per person, half a day. Not recommended if you have a heart condition or uncontrolled high blood pressure \u2014 ask us first if either applies.</p>\n<p><strong>Day 6 \u2014 Desert Stargazing.</strong> As the week closes, an evening under some of the darkest skies in North Africa \u2014 a guide, a telescope, blankets and tea, away from even Siwa's minimal light. From $40 per person, three hours, starting around 8:30pm.</p>\n<p><strong>Day 7 \u2014 Departure.</strong> A final slow morning before heading out.</p>\n<h2>What this week actually costs, beyond the room</h2>\n<p>Seven nights at Salt Caves from $45/night comes to roughly $315 for the room alone. Add the three experiences above (Salt &amp; Spring Escape, Wellness &amp; Sand Ritual, Desert Stargazing) at $60, $150 and $40 per person, and you're looking at around $565 per person for the full week, room and experiences together, excluding transfers not already bundled in and gratuities. Private massage add-ons, additional meals, and anything booked beyond this itinerary sit on top of that.</p>\n<h2>Who this actually suits</h2>\n<p>Travellers who want unstructured time more than a packed schedule, and who are comfortable with a genuinely low-electricity stay rather than a luxury spa with a desert view. If air conditioning and constant connectivity matter more to you than the cave-room experience itself, Sol\u00e9i Desert Retreat \u2014 with its infinity pool and more conventional comforts \u2014 is worth considering instead.</p>\n<p><a href=\"/siwa-oasis/accommodation/solei-salt-caves\">Book Sol\u00e9i Salt Caves \u2192</a></p>",
  },
  {
    slug: "siwa-salt-lakes-where-to-float",
    title: "Siwa salt lakes: where to float, and what the photos don't show",
    excerpt: "Every Siwa photo set has one: the shot of someone floating, weightless, in impossibly blue-white water. It's a real experience and a genuinely good one \u2014 but a few things sit outside the frame\u2026",
    content: [],
    category: "Wellness",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-21"),
    readTime: 3,
    featured: false,
    tags: [
      "Salt Lakes",
      "Wellness",
      "Siwa"
    ],
    destination: "siwa",
    articleType: "experience",
    linkedExperience: "salt-and-spring-escape",
    isPublished: true,
    metaTitle: "Siwa salt lakes: where to float, and what the photos don't show",
    metaDescription: "The salt lake float is the single most-named Siwa experience. Here's where it actually happens, and what the postcard photos leave out.",
    bodyHtml: "<p>Every Siwa photo set has one: the shot of someone floating, weightless, in impossibly blue-white water. It's a real experience and a genuinely good one \u2014 but a few things sit outside the frame that are worth knowing before you go.</p>\n<h2>Why you float at all</h2>\n<p>Siwa's lakes are hypersaline \u2014 salty enough that the water holds you up without any effort on your part. No swimming ability required; you simply lie back. It's the same principle behind the Dead Sea, on a smaller, quieter scale.</p>\n<h2>What the photos leave out</h2>\n<p>The water is bright. Properly bright \u2014 white salt crust under a desert sun bouncing light back up at you, which is harder on the eyes than most people expect. Sunglasses aren't optional here.</p>\n<p>Salt water this concentrated is also hard on skin and hair if you don't rinse it off with fresh water afterwards \u2014 plan for that, not as an afterthought.</p>\n<p>And the lake in most tourist photos isn't necessarily a quiet one. Siwa's salt lakes are a genuine draw, and the easiest-to-reach spots can fill up, especially in peak season. The stillness in the photo often required getting there before or after the crowd, or simply going somewhere less obvious.</p>\n<h2>Where we actually take guests</h2>\n<p>Our Salt &amp; Spring Escape is built around that last point specifically: a driver who knows which lakes stay quiet at a given hour, rather than the first access point off the main road. You float for as long as you like \u2014 most guests stay close to an hour \u2014 before moving on to Cleopatra's Spring to rinse off properly in fresh, clear water. Towels and drinking water are provided, along with a local guide for the afternoon.</p>\n<p>From $60 per person, half a day, pickup from your accommodation included.</p>\n<h2>What to actually bring</h2>\n<p>Swimwear worn under your clothes is the easiest way to arrive ready. Sunglasses, properly rated for the brightness. Reef-safe sunscreen if you have it. A full change of clothes for afterwards \u2014 not just a spare top, since you'll want to be properly out of salt-crusted swimwear before the drive back.</p>\n<h2>Pairing it with your stay</h2>\n<p>The float works well as an early-stay experience rather than a last-day one \u2014 it's unhurried enough that it sets the pace for the rest of the trip rather than closing it out. If you're staying at Sol\u00e9i Old Town or Sol\u00e9i Desert Retreat, it's an easy half-day add to either.</p>\n<p><a href=\"/siwa-oasis/experiences/salt-and-spring-escape\">Book the Salt &amp; Spring Escape \u2192</a></p>",
  },
  {
    slug: "siwa-salt-caves-and-dry-salt-therapy",
    title: "Siwa salt caves and dry salt therapy: not the same as the salt lake",
    excerpt: "Siwa has three experiences that get blurred together easily, because they all involve salt, sand or heat in some combination: the salt lake float, sand bathing, and salt caves. They're genuinely\u2026",
    content: [],
    category: "Wellness",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-25"),
    readTime: 3,
    featured: false,
    tags: [
      "Salt Caves",
      "Wellness",
      "Siwa"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: null,
    isPublished: true,
    metaTitle: "Siwa salt caves and dry salt therapy: not the same as the salt lake",
    metaDescription: "Salt cave therapy, sand bathing and the salt lake float are three different things. Here's what each one actually does.",
    bodyHtml: "<p>Siwa has three experiences that get blurred together easily, because they all involve salt, sand or heat in some combination: the salt lake float, sand bathing, and salt caves. They're genuinely different things, aimed at different parts of a trip, and worth telling apart before you book.</p>\n<h2>The salt lake float</h2>\n<p>Water-based. You float in Siwa's hypersaline lakes, the ones with roughly 90% salinity, which hold you up without effort. It's an afternoon activity \u2014 our own Salt &amp; Spring Escape pairs it with Cleopatra's Spring, from $60 per person. Nothing to do with being indoors, buried, or dry.</p>\n<h2>Sand bathing</h2>\n<p>Also not about water, and not about caves. You're buried neck-deep in heated sand, a tradition rooted in Dakrour Mountain just outside town, where locals have practised it for generations, particularly through the hottest months. Our own Wellness &amp; Sand Ritual is a shorter, single-session version with a local healer \u2014 twenty to thirty minutes, from $150 per person. Worth saying plainly: this is a local tradition people believe helps with joint pain and rheumatism, not a medical treatment we're claiming works.</p>\n<h2>Salt caves</h2>\n<p>Different again, and the one this post exists to clarify. Sol\u00e9i Salt Caves is a property, not a bookable half-day experience \u2014 rooms carved directly into natural salt formations, each with a bathroom positioned just outside the cave itself to preserve the structure inside. A daily salt-cave session is included with every stay \u2014 meaning the cave room itself, not a separate guided treatment on top of it \u2014 from $45 a night.</p>\n<p>What that daily session actually involves \u2014 whether it's simply time spent in the cave environment, a specific guided practice, or something else \u2014 isn't detailed on the property's own page, and we don't want to describe it inaccurately. If you're booking specifically for that session, ask us directly when you reserve and we'll tell you exactly what to expect.</p>\n<h2>Put together, simply</h2>\n<p>Water: the salt lake. Heat and sand: sand bathing at Dakrour. Caves and salt air: Sol\u00e9i Salt Caves as a place to stay. None of the three substitutes for another, and nothing stops you combining all three across one trip \u2014 a stay at Salt Caves, with a half-day Salt &amp; Spring Escape and a Wellness &amp; Sand Ritual session booked on top, covers all of it.</p>\n<p><a href=\"/siwa-oasis/accommodation/solei-salt-caves\">See Sol\u00e9i Salt Caves \u2192</a></p>",
  },
  {
    slug: "the-great-sand-sea-a-siwa-desert-safari-honestly",
    title: "The Great Sand Sea: a Siwa desert safari, honestly",
    excerpt: "Desert safari photos tend to show one moment: the dune crest at golden hour, nobody else in frame. That moment is real and worth the trip. It's also about fifteen minutes out of several hours of\u2026",
    content: [],
    category: "Desert",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-01-28"),
    readTime: 3,
    featured: false,
    tags: [
      "Desert Safari",
      "Great Sand Sea",
      "Siwa"
    ],
    destination: "siwa",
    articleType: "experience",
    linkedExperience: "desert-sunset-experience",
    isPublished: true,
    metaTitle: "The Great Sand Sea: a Siwa desert safari, honestly",
    metaDescription: "What a desert safari into the Great Sand Sea actually involves, and which Sol\u00e9i experience and property it pairs with.",
    bodyHtml: "<p>Desert safari photos tend to show one moment: the dune crest at golden hour, nobody else in frame. That moment is real and worth the trip. It's also about fifteen minutes out of several hours of driving, heat, and dust \u2014 worth knowing what you're actually signing up for.</p>\n<h2>What it actually is</h2>\n<p>A private 4\u00d74 journey into the Great Sand Sea, the vast dune field that stretches west of Siwa toward the Libyan border. Our own Great Sand Sea Sunset Ritual runs it as a private trip, capped at four guests, departing at 2pm and running three to four hours: crossing dunes, stopping at fossil areas and salt lakes along the way, with an optional stop at a desert hot spring, before the drive climbs to the highest dune for sunset \u2014 carpets laid out, a small fire lit, tea and fruit served, with sandboarding if you want it before the light goes.</p>\n<h2>The honest part</h2>\n<p>The drive itself is long stretches of dune-crossing, which is physical in its own way even sitting down \u2014 a skilled driver takes the dunes at speed, and it isn't always smooth. It's hot until the sun properly drops. Sand gets everywhere, including inside your shoes however carefully you tie them. None of this is a complaint about the experience; it's simply what a real desert safari involves, as opposed to the single still photo that sells it.</p>\n<p>Sandboarding, if you try it, is harder than it looks the first time and genuinely fun by the second. No experience is needed, and the guide adjusts the pace if you'd rather watch than climb.</p>\n<h2>If you want more than an afternoon</h2>\n<p>The Desert Night Experience extends the same basic trip into an overnight: the same dunes, the same sunset tea, then a fire-cooked dinner at a Bedouin camp, stargazing with a guide once full dark sets in, and a bed under the open sky before breakfast at sunrise. Worth knowing: Siwa is dry, so there's no alcohol service on either trip \u2014 bring your own if you want it, and keep it low-key. From $175 per person, running sunset to the following morning.</p>\n<h2>What's included, and what isn't</h2>\n<p>Both trips include the private 4\u00d74 and driver, permits, fuel, sunset tea and sandboarding equipment. The overnight adds dinner, breakfast, bedding and a stargazing guide. Gratuities and personal expenses sit outside either price \u2014 $75 per person for the sunset version, $175 for the overnight.</p>\n<h2>Who it suits, and who it doesn't</h2>\n<p>Anyone reasonably comfortable with heat, dust, and a few hours in a 4\u00d74 will be fine on the sunset version \u2014 it's designed to be smooth and paced for first-timers. The overnight asks more: a night sleeping outdoors, away from any real facilities beyond a composting toilet at camp. If that sounds like too much, the sunset trip alone, paired with a comfortable stay back at Sol\u00e9i Desert Retreat afterwards, gets you the same dunes and the same sunset without the camping.</p>\n<p><a href=\"/siwa-oasis/experiences/desert-sunset-experience\">Book the Great Sand Sea Sunset Ritual \u2192</a></p>",
  },
  {
    slug: "luxor-or-siwa-for-the-2027-eclipse",
    title: "Luxor or Siwa for the 2027 eclipse?",
    excerpt: "Both sit inside the path of totality for the 2 August 2027 eclipse, and both are getting real attention as the date approaches. If you're choosing between them, the honest comparison isn't close\u2026",
    content: [],
    category: "Siwa",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-02-01"),
    readTime: 3,
    featured: false,
    tags: [
      "Eclipse",
      "2027",
      "Luxor",
      "Siwa"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: "total-solar-eclipse-siwa-2027",
    isPublished: true,
    metaTitle: "Luxor or Siwa for the 2027 eclipse?",
    metaDescription: "Luxor has the longer totality. Siwa has fewer crowds and open desert. Here's how to actually choose between them.",
    bodyHtml: "<p>Both sit inside the path of totality for the 2 August 2027 eclipse, and both are getting real attention as the date approaches. If you're choosing between them, the honest comparison isn't close on paper \u2014 but \"longer\" isn't the only thing worth weighing.</p>\n<h2>The numbers, plainly</h2>\n<p>Luxor gets the longer show: around six minutes and 22 seconds of totality, among the longest anywhere on the path that day, and widely reported as the longest total solar eclipse visible from land until 2114. Siwa's totality runs shorter, at roughly five and a half minutes. If the single goal is maximum minutes of darkness, Luxor wins, and we won't argue otherwise.</p>\n<h2>What Luxor actually offers beyond the number</h2>\n<p>Luxor is Egypt's open-air museum \u2014 Karnak, the Valley of the Kings, Luxor Temple, all genuinely extraordinary, and all expected to draw serious crowds for this specific eclipse given the obvious pairing of ancient monuments going dark at midday. That's a real draw if you want the eclipse alongside major historical sites, and it comes with everything that follows from heavy demand: bigger crowds, more competition for accommodation, and a Nile Valley setting rather than open desert.</p>\n<h2>What Siwa actually offers instead</h2>\n<p>An open desert horizon, with nothing between you and the sky \u2014 no monument crowds, no competing sightlines. Sol\u00e9i runs its own dedicated eclipse-day experience from Sol\u00e9i Desert Retreat, with wide views over the oasis, the lake, the mountains and the Great Sand Sea. It's built specifically around the event: a welcome drink and briefing from 10am, eclipse glasses provided for every guest, totality around 12:42pm, then music, tea and a long lunch as the light returns. $250 per person, capped at 50 guests, with accommodation and transport booked separately.</p>\n<p>Siwa is also quieter by nature \u2014 a small oasis town rather than a major tourist centre, which means a genuinely different kind of crowd on the day, even with eclipse tourism picking up.</p>\n<h2>How to actually choose</h2>\n<p>If the single longest possible totality is the priority, or you want the eclipse paired with Egypt's major ancient sites, Luxor is the honest answer \u2014 we don't operate there, and we'd rather tell you that plainly than pretend otherwise.</p>\n<p>If what you want is open desert, a materially shorter but still substantial totality, fewer crowds, and a single dedicated event built around the day itself, Siwa \u2014 and specifically the Sol\u00e9i eclipse experience \u2014 is the stronger fit. Five and a half minutes of darkness over the Great Sand Sea is not a consolation prize next to Luxor's six; it's simply a different, equally real version of the same event.</p>\n<h2>One honest note on both</h2>\n<p>August in Egypt is genuinely hot regardless of which you choose \u2014 this is the one eclipse where \"best viewing location\" and \"most comfortable month to travel\" don't overlap. Plan accordingly either way.</p>\n<p><a href=\"/siwa-oasis/experiences/total-solar-eclipse-siwa-2027\">See the Siwa eclipse experience \u2192</a></p>",
  },
  {
    slug: "siwa-in-august-an-honest-heat-guide",
    title: "Siwa in August: an honest heat guide for eclipse travellers",
    excerpt: "If you're coming to Siwa for the 2 August 2027 eclipse, you're coming in the hottest month of the year, on purpose, because that's when the Moon and Sun happen to align. Worth planning around that\u2026",
    content: [],
    category: "Travel Tips",
    coverImage: null,
    author: "Sol\u00e9i Editorial",
    publishedAt: new Date("2027-02-04"),
    readTime: 3,
    featured: false,
    tags: [
      "Travel Tips",
      "August",
      "Siwa",
      "Heat"
    ],
    destination: "siwa",
    articleType: "guide",
    linkedExperience: null,
    isPublished: true,
    metaTitle: "Siwa in August: an honest heat guide for eclipse travellers",
    metaDescription: "August is Siwa's hottest month, and eclipse month. Here's what to actually expect, and how to manage the heat.",
    bodyHtml: "<p>If you're coming to Siwa for the 2 August 2027 eclipse, you're coming in the hottest month of the year, on purpose, because that's when the Moon and Sun happen to align. Worth planning around that honestly rather than discovering it on arrival.</p>\n<h2>What the heat actually does in Siwa</h2>\n<p>Summer in Siwa, June through August, is when local sand-bathing treatments are at their most intense specifically because the ground heat peaks in this window \u2014 regularly well into the 30s Celsius in the shade, with direct sun considerably hotter. It's a dry desert heat rather than a humid one, which is more bearable in some ways and more deceptive in others: you lose water through sweat that evaporates almost instantly, so dehydration can creep up without the obvious discomfort a humid climate gives you as a warning.</p>\n<h2>How to actually manage a day</h2>\n<p>Mornings and evenings are the workable hours. The Great Sand Sea Sunset Ritual departs at 2pm specifically because it builds toward golden hour and the cooler evening rather than through the hottest part of the day; the same logic applies to anything you plan yourself. Midday is for being indoors, in shade, or in water \u2014 not for sightseeing on foot.</p>\n<p>Hydrate properly and consistently, not just when you feel thirsty \u2014 by the time thirst kicks in in dry heat, you're already behind. Light, loose, breathable clothing works better than minimal clothing; covering skin from direct sun often keeps you cooler than exposing it.</p>\n<h2>What to know about your stay specifically</h2>\n<p>If you're staying at Sol\u00e9i Salt Caves, worth repeating here: the property runs on minimal electricity by design, which in August matters more than it would in a cooler month. We haven't confirmed exactly what that means for cooling inside the cave rooms \u2014 the caves themselves are naturally insulated against surface heat, which is part of their appeal, but ask us directly before booking an August stay if reliable cooling is essential for you. Sol\u00e9i Desert Retreat, with its infinity pool, is the more conventional option if you'd rather have a clear answer on that front.</p>\n<h2>For eclipse day specifically</h2>\n<p>Our own eclipse-day experience accounts for the heat directly: shaded seating throughout, water and soft drinks included, and a schedule that keeps you out of direct exposure longer than necessary \u2014 arrival and briefing at 10am, the eclipse unfolding from 11:20am, and lunch afterwards rather than during the hottest stretch of early afternoon. Bring sunscreen, a hat, sunglasses and light clothing regardless \u2014 the schedule manages exposure, it doesn't eliminate the heat.</p>\n<h2>The honest bottom line</h2>\n<p>August in Siwa is genuinely demanding heat, and no amount of planning removes that. What planning does is keep you comfortable enough to actually enjoy why you came \u2014 and for most eclipse travellers, five and a half minutes of midday darkness over the desert is worth the trade-off.</p>\n<p><a href=\"/siwa-oasis/experiences/total-solar-eclipse-siwa-2027\">See the eclipse-day experience \u2192</a></p>",
  }
];

async function main() {
  const databaseUrl = process.env.DATABASE_URL || process.env.DATABASE_PUBLIC_URL;
  if (!databaseUrl) {
    console.error("Set DATABASE_URL (or DATABASE_PUBLIC_URL) to the production Postgres connection string first.");
    process.exit(1);
  }
  const pool = new Pool({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
  let inserted = 0, skipped = 0;
  for (const p of posts) {
    const existing = await pool.query("select id from blog_posts where slug = $1", [p.slug]);
    if (existing.rows.length > 0) {
      console.log(`SKIP  ${p.slug} (already exists, id ${existing.rows[0].id})`);
      skipped++;
      continue;
    }
    await pool.query(
      `insert into blog_posts
        (slug, title, excerpt, content, category, cover_image, author, published_at,
         read_time, featured, tags, destination, article_type, linked_experience,
         is_published, meta_title, meta_description, body_html, created_at, updated_at)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,now(),now())`,
      [
        p.slug, p.title, p.excerpt, JSON.stringify(p.content), p.category, p.coverImage,
        p.author, p.publishedAt, p.readTime, p.featured, JSON.stringify(p.tags),
        p.destination, p.articleType, p.linkedExperience, p.isPublished,
        p.metaTitle, p.metaDescription, p.bodyHtml,
      ],
    );
    console.log(`INSERT ${p.slug} -> publishes ${p.publishedAt.toISOString().slice(0,10)}`);
    inserted++;
  }
  console.log(`Done. Inserted ${inserted}, skipped ${skipped}.`);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
