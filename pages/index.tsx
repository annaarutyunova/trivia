import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();

  const handleClick = () => {
    router.push("/setup");
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-8">
      <h1 className="font-bold text-2xl sm:text-4xl">Welcome to Trivia! 🎉</h1>
      <div>
        <p className="font-bold sm:text-2xl">Test your knowledge and have fun.</p>
        <p className="font-bold">Before you start, choose your game settings:</p>
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="font-bold sm:text-2xl">1. Pick a Category</h3>
          <p className="">Select the topic you want to be quizzed on.</p>
        </div>
        <div>
          <h3 className="font-bold sm:text-2xl">2. Choose Difficulty</h3>
          <p className="">Easy, Medium, or Hard — you decide the challenge.</p>
        </div>
        <div>
          <h3 className="font-bold sm:text-2xl">3. Start the Game</h3>
          <p className="">When you're ready, press Start to begin!</p>
        </div>
      </div>
      <button className="font-bold text-xl bg-[#3B82F6] px-[145px] py-[10px] sm:px-[165px] rounded-2xl" onClick={handleClick}>Start</button>
        
    </div>
  )
}