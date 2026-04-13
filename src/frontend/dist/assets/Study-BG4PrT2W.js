import { c as createLucideIcon, j as jsxRuntimeExports, u as useLanguage, r as reactExports, B as BookOpen } from "./index-BL_LL0tV.js";
import { b as useQuestionsByChapter, B as Badge, C as ChevronRight } from "./useQuestions-DYIQwXid.js";
import { c as cn } from "./utils-2v2HxlWs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const CBSE_CHAPTERS = [
  {
    id: "ch1",
    name: "Basic Concepts of Economics and Allocation of Resources",
    questionCount: 0
  },
  { id: "ch2", name: "Market and Revenue Curves", questionCount: 0 },
  { id: "ch3", name: "Cost Curves", questionCount: 0 },
  {
    id: "ch4",
    name: "Theory of Price and Output Determination",
    questionCount: 0
  },
  {
    id: "ch5",
    name: "Price Determination of Factors of Production",
    questionCount: 0
  },
  { id: "ch6", name: "Banking and Monetary Policy", questionCount: 0 },
  { id: "ch7", name: "Government Finance", questionCount: 0 },
  { id: "ch8", name: "International Trade", questionCount: 0 },
  {
    id: "ch9",
    name: "Poverty, Inequality, Unemployment and Human Resources",
    questionCount: 0
  },
  {
    id: "ch10",
    name: "Foreign Trade and Foreign Employment of Nepal",
    questionCount: 0
  },
  { id: "ch11", name: "Development Planning in Nepal", questionCount: 0 },
  { id: "ch12", name: "Sustainable Development", questionCount: 0 },
  {
    id: "ch13",
    name: "Review of Basic Subject Matter of Statistics",
    questionCount: 0
  },
  { id: "ch14", name: "Data Collection", questionCount: 0 },
  { id: "ch15", name: "Measures of Dispersion", questionCount: 0 },
  { id: "ch16", name: "Index Number", questionCount: 0 }
];
const QUESTION_TYPE_COLORS = {
  MCQ: "bg-primary/10 text-primary border-primary/20",
  ShortAnswer: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  LongAnswer: "bg-chart-1/10 text-chart-1 border-chart-1/20"
};
const CHAPTERS = CBSE_CHAPTERS.map((ch, i) => ({
  number: i + 1,
  label: ch.name
}));
function useSectionHeading(marks) {
  const { t } = useLanguage();
  if (marks === 1) return t("sectionVeryShort");
  if (marks === 5) return t("sectionShort");
  if (marks === 8) return t("sectionLong");
  return `${marks} ${t("sectionOther")}`;
}
function groupByMarks(questions) {
  const map = /* @__PURE__ */ new Map();
  for (const q of questions) {
    const bucket = map.get(q.marks);
    if (bucket) bucket.push(q);
    else map.set(q.marks, [q]);
  }
  return Array.from(map.entries()).map(([marks, items]) => ({ marks, items }));
}
const SECTION_COLORS = {
  1: "bg-chart-2/10 text-chart-2 border-chart-2/30",
  5: "bg-primary/10 text-primary border-primary/30",
  8: "bg-chart-1/10 text-chart-1 border-chart-1/30"
};
const SECTION_BAR_COLORS = {
  1: "bg-chart-2",
  5: "bg-primary",
  8: "bg-chart-1"
};
function SectionHeadingBadge({ marks }) {
  const heading = useSectionHeading(marks);
  const colorClass = SECTION_COLORS[marks] ?? "bg-secondary text-secondary-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold tracking-wide ${colorClass}`,
      children: heading
    }
  );
}
function QuestionItem({ q, idx }) {
  const { t } = useLanguage();
  const typeColorClass = QUESTION_TYPE_COLORS[q.questionType];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `question-card-${q.id}`,
      className: "rounded-xl border border-border bg-card shadow-card p-4 sm:p-5 flex flex-col gap-3 border-l-4 border-l-primary/30",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-7 rounded-full bg-primary/10 text-primary font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5", children: idx + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-2 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: `text-xs ${typeColorClass}`, children: [
              q.marks,
              " ",
              q.marks === 1 ? t("qcMark") : t("qcMarks")
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm sm:text-base text-foreground leading-relaxed", children: q.text })
          ] })
        ] }),
        q.options && q.options.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-10 grid grid-cols-1 sm:grid-cols-2 gap-1.5", children: q.options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `text-xs rounded-lg border px-3 py-2 font-body ${opt === q.correctAnswer ? "border-primary/40 bg-primary/5 text-primary font-semibold" : "border-border bg-muted/30 text-muted-foreground"}`,
            children: [
              String.fromCharCode(65 + q.options.indexOf(opt)),
              ". ",
              opt
            ]
          },
          opt
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "ml-10 group/details", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "summary",
            {
              className: "cursor-pointer text-xs font-semibold text-primary flex items-center gap-1 select-none list-none",
              "data-ocid": `question-answer-toggle-${q.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 transition-transform group-open/details:rotate-90" }),
                t("qcViewAnswer")
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary/5 border border-primary/20 px-3 py-2.5 text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-primary", children: [
                t("qcAnswer"),
                ":",
                " "
              ] }),
              q.correctAnswer
            ] }),
            q.explanation && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 border border-border px-3 py-2.5 text-muted-foreground leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                t("qcExplanation"),
                ":",
                " "
              ] }),
              q.explanation
            ] })
          ] })
        ] })
      ]
    }
  );
}
function StudyPage() {
  const { t } = useLanguage();
  const [selectedChapter, setSelectedChapter] = reactExports.useState(null);
  const { data: questions = [], isLoading } = useQuestionsByChapter(
    (selectedChapter == null ? void 0 : selectedChapter.label) ?? null
  );
  if (!selectedChapter) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary", "aria-hidden": "true" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl sm:text-2xl font-semibold text-foreground leading-tight", children: t("studyPageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: t("studyPageSub") })
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-base sm:text-lg font-semibold text-foreground mb-6 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-1 h-5 rounded-full bg-primary inline-block",
              "aria-hidden": "true"
            }
          ),
          t("studySelectChapter")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
            "data-ocid": "chapters-grid",
            children: CHAPTERS.map(({ number, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSelectedChapter({ number, label }),
                "data-ocid": `chapter-card-${number}`,
                className: "group flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 sm:px-4 py-5 sm:py-6 text-center shadow-card hover:bg-primary/10 hover:border-primary/40 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-smooth cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm group-hover:bg-primary group-hover:text-primary-foreground transition-smooth", children: number }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xs sm:text-sm font-semibold text-foreground leading-snug line-clamp-2", children: label })
                ]
              },
              number
            ))
          }
        )
      ] })
    ] });
  }
  const groups = groupByMarks(questions);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setSelectedChapter(null),
          "data-ocid": "back-to-chapters",
          className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            t("studyAllChapters")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-display font-bold text-sm", children: selectedChapter.number }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-lg sm:text-2xl font-semibold text-foreground leading-tight", children: [
            t("studyChapterLabel"),
            " ",
            selectedChapter.number
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2 sm:line-clamp-none", children: selectedChapter.label })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "main",
      {
        className: "max-w-3xl mx-auto px-4 sm:px-6 py-8",
        "data-ocid": "questions-list",
        children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: Array.from({ length: 4 }, (_, i) => `skeleton-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-xl" }, key)) }) : questions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center gap-3 py-20 text-center",
            "data-ocid": "questions-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-foreground", children: t("studyQuestionsEmpty") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: t("studyQuestionsEmptyBody") })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10", children: groups.map(({ marks, items }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `w-1.5 h-6 rounded-full inline-block shrink-0 ${SECTION_BAR_COLORS[marks] ?? "bg-primary"}`,
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeadingBadge, { marks }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body", children: [
              "(",
              items.length,
              " ",
              items.length === 1 ? t("studyQuestionCount_one") : t("studyQuestionCount_other"),
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: items.map((q, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(QuestionItem, { q, idx }, q.id)) })
        ] }, marks)) })
      }
    )
  ] });
}
export {
  StudyPage
};
