import { useState, useEffect } from "react";
import { FaPlay } from "react-icons/fa";
import { FaStop } from "react-icons/fa";

const Clock = () => {
  const [time, setTime] = useState(new Date());
  const [timerID, setTimerID] = useState(null);

  useEffect(() => {
    const timerID = setInterval(() => tick(), 1000);
    setTimerID(timerID);
    return () => clearInterval(timerID);
  }, []);

  const tick = () => {
    setTime(new Date());
  };

  return (
    <div className="clock">
      <span>{time.toLocaleTimeString()}</span>
      <div className="clock-buttons">
        <button onClick={() => clearInterval(timerID)}>
          <FaStop />
        </button>
        <button onClick={() => setTimerID(setInterval(() => tick(), 1000))}>
          <FaPlay />
        </button>
      </div>
    </div>
  );
};

export default Clock;
