/**
 * ⚠️  AUTO-GENERATED FILE - DO NOT MODIFY ⚠️
 *
 * This file contains TypeScript types generated from OpenAPI specifications.
 * Use these types for type-safe API development.
 */

export interface paths {
  '/survey': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get the first step of the survey */
    get: operations['getSurveyStep'];
    put?: never;
    /** Submit answers for the current step */
    post: operations['submitSurveyStep'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/survey/submit': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Submit the final survey responses */
    post: operations['submitFinalSurvey'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
}
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    SurveyStep: {
      step?: number;
      title?: string;
      questions?: components['schemas']['Question'][];
      /** @description Percentage of completion */
      progress?: number;
      totalSteps?: number;
    };
    Question: {
      id?: string;
      /** @enum {string} */
      type?: 'text' | 'number' | 'dropdown' | 'slider';
      prompt?: string;
      options?: string[];
      required?: boolean;
    };
    SurveyResponse: {
      step?: number;
      answers?: {
        [key: string]: string;
      };
    };
    SubmissionConfirmation: {
      message?: string;
      summary?: {
        [key: string]: string;
      };
    };
    FinalSurveyResponse: {
      responses?: {
        [key: string]: string;
      }[];
    };
    FinalSubmissionConfirmation: {
      message?: string;
      thankYouMessage?: string;
    };
    ErrorResponse: {
      error?: string;
      message?: string;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
  getSurveyStep: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful response with the first step of the survey */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['SurveyStep'];
        };
      };
    };
  };
  submitSurveyStep: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['SurveyResponse'];
      };
    };
    responses: {
      /** @description Successful submission of answers */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['SubmissionConfirmation'];
        };
      };
      /** @description Invalid input data */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ErrorResponse'];
        };
      };
    };
  };
  submitFinalSurvey: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['FinalSurveyResponse'];
      };
    };
    responses: {
      /** @description Successful final submission with confirmation */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['FinalSubmissionConfirmation'];
        };
      };
      /** @description Validation errors in final submission */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ErrorResponse'];
        };
      };
    };
  };
}
