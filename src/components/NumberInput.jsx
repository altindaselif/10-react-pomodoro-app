import styles from "./NumberInput.module.css";
import { useState } from "react";

function NumberInput({ label, name, min, max, defaultValue }) {
  const [value, setValue] = useState(defaultValue);

  const handleUp = () => {
    if (value < max) {
      setValue((prev) => prev + 1);
    }
  };

  const handleDown = () => {
    if (value > min) {
      setValue((prev) => prev - 1);
    }
  };

  const handleChange = (e) => {
    setValue(Number(e.target.value));
  };

  const handleBlur = () => {
    if (value < min) {
      setValue(min);
    } else if (value > max) {
      setValue(max);
    }
  };

  return (
    <div className={styles.timeElement}>
      <label className={styles.timeLabel}>{label}</label>
      <div className={styles.inputContainer}>
        <input
          className={styles.timeInput}
          type="number"
          name={name}
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <div className={styles.arrowsContainer}>
          <button
            className={`${styles.arrowButton} ${styles.arrowUpButton}`}
            onClick={handleUp}
            type="button"
            aria-label={`Increase ${label.toLowerCase()} time`}
          >
            <svg
              className={styles.arrowImg}
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="7"
            >
              <path
                className={styles.arrowImgPath}
                fill="none"
                strokeWidth="2"
                d="M1 6l6-4 6 4"
              />
            </svg>
          </button>
          <button
            className={`${styles.arrowButton} ${styles.arrowDownButton}`}
            onClick={handleDown}
            type="button"
            aria-label={`Decrease ${label.toLowerCase()} time`}
          >
            <svg
              className={styles.arrowImg}
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="7"
            >
              <path
                className={styles.arrowImgPath}
                fill="none"
                strokeWidth="2"
                d="M1 1l6 4 6-4"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NumberInput;
