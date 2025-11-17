
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { Test, StudentAnswer } from '../types';

interface TestContextType {
  tests: Test[];
  submissions: StudentAnswer[];
  addTest: (test: Test) => void;
  getTestById: (id: string) => Test | undefined;
  addSubmission: (submission: StudentAnswer) => void;
  getSubmissionsByTestId: (testId: string) => StudentAnswer[];
  loading: boolean;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export const TestProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tests, setTests] = useState<Test[]>([]);
  const [submissions, setSubmissions] = useState<StudentAnswer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const storedTests = localStorage.getItem('tests');
      const storedSubmissions = localStorage.getItem('submissions');
      if (storedTests) {
        setTests(JSON.parse(storedTests));
      }
      if (storedSubmissions) {
        setSubmissions(JSON.parse(storedSubmissions));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if(!loading) {
        localStorage.setItem('tests', JSON.stringify(tests));
    }
  }, [tests, loading]);

  useEffect(() => {
    if(!loading) {
        localStorage.setItem('submissions', JSON.stringify(submissions));
    }
  }, [submissions, loading]);

  const addTest = (test: Test) => {
    setTests(prevTests => [...prevTests, test]);
  };

  const getTestById = (id: string): Test | undefined => {
    return tests.find(test => test.id === id);
  };

  const addSubmission = (submission: StudentAnswer) => {
    setSubmissions(prevSubmissions => [...prevSubmissions, submission]);
  };

  const getSubmissionsByTestId = (testId: string): StudentAnswer[] => {
    return submissions.filter(sub => sub.testId === testId);
  };

  return (
    <TestContext.Provider value={{ tests, submissions, addTest, getTestById, addSubmission, getSubmissionsByTestId, loading }}>
      {children}
    </TestContext.Provider>
  );
};

export const useTestContext = () => {
  const context = useContext(TestContext);
  if (context === undefined) {
    throw new Error('useTestContext must be used within a TestProvider');
  }
  return context;
};
