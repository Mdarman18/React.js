import React, { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [newcount, setNewcount] = useState(0);
  function Click() {
    setCount(count + 1);
  }
  function newClick() {
    setNewcount(newcount + 1);
  }
  // first ->side-Effect function
  // second -> clean-up Function
  // third -> comma separted dep list
  // useEffect(() => {
  //   // first
  //   return () => {
  //     // second
  //   };
  // }, [third]);

  // variation:1
  // runs on every render
  // useEffect(() => {
  //   alert("i Will run each render");
  // });

  // // variation:2
  // // runs on only first render
  // useEffect(() => {
  //   alert("i Will run only first render");
  // }, []);

  // // variation:3
  // // runs on only a specific render
  // useEffect(() => {
  //   alert("i Will run only first render");
  // }, [count]);

  // // variation:4
  // // runs on multiple  dep
  // useEffect(() => {
  //   alert("i Will run on both!..");
  // }, [count, newcount]);

  // variation:5
  // let's add a cleanup function
  useEffect(() => {
    // start
    alert("Count is Updated");
    return () => {
      // cleanup
      alert("Count is Unmounted form UI");
    };
  }, [count]);

  return (
    <div>
      <h1 className="text-3xl font-semibold">hello</h1>
      <button onClick={Click}>Click me </button>
      <h2>{count}</h2>
      <div>
        <button onClick={newClick}>Click me </button>
        <h2>{newcount}</h2>
      </div>
    </div>
  );
}

export default App;
