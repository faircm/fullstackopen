import { useState } from "react";
import Statistics from "./Statistics";
import Button from "./Button";

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [all, setAll] = useState(0);

  const handleFeedback = (rating) => {
    if (rating == "good") {
      const updatedGood = good + 1;
      setGood(updatedGood);
    } else if (rating == "neutral") {
      const updatedNeutral = neutral + 1;
      setNeutral(updatedNeutral);
    } else if (rating == "bad") {
      const updatedBad = bad + 1;
      setBad(updatedBad);
    }
    const updatedAll = all + 1;
    setAll(updatedAll);
  };

  return (
    <div>
      <Button handleFeedback={handleFeedback} rating={"good"} />
      <Button handleFeedback={handleFeedback} rating={"neutral"} />
      <Button handleFeedback={handleFeedback} rating={"bad"} />
      <Statistics good={good} neutral={neutral} bad={bad} all={all} />
    </div>
  );
};

export default App;
