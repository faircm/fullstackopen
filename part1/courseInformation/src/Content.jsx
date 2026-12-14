import Part from "./Part";
//   const parts = [
//     {
//       name: 'Fundamentals of React',
//       exercises: 10
//     },
//     {
//       name: 'Using props to pass data',
//       exercises: 7
//     },
//     {
//       name: 'State of a component',
//       exercises: 14
//     }
//   ]
const Content = (props) => {
  return (
    <div>
      {props.parts.map((part) => (
        <Part pt={part.name} ex={part.exercises} />
      ))}
    </div>
  );
};

export default Content;
