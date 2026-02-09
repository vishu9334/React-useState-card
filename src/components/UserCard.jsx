import { useState } from "react"

class Name{
    constructor(name){
        this.name = name
    }

}
const user = new Name("Heena");

export const UserCard = () => {
    const [role, setRole] = useState("Insuctor")
    const promoteRole = ()=>{
        setRole("Admin")
    }
  return (
    <div className="w-[360px] rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 shadow-2xl">

      <h1 className="text-sm uppercase tracking-widest text-white/70 mb-4">
        User Card
      </h1>

      <div className="bg-white/10 backdrop-blur rounded-xl p-4 mb-5 space-y-2">
        <h4 className="text-lg font-semibold text-white">
          Name : <span className="text-emerald-400">{user.name}</span>
        </h4>

        <h4 className="text-lg font-semibold text-white">
          Role : <span className="text-sky-400">{role}</span>
        </h4>
      </div>

      <button
        onClick={promoteRole}
        className="w-full py-3 rounded-xl bg-emerald-500 text-white font-semibold
                   hover:bg-emerald-600 active:scale-95 transition"
      >
        Promote to Admin
      </button>

    </div>
  )
}
