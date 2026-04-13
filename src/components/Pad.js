import React, { useEffect, useRef } from 'react';
import styles from '../../styles/Pad.module.css';

const Pad = ({ messages, liveQuestion }) => {
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Maps each API output line to its visual block:
   *
   *  Q: [question]        → filtered out  (shown as QUERY_XX header above)
   *  A: [definition]      → .definitionText  (plain body text)
   *  * [Key Point]        → .bulletItem      (amber > prefix)
   *  Example: [snippet]   → .exampleBlock    (code block, green)
   *  anything else        → .lineText        (fallback plain text)
   */
  const renderFormattedText = (text) => {
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .filter((line) => !/^Q:\s*/i.test(line))
      .map((line, i) => {

        // A: [2-sentence definition]
        if (/^A:\s*/i.test(line)) {
          const content = line.replace(/^A:\s*/i, '');
          return (
            <p key={i} className={styles.definitionText}>
              {content}
            </p>
          );
        }

        // * [Key Point] or - [Key Point]
        if (/^[\*\-]\s+/.test(line)) {
          const content = line.replace(/^[\*\-]\s+/, '');
          return (
            <div key={i} className={styles.bulletItem}>
              {content}
            </div>
          );
        }

        // Example: [inline code or scenario]
        if (/^Example:\s*/i.test(line)) {
          const content = line.replace(/^Example:\s*/i, '');
          return (
            <div key={i} className={styles.exampleBlock}>
              <span className={styles.exampleLabel}>EXAMPLE</span>
              <code className={styles.exampleCode}>{content}</code>
            </div>
          );
        }

        // Fallback
        return (
          <div key={i} className={styles.lineText}>
            {line}
          </div>
        );
      });
  };

  return (
    <div className={styles.container}>
      {messages.map((msg, index) => (
        <div key={index} className={styles.entryBlock}>

          {/* ── Question header ── */}
          <div className={styles.questionSection}>
            <span className={styles.labelQ}>
              QUERY_{String(index + 1).padStart(2, '0')}
            </span>
            <span className={styles.questionText}>{msg.question}</span>
          </div>

          {/* ── Answer body ── */}
          <div className={styles.answerSection}>
            <span className={styles.labelA}>RESPONSE</span>
            <div className={styles.answerContent}>
              {msg.answer === 'writing answer...'
                ? <span className={styles.loading}>writing answer...</span>
                : renderFormattedText(msg.answer)
              }
            </div>
          </div>

        </div>
      ))}

      {/* ── Live interim transcript ── */}
      {liveQuestion && (
        <div className={styles.liveBlock}>
          <span className={styles.labelQ}>HEARING</span>
          <span className={styles.liveText}>{liveQuestion}</span>
        </div>
      )}

      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default Pad;