let btnAdd = document.querySelector("#btn-add");

btnAdd.addEventListener("click", (event) => {
    console.log(event);
    console.log(event.offsetX, event.offsetY);
    console.log(event.target);//return ra element vừa dính sự kiện 
 //thuc hien
    let inputNode = document.querySelector("#name");
    let newItem = document.createElement("li");
    newItem.className = "card mb-3 p-2";
    newItem.innerHTML =  `
        <p>${inputNode.value}</p>
    `
    let listNode = document.querySelector("#list");
    listNode.appendChild(newItem);
    inputNode.value = "";
 });

//click | mouseover: lướt qa | mouseout | dblclick

//keyboard event: sự kiện lquan đến bàn phím

//keydown | keyup | keypress | input | change
// let inputNode = document.querySelector("#name");
// inputNode.addEventListener("change",() => {
//     console.log(inputNode.value);
// });

//cookie localStorage
//cho phép mình lưu trữ ttin của ng dùng web vào mtinh
const date = new Date(2024,4,20).toString();
document.cookie =  `username: diep; expires = ${date}; path=/;`;
console.log(document.cookie);

//khi mà nta thao tác vs cookie họ kh code chay mà họ dùng thư viện
//js.cookie

//localStorage: lưu trữ ở local và có hiệu lực vĩnh viễn 
localStorage.setItem("name", "Điệp 10 ring");
console.log(localStorage.getItem("name"));

//localStorage hay cookie chỉ lưu dc chuỗi | hoặc json string
const profile = {
    name: "Địp đẹp chai",
    age: 25,
};
console.log(profile);

//biến object này thành json
let str = JSON.stringify(profile);
console.log(str);
localStorage.setItem("profile",str);

//lấy về
let data = localStorage.getItem("profile");
data = JSON.parse(data);
console.log(data);
//từ object thành JSON nó sẽ kh lưu phả hệ
//từ JSON lưu lại về object thì thành plain object

//ôn về hàm 
//ôn DOM
//bootstrap
