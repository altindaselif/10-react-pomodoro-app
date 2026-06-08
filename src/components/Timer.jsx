import styles from "./Timer.module.css";
import ProgressRing from "./ProgressRing";
import { useEffect } from "react";

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
  const displaySeconds = seconds < 10 ? `0${seconds}` : seconds;

  return `${displayMinutes}:${displaySeconds}`;
};

function Timer({ timeLeft, totalTime, isRunning, toggleTimer }) {
  useEffect(() => {
    document.title = `${formatTime(timeLeft)} - Pomodoro`;
  }, [timeLeft]);

  return (
    <div className={styles.timerContainer}>
      <ProgressRing timeLeft={timeLeft} totalTime={totalTime} />

      <div className={styles.timerInfoContainer}>
        <h1 className={styles.timerDisplay}>{formatTime(timeLeft)}</h1>
        <button
          className={styles.timerButton}
          type="button"
          onClick={toggleTimer}
        >
          {isRunning ? "PAUSE" : timeLeft === 0 ? "RESTART" : "START"}
        </button>
      </div>
    </div>
  );
}

export default Timer;
