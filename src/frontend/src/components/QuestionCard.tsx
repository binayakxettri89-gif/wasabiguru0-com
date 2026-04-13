import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { QUESTION_TYPE_COLORS, type Question } from "@/types";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface QuestionCardProps {
  question: Question;
  index?: number;
  showAnswer?: boolean;
  selectedAnswer?: string;
  onSelectAnswer?: (answer: string) => void;
}

export function QuestionCard({
  question,
  index,
  showAnswer = false,
  selectedAnswer,
  onSelectAnswer,
}: QuestionCardProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const typeColorClass = QUESTION_TYPE_COLORS[question.questionType];

  const typeLabel =
    question.questionType === "MCQ"
      ? t("qtLabelMCQ")
      : question.questionType === "ShortAnswer"
        ? t("qtLabelShort")
        : t("qtLabelLong");

  return (
    <Card
      className="border-border shadow-card hover:shadow-elevated transition-smooth border-l-4 border-l-primary/30"
      data-ocid="question-card"
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {index !== undefined && (
              <span className="text-xs font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                Q{index + 1}
              </span>
            )}
            <Badge
              variant="outline"
              className={`text-xs font-medium border ${typeColorClass}`}
            >
              {typeLabel}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {question.chapter}
            </Badge>
          </div>
          <Badge variant="outline" className="text-xs shrink-0 border-border">
            {question.marks} {question.marks === 1 ? t("qcMark") : t("qcMarks")}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Question text */}
        <p className="font-body text-foreground leading-relaxed text-sm sm:text-base">
          {question.text}
        </p>

        {/* MCQ Options */}
        {question.questionType === "MCQ" && question.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {question.options.map((option, i) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = showAnswer && option === question.correctAnswer;
              const isWrong =
                showAnswer && isSelected && option !== question.correctAnswer;
              const optionId = `${question.id}-option-${i}`;

              return (
                <label
                  key={optionId}
                  htmlFor={optionId}
                  className={[
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-sm transition-smooth",
                    isCorrect
                      ? "bg-chart-1/10 border-chart-1/40 text-chart-1"
                      : isWrong
                        ? "bg-destructive/10 border-destructive/40 text-destructive"
                        : isSelected
                          ? "bg-primary/10 border-primary/40 text-primary"
                          : onSelectAnswer
                            ? "border-border hover:border-primary/40 hover:bg-secondary cursor-pointer"
                            : "border-border bg-muted/30 cursor-default",
                  ].join(" ")}
                >
                  <input
                    id={optionId}
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={isSelected}
                    onChange={() => onSelectAnswer?.(option)}
                    disabled={!onSelectAnswer}
                    className="sr-only"
                    data-ocid="mcq-option"
                  />
                  <span
                    className="w-5 h-5 rounded-full border border-current flex items-center justify-center shrink-0 text-xs font-semibold"
                    aria-hidden="true"
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="min-w-0">{option}</span>
                </label>
              );
            })}
          </div>
        )}

        {/* Answer reveal (study mode) */}
        {showAnswer && (
          <div className="rounded-lg border border-chart-1/30 bg-chart-1/5 p-3">
            <p className="text-xs font-semibold text-chart-1 mb-1">
              ✓ {t("qcAnswer")}
            </p>
            <p className="text-sm text-foreground font-body">
              {question.correctAnswer}
            </p>
          </div>
        )}

        {/* Explanation toggle */}
        {showAnswer && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            data-ocid="explanation-toggle"
            className="flex items-center gap-1.5 text-xs text-primary hover:text-accent transition-smooth font-medium"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> {t("qcExplanation")} ▲
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> {t("qcExplanation")} ▼
              </>
            )}
          </button>
        )}

        {expanded && (
          <div className="rounded-lg border border-border bg-secondary/30 p-3 border-left-accent">
            <p className="text-xs font-semibold text-muted-foreground mb-1">
              {t("qcExplanation")}
            </p>
            <p className="text-sm text-foreground font-body leading-relaxed">
              {question.explanation}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
