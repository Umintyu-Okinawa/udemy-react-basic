// POINT 配列のmap、filterメソッドの使い方
const arry = [10, 20, 30, 40];
const newArry = [];


// POINT for文で配列の要素を2倍にする
for(let i = 0; i < arry.length; i++) {
  const val = arry[i] * 2;
  if(val > 50) {
    newArry.push(arry[i] * 2)
  }
}

console.log(newArry);

// POINT mapメソッドで配列の要素を2倍にする
// POINT filterメソッドで配列の要素を50より大きいものを抽出する
const newArry2 = arry.map(val => val * 2).filter(val => val > 50);
console.log(newArry2)

// POINT reduceメソッドで配列の要素を合計する
const sum = arry.reduce((acc, val) => acc + val, 0);
console.log(sum);