import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useChapters, useQuestions } from "@/hooks/useQuestions";
import type { QuestionType } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Brain,
  ChevronRight,
  FileText,
  TrendingUp,
} from "lucide-react";

export function HomePage() {
  const { t } = useLanguage();
  const { data: questions = [] } = useQuestions();
  const { chapters } = useChapters();

  const stats = [
    { labelKey: "statChapters" as const, value: "16" },
    { labelKey: "statQuestions" as const, value: `${questions.length}+` },
    { labelKey: "statTypes" as const, value: "3" },
    { labelKey: "statMarks" as const, value: "1–8" },
  ];

  const features = [
    {
      icon: BookOpen,
      titleKey: "featureStudyTitle" as const,
      descKey: "featureStudyDesc" as const,
      ctaKey: "featureStudyCta" as const,
      href: "/study",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Brain,
      titleKey: "featureQuizTitle" as const,
      descKey: "featureQuizDesc" as const,
      ctaKey: "featureQuizCta" as const,
      href: "/quiz",
      color: "bg-chart-1/10 text-chart-1",
    },
  ];

  const typeCounts = questions.reduce<Record<string, number>>((acc, q) => {
    acc[q.questionType] = (acc[q.questionType] ?? 0) + 1;
    return acc;
  }, {});

  const questionTypes: {
    type: QuestionType;
    labelKey: "qtLabelMCQ" | "qtLabelShort" | "qtLabelLong";
  }[] = [
    { type: "MCQ", labelKey: "qtLabelMCQ" },
    { type: "ShortAnswer", labelKey: "qtLabelShort" },
    { type: "LongAnswer", labelKey: "qtLabelLong" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-card border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-14 sm:py-20 text-center">
          <Badge
            variant="secondary"
            className="mb-4 text-xs font-medium px-3 py-1"
          >
            {t("heroBadge")}
          </Badge>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-foreground leading-tight mb-4 tracking-tight">
            {t("heroHeadline")}
            <br />
            <span className="text-primary">{t("heroHeadlineSub")}</span>
          </h1>
          <p className="font-body text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            {t("heroBody")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/study">
              <Button
                size="lg"
                className="gap-2 w-full sm:w-auto"
                data-ocid="hero-study-cta"
              >
                <BookOpen className="w-4 h-4" />
                {t("heroBrowse")}
              </Button>
            </Link>
            <Link to="/quiz">
              <Button
                variant="outline"
                size="lg"
                className="gap-2 w-full sm:w-auto"
                data-ocid="hero-quiz-cta"
              >
                <Brain className="w-4 h-4" />
                {t("heroQuiz")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-primary/5 border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.labelKey} className="text-center">
                <div className="font-display font-bold text-2xl text-primary">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-body mt-0.5">
                  {t(stat.labelKey)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-14">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="font-display font-semibold text-xl sm:text-2xl text-foreground text-center mb-8">
            {t("featuresSectionTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {features.map((f) => (
              <Card
                key={f.titleKey}
                className="border-border shadow-card hover:shadow-elevated transition-smooth group"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-10 h-10 rounded-lg ${f.color} flex items-center justify-center mb-4`}
                  >
                    <f.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                    {t(f.titleKey)}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">
                    {t(f.descKey)}
                  </p>
                  <Link to={f.href}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1.5 px-0 hover:px-2 transition-smooth"
                      data-ocid={`feature-${f.titleKey}-cta`}
                    >
                      {t(f.ctaKey)}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Question types */}
      <section className="bg-muted/30 border-y border-border py-14">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="font-display font-semibold text-xl sm:text-2xl text-foreground text-center mb-2">
            {t("qtSectionTitle")}
          </h2>
          <p className="text-center text-muted-foreground font-body text-sm mb-8">
            {t("qtSectionSub")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {questionTypes.map(({ type, labelKey }) => (
              <Card
                key={type}
                className="border-border text-center shadow-card"
              >
                <CardContent className="p-5">
                  <div className="font-display font-semibold text-foreground mb-1">
                    {t(labelKey)}
                  </div>
                  <div className="text-3xl font-bold text-primary my-2">
                    {typeCounts[type] ?? 0}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t("qtAvailable")}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="bg-background py-14">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-foreground">
              {t("chaptersTitle")}
            </h2>
            <Link to="/study">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                data-ocid="view-all-chapters"
              >
                {t("chaptersViewAll")} <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {chapters.slice(0, 6).map((chapter) => (
              <Link key={chapter} to="/study" data-ocid="chapter-link">
                <div className="flex items-center gap-3 p-3.5 rounded-lg border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-smooth group">
                  <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-sm font-body text-foreground line-clamp-1 min-w-0 group-hover:text-primary transition-smooth">
                    {chapter}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          {chapters.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">
              <TrendingUp className="w-8 h-8 mx-auto mb-3 opacity-30" />
              <p className="text-sm">{t("chaptersLoading")}</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-primary py-12">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <Award className="w-8 h-8 text-primary-foreground/80 mx-auto mb-3" />
          <h2 className="font-display font-bold text-xl sm:text-2xl text-primary-foreground mb-2">
            {t("ctaTitle")}
          </h2>
          <p className="font-body text-primary-foreground/80 text-sm mb-6 max-w-md mx-auto">
            {t("ctaBody")}
          </p>
          <Link to="/quiz">
            <Button
              variant="secondary"
              size="lg"
              className="gap-2"
              data-ocid="bottom-quiz-cta"
            >
              <Brain className="w-4 h-4" />
              {t("ctaButton")}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
