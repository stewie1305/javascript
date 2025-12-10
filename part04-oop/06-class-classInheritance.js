//06-class-classInheritance
//class là cái khuôn
//  bên trong class có constructor là cái phễu, prop,method
//class dùng constructor để tạo ra object(bức tượng)

class User{
    constructor(fullname){
        [this.firtName, this.lastName] = fullname.split(" ");
    }
    show(){
        console.log(`Toi tên ${this,firtName} và họ là ${this.lastName}`);
    }
}
let me = new User("Lê Điệp");
/*
diep{
    firstName: "Lê"
    lastName: "Điệp"
    [[Prototype]]: User.prototype => class User
                                        constructor
                                        show()
}
*/
console.log(me);//[[prototype]]: object, constructor là class User,
// constructor phải cùng tên vs class => [[prototype]] là class User
//console.log(diep.__proto__ == User.prototype);//T
console.log(typeof User);//function
console.log(User.prototype.constructor == User);//T, cấu trúc vòng tròn

//Class còn dc gọi vs tên khác là 'systactic sugar': cú pháp kẹo đường
//ám chỉ sự thay đổi về mặt systax cho ng ms dễ tiếp cận hơn
//

//tạo hàm có tên là student nhái lại class User
function Student(fullname){
    [this.firtName, this.lastName] = fullname.split(" ");
// this.show = function (){
//     console.log(`Toi tên ${this,firtName} và họ là ${this.lastName}`);
// };
}
Student.prototype.show = function () {
    console.log(`Toi tên ${this,firtName} và họ là ${this.lastName}`);
};

//điểm khác nhau giữa những class User và function Student là gì ?
//1. về cách xài
//let hung = User("thế hùng");lỗi
let hung = Student("thế hùng");//kh lỗi dù có new hay không
console.log(hung);
//Student bản chất cx chỉ là function th
//nếu new Student thì nó hiểu ta dùng function vs mục đích tạo obj
//nếu thiếu new thì Student dc hiểu là function bth thiếu return, kh có 
//return thì undefined

//2.về mặt hình ảnh
console.log(User);//class
console.log(Student);//function

//3.code bên trong class dc viết ở use Strict mode

//III- các class mà chúng ta tạo ở trên là class declaration
//class expression
let User1 = class Ahihi{
    constructor(fullname){
        [this.firtName, this.lastName] = fullname.split(" ");
    }
    show(){
        console.log(`Toi tên ${this,firtName} và họ là ${this.lastName}`);
    }
};
let obj = new User1("Tuấn Đèm");

/*Biểu diễn
tạo ra 1 hàm có khả năng tạo class
*/
function makeClass(){
    class Ahihi{
        constructor(fullname){
            [this.firtName, this.lastName] = fullname.split(" ");
        }
        show(){
            console.log(`Toi tên ${this,firtName} và họ là ${this.lastName}`);
        }
    }
    return Ahihi;
}
let User2 = makeClass();
/*compute Name*/
class User5 {
    firtName = "Nguyễn";
    ["show" + "Name"](){
        console.log("Hello");
    }
}
let hue = new User5();
hue.showName();
//symbol?

/*
3 phần cần ôn: Ôn bài cũ trong chương này
Ôn lại các method của Array
Ôn lại this
*/

//cảnh giác vs this trong Class
// class Button {
//     constructor(value){
//         this.value = value;
//     }
//     click(){
//         console.log("giá trị là " + this.value);
//     }
// }
// let btn = new Button("Ahihi");
/*btn{
    value: "Ahihi",
    [[prototype]]:Button.prototype => class Button{
                                        constructor
                                        click()
                                        }
}
*/
// btn.click();

//*** điều j sẽ xảy ra nếu như dùng hàm click() trong callback
//setTimeout(btn.click,3000);sau 3s thì ta có gtri là undefined
//btn.click: truyền 1 cthuc và chờ 3s thì chạy: đúng cách xài
//xui là cthuc trong btn.click này lại có this
//và sau 3s cthuc chạy thì kh có ai gọi cả => window.value = undefined

// setTimeout(btn.click(),3000);
//btn.click(): hàm chạy luôn và trả ra return, trc cả 3s: xài sai cách

//ước mơ: lm sao để sau 3s nó chạy và vẫn đúng
//C1:bọc callback vào 1 function khác
// setTimeout(() =>{
//     btn.click();
// },3000);

// //C2:bind để đưa this vào hàm click
// class Button1 {
//     constructor(value){
//         this.value = value;
//         this.click = this.click.bind(this);
//     }
//     click(){
//         console.log("giá trị là " + this.value);
//     }
// }
// btn = new Button1("Ahihi");
/*btn{
    value: "Ahihi",
    click()
    [[prototype]]:Button.prototype => class Button{
                                        constructor
                                        click()
                                        }
}
*/
// setTimeout(btn.click,3000);//"giá trị là Ahihi"
//btn.click lúc này là công thức của click ở trên, và cthuc ở trên đã dc 
//bind this rồi,nên chắc chắn sẽ bt this là ai
// => sau 3s nó sẽ chạy kèm this đã biết

//cách 3: dùng arrow function
// class Button2 {
//     constructor(value){
//         this.value = value;
//     }
//     click = () => {
//         console.log("giá trị là " + this.value);
//     };
// }
// btn = new Button2("Ahihi");
// setTimeout(btn.click,3000);

//II- class Inheritance: kế thừa thông qua class
//ngày trc js kh có class, nên ta phải kế thừa bằng prototype của constructor
//function hoặc dùng kế thừa nguyên mẫu __proto__ ([[prototype]])
//về sau khi có class thì ta có thể kế thừa = từ khóa "extends"

class Animal{
    constructor(name){
        this.name = name;
        this.speed = 0;
    };
    //method
    run(speed){
        this.speed = speed;
        console.log(`${this.name} runs with speed ${this.speed}`);
    }
    //method
    stop(){
        this.speed = 0;
        console.log(`${this.name} stands still`);
    }
};

let ani = new Animal("my animal");

class Rabbit extends Animal{
    constructor(name){
        super(name);//super: new Animal(name)
    }
    hide(){
        console.log(`${this.name} hides!!`);
    }
    stop(){
        setTimeout(() => {
            super.stop();
        },1000);
    }//bọc dô 1 cái hàm, dùng hàm FA để đá this ra cho stop() giữ lại
}

let yellowRabbit = new Rabbit("yellowRabbit");
yellowRabbit.hide();
yellowRabbit.run(6);
yellowRabbit.stop();//chạy hàm stop của con, 1s sau ms chạy hàm stop của cha

/*
yellowRabbit{
    name: "yellowRabbit"
    speed: 0;
    [[prototype]]: Rabbit.prototype => class Rabbit
}

Rabbit.prototype.__proto__: class Animal => Animal.prototype
Animal.prototype.__proto__: class Object => Object.prototype
Object.prototype.__proto__: null
*/
// console.log(yellowRabbit);

//class field
class Animal2 {
    name = "isAnimal"; //class field: trường giá trị, giá trị của class
    constructor(){
        console.log(this.name);
    }
}
class Rabbit2 extends Animal2 {
    name = "isRabbit";//class field
    constructor(){
        super(); // new Animal2()
    }
}
let ani2 = new Animal2();//isAnimal
let rb2 = new Rabbit2();//isAnimal
//class field thì kh có kế thừa, kh có overRide
//chỉ có overWrite
console.log(rb2);
console.clear();//xóa cônsole

//8-Static-property-method
class User9{
    name = "Điệp";
    static name2 = "Lan";
}
let obj3 = new User9();
console.log(obj3.name);//"Điệp"
console.log(obj3.name2);//"Lan" là sai (đúng bên java) | True là đc undefined
console.log(User9.name2);//"Lan"

//static với method
class Article {
    constructor(title, date){
        this.title = title;
        this.date = date;
    }
    static compare(ArticleA,ArticleB){
        return ArticleA.date - ArticleB.date;
    }
}
//tạo ra mảng lưu các bài báo
let articleList = [
    new Article("Hoài linh để quên 14 tỷ trong ngân hàng",new Date(2022,3,4)),
    new Article("Jack bán áo có chữ kí Messi để từ thiện",new Date(2022,0,6)),
    new Article("Người mua áo Messi dùng tiền từ thiện cho con của Jack",new Date(2022,8,20)),
]
articleList.sort(Article.compare);
console.log(articleList);
//Access modifier : đây là đại diện của tính đóng gói trong OOP ở js

//trong js chỉ chia ra 2 là Internal và External interface
// Internal interface - phương thức và thuộc tính chỉ có thể được truy cập bên trong các phương thức trong class, không phải từ bên ngoài.
// External interface - phương thức và thuộc tính có thể truy cập được từ ngoài và trong class.
// Trong Javascript, có 2 loại thuộc tính và phương thức:

// Public: có thể truy cập từ bất kỳ đâu. Nghĩa là external interface. Cho đến bây giờ thì chúng ta chỉ sử dụng thuộc tính public
// Private: có thể truy cập bên trong class. Nghĩa là internal interface
// Trong nhiều ngôn ngữ khác thì còn tồn tại trường "protected": chỉ có thể truy cập bên trong class và những class kế thừa.

// Trường Protected không được quy định trong Javascript ở cấp độ ngôn ngữ, những trong thực tế để cho tiện lợi thì chúng ta có thể giả lập để quy ước với nhau.

//ReadOnly
//nếu khai báo get mà k có set, thì nó sẽ thành readOnly, không đổi giá trị đc
//nếu không có set/get thì nó tự tạo , sẽ gán bt
//các dev quy ước tên _ ở trước là private chỉ dùng trong class, nên truy cập bằng get/set
//không nên . tới
//việc quy ước này không đảm bảo được ngôn ngữ, chỉ là quy ước

class CoffeeMachine {
    constructor(power){
        this._power = power;
    }
    get power(){
        return this._power;
    }
}

let cfm = new CoffeeMachine(100);
cfm.power = 1000;//dòng này kh update dc vì power chỉ có get th
cfm._power = 1000;//dòng này thoải mái update, nhma đồng nghiệp kh cho
console.log(cfm.power);//1000

class CoffeeMachine1 {
    #power;
    constructor(power){
        this.#power = power;
    }
    get power(){
        return this.#power;
    }
}
let cfm1 = new CoffeeMachine(100);
console.log(cfm1.#power);//lỗi