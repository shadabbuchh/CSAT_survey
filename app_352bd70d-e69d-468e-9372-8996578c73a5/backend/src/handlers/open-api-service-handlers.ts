import type { FastifyRequest } from 'fastify';
import type { Services } from '../services/index';
import type { components } from '../../../shared/generated-types';

/**
 * OpenAPI operation handlers for fastify-openapi-glue
 *
 * Maps OpenAPI operationIds to service method calls.
 * Extend this class to add handlers for new entities.
 */
export class OpenAPIServiceHandlers {
  protected services: Services;

  constructor(services: Services) {
    this.services = services;
  }

  // Survey operation handlers matching OpenAPI operationIds

  /**
   * GET /survey - Get the first step of the survey
   * operationId: getSurveyStep
   */
  async getSurveyStep(
    request: FastifyRequest<{
      Querystring: { step?: number; sessionId?: string };
    }>
  ): Promise<components['schemas']['SurveyStep']> {
    const { step, sessionId } = request.query;
    return await this.services.survey.getSurveyStep(step, sessionId);
  }

  /**
   * POST /survey - Submit answers for the current step
   * operationId: submitSurveyStep
   */
  async submitSurveyStep(
    request: FastifyRequest<{
      Body: components['schemas']['SurveyResponse'];
      Headers: { 'x-session-id'?: string };
    }>
  ): Promise<components['schemas']['SubmissionConfirmation']> {
    const sessionId = request.headers['x-session-id'];
    return await this.services.survey.submitSurveyStep(request.body, sessionId);
  }

  /**
   * POST /survey/submit - Submit the final survey responses
   * operationId: submitFinalSurvey
   */
  async submitFinalSurvey(
    request: FastifyRequest<{
      Body: components['schemas']['FinalSurveyResponse'];
      Headers: { 'x-session-id': string };
    }>
  ): Promise<components['schemas']['FinalSubmissionConfirmation']> {
    const sessionId = request.headers['x-session-id'];
    if (!sessionId) {
      throw new Error('Session ID is required in x-session-id header');
    }
    return await this.services.survey.submitFinalSurvey(
      request.body,
      sessionId
    );
  }
}
