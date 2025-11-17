
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTestContext } from '../context/TestContext';
import { Question, QuestionType, StudentAnswer } from '../types';

const TakeTestPage: React.FC = () => {
  const { testId } = useParams<{ testId: string }>();
  const { getTestById, addSubmission } = useTestContext();
  const navigate = useNavigate();
  
  const [test, setTest] = useState<any>(null);
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<{ [key: string]: string | string[] }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (testId) {
      const foundTest = getTestById(testId);
      if (foundTest) {
        setTest(foundTest);
        // Shuffle questions
        const shuffledQuestions = [...foundTest.questions].sort(() => Math.random() - 0.5);
        setTest({ ...foundTest, questions: shuffledQuestions });
      }
    }
  }, [testId, getTestById]);

  const handleAnswerChange = (questionId: string, questionType: QuestionType, value: string) => {
    if (questionType === QuestionType.MULTIPLE) {
        const currentAnswers = (answers[questionId] as string[] || []);
        const newAnswers = currentAnswers.includes(value)
            ? currentAnswers.filter(ans => ans !== value)
            : [...currentAnswers, value];
        setAnswers(prev => ({ ...prev, [questionId]: newAnswers }));
    } else {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      alert("Iltimos, ismingizni kiriting.");
      return;
    }
    const newSubmission: StudentAnswer = {
        id: Date.now().toString(),
        testId: test.id,
        studentName,
        answers,
        submittedAt: Date.now()
    };
    addSubmission(newSubmission);
    setSubmitted(true);
  };

  if (!test) {
    return <div className="text-center p-10">Test topilmadi yoki yuklanmoqda...</div>;
  }
  
  if (submitted) {
      return (
          <div className="text-center p-10 bg-white shadow-lg rounded-lg max-w-lg mx-auto">
              <h1 className="text-3xl font-bold text-green-600">Rahmat!</h1>
              <p className="mt-4 text-lg text-gray-700">Test muvaffaqiyatli topshirildi. Natijalarni o'qituvchingizdan bilib olasiz.</p>
              <button onClick={() => navigate('/')} className="mt-8 px-6 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">Bosh Sahifaga</button>
          </div>
      );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800">{test.name}</h1>
        <p className="text-gray-600 mt-2 mb-6">Testni yechish uchun ismingizni kiriting va barcha savollarga javob bering.</p>
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={studentName}
                onChange={e => setStudentName(e.target.value)}
                placeholder="Ismingizni kiriting..."
                className="w-full p-3 border border-gray-300 rounded-md mb-8 text-lg"
                required
            />

            {test.questions.map((q: Question, index: number) => (
                <div key={q.id} className="mb-8 border-t border-gray-200 pt-6">
                    <p className="font-semibold text-lg text-gray-800 mb-4">{index + 1}. {q.question}</p>
                    <div className="space-y-3">
                        {q.type === QuestionType.OPEN ? (
                            <input
                                type="text"
                                onChange={e => handleAnswerChange(q.id, q.type, e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md"
                            />
                        ) : (
                            q.options.map((opt, i) => (
                                <label key={i} className="flex items-center p-3 bg-gray-50 rounded-md hover:bg-gray-100 cursor-pointer">
                                    <input
                                        type={q.type === QuestionType.SINGLE ? 'radio' : 'checkbox'}
                                        name={q.id}
                                        value={opt}
                                        onChange={() => handleAnswerChange(q.id, q.type, opt)}
                                        className="h-5 w-5 text-primary-600 border-gray-300 focus:ring-primary-500"
                                    />
                                    <span className="ml-3 text-gray-700">{opt}</span>
                                </label>
                            ))
                        )}
                    </div>
                </div>
            ))}
            
            <button type="submit" className="w-full py-3 mt-4 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 text-lg">
                Testni Yakunlash
            </button>
        </form>
      </div>
    </div>
  );
};

export default TakeTestPage;
