import { useState, useEffect } from 'react'
import './App.css'

interface Schedule {
  id: string;
  owner: 'hanoko' | 'korot';
  day: string;
  time: string;
  title: string;
  description: string;
}

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];

function App() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDay, setCurrentDay] = useState('');
  
  // Form states
  const [owner, setOwner] = useState<'hanoko' | 'korot'>('hanoko');
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('senyo-schedules');
    if (saved) {
      setSchedules(JSON.parse(saved));
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('senyo-schedules', JSON.stringify(schedules));
  }, [schedules]);

  const openAddModal = (day: string) => {
    setCurrentDay(day);
    setIsModalOpen(true);
  };

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const newSchedule: Schedule = {
      id: Date.now().toString(),
      owner,
      day: currentDay,
      time,
      title,
      description
    };
    setSchedules([...schedules, newSchedule]);
    resetForm();
    setIsModalOpen(false);
  };

  const resetForm = () => {
    setTitle('');
    setTime('');
    setDescription('');
    setOwner('hanoko');
  };

  const deleteSchedule = (id: string) => {
    if (confirm('일정을 삭제하시겠습니까?')) {
      setSchedules(schedules.filter(s => s.id !== id));
    }
  };

  return (
    <div className="calendar-container">
      <header>
        <div className="title-section">
          <h1>주간 일정표</h1>
        </div>
        <div className="profiles">
          <div className="profile-chip profile-hanoko">하노코</div>
          <div className="profile-chip profile-korot">코롯</div>
        </div>
      </header>

      <div className="weekly-grid">
        {DAYS.map(day => (
          <div key={day} className="day-row">
            <div className="day-label">{day}</div>
            <div className="schedule-slots">
              {schedules
                .filter(s => s.day === day)
                .map(s => (
                  <div 
                    key={s.id} 
                    className={`schedule-card card-${s.owner}`}
                    onClick={() => deleteSchedule(s.id)}
                  >
                    <span className="card-time">{s.time || '시간 미지정'}</span>
                    <span className="card-title">{s.title}</span>
                  </div>
                ))}
              <button className="add-btn" onClick={() => openAddModal(day)}>+</button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{currentDay}요일 일정 추가</h2>
            <form onSubmit={handleAddSchedule}>
              <div className="form-group">
                <label>작성자</label>
                <select value={owner} onChange={(e) => setOwner(e.target.value as any)}>
                  <option value="hanoko">하노코 (블루)</option>
                  <option value="korot">코롯 (민트)</option>
                </select>
              </div>
              <div className="form-group">
                <label>일정 제목</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="무엇을 하나요?"
                  required 
                />
              </div>
              <div className="form-group">
                <label>시간</label>
                <input 
                  type="text" 
                  value={time} 
                  onChange={(e) => setTime(e.target.value)} 
                  placeholder="예: 09:00 PM"
                />
              </div>
              <div className="form-group">
                <label>메모</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  placeholder="추가 상세 내용"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>취소</button>
                <button type="submit" className="btn btn-primary">저장하기</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
