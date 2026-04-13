import Types "../types/quiz";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type QuizResult = Types.QuizResult;
  public type QuizResponse = Types.QuizResponse;
  public type ResultId = Types.ResultId;

  public func save(
    results : List.List<QuizResult>,
    nextId : Nat,
    chapter : Text,
    score : Nat,
    total : Nat,
    responses : [(Nat, Text, Bool)],
  ) : ResultId {
    let mappedResponses : [QuizResponse] = responses.map<(Nat, Text, Bool), QuizResponse>(
      func((questionId, userAnswer, isCorrect)) {
        { questionId; userAnswer; isCorrect };
      }
    );
    let result : QuizResult = {
      id = nextId;
      chapter;
      score;
      total;
      responses = mappedResponses;
      createdAt = Time.now();
    };
    results.add(result);
    nextId;
  };

  public func getAll(results : List.List<QuizResult>) : [QuizResult] {
    results.toArray();
  };
};
