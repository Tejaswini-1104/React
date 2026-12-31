
// import './App.css'
// import { useState } from 'react';

// function App() {
//  const[studentname,setStudentname]=useState("Hello");
//   return (
//     <>
//       <h2>Student Management System</h2>
//       <input
//       type="text"
//       value={studentname}
//       onChange={(e) => setStudentname(e.target.value)}
//        />

//       <StudentDetails name={studentname} />
//       <StudentWelcome name={studentname} />
//     </>
//   );
// }

// function StudentDetails(props){
//   return <h3>student name:{props.name}</h3>;
// }
// function StudentWelcome(props){
//   return <h3>Welcome,{props.name}!</h3>;
// }
// export default App



import {StudentProvider} from "./StudentContext";
import StudentDetails from "./StudentDetails";
function App(){
  return(
    <>
    <StudentProvider>
    <StudentDetails />
    </StudentProvider>
  </>
  );
}
export default App