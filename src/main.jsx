import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter: 주소(URL)에 따라 다른 페이지를 보여주게 해 줌 */}
    <BrowserRouter>
      {/* ToastProvider: 어느 페이지에서든 알림을 띄울 수 있게 해 주는 전역 상태 */}
      <ToastProvider>
        {/* AuthProvider: 로그인한 사용자 정보를 전역으로 공유 */}
        <AuthProvider>
          <App />
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>
);
