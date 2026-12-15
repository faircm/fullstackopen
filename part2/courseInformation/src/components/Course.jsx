import Header from "./Header.jsx";
import Content from "./Content.jsx";
const Course = (props) => {
  const name = props.course.name;
  const parts = props.course.parts;
  return (
    <div>
      <Header course={name} />
      <Content parts={parts} />
    </div>
  );
};

export default Course;
