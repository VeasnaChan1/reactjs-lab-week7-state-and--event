import React, {useState} from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA]=useState("");
  const [b, setB]=useState("");
  const  [result, setResult]=useState("");
  const [isError, setIsError]=useState(false);
  /* You will need some function to handle the key pressed and button events */
  const onA=(event)=> setA(event.target.value);
  const onB=(event)=> setB(event.target.value);
  function addition(){
    const numA=parseFloat(a);
    const numB=parseFloat(b);
    if(isNaN(numA)|| isNaN(numB)){
      setResult("A and B shall be a number!");
      setIsError(true);
    }
    else{
      setResult(numA+numB)
    }
  }
  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} style={{color:isError?"red":""}} />
      <button onClick={addition}>Compute</button>
    </main>
  );
}
