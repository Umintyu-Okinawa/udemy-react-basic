import { useState } from "react";
//コンポーネント作成
const Form = ({ createTodo }) => {
  //状態管理
  const [enteredTodo, setEnteredTodo] = useState("");

  //関数定義
  const addTodo = (e) => {
    //イベントをpreventDefault
    e.preventDefault();

    //新しいtodoを作成
    const newTodo = {
      id: Math.floor(Math.random() * 1e5),
      content: enteredTodo,
    };

    //createTodoを呼び出し
    createTodo(newTodo);

    //入力をクリア
    setEnteredTodo("");
  };
  return (
    <div>
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={enteredTodo}
          onChange={(e) => setEnteredTodo(e.target.value)}
        />
        <button>追加</button>
      </form>
    </div>
  );
};

//エクスポート
export default Form;
