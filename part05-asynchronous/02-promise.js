//02-promise
//Promise là 1 lời hứa diễn ra trong tương lai: a sẽ làm điều j đó
//Promise are eager not lazy:
//Minh hứa rằng "hứa sẽ học bài kĩ hơn vào t3 tuần sau"
// nếu kh thì "sẽ bị méc Khang"
//còn nếu học đầy đủ thì "xóa sẹo cho em"

//một promise(lời hứa) sẽ luôn có 3 trạng thái
//      vd: "hứa sẽ học bài kĩ hơn vào t3 tuần sau"
//nếu thành công: "nhận dc 1 nụ hôn của ny"
//nếu thất bại:"1 sự thất vọng"

//pending: đang chờ kqua

//hôm đó Minh cố gắng hc hành, chăm chỉ, dc bạn bè ủng hộ, ngày nào cx ôn bài
//tự tin, lên khảo bài => thuộc luôn
////onFulfilled: cái promise sẽ trả ra resolve ("nhận dc 1 nụ hôn của ny")

//về nhà Minh chẳng ôn j, chơi bời,xem phim... => kh thuộc bài
////onRejected: cái promise sẽ trả ra 1 reject("1 sự thất vọng")

//cú pháp Promise:
// new Promise((resolve,reject) => {});//FA
// new Promise(function (resolve,reject) {});//FD

//tạo bối cảnh để vdu Promise:
//  --vai trò: đấng sáng tạo
// let wallet = 5200;

//  --vai: Anh trai có lời hứa vs cô gái
// //"anh sẽ mua cho em chiếc cà rá 5000$"
// let p1 = new Promise((resolve,reject) =>{
//     if(wallet >= 5000){
//         resolve("1 nụ hôn");
//     }else{
//         reject("thất vọng")
//     }
// });

// //--vai: cô gái kiểm chứng lời hứa
// p1.then((value) =>{
//     console.log("Vào dc đây có nghĩa là anh trai đã hoàn thành lời hứa");
//     console.log("Em tiến hành trao cho anh " + value);
// }).catch((error) => {
//     console.log("Code vào dc đây nghĩa là anh trai đã thất bại");
//     console.log("Em sẽ nhìn ảnh vs cái nhìn đầy sự " + error);
// })

//thử chuyển 1 asyn callback thành 1 promise
// let data;

//mô phỏng server mất 3s để lấy dữ liệu
// setTimeout(() => {
//     data = {name: "Điệp", age: 24};
//     console.log("hello");
// },3000);
//in ra data thu dc sau 3s
// console.log(data);

//dùng promise để khắc phục vc bất đồng bộ này
//ép server phải hứa vs mình rằng "sau 3s thì đưa data cho tui nha"
//vậy thì server sẽ tiến hành tạo ra 1 lời hứa
// let p2 = new Promise((resolve,reject) =>{
//     setTimeout(() =>{
//         resolve({name: "Điệp", age: 24});
//     },3000);
// })
//kiểm chứng: mình
// p2.then((value) => {
//     let data = value;
//     console.log(data);
// });

//từ 0s đến 3s là lời hứa dg pending (server dg phân tích)
//sau ptich thì nó ms trả ra kqua (resolve | reject)

//sau này khi mình kiểm chứng thì mình nên dùng cả then và catch
//nhg vì mình cx dg đóng vai server, nên mình bt server này
// chỉ resolve => chắc chắn onFulFilled => dùng .then

//Promise are eager not lazy
//vd: cách cùi
// let a = 1;

// let p3 = new Promise((resolve,reject) => {
//     a++;
// });
// console.log(a);

//Cách 2: hơi cùi : function
// let val = 1;
// function ahihi() {
//     let p3 = new Promise((resolve,reject) =>{
//         val++;
//     });
//     return p3;
// }
// ahihi();
// console.log(val);

//Cách 3: arrow
// let a = 1;
// let p3 = () => 
//     new Promise((resolve,reject) => {
//         a++;
//     });
//p3.then()

//-------------
// 1 promise chỉ có thể rơi vào 1 trong 3 trạng thái th,
//pending | onFulFilled     |onRejected
//          resolve         |reject
//          then            |catch
//2 thg resolve và reject rất giống return
//resolve ném gtri cho then dưới dạng value khi ktra
//reject ném gtri cho catch dưới dạng error khi ktra

//resolve và reject sẽ kh lm cho code dừng lại như return
//resolve và reject trong Promise, ai dc chạy trc thì sẽ qđinh
//          promise đó ở trạng thái nào

//tạo ra 1 lời hứa
// let p4 = () => {

//     return new Promise((resolve,reject) => {
//     resolve("ahihi");
//     reject("lỗi ròi");
//     console.log("xin chào mng");
//     });
// };
//xác thực
// p4().then((value) => { 
//     console.log("Thành công " + value);
// })
// .catch((error) => {
//     console.log("Thất bại có " + error);
// });

//cách viết hay hơn
// p4().then(
//     (value) => {
//     console.log("Thành công " + value);
//     },
//     (error) => {
//         console.log("Thất bại có " + error);
//     }
// );

//*1.nếu ta return trong then | catch thì em sẽ đưa lời hứa của em thành onFulFilled
// let p5 = () => {
//     return new Promise((resolve,reject) => {
//         reject("Lỗi chà pá");
//     });
// };
// p5().then((value) => {})
//     .catch((error) => {
//         console.log("p5 đã thất bại nên bị " + error);
//         return "Lê Hồ Điệp"// return Promise.resolve("Lê Hồ Điệp")
//     })
//     .then((value) => {
//         console.log("lần này anh sẽ có " + value);
//     })

//*2. throw trong then | catch thì sẽ đưa lời hứa về onRejected
//  let p5 = () => {
//      return new Promise((resolve,reject) => {
//         resolve("vui ghe");
//      });
// };
// p5().then((value) => {
//     console.log("gtri nhận dc sau lời hứa p5 là " + value);
//     throw "ahhaha";// return ra Promise.reject("ahaha")
// }).catch((error) => {
//     console.log("p5 đã thất bại nên bị " + error);
//     return "Lê Hồ Điệp"// return Promise.resolve("Lê Hồ Điệp")
// })
// .then((value) => {
//     console.log("lần này anh sẽ có " + value);
//     throw "hehe"
// })
// .catch((error) => {
//     console.log("Lối nè " + error);
// })
//gặp throw thì tìm catch gần nhất, return thì tìm catch gần nhất

//dùng promise để xử lí bất đồng bộ
//vd thực tế, ta dg có 2 task cần làm
//task1: lấy profile từ server về (3s)
//task2: lấy article từ server về (2s)

//getProfile: hàm mô phỏng vc lên database lấy dữ liệu về mất 3s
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

//nếu 2 tác vụ này độc lập: 3s
// getProfile().then((value) => {
//     console.log("profile thu dc " + value);
// });
// getArticle().then((value) => {
//     console.log("Article list thu dc " + value);
// });

//nếu như 2 task trên là nguyên nhân kqua: 5s
// getProfile().then((value) =>{
//     console.log("profile thu dc " + value);
//     getArticle().then((value) =>{
//         console.log("Article list thu dc " + value);
//     });
// }); // promise hell, kh viết như z

//Cách chuẩn nè:
getProfile().then((value) => {
    console.log("profile thu dc " + value);
    return getArticle();
    })
    .then((value) => {
    console.log("Article list thu dc " + value);
    })
