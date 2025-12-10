// POINT JSXはあくまでJSオブジェクト！！


import React from "react";


const Example = () => {
  const sample1 = <h1 className="greeting">Hello World</h1>;

  // React.createElement("h1", {
  //   className: "greeting"
  // }, "Hello World");

  
  const sample2 = (
    <div>
      <h1>Hello!</h1>
      <h2>Good to see you.</h2>
    </div>
  );

//   console.log(
//     (
//       <div>
//         <h1>Hello!</h1>
//         <h2>Good to see you.</h2>
//       </div>
//     ).props
//   );

  // React.createElementを使ってJSXを作成
  return React.createElement(
    "div",    // 第一引数はタグ名
    null,    // 第二引数は属性
    React.createElement("h1", null, "Hello!"),    // 第三引数は子要素
    React.createElement("h2", null, "Good to see you.")    // 第四引数は子要素  
  );
};

export default Example;
