import QuestionTypes "types/questions";
import QuizTypes "types/quiz";
import List "mo:core/List";
import QuestionsApi "mixins/questions-api";
import QuizApi "mixins/quiz-api";
import QuestionsLib "lib/questions";

actor {
  let questions : List.List<QuestionTypes.Question> = QuestionsLib.init();
  let results : List.List<QuizTypes.QuizResult> = List.empty();

  include QuestionsApi(questions);
  include QuizApi(results);
};
