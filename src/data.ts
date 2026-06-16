export interface PillarCard {
  id: string;
  englishTitle: string;
  japaneseTitle: string;
  body: string;
  iconName: "innovation" | "journey" | "hospitality";
}

export interface ClientLogo {
  name: string;
  logoType: string;
}

export interface PublicOfficesLogo {
  nameEn: string;
  nameJa: string;
  flagType: "malaysia" | "china" | "bangladesh" | "nba";
}

export const heroData = {
  label: "OUR STORY",
  titlePart1: "Every Journey.",
  titlePart2: "Rooted in",
  titlePart3: "Japan.",
  subtitle: "Zen Go was born to bring visitors closer to the authentic Japan — deeper connections, richer experiences, and the freedom to explore on your own terms, guided by warmth, precision, and care."
};

export const foundingStoryData = {
  labelJa: "旅の快適さを追求して",
  labelEn: "OUR FOUNDING STORY",
  title: "Comfortable, Affordable, and Flexible Private Travel",
  paragraphs: [
    "Founded in 2019, Zen Go was born to make navigating Japan easy, comfortable, and affordable. We saw that traditional private transport was often rigid or prohibitively expensive for families and young groups, while public transit could be stressful with heavy luggage and kids.",
    "We set out to create a flexible alternative — combining the warmth of Japanese Omotenashi hospitality with the utility of spacious, premium vehicles, all at highly competitive flat rates.",
    "Today, we proudly serve local and international families, young adventurers, and business groups, ensuring highly reliable, presentable chauffeur services with total routing and scheduling freedom."
  ],
  callout: {
    label: "EST. 2019 IN KYOTO",
    text: "Offering presentable private drivers, generous luggage options, scheduling flexibility, and highly competitive flat rates."
  }
};

export const pillarsData: PillarCard[] = [
  {
    id: "01",
    englishTitle: "Evolving with the Times",
    japaneseTitle: "時代と進化し続ける",
    iconName: "innovation",
    body: "At Zen Go, we embrace the latest technologies and evolving customer needs, offering EV vehicles, multilingual support, and seamless booking for convenient, sustainable, and innovative travel."
  },
  {
    id: "02",
    englishTitle: "Beyond Delivery",
    japaneseTitle: "旅を超える体験",
    iconName: "journey",
    body: "We go beyond transportation to deliver memorable journeys, combining sightseeing with comfort, professional chauffeurs, flexible waiting, and customizable plans for a one-of-a-kind experience."
  },
  {
    id: "03",
    englishTitle: "A Customer-First Philosophy",
    japaneseTitle: "お客様第一の心",
    iconName: "hospitality",
    body: "Your safety, comfort, and satisfaction are always our top priority. With transparent all-inclusive pricing, no hidden fees, and attentive hospitality, we ensure you can enjoy your journey with complete peace of mind."
  }
];

export const clientCompanies: ClientLogo[] = [
  { name: "Alibaba.com", logoType: "alibaba" },
  { name: "McLaren", logoType: "mclaren" },
  { name: "Majorel", logoType: "majorel" },
  { name: "Lenovo", logoType: "lenovo" },
  { name: "Porsche", logoType: "porsche" },
  { name: "Emirates", logoType: "emirates" }
];

export const publicOrganizations: PublicOfficesLogo[] = [
  {
    nameEn: "Embassy of Malaysia",
    nameJa: "マレーシア大使館",
    flagType: "malaysia"
  },
  {
    nameEn: "Embassy of China",
    nameJa: "中国大使館",
    flagType: "china"
  },
  {
    nameEn: "NBA",
    nameJa: "NBA",
    flagType: "nba"
  },
  {
    nameEn: "Embassy of Bangladesh",
    nameJa: "バングラデシュ大使館",
    flagType: "bangladesh"
  }
];

export const teamData = {
  label: "OUR TEAM",
  titlePart1: "The People Behind",
  titlePart2: "Every Journey",
  body: "Our drivers are certified, English-speaking professionals with deep local knowledge. Each undergoes rigorous training in customer service, safety protocols, and cultural sensitivity — because the person behind the wheel shapes the entire experience.",
  standardsTitle: "Driver Standards",
  standards: [
    "Fluent English communication",
    "Certified professional drivers",
    "Deep cultural & local knowledge",
    "Rigorous safety training",
    "Customer service excellence",
    "Discretion & privacy protocols"
  ]
};
