import React, { useCallback, useMemo } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Progress } from '@/shared/ui/progress';
import { H1 } from '@/shared/ui/typography';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSurveyStore } from '../model/survey-store';
import { SurveyQuestion } from './SurveyQuestion';
import { ConfirmationScreen } from './ConfirmationScreen';
import { surveyQuestions } from '../model/survey-data';
import { post, handleError } from '@/shared/api';

const QUESTIONS_PER_STEP = 4;

export const CSATSurveyWidget = React.memo(() => {
  const {
    currentStep,
    answers,
    isSubmitted,
    setCurrentStep,
    updateAnswer,
    submitSurvey,
    resetSurvey,
  } = useSurveyStore();

  const totalSteps = Math.ceil(surveyQuestions.length / QUESTIONS_PER_STEP);
  const progress = Math.round(((currentStep - 1) / totalSteps) * 100);

  const currentQuestions = useMemo(() => {
    const startIndex = (currentStep - 1) * QUESTIONS_PER_STEP;
    return surveyQuestions.slice(startIndex, startIndex + QUESTIONS_PER_STEP);
  }, [currentStep]);

  const handleNextStep = useCallback(() => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep, totalSteps, setCurrentStep]);

  const handlePrevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep, setCurrentStep]);

  const submitSurveyMutation = useMutation({
    mutationFn: async () => {
      const responses = Object.entries(answers).map(([questionId, answer]) => ({
        [questionId]: String(answer),
      }));

      const { data, error } = await post('/survey/submit', {
        body: { responses },
      });

      if (error) handleError(error);
      return data;
    },
    onSuccess: () => {
      submitSurvey();
    },
  });

  const handleFinalSubmit = useCallback(() => {
    submitSurveyMutation.mutate();
  }, [submitSurveyMutation]);

  const isStepValid = useMemo(() => {
    return currentQuestions.every(question => {
      if (!question.required) return true;
      const answer = answers[question.id];
      return answer !== undefined && answer !== '';
    });
  }, [currentQuestions, answers]);

  const canGoNext = currentStep < totalSteps && isStepValid;
  const canSubmit = currentStep === totalSteps && isStepValid;

  if (isSubmitted) {
    return (
      <ConfirmationScreen
        onStartNew={resetSurvey}
        isLoading={submitSurveyMutation.isPending}
      />
    );
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
      <Card className="shadow-md">
        <CardHeader className="space-y-6">
          <div className="text-center">
            <H1 className="text-2xl sm:text-3xl font-bold">
              Customer Satisfaction Survey
            </H1>
            <p className="text-muted-foreground mt-2">
              Thank you for your feedback. It helps us improve.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm font-medium text-primary">
                {progress}% Complete
              </span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          <div className="space-y-8 divide-y divide-border">
            {currentQuestions.map((question, index) => (
              <div key={question.id} className="pt-8 first:pt-0">
                <SurveyQuestion
                  question={question}
                  value={answers[question.id]}
                  onChange={value => updateAnswer(question.id, value)}
                  questionNumber={
                    (currentStep - 1) * QUESTIONS_PER_STEP + index + 1
                  }
                />
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-8 border-t border-border">
            <Button
              variant="outline"
              onClick={handlePrevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            {currentStep < totalSteps ? (
              <Button onClick={handleNextStep} disabled={!canGoNext}>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleFinalSubmit}
                disabled={!canSubmit || submitSurveyMutation.isPending}
              >
                {submitSurveyMutation.isPending
                  ? 'Submitting...'
                  : 'Submit Survey'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
});
