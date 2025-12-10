//03-async-await
//ngày xưa nta dùng callback để xử lí bất đồng bộ dễ bị callback hell
//sau ES6: thay = Promise
//ES7: Async Await dùng để kết hợp vs promise
//1 hàm Async là 1 hàm return về Promise

function handle(){
    return Promise.resolve("ahihi");
}

 async function handle(){
    return "ahihi";//return Promise.resolve("ahihi");
}

//await
let getProfile = () =>{
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve ({name: "Địp đẹp chai", age: 22});
        }, 3000);
    });
};

let getArticle = () =>{
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve (["Hoàng tử bé", "Nhà giả kim", "Mèo dạy hải âu bay"]);
        }, 2000);
    });
};

//cách 1: 5s
// let getData = async () => {
//     let profile = await getProfile();
//     let article = await getArticle();
//     console.log(profile,article);
// };

// getData();
//cách 2: độc lập: 3s
// let getData = async () => {
//   let [profile,article] = await Promise.all([getProfile(),getArticle()]);
//     console.log(profile,article);
// };

// getData();

//I-xử lí lỗi
//mô phỏng server get data student nhg thất bại
let getStudent = () => {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            reject("lối kinh hoàng");
        }, 3000);
    });
};

//xử lí lỗi = promise
// getStudent().then((value) => {
//     console.log("ds svien nè " + value);
// })
// .catch((error) => {
//     console.log("server bị lổi nè " + error);
// })

//xử lí lỗi = async await
// let handle3 = async () => {
//     try{
//         let students = await getStudent();
//         console.log(students);
//     }catch(error){
//         console.log("server bị lổi " + error);
//     }
// }
//IIFE: immediately invokable function expression
(async () => {
    try{
        let students = await getStudent();
        console.log(students);
    }catch(error){
        console.log("server bị lổi " + error);
    }
})();

// let handle3 = async () => {
//     let students = await getStudent().then((value) => {
//         return value;
//     }).catch((error) => {
//         console.log("server bị lổi nè " + error);
//     });
// };


//** đừng bao h dùng async vs toán tử đồng bộ
//vd:
let x = 0;
let handle4 = async () =>{
    x += 1;
    console.log(x);
    return 5;//return 1 promise.resolve(5)
};
let handle5 = async () => {
    let tmp = await handle4();
    x += tmp;
    console.log(x);
};
handle5();
/*
async và sync là j
promise là j , promise map ntn
tạo promise như nào
xài như nào

xài promise để chạy tác vụ độc lập như nào, hoặc tác vụ dạng ng nhân- kqua
xài async await ntn
*/