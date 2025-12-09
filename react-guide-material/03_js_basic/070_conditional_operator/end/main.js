// POINT 三項演算子（ ? : ）の使い方

const a = 0;

// POINT 三項演算子（ ? : ）の使い方
let resultA = a ? 10 : -10;

 if(a) {
   resultA = "true";
 } else {
   resultA = "false";
}

// POINT 三項演算子（ ? : ）の使い方
console.log(resultA);

function getResult() {

  return a ? "true" : "false";
}

console.log(getResult());
