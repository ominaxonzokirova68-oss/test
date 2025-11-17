
import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { TestProvider } from './context/TestContext';
import HomePage from './pages/HomePage';
import CreateTestPage from './pages/CreateTestPage';
import TakeTestPage from './pages/TakeTestPage';
import ResultsPage from './pages/ResultsPage';

const Header = () => (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary-600 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm5 4a1 1 0 100 2h2a1 1 0 100-2H9zm-1 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            TeacherTestBot
          </Link>
          <Link to="/create" className="bg-primary-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary-700 transition duration-300">
            Yangi Test Yaratish
          </Link>
        </div>
      </nav>
    </header>
  );

function App() {
  return (
    <TestProvider>
      <HashRouter>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/create" element={<CreateTestPage />} />
              <Route path="/test/:testId" element={<TakeTestPage />} />
              <Route path="/results/:testId" element={<ResultsPage />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </TestProvider>
  );
}

export default App;
