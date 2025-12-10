// 02-datatype-passByValue-passByReference
console.log("Bài 2: kiểu dữ liệu, truyền tham trị và truyền tham chiếu");
//I-1 primitive datatype: kiểu nguyên thủy
/*
    number: 1,12,14.5
    string: '1000', 'a','ahihi'
    boolean: true(1), false(0)| -1 => true 
    null: giá trị rỗng - bt kiểu dữ liệu nhg ch biết giá trị
    undefined: giá trị rỗng- kh bt kiểu dữ liệu
    symbol(ES6)
*/
//js xử lí số kém
//tất cả các số đều là true trừ số 0
//null và undefined khác nhau như nào
console.log( typeof null);//object, tuy nhiên nó dc xếp vào primitive bvi null dc quy ra 0
console.log( typeof undefined);//undefined
console.log(null == undefined);//true bvi là giá trị rỗng
console.log(null === undefined);//false khác nhau về kiểu dữ liệu (object & undefined)
//==: so sánh giá trị
//===: so sánh giá trị và kiểu dữ liệu
console.log(2 == '2');//true về mặt gtri
console.log(2 === '2');//false khác về kiểu dữ liệu

//undefined trong thuộc tính của object
// console.log(huy); bug lòi l 
let huy = {
    name: "Huy",
    height:170,
};
console.log(huy.nguoiYeu);//undefined, cơ chế hoisting
huy.money = 0;
console.log(huy);

//undefined trong parameter của function
function handle1(a,b){
    return b;
}
let c = handle1(5);
console.log(c);//undefined

//function mà kh return thì undefined

// NULL: bt kiểu dữ liệu nhg kh bt gtri cụ thể của nó là j
let str = "";// chuỗi rỗng chứ kh phải null
str = null;//rỗng (object kh có j cả), nhma null dc xếp vô primitive 

//null và undefined sẽ kh có thuộc tính 

//I.2 object datatype: khác primitive
//plain object: object siêu phẳng vì kh có bất cứ cái j liên quan tới object
let student = {
    name: "tùng",
    point: 10,
    //key: value
    //property | entry
};
//kh có chiều sâu,kh dc tạo từ constructor, kh có phả hệ, kh có method

//Array: là cách khai báo nhiều biến cùng tên cùng thời điểm
let flowerList = ["cúc","huệ","lan",19];
console.log(typeof flowerList);//array là object

//regular expression: regex là object
let regex = /SE\d{9}/;
console.log(typeof regex);//object

//function có type of là function nhg function thuộc object datatype
console.log(typeof handle1);// function thuộc object 

//
console.log(2 - "d");//NaN: not a number là giá trị của kiểu gtri number
console.log(typeof NaN);//number
console.log(NaN == Number);//false

//tất cả các cách khai báo primitive đều có thể thay = constructor
//Wrapper class: class bao bọc
let str1 = "ahihi";
str1 = new String("ahihi");
console.log(str1);//Ahihi nhờ vào auto-unboxing
console.log(str1 == "ahihi");//true auto-unboxing
console.log(str1 === "ahihi");//false
console.log(str1.valueOf === "ahihi");//true

//dùng Wrapper class để ép kiểu
let year = 1999;
year = String(year);
console.log(year);

//bàn riêng về boolean
console.log(Boolean(1999));//true
console.log(Boolean(0));//false
console.log(Boolean("0"));//true
console.log(Boolean(""));//false
console.log(Boolean(" "));//true
console.log(Boolean(null));//false
console.log(Boolean({}));//true, tại object rỗng là địa chỉ
console.log(Boolean([]));//true, tại object rỗng là địa chỉ
console.log(Boolean(10 / "d"));//false
console.log(Boolean(false));//false

//Falsy: đối vs JS nhg j kh chứa gtri đều là false hết
//null, undefined, 0, -0, "",false, NaN

//Truthy: ngc lại vs Falsy
//chuỗi khác rỗng,số khác 0 và -0, object là true hết

//Pass by Value: truyền tham trị
let a = 1;
b = a;
b = 2;
console.log(a,b);//a = 1, b = 2

//vd2:
let point = 4;
//tạo hàm sửa điểm 
function updatePoint(pointCurrent){
    pointCurrent = 10;
}
updatePoint(point);
console.log(point);//4

//2.pass by reference: truyền tham chiếu
//thông qua object
let boyFriend1 = {name:"Hot gơ", size: "H cub"};
let boyFriend2 = boyFriend1;
boyFriend2.size = "B cub";
console.log(boyFriend1);


// OPERATOR Toán tử
//trong js có 10 loại toán tử
/*
1  Assignment            gán = 
2  Comparison            so sánh ==  ===
3  Arithmetic            toán hạng
4  bitwase               bitwase
5  logical               logic && ||
6  String                chuỗi
7  Conditional(ternary)  ba ngôi
8  Comma                 phẩy
9  Unary                 một ngôi
10 Relational            Quan hệ
*/
//
// Arithmetic Operator toán tử toán hạng
//  + | - | * | ** | / | % | variable++ | variable-- | ++variable | --variable |
//  không được n++ ++n --n n-- với n là số bất kỳ

// Assignment Operator toán tử gán
//  = | += | -= | *= | **= | /= | %= |
//

// Comparison Operator toán tử so sánh
//  == bằng giá trị là được (không quan tâm kiểu)
console.log(2 == "2");//true
console.log(2 !== "2");//true
console.log(2 != "2");//false

//toán tử 3 ngôi
let diep = "dai chep"
let isDepTrai = diep == "dai chep";
console.log(isDepTrai);//true

console.log("b" + "a" + + "a" + "a");//baNaNa

//logical
//logic And (&&) OR (||) ! (phủ định kqua của mệnh đề)
//true && false => false
//true && true => true
//false && false => false
//true || true => true
//true || false => true
//false || false => false
//&& tìm false, thấy là false luôn
//|| tìm true, thấy là true luôn
console.log(0 && 1);// 0
console.log(0 || 1 || 4)//1
console.log(0);//0
console.log(!0);//true
console.log("");//rỗng
console.log(!"");//true
console.log(!"" && -0 && 1);//-0

//call lên database để lấy response(gói hàng)
let res; //?
!res && console.log("kh có j");


