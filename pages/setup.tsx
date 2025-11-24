import { useEffect, useState } from "react"; 
import type { Category } from "@/types/category";
import { useRouter } from "next/router";

export default function Setup() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ categories, setCategories ] = useState<Category[]>([]);
  const [ selectedCategory, setSelectedCategory ] = useState<number | undefined>();

  useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch("/api/categories");
          const data = await response.json();
          setCategories(data);
        } catch (err: any) {
          setError("We apologize, but something went wrong");
        } finally {
          setLoading(false);
        }
      };

      fetchData();
  }, []);

    const handleCategory = (id: number) => {
      setSelectedCategory(id)
    }

    const handleDifficulty = (level: string) => {
      selectedCategory && router.push(
        `/quiz?category=${selectedCategory}&level=${level}`
      );
    }

  return (
    <div>
      {loading && <p className="text-xl mt-[100px]">Loading categories</p>}
      {error && <p className="text-xl mt-[100px]">{error}</p>}
      
      {categories && !selectedCategory
      && 
        <div className="flex w-full flex-col justify-center sm:flex-row flex-wrap gap-2 py-[10px]"> {
          categories.map((cat) => (
            <a key={cat.id} onClick={() => handleCategory(cat.id)} className="bg-[#64748B] px-[24px] py-[10px] sm:text-2xl rounded-2xl">{cat.name}</a>
          ))}
        </div>
      } 
      {
        selectedCategory 
        &&
        <div className="flex w-full flex-col justify-center sm:flex-row flex-wrap gap-2 py-[10px]">
          <a onClick={() => handleDifficulty("easy")} className="bg-[#64748B] px-[24px] py-[10px] sm:text-2xl rounded-2xl">Easy</a>
          <a onClick={() => handleDifficulty("medium")} className="bg-[#64748B] px-[24px] py-[10px] sm:text-2xl rounded-2xl">Medium</a>
          <a onClick={() => handleDifficulty("hard")} className="bg-[#64748B] px-[24px] py-[10px] sm:text-2xl rounded-2xl">Hard</a>
        </div>
      }   
    </div>
  )
}