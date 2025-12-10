//Project sử dụng các method của server ảo
const baseURL = "https://66fbf43c8583ac93b40df3b7.mockapi.io/users";
//class + promise + fetch
class FastHttp{
    send(method, url,body){
        return fetch(url, {
            method: method,
            headers:{
                "Content-Type": "application/json",
            },
            body: body ? JSON.stringify(body) : null,
        }).then((response) => {
            if(response.ok){
                return response.json()// khui kiện
            }else{
                throw new Error(response.statusText);
            }
        });

    }

    get(url){
      return this.send("GET", url,null);
    };
    delete(url){
        return this.send("DELETE", url,null);
      };
    post(url,body){
        return this.send("POST", url,body);
    };
    put(url,body){
        return this.send("PUT", url,body);
    };
}
//tạo instance của FastHttp để xài các method của nó
let http = new FastHttp();
http
// .get(baseURL)
// .delete(`${baseURL}/2`)
// .post(baseURL,{
//     name: "Tài chiến đo"})
.put(`${baseURL}/3`,{
    name: "Chú thợ điện"
})
.then((data) =>{
    console.log(data)
});