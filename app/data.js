// Japan in Numbers — the data layer.
// Every figure below is an official statistic as published, with its source
// and year recorded next to it. Figures are shown on the site with the same
// source and year. Estimates are labelled as estimates; census figures as
// census figures. Nothing here is invented: where a series is rounded, the
// rounding is stated on the page that shows it.

const DATA = {
  meta: {
    country: "Japan",
    japanese: "日本国",
    updated: "26 November 2026",
    areaKm2: 377975,
    areaSource: "Geospatial Information Authority of Japan, 1 Oct 2024",
    prefectures: 47,
  },

  // Headline indicators for the overview page.
  kpis: [
    { label: "Total population", value: "123.80m", detail: "1 Oct 2024, down 550,000 on the year", source: "Statistics Bureau, Population Estimates" },
    { label: "Nominal GDP", value: "$4.21tn", detail: "¥609.3 trillion, 2024", source: "IMF WEO, Oct 2026; Cabinet Office" },
    { label: "GDP per capita", value: "$33,963", detail: "2024, current US dollars", source: "IMF WEO, Oct 2026" },
    { label: "Life expectancy", value: "84.0 yrs", detail: "at birth, 2024", source: "World Bank WDI; MHLW" },
    { label: "Unemployment", value: "2.5%", detail: "of the labour force, 2025", source: "ILO modelled estimate" },
    { label: "Fertility rate", value: "1.15", detail: "births per woman, 2024 — record low", source: "MHLW, Vital Statistics" },
    { label: "Share aged 65+", value: "29.3%", detail: "36.25 million people, 2024", source: "Statistics Bureau, Population Estimates" },
    { label: "Human Development Index", value: "0.925", detail: "2023, rank 24th of 193", source: "UNDP Human Development Report" },
  ],

  // Population, millions, 1 October each year. Census years (1995-2020)
  // are census counts; 2021-2024 are Statistics Bureau estimates.
  populationSeries: [
    { year: 1995, total: 125.57, note: "census" },
    { year: 2000, total: 126.93, note: "census" },
    { year: 2005, total: 127.77, note: "census" },
    { year: 2010, total: 128.06, note: "census" },
    { year: 2015, total: 127.09, note: "census" },
    { year: 2020, total: 126.15, note: "census" },
    { year: 2021, total: 125.50, note: "estimate" },
    { year: 2022, total: 124.95, note: "estimate" },
    { year: 2023, total: 124.35, note: "estimate" },
    { year: 2024, total: 123.80, note: "estimate" },
  ],
  populationSource: "Statistics Bureau of Japan, Population Census and Population Estimates (1 Oct each year)",

  // Age structure, 1 Oct 2024 (thousands).
  ageStructure: [
    { group: "0–14 years", value: 13825, share: 11.2 },
    { group: "15–64 years", value: 73728, share: 59.6 },
    { group: "65+ years", value: 36249, share: 29.3 },
  ],
  ageSource: "Statistics Bureau, Population Estimates, 1 Oct 2024",

  // Vital statistics, 2024 (MHLW, preliminary).
  vitals2024: {
    births: 720988,
    deaths: 1618684,
    naturalChange: -897696,
    foreignResidents: 3506000,
    foreignChange: "+342,000 on the year (+9.8%)",
    japaneseNationals: 120296000,
    japaneseChange: "−898,000 on the year",
  },
  vitalsSource: "Ministry of Health, Labour and Welfare, Vital Statistics 2024 (preliminary); Statistics Bureau, Population Estimates",

  // Total fertility rate, births per woman (MHLW).
  fertilitySeries: [
    { year: 2015, value: 1.45 }, { year: 2016, value: 1.44 },
    { year: 2017, value: 1.43 }, { year: 2018, value: 1.42 },
    { year: 2019, value: 1.36 }, { year: 2020, value: 1.33 },
    { year: 2021, value: 1.30 }, { year: 2022, value: 1.26 },
    { year: 2023, value: 1.20 }, { year: 2024, value: 1.15 },
  ],
  fertilitySource: "Ministry of Health, Labour and Welfare, Vital Statistics",

  // Nominal GDP, ¥ trillion, calendar year (Cabinet Office, National Accounts).
  gdpYenSeries: [
    { year: 2015, value: 538.1 }, { year: 2016, value: 544.0 },
    { year: 2017, value: 553.1 }, { year: 2018, value: 556.6 },
    { year: 2019, value: 559.7 }, { year: 2020, value: 539.1 },
    { year: 2021, value: 553.0 }, { year: 2022, value: 560.7 },
    { year: 2023, value: 591.9 }, { year: 2024, value: 609.3 },
  ],
  gdpSource: "Cabinet Office, National Accounts (nominal GDP); IMF World Economic Outlook, Oct 2026 for US-dollar figures",
  gdpFacts: [
    { label: "Nominal GDP (US$)", value: "$4.21 trillion", year: "2024", source: "IMF WEO, Oct 2026" },
    { label: "GDP per capita (US$)", value: "$33,963", year: "2024", source: "IMF WEO, Oct 2026" },
    { label: "GDP, PPP (US$)", value: "$6.77 trillion", year: "2024", source: "IMF WEO, Oct 2026" },
    { label: "GDP per capita, PPP", value: "$54,677", year: "2024", source: "IMF WEO, Oct 2026" },
    { label: "Real GDP growth", value: "+0.1%", year: "2024", source: "Cabinet Office" },
    { label: "Consumer prices", value: "+2.7%", year: "2024", source: "Statistics Bureau, CPI" },
    { label: "General government debt", value: "over 250% of GDP", year: "2024", source: "IMF WEO — highest among advanced economies" },
    { label: "Visitors from abroad", value: "36.87 million", year: "2024 — record high", source: "Japan National Tourism Organization" },
  ],

  // Unemployment rate, % of labour force (ILO modelled estimate).
  unemploymentSeries: [
    { year: 2020, value: 2.8 }, { year: 2021, value: 2.8 },
    { year: 2022, value: 2.6 }, { year: 2023, value: 2.6 },
    { year: 2024, value: 2.5 }, { year: 2025, value: 2.5 },
  ],
  labourFacts: [
    { label: "Labour force", value: "69.33 million", year: "2025", source: "ILOSTAT" },
    { label: "Labour-force participation", value: "63.4%", year: "2025, ages 15+", source: "ILOSTAT" },
    { label: "Employment rate", value: "61.9%", year: "2025, ages 15+", source: "ILOSTAT" },
    { label: "Youth unemployment", value: "3.9%", year: "2025, ages 15–24", source: "ILOSTAT" },
    { label: "Long-term unemployment", value: "30.5% of the unemployed", year: "2024", source: "ILOSTAT" },
    { label: "Self-employed", value: "9.1% of workers", year: "2025", source: "ILOSTAT" },
  ],
  employmentBySector: [
    { sector: "Agriculture, forestry & fisheries", share: 2.9 },
    { sector: "Industry (incl. manufacturing)", share: 23.3 },
    { sector: "Services", share: 73.8 },
  ],
  gvaBySector: [
    { sector: "Agriculture, forestry & fisheries", share: 1.0 },
    { sector: "Industry", share: 28.7 },
    { sector: "Services", share: 70.3 },
  ],
  sectorSource: "ILOSTAT (employment, 2024); UN Statistics Division (gross value added, 2024)",

  healthFacts: [
    { label: "Life expectancy, women", value: "87.1 years", year: "2024", source: "World Bank WDI" },
    { label: "Life expectancy, men", value: "81.1 years", year: "2024", source: "World Bank WDI" },
    { label: "Infant mortality", value: "1.8 per 1,000 live births", year: "2024", source: "World Bank WDI" },
    { label: "Under-5 mortality", value: "2.4 per 1,000", year: "2024", source: "World Bank WDI" },
    { label: "Birth rate", value: "5.7 per 1,000 people", year: "2024", source: "World Bank WDI" },
    { label: "Death rate", value: "13.3 per 1,000 people", year: "2024", source: "World Bank WDI" },
    { label: "Physicians", value: "2.6 per 1,000 people", year: "2022", source: "OECD Health Statistics" },
    { label: "Hospital beds", value: "12.6 per 1,000 people", year: "2022", source: "OECD Health Statistics" },
  ],

  educationFacts: [
    { label: "Mean years of schooling", value: "12.6 years", year: "2023", source: "UNDP Human Development Report" },
    { label: "Expected years of schooling", value: "15.2 years", year: "2023", source: "UNDP Human Development Report" },
    { label: "Tertiary attainment, ages 25–34", value: "about 55%", year: "2023", source: "OECD, Education at a Glance 2024" },
    { label: "R&D spending", value: "3.4% of GDP", year: "2022", source: "OECD Main Science and Technology Indicators" },
    { label: "Urban population", value: "92.2% of total", year: "2024", source: "World Bank WDI" },
  ],

  // Greenhouse-gas emissions, million tonnes CO2 equivalent, fiscal year
  // (Ministry of the Environment). FY2013 is the official baseline year.
  ghgSeries: [
    { year: "FY2013", value: 1408 }, { year: "FY2018", value: 1253 },
    { year: "FY2020", value: 1150 }, { year: "FY2022", value: 1135 },
    { year: "FY2023", value: 1085 },
  ],
  environmentFacts: [
    { label: "Greenhouse-gas emissions", value: "1,085 Mt CO₂e", year: "FY2023, −23.0% vs FY2013", source: "Ministry of the Environment" },
    { label: "Renewables in electricity", value: "25.7%", year: "FY2023", source: "METI, Energy White Paper" },
    { label: "Forest cover", value: "68.5% of land area", year: "2024", source: "Forestry Agency" },
    { label: "Population density", value: "328 people per km²", year: "2024", source: "Statistics Bureau; GSI" },
  ],

  // All 47 prefectures, 1 Oct 2024, Statistics Bureau Population Estimates.
  // Populations in persons; change is year-on-year.
  prefectures: [
    { name: "Tokyo", jp: "東京都", pop: 14178000, change: 0.65 },
    { name: "Kanagawa", jp: "神奈川県", pop: 9225000, change: -0.04 },
    { name: "Osaka", jp: "大阪府", pop: 8757000, change: -0.07 },
    { name: "Aichi", jp: "愛知県", pop: 7460000, change: -0.23 },
    { name: "Saitama", jp: "埼玉県", pop: 7332000, change: 0.01 },
    { name: "Chiba", jp: "千葉県", pop: 6251000, change: -0.10 },
    { name: "Hyogo", jp: "兵庫県", pop: 5337000, change: -0.61 },
    { name: "Fukuoka", jp: "福岡県", pop: 5092000, change: -0.22 },
    { name: "Hokkaido", jp: "北海道", pop: 5043000, change: -0.96 },
    { name: "Shizuoka", jp: "静岡県", pop: 3527000, change: -0.79 },
    { name: "Ibaraki", jp: "茨城県", pop: 2806000, change: -0.67 },
    { name: "Hiroshima", jp: "広島県", pop: 2714000, change: -0.88 },
    { name: "Kyoto", jp: "京都府", pop: 2520000, change: -0.59 },
    { name: "Miyagi", jp: "宮城県", pop: 2248000, change: -0.71 },
    { name: "Niigata", jp: "新潟県", pop: 2099000, change: -1.27 },
    { name: "Nagano", jp: "長野県", pop: 1987000, change: -0.85 },
    { name: "Gifu", jp: "岐阜県", pop: 1916000, change: -0.78 },
    { name: "Gunma", jp: "群馬県", pop: 1890000, change: -0.63 },
    { name: "Tochigi", jp: "栃木県", pop: 1885000, change: -0.63 },
    { name: "Okayama", jp: "岡山県", pop: 1831000, change: -0.87 },
    { name: "Fukushima", jp: "福島県", pop: 1743000, change: -1.36 },
    { name: "Mie", jp: "三重県", pop: 1711000, change: -0.93 },
    { name: "Kumamoto", jp: "熊本県", pop: 1697000, change: -0.70 },
    { name: "Kagoshima", jp: "鹿児島県", pop: 1532000, change: -1.10 },
    { name: "Okinawa", jp: "沖縄県", pop: 1466000, change: -0.14 },
    { name: "Shiga", jp: "滋賀県", pop: 1402000, change: -0.35 },
    { name: "Nara", jp: "奈良県", pop: 1285000, change: -0.85 },
    { name: "Yamaguchi", jp: "山口県", pop: 1281000, change: -1.31 },
    { name: "Ehime", jp: "愛媛県", pop: 1276000, change: -1.16 },
    { name: "Nagasaki", jp: "長崎県", pop: 1252000, change: -1.18 },
    { name: "Aomori", jp: "青森県", pop: 1165000, change: -1.60 },
    { name: "Iwate", jp: "岩手県", pop: 1145000, change: -1.55 },
    { name: "Ishikawa", jp: "石川県", pop: 1098000, change: -0.99 },
    { name: "Oita", jp: "大分県", pop: 1085000, change: -1.00 },
    { name: "Miyazaki", jp: "宮崎県", pop: 1033000, change: -0.86 },
    { name: "Yamagata", jp: "山形県", pop: 1011000, change: -1.46 },
    { name: "Toyama", jp: "富山県", pop: 997000, change: -0.99 },
    { name: "Kagawa", jp: "香川県", pop: 917000, change: -0.97 },
    { name: "Akita", jp: "秋田県", pop: 897000, change: -1.86 },
    { name: "Wakayama", jp: "和歌山県", pop: 880000, change: -1.34 },
    { name: "Yamanashi", jp: "山梨県", pop: 791000, change: -0.63 },
    { name: "Saga", jp: "佐賀県", pop: 788000, change: -0.88 },
    { name: "Fukui", jp: "福井県", pop: 739000, change: -0.67 },
    { name: "Tokushima", jp: "徳島県", pop: 685000, change: -1.44 },
    { name: "Kochi", jp: "高知県", pop: 656000, change: -1.50 },
    { name: "Shimane", jp: "島根県", pop: 642000, change: -1.23 },
    { name: "Tottori", jp: "鳥取県", pop: 531000, change: -1.12 },
  ],
  prefectureSource: "Statistics Bureau of Japan, Population Estimates, 1 Oct 2024",
};
