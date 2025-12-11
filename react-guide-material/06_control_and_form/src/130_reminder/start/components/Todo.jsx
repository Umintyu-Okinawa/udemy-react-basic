import { useState } from "react";
import List from "./List";
import Form from "./Form";

//コンポーネント作成
const Todo = () => {
  //初期値
  const todosList = [
    {
      id: 1,
      content: "店予約する",
    },
    {
      id: 2,
      content: "卵買う",
    },
    {
      id: 3,
      content: "郵便出す",
    },
  ];

  //状態管理
  const [todos, setTodos] = useState(todosList);

  //関数定義
  const deleteTodo = (id) => {
    //新しいtodosを作成
    const newTodos = todos.filter((todo) => {
      //idが一致しないものを残す
      return todo.id !== id;
    });

    //新しいtodosをセット
    setTodos(newTodos);
  };

  //関数定義
  const createTodo = (todo) => {
    //新しいtodosを作成
    setTodos([...todos, todo]);
  };

  //レンダリング
  return (
    <>
      <List todos={todos} deleteTodo={deleteTodo} />
      <Form createTodo={createTodo} />
    </>
  );
};
//エクスポート
export default Todo;
