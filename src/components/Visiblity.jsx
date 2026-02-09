import { useState } from "react"

export const Visiblity = () => {

  const [visible, setVisible] = useState(true)

  const hideMessage = () => {
    setVisible(!visible)
  }

  return (
    <div className="w-[360px] rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 p-6 shadow-xl">

      <h1 className="text-lg font-bold text-white mb-4">
        Visibility Card
      </h1>

      <button
        onClick={hideMessage}
        className="mb-4 w-full py-2 rounded-xl bg-white text-indigo-600 font-semibold
                   hover:bg-indigo-50 active:scale-95 transition"
      >
        {visible ? "Hide Message" : "Show Message"}
      </button>

      {visible && (
        <p className="bg-white/20 backdrop-blur rounded-xl p-3 text-white text-sm">
          🚀 This message is controlled by useState boolean value.
        </p>
      )}

    </div>
  )
}