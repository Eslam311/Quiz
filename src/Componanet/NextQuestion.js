export default function NextQuestion({ answer, dispatch }) {
  if (answer === null) return;
  return (
    <button
      className="btn btn=ui"
      onClick={() => dispatch({ type: "nextquestion" })}
    >
      Next
    </button>
  );
}
