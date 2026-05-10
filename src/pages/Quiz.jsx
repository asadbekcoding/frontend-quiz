import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useEffect } from "react";
import { Test } from "../components";
function Quiz() {
  // console.log("hello");
  const { title } = useParams();
  const {
    data: datas,
    isPending,
    error,
  } = useFetch(`http://localhost:3000/quizzes`);

  console.log(datas);

  useEffect(() => {
    document.title = "Quiz" + " " + title;
  }, [title]);

  return (
    <section className="quiz-container container">
      {isPending && <h3>Loading...</h3>}
      {error && <h3>{error}</h3>}
      {quizzes && <Test />}
    </section>
  );
}

export default Quiz;
