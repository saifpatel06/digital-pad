import React, { useState } from 'react';
import Listener from '../src/components/Listener';
import Pad from '../src/components/Pad';

const Home = () => {
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [liveQuestion, setLiveQuestion] = useState('');

  const updatePad = (question, answer) => {
    setLiveQuestion('');
    setMessages((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].question === question) {
        const updated = [...prev];
        updated[updated.length - 1] = { question, answer };
        return updated;
      }
      return [...prev, { question, answer }];
    });
  };

  return (
    <main style={{ minHeight: '100vh', background: '#0f0f0f', paddingBottom: '100px' }}>
      {/* Sticky listener bar */}
      <div style={{ position: 'sticky', top: 0, background: '#0f0f0f', zIndex: 10, borderBottom: '1px solid #1e1e1e' }}>
        <Listener
          onResult={updatePad}
          setLiveQuestion={setLiveQuestion}
          setIsListening={setIsListening}
          isListening={isListening}
          liveQuestion={liveQuestion}
        />
      </div>

      {/* Transcript pad — liveQuestion passed so Pad renders the dashed live block */}
      <div style={{ padding: '24px 40px 0' }}>
        <Pad messages={messages} liveQuestion={liveQuestion} />
      </div>
    </main>
  );
};

export default Home;