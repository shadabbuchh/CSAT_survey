import React from 'react';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { H1, H2 } from '@/shared/ui/typography';
import { CheckCircle } from 'lucide-react';

interface ConfirmationScreenProps {
  onStartNew: () => void;
  isLoading?: boolean;
}

export const ConfirmationScreen = React.memo<ConfirmationScreenProps>(
  ({ onStartNew, isLoading }) => {
    return (
      <div className="container mx-auto max-w-2xl p-4 sm:p-6 md:p-8">
        <Card className="shadow-md">
          <CardHeader className="text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <div>
              <H1 className="text-2xl sm:text-3xl font-bold text-green-700">
                Thank You!
              </H1>
              <H2 className="text-lg text-muted-foreground mt-2">
                Your feedback has been submitted successfully
              </H2>
            </div>
          </CardHeader>

          <CardContent className="text-center space-y-6">
            <div className="space-y-4">
              <p className="text-muted-foreground">
                We appreciate you taking the time to share your thoughts with
                us. Your feedback helps us improve our products and services.
              </p>
              <p className="text-sm text-muted-foreground">
                Our team will review your responses and use them to enhance your
                experience.
              </p>
            </div>

            <Button onClick={onStartNew} variant="outline" disabled={isLoading}>
              Take Survey Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
);
