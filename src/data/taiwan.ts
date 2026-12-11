export type PlaceLink = {
  label: string
  href: string
  kind?: "map" | "external"
}

export type TimelineItem = {
  label: string
  title?: string
  icon:
    | "run"
    | "luggage"
    | "meal"
    | "walk"
    | "dessert"
    | "train"
    | "bus"
    | "hotel"
    | "sight"
    | "evening"
    | "flight"
    | "shopping"
  tone?: "default" | "meal" | "race"
  badge?: string
  description?: string
  bullets?: string[]
  links?: PlaceLink[]
  callout?: string
}

export type TaiwanDay = {
  id: string
  day: number
  dateNumber: number
  date: string
  shortDate: string
  city: "Tainan" | "Taipei"
  subtitle: string
  area: string
  badge?: string
  breakfast?: PlaceLink[]
  lunch: PlaceLink[]
  treats?: PlaceLink[]
  dinner: PlaceLink[]
  lunchText?: string
  dinnerText?: string
  status?: "completed" | "current"
  timeline: TimelineItem[]
}

const maps = (label: string, query: string = label): PlaceLink => ({
  label,
  href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  kind: "map",
})

const link = (label: string, href: string): PlaceLink => ({
  label,
  href,
  kind: "external",
})

export const tripDates = "December 11–17, 2026"

export const hotels = {
  tainan: maps("Hurhouse", "Hurhouse Tainan"),
  taipei: maps("N Hotel", "N Hotel Taipei"),
}

const places = {
  xiaolaiGuabao: maps("小來刈包專賣", "小來刈包專賣 公園路 台南"),
  confuciusTemple: maps("Confucius Temple", "Tainan Confucius Temple"),
  lilyFruit: maps("Lily Fruit", "Lily Fruit 莉莉水果店 Tainan"),
  hayashi: maps("Hayashi Department Store", "Hayashi Department Store Tainan"),
  chihkan: maps("Chihkan Tower", "Chihkan Tower Tainan"),
  shennong: maps("Shennong Street", "Shennong Street Tainan"),
  chunSuShitang: maps("純素食堂", "純素食堂 台南"),
  ummUmm: maps("Umm Umm Vegan Bakery", "Umm Umm Vegan Bakery Tainan"),
  anpingFort: maps("Anping Fort", "Anping Fort Tainan"),
  anpingTreeHouse: maps("Anping Tree House", "Anping Tree House Tainan"),
  taroRamen: maps("太郎中華拉麵 純素", "太郎中華拉麵 純素 台南"),
  strollin: maps("Strollin Vegan Kitchen", "Strollin Vegan Kitchen 405 Chongming Rd Tainan"),
  tainanStation: maps("Tainan Railway Station", "Tainan Railway Station"),
  dihua: maps("Dihua Street", "Dihua Street Taipei"),
  yangShin: maps("Yang Shin Vegetarian", "Yang Shin Vegetarian Taipei"),
  sihai: maps("Sihai Soy Milk", "Sihai Soy Milk Taipei"),
  wulai: maps("Wulai", "Wulai Old Street"),
  mukuchi: maps("Mukuchi", "Mukuchi Taipei"),
  koneko: maps("Koneko Cafe", "Koneko Cafe Taipei"),
  cks: maps("Chiang Kai-shek Memorial Hall", "Chiang Kai-shek Memorial Hall"),
  taipei101: maps("Taipei 101", "Taipei 101"),
  hippun: maps("HIPPUN", "HIPPUN vegan bakery Taipei"),
  sichuanLiangMian: maps("四川凉面", "四川凉面 台北"),
  tpeT1: maps("Taoyuan Airport Terminal 1", "Taoyuan International Airport Terminal 1"),
  hsrTaoyuan: maps("HSR Taoyuan Station", "HSR Taoyuan Station"),
  hsrTainan: maps("HSR Tainan Station", "HSR Tainan Station"),
}

export const taiwanDays: TaiwanDay[] = [
  {
    id: "day-2026-12-11",
    day: 1,
    dateNumber: 11,
    date: "Friday, December 11",
    shortDate: "Dec 11",
    city: "Tainan",
    subtitle: "Arrival, HSR to Tainan, and the old city",
    area: "Taoyuan · HSR · Tainan Central West",
    status: "current",
    lunch: [places.xiaolaiGuabao],
    dinner: [places.chunSuShitang],
    treats: [places.lilyFruit],
    timeline: [
      {
        label: "Flight",
        icon: "flight",
        title: "Z2 124 · Manila → Taoyuan",
        description: "Depart Manila NAIA T1 6:55 AM. Arrive Taoyuan TPE T1 9:05 AM.",
        badge: "UL5P4R",
      },
      {
        label: "Transfer",
        icon: "train",
        title: "Airport to Tainan",
        bullets: [
          "Taoyuan Airport MRT to HSR Taoyuan Station (A18).",
          "HSR Taoyuan to HSR Tainan.",
          "Shalun Line from Shalun Station (next to HSR Tainan) to Tainan Station.",
        ],
        links: [places.hsrTaoyuan, places.hsrTainan, places.tainanStation],
      },
      {
        label: "Check-in",
        icon: "hotel",
        title: "Hurhouse",
        links: [hotels.tainan],
      },
      {
        label: "Lunch",
        icon: "meal",
        tone: "meal",
        title: "小來刈包專賣",
        description: "Gongyuan Rd branch.",
        links: [maps("Open in Maps", "小來刈包專賣 公園路 台南")],
      },
      {
        label: "Afternoon",
        icon: "sight",
        title: "Old Tainan walk",
        bullets: [
          "Confucius Temple",
          "Lily Fruit",
          "Hayashi Department Store",
          "Chihkan Tower",
          "Shennong Street",
        ],
        links: [
          places.confuciusTemple,
          places.lilyFruit,
          places.hayashi,
          places.chihkan,
          places.shennong,
        ],
      },
      {
        label: "Dinner",
        icon: "meal",
        tone: "meal",
        title: "純素食堂",
        callout: "Opens at 5:30 PM.",
        links: [maps("Open in Maps", "純素食堂 台南")],
      },
    ],
  },
  {
    id: "day-2026-12-12",
    day: 2,
    dateNumber: 12,
    date: "Saturday, December 12",
    shortDate: "Dec 12",
    city: "Tainan",
    subtitle: "Anping, ramen, and an early night before race day",
    area: "Tainan · Anping",
    lunch: [places.taroRamen],
    treats: [places.ummUmm],
    dinner: [places.strollin],
    timeline: [
      {
        label: "Morning",
        icon: "dessert",
        title: "Umm Umm Vegan Bakery",
        links: [maps("Open in Maps", "Umm Umm Vegan Bakery Tainan")],
      },
      {
        label: "Late morning",
        icon: "sight",
        title: "Anping",
        bullets: ["Anping Fort", "Anping Tree House"],
        links: [places.anpingFort, places.anpingTreeHouse],
      },
      {
        label: "Lunch",
        icon: "meal",
        tone: "meal",
        title: "太郎中華拉麵 純素",
        description: "Taro Chuka Ramen, fully vegan.",
        callout: "Opens at 12:30 PM.",
        links: [maps("Open in Maps", "太郎中華拉麵 純素 台南")],
      },
      {
        label: "Early dinner · 5:30 PM",
        icon: "meal",
        tone: "meal",
        title: "Strollin Vegan Kitchen",
        description: "2F, No. 405 Chongming Rd.",
        links: [maps("Open in Maps", "Strollin Vegan Kitchen 405 Chongming Rd Tainan")],
      },
      {
        label: "Night",
        icon: "evening",
        title: "Sleep by 9:00 PM",
        description: "The marathon shuttle leaves at 4:30 AM.",
      },
    ],
  },
  {
    id: "day-2026-12-13",
    day: 3,
    dateNumber: 13,
    date: "Sunday, December 13",
    shortDate: "Dec 13",
    city: "Tainan",
    subtitle: "Zengwen Reservoir Marathon",
    area: "Tainan Station · Zengwen Reservoir",
    badge: "Race day",
    lunch: [],
    dinner: [],
    lunchText: "Not planned yet",
    dinnerText: "Choose after the race",
    timeline: [
      {
        label: "4:30 AM",
        icon: "bus",
        title: "Shuttle bus",
        description: "From the front plaza of Tainan Railway Station.",
        callout: "Confirm the time on the bus booking.",
        links: [maps("Open in Maps", "Tainan Railway Station")],
      },
      {
        label: "5:00 AM",
        icon: "luggage",
        title: "Baggage storage opens",
      },
      {
        label: "6:30 AM",
        icon: "run",
        tone: "race",
        title: "Gathering",
      },
      {
        label: "7:00 AM",
        icon: "run",
        tone: "race",
        title: "Marathon start",
        bullets: [
          "Third turnaround (31.5 km) by 12:00 noon.",
          "Finish within 6 hrs 30 mins (1:30 PM).",
        ],
      },
      {
        label: "By 2:00 PM",
        icon: "luggage",
        title: "Collect baggage",
      },
      {
        label: "Return",
        icon: "bus",
        title: "Bus back to Tainan Station",
        description: "Buses leave when full from 9:30 AM.",
        callout: "Last bus is at 2:00 PM.",
      },
      {
        label: "Dinner",
        icon: "meal",
        tone: "meal",
        title: "TBD",
        description: "Choose after the race.",
      },
    ],
  },
  {
    id: "day-2026-12-14",
    day: 4,
    dateNumber: 14,
    date: "Monday, December 14",
    shortDate: "Dec 14",
    city: "Taipei",
    subtitle: "Tainan to Taipei and Dihua Street",
    area: "Tainan · Taipei · Dadaocheng",
    lunch: [],
    dinner: [places.yangShin],
    lunchText: "Not planned yet",
    timeline: [
      {
        label: "Morning",
        icon: "luggage",
        title: "Check out of Hurhouse",
        links: [hotels.tainan],
      },
      {
        label: "Travel",
        icon: "train",
        title: "Tainan → Taipei",
        callout: "Transport TBD.",
      },
      {
        label: "Check-in",
        icon: "hotel",
        title: "N Hotel",
        links: [hotels.taipei],
      },
      {
        label: "Afternoon",
        icon: "walk",
        title: "Dihua Street",
        links: [maps("Open in Maps", "Dihua Street Taipei")],
      },
      {
        label: "Dinner",
        icon: "meal",
        tone: "meal",
        title: "Yang Shin Vegetarian",
        links: [maps("Open in Maps", "Yang Shin Vegetarian Taipei")],
      },
    ],
  },
  {
    id: "day-2026-12-15",
    day: 5,
    dateNumber: 15,
    date: "Tuesday, December 15",
    shortDate: "Dec 15",
    city: "Taipei",
    subtitle: "Day trip to Wulai",
    area: "Taipei · Wulai",
    breakfast: [places.sihai],
    lunch: [places.mukuchi],
    dinner: [],
    treats: [places.koneko],
    dinnerText: "Not planned yet",
    timeline: [
      {
        label: "Breakfast",
        icon: "meal",
        tone: "meal",
        title: "Sihai Soy Milk",
        links: [maps("Open in Maps", "Sihai Soy Milk Taipei")],
      },
      {
        label: "Day trip",
        icon: "sight",
        title: "Wulai",
        links: [maps("Open in Maps", "Wulai Old Street")],
      },
      {
        label: "Lunch",
        icon: "meal",
        tone: "meal",
        title: "Mukuchi",
        links: [maps("Open in Maps", "Mukuchi Taipei")],
      },
      {
        label: "Afternoon",
        icon: "dessert",
        title: "Koneko Cafe",
        links: [maps("Open in Maps", "Koneko Cafe Taipei")],
      },
    ],
  },
  {
    id: "day-2026-12-16",
    day: 6,
    dateNumber: 16,
    date: "Wednesday, December 16",
    shortDate: "Dec 16",
    city: "Taipei",
    subtitle: "Taipei landmarks, HIPPUN, and pasalubong",
    area: "Zhongzheng · Xinyi",
    lunch: [],
    dinner: [places.sichuanLiangMian],
    treats: [places.hippun],
    lunchText: "Not planned yet",
    timeline: [
      {
        label: "Morning",
        icon: "sight",
        title: "Chiang Kai-shek Memorial Hall",
        links: [maps("Open in Maps", "Chiang Kai-shek Memorial Hall")],
      },
      {
        label: "Midday",
        icon: "sight",
        title: "Taipei 101",
        links: [maps("Open in Maps", "Taipei 101")],
      },
      {
        label: "Near Taipei 101",
        icon: "dessert",
        title: "HIPPUN",
        description: "Vegan bakery.",
        callout: "Open Wednesday 11:00 AM–6:00 PM.",
        links: [maps("Open in Maps", "HIPPUN vegan bakery Taipei")],
      },
      {
        label: "Afternoon",
        icon: "shopping",
        title: "Pasalubong shopping",
      },
      {
        label: "Dinner",
        icon: "meal",
        tone: "meal",
        title: "Sìchuān Liáng Miàn 四川凉面",
        links: [maps("Open in Maps", "四川凉面 台北")],
      },
    ],
  },
  {
    id: "day-2026-12-17",
    day: 7,
    dateNumber: 17,
    date: "Thursday, December 17",
    shortDate: "Dec 17",
    city: "Taipei",
    subtitle: "Departure",
    area: "Taipei · Taoyuan",
    lunch: [],
    dinner: [],
    lunchText: "Back in Manila",
    dinnerText: "Back in Manila",
    timeline: [
      {
        label: "Early morning",
        icon: "luggage",
        title: "Check out of N Hotel",
        links: [hotels.taipei],
      },
      {
        label: "Flight",
        icon: "flight",
        title: "Z2 125 · Taoyuan → Manila",
        description: "Depart Taoyuan TPE T1 9:45 AM. Arrive Manila NAIA T1 12:10 PM.",
        badge: "UL5P4R",
        links: [places.tpeT1],
      },
    ],
  },
]

export const marathon = {
  title: "Zengwen Reservoir Marathon",
  date: "Sunday, December 13",
  schedule: [
    { time: "4:30 AM", item: "Shuttle bus from Tainan Railway Station front plaza (confirm on booking)" },
    { time: "5:00 AM", item: "Baggage storage opens" },
    { time: "6:30 AM", item: "Gathering" },
    { time: "7:00 AM", item: "Marathon start" },
    { time: "12:00 PM", item: "Cutoff: third turnaround (31.5 km)" },
    { time: "1:30 PM", item: "Cutoff: finish within 6 hrs 30 mins" },
    { time: "2:00 PM", item: "Collect baggage; last return bus to Tainan Station" },
  ],
  note: "Return buses leave when full from 9:30 AM.",
}

export const bucketList = {
  food: ["Onigiri", "Peanut ice cream roll", "Siopao"],
  experiences: ["Finish the Zengwen Reservoir Marathon"],
}

export const maybeSpots: { place: PlaceLink; note?: string }[] = [
  { place: maps("Yang Shin Vegetarian", "Yang Shin Vegetarian Taipei"), note: "Planned for Dec 14 dinner" },
  { place: maps("F7", "F7 Taipei vegan"), note: "Taipei" },
  { place: maps("Shàng Dǐng HuángJiā 上頂皇家", "上頂皇家 台北車站"), note: "Main Station" },
  { place: maps("Mukuchi", "Mukuchi Taipei"), note: "Planned for Dec 15 lunch" },
  { place: maps("SUNAMI 蔬納", "SUNAMI 蔬納 No. 10, Sec. 4, Civic Blvd Taipei"), note: "Fully vegan · No. 10, Sec. 4, Civic Blvd · book ahead" },
  { place: maps("東引快刀手光復店", "東引快刀手 光復店") },
  { place: maps("Koneko Cafe", "Koneko Cafe Taipei"), note: "Planned for Dec 15" },
  { place: maps("Vegan Amore", "Vegan Amore Taipei") },
  { place: maps("無所洋食", "無所洋食 台北") },
  { place: maps("PlantBall Donuts 植球甜甜圈", "PlantBall Donuts 植球甜甜圈 審計新村 台中"), note: "Taichung, Shenji New Village · 11 AM–5 PM, closed Tue · takeaway only" },
  { place: maps("一之軒幸福烘焙 忠孝敦化店", "一之軒 No. 197, Sec. 1, Dunhua S Rd Taipei"), note: "No. 197, Sec. 1, Dunhua S Rd, Da'an · vegan and egg/dairy items, check labels" },
]

export const tripDetails = [
  { label: "Outbound", value: "Fri Dec 11 · Z2 124 · Manila NAIA T1 6:55 AM → Taoyuan TPE T1 9:05 AM" },
  { label: "Return", value: "Thu Dec 17 · Z2 125 · Taoyuan TPE T1 9:45 AM → Manila NAIA T1 12:10 PM" },
  { label: "Booking", value: "UL5P4R" },
  { label: "Tainan hotel", value: "Hurhouse · Dec 11–14" },
  { label: "Taipei hotel", value: "N Hotel · Dec 14–17" },
]

export const taiwanMap = {
  embed: "https://www.google.com/maps/d/embed?mid=1dbbd5Gx2KWYR2F9hfis6qqnOie2bi9E",
  viewer: "https://www.google.com/maps/d/viewer?mid=1dbbd5Gx2KWYR2F9hfis6qqnOie2bi9E&usp=sharing",
}

export const itineraryDoc = link(
  "Taiwan 2026 itinerary doc",
  "https://docs.google.com/document/d/1wUYf0-D0VgdCAX9ljEEvJVrZMifUvIzegWhOVE5Ox80/edit"
)
