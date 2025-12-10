import { useState } from "react";

const Example = () => {
  // POINT useStateを用いてcountとsetCountを定義
  const [count, setCount] = useState(0);

  //カウントアップ関数
  const countUp = () => {
    setCount(count + 1);
  }

  //カウントダウン関数
  const countDown = () => {
    setCount(count - 1);
  }


  return (

    <>
      <h3>練習問題</h3>
      <p>現在のカウント数: {count}</p>
      <button onClick={countUp}>+</button>
      <button onClick={countDown}>-</button>
    </>
  );
};

export default Example;
