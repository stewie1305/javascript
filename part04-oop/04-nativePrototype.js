/*-thuộc tính prototype của constructor function dc sdung rộng rãi
trong js
- mọi constructor function đều sẽ có prototype
-tổng kết khái niệm như sau:
--[[prototype]]: là 1 thuộc tính ẩn của object
nó là đại diện cho prototype thực thể
 (phiên bản hiện thực hóa của prototype)
--__proto__: là get và set (Accessor property) của [[prototype]]
*/
let obj = {}; //1 đối tượng kh có thuộc tính
// obj = new Object();
console.log(obj.toString());//[object Object]
console.log(obj.__proto__);//class Object
console.log(obj.__proto__ == Object);//F
console.log(obj.__proto__ == Object.prototype);//T, lúc này ra dc class Object
console.log(Object.prototype.__proto__);//null
console.log(obj.__proto__.__proto__);//null

//mảng 
let mang1 = [1,2,3];
console.log(mang1.__proto__);//class Array
console.log(mang1.__proto__ == Array.prototype);//T
console.log(Array.prototype.__proto__);//class Object
console.log(Array.prototype.__proto__ == Object.prototype);//T
console.log(mang1.__proto__.__proto__.__proto__);//null
console.log(mang1.__proto__.__proto__ == Array.prototype.__proto__);//T | class Object

//mang1.toString() thì nó sẽ xài toString của Object hay của Array
console.log(mang1.toString());//1,2,3

//
let a = 5;
console.log(a.__proto__);//class Number
console.log(a.__proto__ == Number.prototype);//T
