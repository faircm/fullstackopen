import StatisticLine from "./StatisticLine";
const Statistics = (props) => {
  const average = (props.good + -props.bad) / props.all;
  const positive = Math.floor((props.good / props.all) * 100);

  if (props.all === 0) {
    return <p>No feedback given.</p>;
  }
  return (
    <>
      <StatisticLine metric={props.good} label={"Good"} />
      <StatisticLine metric={props.neutral} label={"Neutral"} />
      <StatisticLine metric={props.bad} label={"Bad"} />
      <StatisticLine metric={props.all} label={"All"} />
      <StatisticLine metric={average} label={"Average"} />
      <StatisticLine metric={positive + "%"} label={"Positive"} />
    </>
  );
};

export default Statistics;
