import styles from "./ColorOption.module.css";

const colorOptionsData = [
  { id: "red", value: "red", colorClass: styles.color1, isDefault: true },
  { id: "cyan", value: "cyan", colorClass: styles.color2, isDefault: false },
  {
    id: "purple",
    value: "purple",
    colorClass: styles.color3,
    isDefault: false,
  },
];

function ColorOption({ currentColor }) {
  return (
    <div className={styles.radioContainer}>
      {colorOptionsData.map((color) => {
        const isSelected = color.value === currentColor;

        return (
          <label
            key={color.id}
            className={`${styles.radioLabel} ${isSelected ? styles.active : ""}`}
          >
            <input
              className={styles.colorInput}
              type="radio"
              name="color"
              value={color.value}
              defaultChecked={isSelected}
            />
            <span
              className={`${styles.colorCircle} ${color.colorClass}`}
            ></span>
          </label>
        );
      })}
    </div>
  );
}

export default ColorOption;
