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

  // JSXを作成した場合のpropsを確認
  console.log(
    (
      <div>
        <h1>Hello!</h1>
        <h2>Good to see you.</h2>
      </div>
    ).props
  );

  // React.createElementを使ってJSXを作成
  return React.createElement(
    // タグ名
    "div",    // 第一引数はタグ名
    // 属性
    null,    // 第二引数は属性
    // 子要素
    React.createElement("h1", null, "Hello!"),    // 第三引数は子要素
    React.createElement("h2", null, "Good to see you.")    // 第四引数は子要素  
  );
};

export default Example;
