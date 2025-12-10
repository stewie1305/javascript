// Lỗi: có rất nhiều dạng lỗi
//runtimeError: lỗi khi vận hành | do ng dùng 
//syntaxError: lỗi cấu trúc      | do ng code
//logicError:   lỗi sai tư duy   | do ng code

//try catch: dùng để xử lí lỗi phát sinh trong runtimeError
//nhớ rằng try catch kh bắt dc lỗi do syntax
//try catch chỉ hđộng trong môi trường đồng bộ mà th

// try{
//     diepPiedTeam;
// }catch(err){
//     console.log(err);
// }

// try{
//     setTimeout(() => {
//         diepPiedTeam;
//     }, 1000);
// }catch(err){
//     console.log(err);
// }
//đoạn này kh bắt dc lỗi

// setTimeout(() => {
//     try{
//         diepPiedTeam;
//     }catch(err){
//         console.log(err);
//     }
// }, 1000);

// promise.then.catch

//một ít in4 của error
// setTimeout(() => {
//     try{
//         diepPiedTeam;
//     }catch(err){
//         console.log(err);
//         console.log(err.name);
//         console.log(err.message);//enumerable:false => true
//         console.log(err.stack);//kh nên đưa cho ng dùng
//     }
// }, 1000);

//khi phát sinh ra lỗi thì js thì biến lỗi đó thành object
//obj có dạng:
//name: kiểu của lỗi
//message: ttin của lỗi
//stack: full ttin kèm dòng phát sinh lỗi (đây là prop kh nên cho ng dùng xem)

let money = 9999999999999999;//15 số 9
try{
    if(money > 999999999999999){
        throw new RangeError("Money dg chứa số qá lớn");
    }
}catch(error){
    console.log(error);
}

//ngoài throw new Error(): cta còn 7 hàm khác phục vụ cho vc tường minh
//lỗi của mình hơn
// EvalError(): tạo 1 instance đại diện cho lỗi xảy ra lquan đến hàm toàn cục eval()
//InternalError(): 500 | tạo 1 instance đại diện cho lỗi xảy ra lquan đến jsEngine
//                  đệ quy quá nhiều
//RangeError():  tạo 1 instance đại diện cho lỗi xảy ra lquan đến biến số
//hoặc tham chiếu nằm ngoài phạm vi hợp lệ của nó
//ReferenceError(): tạo 1 instance đại diện cho lỗi xảy ra lquan đến
//              tham chiếu đến phạm vi kh hợp lệ, tham chiếu đến 1 biến ch dc tạo ra
//SyntaxError():
//TypeError():  tạo 1 instance đại diện cho lỗi xảy ra lquan đến
//          khi ta dùng prop ch có của Object
//          VD: null.study()

//finally
// loading = true;
// try{
//     get();//lỗi
//     loading = false;
// }catch(err){
//     loading = true;
// } finally{
//     loading = false;
// }

//tạo ra 1 kiểu lỗi ms dựa trên Error
class ErrorWithStatus extends Error{
    constructor({status,message}){
        super(message);
        this.status = status;
        this.message = message;
    }
}


try{
    throw new ErrorWithStatus({status: 422,message: "hacker cho' d3?"});
}catch(error){
    console.log(error);
    console.log(error.status);
}
