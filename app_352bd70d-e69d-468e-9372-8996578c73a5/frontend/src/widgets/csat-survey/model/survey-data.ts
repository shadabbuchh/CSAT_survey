import type { SurveyQuestionType } from './types';

export const surveyQuestions: SurveyQuestionType[] = [
  // Step 1 - Overall Satisfaction and Product Experience (Questions 1-4)
  {
    id: 'overall_satisfaction',
    type: 'rating',
    prompt: 'How satisfied are you with our product overall?',
    required: true,
    scale: 5,
    labels: {
      low: 'Very Dissatisfied',
      high: 'Very Satisfied',
    },
  },
  {
    id: 'feature_usage',
    type: 'dropdown',
    prompt: 'Which feature do you use most often?',
    required: true,
    options: [
      'Dashboard Analytics',
      'Report Generation',
      'User Management',
      'API Integration',
      'Data Export',
      'Custom Workflows',
    ],
  },
  {
    id: 'improvement_suggestions',
    type: 'text',
    prompt: 'Do you have any suggestions for improvement?',
    required: false,
    placeholder: 'Share your thoughts on how we can make our product better...',
  },
  {
    id: 'recommendation_likelihood',
    type: 'slider',
    prompt:
      'How likely are you to recommend our product to a friend or colleague?',
    required: true,
    min: 0,
    max: 10,
    step: 1,
    labels: {
      low: 'Not at all likely',
      high: 'Extremely likely',
    },
  },

  // Step 2 - Product Performance and Reliability (Questions 5-8)
  {
    id: 'product_reliability',
    type: 'rating',
    prompt: 'How would you rate the reliability of our product?',
    required: true,
    scale: 5,
    labels: {
      low: 'Very Unreliable',
      high: 'Very Reliable',
    },
  },
  {
    id: 'load_time_satisfaction',
    type: 'rating',
    prompt: "How satisfied are you with the product's loading speed?",
    required: true,
    scale: 5,
    labels: {
      low: 'Very Slow',
      high: 'Very Fast',
    },
  },
  {
    id: 'bug_frequency',
    type: 'dropdown',
    prompt: 'How often do you encounter bugs or technical issues?',
    required: true,
    options: [
      'Never',
      'Rarely (once a month or less)',
      'Sometimes (2-3 times a month)',
      'Often (weekly)',
      'Very often (daily)',
    ],
  },
  {
    id: 'downtime_impact',
    type: 'slider',
    prompt:
      'When the product is unavailable, how much does it impact your work? (0 = No impact, 10 = Severe impact)',
    required: true,
    min: 0,
    max: 10,
    step: 1,
    labels: {
      low: 'No Impact',
      high: 'Severe Impact',
    },
  },

  // Step 3 - User Experience and Interface (Questions 9-12)
  {
    id: 'ease_of_use',
    type: 'rating',
    prompt: 'How easy is our product to use?',
    required: true,
    scale: 5,
    labels: {
      low: 'Very Difficult',
      high: 'Very Easy',
    },
  },
  {
    id: 'navigation_clarity',
    type: 'rating',
    prompt: 'How clear and intuitive is the navigation?',
    required: true,
    scale: 5,
    labels: {
      low: 'Very Confusing',
      high: 'Very Clear',
    },
  },
  {
    id: 'design_appeal',
    type: 'dropdown',
    prompt: 'How would you describe the visual design of our product?',
    required: false,
    options: [
      'Excellent - Modern and appealing',
      'Good - Clean and professional',
      'Average - Acceptable but could improve',
      'Poor - Outdated or unappealing',
      'Very Poor - Needs complete redesign',
    ],
  },
  {
    id: 'mobile_experience',
    type: 'rating',
    prompt:
      'If you use our product on mobile devices, how would you rate the mobile experience?',
    required: false,
    scale: 5,
    labels: {
      low: 'Very Poor',
      high: 'Excellent',
    },
  },

  // Step 4 - Features and Functionality (Questions 13-16)
  {
    id: 'feature_completeness',
    type: 'rating',
    prompt: 'How complete is our product for your needs?',
    required: true,
    scale: 5,
    labels: {
      low: 'Missing Many Features',
      high: 'Has Everything I Need',
    },
  },
  {
    id: 'missing_features',
    type: 'text',
    prompt: 'What important features are missing from our product?',
    required: false,
    placeholder: 'Describe any features you wish we had...',
  },
  {
    id: 'feature_discovery',
    type: 'dropdown',
    prompt: 'How easy is it to discover new features in our product?',
    required: true,
    options: [
      'Very easy - Features are well highlighted',
      'Easy - I can find what I need',
      'Moderate - Sometimes need help',
      'Difficult - Features are hidden',
      'Very difficult - Need extensive help',
    ],
  },
  {
    id: 'customization_level',
    type: 'slider',
    prompt:
      'How important is product customization to you? (0 = Not important, 10 = Extremely important)',
    required: true,
    min: 0,
    max: 10,
    step: 1,
    labels: {
      low: 'Not Important',
      high: 'Extremely Important',
    },
  },

  // Step 5 - Support and Documentation (Questions 17-20)
  {
    id: 'support_quality',
    type: 'rating',
    prompt: 'How would you rate our customer support quality?',
    required: false,
    scale: 5,
    labels: {
      low: 'Very Poor',
      high: 'Excellent',
    },
  },
  {
    id: 'support_response_time',
    type: 'dropdown',
    prompt: 'How satisfied are you with support response times?',
    required: false,
    options: [
      'Very satisfied - Responses within hours',
      'Satisfied - Responses within a day',
      'Neutral - Responses within 2-3 days',
      'Dissatisfied - Responses take too long',
      'Very dissatisfied - Poor response times',
      "Haven't used support",
    ],
  },
  {
    id: 'documentation_quality',
    type: 'rating',
    prompt: 'How helpful is our product documentation?',
    required: false,
    scale: 5,
    labels: {
      low: 'Not Helpful',
      high: 'Very Helpful',
    },
  },
  {
    id: 'learning_resources',
    type: 'text',
    prompt:
      'What additional learning resources would help you use our product better?',
    required: false,
    placeholder: 'Tutorials, videos, examples, etc...',
  },

  // Step 6 - Value and Pricing (Questions 21-24)
  {
    id: 'value_for_money',
    type: 'rating',
    prompt: 'How would you rate the value for money of our product?',
    required: true,
    scale: 5,
    labels: {
      low: 'Poor Value',
      high: 'Excellent Value',
    },
  },
  {
    id: 'pricing_fairness',
    type: 'dropdown',
    prompt: 'How do you feel about our current pricing?',
    required: true,
    options: [
      'Much too expensive',
      'Somewhat expensive',
      'About right',
      'Good value',
      'Excellent value',
    ],
  },
  {
    id: 'price_sensitivity',
    type: 'slider',
    prompt:
      'How sensitive are you to price changes? (0 = Not sensitive, 10 = Very sensitive)',
    required: true,
    min: 0,
    max: 10,
    step: 1,
    labels: {
      low: 'Not Sensitive',
      high: 'Very Sensitive',
    },
  },
  {
    id: 'alternative_products',
    type: 'text',
    prompt: 'What alternative products have you considered or used?',
    required: false,
    placeholder: "List any competing products you've evaluated...",
  },

  // Step 7 - Usage Patterns and Context (Questions 25-28)
  {
    id: 'usage_frequency',
    type: 'dropdown',
    prompt: 'How often do you use our product?',
    required: true,
    options: [
      'Multiple times per day',
      'Daily',
      'Several times per week',
      'Weekly',
      'Monthly',
      'Less than monthly',
    ],
  },
  {
    id: 'session_duration',
    type: 'dropdown',
    prompt: 'How long are your typical usage sessions?',
    required: true,
    options: [
      'Less than 15 minutes',
      '15-30 minutes',
      '30-60 minutes',
      '1-2 hours',
      '2-4 hours',
      'More than 4 hours',
    ],
  },
  {
    id: 'primary_use_case',
    type: 'text',
    prompt: 'What is your primary use case for our product?',
    required: true,
    placeholder: 'Describe how you primarily use our product...',
  },
  {
    id: 'team_size',
    type: 'number',
    prompt: 'How many people in your organization use our product?',
    required: false,
    min: 1,
    max: 10000,
    placeholder: 'Number of users',
  },

  // Step 8 - Overall Experience and Future (Questions 29-32)
  {
    id: 'problem_solving',
    type: 'rating',
    prompt: 'How well does our product solve your problems?',
    required: true,
    scale: 5,
    labels: {
      low: "Doesn't Help",
      high: 'Solves Perfectly',
    },
  },
  {
    id: 'continued_usage',
    type: 'slider',
    prompt:
      'How likely are you to continue using our product? (0 = Will definitely stop, 10 = Will definitely continue)',
    required: true,
    min: 0,
    max: 10,
    step: 1,
    labels: {
      low: 'Will Stop Using',
      high: 'Will Continue Using',
    },
  },
  {
    id: 'improvement_priority',
    type: 'dropdown',
    prompt: 'What should we prioritize improving first?',
    required: true,
    options: [
      'Performance and speed',
      'New features',
      'User interface design',
      'Mobile experience',
      'Customer support',
      'Documentation',
      'Pricing',
      'Reliability',
    ],
  },
  {
    id: 'final_feedback',
    type: 'text',
    prompt: "Any final thoughts or feedback you'd like to share?",
    required: false,
    placeholder: 'Share any additional thoughts, concerns, or suggestions...',
  },
];
