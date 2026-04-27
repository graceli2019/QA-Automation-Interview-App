import React, { useState } from 'react';

import { useEffect } from 'react';

  const categories = [
  { name: 'UI Automation', key: 'uiAutomation' },
  { name: 'API Automation', key: 'apiAutomation' },
  { name: 'Framework Design', key: 'frameworkDesign' },
  { name: 'Programming', key: 'programming' },
  { name: 'Test Strategy', key: 'testStrategy' },
  { name: 'CI/CD & DevOps', key: 'cicdDevops' },
  { name: 'Performance & Security', key: 'performanceSecurity' },
  { name: 'Mobile Automation', key: 'mobileAutomation' },
  { name: 'HR/Behavioral', key: 'hrBehavioral' },
  { name: 'QA Fundamentals', key: 'qaFundamentals' },
];

export default function App() {
  const [categoryIdx, setCategoryIdx] = useState(0);
  const [current, setCurrent] = useState(0);
  const [questions, setQuestions] = useState<any[]>([]);
  const [allData, setAllData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  // Load questions from backend
  useEffect(() => {
    fetch('http://localhost:3001/api/questions')
      .then(res => res.json())
      .then(data => {
        setAllData(data);
        const catKey = categories[categoryIdx].key;
        setQuestions(data[catKey] || []);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When category changes, update questions
  const handleCategoryChange = (idx: number) => {
    setCategoryIdx(idx);
    const catKey = categories[idx].key;
    setQuestions(allData[catKey] || []);
    setCurrent(0);
  };

  // Edit question/answer
  const handleEdit = (field: 'question' | 'answer', value: string) => {
    setQuestions(qs => {
      const updated = [...qs];
      updated[current] = { ...updated[current], [field]: value };
      return updated;
    });
  };

  // Add new question
  const handleAdd = () => {
    setQuestions(qs => [...qs, { question: '', answer: '', type: categories[categoryIdx].name.toLowerCase() }]);
    setCurrent(questions.length);
  };

  // Save to backend
  const handleSave = () => {
    const catKey = categories[categoryIdx].key;
    const newData = { ...allData, [catKey]: questions };
    fetch('http://localhost:3001/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newData),
    })
      .then(res => res.json())
      .then(() => {
        setAllData(newData);
        alert('Questions saved!');
      });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>QA Automation Interview Questions</h1>
      <div style={{ marginBottom: 24 }}>
        {categories.map((cat, idx) => (
          <button
            key={cat.name}
            style={{ marginRight: 8, fontWeight: idx === categoryIdx ? 'bold' : 'normal' }}
            onClick={() => handleCategoryChange(idx)}
          >
            {cat.name}
          </button>
        ))}
      </div>
      <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 24, minHeight: 180 }}>
        <h2>Question {current + 1} of {questions.length}</h2>
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontWeight: 'bold' }}>Question:</label>
          <textarea
            style={{ width: '100%', minHeight: 48, fontSize: 16 }}
            value={questions[current]?.question || ''}
            onChange={e => handleEdit('question', e.target.value)}
          />
        </div>
        <div>
          <label style={{ fontWeight: 'bold' }}>Answer:</label>
          <textarea
            style={{ width: '100%', minHeight: 240, fontSize: 16 }}
            value={questions[current]?.answer || ''}
            onChange={e => handleEdit('answer', e.target.value)}
          />
        </div>
      </div>
      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>
          Previous
        </button>
        <div>
          <button onClick={handleAdd} style={{ marginRight: 8 }}>Add Question</button>
          <button onClick={handleSave}>Save</button>
        </div>
        <button onClick={() => setCurrent(c => Math.min(questions.length - 1, c + 1))} disabled={current === questions.length - 1}>
          Next
        </button>
      </div>
    </div>
  );
}
