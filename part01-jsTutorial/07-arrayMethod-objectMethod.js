//07-arrayMethod-objectMethod
console.log("Bài: 07-arrayMethod-objectMethod");
//mảng trong js kh nhất thiết phải cùng kiểu

let arr1 = [1,2,"a",{lname:"Điệp", age: 25}, [3,5]];
console.log(arr1);

//2.length: độ dài
console.log(arr1.length);//5

//3.Object.isArray(arr) kiểm tra xem biến arr có phải thuộc Array
console.log(Array.isArray(arr1));//true
console.log(arr1 instanceof Array);//true

//4.toString(): biến mảng thành chuỗi kèm ','
let workerList = ["Huệ", "Lan", "Trà"];
console.log(workerList.toString());//"Huệ,Lan,Trà"

//5.split(token) | join (token)

//II- chèn mảng
//array là mutable: có các method có khả năng tác động vào object
//6.push(item): nhét item vào cuối mảng | return
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.push("Cúc");
console.log(workerList,result);//['Huệ', 'Lan', 'Trà', 'Cúc'] 4

//7.unshift(item): nhét item vào đầu mảng | return newlength
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.unshift("Cúc");
console.log(workerList,result);//[ 'Cúc','Huệ', 'Lan', 'Trà']4

//8. pop():xóa pt ở cuối mảng | return phần tử bị xóa
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.pop();
console.log(workerList,result);//['Huệ', 'Lan'] 'Trà'

//9.shift(): xóa pt ở đầu mảng | return ptu bị xóa
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.shift();
console.log(workerList,result);//["Lan", "Trà"] 'Huệ'

//10.delete array[index]: xóa pt ở vị trí index (cùi)
//vì nó lm mảng của mình như bánh donut
workerList = ["Huệ", "Lan", "Trà"];
delete workerList[1];
//delete là xóa theo key =)) nên lủng lỗ
console.log(workerList);// ['Huệ', empty, 'Trà']
console.log(workerList[1]);//undefined

//11.***splice(start,amount,...pt muốn thêm)
//từ start xóa amount phần tử và thêm pt muốn thêm
// return mảng các item bị xóa

//thêm kh xóa
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.splice(1,0,"Điệp", "Cường");
console.log(workerList,result);//['Huệ', 'Điệp', 'Cường', 'Lan', 'Trà'] []

//xóa kh thêm
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.splice(0,1);
console.log(workerList,result);// ['Lan', 'Trà'] ['Huệ']

//vừa thêm vừa xóa
workerList = ["Huệ", "Lan", "Trà"];
result = workerList.splice(0,2,"Điệp", "Cường");
console.log(workerList,result);//['Điệp', 'Cường', 'Trà']  ['Huệ', 'Lan']

//12.slice(start,end): chiết xuất pt từ start đến end -1

//13.arTarget.concat(...arr): nối mảng
//nối mảng, lm biến dạng mảng target
workerGirl = ["Huệ", "Lan", "Trà"];
workerBoy  = ["Điệp", ["Cường", "Hùng"]];
workerList = workerGirl.concat(workerBoy, "Hồng",["Trúc", "Lâm"]);
console.log(workerList);
console.log(workerBoy[1] ==workerList[4]);//true
//shallow copy: sao chép nông: kh cắt dc hết 

//14. spread operator: destructuring
workerList = [...workerGirl,...workerBoy];
console.log(workerList);
workerList[4] = [...workerList[4]];
console.log(workerBoy[1] ==workerList[4]);//false
//deep copy: cắt hết dây mơ rễ má

//15.forEach(cf): lập mảng cho từng ptu xử lí theo cthuc của callbackFn
//cf:(val,key,array) => {}

arr1 = ["huệ", "cúc", "hồng"];
arr1.forEach((val,key) => {
    console.log(val,key);
});

//16.* map(cf):biến đổi từng ptu theo 1 cthuc của cf
//cf: (val,key,array) => {}
arr1 = [2,6,9];
arr1 = arr1.map((item) => item + 2);
console.log(arr1);//quên return => undefined
//đừng thiếu return, map sẽ thay kết quả các item = kqua
//return, thiếu return là undefined

//17.filter(cf): duyệt qua các item, item nào vào cf dc true
//                                   thì giữ, false thì bỏ
//cf:(val-item,key,array) => {}: Boolean
arr1 = [1,2,3,4,5,6]
result = arr1.filter((item) => {
    return item % 3 == 2;
});
console.log(result);//[2,5]

//18. find(cf):duyệt qua item, item nào bỏ vào cf
//              mà true thì giữ và ngừng luôn
//cf:(val-item,key,array) => {}: Boolean
result = arr1.find((item) => {
    return item % 3 == 2;
});
console.log(result);//2

//19.findIndex(cf):duyệt qa các item, item nào vào cf mà true
//                  thì giữ lại và return index của ptu đó và ngừng luôn
//cf:(val-item,key,array) => {}: Boolean
result = arr1.findIndex((item) => {
    return item % 3 == 2;
});
console.log(result);//1

//20.indexOf(value):tìm vị trí dựa vào value
arr1 = [1,2,3,4,5,6];
console.log(arr1.indexOf(3));//2

//21.every(cf):giống như ALL trong DBI
//tất cả các item trong mảng thỏa cf thì every sẽ trả về true
//cf(val-item,key,array) => {}: Boolean
arr1 = [1,2,3,4,5,6];
result = arr1.every((item) => {
    return item % 3 == 2;
});
console.log(result);//false

arr1 = [1,2,3,4,5,6];
result = arr1.every((item) => {
    return item >= 1;
});
console.log(result);//true

//22.some(cf):giống như in trong DBI
//đi qa từng ptu, chỉ cần 1 item thỏa thì some return true
//cf(val-item,key,array) => {}: Boolean
arr1 = [1,2,3,4,5,6];
result = arr1.some((item) => {
    return item % 3 == 2;
});
console.log(result);//true

//23.array.includes(val) // xem thử val có trong mảng kh
let month = 3;
if([1,3,5,7,8,10,12].includes(month)){
    console.log("31 days");
};

//24. reverse(): đảo ngc mảng

//25.sort():
//1.string
arr1 = ["Điệp", "An", "Bụp"];
arr1 = arr1.sort();
console.log(arr1);// ['An', 'Bụp', 'Điệp']

//2. số
arr1 = [1,3,20,100];
arr1 = arr1.sort();
console.log(arr1);//[1, 100, 20, 3] sắp xếp theo chuỗi (khờ)

//dạy nó cách so sánh
arr1 = [1,3,20,100];
arr1.sort((a,b) => {
    return a - b;
});
console.log(arr1);

//25.*** reduce(cf,initial),
//cf:(total,current-value-item,current index - key) => {}
//nếu map dùng để thay đổi các ptu theo 1 cthuc nào đó, thì reduce
//sẽ thay đổi theo cthuc và dồn các kqua về 1 biến
arr1 = [1,3,20,100];
result = arr1.reduce((total,item) => {
    item += 2;
   total += item;
   return total; 
},0);
console.log(result);//132

//ứng dụng:
let productList = [
    {proName: "xe", desc: "bugati"},
    {proName: "nhà", desc: "biệt thự"},
    {proName: "ngiu", desc: "ngọc trinh"},
];

let content = productList.reduce((total,product) => {
    return total + `<h1>${product.proName}</h1> <p>${product.desc}</p>`;
},"");
document.querySelector(".demoReduce").innerHTML= content;
console.log(content);
//ObjectMethod
//Entry
//key:value
//key thì luôn là string và number
//value: number | string | object | function

let worker1 = {
    lname: "Điệp đẹp chai",
    age: 25,
    showInfor() {
        console.log(this.lname + " " + this.age);
    },
};

worker1.showInfor();
//thêm thuộc tính
worker1.point = 10;
worker1["point"] = 10;
//update prop
worker1.lname = "Uncle ten";
//delete prop
delete worker1.age;
//
console.log(worker1);

//object assign()
// merge Object
//có r thì ghi đè, ch có thì thêm vào
let person1 = {
    lname: "Điệp",
    age: 25,
    job: ["yangho", "coder"],
};
let person2 = {
    lname: "Lan",
    age: 24,
    company: "PiedTeam",
};
// Object.assign(person1,person2);
// //              target, src
// //target = target + src;
// //src kh ảnh hưởng
// console.log(person1);

//spread
let person3 = {...person1,...person2};//shallow copy
console.log(person1.job == person3.job);//true
person3.job = {...person3.job};//deep
console.log(person3);
console.log(person1.job == person3.job);//false

console.log(Object.keys(person1));//ds các key
console.log(Object.values(person1));//các value
console.log(Object.entries(person1));//log ra mảng 2 chiều

//for-in: duyệt key trong object
