import React, { useEffect, useRef } from 'react';
import styles from '../../styles/Pad.module.css';

const Pad = ({ messages }) => {
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Helper to render text with line breaks and bullets
  const renderFormattedText = (text) => {
    return text.split('\n').map((line, i) => {
      if (line.trim().startsWith('*')) {
        return <div key={i} className={styles.bulletItem}>{line.replace('*', '→').trim()}</div>;
      }
      return <div key={i} className={styles.lineText}>{line}</div>;
    });
  };

  return (
    <div className={styles.container}>
      {messages.map((msg, index) => (
        <div key={index} className={styles.entryBlock}>
          <div className={styles.questionSection}>
            <span className={styles.labelQ}>Q:</span>
            <span className={styles.questionText}>{msg.question}</span>
          </div>
          
          <div className={styles.answerSection}>
            <span className={styles.labelA}>A:</span>
            <div className={styles.answerContent}>
              {renderFormattedText(msg.answer)}
            </div>
          </div>
        </div>
      ))}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default Pad;