import { useEffect, useState, useRef } from "react";
import { Question } from "@/types/question";
import { useRouter } from "next/router";

export default function Quiz() {
  const hasFetched = useRef(false);
  const router = useRouter();

  const [ questions, setQuestions ] = useState<Question[]>([]);
  const [ loading, setLoading ] = useState(true);
  const [ curQuestionIndex, setCurQuestionIndex ] = useState(0);
  const [ curAnswer, setCurAnswer ] = useState("");
  const [ score, setScore ] = useState(0);

  const handleNext = () => {
    if (curAnswer === questions[curQuestionIndex].correct_answer) {
      setScore(prev => prev + 1);
    }

    setCurAnswer("");
    setCurQuestionIndex(prev => prev + 1);
  }

  useEffect(() => {
    const fetchQuestions = async () => {
      if (hasFetched.current) return;
      hasFetched.current = true;

      try {
        const url = window.location.href;
        const urlObj = new URL(url);
        const category = urlObj.searchParams.get("category");
        const level = urlObj.searchParams.get("level");  
        const res = await fetch(`/api/questions?category=${category}&level=${level}`);
        const data = await res.json();
        console.log("HErE", {data});
        console.log("results", data)
        setQuestions(data);
      } catch (err) {
        console.error("error here", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  if (loading || questions.length < 1) return <div>Loading questions...</div>;

  if (curQuestionIndex === questions.length - 1) {
    return (
      <>
        <div>{score}/{questions.length}</div>
        <div>{Math.round((score/questions.length) * 100)}%</div>
        <button onClick={() => router.push("/setup")}>Play again</button>
      </>
    )
  }

  const getColor = (a: string) => curAnswer ? (a === questions[curQuestionIndex].correct_answer 
                ? " bg-green-800"
                : " bg-red-800") : ""
  
  return (
    <div>
      <div>
        <p>{questions[curQuestionIndex].question}</p>
        <div>
          {[questions[curQuestionIndex].correct_answer, ...questions[curQuestionIndex].incorrect_answers].sort().map((a, idx) => (
              <span key={idx} onClick={() => {
                if(!curAnswer) setCurAnswer(a)
              }} 
              className={"bg-[#64748B] px-[24px] py-[10px] sm:text-2xl rounded-2xl" + getColor(a)
              }>{a}</span>
            ))}
        </div>
      </div>
      {curAnswer && ( <button onClick={handleNext}>Next</button>)}
     
    </div>
  );
}