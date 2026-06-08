import styles from "./SettingsModal.module.css";
import ColorOption from "./ColorOption";
import FontOption from "./FontOption";
import NumberInput from "./NumberInput";

function SettingsModal({ closeSettings, userSettings, applySettings }) {
  const timeInputsData = [
    {
      id: "pomodoro",
      label: "Pomodoro",
      name: "pomodoro",
      min: 1,
      max: 60,
      defaultValue: userSettings.pomodoro / 60,
    },
    {
      id: "shortBreak",
      label: "Short Break",
      name: "shortBreak",
      min: 1,
      max: 30,
      defaultValue: userSettings.shortBreak / 60,
    },
    {
      id: "longBreak",
      label: "Long Break",
      name: "longBreak",
      min: 1,
      max: 90,
      defaultValue: userSettings.longBreak / 60,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const newSettings = {
      pomodoro: Number(formData.get("pomodoro")) * 60,
      shortBreak: Number(formData.get("shortBreak")) * 60,
      longBreak: Number(formData.get("longBreak")) * 60,
      font: formData.get("font") || userSettings.font,
      color: formData.get("color") || userSettings.color,
    };

    applySettings(newSettings);
  };

  return (
    <section
      className={styles.modalOverlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeSettings();
        }
      }}
    >
      <div className={styles.modalContainer}>
        <div className={styles.modalHeaderContainer}>
          <h2 className={styles.modalHeader}>Settings</h2>
          <button
            className={styles.modalCloseButton}
            onClick={closeSettings}
            type="button"
            aria-label="Close Modal"
          >
            <svg
              className={styles.modalCloseImg}
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
            >
              <path
                className={styles.modalCloseImgPath}
                fill="none"
                fillRule="evenodd"
                d="M11.95.636l1.414 1.414L8.414 7l4.95 4.95-1.414 1.414L7 8.414l-4.95 4.95L.636 11.95 5.586 7 .636 2.05 2.05.636 7 5.586l4.95-4.95z"
              />
            </svg>
          </button>
        </div>

        <div className={styles.modalMainContainer}>
          <form className={styles.modalForm} onSubmit={handleSubmit} noValidate>
            <div className={styles.timeSectionContainer}>
              <h3 className={styles.formTitle}>Time (Minutes)</h3>
              <div className={styles.timeElementContainer}>
                {timeInputsData.map((input) => (
                  <NumberInput
                    key={input.id}
                    label={input.label}
                    name={input.name}
                    min={input.min}
                    max={input.max}
                    defaultValue={input.defaultValue}
                  />
                ))}
              </div>
            </div>

            <hr className={styles.formDivider} />

            <div className={styles.formSectionContainer}>
              <h3 className={styles.formTitle}>Font</h3>
              <FontOption currentFont={userSettings.font} />
            </div>

            <hr className={styles.formDivider} />

            <div className={styles.formSectionContainer}>
              <h3 className={styles.formTitle}>Color</h3>
              <ColorOption currentColor={userSettings.color} />
            </div>

            <button className={styles.submitButton} type="submit">
              Apply
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default SettingsModal;
