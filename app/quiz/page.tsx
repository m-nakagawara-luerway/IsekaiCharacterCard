'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { QUIZ_QUESTIONS, QuizAnswer, diagnoseType, generateResultId } from '@/lib/diagnose';
import { setLastResult } from '@/lib/storage';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { ProgressBar } from '@/components/ProgressBar';
import { ChevronLeft } from 'lucide-react';

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [birthDate, setBirthDate] = useState('');
  const [showBirthDateInput, setShowBirthDateInput] = useState(false);

  const isLastQuestion = currentQuestion === QUIZ_QUESTIONS.length - 1;
  const canGoBack = currentQuestion > 0 || (showBirthDateInput && answers.length > 0);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, { questionIndex: currentQuestion, answer: answerIndex }];
    setAnswers(newAnswers);

    if (isLastQuestion) {
      setShowBirthDateInput(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleBack = () => {
    if (showBirthDateInput) {
      setShowBirthDateInput(false);
      const newAnswers = [...answers];
      newAnswers.pop();
      setAnswers(newAnswers);
    } else if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const newAnswers = [...answers];
      newAnswers.pop();
      setAnswers(newAnswers);
    }
  };

  const handleSubmit = () => {
    if (!birthDate) return;

    const typeId = diagnoseType({ answers, birthDate });
    const resultId = generateResultId();

    setLastResult({ id: resultId, typeId });
    router.push(`/result/free?id=${resultId}&typeId=${typeId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="min-h-screen flex flex-col">
        <header className="p-6">
          {canGoBack && (
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              戻る
            </button>
          )}
        </header>

        <div className="flex-1 flex flex-col justify-center px-6 pb-12">
          <div className="max-w-2xl mx-auto w-full">
            {!showBirthDateInput ? (
              <>
                <div className="mb-8">
                  <ProgressBar current={currentQuestion + 1} total={QUIZ_QUESTIONS.length} />
                </div>

                <div className="bg-white rounded-2xl p-8 mb-8 border border-slate-200 shadow-sm">
                  <h2 className="text-2xl font-bold mb-8 text-center text-slate-900">
                    {QUIZ_QUESTIONS[currentQuestion].question}
                  </h2>

                  <div className="space-y-3">
                    {QUIZ_QUESTIONS[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        className="w-full p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-800 hover:bg-blue-50 transition-all text-left shadow-sm"
                      >
                        <span className="text-base text-slate-700">{option}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="mb-8">
                  <ProgressBar current={QUIZ_QUESTIONS.length} total={QUIZ_QUESTIONS.length} />
                </div>

                <div className="bg-white rounded-2xl p-8 mb-8 border border-slate-200 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4 text-center text-slate-900">
                    最後の質問
                  </h2>
                  <p className="text-slate-600 mb-8 text-center">
                    より精度の高い診断のために、生年月日を教えてください
                  </p>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-700 mb-2">生年月日</label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full p-4 rounded-xl bg-white border border-slate-300 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none text-slate-900"
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <PrimaryButton onClick={handleSubmit} disabled={!birthDate}>
                    診断結果を見る
                  </PrimaryButton>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
