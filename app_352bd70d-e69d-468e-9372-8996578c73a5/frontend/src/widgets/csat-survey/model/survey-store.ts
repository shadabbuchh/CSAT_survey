import { create } from 'zustand';

interface SurveyState {
  currentStep: number;
  answers: Record<string, string | number>;
  isSubmitted: boolean;
}

interface SurveyActions {
  setCurrentStep: (step: number) => void;
  updateAnswer: (questionId: string, value: string | number) => void;
  submitSurvey: () => void;
  resetSurvey: () => void;
}

type SurveyStore = SurveyState & SurveyActions;

export const useSurveyStore = create<SurveyStore>(set => ({
  currentStep: 1,
  answers: {},
  isSubmitted: false,

  setCurrentStep: step => set({ currentStep: step }),

  updateAnswer: (questionId, value) =>
    set(state => ({
      answers: { ...state.answers, [questionId]: value },
    })),

  submitSurvey: () => set({ isSubmitted: true }),

  resetSurvey: () => set({ currentStep: 1, answers: {}, isSubmitted: false }),
}));
