import type { Airport } from "./types/Airport";

let airportData: Airport[] = [
  {
    code: "IBAR",
    name: "Barra",
    iata: "BRR",
    runways: ["06", "24"],
    stations: {
      TWR: "118.750",
    },
    topDowns: [],
  },
  {
    code: "IBRD",
    name: "Bird Island",
    iata: "BRD",
    runways: ["26", "08"],
    stations: {
      TWR: "118.350",
    },
    topDowns: [],
  },
  {
    code: "IHEN",
    name: "Henstridge",
    iata: "HEN",
    runways: ["17", "35"],
    stations: {
      TWR: "130.250",
    },
    topDowns: [],
  },
  {
    code: "ILAR",
    name: "Larnaca",
    iata: "LCA",
    runways: ["06", "24"],
    stations: {
      TWR: "121.200",
      GND: "119.400",
      CTR: "126.300",
    },
    topDowns: ["IPAP", "IIAB", "IHEN", "IBAR"],
  },
  {
    code: "IIAB",
    name: "McConnell AFB",
    iata: "MCC",
    runways: ["09L", "27R", "09R", "27L"],
    stations: {
      TWR: "127.250",
    },
    topDowns: [],
  },
  {
    code: "IPAP",
    name: "Paphos",
    iata: "PFO",
    runways: ["17", "35"],
    stations: {
      TWR: "119.900",
    },
    topDowns: [],
  },
  {
    code: "IJAF",
    name: "Al Najaf",
    iata: "NJF",
    runways: ["07", "25"],
    stations: {
      TWR: "119.100",
    },
    topDowns: [],
  },
  {
    code: "IZOL",
    name: "Izolirani",
    iata: "IZO",
    runways: ["10", "28"],
    stations: {
      TWR: "118.700",
      GND: "121.900",
      CTR: "125.650",
    },
    topDowns: ["IJAF", "ISCM"],
  },
  {
    code: "ISCM",
    name: "Scampton",
    iata: "SCT",
    runways: ["13", "31"],
    stations: {
      TWR: "121.300",
    },
    topDowns: [],
  },
  {
    code: "IDCS",
    name: "Saba",
    iata: "SAB",
    runways: ["07", "25"],
    stations: {
      TWR: "118.250",
    },
    topDowns: [],
  },
  {
    code: "ITKO",
    name: "Tokyo",
    iata: "HND",
    runways: ["13", "31", "02", "20"],
    stations: {
      TWR: "118.800",
      GND: "118.225",
      CTR: "132.300",
    },
    topDowns: ["IDCS", "IBRD"],
  },
  {
    code: "ILKL",
    name: "Lukla",
    iata: "LUA",
    runways: ["09", "27"],
    stations: {
      TWR: "120.150",
    },
    topDowns: [],
  },
  {
    code: "IPPH",
    name: "Perth",
    iata: "PER",
    runways: ["11", "29", "15", "33"],
    stations: {
      TWR: "127.400",
      GND: "121.700",
      CTR: "135.250",
    },
    topDowns: ["ILKL"],
  },
  {
    code: "IGAR",
    name: "Garry",
    iata: "ABG",
    runways: ["04", "22"],
    stations: {
      TWR: "125.600",
    },
    topDowns: [],
  },
  {
    code: "IBLT",
    name: "Boltic",
    iata: "BOL",
    runways: ["01", "19"],
    stations: {
      TWR: "120.250",
    },
    topDowns: [],
  },
  {
    code: "IRFD",
    name: "Rockford",
    iata: "RFD",
    runways: ["07L", "25R", "07C", "25C", "07R", "25L"],
    stations: {
      TWR: "118.100",
      GND: "120.400",
      CTR: "124.850",
    },
    topDowns: ["IMLR", "IGAR", "IBLT", "ITRC"],
  },
  {
    code: "IMLR",
    name: "Mellor",
    iata: "MEL",
    runways: ["07", "25"],
    stations: {
      TWR: "133.850",
    },
    topDowns: [],
  },
  {
    code: "ITRC",
    name: "Training Centre",
    iata: "TRN",
    runways: ["18", "36"],
    stations: {
      TWR: "119.150",
    },
    topDowns: [],
  },
  {
    code: "IBTH",
    name: "Saint Barthélemy",
    iata: "SBH",
    runways: ["09", "27"],
    stations: {
      TWR: "118.600",
      CTR: "128.600",
    },
    topDowns: ["ISKP"],
  },
  {
    code: "ISAU",
    name: "Sauthemptona",
    iata: "SAU",
    runways: ["08", "26"],
    stations: {
      TWR: "118.200",
      CTR: "127.825",
    },
    topDowns: [],
  },
  {
    code: "ISKP",
    name: "Skopelos",
    iata: "SKO",
    runways: ["05", "23"],
    stations: {
      TWR: "123.250",
    },
    topDowns: [],
  },
  {
    code: "ITEY",
    name: "Pingeyri",
    iata: "TEY",
    runways: ["13", "31"],
    stations: {
      TWR: "119.425",
    },
    topDowns: [],
  },
  {
    code: "IKFL",
    name: "Keflavik",
    iata: "KEF",
    runways: ["07", "25", "16", "34"],
    stations: {
      TWR: "118.300",
      GND: "121.750",
      CTR: "126.750",
    },
    topDowns: ["ITEY"],
  }
];

export { airportData };
