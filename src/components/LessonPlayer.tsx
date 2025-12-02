'use client';

import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface LessonPlayerProps {
  content: {
    type: 'video' | 'text' | 'quiz';
    data: any;
    title: string;
  };
}

export default function LessonPlayer({ content }: LessonPlayerProps) {
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleQuizAnswer = (questionIndex: number, optionIndex: number) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const renderContent = () => {
    switch (content.type) {
      case 'video':
        return (
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎥</div>
                <p className="text-white">Vidéo: {content.title}</p>
                <p className="text-gray-400 mt-2">
                  Durée: {content.data.duration} secondes
                </p>
                <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Lire la vidéo
                </button>
              </div>
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="prose prose-lg max-w-none">
            <div 
              className="p-6 bg-gray-50 rounded-lg"
              dangerouslySetInnerHTML={{ __html: content.data.body }}
            />
          </div>
        );

      case 'quiz':
        return (
          <div className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                Répondez aux questions suivantes pour tester vos connaissances.
              </p>
            </div>
            
            {content.data.questions.map((question: any, questionIndex: number) => (
              <div key={questionIndex} className="border rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Question {questionIndex + 1}: {question.questionText}
                </h3>
                
                <div className="space-y-3">
                  {question.options.map((option: any, optionIndex: number) => (
                    <div
                      key={optionIndex}
                      onClick={() => handleQuizAnswer(questionIndex, optionIndex)}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        quizAnswers[questionIndex] === optionIndex
                          ? option.isCorrect
                            ? 'border-green-500 bg-green-50'
                            : 'border-red-500 bg-red-50'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-6 h-6 rounded-full border mr-3 flex items-center justify-center ${
                          quizAnswers[questionIndex] === optionIndex
                            ? option.isCorrect
                              ? 'border-green-500 text-green-500'
                              : 'border-red-500 text-red-500'
                            : 'border-gray-300'
                        }`}>
                          {quizAnswers[questionIndex] === optionIndex && (
                            option.isCorrect ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <XCircle className="w-4 h-4" />
                            )
                          )}
                        </div>
                        <span className="flex-1">{option.text}</span>
                        {quizAnswers[questionIndex] === optionIndex && option.isCorrect && (
                          <span className="text-green-600 text-sm font-medium ml-2">
                            Correct!
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                {quizAnswers[questionIndex] !== undefined && (
                  <div className={`mt-4 p-3 rounded-md text-sm ${
                    question.options[quizAnswers[questionIndex]]?.isCorrect
                      ? 'bg-green-50 text-green-800'
                      : 'bg-red-50 text-red-800'
                  }`}>
                    {question.options[quizAnswers[questionIndex]]?.isCorrect
                      ? '✅ Excellente réponse! Vous avez bien compris le concept.'
                      : '⚠️ Réponse incorrecte. Revoyez le matériel et réessayez.'}
                  </div>
                )}
              </div>
            ))}
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">
                  Score: {
                    content.data.questions.filter((q: any, i: number) => 
                      q.options[quizAnswers[i]]?.isCorrect
                    ).length
                  } / {content.data.questions.length}
                </span>
                <button
                  onClick={() => setQuizAnswers({})}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Réinitialiser le quiz
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">❓</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Format non pris en charge
            </h3>
            <p className="text-gray-600">
              Ce type de contenu n'est pas encore supporté.
            </p>
          </div>
        );
    }
  };

  return <div className="lesson-player">{renderContent()}</div>;
}