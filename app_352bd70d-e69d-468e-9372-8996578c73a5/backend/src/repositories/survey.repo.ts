import type { DatabaseManager } from '../db/connection';
import {
  surveyResponses,
  surveyQuestions,
  surveySubmissions,
  type SurveyResponse,
  type NewSurveyResponse,
  type SurveyQuestion,
  type SurveySubmission,
  type NewSurveySubmission,
} from '../db/schema/survey';
import { eq, and } from 'drizzle-orm';

export class SurveyRepository {
  constructor(private db: DatabaseManager) {}

  // Survey Questions
  async getQuestionsByStep(step: number): Promise<SurveyQuestion[]> {
    return await this.db.query.surveyQuestions.findMany({
      where: eq(surveyQuestions.step, step),
      orderBy: surveyQuestions.orderIndex,
    });
  }

  async getAllQuestions(): Promise<SurveyQuestion[]> {
    return await this.db.query.surveyQuestions.findMany({
      orderBy: [surveyQuestions.step, surveyQuestions.orderIndex],
    });
  }

  async getMaxStep(): Promise<number> {
    const result = await this.db
      .select({ maxStep: surveyQuestions.step })
      .from(surveyQuestions)
      .orderBy(surveyQuestions.step)
      .limit(1);

    if (result.length === 0) return 1;

    const allSteps = await this.db
      .selectDistinct({ step: surveyQuestions.step })
      .from(surveyQuestions);

    return Math.max(...allSteps.map((s: { step: number }) => s.step));
  }

  // Survey Responses (step-by-step)
  async saveStepResponse(response: NewSurveyResponse): Promise<SurveyResponse> {
    const [saved] = await this.db
      .insert(surveyResponses)
      .values(response)
      .returning();
    return saved;
  }

  async getResponsesBySession(sessionId: string): Promise<SurveyResponse[]> {
    return await this.db.query.surveyResponses.findMany({
      where: eq(surveyResponses.sessionId, sessionId),
      orderBy: surveyResponses.step,
    });
  }

  async getResponseBySessionAndStep(
    sessionId: string,
    step: number
  ): Promise<SurveyResponse | undefined> {
    return await this.db.query.surveyResponses.findFirst({
      where: and(
        eq(surveyResponses.sessionId, sessionId),
        eq(surveyResponses.step, step)
      ),
    });
  }

  async updateStepResponse(
    sessionId: string,
    step: number,
    answers: Record<string, string>
  ): Promise<SurveyResponse> {
    const [updated] = await this.db
      .update(surveyResponses)
      .set({ answers, submittedAt: new Date() })
      .where(
        and(
          eq(surveyResponses.sessionId, sessionId),
          eq(surveyResponses.step, step)
        )
      )
      .returning();
    return updated;
  }

  // Survey Submissions (final)
  async saveFinalSubmission(
    submission: NewSurveySubmission
  ): Promise<SurveySubmission> {
    const [saved] = await this.db
      .insert(surveySubmissions)
      .values(submission)
      .returning();
    return saved;
  }

  async getFinalSubmission(
    sessionId: string
  ): Promise<SurveySubmission | undefined> {
    return await this.db.query.surveySubmissions.findFirst({
      where: eq(surveySubmissions.sessionId, sessionId),
    });
  }

  async hasExistingSubmission(sessionId: string): Promise<boolean> {
    const submission = await this.getFinalSubmission(sessionId);
    return !!submission;
  }
}
