import React, { useState } from 'react';
import Listener from '../src/components/Listener';
import Pad from '../src/components/Pad';

const Home = () => {
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [liveQuestion, setLiveQuestion] = useState(""); // State for real-time text

  const updatePad = (question, answer) => {
    setLiveQuestion(""); // Clear the live text once the answer starts
    setMessages((prev) => {
      // If updating the "Writing..." placeholder for the same question
      if (prev.length > 0 && prev[prev.length - 1].question === question) {
        const updated = [...prev];
        updated[updated.length - 1] = { question, answer };
        return updated;
      }
      return [...prev, { question, answer }];
    });
  };

  return (
    <main style={{ minHeight: '100vh', background: '#f4f4f4', paddingBottom: '100px' }}>
      <div style={{ position: 'sticky', top: 0, background: '#f4f4f4', padding: '20px', zIndex: 10 }}>
        <Listener 
          onResult={updatePad} 
          setLiveQuestion={setLiveQuestion} // Pass the setter down
          setIsListening={setIsListening} 
          isListening={isListening} 
        />
      </div>

      <div style={{ padding: '0 40px' }}>
        {/* LIVE PREVIEW SECTION */}
        {liveQuestion && (
          <div style={{ 
            background: '#fff', 
            padding: '15px', 
            borderRadius: '8px', 
            borderLeft: '5px solid #ffa500', 
            marginBottom: '10px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            <strong style={{ color: '#ffa500' }}>Listening:</strong> 
            <span style={{ marginLeft: '10px', color: '#555' }}>{liveQuestion}...</span>
          </div>
        )}
        
        <Pad messages={messages} />
      </div>
    </main>
  );
};

export default Home;