import React, { useState, useEffect } from "react";
import TimeBlock from "./TimeBlock";
import Separator from "./Separator";

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(6 * 60 * 60); // 6 годин у секундах

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const format = (value) => String(value).padStart(2, "0");

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <>
      <TimeBlock label="Hrs" value={format(hours)} />
      <Separator />
      <TimeBlock label="Min" value={format(minutes)} />
      <Separator />
      <TimeBlock label="Sec" value={format(seconds)} />
    </>
  );
};

export default CountdownTimer;
