import React, { useRef, useEffect } from 'react';
import styles from '../../styles/Listener.module.css';

const Listener = ({ onResult, setLiveQuestion, setIsListening, isListening }) => {
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(isListening);

  // Keep the ref synced with the state so 'onend' always knows the current status
  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Browser not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = true; 
    recognition.interimResults = true; // IMPORTANT: Enables real-time feedback

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = async (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      // Loop through results to separate partial speech from finished sentences
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      // 1. Show the user what is currently being heard (Real-time)
      if (interimTranscript) {
        setLiveQuestion(interimTranscript);
      }

      // 2. Process only when the speaker pauses and a final sentence is detected
      if (finalTranscript) {
        setLiveQuestion(""); // Clear the live preview box
        onResult(finalTranscript, "Writing answer..."); 

        try {
          const res = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: finalTranscript }),
          });
          const data = await res.json();
          onResult(finalTranscript, data.answer);
        } catch (err) {
          console.error("API Error:", err);
          onResult(finalTranscript, "Error: Check your server console.");
        }
      }
    };

    // Automatic Restart Logic for hands-free mode
    recognition.onend = () => {
      if (isListeningRef.current) {
        console.log("Auto-restarting listener...");
        try {
          recognition.start();
        } catch (e) {
          console.error("Restart failed:", e);
        }
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopListening = () => {
    setIsListening(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  return (
    <div className={styles.container}>
      <button 
        className={isListening ? styles.activeBtn : styles.btn} 
        onClick={toggleListening}
      >
        {isListening ? "🟢 System Live" : "🔴 Start Interview Mode"}
      </button>
    </div>
  );
};

export default Listener;