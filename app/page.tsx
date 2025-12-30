"use client"
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { increment, decrement,reset, incVal , decVal} from "@/store/counterSlice";

export default function Page() {
    const dispatch = useDispatch<AppDispatch>();
   const count = useSelector(
    (state:RootState) => state.counter.value
   );
  return (
    
 <div className="min-h-screen  flex flex-col justify-center items-center
  border-2 border-amber-500">
    <h1 className="text-5xl pb-5 font-serif text-amber-700">Counter App</h1>
 <div className="flex flex-col justify-center items-center  border-2
 border-amber-500 px-10 py-15 ">
   <h1 className="text-5xl mb-4">{count}</h1>
 <div>
    <button onClick={()=> dispatch(decVal(10))}
    className="px-4 py-2  bg-green-500  border-2 border-green-500 
    text-white cursor-pointer m-3
        hover:bg-green-400">
 -10
  </button>
   <button onClick={()=> dispatch(increment())}
    className="px-4 py-2  bg-amber-400 border-2 border-amber-400 
    text-black cursor-pointer m-3
    hover:bg-amber-500 hover:shadow-2xl hover:shadow-amber-200">
 + 
  </button>
  <button onClick={()=> dispatch(decrement())}
    className="px-4 py-2  bg-amber-400 border-2 border-amber-400 
    text-black cursor-pointer m-3
        hover:bg-amber-500 hover:shadow-2xl hover:shadow-amber-200">
 -
  </button>

     <button onClick={()=> dispatch(incVal(10))}
    className="px-4 py-2  bg-green-500  border-2 border-green-500 
    text-white cursor-pointer m-3
        hover:bg-green-400 ">
 +10
  </button>
 </div>
    <button onClick={()=> dispatch(reset())}
    className="px-4 py-2  bg-red-500  border-2 border-red-500 
    text-white cursor-pointer mt-2
        hover:bg-red-400 hover:shadow-2xl ">
 Reset
  </button>
 </div>
 </div>
  );
}
