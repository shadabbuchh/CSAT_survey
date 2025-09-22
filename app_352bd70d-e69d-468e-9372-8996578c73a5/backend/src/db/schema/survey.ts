import {
  pgTable,
  uuid,
  integer,
  text,
  jsonb,
  timestamp,
  boolean,
} from 'drizzle-orm/pg-core';

export const surveyResponses = pgTable('survey_responses', {
  id: uuid('id').primaryKey().defaultRandom(),
  sessionId: uuid('session_id').notNull(),
  step: integer('step').notNull(),
  answers: jsonb('answers').notNull(),
  submittedAt: timestamp('submitted_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const surveyQuestions = pgTable('survey_questions', {
  id: uuid('id').primaryKey().defaultRandom(),
  questionId: text('question_id').notNull().unique(),
  type: text('type', {
    enum: ['text', 'number', 'dropdown', 'slider'],
  }).notNull(),
  prompt: text('prompt').notNull(),
  options: jsonb('options'),
  required: boolean('required').notNull().default(false),
  step: integer('step').notNull(),
  orderIndex: integer('order_index').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const surveySubmissions = pgTable('survey_submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  sessionId: uuid('session_id').notNull().unique(),
  allResponses: jsonb('all_responses').notNull(),
  completedAt: timestamp('completed_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type SurveyResponse = typeof surveyResponses.$inferSelect;
export type NewSurveyResponse = typeof surveyResponses.$inferInsert;

export type SurveyQuestion = typeof surveyQuestions.$inferSelect;
export type NewSurveyQuestion = typeof surveyQuestions.$inferInsert;

export type SurveySubmission = typeof surveySubmissions.$inferSelect;
export type NewSurveySubmission = typeof surveySubmissions.$inferInsert;
