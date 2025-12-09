// POINT アロー関数の使い方
function fn(number) {
  return number * 2;
}

console.log(fn(2));


// POINT アロー関数の使い方
const fnArrow = number =>{
  // 関数内でconsole.logを使用することは、関数型プログラミングの原則に反する。
  console.log(number);
  // 関数内でconsole.logを使用することは、関数型プログラミングの原則に反する。
  return number * 2;
};

const fnArrowObj = number => ({ result: number * 2 });

console.log(fnArrowObj(2));