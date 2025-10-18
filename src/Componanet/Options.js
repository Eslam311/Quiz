export default function Options({ questions, dispatch, answer }) {
  let hasAnswer = answer !== null;
  return (
    <div className="options">
      {questions.options.map((e, index) => (
        <button
          className={`btn btn-option ${index === answer ? "answer" : ""} ${
            hasAnswer
              ? index === questions.correctOption
                ? "correct"
                : " wrong"
              : ""
          }`}
          key={e}
          disabled={hasAnswer}
          onClick={() => dispatch({ type: "newAnswer", payload: index })}
        >
          {e}
        </button>
      ))}
    </div>
  );
}
