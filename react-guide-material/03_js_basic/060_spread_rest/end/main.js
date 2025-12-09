// POINT スプレッド演算子の使い方
const nums = [3, 1, 4, 1, 5, 10, 2, 6];

const result = Math.max(...nums);
console.log(result);

// POINT スプレッド演算子で配列を結合する
let arr1 = [1, 2, 3];

// POINT スプレッド演算子で配列を結合する
let arr2 = [4, 5, 6];

// POINT スプレッド演算子で配列を結合する
let newArr = [...arr1, 10, ...arr2 ];

// POINT スプレッド演算子で配列を結合する
let newArr1 = arr1;

// POINT スプレッド演算子で配列を結合する
console.log(newArr);

// POINT スプレッド演算子でオブジェクトを結合する
const obj = {
  name: "Tom",
  age: 22,
};

// POINT スプレッド演算子でオブジェクトを結合する
const newObj = { ...obj };
newObj.name = 'John';

// POINT スプレッド演算子でオブジェクトを結合する
console.log(newObj, obj);

// POINT スプレッド演算子で関数の引数を展開する
const restA = (...argA) => console.log(argA);
restA(1, 3)

// POINT スプレッド演算子で関数の引数を展開する
const restB = (n, ...argB) => console.log(argB);
restB(1, 3, 4)
