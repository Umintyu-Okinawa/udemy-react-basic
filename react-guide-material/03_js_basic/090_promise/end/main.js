// POINT 非同期処理（Promise）
let a = 0;

// POINT Promiseの使い方
new Promise((resolve, reject) => {
    
    setTimeout(() => {
        a = 1;
        resolve(a)
    }, 2000);
}).then((b) => {
    console.log(b);
    return b;
}).then((b) => {
    console.log(b);
}).catch((c) => {
    console.log('catchが実行', c)
})


// POINT Promiseの使い方    catchが実行
new Promise((resolve, reject) => {
    setTimeout(() => {
        a = 1;
        reject(a)
    }, 2000);
}).then((b) => {
    console.log(b);
    return b;
}).catch((c) => {
    console.log('catchが実行', c)
})
