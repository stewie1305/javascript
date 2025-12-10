//03-F-prototype
//trong js nta thíc dùng function hơn là class
//trong java nếu muốn tạo object (bức tượng)
// e phải thông qua class (cái khuôn) -> constructor(cái phễu)
//bên js: ta có constructor độc lập (dùng 1 hàm là xong)
//tức là 1 func để tạo obj mà kh cần tới Class nào cả
function Car(name,price){
    this.name = name;
    this.price = price;
    //prototype: Class Car
};
// class Car{
//     constructor(name,price){
//         this.name = name;
//         this.price = price;
//     };
// };
let audi = new Car("audi","2 tỏi");
console.log(audi);
//Audi dc tạo từ function Car
/*
Audi{
    name: audi
    price: 2 ty
    [[prototype]]:prototype của function Car => class Car
                                                    constructor: function Car
                                                            prototype: class Car

}


*/
let factory = {
    date: 2023,
};

Car.prototype = factory;

let rollRoyce = new Car("RR", "1.2 Tỷ");
/*
rollRoyce{
    name: RR;
    price: 1,2 tỷ
    [[prototype]]: factory {
        date: 2023,
    }
}
*/
console.log(rollRoyce);
// => js kh đảm bảo đúng constructor mà ta cần
// nếu như ta chủ động thay thế prototype của constructor

//Ôn lại các khái niệm trên
//F.prototype: mặc đinh là thuộc tính của constructor function
//mỗi function đều có thuộc tính prototype
//prototype mặc định là object chứa thuộc tính là constructor
//trỏ ngc lại function constructor đó

function Animal(name){
    this.name = name;
    /*
    //prototype: class Animal{
        constructor(name){
        this.name = name;
            prototype: class Animal{
            
            }
        }
    }
    */
}
console.log(Animal.prototype);//class Animal
console.log(Animal.prototype.constructor == Animal);//true
let dog = new Animal("chí qa");
console.log(dog.__proto__);//class Animal
console.log(dog.__proto__ == Animal.prototype);//true
console.log(dog.__proto__.constructor == Animal);//true

let newPet = new dog.__proto__.constructor("newPet");
console.log(newPet);