import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/contexts/LanguageContext";
import { useQuestionsByChapter } from "@/hooks/useQuestions";
import { CBSE_CHAPTERS, QUESTION_TYPE_COLORS } from "@/types";
import type { Question } from "@/types";
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react";
import { useState } from "react";

const CHAPTERS = CBSE_CHAPTERS.map((ch, i) => ({
  number: i + 1,
  label: ch.name,
}));

function useSectionHeading(marks: number): string {
  const { t } = useLanguage();
  if (marks === 1) return t("sectionVeryShort");
  if (marks === 5) return t("sectionShort");
  if (marks === 8) return t("sectionLong");
  return `${marks} ${t("sectionOther")}`;
}

function groupByMarks(
  questions: Question[],
): { marks: number; items: Question[] }[] {
  const map = new Map<number, Question[]>();
  for (const q of questions) {
    const bucket = map.get(q.marks);
    if (bucket) bucket.push(q);
    else map.set(q.marks, [q]);
  }
  return Array.from(map.entries()).map(([marks, items]) => ({ marks, items }));
}

const SECTION_COLORS: Record<number, string> = {
  1: "bg-chart-2/10 text-chart-2 border-chart-2/30",
  5: "bg-primary/10 text-primary border-primary/30",
  8: "bg-chart-1/10 text-chart-1 border-chart-1/30",
};

const SECTION_BAR_COLORS: Record<number, string> = {
  1: "bg-chart-2",
  5: "bg-primary",
  8: "bg-chart-1",
};

function SectionHeadingBadge({ marks }: { marks: number }) {
  const heading = useSectionHeading(marks);
  const colorClass =
    SECTION_COLORS[marks] ??
    "bg-secondary text-secondary-foreground border-border";
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold tracking-wide ${colorClass}`}
    >
      {heading}
    </span>
  );
}

interface QuestionItemProps {
  q: Question;
  idx: number;
}

function QuestionItem({ q, idx }: QuestionItemProps) {
  const { t } = useLanguage();
  const typeColorClass = QUESTION_TYPE_COLORS[q.questionType];

  return (
    <div
      data-ocid={`question-card-${q.id}`}
      className="rounded-xl border border-border bg-card shadow-card p-4 sm:p-5 flex flex-col gap-3 border-l-4 border-l-primary/30"
    >
      <div className="flex items-start gap-3">
        {/* Question number circle */}
        <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
          {idx + 1}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="outline" className={`text-xs ${typeColorClass}`}>
              {q.marks} {q.marks === 1 ? t("qcMark") : t("qcMarks")}
            </Badge>
          </div>
          <p className="font-body text-sm sm:text-base text-foreground leading-relaxed">
            {q.text}
          </p>
        </div>
      </div>

      {/* MCQ options */}
      {q.options && q.options.length > 0 && (
        <div className="ml-10 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {q.options.map((opt) => (
            <div
              key={opt}
              className={`text-xs rounded-lg border px-3 py-2 font-body ${
                opt === q.correctAnswer
                  ? "border-primary/40 bg-primary/5 text-primary font-semibold"
                  : "border-border bg-muted/30 text-muted-foreground"
              }`}
            >
              {String.fromCharCode(65 + q.options!.indexOf(opt))}. {opt}
            </div>
          ))}
        </div>
      )}

      {/* Answer & explanation */}
      <details className="ml-10 group/details">
        <summary
          className="cursor-pointer text-xs font-semibold text-primary flex items-center gap-1 select-none list-none"
          data-ocid={`question-answer-toggle-${q.id}`}
        >
          <ChevronRight className="w-3.5 h-3.5 transition-transform group-open/details:rotate-90" />
          {t("qcViewAnswer")}
        </summary>
        <div className="mt-3 space-y-2 text-xs">
          <div className="rounded-lg bg-primary/5 border border-primary/20 px-3 py-2.5 text-foreground">
            <span className="font-semibold text-primary">
              {t("qcAnswer")}:{" "}
            </span>
            {q.correctAnswer}
          </div>
          {q.explanation && (
            <div className="rounded-lg bg-muted/40 border border-border px-3 py-2.5 text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">
                {t("qcExplanation")}:{" "}
              </span>
              {q.explanation}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}

export function StudyPage() {
  const { t } = useLanguage();
  const [selectedChapter, setSelectedChapter] = useState<{
    number: number;
    label: string;
  } | null>(null);
  const { data: questions = [], isLoading } = useQuestionsByChapter(
    selectedChapter?.label ?? null,
  );

  // — Chapter grid view —
  if (!selectedChapter) {
    return (
      <div className="min-h-screen bg-background">
        {/* Page header */}
        <div className="bg-card border-b border-border shadow-card">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-tight">
                  {t("studyPageTitle")}
                </h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t("studyPageSub")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter grid */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <h2 className="font-display text-base sm:text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <span
              className="w-1 h-5 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            {t("studySelectChapter")}
          </h2>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
            data-ocid="chapters-grid"
          >
            {CHAPTERS.map(({ number, label }) => (
              <button
                key={number}
                type="button"
                onClick={() => setSelectedChapter({ number, label })}
                data-ocid={`chapter-card-${number}`}
                className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 sm:px-4 py-5 sm:py-6 text-center shadow-card hover:bg-primary/10 hover:border-primary/40 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-smooth cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  {number}
                </span>
                <span className="font-display text-xs sm:text-sm font-semibold text-foreground leading-snug line-clamp-2">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // — Question list view —
  const groups = groupByMarks(questions);

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <div className="bg-card border-b border-border shadow-card">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <button
            type="button"
            onClick={() => setSelectedChapter(null)}
            data-ocid="back-to-chapters"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("studyAllChapters")}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-primary font-display font-bold text-sm">
                {selectedChapter.number}
              </span>
            </div>
            <div>
              <h1 className="font-display text-lg sm:text-2xl font-semibold text-foreground leading-tight">
                {t("studyChapterLabel")} {selectedChapter.number}
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 sm:line-clamp-none">
                {selectedChapter.label}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Questions list */}
      <main
        className="max-w-3xl mx-auto px-4 sm:px-6 py-8"
        data-ocid="questions-list"
      >
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }, (_, i) => `skeleton-${i}`).map((key) => (
              <Skeleton key={key} className="h-28 w-full rounded-xl" />
            ))}
          </div>
        ) : questions.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center gap-3 py-20 text-center"
            data-ocid="questions-empty-state"
          >
            <BookOpen className="w-10 h-10 text-muted-foreground/40" />
            <p className="font-display text-base font-semibold text-foreground">
              {t("studyQuestionsEmpty")}
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t("studyQuestionsEmptyBody")}
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {groups.map(({ marks, items }) => (
              <section key={marks}>
                {/* Section header */}
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span
                    className={`w-1.5 h-6 rounded-full inline-block shrink-0 ${SECTION_BAR_COLORS[marks] ?? "bg-primary"}`}
                    aria-hidden="true"
                  />
                  <SectionHeadingBadge marks={marks} />
                  <span className="text-xs text-muted-foreground font-body">
                    ({items.length}{" "}
                    {items.length === 1
                      ? t("studyQuestionCount_one")
                      : t("studyQuestionCount_other")}
                    )
                  </span>
                </div>
                <div className="space-y-4">
                  {items.map((q, idx) => (
                    <QuestionItem key={q.id} q={q} idx={idx} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
