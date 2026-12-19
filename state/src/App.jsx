import { useState } from "react"
function App() {
  const[count,setcount]=useState(0)
  return (
    <>
    <p>count:{count}</p>
     <button type="button" onClick={()=>setcount((count)=>count+1)}>
      Count
     </button>
    </>
  )
}

export default App
