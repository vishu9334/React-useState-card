import { useState } from "react";


export const Count = () => {
   
   const [count, setCount] = useState(0);
    const Increment = ()=> {
        setCount(count + 1)
    }
    const Decrement = ()=> {
      if(count > 0){
        setCount(count - 1)
      }
    }
    const Reset= ()=>{
        setCount(0)
    }
  return (
  <div className="w-[420px] rounded-2xl bg-gradient-to-br from-rose-400 to-red-500 p-8 shadow-2xl flex flex-col items-center gap-8">

  <h1 className="text-2xl font-bold text-white tracking-wide">
    Increment & Decrement
  </h1>

  <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow-inner">
    <span className="text-5xl font-extrabold text-white">
      {count}
    </span>
  </div>

  <div className="flex gap-5">

    <button
      onClick={Decrement}
      className="w-16 h-16 rounded-full bg-amber-400 text-4xl font-bold text-white
                 hover:bg-amber-500 active:scale-95 transition"
    >
      −
    </button>

    <button
      onClick={Increment}
      className="w-16 h-16 rounded-full bg-emerald-400 text-4xl font-bold text-white
                 hover:bg-emerald-500 active:scale-95 transition"
    >
      +
    </button>

    <button
      onClick={Reset}
      className="px-6 h-16 rounded-full bg-sky-400 text-lg font-semibold text-white
                 hover:bg-sky-500 active:scale-95 transition"
    >
      Reset
    </button>

  </div>
</div>
   
  )
}
