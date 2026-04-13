import React, { useRef, useEffect } from 'react';
import styles from '../../styles/Listener.module.css';

const Listener = ({ onResult, setLiveQuestion, setIsListening, isListening, liveQuestion }) => {
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(isListening);

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  const toggleListening = () => {
    if (isListening) stopListening();
    else startListening();
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert('Browser not supported');

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = async (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      if (interimTranscript) setLiveQuestion(interimTranscript);

      if (finalTranscript) {
        setLiveQuestion('');
        onResult(finalTranscript, 'writing answer...');

        try {
          const res = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: finalTranscript }),
          });
          const data = await res.json();
          onResult(finalTranscript, data.answer);
        } catch (err) {
          console.error('API Error:', err);
          onResult(finalTranscript, 'error: check server console.');
        }
      }
    };

    recognition.onend = () => {
      if (isListeningRef.current) {
        try { recognition.start(); } catch (e) { console.error('Restart failed:', e); }
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopListening = () => {
    setIsListening(false);
    if (recognitionRef.current) recognitionRef.current.stop();
  };

  return (
    <div className={styles.container}>
      <span className={styles.caption}>
        {isListening ? '[ system ready ]' : '[ system standby ]'}
      </span>

      <button
        className={isListening ? styles.activeBtn : styles.btn}
        onClick={toggleListening}
      >
        {isListening ? 'SYSTEM LIVE' : 'START INTERVIEW MODE'}
      </button>

      <span className={isListening ? styles.liveCaptionVisible : styles.liveCaption}>
        {liveQuestion || (isListening ? 'listening...' : '')}
      </span>
    </div>
  );
};

export default Listener;