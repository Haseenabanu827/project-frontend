/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom"; // ✅ useNavigate
import moment from 'moment';

const Timer = ({ items }) => {
  const navigate = useNavigate(); // ✅ replace useHistory
  const interval = useRef();

  const today = moment(items).format('MMMM DD, YYYY hh:mm:ss');

  const [timerDays, setTimerDays] = useState('00');
  const [timerHours, setTimerHours] = useState('00');
  const [timerMinutes, setTimerMinutes] = useState('00');
  const [timerSeconds, setTimerSeconds] = useState('00');

  const startTimer = () => {
    const countDownDate = new Date(today).getTime();

    interval.current = setInterval(() => {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (distance < 0) {
        clearInterval(interval.current);
        navigate('/reqforfood'); // ✅ useNavigate
      } else {
        setTimerDays(days.toLocaleString('en-US', { minimumIntegerDigits: 2, useGrouping: false }));
        setTimerHours(hours.toLocaleString('en-US', { minimumIntegerDigits: 2, useGrouping: false }));
        setTimerMinutes(minutes.toLocaleString('en-US', { minimumIntegerDigits: 2, useGrouping: false }));
        setTimerSeconds(seconds.toLocaleString('en-US', { minimumIntegerDigits: 2, useGrouping: false }));
      }
    }, 1000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      clearInterval(interval.current); // ✅ clear interval on unmount
    };
  }, []);

  return (
    <div>
      <p className="text-danger">
        Expires in : {timerDays}:{timerHours}:{timerMinutes}:{timerSeconds}
      </p>
    </div>
  );
};

export default Timer;
