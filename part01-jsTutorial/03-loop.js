// 03-loop
console.log("Bài 3: vòng lặp");
//Reuse: dùng lại và Repeat: lặp lại
//Repeat- loop
//for | do - while| while

let student1 = {name: "Địp", point: 10, major:"SE"};//plain object
//              property | entry
//              key: value

//
let array1 = [12,17,19];
//array > object > con trỏ
// array1 = [0:12, 1:17, 2:19]
//array thì vẫn có key và value như object, nhma nta thường
//gọi key trong array là index

//chiết xuất
console.log(student1.name);
console.log(student1["name"]);
console.log(array1[1]);

//bàn về vòng for
//1. vòng for cơ bản, duyệt từ start đến end
//for(let i = 0, i <= 5, i++)

//2. vòng for cải tiến luôn duyệt từ đầu đến cuối
//for-in:dùng để duyệt key trong object
for (const key in student1) {
   console.log(student1[key]);
}
for (const key in array1) {
    console.log(array1[key]);//0,1,2
}
//tập hợp Set
//Set là tập hợp kh trùng lặp: là tập hợp loại trùng
let demoSet = new Set(["Diep","Hue", "Lan", "Hue"]);
console.log(demoSet);
//Set xóa các ptu bị trùng, nên các index sẽ kh còn
//đúng nx, index lúc này vô dụng
//=> kh lưu index nữa
//=> set kh có get
//=> Set kh có key
for (const key in demoSet) {
    console.log(demoSet[key]);
}
//for-in duyệt key, gặp Set là chê, kh có j cả vì Set kh có key
//đa phần các object đều có iterable(tính khả duyệt)
//trừ plain object, object do ng dùng tự tạo thì kh có iterable

//for-of và fore: kh duyệt mảng = index hay key mà dùng iterable

//for-of: dùng để duyệt value bằng iterable
//=> for-of nó kh chịu chs vs plain object
// for (const val of student1) {
//     console.log(value
// } lỗi: tại student1 là plain object
for (const val of array1) {
    console.log(val);
}

//forEach: duyệt val kèm thêm key dùng iterable
//forEach lại là callback
//forEach là method, method là hàm, và forEach nhận zô 1 cái hàm khác
//hàm khác đó là callbackfn
array1.forEach((val, key) => {
    console.log(val, key);
});

demoSet.forEach((val, key) => {
    console.log(val, key);
});
/*
For-in: duyệt key (chơi dc vs mọi object) nhg set thì kh chạy dc j
For-of: duyệt value bằng iterable (chê plain object)
fore duyệt val kèm key bằng iterable (chê plain object)
*/