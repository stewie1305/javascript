document.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();//chan skien submit lam reset trang
     //lay gia tri cua input #name
    let name = document.querySelector("#name").value;
    //tao ra 1 doi tuong
    let item = {
        id: new Date().toISOString(),
        name: name.trim(),
    };
    //hien thi item len giao dien: addItemToUI(item)
    addItemToUI(item);
    //luu item vao localStorage: addItemToLS(item)
    addItemToLS(item);
});

//getList(): khi goi ham nayu se nhan dc ds cac item
const getList = () =>{
   return JSON.parse(localStorage.getItem("list")) || [];
};

//ham nhan vao 1 item va hien thi len ui
const addItemToUI = (item) => {
    let newCard = document.createElement("div");
    newCard.className = "card d-flex flex-row justify-content-between align-items-center p-2 mb-3";
    newCard.innerHTML = `
        <span>${item.name}</span>
        <button data-id= "${item.id}" class="btn btn-danger btn-sm btn-remove">Remove</button>   
    `;
    document.querySelector(".list").appendChild(newCard);
};
//ham nhan item va luu no vao trong list cua localStorage
const addItemToLS = (item) => {
    //lay list tu ls ve
    let list = getList();
    //nhet item vao list
    list.push(item);
    //luu len lai ls
    localStorage.setItem("list",JSON.stringify(list));
};
//init: render ra cac item trong list
const init = () => {
    //lay ds ve
    let list = getList();
    list.forEach((item) => {
        addItemToUI(item);
    });
};
init();

//su kien xoa 1 item
document.querySelector(".list").addEventListener("click", event => {
    //neu node ma minh vua nhan co class btn-remove thi
    if(event.target.classList.contains("btn-remove")) {
        let nameItem = event.target.previousElementSibling.innerHTML
        let isConfirmed = confirm(`Ban co chac la muon xoa item ${nameItem}`);
        if(isConfirmed) {
            //xoa tren UI
            let card = event.target.parentElement;
            card.remove();
            //ham xoa item trong ls bang id cua item: removeItemFromLS(idRemove)
            let idRemove = event.target.dataset.id //lay data-id cua btn-remove
            removeItemFromLS(idRemove);
        }
    }
});

const removeItemFromLS = (idRemove) =>{
    //lay ds
    let list = getList();
    //xoa item co id == idRemove
    list = list.filter((item) => item.id != idRemove);
    //cap nhat ds ms vao ls
    localStorage.setItem("list",JSON.stringify(list));
};

//remove all
document.querySelector("#btn-remove-all").addEventListener("click", (event) => {
    let isConfirmed = confirm("Ban co chac la muon xoa het kh");
    if(isConfirmed){
        //xoa het ui
        document.querySelector(".list").innerHTML = "";
        //xoa tren ls
        localStorage.removeItem("list");
    }
});

//chuc nang filter
document.querySelector("#filter").addEventListener("keyup", event => {
    let inputValue = event.target.value;//lay gtri cua o nhap
    let list = getList();//lay ds cac item
    //loc ra item nao co name chua gtri vua lay
    let filteredList = list.filter(item => item.name.includes(inputValue));
    //xoa ds cu trc khi render ds ms loc
    document.querySelector(".list").innerHTML = "";
    //render ds ms loc
    filteredList.forEach((item) => {
        addItemToUI(item);
    });
})