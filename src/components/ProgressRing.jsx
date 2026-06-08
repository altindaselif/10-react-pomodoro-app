import styles from "./ProgressRing.module.css";

function ProgressRing({ timeLeft, totalTime }) {
  const totalLength = 880;
  const remainingPercentage = timeLeft / totalTime;
  const offset = totalLength - totalLength * remainingPercentage;

  return (
    <svg
      className={styles.timerCircleContainer}
      width="340"
      height="340"
      viewBox="0 0 340 340"
    >
      <circle className={styles.timerCircleBg} cx="170" cy="170" r="160" />
      <circle
        className={styles.timerCircleProgress}
        cx="170"
        cy="170"
        r="140"
        style={{ strokeDashoffset: offset }}
      />
    </svg>
  );
}

export default ProgressRing;
