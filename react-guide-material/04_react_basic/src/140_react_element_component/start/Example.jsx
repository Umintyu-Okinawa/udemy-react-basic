// POINT React Elementはコンポーネントのインスタンス！！

import React from "react";

const Bye = () => {
      return <h2>GoodBye!</h2>;
}

// React Elementを作成
const Example = () => {
  return (
    <div>
      <Bye/>
    </div>
  );
};


// React Elementを確認
console.log(Example());

export default Example;

