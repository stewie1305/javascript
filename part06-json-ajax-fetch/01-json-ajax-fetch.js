//01-json-ajax-fetch
//JSON: Javascript object notation
//là một chuỗi dc viết dưới dạng js object
//dùng để lưu trữ và trao đổi dữ liệu giữa các nền tảng
//có thể lưu trữ các dạng sau: number, string, boolean, array, object, null
//kh nên lưu null, mà nên lưu chuỗi rỗng ""
//có 2 thao tác chính: JSON.parse() và JSON.stringtify

const obj1 = {
    name: "địp đẹp chai",
    age: 22,
    status: "Hay dận dỗi",
    study(){
        console.log("Hello");
    },
};
let myJson = JSON.stringify(obj1);
console.log(obj1);
console.log(myJson);

//cú pháp của JSON
//với object thì data là cặp key: value
//data dc ngăn cách bởi dấu,
//object thì vẫn nằm trong {}, còn array vẫn nằm trong []
//string dc bọc trong ""
//key phải là string và nằm bên trong ""
//kh lưu dc method và function

//đoán đáp án
let arr = ["cam",22, "chuối", "ổi"];
//'["cam",22, "chuối", "ổi"]'
let a = 1 //'1'
let str = "ahihi"; //'"ahihi"'
let bool = true; // 'true'


//AJAX: asynchronous javascript and XML
//ajax kh phải là ngôn ngữ lập trình
//AJAX là kết hợp của nhiều công nghệ
//  HTML: hiển thị dữ liệu
//  CSS: trang trí giao diện
//  JS: xử lí logic
//  XML: định dạng dữ liệu
//  JSON: định dạng dữ liệu

//AJAX: giúp mình ptrien ứng dụng web và đọc dữ liệu 
//từ server trả về
//  -giúp gửi dữ liệu lên server ở chế độ ngầm
//  -cập nhật trang web mà kh cần reset trang
//  -là nền tảng phát triển sau này của react, angular, vue

//bộ giao thức giúp các server tương tác vs nhau
//1. XMLHttpRequest(XHR): (video)

//2. FetchAPI: cung cấp cho mình khả năng gửi request / nhận response từ server
//fetch dùng công nghệ Promise => fetch là hàm trả ra promise
//endpoint trong mockAPI dc hiểu là resource | collection | table
const baseUrl = "https://66fbf43c8583ac93b40df3b7.mockapi.io";
//tạo request yêu cầu server hứa rằng sẽ trả dữ liệu của toàn bộ users cho mình
//dùng fetch
// fetch(`${baseUrl}/users`).then((response) => {
//     //khi nhận kiện hàng thì phải xem
//     // console.log(response);
//     if(response.ok){
//         return response.json();//khui kiện
//     }else{
//         throw new Error(response.statusText);
//     }
// }).then((data) => {
//     console.log(data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//Demo post 1 user mới vào users
// fetch(`${baseUrl}/users`,{
//     method: "POST",
//     headers:{
//         "Content-Type": "application/json",
//     },
//     body: JSON.stringify({name: "Địp đẹp chai"}),
// })
//     .then((response) => {
//     //khi nhận kiện hàng thì phải xem
//     // console.log(response);
//     if(response.ok){
//         return response.json();//khui kiện
//     }else{
//         throw new Error(response.statusText);
//     }
// }).then((data) => {
//     console.log(data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });