import { useState } from "react"


export const ChangeName = () => {
    const [name, setName] = useState("Cute")
    const changeName = ()=>{
        setName("Vishal")
    }
  return (
    <div className="w-[360px] rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 shadow-xl">

  <h1 className="text-sm uppercase tracking-widest text-white/80 mb-2">
    Name Card
  </h1>

  <div className="bg-white/20 backdrop-blur rounded-xl p-4 mb-5 text-center">
    <h2 className="text-3xl font-bold text-white">
      {name}
    </h2>
  </div>

  <button
    onClick={changeName}
    className="w-full py-3 rounded-xl bg-white text-indigo-600 font-semibold
               hover:bg-indigo-50 active:scale-95 transition"
  >
    Change Name
  </button>

</div>
  )
}
