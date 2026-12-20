import { connect } from "react-redux";

/* ---------------- UI COMPONENT ---------------- */

const Counter = ({ title, count, increment, decrement }) => {
  return (
    <div>
      <h1>{title}</h1>
      <h2>Count: {count}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
    </div>
  );
};

/* ---------------- mapStateToProps ---------------- */

const mapStateToProps = (state, ownProps) => ({
  count: state.count,
  title: ownProps.title
});

/* ---------------- mapDispatchToProps ---------------- */

const mapDispatchToProps = (dispatch, ownProps) => ({
  increment: () =>
    dispatch({
      type: "INCREMENT",
      payload: ownProps.step
    }),

  decrement: () =>
    dispatch({
      type: "DECREMENT",
      payload: ownProps.step
    })
});

/* ---------------- CONNECT ---------------- */

export default connect(mapStateToProps, mapDispatchToProps)(Counter);
