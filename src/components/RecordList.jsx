import { useState } from 'react';

export default function RecordList({ records, onDeleteRecord }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'book' | 'movie'

  const sortedRecords = [...records].sort((a, b) => {
    if (a.date !== b.date) {
      return b.date.localeCompare(a.date);
    }
    // 날짜가 같으면 최신 생성(id가 큰 것) 순
    return b.id.localeCompare(a.id);
  });

  const filteredRecords = sortedRecords.filter((record) => {
    if (filter === 'all') return true;
    return record.type === filter;
  });

  const handleDelete = (id) => {
    if (window.confirm('삭제하시겠습니까?')) {
      onDeleteRecord(id);
    }
  };

  return (
    <div className="record-list-container">
      {/* 필터 탭 */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          전체
        </button>
        <button
          className={`filter-tab ${filter === 'book' ? 'active' : ''}`}
          onClick={() => setFilter('book')}
        >
          책만
        </button>
        <button
          className={`filter-tab ${filter === 'movie' ? 'active' : ''}`}
          onClick={() => setFilter('movie')}
        >
          영화만
        </button>
      </div>

      {/* 기록 목록 */}
      {filteredRecords.length === 0 ? (
        <div className="empty-state">
          <p>아직 기록이 없어요.</p>
          <span>작품을 감상한 후 첫 기록을 남겨보세요.</span>
        </div>
      ) : (
        <div className="record-list">
          {filteredRecords.map((record) => (
            <div key={record.id} className={`record-card ${record.type}`}>
              {/* 좌측 구분 포인트 바 */}
              <div className={`card-accent-bar ${record.type}-bar`} />
              
              <div className="card-body">
                <div className="card-header">
                  <span className={`type-badge ${record.type}-badge`}>
                    {record.type === 'book' ? '책' : '영화'}
                  </span>
                  <span className="record-date">{record.date}</span>
                </div>
                <h3 className="record-title">{record.title}</h3>
                <p className="record-review">“{record.review}”</p>
              </div>

              <button
                className="delete-button"
                onClick={() => handleDelete(record.id)}
                aria-label="기록 삭제"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
