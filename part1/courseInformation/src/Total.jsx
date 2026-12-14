const Total = (props) => {
    let total = props.ex1 + props.ex2 + props.ex3;

    return (
        <p>Number of exercises: {total}</p>
    )
}

export default Total;