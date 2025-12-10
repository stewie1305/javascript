//02-axios
//Axios: 1 http client dùng để gửi request và nhận response
//nó là 1 thư viện giúp tương tác vs api get, post, put,delete

//Axios kh có sẵn trên trình duyệt (cài đặt)
const baseUrl = "https://66fbf43c8583ac93b40df3b7.mockapi.io";
// axios({
//     method: "post",
//     url: `${baseUrl}/users`,
//     data:{
//         name: "Em địp nguyên tử",
//     },
// }).then((response) => {
//     // console.log(response);
//     if([200,201].includes(response.status)){
//         return response.data;
//     }else{
//         throw new Error(response.statusText);
//     }
// }).then((data) => {
//     console.log(data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//Aliases: cú pháp viết tắt
// axios
// .post(`${baseUrl}/users`,{
//         name: "Em địp nguyên tử",
//     })
// .then((response) => {
//     // console.log(response);
//     if([200,201].includes(response.status)){
//         return response.data;
//     }else{
//         throw new Error(response.statusText);
//     }
// }).then((data) => {
//     console.log(data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//Cấu hình axios instance để tạo ra 1 phiên bản axios cho riêng mình
//class + instance + interceptor(bộ đón chặn) để cấu hình
class Http {
    constructor(){
        this.instance = axios.create({
            baseURL: baseUrl,
            timeout: 10000, //sau 10s thì hủy request
            Headers: {"Content-Type": "application-json" },
        });
        this.instance.interceptors.response.use(
            (response) => {
                return {
                    status: response.status,
                    data: response.data,
                };
            },
            (response) => {
                return Promise.reject({
                    status: response.status,
                    statusText: response.statusText,
                });  
            }
        );
    }
}
let http = new Http().instance;

http.get("users").then((response) => {
    console.log(response);
})