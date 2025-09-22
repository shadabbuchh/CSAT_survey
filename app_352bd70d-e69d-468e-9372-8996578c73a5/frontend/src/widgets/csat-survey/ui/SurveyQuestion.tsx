import React, { useCallback, useMemo } from 'react';
import { Button } from '@/shared/ui/button';
import { Textarea } from '@/shared/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Slider } from '@/shared/ui/slider';
import { Input } from '@/shared/ui/input';
import { H3 } from '@/shared/ui/typography';
import type { SurveyQuestionType } from '../model/types';

interface SurveyQuestionProps {
  question: SurveyQuestionType;
  value?: string | number;
  onChange: (value: string | number) => void;
  questionNumber: number;
}

export const SurveyQuestion = React.memo<SurveyQuestionProps>(
  ({ question, value, onChange, questionNumber }) => {
    const handleChange = useCallback(
      (newValue: string | number) => {
        onChange(newValue);
      },
      [onChange]
    );

    const renderQuestionInput = useMemo(() => {
      switch (question.type) {
        case 'rating':
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {Array.from(
                  { length: question.scale || 5 },
                  (_, i) => i + 1
                ).map(rating => (
                  <Button
                    key={rating}
                    type="button"
                    variant={value === rating ? 'default' : 'outline'}
                    size="sm"
                    className="w-12 h-12"
                    onClick={() => handleChange(rating)}
                  >
                    {rating}
                  </Button>
                ))}
              </div>
              {question.labels && (
                <div className="flex justify-between text-sm text-muted-foreground px-1">
                  <span>{question.labels.low}</span>
                  <span>{question.labels.high}</span>
                </div>
              )}
            </div>
          );

        case 'text':
          return (
            <Textarea
              value={value || ''}
              onChange={e => handleChange(e.target.value)}
              placeholder={question.placeholder || 'Share your thoughts...'}
              rows={5}
              className="w-full"
            />
          );

        case 'dropdown':
          return (
            <Select
              value={(value as string) || ''}
              onValueChange={handleChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Please select an option" />
              </SelectTrigger>
              <SelectContent>
                {question.options?.map(option => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );

        case 'slider':
          return (
            <div className="space-y-4">
              <Slider
                value={[Number(value) || question.min || 0]}
                onValueChange={([newValue]) => handleChange(newValue)}
                min={question.min || 0}
                max={question.max || 10}
                step={question.step || 1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>
                  {question.min || 0}{' '}
                  {question.labels?.low && `(${question.labels.low})`}
                </span>
                <span>Current: {value || question.min || 0}</span>
                <span>
                  {question.max || 10}{' '}
                  {question.labels?.high && `(${question.labels.high})`}
                </span>
              </div>
            </div>
          );

        case 'number':
          return (
            <Input
              type="number"
              value={value || ''}
              onChange={e => handleChange(e.target.value)}
              placeholder={question.placeholder || 'Enter a number'}
              min={question.min}
              max={question.max}
              step={question.step}
              className="w-full max-w-xs"
            />
          );

        default:
          return null;
      }
    }, [question, value, handleChange]);

    return (
      <fieldset className="space-y-4">
        <legend>
          <H3 className="text-lg font-semibold">
            {questionNumber}. {question.prompt}
            {question.required && (
              <span className="text-destructive ml-1">*</span>
            )}
          </H3>
        </legend>
        {renderQuestionInput}
      </fieldset>
    );
  }
);
