import { useState } from "react";

// Exampleコンポーネント
const Example = () => {

  // stateを定義
  const [count, setCount] = useState(0);

  // コンポーネントを返す
  return (
    <>
      <CountResult title="カウント" count={count} />
      <CountUpdate setCount={setCount} />
      
      
    </>
  );
};

// CountResultコンポーネント
const CountResult = ({ title, count }) => <h3>{title}: {count}</h3>

// CountUpdateコンポーネント
const CountUpdate = ({ setCount }) => {
  const countUp = () => {
    setCount(prev => prev + 1);
  };
  // カウントダウン関数
  const countDown = () => {
    setCount(prev => prev - 1);
  };

  // ボタンを返す
  return (
    <>
      <button onClick={countUp}>+</button>
      <button onClick={countDown}>-</button>
    </>
  );
};

// エクスポート
export default Example;
