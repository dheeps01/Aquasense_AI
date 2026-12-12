export interface WaterQualityRequest {
  ph: number;
  tds: number;
  turbidity: number;
}

export interface WaterQualityResponse {
  prediction: "SAFE" | "UNSAFE";
  confidence: number;
  probability_safe: number;
  probability_unsafe: number;
  input: WaterQualityRequest;
  ai_explanation: string;
}

export interface ModelMetadata {
  model_name: string;
  features: string[];
  task: string;
  metrics: {
    accuracy: number;
    precision: number;
    recall: number;
    f1_score: number;
  };
}
