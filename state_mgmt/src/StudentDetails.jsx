import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function StudentDetails(){
    const name=useContext(StudentContext);
    return <h2>Student name:{name}</h2>;
}

export default StudentDetails;