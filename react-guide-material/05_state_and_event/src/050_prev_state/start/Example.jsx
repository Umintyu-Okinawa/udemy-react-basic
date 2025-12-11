import { useState } from "react";

const Example = () => {
    // POINT 前のstateの値を取得する
const [count, setCount] = useState(0);

//カウントアップ関数
const countUp = () => {
    setCount(count + 1);
    setCount(prevstate => prevstate + 1);
    console.log(count);
}

//カウントダウン関数
const countDown = () => {
    setCount(count - 1);
}


    return (
        <>
        <p>現在のカウント数 : {count}</p>
        <button onClick={countUp}
        >+</button>
        <button onClick={countDown}
        >-</button>
        </>
    )
  
};

//エクスポート
export default Example;
