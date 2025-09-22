export interface SurveyQuestionType {
  id: string;
  type: 'rating' | 'text' | 'dropdown' | 'slider' | 'number';
  prompt: string;
  required: boolean;
  options?: string[];
  scale?: number;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  labels?: {
    low: string;
    high: string;
  };
}
