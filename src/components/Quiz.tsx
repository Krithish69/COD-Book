import { useState } from 'react';
import { QuizQuestion } from '../types/ebook';

interface QuizProps {
  questions: QuizQuestion[];
}

export default function Quiz({ questions }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setShowExplanation(true);
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-xl border-2 border-green-200 dark:border-green-900 my-4">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 text-center">Quiz Complete!</h3>
        <div className="text-center space-y-4">
          <div className="text-6xl font-bold text-green-600 dark:text-green-400">{percentage}%</div>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            You scored {score} out of {questions.length}
          </p>
          <div className="flex justify-center">
            {percentage >= 80 ? (
              <div className="text-4xl">🌟</div>
            ) : percentage >= 60 ? (
              <div className="text-4xl">👍</div>
            ) : (
              <div className="text-4xl">📚</div>
            )}
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            {percentage >= 80
              ? 'Excellent work! You have mastered this topic.'
              : percentage >= 60
              ? 'Good job! Review the material to improve further.'
              : 'Keep studying! Practice makes perfect.'}
          </p>
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border-2 border-amber-200 dark:border-amber-900 my-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Question {currentQuestion + 1} of {questions.length}
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Score: {score}/{questions.length}
        </div>
      </div>

      <div className="mb-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        />
      </div>

      <p className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-6">{question.question}</p>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrectOption = index === question.correctAnswer;

          let buttonClass = 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-amber-400';

          if (showExplanation) {
            if (isCorrectOption) {
              buttonClass = 'bg-green-100 dark:bg-green-900 border-green-500 dark:border-green-400';
            } else if (isSelected && !isCorrect) {
              buttonClass = 'bg-red-100 dark:bg-red-900 border-red-500 dark:border-red-400';
            }
          } else if (isSelected) {
            buttonClass = 'bg-amber-100 dark:bg-amber-900 border-amber-500 dark:border-amber-400';
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={showExplanation}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${buttonClass} ${
                !showExplanation ? 'hover:scale-102 active:scale-98' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    showExplanation && isCorrectOption
                      ? 'bg-green-500 text-white'
                      : showExplanation && isSelected && !isCorrect
                      ? 'bg-red-500 text-white'
                      : isSelected
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="text-gray-800 dark:text-gray-100">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <div
          className={`mt-6 p-4 rounded-lg border-2 ${
            isCorrect
              ? 'bg-green-50 dark:bg-green-900/30 border-green-300 dark:border-green-700'
              : 'bg-red-50 dark:bg-red-900/30 border-red-300 dark:border-red-700'
          }`}
        >
          <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </p>
          <p className="text-gray-700 dark:text-gray-300">{question.explanation}</p>
        </div>
      )}

      <div className="mt-6 flex justify-end gap-3">
        {!showExplanation ? (
          <button
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'}
          </button>
        )}
      </div>
    </div>
  );
}
