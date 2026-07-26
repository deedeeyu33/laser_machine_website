export type CleaningResult = {
  application: string;
  baseMaterial: string | null;
  contaminant: string | null;
  approximateTime: string | null;
  settings: string | null;
  beforeImage: string | null;
  afterImage: string | null;
  video: string | null;
  summary: string;
};

// TODO: Replace these honest media slots with 3–4 verified, paired application cases.
export const results: CleaningResult[] = [];
