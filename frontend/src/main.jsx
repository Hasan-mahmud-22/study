import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import QuizPage from './features/tests/QuizPage.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/mock-test" replace />} />
        <Route path="/mock-test" element={<QuizPage />} />
        <Route path="*" element={<Navigate to="/mock-test" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
