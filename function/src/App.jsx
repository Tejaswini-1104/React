
function Header(){
  return(
    <>
    <h1>Netra Project</h1>
    </>
  );
}

function Nav(){
  return(
    <h4>Home|about|contact us</h4>
  );
}

function Stu_details(){
  return(
    <div>
   <p>name:ABC</p> 
   <p>branch:CSE</p> 
   <p>roll:no:123</p>
   </div> 
  );
}

function Marks(){
  return(
    <p>math=90</p>
  );
}

function Footer(){
  return(
    <p>copyright KLU@2026</p>
  );
}


function App() {

  return (
   
    <div>

      <Header></Header>
      <Nav />
      <Stu_details />
      <Marks />
      <Footer />

  </div>
   
  )
}

export default App
