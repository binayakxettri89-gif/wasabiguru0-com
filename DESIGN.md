# Design Brief

## Overview
CBSE Class 12 Economics model question platform. Calm, focused, educational interface for students to study and practice exam questions. Light blue + white + charcoal aesthetic. Clarity and approachability over decoration.

## Color Palette
| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| Background | 0.99 0.01 200 | 0.145 0.02 240 | Soft blue-white tint, reduces eye strain |
| Foreground | 0.18 0.04 260 | 0.92 0.02 0 | Deep charcoal, readable |
| Primary | 0.55 0.18 250 | 0.68 0.15 250 | Sky blue for CTAs, navigation |
| Accent | 0.58 0.22 250 | 0.68 0.18 250 | Brighter blue for question left border, highlights |
| Success | 0.65 0.22 40 | 0.65 0.22 40 | Green for correct quiz answers |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Red for incorrect answers |
| Muted | 0.88 0.02 0 | 0.22 0.01 0 | Section breaks, muted text |

## Typography
- Display: General Sans (bold for chapter titles, subtitles)
- Body: DM Sans (questions, explanations, interactive text)
- Mono: System monospace (for formulas, if needed)

## Structural Zones
| Zone | Treatment | Purpose |
| --- | --- | --- |
| Header | bg-primary, text-white, no shadow | Calm presence, clear navigation |
| Main Content | bg-background with 24px padding | White breathing room |
| Cards | bg-card, shadow-card, border-left-accent (4px blue) | Question/chapter containers, visual hierarchy |
| Sections | bg-secondary on alternating rows | Rhythm, visual break |
| Quiz Result | Color-coded: bg-success/destructive, score prominent | Clear feedback |
| Footer | bg-muted, subtle text | Visual closure |

## Spacing & Rhythm
- Base: 24px (sections, card padding)
- Compact: 16px (inner card spacing, text margins)
- Tight: 8px (between elements within card)
- Border-radius: 8px (approachable, professional)

## Component Patterns
- Buttons: Primary (bg-primary, text-white), Secondary (bg-secondary, text-foreground), Outline (border-primary, text-primary)
- Question Card: bg-card, border-left-accent, shadow-card, question title (bold), question text (body), answer toggle
- Chapter Card: bg-secondary, title, question count, link to study mode
- Quiz Result: Color strip (success/error), score display (large, bold), percentage, next action button

## Motion
- Smooth transitions on interactive elements: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- No entrance animations — focus on instant feedback
- Hover states: 10% lightness shift on buttons

## Differentiation
Structured educational interface: clear question separation, color-coded feedback, generous whitespace. No decoration — every design choice serves clarity.

## Constraints
- Responsive: desktop-first, scale down to tablet
- Accessibility: AA+ contrast maintained in light/dark modes
- Student-focused: anxiety-reducing design, clear instructions, confident interactions
