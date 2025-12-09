// POINT DOMとイベントリスナ
const h1Element = document.querySelector('h1');

// POINT イベントリスナの登録方法
console.dir(h1Element);

// POINT イベントリスナの登録方法
console.log(h1Element.textContent);

// POINT イベントリスナの登録方法
h1Element.textContent = '変更後のタイトル';

// POINT イベントリスナの登録方法
const btnEl = document.querySelector('button');


const helloFn = (e) => {

  console.dir(e.target.textContent);

  console.log('hello')

};


btnEl.addEventListener('click', helloFn)