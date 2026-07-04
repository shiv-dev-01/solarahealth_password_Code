import React, { useState, useEffect } from "react";
import moment from "moment";

const CountdownTimer = ({ nextBillingDate }) => {
  console.log("nextBillingDate", nextBillingDate);
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    const targetDate = moment(nextBillingDate).add(21, "days");

    const updateTimer = () => {
      const now = moment();
      const duration = moment.duration(targetDate.diff(now));

      if (duration.asMilliseconds() <= 0) {
        setTimeRemaining("Time's up!");
        return;
      }

      setTimeRemaining(
        `${duration.days()}d ${duration.hours()}h ${duration.minutes()}m ${duration.seconds()}s`
      );
    };

    const timerId = setInterval(updateTimer, 1000);
    updateTimer();

    return () => clearInterval(timerId);
  }, [nextBillingDate]);

  return <span style={{ fontWeight: "600" }}>{timeRemaining}</span>;
};

export default CountdownTimer;
