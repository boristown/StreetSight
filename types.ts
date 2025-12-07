export interface DetectedObject {
  label: string;
  details: string;
}

export interface PeopleData {
  count: number;
  positions: string[];
}

export interface AnalysisResult {
  objects: DetectedObject[];
  people: PeopleData[];
  summary: string;
}

export interface AnalysisState {
  status: 'idle' | 'analyzing' | 'success' | 'error';
  data: AnalysisResult | null;
  errorMessage: string | null;
}
