const baseURL = "https://provinces.open-api.vn/api";
//promise + fetch + class
//chuẩn bị bộ giao tiếp
class Http {
    get(url){
        return fetch(url).then((response) => {
            if(response.ok){
                return response.json();//khui kiện
            }else{
                throw new Error(response.statusText);
            }
        });
    }
}
class Store{
    constructor(){
        this.http = new Http();
    }
    getProvinces(code = ""){
        return this.http.get(`${baseURL}/p/${code}`);
    }
    getDistricts(provinceCode){
        return this.http
        .get(`${baseURL}/p/${provinceCode}/?depth=2`)
        .then((provinceInfor) => {
            return provinceInfor.districts;
        });
    }
    getWards(districtCode){
        return this.http
        .get(`${baseURL}/d/${districtCode}/?depth=2`)
        .then((districtInfor) => {
            return districtInfor.wards;
        });
    }

}

class RenderUI{
    renderProvinces(provinces){
        let htmlContent = "";
        provinces.forEach((provinceItem) => {
            const {name,code} = provinceItem;
            htmlContent += `<option value="${code}">${name}</option>`
        });
        // nhét vào select của province
        document.querySelector("#province").innerHTML = htmlContent;
    }
    renderDistricts(districts){
        let htmlContent = "";
        districts.forEach((districtItem) => {
            const {name,code} = districtItem;
            htmlContent += `<option value="${code}">${name}</option>`
        });
        // nhét vào select của province
        document.querySelector("#district").innerHTML = htmlContent;
    }
    renderWards(wards){
        let htmlContent = "";
        wards.forEach((wardItem) => {
            const {name,code} = wardItem;
            htmlContent += `<option value="${code}">${name}</option>`
        });
        // nhét vào select của province
        document.querySelector("#ward").innerHTML = htmlContent;
    }
    renderInformation(information){
        const {address,province,district,ward} = information;
        let htmlContent = `${address}, ${ward},${district},${province}`;
        document.querySelector("#information").innerHTML = htmlContent;
    }
}
//sự kiện khi trang web vừa ms load xong
document.addEventListener("DOMContentLoaded", (event) => {
    let store = new Store();
    let ui = new RenderUI();

    //lên server lấy ds các tỉnh thành xuống
    store.getProvinces().then((provinces) => {
        //hiển thị lên giao diện
        ui.renderProvinces(provinces);
        //lấy values của provinces hiện tại
        let provinceCode = document.querySelector("#province").value;
        //dùng nó tìm ds các quận của province đó
        return store.getDistricts(provinceCode);
    })
    .then((districts) => {
        ui.renderDistricts(districts);
        //lấy value hiện tại của district
        let districtCode = document.querySelector("#district").value;
        //dùng nó tìm các phường xã (ward)
        return store.getWards(districtCode);
    })
    .then((wards) => {
        ui.renderWards(wards);
    });
});

//sự kiện thay đổi thành phố
document.querySelector("#province").addEventListener("change", (event) => {
    let store = new Store();
    let ui = new RenderUI();
    //lấy province code
    let provinceCode = document.querySelector("#province").value;
    //tìm các district của provinceCode này
    store.getDistricts(provinceCode).then((districts) => {
    ui.renderDistricts(districts);
    //lấy district code hiện tại
    let districtCode = document.querySelector("#district").value;
    //tìm wards của districtCode
    return store.getWards(districtCode);
    })
    .then((wards) => {
        ui.renderWards(wards);
    });
});

//sự kiện thay đổi Quận
document.querySelector("#district").addEventListener("change", (event) => {
    let store = new Store();
    let ui = new RenderUI();
    //lấy district code
    let districtCode = document.querySelector("#district").value;
    //dùng districtCode tìm wards của nó
    store.getWards(districtCode).then((wards) => {
        ui.renderWards(wards);
    });
});


//khi submit đặt hàng 
document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    let province = document.querySelector("#province option:checked").innerHTML;
    let district = document.querySelector("#district option:checked").innerHTML;
    let ward = document.querySelector("#ward option:checked").innerHTML;
    let address = document.querySelector("#address").value;

    let information = {
        address,
        province,
        district,
        ward,
    };

    //hàm renderInformation
    let ui = new RenderUI();
    ui.renderInformation(information);
    //hàm tạo chuỗi địa chỉ và hiển thị ra màn hình
});