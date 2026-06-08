import styles from "./FontOption.module.css";

const fontOptionsData = [
  { id: "kumbh", value: "kumbh", fontClass: styles.font1, isDefault: true },
  { id: "roboto", value: "roboto", fontClass: styles.font2, isDefault: false },
  { id: "space", value: "space", fontClass: styles.font3, isDefault: false },
];

function FontOption({ currentFont }) {
  return (
    <div className={styles.radioContainer}>
      {fontOptionsData.map((font) => {
        const isSelected = font.value === currentFont;

        return (
          <label
            key={font.id}
            className={`${styles.radioLabel} ${isSelected ? styles.active : ""}`}
          >
            <input
              className={styles.fontInput}
              type="radio"
              name="font"
              value={font.value}
              defaultChecked={isSelected}
            />
            <span className={`${styles.fontText} ${font.fontClass}`}>Aa</span>
          </label>
        );
      })}
    </div>
  );
}

export default FontOption;
