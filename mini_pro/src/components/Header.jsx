import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export default function Header({ loading }) {
  const { isDark, setIsDark } = useContext(ThemeContext);
  return (
    <header className="header">
      <div className="logo"><h1>암호화폐 대시보드</h1></div>
      <div className="header-controls">
        <span className={`status ${loading ? 'loading' : 'done'}`}>{loading ? '갱신 중...' : '업데이트 완료'}</span>
        <button className="dark-mode-btn" onClick={() => setIsDark(!isDark)}>{isDark ? '☀️ 라이트' : '🌙 다크'}</button>
      </div>
    </header>
  );
}