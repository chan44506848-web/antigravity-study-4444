import { useState, useEffect } from 'react';
import RecordForm from './components/RecordForm';
import RecordList from './components/RecordList';
import { loadRecords, saveRecords } from './utils/storage';
import './App.css';

export default function App() {
  const [records, setRecords] = useState([]);

  // 앱 로드 시 localStorage에서 데이터 불러오기
  useEffect(() => {
    const data = loadRecords();
    setRecords(data);
  }, []);

  // 기록 추가
  const handleAddRecord = (newRecord) => {
    const updated = [newRecord, ...records];
    setRecords(updated);
    saveRecords(updated);
  };

  // 기록 삭제
  const handleDeleteRecord = (id) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    saveRecords(updated);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">한 줄 기록</h1>
        <p className="app-subtitle">책과 영화, 나만의 감상 다이어리</p>
      </header>

      <main className="app-content">
        <section className="form-section">
          <RecordForm onAddRecord={handleAddRecord} />
        </section>

        <hr className="section-divider" />

        <section className="list-section">
          <RecordList records={records} onDeleteRecord={handleDeleteRecord} />
        </section>
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} 한 줄 기록. All rights reserved.</p>
      </footer>
    </div>
  );
}
