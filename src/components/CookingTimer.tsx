
import { useEffect, useState } from "react";

interface CookingTimerProps {
  minutes: number;
}

const CookingTimer = ({ minutes }: CookingTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: number;

    if (isRunning && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      alert("🍽️ Your recipe is ready!");
      setIsRunning(false);
    }
  }, [timeLeft, isRunning]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 border border-green-100">

      <div className="flex items-center gap-4 mb-5">

        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl">
          ⏱️
        </div>

        <div>
          <p className="text-gray-500 text-sm">Cooking Timer</p>

          <h2 className="text-4xl font-bold text-green-700">
            {String(mins).padStart(2, "0")}:
            {String(secs).padStart(2, "0")}
          </h2>
        </div>

      </div>

      <div className="flex gap-3">

        <button
          onClick={() => setIsRunning(true)}
          className="flex-1 bg-green-600 text-white py-2 rounded-xl font-semibold"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="flex-1 bg-yellow-500 text-white py-2 rounded-xl font-semibold"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setTimeLeft(minutes * 60);
            setIsRunning(false);
          }}
          className="flex-1 bg-red-500 text-white py-2 rounded-xl font-semibold"
        >
          Reset
        </button>

      </div>
    </div>
  );
};

export default CookingTimer;