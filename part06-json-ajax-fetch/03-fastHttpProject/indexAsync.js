//Project sử dụng các method của server ảo
const baseURL = "https://66fbf43c8583ac93b40df3b7.mockapi.io/users";
//class + Async + fetch
class FastHttp{
    async send(method, url,body){
        let response = await fetch(url, {
            method: method,
            headers:{
                "Content-Type": "application/json",
            },
            body: body ? JSON.stringify(body) : null,
        });
        if(response.ok){
            return response.json();
        }else{
            throw new Error(response.statusText);
        }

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
(async () => {
    try{
    let data = await http.put(`${baseURL}/3`,{name: "Chú thợ điện"});
    console.log(data);
    }catch(error){
        console.log(error);
    }
})();
