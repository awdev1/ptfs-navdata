type StationType = "TWR" | "GND" | "CTR";

interface Airport {
  code: string;
  name: string;
  iata: string;
  runways: string[];
  stations: Partial<Record<StationType, string>>;
  topDowns: string[];
}

export type { Airport, StationType };
