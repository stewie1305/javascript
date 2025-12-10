//02-Prototypal-Inheritance
// Prototypal-Inheritance: kế thừa nguyên mẫu (kế thừa 2 Object vs nhau)
//[[Prototype]]
//trong object luôn có 1 thuộc tính ẩn tên là [[Prototype]]
//có rất nhiều cách để sdung dc thuộc tính ẩn này
//1 trong những cách phổ biến nhất là thông qua 
//getter và setter(accessor Prop) tên là __proto__
let longEar = {
    ear: "long",
};

let pinkRabbit = {
    jumps: true,
};

let congido = {
    eat: true,
    walk(){
        console.log("tui chạy bộ nè");
    },
};

congido.__proto__ = pinkRabbit;
congido.__proto__.__proto__ = longEar;
//con: congido
//cha: pinkRabbit
//ông: longEar
//congido > pinkRabbit > longEar
pinkRabbit.height = 10;
console.log(congido.height);//10
console.log(longEar.height);//kh dc

//từ congido mình muốn update prop ear của longEar thành "short" thì sao
congido.ear = "short";//js nó sẽ tránh tác động vào thg cha =
//cách là nó sẽ tự tạo 1 prop ear = "short" cho riêng nó
//congido có 2 cái prop ear
// console.log(congido.ear);//short
// console.log(congido.__proto__.__proto__.ear);//đào sâu zô phả hệ để lấy long
console.log(congido);
congido.__proto__.__proto__.ear = "short";//biến longEar thành "short"
console.log(congido.ear);

//lưu ý về __proto__:
//trc ES6(2015): kh có cách nào dc xem là chính thống để truy cập
//vào [[prototype]] của 1 Object
//hầu hết các trình duyệt đều thêm 1 accessor prop có tên là __proto__
//__proto__ kh phải là thuộc tính của [[prototype]] mà là
//accessor prop của [[prototype]]
//__proto__ tính đến 2024 vẫn ch bị loại bỏ khỏi js
//__proto__ sau này dc thay =
//Object.getPrototypeOf(obj)
//Object.setPrototypeOf(obj,obj2)

//nâng cao
let student = {
    lastName: "Điệp",//value prop
    firstName: "Lê",//value prop

    //Accessor Property
    //get
    get fullName(){
        return this.firstName + " " + this.lastName;
    },

    set fullName(newName){
       [this.firstName,this.lastName]= newName.split(" ");
    },
};
let user = {
    isUser: true,
    __proto__: student,
};
user.fullName = "khủng long";
console.log(user);
