import { ChangeName } from "./components/ChangeName.jsx"
import { Count } from "./components/Count.jsx"
import { UserCard } from "./components/UserCard.jsx"
import { Visiblity } from "./components/Visiblity.jsx"
const App = () => {
  return (
    <div className="h-screen w-screen p-5 flex items-center justify-center flex-col flex-wrap gap-3">
      <Count/>
      <ChangeName/>
      <UserCard/>
      <Visiblity/>
    </div>
  )
}

export default App