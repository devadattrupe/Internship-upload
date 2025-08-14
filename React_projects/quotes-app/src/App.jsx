import React, { useState, useEffect } from 'react';

function App() {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    const res = await fetch('https://api.quotable.io/random');
    const data = await res.json();
    setQuote(data.content + ' — ' + data.author);
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Random Quote</h1>
      {loading ? <p>Loading...</p> : <p>{quote}</p>}
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}

export default App;
