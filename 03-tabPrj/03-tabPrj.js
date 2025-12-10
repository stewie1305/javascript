let btnList = document.querySelectorAll(".navtab-btn");
let contentList = document.querySelectorAll(".navtab-content-item");
//đi qa tất cả các cái nút
btnList.forEach((btn) => {
//nếu có 1 nút bị click thì
    btn.addEventListener("click",(event) =>{
        //duyệt ds các nút và xóa class actived của tụi nó
        btnList.forEach((_btn) => {
            _btn.classList.remove("actived");
        });
        //thêm class active cho thg vừa bị click
        event.target.classList.add("actived");
        //lấy id của nút mà mình bấm vào
        let id = event.target.id;
        //duyệt content và xóa actived
        contentList.forEach((content) =>{
            content.classList.remove("actived");
        });
        //thêm actived vào content có data-id = id của nút đã nhấn
        let contentChecked = document.querySelector(`
            .navtab-content-item[data-id = "${id}"]
            `);
        contentChecked.classList.add("actived");
    });
});