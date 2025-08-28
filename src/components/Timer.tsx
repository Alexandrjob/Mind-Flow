import { Typography } from '@mui/material';
import { useState, useEffect } from 'react';

interface TimerProps {
  initialMinutes: number;
  onComplete: () => void;
  isPaused: boolean;
}

const Timer = ({ initialMinutes, onComplete, isPaused }: TimerProps) => {
  const [seconds, setSeconds] = useState(initialMinutes * 60);

  useEffect(() => {
    if (seconds <= 0) {
      onComplete();
      return;
    }

    // If the timer is paused, don't set up the interval.
    if (isPaused) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds(s => s - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [seconds, isPaused, onComplete]);

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <Typography variant="h4" component="div" gutterBottom>
      {formatTime()}
    </Typography>
  );
};

export default Timer;