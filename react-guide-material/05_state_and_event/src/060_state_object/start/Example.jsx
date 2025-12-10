import { useState } from "react";


// POINT オブジェクト型のstateを変更する場合には必ず新しいオブジェクトを作成する！
const Example = () => {

  
  const personObj = { name: "Tom", age: 18 };
  const [person, setPerson] = useState(personObj);

  const changeName = (e) => {
    person.name = e.target.value;
    console.log({...person, name: e.target.value, age: 20 })
    setPerson({ ...person, name: e.target.value });
  }
  const changeAge = (e) => {
    setPerson({ ...person, age: e.target.value });
  }
  const reset = () => {
    setPerson({ name: "", age: "" });
  }

  return(
    <>
    <h3>Name:{person.name}</h3>
    <h3>Age:{person.age}</h3>
    <input type="text" value={person.name} onChange={changeName} />
    <input type="number" value={person.age} onChange={changeAge} />
    <div>
      <button onClick={reset}>リセット</button>
    </div>


  
    
    </>



  )
};

export default Example;
