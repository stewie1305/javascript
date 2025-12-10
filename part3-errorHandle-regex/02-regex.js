// nên test code regex trên trang regexr
//I-regex là j?
//regex-regular expression | pattern  | biểu thức chính quy
//                         |công thức mẫu
//thay vì tìm chuỗi cụ thể để tìm và thay thế
//dùng 1 cthuc để tìm và thay thế
// giống toán tử like trong SQL
//bên java để xài thì dùng method.matches()| bên js thì dùng .test()

regex1 = /name/;
console.log(regex1.test("Điệp is my name"));//true

//i: ignoreCase| kh phân biệt hoa thường
regex1 = /name/i;
console.log(regex1.test("Điệp is my Name"));//true

//cách sdung khác
//1. exec()
console.log(regex1.exec("Điệp is my Name"));//true ['Name', index: 11, input: 'Điệp is my Name', groups: undefined]

//string.match(regex)
console.log("Điệp is my Name".match(regex1));//true ['Name', index: 11, input: 'Điệp is my Name', groups: undefined]

//string.search(regex)
console.log("Điệp is my Name".search(regex1));//11

//replace + regex: tìm (tất cả) và thay thế

// II - regex Metcharacter Symbols
// bắt đầu bằng /^hello/
// kết thúc bằng /hello$/
//trong chuỗi chỉ dc có /^hello$/
// đại diện 1 kí tự bất kì trừ enter: /m.y/
//1 kí tự dc lặp lại nhiều lần: /m*y/ mmmmmmmmmy
//1 kí tự dc xuất hiện 0 hoặc 1 lần : /me?y/

//escape character bằng \

//III -regex character sets và Quantifiers
//[...]: chọn các kí tự
//[^...]: chọn các kí tự khác kí tự trong ngoặc

//khớp chữ thường: [a-z]
//khớp chữ hoa: [A-Z]
//khớp chữ hoa và thường: [a-zA-Z]
//khớp số: [0-9]

//giới hạn số lượng xuất hiện{start,end}
//từ 1 trở lên {1,}
//từ 5 trở xuống {0,5}
//từ 2 đến 5 {2,5}
//gom nhóm ()

//hoặc |

//short hand
// \w : 1 chữ cái or số trừ kí tự đặc biệt
//  \w+ : nhiều chữ cái or số (1 ->)
//  \d: là số  \D: kh dc là số
//  \W: kh dc là chữ cái or số
//  \s: space \S: kh dc là space


//  ký tự theo sau:
//  tìm b mà có a ở phía sau b(?=a)
//  tìm b mà kh có a ở sau   b(?!a)

//      kí tự biên
// ký tự biên là kí tự nằm giữa ký tự từ + ký tự biên + kh phải kí tự từ
//hoặc                  kh phải kí tự từ + ký tự biên + kh phải kí tự từ


