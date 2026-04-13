import Common "common";

module {
  public type QuestionId = Common.QuestionId;

  public type QuestionType = {
    #MCQ;
    #ShortAnswer;
    #LongAnswer;
  };

  public type Question = {
    id : QuestionId;
    chapter : Text;
    questionType : QuestionType;
    text : Text;
    options : ?[Text];     // Present for MCQ only
    correctAnswer : Text;
    explanation : Text;
    marks : Nat;
  };
};
