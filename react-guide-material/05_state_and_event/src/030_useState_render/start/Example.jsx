import { useState } from "react";

// POINT stateとレンダリングの仕組み
const Example = () => {
  let displayVal;
  let [ val, setVal ] = useState();
  console.log('再レンダリングされました');
  return (
    <>
      <input
        type="text"
        onChange={(e) => {
          // POINT stateの更新は予約される（すぐには更新されない。）
          console.log(e.target.value);
          // 変更用の関数を呼び出して、stateを更新する
          setVal(e.target.value);
          // displayVal = e.target.value;
        }}
      />
      = {val}
    </>
  );
};

export default Example;
