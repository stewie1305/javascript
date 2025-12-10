// 06-stringMethod
console.log("06-stringMethod");
//chuỗi trong js dc bọc bởi dấu " ' `
let str = `ahihi`; 

//1.length //prop của string để trả về độ dài 
console.log(str.length);//5

//2.indexOf(str)// tìm vị trí đầu tiên của chuỗi trong mảng
console.log(str.indexOf("h"));//1
console.log(str.indexOf("ih"));//2
console.log(str.indexOf("s"));//-1

//Tách chuỗi
//1.slice (start, end): chiết xuất chuỗi con từ start đến end - 1
let x = "Xin chào PiedTeam, mình là địêp"
let result = x.slice(9,17);
console.log(result);
//String là immutable: Object có các method kh lm thay đổi 
//object mà tạo ra object ms đã biến đổi

// cắt ngược 
result = x.slice(-22,-14);//cắt ngc thì para đầu + 1
console.log(result);//PiedTeam
// cắt = 1 para
result = x.slice(9);
console.log(result);//PiedTeam,mình là điệp
//cắt ngc = 1 para
result = x.slice(-12);
console.log(result);//mình là điệp

//3.subString(start, end): chiết xuất chuỗi con từ start đến end - 1
// k có chiều ngược 

//4.substr(start,length): chiết xuất từ start 1 đoạn bằng length

//II - các method phổ biến 
//1. replace: (thay thế chuỗi)
let str1 = "Piedteam có nhiều bạn rất nhiều tiền";
str1 = str1.replace("nhiều","ít");
console.log(str1);//Piedteam có ít bạn rất nhiều tiền

//.replaceAll
 str1 = "Piedteam có nhiều bạn rất nhiều tiền";
str1 = str1.replaceAll("nhiều","ít");
console.log(str1);//Piedteam có ít bạn rất ít tiền

//Replace + regex
str1 = "Piedteam có nhiều bạn rất nhiều tiền";
str1 = str1.replace(/nhiều/g,"ít");
console.log(str1);//Piedteam có ít bạn rất ít tiền

//2.chuyển đổi hoa thường, toUpperCase(), toLowerCase()

//3.str1.concat(...str): nối chuỗi
str1 = "Xin chào";
str2 = "PiedTeam";
//str3 = str1.concat(" ", "mừng b đến với", " ", str2);
str3 = str1 + " "+ "mừng b đến với"+ " "+ str2;
str3 = `${str1} mừng b đến với ${str2}`;

console.log(str3);

//4.trim(): xóa khoảng cách thừa 2 đầu
str1 = "     xin    chào    các bạn    ";
str1 = str1.trim();
console.log(str1);//"xin    chào    các bạn";

//cách 1:
str1 = "     xin    chào    các bạn    ";
str1 = str1.replace(/\s+/g," ").trim();
console.log(str1);

//cách 2:
//.split(): băm
//filter(cf): lọc
//.join(): nhập
str1 = "     xin    chào    các bạn    ";
str1 = str1.split(" ")
            .filter((item) => item != "")
            .join("-");
//filter là 1 callback
console.log(str1);

//5. so sánh chuỗi == | ===

//6.charAt(index): trả về kí tự ở index đó
x = "lê Mười điệp";
console.log(x.charAt(3));//M
console.log(x[3]);//3
x[3] = "L";
console.log(x);//"Lê Mười Điệp"

//"lÊ mƯỜi điỆp" => "Lê Mười Điệp" khó nha br

