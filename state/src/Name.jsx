import { useState } from "react"
function Name() {
  const[name,setname]=useState("ABC")

  return (
    <>
    <p>name:{name}</p>
     <button type="button" onClick={()=>setname("xyz")}>
      name:
     </button>
    </>
  )
}
export default Name
