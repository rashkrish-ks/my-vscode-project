import { useState } from 'react';
import './App.css';
function App() {

  let [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1)
  }

  function decrement() {
    setCount(count - 1)
  }
  return (
    <div style={{ marginTop: "120px", border: "1px solid black", width: "500px", marginLeft: "auto", marginRight: "auto", padding: "20px", background: "#ffc0cb36", borderRadius: "10px" }}>
      <h1 style={{ fontSize: "40px", color: "#1A237E", textAlign: "center" }}>Counter App</h1>
      <p style={{ textAlign: "center", marginTop: "30px", fontSize: "20px", color: "#1A237E", fontWeight: "bold" }}>Count value is : {count} </p>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}
export default App;