export type SeverityLevel = "None" | "Low" | "Moderate" | "High";

export interface DiseaseInfo {
  name: string;
  confidence: number;
  severity: SeverityLevel;
  description: string;
  remedies: string[];
  prevention: string[];
}

export interface DetectionSuccess {
  success: true;
  type: "detection_result";
  disease: DiseaseInfo;
}

export interface DetectionFailure {
  success: false;
  type: "invalid_image";
  error: string;
}

export type DetectionResult = DetectionSuccess | DetectionFailure;


