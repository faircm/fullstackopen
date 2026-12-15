import Part from "./Part";
const Content = (props) => {
  let parts = props.parts;
  const sum = parts.reduce((total, part) => total + part.exercises, 0);
  return (
    <div>
      {parts.map((part) => (
        <Part key={part.id} pt={part.name} ex={part.exercises} />
      ))}
      <p>
        <strong>Total of {sum} exercises.</strong>
      </p>
    </div>
  );
};

export default Content;
