import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { ClockIcon } from "lucide-react";

export function QuizPage() {
  const { t } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold font-display text-foreground">
          {t("quizTitle")}
        </h1>
        <p className="text-sm text-muted-foreground">{t("quizSub")}</p>
      </div>

      {/* Not Available Message */}
      <Card
        className="shadow-card border-border"
        data-ocid="quiz-not-available"
      >
        <CardContent className="flex flex-col items-center justify-center py-20 gap-5 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
            <ClockIcon className="w-8 h-8 text-primary" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-sm">
            <h2 className="text-xl font-semibold font-display text-foreground">
              {t("quizNotAvailableTitle")}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("quizNotAvailableBody")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
