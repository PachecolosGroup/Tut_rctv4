import React, { useState, useEffect } from "react";
import axios from "axios";
import { QuoteContainer, Text } from "./QuoteStyles";

const url =
  "https://api.allorigins.win/raw?url=https://zenquotes.io/api/quotes";

const Quote = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(url)
      .then((response) => {
        setData(response.data[0]);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  console.log(data);

  if (!data) return <p>Houston tenemos problemas</p>;

  return (
    <QuoteContainer>
      <Text>{data.q}</Text>
      <Text>-{data.a}</Text>
    </QuoteContainer>
  );
};

export default Quote;
