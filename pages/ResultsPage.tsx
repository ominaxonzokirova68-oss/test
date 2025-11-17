
import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTestContext } from '../context/TestContext';
import { QuestionType, Result, StudentAnswer } from '../types';

const ResultsPage: React.FC = () => {
  const { testId } = useParams<{ testId: string }>();
  const { getTestById, getSubmissionsByTestId } = useTestContext();

  const test = testId ? getTestById(testId) : undefined;
  const submissions = testId ? getSubmissionsByTestId(testId) : [];

  const results: Result[] = useMemo(() => {
    if (!test) return [];

    const calculateScore = (submission: StudentAnswer): number => {
      return test.questions.reduce((score, question) => {
        const studentAnswer = submission.answers[question.id];
        if (!studentAnswer) return score;

        if (question.type === QuestionType.OPEN) {
          return studentAnswer.toString().toLowerCase() === question.correct[0].toLowerCase() ? score + 1 : score;
        } else if (question.type === QuestionType.SINGLE) {
          return studentAnswer === question.correct[0] ? score + 1 : score;
        } else { // MULTIPLE
          const correctAnswers = question.correct.sort();
          const studentAnswers = Array.isArray(studentAnswer) ? studentAnswer.sort() : [studentAnswer].sort();
          return JSON.stringify(correctAnswers) === JSON.stringify(studentAnswers) ? score + 1 : score;
        }
      }, 0);
    };

    return submissions
        .map(sub => {
            const correctCount = calculateScore(sub);
            const totalQuestions = test.questions.length;
            const percentage = totalQuestions > 0 ? ((correctCount / totalQuestions) * 100).toFixed(0) : "0";
            return {
                studentName: sub.studentName,
                correctCount,
                totalQuestions,
                percentage: `${percentage}%`,
                submittedAt: sub.submittedAt
            };
        })
        .sort((a,b) => b.submittedAt - a.submittedAt);

  }, [test, submissions]);

  const downloadCSV = () => {
    const header = "ism,to'g'ri_javoblar,jami_savollar,foiz\n";
    const csvContent = results.map(r => `${r.studentName},${r.correctCount},${r.totalQuestions},${r.percentage.replace('%', '')}`).join('\n');
    const blob = new Blob([header + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${test?.name}_results.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!test) {
    return <div className="text-center p-10">Test topilmadi.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">{test.name}</h1>
                <p className="text-gray-600">Test Natijalari</p>
            </div>
            <button onClick={downloadCSV} className="bg-green-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400" disabled={results.length === 0}>
                CSV Yuklab Olish
            </button>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {results.length === 0 ? (
                <div className="text-center p-12">
                    <p className="text-gray-600">Bu test uchun hali yechimlar mavjud emas.</p>
                    <Link to="/" className="mt-4 inline-block text-primary-600 font-semibold hover:underline">Bosh sahifaga qaytish</Link>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">O'quvchi Ismi</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Natija</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Foiz</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Topshirilgan Vaqti</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {results.map((result, index) => (
                                <tr key={index}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{result.studentName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{result.correctCount} / {result.totalQuestions}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div className="flex items-center">
                                            <div className="w-24 bg-gray-200 rounded-full h-2.5 mr-2">
                                                <div className="bg-primary-600 h-2.5 rounded-full" style={{width: result.percentage}}></div>
                                            </div>
                                            <span>{result.percentage}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(result.submittedAt).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    </div>
  );
};

export default ResultsPage;
