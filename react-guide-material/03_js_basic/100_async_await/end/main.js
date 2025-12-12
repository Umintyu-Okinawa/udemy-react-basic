// POINT 非同期処理（await/async）
let a = 0;

// POINT 非同期処理（await/async）
init();

// POINT 非同期処理（await/async）
async function init() {

    // POINT 非同期処理（await/async）   try/catch
    try {
        const result = await new Promise((resolve, reject) => {
            setTimeout(() => {
                a = 1;
                reject(a)
            }, 2000);
        })
            console.log(result);
    } catch(e) {
        console.log('catchが実行', e)
    }
    
    // }).catch((c) => {
    //     console.log('catchが実行', c)
    // })
    
}





// // POINT 非同期処理（await/async）
// let a = 0; // ① 変数 a を 0 で初期化します。

// // POINT 非同期処理（await/async）
// init(); // ② init() 関数を呼び出します。非同期処理の実行開始です。

// // POINT 非同期処理（await/async）
// async function init() {
// // async キーワード: この関数が非同期処理を含み、内部で await を使えるようにします。

//     // POINT 非同期処理（await/async）   try/catch
//     try {
//         // try ブロック: 実行したい処理を囲みます。エラーが発生した場合、catchブロックへ移動します。
        
//         // await: この Promise が解決（resolve）または拒否（reject）されるまで、関数の実行を一時停止します。
//         const result = await new Promise((resolve, reject) => {
//         // new Promise(): 新しい Promise オブジェクトを作成します。非同期処理の「約束」を表します。
//         //                Promise コンストラクタ（関数）は、(resolve, reject) という2つのコールバック関数を受け取ります。
            
//             // setTimeout(): ブラウザ/Node.jsが提供するメソッド。指定時間後に処理（コールバック関数）を一度だけ実行します。
//             //              これは非同期処理の代表例です。
//             setTimeout(() => {
//                 a = 1;      // 2秒後、変数 a の値を 1 に変更します。
                
//                 // reject(a): Promise を「失敗」（拒否）の状態にします。
//                 //            reject() に渡された値 (a=1) が、catch ブロックの引数 e に渡されます。
//                 reject(a) 
//                 // もし成功させたい場合は resolve(a) を呼び出します。
//             }, 2000); // 2000ms = 2秒後にコールバック関数を実行する
//         })
        
//         // この行は、上の Promise が reject されたためスキップされます。
//         console.log(result); 
        
//     } catch(e) {
//         // catch ブロック: try ブロック内の await 処理が reject (失敗) された場合に実行されます。
//         // e には reject(a) で渡された値 (1) が入ります。
//         // console.log(): JavaScript標準のメソッド。コンソールに出力します。
//         console.log('catchが実行', e) // 出力: catchが実行 1
//     }
    
//     // }).catch((c) => { 
//     //     console.log('catchが実行', c)
//     // })
//     // ↑ コメントアウトされたこの部分は、Promiseチェーン（旧来の非同期処理の書き方）で、try/catchを使う場合は不要になります。
// }