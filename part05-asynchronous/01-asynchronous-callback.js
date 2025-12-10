//01-asynchronous-callback
//bản thân js là 1 ngôn ngữ đơn luồng
//nhg js runtime (evironment) lại gồm có Web browser và nodeJs
//JS ENGINE V8

//Php và Java là đa luồng

//synchronous: đồng bộ
//có 2 tác vụ, L1 (3s) và L2(2s)
//để hoàn thành L1 và L2 => 5s
//nếu L1 và L2 có mqh nguyên nhân kqua thì hợp lí

//nhg nếu L1 và L2 là 2 nvu độc lập thì
//thật sự kh cần phải chờ lm j, mạnh ai nấy chạy
//tổng mất 3s
//asynchronous: bất đồng bộ

//trong js thì luôn là bất đồng bộ

//xử lí bất đồng bộ: đoạn nào cần đợi thì mình chỉnh về đồng bộ

//call stack:là 1 cấu trúc dữ liệu dạng ngăn xếp (stack)
//LIFO
function a(x){
    console.log(x);
}
a(4);
function b(y){
    a(y+2);
}
function c(z){
    b(z + 1);
}
c(5);
//khi c(5) chạy
//c(5) => z = 5 (dòng lệnh ẩn)
//c(5) => b(z+1) => z+1
//c(5) => b(z+1) => y= z + 1
//c(5) => b(z+1) => a(y+2) => y + 2
//c(5) => b(z+1) => a(y+2) => x = y+2
//c(5) => b(z+1) => a(y+2) => log(x)

//Event Loop và Callback queue
//trong 1 js runtime (môi trg chạy js) còn nhiều vùng nhớ nx
//Tổng thể js có j ?
//về vùng nhớ: memory heap          callstack

//Event Loop: liên tục lặp đi lặp lại chờ đợi sự kiện "click,submit,.."
//                                              callback queue
//Web APIS: DOM | AJAX(XMLHttpRequest) | timeOut

function main(){
    console.log("command");

    setTimeout(function () {
        console.log("command2");
    },10000);
    console.log("command3");

    setTimeout(function () {
        console.log("command4");
    },1000);
};
main();
//command1
//command3
//command4
//command2

//Js là bất đồng bộ
//nhg đôi khi mình cần đồng bộ: callback
//nhc điểm: nhiều bug, khó fix, callback hell

//sau này có Promise để cải thiện callback trong vc xử lí bất đồng bộ
for(var i = 0; i <= 3; i++){
    setTimeout(() => {
        console.log(i);
    },4000);
}//ra 4 lần số 4 tại var dùng chung biến

try{
    setTimeout(() => {
        throw new Error("Lỗi chà bá");
    },2000);//hàm này qua Web Apis
} catch(error){
    console.log(error);
}
//nên kh ném lỗi dc
//cách đúng 
setTimeout(() => {
    try{
    throw new Error("Lỗi chà bá");
//hàm này qua Web Apis
    } catch(error){
        console.log(error);
    }
},2000);
