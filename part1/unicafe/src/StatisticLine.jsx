const StatisticLine = (props) => {
  //   <p>Good: {props.good}</p>
  //   <p>Neutral: {props.neutral}</p>
  //   <p>Bad: {props.bad}</p>
  //   <p>All: {props.all}</p>
  //   <p>Average: {calculateAvg()}</p>
  //   <p>Positive: {}%</p>
  //   <StatisticLine metric={props.good} label={"Good"} />
  //   <StatisticLine metric={props.neutral} label={"Neutral"} />
  //   <StatisticLine metric={props.bad} label={"Bad"} />
  //   <StatisticLine metric={props.all} label={"All"} />
  //   <StatisticLine metric={average} label={"Average"} />
  //   <StatisticLine metric={positive} label={"Positive"} />
  return (
    <p>
      {props.label}: {props.metric}
    </p>
  );
};
export default StatisticLine;
