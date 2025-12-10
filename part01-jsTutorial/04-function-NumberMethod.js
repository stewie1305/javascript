"use strict";
// 04-function-NumberMethod.js
console.log("Bài 4: Hàm");
//hàm trong js dc chia làm 2 loại chính
//Function declaration FD | function expression FE
//1. Function declaration: khai báo hàm
handle1();
function handle1(){
    console.log("tui là hàm dc tạo từ function declaration nè");
}
//2. Function expression: biểu thức hàm, khai báo biến là 1 cái hàm

//handle2();//let: cant access before init | var: is not function
let handle2 = function (){
    console.log("tui là hàm dc tạo từ function expression nè");
}
handle2();

//3. IIFE: immediately invokable function expression
;(function () {
    let a = 10;
    let b = 20;
    console.log(a + b);
})();
//nên kèm dấu ';' ở đầu
//tạo ra hàm dùng liền và kh có nhu cầu tái sdung
//IIFE + async await

//CallBack: gọi lại | hàm nhận 1 hàm làm đối số argument
//function1(a, funct2) gọi là callback | funct2: callbackFn: hàm dc sd làm đối số

let handle3 = function(){
    console.log("ahihi đò chố");
};

//callback
//setTimeout(handle3,3000);

//lười
setTimeout(function(){
    console.log("ahihi đò chố");
}, 3000);
//lười nữa nè
setTimeout( () => {
    console.log("ahihi đò chố");
}, 3000);
//arrow function | anonymous function
//arrow function: là cách viết tắt của funct expression
//nhg có khác biệt

//FD
function handle4(){
    console.log(this);
}

//FE
let handle5 = function () {
    console.log(this);
}
//funct arrow 
let handle6 =  () => {
    console.log(this);
}
//test              useStrict       normal
handle4();//FD      undefined       window
handle5();//FE      undefined       window
handle6();//FA      window          window

//this là đại diện cho object gọi nó
//FD | FE sẽ giữ this, nếu có cụ thể object nào gọi hàm
//thì this sẽ theo object đó, còn nếu kh thì là undefined(window nếu normalMode)
//Còn FA thì luôn đá this đi về Global(Window)

//vd2:
let person1 = {
        //prop
    fullname: "địp đai chẹp",
        //method  | funct
     getNameByFd(){
        console.log(this.fullname);//this lúc này là undefined
    },
    getNameByFe: function () {
        console.log(this.fullname);//this lúc này là undefined
    },
    getNameByFa:  () => {
        console.log(this.fullname);//this lúc này là undefined
    },
};
//test
person1.getNameByFd();//this là person1 => person1.fullname
person1.getNameByFe();//this là person1 => person1.fullname
person1.getNameByFa();//this là window => window.fullname => undefined

/*
lời khuyên
    FD: nên dùng cho method trong object
    FE: dùng để tạo hàm bth, hoặc hàm có this
    FA: tránh this
*/
//phân biệt parameter(tham số) và argument (đối số)
function handle7(a, b = 10){
    console.log(a + b);
}
handle7(5,3);//8
handle7(5);//NaN  | B = 10 => 15
//5,3: đối số argument
//a,b: gọi là tham số parameter
//b = 10 gọi là default parameter

//tham số còn lại | tham số nghỉ | tham số đợi | rest parameter (khác spread)
function handle8(a, b, ...c){
    console.log(a);
    console.log(b);
    console.log(c);
}
handle8(2,5,7,9,10);
//ứng dụng
//viết hàm nhận vào bn số cx dc, tính tổng các số đó
let sumAll = (...numList) => {
    let sum = 0;
    for (const val of numList) {
        sum += val;
    }
    return sum;
};
console.log(sumAll(1,2,3,4,5,6,7,8,9,10));//55

//Number
//kh ai dùng js để code app ngân hàng
//số trong js chỉ có 1 kiểu là number
//số nguyên trong js có độ chính xác là 15 số
let x = 999999999999999;//15 số 
x = 0.2 + 0.1;
x = (0.2* 10 + 0.1*10) / 10;
x = Number(0.2 + 0.1).toFixed(1);
console.log(2 + 2);//4
console.log(2 + "2");//22
console.log(2 + "d");//2d
console.log(2 - "d");//NaN
console.log(2 - "2");//0
console.log(2 / 0);//infinity
console.log( -2 / 0);// - infinity

x = 0o7;//o:octal
x = 0xff;//hexa: 255
x = 10;
//biến số thành chuỗi
// x = String(x);
// x = x + "";
// x =x.toString();
x = x.toFixed(0);
console.log(x);
//phép + ưu tiên chuỗi, các phép còn lại ưu tiên số
