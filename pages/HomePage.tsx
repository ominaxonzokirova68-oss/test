
import React, { useState } from 'react';
import { useTestContext } from '../context/TestContext';
import { Link } from 'react-router-dom';
import { Test } from '../types';

const ShareModal: React.FC<{ link: string; onClose: () => void }> = ({ link, onClose }) => {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(link).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Testni Ulashish</h3>
                <p className="text-sm text-gray-600 mb-2">Ushbu havolani o'quvchilaringizga yuboring:</p>
                <div className="flex items-center space-x-2 bg-gray-100 p-2 rounded-lg">
                    <input type="text" readOnly value={link} className="flex-grow bg-transparent text-gray-700 outline-none"/>
                    <button onClick={copyToClipboard} className={`px-3 py-1 rounded text-white text-sm font-semibold ${copied ? 'bg-green-500' : 'bg-primary-600 hover:bg-primary-700'}`}>
                        {copied ? 'Nusxalandi!' : 'Nusxalash'}
                    </button>
                </div>
                <div className="mt-6 text-right">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Yopish</button>
                </div>
            </div>
        </div>
    );
};


const TestCard: React.FC<{ test: Test, onShare: (link: string) => void }> = ({ test, onShare }) => {
    const { getSubmissionsByTestId } = useTestContext();
    const submissionCount = getSubmissionsByTestId(test.id).length;
    const shareLink = `${window.location.origin}${window.location.pathname}#/test/${test.id}`;

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 truncate">{test.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{new Date(test.createdAt).toLocaleDateString()}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                    <span><strong className="font-semibold">{test.questions.length}</strong> savol</span>
                    <span><strong className="font-semibold">{submissionCount}</strong> yechim</span>
                </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 flex items-center justify-end space-x-3">
                <button onClick={() => onShare(shareLink)} className="text-sm font-semibold text-primary-600 hover:text-primary-800">Ulashish</button>
                <Link to={`/results/${test.id}`} className="text-sm font-semibold text-white bg-primary-600 px-4 py-2 rounded-lg hover:bg-primary-700">Natijalar</Link>
            </div>
        </div>
    );
};


const HomePage: React.FC = () => {
  const { tests, loading } = useTestContext();
  const [shareLink, setShareLink] = useState<string | null>(null);

  const sortedTests = [...tests].sort((a, b) => b.createdAt - a.createdAt);

  if (loading) {
    return <div className="text-center text-gray-500">Yuklanmoqda...</div>;
  }
  
  return (
    <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Testlarim Paneli</h1>
        {tests.length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">Hali testlar mavjud emas</h3>
                <p className="mt-1 text-sm text-gray-500">Boshlash uchun yangi test yarating.</p>
                <div className="mt-6">
                    <Link to="/create" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                        Yangi Test Yaratish
                    </Link>
                </div>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedTests.map(test => (
                    <TestCard key={test.id} test={test} onShare={setShareLink} />
                ))}
            </div>
        )}
        {shareLink && <ShareModal link={shareLink} onClose={() => setShareLink(null)} />}
    </div>
  );
};

export default HomePage;
