function getNameByCategoryTypeLowerCase({ regionType, categoryType }) {
  const polskaCategories = RegionCategories[regionType];
  for (const category of polskaCategories) {
    if (category.categoryType === categoryType) {
      return category.name.toLowerCase(); // Zwróć name małymi literami
    }
  }
  return null; // Zwróć null, jeśli nie znaleziono pasującej kategorii
}

const getEndCategory = (topicID) => {
  const charCode = topicID.charCodeAt(3);
  if (charCode >= 97 && charCode <= 122) {
    return topicID.slice(2, 4);
  }
  return topicID[2];
};

export const getDataURL = ({ regionLevel, regionType, topicId }) => {
  const categoryType = getEndCategory(topicId);
  return `${
    import.meta.env.VITE_API_URL
  }/${regionLevel}${regionType}/data/${regionLevel}${categoryType}${getNameByCategoryTypeLowerCase(
    {
      regionType: regionType,
      categoryType: categoryType,
    }
  )}/${regionLevel}${categoryType}${topicId.slice(
    2 + categoryType.length,
    2 + categoryType.length + 4
  )}/${topicId}.json.gz`;
};

export const getCategoriesURL = ({
  regionLevel,
  regionType,
  categoryType,
  topicId,
}) => {
  return `${
    import.meta.env.VITE_API_URL
  }/${regionLevel}${regionType}/categories/${regionLevel}${categoryType}${topicId}.json.gz`;
};

export const RegionCategories = {
  polska: [
    { name: "Ceny", subcategories: [], categoryType: "a" },
    { name: "Finanse publiczne", subcategories: [], categoryType: "b" },
    {
      name: "Gospodarka mieszkaniowa i komunalna",
      subcategories: [],
      categoryType: "c",
    },
    { name: "Gospodarka społeczna", subcategories: [], categoryType: "d" },
    { name: "Handel i gastronomia", subcategories: [], categoryType: "e" },
    {
      name: "Inwestycje i środki trwałe",
      subcategories: [],
      categoryType: "f",
    },
    { name: "Kultura", subcategories: [], categoryType: "g" },
    {
      name: "Kultura fizyczna, sport i rekreacja",
      subcategories: [],
      categoryType: "h",
    },
    { name: "Leśnictwo i łowiectwo", subcategories: [], categoryType: "i" },
    { name: "Ludność", subcategories: [], categoryType: "j" },
    { name: "Narodowe spisy powszechne", subcategories: [], categoryType: "k" },
    {
      name: "Nauka i technika. Społeczeństwo informacyjne",
      subcategories: [],
      categoryType: "l",
    },
    {
      name: "Ochrona zdrowia, opieka społeczna i świadczenia na rzecz rodziny",
      subcategories: [],
      categoryType: "m",
    },
    {
      name: "Organizacja państwa i wymiar sprawiedliwości",
      subcategories: [],
      categoryType: "n",
    },
    {
      name: "Podmioty gospodarki narodowej, przekształcenia własnościowe i strukturalne",
      subcategories: [],
      categoryType: "o",
    },
    { name: "Podział terytorialny", subcategories: [], categoryType: "p" },
    { name: "Powszechne spisy rolne", subcategories: [], categoryType: "q" },
    { name: "Przemysł i budownictwo", subcategories: [], categoryType: "r" },
    { name: "Rachunki regionalne", subcategories: [], categoryType: "s" },
    { name: "Rolnictwo", subcategories: [], categoryType: "t" },
    {
      name: "Rynek materiałowy i paliwowo-energetyczny",
      subcategories: [],
      categoryType: "u",
    },
    { name: "Rynek nieruchomości", subcategories: [], categoryType: "v" },
    { name: "Rynek pracy", subcategories: [], categoryType: "w" },
    { name: "Samorząd terytorialny", subcategories: [], categoryType: "x" },
    { name: "Stan i ochrona środowiska", subcategories: [], categoryType: "y" },
    { name: "Szkolnictwo", subcategories: [], categoryType: "z" },
    { name: "Szkolnictwo wyższe", subcategories: [], categoryType: "aa" },
    { name: "Transport i łączność", subcategories: [], categoryType: "ab" },
    { name: "Turystyka", subcategories: [], categoryType: "ac" },
    { name: "Wychowanie przedszkolne", subcategories: [], categoryType: "ad" },
    {
      name: "Wynagrodzenia i świadczenia społeczne",
      subcategories: [],
      categoryType: "ae",
    },
  ],
  wojewodztwa: [
    { name: "Ceny", subcategories: [], categoryType: "a" },
    { name: "Finanse publiczne", subcategories: [], categoryType: "b" },
    {
      name: "Gospodarka mieszkaniowa i komunalna",
      subcategories: [],
      categoryType: "c",
    },
    { name: "Gospodarka społeczna", subcategories: [], categoryType: "d" },
    { name: "Handel i gastronomia", subcategories: [], categoryType: "e" },
    {
      name: "Inwestycje i środki trwałe",
      subcategories: [],
      categoryType: "f",
    },
    { name: "Kultura", subcategories: [], categoryType: "g" },
    {
      name: "Kultura fizyczna, sport i rekreacja",
      subcategories: [],
      categoryType: "h",
    },
    { name: "Leśnictwo i łowiectwo", subcategories: [], categoryType: "i" },
    { name: "Ludność", subcategories: [], categoryType: "j" },
    { name: "Narodowe spisy powszechne", subcategories: [], categoryType: "k" },
    {
      name: "Nauka i technika. Społeczeństwo informacyjne",
      subcategories: [],
      categoryType: "l",
    },
    {
      name: "Ochrona zdrowia, opieka społeczna i świadczenia na rzecz rodziny",
      subcategories: [],
      categoryType: "m",
    },
    {
      name: "Organizacja państwa i wymiar sprawiedliwości",
      subcategories: [],
      categoryType: "n",
    },
    {
      name: "Podmioty gospodarki narodowej, przekształcenia własnościowe i strukturalne",
      subcategories: [],
      categoryType: "o",
    },
    { name: "Podział terytorialny", subcategories: [], categoryType: "p" },
    { name: "Powszechne spisy rolne", subcategories: [], categoryType: "q" },
    { name: "Przemysł i budownictwo", subcategories: [], categoryType: "r" },
    { name: "Rachunki regionalne", subcategories: [], categoryType: "s" },
    { name: "Rolnictwo", subcategories: [], categoryType: "t" },
    {
      name: "Rynek materiałowy i paliwowo-energetyczny",
      subcategories: [],
      categoryType: "u",
    },
    { name: "Rynek nieruchomości", subcategories: [], categoryType: "v" },
    { name: "Rynek pracy", subcategories: [], categoryType: "w" },
    { name: "Samorząd terytorialny", subcategories: [], categoryType: "x" },
    { name: "Stan i ochrona środowiska", subcategories: [], categoryType: "y" },
    { name: "Szkolnictwo", subcategories: [], categoryType: "z" },
    { name: "Szkolnictwo wyższe", subcategories: [], categoryType: "aa" },
    { name: "Transport i łączność", subcategories: [], categoryType: "ab" },
    { name: "Turystyka", subcategories: [], categoryType: "ac" },
    { name: "Wychowanie przedszkolne", subcategories: [], categoryType: "ad" },
    {
      name: "Wynagrodzenia i świadczenia społeczne",
      subcategories: [],
      categoryType: "ae",
    },
  ],
  powiaty: [
    { name: "Finanse publiczne", subcategories: [], categoryType: "a" },
    {
      name: "Gospodarka mieszkaniowa i komunalna",
      subcategories: [],
      categoryType: "b",
    },
    { name: "Gospodarka społeczna", subcategories: [], categoryType: "c" },
    { name: "Handel i gastronomia", subcategories: [], categoryType: "d" },
    {
      name: "Inwestycje i środki trwałe",
      subcategories: [],
      categoryType: "e",
    },
    { name: "Kultura", subcategories: [], categoryType: "f" },
    {
      name: "Kultura fizyczna, sport i rekreacja",
      subcategories: [],
      categoryType: "g",
    },
    { name: "Leśnictwo i łowiectwo", subcategories: [], categoryType: "h" },
    { name: "Ludność", subcategories: [], categoryType: "i" },
    { name: "Narodowe spisy powszechne", subcategories: [], categoryType: "j" },
    {
      name: "Nauka i technika. Społeczeństwo informacyjne",
      subcategories: [],
      categoryType: "k",
    },
    {
      name: "Ochrona zdrowia, opieka społeczna i świadczenia na rzecz rodziny",
      subcategories: [],
      categoryType: "l",
    },
    {
      name: "Organizacja państwa i wymiar sprawiedliwości",
      subcategories: [],
      categoryType: "m",
    },
    {
      name: "Podmioty gospodarki narodowej, przekształcenia własnościowe i strukturalne",
      subcategories: [],
      categoryType: "n",
    },
    { name: "Podział terytorialny", subcategories: [], categoryType: "o" },
    { name: "Powszechne spisy rolne", subcategories: [], categoryType: "p" },
    { name: "Przemysł i budownictwo", subcategories: [], categoryType: "q" },
    { name: "Rolnictwo", subcategories: [], categoryType: "s" },
    { name: "Rynek nieruchomości", subcategories: [], categoryType: "t" },
    { name: "Rynek pracy", subcategories: [], categoryType: "u" },
    { name: "Samorząd terytorialny", subcategories: [], categoryType: "v" },
    { name: "Stan i ochrona środowiska", subcategories: [], categoryType: "w" },
    { name: "Szkolnictwo", subcategories: [], categoryType: "x" },
    { name: "Szkolnictwo wyższe", subcategories: [], categoryType: "y" },
    { name: "Transport i łaczność", subcategories: [], categoryType: "z" },
    { name: "Turystyka", subcategories: [], categoryType: "aa" },
    { name: "Wychowanie przedszkolne", subcategories: [], categoryType: "ab" },
    {
      name: "Wynagrodzenia i świadczenia społeczne",
      subcategories: [],
      categoryType: "ac",
    },
  ],
};

export const RegionSet = new Set([
  "Ceny",
  "Finanse publiczne",
  "Gospodarka mieszkaniowa i komunalna",
  "Gospodarka społeczna",
  "Handel i gastronomia",
  "Inwestycje i środki trwałe",
  "Kultura",
  "Kultura fizyczna, sport i rekreacja",
  "Leśnictwo i łowiectwo",
  "Ludność",
  "Narodowe spisy powszechne",
  "Nauka i technika. Społeczeństwo informacyjne",
  "Ochrona zdrowia, opieka społeczna i świadczenia na rzecz rodziny",
  "Organizacja państwa i wymiar sprawiedliwości",
  "Podmioty gospodarki narodowej, przekształcenia własnościowe i strukturalne",
  "Podział terytorialny",
  "Powszechne spisy rolne",
  "Przemysł i budownictwo",
  "Rachunki regionalne",
  "Rolnictwo",
  "Rynek materiałowy i paliwowo-energetyczny",
  "Rynek nieruchomości",
  "Rynek pracy",
  "Samorząd terytorialny",
  "Stan i ochrona środowiska",
  "Szkolnictwo",
  "Szkolnictwo wyższe",
  "Transport i łączność",
  "Turystyka",
  "Wychowanie przedszkolne",
  "Wynagrodzenia i świadczenia społeczne",
]);

export const partiesLegend = [
  {
    years: [1989, 1991],
    color: "#FF6F61",
    description:
      "1989–1991 – Solidarność (rząd Tadeusza Mazowieckiego, później Jana Krzysztofa Bieleckiego)",
  },
  {
    years: [1991, 1993],
    color: "#3366CC",
    description:
      "1991–1993 – Koalicja centroprawicowa (m.in. Unia Demokratyczna, Kongres Liberalno-Demokratyczny, ZChN, PSL – rządy Jana Olszewskiego, Waldemara Pawlaka i Hanny Suchockiej)",
  },
  {
    years: [1993, 1997],
    color: "#CC0000",
    description:
      "1993–1997 – Sojusz Lewicy Demokratycznej (SLD) i Polskie Stronnictwo Ludowe (PSL) (rząd Waldemara Pawlaka i Józefa Oleksego, później Włodzimierza Cimoszewicza)",
  },
  {
    years: [1997, 2001],
    color: "#003366",
    description:
      "1997–2001 – Akcja Wyborcza Solidarność (AWS) i Unia Wolności (UW) (rząd Jerzego Buzka)",
  },
  {
    years: [2001, 2005],
    color: "#CC0000",
    description:
      "2001–2005 – Sojusz Lewicy Demokratycznej (SLD), Unia Pracy (UP) i Polskie Stronnictwo Ludowe (PSL) (rządy Leszka Millera i Marka Belki)",
  },
  {
    years: [2005, 2007],
    color: "#0A174E",
    description:
      "2005–2007 – Prawo i Sprawiedliwość (PiS) (rząd Kazimierza Marcinkiewicza, później Jarosława Kaczyńskiego)",
  },
  {
    years: [2007, 2015],
    color: "#FF6600",
    description:
      "2007–2015 – Platforma Obywatelska (PO) i Polskie Stronnictwo Ludowe (PSL) (rządy Donalda Tuska i Ewy Kopacz)",
  },
  {
    years: [2015, 2023],
    color: "#0A174E",
    description:
      "2015–2023 – Prawo i Sprawiedliwość (PiS) (rządy Beaty Szydło, Mateusza Morawieckiego)",
  },
  {
    years: [2023, undefined],
    color: "#8A2BE2",
    description:
      "2023–obecnie – Koalicja Obywatelska (KO), Trzecia Droga (PSL + Polska 2050), Lewica (rząd Donalda Tuska)",
  },
];

export const defaultRegionChart = {
  "00": { id: "000000000000", name: "Polska" },
  "02": { id: "011200000000", name: "MAŁOPOLSKIE" },
  "05": { id: "030210107000", name: "Powiat kamiennogórski" },
};

export const homeStats = [
  { label: "Liczba ludności 2024", value: "37,5 mln" },
  { label: "PKB na mieszkańca 2023", value: "90 396 PLN" },
  { label: "Stopa bezrobocia 2024", value: "5,1%" },
];

export const rangesColors = [
  "#fca5a5",
  "#f87171",
  "#ef4444",
  "#dc2626",
  "#b91c1c",
];

export const chartColors = [
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6",
  "#9333ea",
  "#fb7185",
  "#6ee7b7",
  "#f472b6",
  "#6366f1",
];

// Definiowanie przedziałów lat do podświetlenia
export const partiesRanges = [
  { start: "1989", end: "1991", color: "#FF6F61" }, // Różowy
  { start: "1991", end: "1993", color: "#3366CC" }, // Niebieski
  { start: "1993", end: "1997", color: "#CC0000" }, // Czerwony
  { start: "1997", end: "2001", color: "#003366" }, // Granatowy
  { start: "2001", end: "2005", color: "#CC0000" }, // Czerwony
  { start: "2005", end: "2007", color: "#0A174E" }, // Granatowy
  { start: "2007", end: "2015", color: "#FF6600" }, // Pomaranczowy
  { start: "2015", end: "2023", color: "#0A174E" }, // Czerwony
  { start: "2023", end: undefined, color: "#8A2BE2" }, // Granatowy
];

export const unitData = {
  "-": "brak",
  "tys. l": "tysiąc litrów",
  "tys. szt.": "tysiąc sztuk",
  zł: "złoty",
  "tys. zł": "tysiąc złotych",
  "mln zł": "milion złotych",
  kg: "kilogram",
  "szt.": "sztuka",
  dt: "decytona",
  t: "tona",
  m: "metr",
  km: "kilometr",
  m2: "metr kwadratowy",
  ha: "hektar",
  m3: "metr sześcienny",
  dam3: "dekametr sześcienny",
  GWh: "gigawatogodzina",
  MWh: "megawatogodzina",
  MW: "megawat",
  "tys. osób": "tysiąc osób",
  etat: "etat",
  osoba: "osoba",
  "dam3/rok": "dekametr sześcienny na rok",
  "tys. m3": "tysiąc metrów sześciennych",
  "msc.":
    "miejsce (noclegowe) /miejsce np. w przedszkolu /miejsce do siedzenia",
  "ob.": "obiekt (zakład)",
  "gosp.": "gospodarstwo rolne/domowe",
  "osoba/dz.": "osobodzień",
  "wol.": "wolumin",
  "m3/dobę": "metr sześcienny na dobę",
  "%": "procent",
  "t/r": "tona na rok",
  "tys. t": "tysiąc ton",
  km2: "kilometr kwadratowy",
  hm3: "hektometr sześcienny",
  "os.zagroż.": "osobozagrożenie",
  "tys. m2": "tysiąc metrów kwadratowych",
  GJ: "gigadżul",
  ar: "ar",
  km3: "kilometr sześcienny",
  cm3: "centymetr sześcienny",
  Gg: "gigagram",
  l: "litr",
  kWh: "kilowatogodzina",
  EPC: "ekwiwalent pełnego czasu pracy",
  "tys. EUR": "tysiąc euro",
  AWU: "roczna jednostka pracy",
  lata: "liczba lat",
  "kg/rok": "kilogram na rok",
  "tys. ha": "tysiąc hektarów",
  promil: "promil",
  mc: "miesiąc",
  pp: "punkt procentowy",
  "tys. msc.": "tysiąc miejsc",
  MJ: "megadżul",
  "GJ/dam3": "gigadżul na dekametr sześcienny",
  "zł/t": "złoty na tonę",
  "dam3/h": "dekametr sześcienny na godzinę",
  "zł/m2": "złoty na metr kwadratowy",
  "mld zł": "miliard złotych",
  "tys. gosp.": "tysiąc gospodarstw domowych",
  "tys. AWU": "tysiąc rocznych jednostek pracy",
  rok: "rok",
  stanowisko: "stanowisko",
  tysiąc: "tysiąc",
  "1000 zł/tonę": "tysiąc złoty na tonę",
  godzina: "godzina",
};
