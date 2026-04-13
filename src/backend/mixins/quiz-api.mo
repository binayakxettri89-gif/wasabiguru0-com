import Types "../types/quiz";
import QuizLib "../lib/quiz";
import List "mo:core/List";

mixin (results : List.List<Types.QuizResult>) {
  public func saveQuizResult(
    chapter : Text,
    score : Nat,
    total : Nat,
    responses : [(Nat, Text, Bool)],
  ) : async Nat {
    let nextId = results.size() + 1;
    QuizLib.save(results, nextId, chapter, score, total, responses);
  };

  public query func getQuizResults() : async [Types.QuizResult] {
    QuizLib.getAll(results);
  };
};
