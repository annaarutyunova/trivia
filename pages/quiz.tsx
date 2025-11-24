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

  const displayMessage = () => {
    const percentage = Math.round(score/questions.length);
    if (percentage >= 0.8) return "Excellent work!"
    if (percentage >= 0.5) return "Not bad!"
    return "Next time could be better!"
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

  if (loading || questions.length < 1) return <p className="text-xl mt-[100px]">Loading questions...</p>;

  if (curQuestionIndex === questions.length - 1) {
    return (
      <div className="px-10 sm:px-0 flex flex-col gap-10 h-screen items-center justify-center">
        <p className="text-4xl">
          <span className="mr-8">
            {score}/{questions.length}
          </span>
          <span>
            {Math.round((score/questions.length) * 100)}%
            </span>
        </p>
        <p className="text-2xl">{displayMessage()}</p>
        <button className="mt-16 font-bold text-xl bg-[#3B82F6] px-[145px] py-[10px] sm:px-[165px] rounded-2xl" onClick={() => router.push("/setup")}>Play again</button>
      </div>
    )
  }

  const getColor = (a: string) => curAnswer ? (a === questions[curQuestionIndex].correct_answer 
                ? " bg-green-800"
                : " bg-red-800") : ""
  
  return (
    <div className="px-10 sm:px-0">
      <div className="flex flex-col gap-28 h-screen items-center justify-center">
        <p className="text-2xl">{questions[curQuestionIndex].question}</p>
        <div className="flex gap-10 flex-wrap justify-center">
          {[questions[curQuestionIndex].correct_answer, ...questions[curQuestionIndex].incorrect_answers].sort().map((a, idx) => (
              <span key={idx} onClick={() => {
                if(!curAnswer) setCurAnswer(a)
              }} 
              className={"bg-[#64748B] px-[24px] py-[10px] sm:text-2xl rounded-2xl" + getColor(a)
              }>{a}</span>
            ))}
        </div>
      {curAnswer && ( <button className="font-bold text-xl bg-[#3B82F6] px-[145px] py-[10px] sm:px-[165px] rounded-2xl" onClick={handleNext}>Next</button>)}
      </div>
     
    </div>
  );
}