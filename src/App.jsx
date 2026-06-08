import Header from "./components/Header";
import Timer from "./components/Timer";
import SettingButton from "./components/SettingButton";
import styles from "./App.module.css";
import SettingsModal from "./components/SettingsModal";
import { useState, useEffect, useRef } from "react";

const alarmSound = new Audio("alarm.mp3");

const stopAlarm = () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
};

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState("pomodoro");
  const [isRunning, setIsRunning] = useState(false);

  const wasRunningRef = useRef(false);

  const [userSettings, setUserSettings] = useState({
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
    font: "kumbh",
    color: "red",
  });

  const [timeLeft, setTimeLeft] = useState(userSettings.pomodoro);
  const [totalTime, setTotalTime] = useState(userSettings.pomodoro);

  const changeMode = (newMode) => {
    stopAlarm();
    setActiveMode(newMode);
    setIsRunning(false);
    setTimeLeft(userSettings[newMode]);
    setTotalTime(userSettings[newMode]);
  };

  const applySettings = (newSettings) => {
    stopAlarm();
    setUserSettings(newSettings);
    setIsSettingsOpen(false);
    setIsRunning(false);
    setTimeLeft(newSettings[activeMode]);
    setTotalTime(newSettings[activeMode]);
  };

  const toggleTimer = () => {
    if (timeLeft === 0) {
      setTimeLeft(totalTime);
      setIsRunning(true);
      stopAlarm();
    } else {
      setIsRunning(!isRunning);
    }
  };

  const openSettings = () => {
    wasRunningRef.current = isRunning;
    setIsRunning(false);
    setIsSettingsOpen(true);
  };

  const closeSettings = () => {
    setIsSettingsOpen(false);
    if (wasRunningRef.current) {
      setIsRunning(true);
    }
  };

  useEffect(() => {
    let intervalId = null;

    if (isRunning && !isSettingsOpen) {
      intervalId = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(intervalId);
            setIsRunning(false);
            alarmSound.play();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [isRunning, isSettingsOpen]);

  useEffect(() => {
    document.body.className = `font-${userSettings.font} theme-${userSettings.color}`;
  }, [userSettings.font, userSettings.color]);

  useEffect(() => {
    if (isRunning) {
      stopAlarm();
    }
  }, [isRunning]);

  return (
    <>
      <Header activeMode={activeMode} changeMode={changeMode} />
      <main className={styles.mainContainer}>
        <Timer
          timeLeft={timeLeft}
          totalTime={totalTime}
          isRunning={isRunning}
          setIsRunning={setIsRunning}
          toggleTimer={toggleTimer}
        />
        <SettingButton openSettings={openSettings} />
        {isSettingsOpen && (
          <SettingsModal
            closeSettings={closeSettings}
            userSettings={userSettings}
            applySettings={applySettings}
          />
        )}
      </main>
    </>
  );
}

export default App;
