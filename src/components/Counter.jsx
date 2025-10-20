import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  const incrementHandler = () => {
    setCounter((last) => last + 1);
  };

  return (
    <div className="counter">
      <p> {counter} </p>
      <button onClick={incrementHandler}>Increment</button>
    </div>
  );
};

export default Counter;
