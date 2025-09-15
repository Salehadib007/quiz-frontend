export const calculateScore = (questions, answers) => {
  let score = 0;
  let correctAnswers = 0;
  let wrongAnswers = 0;

  questions.forEach((question, index) => {
    const userAnswer = answers[index];

    if (userAnswer === undefined) {
      // Not answered, no points
      return;
    }

    if (userAnswer === question.correctOption) {
      // Correct answer: +1 point
      score += 1;
      correctAnswers += 1;
    } else {
      // Wrong answer: -1 point + additional -0.25 negative marking
      score -= 1.25;
      wrongAnswers += 1;
    }
  });

  return {
    score: Math.max(0, score), // Ensure score doesn't go below 0
    correctAnswers,
    wrongAnswers,
    unanswered: questions.length - (correctAnswers + wrongAnswers),
  };
};
