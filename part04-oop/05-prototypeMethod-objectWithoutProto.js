//05- prototypeMethod-objectWithoutProto
//các phương thức liên quan đến prototype và điều j xảy ra nếu như Object
//của cta 0 có [[prototype]]

//cta dg code ở 2024, ai cx bt __proto__ là gì, xài ntn nhưng
//Phải xem như __proto__ đã bị loại bỏ, giờ mình sẽ dùng những method khác 
//để thay thế cho __proto__

//Object.getPrototypeOf(obj)
//Object.setPrototypeOf(obj,newProto)
//Object.create(proto, {descriptor}?)
//      tạo ra object rỗng có [[prototype]] là proto
//      và có thuộc tính như bộ mô tả

//prototypal inheritance: kế thừa nguyên mẫu
let animal = {
    eat: true,
    //[[prototype]]: Object.prototype => class Object
};
console.log(Object.getPrototypeOf(animal));//class Object
console.log(Object.getPrototypeOf(animal) == Object.prototype);//T

//cách 1:
// let rabbitYellow = {
//     jump: true,
// // rabbitYellow.__proto__ = animal,//illigal
// };
//cách viết tiêu chuẩn
// Object.setPrototypeOf(rabbitYellow,animal);

//cách 3:
// let rabbitYellow = Object.create(animal);
// //có rabbitYellow là {} có [[prototype]] là animal
// rabbitYellow.jump = true;

//cách 4:
 let rabbitYellow = Object.create(animal,{
    jump: {value: true, writable: false, enumerable: false, configurable: true},
});
//rabbitYellow là {} có [[prototype]] là animal
//và thuộc tính jump vs bộ mô tả
console.log(rabbitYellow);

//học cách sao chép
//làm sao để clone đc rabbitYellow
//C1: spread:... toán tử phân rã destructuring
//sao chép bth, kh sao chép dc bộ cờ, kh sao chép [[Prototype]]
let objClone = {...rabbitYellow};
console.log(objClone);

//C2: Object.definedProperties()
objClone = Object.defineProperties({},
    Object.getOwnPropertyDescriptors(rabbitYellow)
);
console.log(objClone);
//sao chép dc bộ cờ, nhma lại kh clone dc [[Prototype]]

//C3: Object.create(proto, {descriptors})
objClone = Object.create(
    Object.getPrototypeOf(rabbitYellow),
    Object.getOwnPropertyDescriptors(rabbitYellow)
);
console.log(objClone);

//II-Very plain Object: Object siêu phẳng | Base object
//[[prototype]]: có thể là object, class, null nhg kh thể là String
// let obj = {};//tạo ra object rỗng
// obj.__proto__ = "ahihi";
// console.log(obj);

//Object siêu phẳng
 let obj = Object.create(null);//tạo ra {} có [[prototype]] là null
obj.__proto__ = animal;
console.log(obj);

