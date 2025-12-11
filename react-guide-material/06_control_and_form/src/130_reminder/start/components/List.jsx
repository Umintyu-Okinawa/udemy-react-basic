//コンポーネント作成
const List = ({todos, deleteTodo}) => {
    //関数定義
    const complete = (id) => {
        //deleteTodoを呼び出し
        deleteTodo(id)
    }
    //レンダリング
    return (
        <div>
            {todos.map(todo => {
                //todoをレンダリング
                return (
                    <div key={todo.id}>
                        <button onClick={() => complete(todo.id)}>完了</button>
                        <span>{todo.content}</span>
                    </div>
                )
            })}
        </div>
    );
}

export default List;