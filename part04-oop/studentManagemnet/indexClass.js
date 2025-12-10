// quản lí sinh viên, bằng constructor function và kế thừa bằng prototype
//tạo constructor function cho Student
class Student {
    constructor(name, birthday){
    this.name = name;
    this.birthday = birthday;
    this.id = new Date().toISOString();
    }
}
//--------------------Store---------
class Store {
constructor() {};
//Store tạo ra object chứa các method xử lí localStorage
//hàm lấy ds student từ localStorage
    getStudents(){
    return JSON.parse(localStorage.getItem("students")) || []
    };
//hàm thêm ms 1 student vào localStorage
    add(student){
    //lấy ds sinh viên về
    let students = this.getStudents();
    //nhét sv vào ds
    students.push(student);
    //lưu students lên lại localStorage
    localStorage.setItem("students",JSON.stringify(students));
    };
//getStudent(id): hàm nhận vào id, tìm student trong students có id 
//giống id nhận vào
    getStudent(id){
    //lấy danh sách students
    let students = this.getStudents();
    //tìm student có id giống id cần tìm trong students
    let student = students.find((student) => student.id == id);
    return student;
    };
//remove(id): hàm nhận vào id,tìm student sở hữu id đó và xóa
    remove(id){
    let students = this.getStudents();
    //dùng id tìm vị trí student
    let indexStudent = students.findIndex((student) => student.id == id);
    students.splice(indexStudent,1);
    //xóa xong lưu lại
    localStorage.setItem("students",JSON.stringify(students));
    };
}

//--------------------RenderUI-------
class RenderUI {
constructor() {};
//RenderUI tạo ra object chứa method xử lí giao diện

//lấy ds sinh viên
//hàm thêm student vào giao diện
add(student){
    const {name,birthday,id} = student;
    let students = new Store().getStudents();
    let newTr = document.createElement("tr");
    newTr.innerHTML=`
        <td>${students.length}</td>
        <td>${name}</td>
        <td>${birthday}</td>
        <td>
            <button class="btn btn-danger btn-sm btn-remove" data-id="${id}">
            Xóa
            </button>
        </td>
    `;
    //nhét vào tbody
    document.querySelector("tbody").appendChild(newTr);
    //xóa gtri trong các ô input
    document.querySelector("#name").value = "";
    document.querySelector("#birthday").value = "";
};

//hàm alert: tạo thông báo lên giao diện
alert(msg,type = "success"){
    //tạo div thông báo
    let divAlert = document.createElement("div");
    divAlert.className = `alert alert-${type}`;
    divAlert.innerHTML = msg;
    document.querySelector("#notification").appendChild(divAlert);
    //sau 2s thì mất
    setTimeout(() => {
        divAlert.remove();
    },2000);
};

//.renderAll():hàm này lấy ds svien students, biến từng student thành tr
//và hiển thị lên tbody
renderAll(){
    //lấy dc ds students 
    let store = new Store();//instance của store
    let students = store.getStudents();
    //duyệt students và đi qua từng student trong ds
    //biến từng student thành tr, dồn lại thành 1 chuỗi siêu dài,nhét vào tbody
    let htmlContent = students.reduce((total,student,studentIndex) => {
        const {id,name,birthday} = student;
        let str = `
        <tr>
            <td>${studentIndex + 1}</td>
            <td>${name}</td>
            <td>${birthday}</td>
            <td>
                <button class="btn btn-danger btn-sm btn-remove" data-id="${id}">
                Xóa
                </button>
            </td>
        </tr>
        `;
        return total + str;
    },"");
    //nhét chuỗi siêu dài vào tbody
    document.querySelector("tbody").innerHTML = htmlContent;
};
}

//-------------------Main flow(event)-------
document.querySelector("form").addEventListener("submit", (event) =>{
    event.preventDefault();//chặn reset trang
    //lấy data từ các ô input để tạo Student
    let name = document.querySelector("#name").value;
    let birthday = document.querySelector("#birthday").value;

    //từ 2 gtri thu đc tạo Student
    let newStudent = new Student(name,birthday);

    //lưu vào localStorage
    let store = new Store(); //tạo ra anh chuyên qli localStorage
    store.add(newStudent);
    //render lên UI
    let ui = new RenderUI();//ui là anh chuyên vai trò renderUI
    ui.add(newStudent);//ch làm
    //thông báo thành công
    ui.alert(`Bạn vừa thêm thành công ${name}`,"warning");

});

document.addEventListener("DOMContentLoaded",(event) => {
    let ui = new RenderUI();
    ui.renderAll();
});
//chức năng xóa
document.querySelector("tbody").addEventListener("click", (event) => {
    if(event.target.classList.contains("btn-remove")){
        let idRemove = event.target.dataset.id;//lấy id của nút vừa nhấn
        //id này giúp mình tìm student muốn xóa
        let store = new Store();
        let student = store.getStudent(idRemove);
        //getStudent là hàm nhận vào id, tìm sv có id tương ứng trong localStorage
        let isConfirmed = confirm(`Bạn có chắc là muốn xóa ${student.name} ?`);
        if(isConfirmed){
            //xóa localStorage
            store.remove(idRemove);//từ id của nút,tìm và xóa
            //xóa UI
            let ui = new RenderUI();
            ui.renderAll();
            //thông báo
            ui.alert(`SV ${student.name} đã bị xóa`,"danger");
        }
    }
});