// POINT useStateは[ 値、変更用の関数 ]を返す
import { useState } from "react";

// POINT 分割代入で取得
const Example = () => {

  // POINT useStateは[ 値、変更用の関数 ]を返す
 let[val, setVal] = useState();

 /* POINT 入力状態をstateで管理する標準的な書き方 */
  return ( 
    <>

      <input 
      type="text" 
      onChange={(e) => {
        //const setFn = valArry[1];

        // 変更用の関数を呼び出して、stateを更新する
        setVal(e.target.value);

      }} /> = {val}
    </>
  );
};

export default Example;
