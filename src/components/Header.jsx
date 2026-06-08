import styles from "./Header.module.css";

function Header({ activeMode, changeMode }) {
  const modeOptions = [
    { id: "pomodoro", label: "Pomodoro" },
    { id: "shortBreak", label: "Short Break" },
    { id: "longBreak", label: "Long Break" },
  ];

  return (
    <header className={styles.headerContainer}>
      <a className={styles.headerLogoLink} href="#">
        <img
          className={styles.headerLogoImg}
          src="images/logo.svg"
          alt="Website Logo"
        />
      </a>
      <div className={styles.modesContainer}>
        {modeOptions.map((mode) => (
          <button
            key={mode.id}
            className={`${styles.modeButton} ${activeMode === mode.id ? styles.active : ""}`}
            type="button"
            aria-pressed={activeMode === mode.id}
            onClick={() => changeMode(mode.id)}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Header;
