
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTestContext } from '../context/TestContext';
import { Question, QuestionType, Test } from '../types';

const QuestionEditor: React.FC<{ question: Question; onUpdate: (q: Question) => void; onRemove: () => void; index: number }> = ({ question, onUpdate, onRemove, index }) => {
    
    const handleOptionChange = (optIndex: number, value: string) => {
        const newOptions = [...question.options];
        newOptions[optIndex] = value;
        onUpdate({ ...question, options: newOptions });
    };

    const handleCorrectChange = (option: string) => {
        if (question.type === QuestionType.SINGLE || question.type === QuestionType.OPEN) {
            onUpdate({ ...question, correct: [option] });
        } else {
            const newCorrect = question.correct.includes(option)
                ? question.correct.filter(c => c !== option)
                : [...question.correct, option];
            onUpdate({ ...question, correct: newCorrect });
        }
    };
    
    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 mt-4">
            <div className="flex justify-between items-start">
                <h4 className="text-lg font-semibold text-gray-700 mb-4">Savol #{index + 1}</h4>
                <button onClick={onRemove} className="text-red-500 hover:text-red-700 font-semibold">O'chirish</button>
            </div>
            
            <textarea
                value={question.question}
                onChange={e => onUpdate({ ...question, question: e.target.value })}
                placeholder="Savol matnini kiriting..."
                className="w-full p-2 border border-gray-300 rounded-md"
                rows={3}
            />

            <select
                value={question.type}
                onChange={e => onUpdate({ ...question, type: e.target.value as QuestionType, options: [], correct: [] })}
                className="mt-4 w-full p-2 border border-gray-300 rounded-md"
            >
                <option value={QuestionType.SINGLE}>Bitta tanlov</option>
                <option value={QuestionType.MULTIPLE}>Ko'p tanlov</option>
                <option value={QuestionType.OPEN}>Ochiq savol</option>
            </select>
            
            <div className="mt-4">
                {question.type === QuestionType.OPEN ? (
                     <input
                        type="text"
                        placeholder="To'g'ri javobni kiriting"
                        value={question.correct[0] || ''}
                        onChange={e => handleCorrectChange(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md"
                    />
                ) : (
                    <div className="space-y-3">
                        {question.options.map((opt, i) => (
                            <div key={i} className="flex items-center space-x-2">
                                <input
                                    type={question.type === QuestionType.SINGLE ? 'radio' : 'checkbox'}
                                    name={`correct_${question.id}`}
                                    checked={question.correct.includes(opt)}
                                    onChange={() => handleCorrectChange(opt)}
                                    className="h-5 w-5 text-primary-600 border-gray-300 focus:ring-primary-500"
                                />
                                <input
                                    type="text"
                                    value={opt}
                                    onChange={e => handleOptionChange(i, e.target.value)}
                                    placeholder={`Variant ${i + 1}`}
                                    className="flex-grow p-2 border border-gray-300 rounded-md"
                                />
                                 <button onClick={() => onUpdate({...question, options: question.options.filter((_, idx) => idx !== i)})} className="text-gray-500 hover:text-red-600 p-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                                 </button>
                            </div>
                        ))}
                        <button onClick={() => onUpdate({...question, options: [...question.options, '']})} className="text-sm font-semibold text-primary-600 hover:text-primary-800">
                            + Variant qo'shish
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const CreateTestPage: React.FC = () => {
  const [name, setName] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const { addTest } = useTestContext();
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: Date.now().toString(), type: QuestionType.SINGLE, question: '', options: ['A', 'B'], correct: [] },
    ]);
  };
  
  const updateQuestion = (index: number, updatedQuestion: Question) => {
    const newQuestions = [...questions];
    newQuestions[index] = updatedQuestion;
    setQuestions(newQuestions);
  };
  
  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };
  
  const saveTest = () => {
    if (!name.trim()) {
      alert("Iltimos, test nomini kiriting.");
      return;
    }
    if (questions.length === 0) {
      alert("Iltimos, kamida bitta savol qo'shing.");
      return;
    }

    const newTest: Test = {
      id: Date.now().toString(),
      name,
      questions,
      createdAt: Date.now(),
    };
    addTest(newTest);
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Yangi Test Konstruktori</h1>
            <p className="text-gray-600 mb-6">Test nomini kiriting va savollarni qo'shing.</p>
            
            <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Test Nomi (masalan, '7-sinf Algebra')"
                className="w-full text-xl p-3 border border-gray-300 rounded-md mb-6"
            />
            
            {questions.map((q, i) => (
                <QuestionEditor 
                    key={q.id} 
                    question={q} 
                    onUpdate={(updatedQ) => updateQuestion(i, updatedQ)}
                    onRemove={() => removeQuestion(i)}
                    index={i}
                />
            ))}
            
            <button onClick={addQuestion} className="mt-6 w-full text-center py-3 border-2 border-dashed border-primary-400 text-primary-600 rounded-lg hover:bg-primary-50 transition duration-300 font-semibold">
                + Savol qo'shish
            </button>
        </div>
        
        <div className="mt-6 flex justify-end space-x-4">
            <button onClick={() => navigate('/')} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Bekor qilish</button>
            <button onClick={saveTest} className="px-8 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">Testni Saqlash</button>
        </div>
    </div>
  );
};

export default CreateTestPage;
