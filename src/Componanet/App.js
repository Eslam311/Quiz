import { useEffect, useReducer } from "react";
import Header from "./Header";
import Main from "./Main";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "./StartScreen";
import Questions from "./Quetsions";
import NextQuestion from "./NextQuestion";

let initalstate = {
  questions: {},
  // loading ,error ,ready  , active , finished
  status: "loading",

  index: 0,

  answer: null,
  points: 0,
};
function reducer(state, action) {
  switch (action.type) {
    case "dataRecivied":
      return {
        ...state,
        questions: action.payload,
        status: "Ready",
      };
    case "dataFaild":
      return {
        ...state,
        status: "Falied",
      };
    case "start":
      return {
        ...state,
        status: "active",
      };
    case "newAnswer":
      // هنا بجيب السؤال اللى موجود عشان اقارن الانديكس ببعضهم
      let cureentQuestions = state.questions.at(state.index);
      console.log(cureentQuestions);
      return {
        ...state,
        answer: action.payload,
        points:
          cureentQuestions.correctOption === action.payload
            ? state.points + cureentQuestions.points //هنا النقط اللى موجوده فى الapi
            : state.points,
      };
    case "nextquestion":
      return { ...state, index: state.index + 1, answer: null };
    default:
      throw new Error("Action Unkonwn");
  }
}
export default function App() {
  let [{ status, questions, index, answer }, dispatch] = useReducer(
    reducer,
    initalstate
  );
  let numOfQuestions = questions.length;

  useEffect(function () {
    async function callApiQuestions() {
      try {
        let res = await fetch("http://localhost:9000/questions");
        let data = await res.json();
        dispatch({ type: "dataRecivied", payload: data });
      } catch (err) {
        dispatch({ type: "dataFaild" });
      } finally {
      }
    }
    callApiQuestions();
  }, []);

  return (
    <div className="app">
      <Header />
      <Main className="main">
        {status === "loading" && <Loader />}
        {status === "Falied" && <Error />}
        {status === "Ready" && (
          <StartScreen numOfQuestions={numOfQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
            <Questions
              questions={questions[index]}
              dispatch={dispatch}
              answer={answer}
            />
            <NextQuestion answer={answer} dispatch={dispatch} />
          </>
        )}
      </Main>
    </div>
  );
}
