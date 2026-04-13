import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type QuestionId = bigint;
export interface QuizResult {
    id: ResultId;
    total: bigint;
    responses: Array<QuizResponse>;
    createdAt: Timestamp;
    score: bigint;
    chapter: string;
}
export type ResultId = bigint;
export interface Question {
    id: QuestionId;
    marks: bigint;
    explanation: string;
    text: string;
    correctAnswer: string;
    questionType: QuestionType;
    chapter: string;
    options?: Array<string>;
}
export interface QuizResponse {
    userAnswer: string;
    isCorrect: boolean;
    questionId: QuestionId;
}
export enum QuestionType {
    MCQ = "MCQ",
    ShortAnswer = "ShortAnswer",
    LongAnswer = "LongAnswer"
}
export interface backendInterface {
    getQuestions(): Promise<Array<Question>>;
    getQuestionsByChapter(chapter: string): Promise<Array<Question>>;
    getQuizResults(): Promise<Array<QuizResult>>;
    saveQuizResult(chapter: string, score: bigint, total: bigint, responses: Array<[bigint, string, boolean]>): Promise<bigint>;
}
