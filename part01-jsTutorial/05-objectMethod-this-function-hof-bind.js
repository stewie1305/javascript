"use strict";
//05-objectMethod-this-function-hof-bind.js
console.log("bài 5: objectMethod-this-function-hof-bind");
//1.Object: đối tượng
//          tất cả nhg j sờ dc, đếm dc thì gọi là đối tượng
//          các đối tượng (object) có thể dc miêu tả bằng thuộc tính (prop)
//          các đối tượng có hành động đặc trưng method(phương thức)
//hàm ở ngoài thì gọi là function, hàm ở trong object thì gọi là method

let promotionBoy1 = {
    nickName: "Lê 10 điệp",//property
    age: 25,

    //method
    //FD
    sayHi(){
        console.log("Ahihi quẹo lựa");
    },
    //FE
    sayHi1: function () {
        console.log("Ahihi quẹo lựa");
    },
    //FD
    sayHi2:() => {
        console.log("Ahihi quẹo lựa");
    },
};

//cách tạo method bằng FE | FD thì kh có j khác nhau quá nhiều về mặt lí thuyết
//nta thường dùng FD làm method
//nếu viết function thì nên chọn FE | FA (nếu kh có this)

//ngoài ra ta có thể thêm prop hay method sau khi đã tạo object
promotionBoy1.money = 2000;
promotionBoy1.chuiKhach = function(){
    console.log("Under the hood kh dc thì cook");
}
console.log(promotionBoy1);

//nâng cao
//this trong method (object > method > this)
let promotionBoy2 = {
    //prop
    nickName: "lê 10 địp",
    //method
    //FD
    showName(){
        console.log("Nickname nè " + this.nickName);//this là gì? undefined
    },
    //FE
    showName1: function(){
        console.log("Nickname nè " + this.nickName);
    },
    //FA
    showName2: () => {
        console.log("Nickname nè " + this.nickName);
    },
};

//this chỉ có giá trị khi runtime | khi mà hàm dc gọi thì this ms có gt
//gtri của this xác định = object gọi method chứa this
promotionBoy2.showName();//FD
//this là promotionBoy2 và promotionBoy2.nickName => "lê 10 địp"
promotionBoy2.showName1();//FE
//this là promotionBoy2 và promotionBoy2.nickName => "lê 10 địp"
promotionBoy2.showName2();//FA
//this là window => window.nickName => undefined

//viết method thì kh nên dùng FA vì nó hay có this

//***điều j sẽ xảy ra nếu mà this nằm trong function của method trong object
//(object > method > function >this)

let promotionBoy3 = {
    nickName: "lê 10 địp",
    //method
    //FD
    showName(){
        let arrow = () => {
            console.log("NickName nè: " + this.nickName);
        };
        arrow();
    },
    //FA
    showName2(){
        let expression = function () {
            console.log("NickName nè: " + this.nickName);
        };
        expression();
    },  
};

promotionBoy3.showName();//mfd > fa > this
//this nằm trong FA => dù ở normal hay use strict thì this vẫn bị đá ra ngoài
//nhma FA này dc nằm trong method FD 
//mà FD thì giữ this, nên this kh bị bay ra window mà chỉ bay ra method FD
//ai gọi method mfd thì là this => this là promotionBoy3
//promotionBoy3.nickName => "lê 10 địp"

//promotionBoy3.showName2();//mfd > fe > this
//this nằm trong fe thì sẽ bị giữ và xác định bởi ng gọi nó
//trong th này là ch có ai gọi nó
//nếu kh có ai gọi thì phải xđịnh xem ở mode nào
//      use strict                      normal
//kh ai gọi thì là undefined            kh ai gọi thì window
//undefined.nickName                    window.nickname
//cant read prop of undefined           kết quả là undefined

//FA thì kh phù hợp làm method nhg nếu 
//FA dùng để làm function trong method thì rất phù hợp

//nâng cao thêm 1 tý
//this trong function của callback trong method của object
//object(method > callback(callbackFn > this))
let promotionBoy4 = {
    nickName: "lê 10 địp",
    //method
    //FD
    showName(){
        let arrow = () => {
            console.log("NickName nè: " + this.nickName);
        };
        setTimeout(arrow,3000);
    },
    //FA
    showName2(){
        let expression = function () {
            console.log("NickName nè: " + this.nickName);
        };
        setTimeout(expression,3000);
    },  
};
//setTimeOut dùng callback funct như dg xài ở lp ngoài chứa nó nên kh khác j

//lên nữa nè
//tại sao phải dùng this
let promotionBoy5 = {
    nickName: "lê 10 địp",
    age: 25,
    showName(){
        console.log("nickName: " + this.nickName);
    },
};
let promotionBoy6 = promotionBoy5;
promotionBoy5 = null;
// promotionBoy6.showName();

//Phần khó nhất
//Nâng cao: HOF
//Higher order function
//1. callback: hàm nhận vào 1 hàm làm argument(đối số)
//2.closure:    hàm return về 1 hàm khác
//3. currying:  kỹ thuật chuyển đổi 1 hàm từ nhiều parameter thành
//                          nhiều function liên tiếp có parameter

//viết hàm nhận vào 2 số, trả ra tổng nhận vào 2 số đó
let sumDemo = (a,b) => {
    return a + b;
};
//viết tắt
sumDemo = (a,b) => a + b;

//HOF
sumDemo = (a) => {
    return (b) => {
        return a + b;
    }
};
//viết tắt
sumDemo = (a) => (b) => a + b;

sumDemo(2)(5);

//HOF: có 3 khái niệm
//1.callback: hàm nhận vào 1 hàm làm đối số argument
const arr1 = [1,2,3,4,5];
arr1.forEach((val) => {
    console.log(val);
});

//2.closure
//  2.1 lexical scoping: hàm con dùng biến của hàm cha
//  2.2 closure: 1 hàm return 1 hàm 

//ứng dụng: tạo ra 1 hàm chuyên identity id(máy tạo id tự động)
const initIdentity = () => {
    let newId = 0;
    return () => {
        return ++ newId;
    };
};
//cách xài sai
console.log(initIdentity());
//tạo ra newId = 0, return () => {return ++newId}
console.log(initIdentity()());//1
console.log(initIdentity()());//1
//gọi initIdentity thì nó tái tạo lại biến newId => kh tăng

//cách dùng đúng là j
let demoClosure = initIdentity();//
console.log(demoClosure());//1
console.log(demoClosure());//2
console.log(demoClosure());//3
//demoClosure hứng cái hàm nhỏ, nến kh tái tạo biến newId
//newId liên kết vs hàm nhỏ, mỗi lần gọi thì tăng

//3.currying: kĩ thuật chuyển đổi từ 1 hàm nhận vào nhiều parameter
//thành nhiều function có parameter

//Bài tập ứng dụng
//viết 1 hàm duy nhất có thể xử lí 3 bài toán sau
// tìm các số từ 0 - 10 là số lẻ
//tìm các số từ 0 - 20 là số chẵn
//tìm các số từ 0 - 40 là số chia cho 3 dư 2

const handle = (end,checkNumFn) => {
    let result = [];
    //duyệt từ 0 - end để tìm số thỏa đk
    for(let i = 0; i <= end; i++){
        if(checkNumFn(i)) result.push(i);
    }
    return result;
}

handle(10,(number) => number % 2 == 1);
handle(20,(number) => number % 2 == 0);
handle(40,(number) => number % 3 == 2);

//
const handle1 = (end) => (checkNumFn) => {
    let result = [];
    //duyệt từ 0 - end để tìm số thỏa đk
    for(let i = 0; i <= end; i++){
        if(checkNumFn(i)) result.push(i);
    }
    return result;
};
//currying
handle1(10)((number) => number % 2 == 1);

//----------
//call apply bind
const people = {
    print(age,location){
        console.log(this.fullname + " " + age + " " + location);
    },
};
people.print(10,"TP HCM");//undefined 10 TP HCM 
//this ? people
//people.fullname => undefined 10 TP HCM 

//kỹ thuật bẻ cong đường dẫn của this bằng call apply và bind
const diep = {fullname: "le ho diep"};
//.call(obj, ... parameter cũ): obj mới, thuộc tính cũ
people.print.call(diep,10,"TP HCM");// le ho diep 10 tp hcm

//.apply(obj, [... parameter cũ]): obj mới, mảng thuộc tính cũ
people.print.apply(diep,[10,"TP HCM"]);// le ho diep 10 tp hcm

//bind
//.bind(obj,...paramter cũ)() => closure
people.print.bind(diep,10,"TP HCM")();
//.bind(obj)(...paramter cũ)=> currying
people.print.bind(diep)(10,"TP HCM");

//
let promotionBoy7 = {
    nickName: "lê 10 địp",
    showName(){
        let expression = function (){
            console.log(this.nickName);
        }.bind(this);
        expression();
    },
};
promotionBoy7.showName();//lê 10 địp

//datetime
//tgian trong js là object | dựa vào milisecond
//đc tính từ 1/1/1970 theo chuẩn utc
//có 4 cách khởi tạo tgian
let a = new Date();
a = new Date(1723731707996);
a = new Date("2024-8-15");
a = new Date(2024,7,15,21,23,0,0);
//             Y, M - 1, D, H,S,Ms
console.log(a.toISOString());

// getDate()        : lấy ngày trong tháng
// getDay()         : lấy ngày trong tuần (0: chủ nhật - 6:thứ 7);
// getFullYear()    : lấy năm
// getHours()       : lấy giờ 0-23
// getMilliseconds(): lấy mili giây (0-999)
// getMinutes()     : lấy về phút (0-59)
// getMonth()       : lấy về tháng (0 -11)
// getSeconds()     : lấy về giây (0-59)
// toISOString()    : lấy định dạng thời gian chuẩn

//dùng để bỏ vào DBI/ vì các ngôn ngữ trình duyệt khác
//đểu có thể chuyển từ ISO này về dạng bth được

//Window Object
console.log("bài 6: Window Object");
//window object (WO): đại diện cho cửa sổ trình duyệt
//tất cả các global object, function, biến mà tạo = var
//thì đều là method | prop của WO

//ngay cả DOM (document object model) cx là của WO
console.log(window.innerHeight);
console.log(window.innerWidth);

// sau 3s mở thêm 1 tab mới
// let newTab;
// setTimeout(() => {
//     newTab = window.open("https://www.messenger.com/", "_blank",
//          "width = 500, height = 500");
//     newTab.resizeTo(700,300);
// },3000);
console.log(window.location);
//href: protocol + hostname + pathname

//history.back()
//history.forward()

//trình duyệt cung cấp 3 loại popup
// alert("ahihi đồ chó");
// let isBeautiful = confirm("Anh địp có đtrai kh");
// if(isBeautiful){
//     console.log("ghét nhất mấy đứa chỉ bt nói sự thật");
// }else{
//     console.log("sao cứ phải dối lòng v");
// }

let result = prompt("Nhập tên của b đi", "địp đai chẹp");
console.log(result);
