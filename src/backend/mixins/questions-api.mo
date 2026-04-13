import Types "../types/questions";
import QuestionsLib "../lib/questions";
import List "mo:core/List";

mixin (questions : List.List<Types.Question>) {
  public query func getQuestions() : async [Types.Question] {
    QuestionsLib.getAll(questions);
  };

  public query func getQuestionsByChapter(chapter : Text) : async [Types.Question] {
    QuestionsLib.getByChapter(questions, chapter);
  };
};
