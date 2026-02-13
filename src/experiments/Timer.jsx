import { useEffect, useState } from "react";

// component lifesycle
// 1 mount
// 2 state update
// unmount
//                     count  0                     count 1                       count 2
// initial render => state update => re-render => state update => re-render => state update  =>

const Timer = () => {
  const [count, setCount] = useState(0);

  console.log(count);

  // useEffect(() => {
  //   // const timerId = setInterval(() => {
  //   //   setCount(count + 1);
  //   // }, 1000);
  //   document.addEventListener("click", callback);

  //   return () => document.removeEventListener("click", callback);
  // }, [count]);

  return (
    <div>
      <p>{count}</p>
    </div>
  );
};

export default Timer;
