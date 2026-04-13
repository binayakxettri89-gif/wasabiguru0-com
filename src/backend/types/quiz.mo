import Common "common";

module {
  public type QuestionId = Common.QuestionId;
  public type ResultId = Common.ResultId;
  public type Timestamp = Common.Timestamp;

  public type QuizResponse = {
    questionId : QuestionId;
    userAnswer : Text;
    isCorrect : Bool;
  };

  public type QuizResult = {
    id : ResultId;
    chapter : Text;
    score : Nat;
    total : Nat;
    responses : [QuizResponse];
    createdAt : Timestamp;
  };
};
