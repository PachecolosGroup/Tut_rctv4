import React from "react";
import moment from "moment-timezone";
import { Welcome, TimeStamp, Greeting } from "./TimeStyles";

function Time() {
  const today = moment().tz("America/Bogota");

  const greeting = () => {
    const hour = today.hour();

    if (hour >= 5 && hour < 11) {
      return "Good Morning, Cesar";
    } else if (hour >= 11 && hour < 17) {
      return "Good Afternoon, Cesar";
    } else if (hour >= 17 && hour < 24) {
      return "Good Evening, Cesar";
    } else {
      return "What are you doing up at this hour";
    }
  };

  return (
    <Welcome>
      <TimeStamp>{today.format("LT")}</TimeStamp>
      <Greeting>{greeting()}</Greeting>
    </Welcome>
  );
}

export default Time;
