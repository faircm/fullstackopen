const Filter = (props) => {
  return (
    <form>
      Names containing: <input value={props.filter} onChange={props.onChange} />
    </form>
  );
};

export default Filter;
