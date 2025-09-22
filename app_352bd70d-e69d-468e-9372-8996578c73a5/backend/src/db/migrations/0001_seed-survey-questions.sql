-- Purpose: Seed survey questions with mixed types across multiple steps
-- Dependencies: 0000_fearless_gateway.sql (creates survey_questions table)
-- Breaking Changes: None

-- Step 1: Personal Information (Questions 1-8)
INSERT INTO survey_questions (question_id, type, prompt, options, required, step, order_index) VALUES
('personal_name', 'text', 'What is your full name?', NULL, true, 1, 1),
('personal_age', 'number', 'What is your age?', '{"min": 18, "max": 120}', true, 1, 2),
('personal_gender', 'dropdown', 'What is your gender?', '{"options": ["Male", "Female", "Non-binary", "Other", "Prefer not to say"]}', false, 1, 3),
('personal_location', 'text', 'What city do you currently live in?', NULL, true, 1, 4),
('personal_occupation', 'text', 'What is your current occupation?', NULL, false, 1, 5),
('personal_education', 'dropdown', 'What is your highest level of education?', '{"options": ["High School", "Bachelor''s Degree", "Master''s Degree", "PhD", "Professional Degree", "Other"]}', false, 1, 6),
('personal_income', 'dropdown', 'What is your approximate annual household income?', '{"options": ["Less than $25,000", "$25,000-$49,999", "$50,000-$74,999", "$75,000-$99,999", "$100,000-$149,999", "$150,000+", "Prefer not to say"]}', false, 1, 7),
('personal_household_size', 'number', 'How many people live in your household?', '{"min": 1, "max": 20}', false, 1, 8)
ON CONFLICT (question_id) DO NOTHING;

-- Step 2: Lifestyle and Preferences (Questions 9-16)
INSERT INTO survey_questions (question_id, type, prompt, options, required, step, order_index) VALUES
('lifestyle_exercise_frequency', 'dropdown', 'How often do you exercise per week?', '{"options": ["Never", "1-2 times", "3-4 times", "5-6 times", "Daily", "Multiple times daily"]}', false, 2, 1),
('lifestyle_sleep_hours', 'slider', 'On average, how many hours of sleep do you get per night?', '{"min": 3, "max": 12, "step": 0.5, "unit": "hours"}', false, 2, 2),
('lifestyle_diet', 'dropdown', 'Which best describes your dietary preferences?', '{"options": ["No restrictions", "Vegetarian", "Vegan", "Pescatarian", "Keto", "Paleo", "Mediterranean", "Other"]}', false, 2, 3),
('lifestyle_stress_level', 'slider', 'On a scale of 1-10, what is your average stress level?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Very Low", "5": "Moderate", "10": "Very High"}}', false, 2, 4),
('lifestyle_social_media_hours', 'slider', 'How many hours per day do you spend on social media?', '{"min": 0, "max": 16, "step": 0.5, "unit": "hours"}', false, 2, 5),
('lifestyle_hobbies', 'text', 'What are your top 3 hobbies or interests?', NULL, false, 2, 6),
('lifestyle_transportation', 'dropdown', 'What is your primary mode of transportation?', '{"options": ["Car", "Public transit", "Bicycle", "Walking", "Motorcycle", "Ride-sharing", "Work from home"]}', false, 2, 7),
('lifestyle_pets', 'dropdown', 'Do you have any pets?', '{"options": ["No pets", "Dog", "Cat", "Both dog and cat", "Other pets", "Multiple different pets"]}', false, 2, 8)
ON CONFLICT (question_id) DO NOTHING;

-- Step 3: Technology and Media (Questions 17-24)
INSERT INTO survey_questions (question_id, type, prompt, options, required, step, order_index) VALUES
('tech_smartphone_brand', 'dropdown', 'What brand of smartphone do you primarily use?', '{"options": ["Apple iPhone", "Samsung Galaxy", "Google Pixel", "OnePlus", "Huawei", "Other Android", "No smartphone"]}', false, 3, 1),
('tech_computer_type', 'dropdown', 'What type of computer do you use most often?', '{"options": ["Windows laptop", "Mac laptop", "Windows desktop", "Mac desktop", "Chromebook", "Tablet only", "No computer"]}', false, 3, 2),
('tech_internet_satisfaction', 'slider', 'How satisfied are you with your internet speed?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Very Unsatisfied", "5": "Neutral", "10": "Very Satisfied"}}', false, 3, 3),
('tech_streaming_services', 'text', 'Which streaming services do you currently subscribe to? (comma-separated)', NULL, false, 3, 4),
('tech_gaming_frequency', 'dropdown', 'How often do you play video games?', '{"options": ["Never", "Rarely", "Once a month", "Once a week", "Several times a week", "Daily", "Multiple hours daily"]}', false, 3, 5),
('tech_online_shopping_frequency', 'dropdown', 'How often do you shop online?', '{"options": ["Never", "Rarely", "Monthly", "Weekly", "Several times a week", "Daily"]}', false, 3, 6),
('tech_privacy_concern', 'slider', 'How concerned are you about online privacy?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Not concerned", "5": "Moderately concerned", "10": "Extremely concerned"}}', false, 3, 7),
('tech_ai_comfort', 'slider', 'How comfortable are you with AI technology?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Very uncomfortable", "5": "Neutral", "10": "Very comfortable"}}', false, 3, 8)
ON CONFLICT (question_id) DO NOTHING;

-- Step 4: Work and Career (Questions 25-32)
INSERT INTO survey_questions (question_id, type, prompt, options, required, step, order_index) VALUES
('work_employment_status', 'dropdown', 'What is your current employment status?', '{"options": ["Full-time employed", "Part-time employed", "Self-employed", "Unemployed", "Student", "Retired", "Other"]}', false, 4, 1),
('work_industry', 'text', 'What industry do you work in?', NULL, false, 4, 2),
('work_remote_percentage', 'slider', 'What percentage of your work is done remotely?', '{"min": 0, "max": 100, "step": 10, "unit": "%"}', false, 4, 3),
('work_satisfaction', 'slider', 'How satisfied are you with your current job?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Very unsatisfied", "5": "Neutral", "10": "Very satisfied"}}', false, 4, 4),
('work_hours_per_week', 'number', 'How many hours do you work per week on average?', '{"min": 0, "max": 80}', false, 4, 5),
('work_commute_time', 'number', 'How many minutes is your daily commute (one way)?', '{"min": 0, "max": 180}', false, 4, 6),
('work_skills_development', 'dropdown', 'How often do you engage in professional skills development?', '{"options": ["Never", "Rarely", "Quarterly", "Monthly", "Weekly", "Daily"]}', false, 4, 7),
('work_career_change_interest', 'slider', 'How interested are you in changing careers?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Not interested", "5": "Somewhat interested", "10": "Very interested"}}', false, 4, 8)
ON CONFLICT (question_id) DO NOTHING;

-- Step 5: Health and Wellness (Questions 33-38)
INSERT INTO survey_questions (question_id, type, prompt, options, required, step, order_index) VALUES
('health_overall_rating', 'slider', 'How would you rate your overall health?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Poor", "5": "Average", "10": "Excellent"}}', false, 5, 1),
('health_medical_checkups', 'dropdown', 'How often do you have medical checkups?', '{"options": ["Never", "Only when sick", "Every few years", "Annually", "Twice a year", "Quarterly"]}', false, 5, 2),
('health_mental_health_priority', 'slider', 'How much priority do you give to mental health?', '{"min": 1, "max": 10, "step": 1, "labels": {"1": "Very low priority", "5": "Moderate priority", "10": "Very high priority"}}', false, 5, 3),
('health_water_intake', 'slider', 'How many glasses of water do you drink per day?', '{"min": 0, "max": 15, "step": 1, "unit": "glasses"}', false, 5, 4),
('health_meditation_frequency', 'dropdown', 'How often do you practice meditation or mindfulness?', '{"options": ["Never", "Rarely", "Monthly", "Weekly", "Several times a week", "Daily"]}', false, 5, 5),
('health_chronic_conditions', 'text', 'Do you have any chronic health conditions? (optional, for research purposes)', NULL, false, 5, 6)
ON CONFLICT (question_id) DO NOTHING;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_survey_questions_step ON survey_questions (step);
CREATE INDEX IF NOT EXISTS idx_survey_questions_order ON survey_questions (step, order_index);
CREATE INDEX IF NOT EXISTS idx_survey_questions_type ON survey_questions (type);
CREATE INDEX IF NOT EXISTS idx_survey_questions_required ON survey_questions (required);