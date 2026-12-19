
function Student(props){
  return(
    <div>
      
      <p>name: {props.name}</p>
      <p>roll: {props.roll}</p>
      <p>branch: {props.branch}</p>
      
    </div>
  );
}

function App() {
 

  return (
    <>
    <h1>Student details</h1>
      <h2>Student 1</h2>
     <Student name="Tejaswini" roll="31405" branch="CSE" />
     <h2>Student 2</h2>
     <Student name="xyz" roll="3111" branch="cse" />
      
    </>
  )
}

export default App
