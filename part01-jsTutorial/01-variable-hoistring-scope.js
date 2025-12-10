//"use strict";//chế độ nghiêm khắc, code sai là báo lỗi 
// 01-variable-hoistring-scope
// comment: ghi chú
console.log("Bài 1: variable - hoisting - scope");
//cách khai báo biến: 3 cách
//ưu điểm; flexible cho mọi ngôn ngữ, dễ khai báo biến
//nhược điểm: dễ bug, cần phải xử lí nhiều hơn
// 1 - var: phổ biến trc 2015, xuất hiện từ phiên bản ES6 (EcmaScript)
//ngôn ngữ hướng kịch bản, khi 1 sk xảy ra, tui sẽ xử lí theo th đó
var name1 = "Điệp đai chẹp";
console.log(name1);
name1 = "điệp 10 đỉm";//re-assigning
console.log(name1);

//điều j xảy ra nếu khai báo mà kh gán giá trị
var age;//undefined: ch định nghĩa dc
console.log(age);
age = 10;
console.log(typeof age);
console.log(age);

//quy tắc đặt tên biến
//1. kh bắt đầu bằng số
//2. cammelCase, underscore,PascalCase(UpperCamelCase)
//được phép dùng _(private) và $(protected) ở đầu 
// var refresh_token: dành cho dữ liệu lấy từ database, cái này là underscore

//hoisting với var: (hoisting: móc ngược lên)
//đây là tính năng, kh phải bug
console.log(msg);//undefined
var msg = "Hello";
console.log(msg);

//Normal mode (kh báo lỗi) | useStrictMode: báo lỗi vì 
//kh dùng var nên kh có hoisting
message = "Thông báo";
console.log(message);

//let: ES6 | const: hằng số
// let và const giống var nhưng mà kh hoisting
// console.log(msg1);//bug vì kh hoisting
// let msg1 = "Hello1";
// console.log(msg1);

// const là hằng số
// const a = 10;
// a  = 11;

//const vs object: đối tượng
//bản chất mảng và object đều là con trỏ lưu địa chỉ
const profile = {
    name: "toàn",
    height: 160,
};
profile.name = "Toàn Cao";

//cái này là lỗi kh dc lm z
// profile = {
//     name: "toàn cao",
//     height: 160,
// }; 

//const vs array
const array1 = [1,2,3,4,5,6];
array1.push(7);
//lỗi nha 
// array1 = [1,2,3,4,5,6,7];

//Scope: pahmj vi hoạt động
//global scope: toàn cục
//function scope: trong hàm, nội bộ hàm ms thấy dc
//block scope: cục bộ

//let | const không có hoisting | var có hoisting kể cả có bật (use strict)
//             có blockScope    |       out blockScope


