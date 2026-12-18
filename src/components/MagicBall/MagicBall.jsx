import { useState } from "react";
import { predictions } from "../../data/predictions";
import styles from '../MagicBall/MagicBall.module.css'

function MagicBall() {
    const [screen, setScreen] = useState('input');
    const [question, setQuestion] = useState('');
    const [prediction, setPrediction] = useState(null)
    const [isThinking, setIsThinking] = useState(false)
    const [error, setError] = useState ('');
    const [placeholder, setPlaceholder] = useState('Ask a question...');

    function handleAsk() {
        if (!question.trim()) {
            setError('First you need to ask a question')
            return;
        }
        if (predictions.length === 0) {
            setScreen('error');
            return;
        }


        setError('');
        setScreen('result');
        setIsThinking(true);
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * predictions.length);
        setPrediction(predictions[randomIndex]);
        setIsThinking(false);
        }, 2000);
    }

    function handleBack() {
        setScreen('input');
        setQuestion('');
        setPrediction(null);
        setIsThinking(false);
        setError('');
        
    }

    return (
        <div className={styles.container}>
            <h1>Magic Ball</h1>
            {screen === 'input' && (
                <div className={styles.inputScreen}>
                    <input type="text"
             placeholder='Ask a question...'
             value={question}
             onChange={(e) => {
             setQuestion(e.target.value)
             if (error) setError('');
             }}
             className={styles.input} />
             <button onClick={handleAsk} className={styles.askBtn}>
                Get your prediction
            </button>
            {error && <p className={styles.error}>{error}</p> }
                </div>
            )}
            
            {screen === 'error' && (
                <div>
                <h1>Predictions are not available</h1>
                    {!isThinking && (
                        <button onClick={handleBack} className={styles.backBtn}>Try Again</button>
                    )}
                </div>
            )}
            
            {screen === 'result' && (
                <div className={styles.resultScreen}>
                    <div className={styles.ball}>
                {isThinking ? (
                <span className={styles.ballText}>Thinking...</span>
                ) : (
                 prediction && <span className={styles.ballText}>{prediction}</span> 
                )}
                    </div>
                    {!isThinking && (
                        <button onClick={handleBack} className={styles.backBtn}>Ask one more</button>
                    )}
                </div>
            )}
        </div>
    );
}

export default MagicBall;