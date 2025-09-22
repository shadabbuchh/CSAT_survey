import type { SurveyRepository } from '../repositories/survey.repo';
import { v4 as uuidv4 } from 'uuid';
import type { components } from '../../../shared/generated-types';
import type { SurveyQuestion } from '../db/schema/survey';

type SurveyStep = components['schemas']['SurveyStep'];
type SurveyResponse = components['schemas']['SurveyResponse'];
type SubmissionConfirmation = components['schemas']['SubmissionConfirmation'];
type FinalSurveyResponse = components['schemas']['FinalSurveyResponse'];
type FinalSubmissionConfirmation =
  components['schemas']['FinalSubmissionConfirmation'];

export class SurveyService {
  constructor(private surveyRepo: SurveyRepository) {}

  async getSurveyStep(step?: number, _sessionId?: string): Promise<SurveyStep> {
    const currentStep = step || 1;

    // Get questions for the current step
    const questions = await this.surveyRepo.getQuestionsByStep(currentStep);

    // Get total number of steps
    const maxStep = await this.surveyRepo.getMaxStep();

    // Calculate progress percentage
    const progress = Math.round((currentStep / maxStep) * 100);

    // Map database questions to API format
    const apiQuestions = questions.map(q => ({
      id: q.questionId,
      type: q.type as 'text' | 'number' | 'dropdown' | 'slider',
      prompt: q.prompt,
      options: q.options ? (q.options as string[]) : undefined,
      required: q.required,
    }));

    return {
      step: currentStep,
      title: `Step ${currentStep} of ${maxStep}`,
      questions: apiQuestions,
      progress,
      totalSteps: maxStep,
    };
  }

  async submitSurveyStep(
    stepData: SurveyResponse,
    sessionId?: string
  ): Promise<SubmissionConfirmation> {
    const effectiveSessionId = sessionId || uuidv4();

    if (!stepData.step || !stepData.answers) {
      throw new Error('Step number and answers are required');
    }

    // Validate answers against questions
    const questions = await this.surveyRepo.getQuestionsByStep(stepData.step);
    const errors = this.validateStepAnswers(stepData.answers, questions);

    if (errors.length > 0) {
      throw new Error(`Validation errors: ${errors.join(', ')}`);
    }

    // Check if response already exists for this session and step
    const existingResponse = await this.surveyRepo.getResponseBySessionAndStep(
      effectiveSessionId,
      stepData.step
    );

    if (existingResponse) {
      // Update existing response
      await this.surveyRepo.updateStepResponse(
        effectiveSessionId,
        stepData.step,
        stepData.answers
      );
    } else {
      // Create new response
      await this.surveyRepo.saveStepResponse({
        sessionId: effectiveSessionId,
        step: stepData.step,
        answers: stepData.answers,
      });
    }

    // Create summary of key answers for confirmation
    const summary = this.createStepSummary(stepData.answers, questions);

    return {
      message: `Step ${stepData.step} answers saved successfully`,
      summary,
    };
  }

  async submitFinalSurvey(
    finalData: FinalSurveyResponse,
    sessionId: string
  ): Promise<FinalSubmissionConfirmation> {
    if (!sessionId) {
      throw new Error('Session ID is required for final submission');
    }

    // Check if already submitted
    const existingSubmission =
      await this.surveyRepo.hasExistingSubmission(sessionId);
    if (existingSubmission) {
      throw new Error('Survey has already been submitted for this session');
    }

    // Get all step responses for this session
    const allResponses = await this.surveyRepo.getResponsesBySession(sessionId);

    if (allResponses.length === 0) {
      throw new Error('No survey responses found for this session');
    }

    // Validate that all required steps are completed
    const maxStep = await this.surveyRepo.getMaxStep();
    const completedSteps = new Set(allResponses.map(r => r.step));

    for (let step = 1; step <= maxStep; step++) {
      if (!completedSteps.has(step)) {
        throw new Error(`Step ${step} is incomplete`);
      }
    }

    // Combine all responses
    const combinedResponses = allResponses.reduce(
      (acc, response) => {
        return { ...acc, ...(response.answers as Record<string, string>) };
      },
      {} as Record<string, string>
    );

    // Save final submission
    await this.surveyRepo.saveFinalSubmission({
      sessionId,
      allResponses: [combinedResponses],
    });

    return {
      message: 'Survey submitted successfully',
      thankYouMessage:
        'Thank you for completing our survey! Your feedback is valuable to us.',
    };
  }

  private validateStepAnswers(
    answers: Record<string, string>,
    questions: SurveyQuestion[]
  ): string[] {
    const errors: string[] = [];

    for (const question of questions) {
      const answer = answers[question.questionId];

      // Check required fields
      if (question.required && (!answer || answer.trim() === '')) {
        errors.push(`${question.prompt} is required`);
        continue;
      }

      if (answer) {
        // Validate by question type
        switch (question.type) {
          case 'number': {
            if (isNaN(Number(answer))) {
              errors.push(`${question.prompt} must be a valid number`);
            }
            break;
          }
          case 'dropdown': {
            if (question.options && !(question.options as string[]).includes(answer)) {
              errors.push(
                `${question.prompt} must be one of the provided options`
              );
            }
            break;
          }
          case 'slider': {
            const numValue = Number(answer);
            if (isNaN(numValue) || numValue < 0 || numValue > 10) {
              errors.push(
                `${question.prompt} must be a number between 0 and 10`
              );
            }
            break;
          }
        }
      }
    }

    return errors;
  }

  private createStepSummary(
    answers: Record<string, string>,
    questions: SurveyQuestion[]
  ): Record<string, string> {
    const summary: Record<string, string> = {};

    // Include key answers in summary (limit to avoid overwhelming response)
    const keyQuestions = questions.slice(0, 3); // Show first 3 questions as summary

    for (const question of keyQuestions) {
      const answer = answers[question.questionId];
      if (answer) {
        summary[question.prompt] = answer;
      }
    }

    return summary;
  }
}
