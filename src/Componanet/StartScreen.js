export default function StartScreen({ numOfQuestions, dispatch }) {
  return (
    <div className="start">
      <h2>Welcome to React Quiz</h2>
      <h2> {numOfQuestions} questions to test your react mastrey </h2>
      <button className="btn" onClick={() => dispatch({ type: "start" })}>
        {" "}
        Lets Start{" "}
      </button>
    </div>
  );
}
