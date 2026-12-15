const Button = (props) => {
  return (
    <button onClick={() => props.handleFeedback(props.rating)}>
      {props.rating}
    </button>
  );
};

export default Button;
