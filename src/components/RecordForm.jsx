import { useState } from 'react';

const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function RecordForm({ onAddRecord }) {
  const [type, setType] = useState('book'); // 'book' | 'movie'
  const [title, setTitle] = useState('');
  const [review, setReview] = useState('');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = '제목을 입력해 주세요.';
    }
    if (!review.trim()) {
      newErrors.review = '한 줄 평을 입력해 주세요.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // 검증 성공
    const recordDate = date.trim() || getTodayString();
    
    onAddRecord({
      id: Date.now().toString(),
      type,
      title: title.trim(),
      review: review.trim(),
      date: recordDate,
    });

    // 폼 초기화
    setTitle('');
    setReview('');
    setDate('');
    setErrors({});
  };

  return (
    <form className="record-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group type-toggle-group">
        <label className="group-label">구분</label>
        <div className="type-toggle-buttons">
          <button
            type="button"
            className={`toggle-btn book-btn ${type === 'book' ? 'active' : ''}`}
            onClick={() => setType('book')}
          >
            책
          </button>
          <button
            type="button"
            className={`toggle-btn movie-btn ${type === 'movie' ? 'active' : ''}`}
            onClick={() => setType('movie')}
          >
            영화
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="title">제목</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
          }}
          placeholder="읽거나 본 작품의 제목을 적어주세요 (최대 50자)"
          maxLength={50}
          className={errors.title ? 'error-input' : ''}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="review">한 줄 평</label>
        <input
          type="text"
          id="review"
          value={review}
          onChange={(e) => {
            setReview(e.target.value);
            if (errors.review) setErrors((prev) => ({ ...prev, review: '' }));
          }}
          placeholder="느낀 점을 한 줄로 기록해보세요 (최대 80자)"
          maxLength={80}
          className={errors.review ? 'error-input' : ''}
        />
        {errors.review && <span className="error-message">{errors.review}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="date">날짜 (선택)</label>
        <input
          type="date"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button type="submit" className="submit-button">
        기록하기
      </button>
    </form>
  );
}
