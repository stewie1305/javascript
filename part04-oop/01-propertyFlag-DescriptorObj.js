//01-PropertyFlag: bộ thuộc tính cờ
// trong 1 thuộc tính của obj sẽ dc mô tả = 4 lá cờ
// value: giá trị của Property
// writable: khả năng ghi đè, nếu true thì value có thể thay đổi
//                                  false: read only
// enumerable: nếu true thì prop sẽ liệt kê khi lặp | false 
//                             thì prop sẽ kh liệt kê đc
// configurable: (mặc đinh) true, có thể chỉnh sửa bộ cờ
//                 false: kh thể chỉnh sửa propertyFlag dc nx
//                          nhưng cho phép chỉnh sửa value
//                  cho phép writable từ T -> F

//bất kì prop nào trong object đều sở hữu 4 lá cờ (1 bộ cờ)
//có tên là propertyFlag | propertyDescriptor: bộ mô tả thuộc tính

let profile = {
    fname: "Điệp",
    age: 18,
};

//1.Object.getOwnPropertyDescriptor(profile,fname);
console.log(Object.getOwnPropertyDescriptor(profile,"fname"));
//{value: 'Điệp', writable: true, enumerable: true, configurable: true}

//2.định nghĩa thuộc tính kèm bộ cờ cho nó
Object.defineProperty(profile,"fname", {
    writable: false,
});
profile.fname = "Tuấn";//dòng này có chạy nhg kh có j thay đổi
//2.2 Object.defineProperty còn có khả năng tạo ra prop mới kèm bộ cờ
//Object.defineProperty : lá cờ nào kh liệt kê thì là false
Object.defineProperty(profile,"job",{
    value: "yangho",
    writable: true,
})


console.log(profile);
console.log(Object.getOwnPropertyDescriptor(profile,"job"));
//{value: 'yangho', writable: true, enumerable: false, configurable: false}

//nếu mà ta duyệt key thì profile chỉ có thể duyệt fname và age
//vì job dc tạo thiếu enumerable nên enumerable là false
for (const key in profile) {
   console.log(key);
};
//chỉ có fname và age
for (const key in profile) {
    console.log(key);
 };

 //II- Non - configurable: kh thể cấu hình
 //khi mà configurable: false => nghĩa là kh cho phép ta set giá trị 
 //                             của các bộ cờ nx
 //                        trừ value và Writable: T => F
 //một khi đã set configurable về false thì kh thể defineProperty
 //để set lại thành true đc
 //khi đã set configurable về false thì:
 //1. kh thể thay đổi configurable nữa
 //2. kh thể thay đổi enumerable nữa
 //3. kh thể thay đổi writable từ F về T nx (nhma từ T về F thì dc)
 //4. kh thể thay đổi getter và setter (accessor property)

 //Ta có thể định nghĩa nhiều prop kèm propertyDescriptor cùng lúc
 Object.defineProperties(profile, {
    point: {value: 9, writable: true},
    studentID: {value:"SE111", writable: true},
 });
 console.log(profile);

 //lấy ra full prop kèm propDescrip của nó
 console.log(Object.getOwnPropertyDescriptors(profile));

 //clone Object dùng spread: clone đc prop bth, kh clone đc bộ cờ
 let objClone = {...profile};
 console.log(Object.getOwnPropertyDescriptors(objClone));

 //cách nào để tạo ra ObjClone cả prop và cả bộ cờ
 objClone = Object.defineProperties({},
    Object.getOwnPropertyDescriptors(profile));
console.log(objClone);


//Sealing an object globally - niêm phong toàn bộ 1 object
//      những thằng này rất ít dùng trong dự án nhưng cũng rất là nhanh tiện
// Object.preventExtensions(obj)
//      Ngăn cấm thêm thuộc tính mới vào object
//      muốn biết 1 object có đang preventExtensions không  ta dùng Object.isExtensible(object)

// Object.seal(obj)
//      Ngăn cấm thêm mới/xóa thuộc tính object
//      set configurable : false cho tất cả các pro
//      muốn biết 1 object có đang seal không  ta dùng Object.isSealed(object)

// Object.freeze(obj)
//      Ngăn cấm thêm mới/xóa/thay đổi thuộc tính object
//      set configurable : false và writable: false cho tất cả các pro
//      muốn biết 1 object có đang freeze không  ta dùng Object.isFrozen(object)

//trong Object có 2 loại property
//Value property và accessor property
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
console.log(student.fullName);
//gán thêm gtri cho fullname thì js tự hiểu là set
student.fullName = "Trà Chanh";
console.log(student);

//Getter và Setter thông minh
// Ứng dụng accessor property
//  vd: cấm ng dùng nhập gtri có độ dài < 4
student = {
    set fname(newName){
        if(newName.length < 4){
            alert("Name is too short");
            return;
        }else{
            this._fname = newName;
        }
    },
    get fname(){
        return this._fname;
    },
};
student.fname = "Hoàng";
console.log(student.fname);