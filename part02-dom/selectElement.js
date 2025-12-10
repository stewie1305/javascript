//DOM : DOCUMENT OBJECT MODEL
//liên kết(DOM) | móc 1 biến vào 1 đối tượng trong dom
//nếu muốn dom 1 đối tượng thì có 2 cách 
let inputNode = document.getElementById("name");//truyền vào gtri của id
inputNode = document.querySelector("#name");//truyền vào selector css
console.log(inputNode);

//querySelector nếu truyền vào id thì lấy dc 1 node
//querySelector nếu truyền vào class thì lấy dc 1 node đầu tiên

//nếu như ta muốn lấy 1 ds đối tượng node có điểm chung giống nhau thì sao
//let cardList = [...document.getElementsByClassName("card")];//HTMLCollection
let cardList = document.querySelectorAll(".card");//nodeList

cardList.forEach((card) => {
    console.log(card);
});
console.log(cardList);

//HTMLCollection: giống mảng nhg kh có các method thông dụng
//          vd: kh có .forEach
//phân tách htmlCollection bằng spread là dùng dc forEach
//nodeList: giống mảng, có các method hỗ trợ như mảng

let firstcard = document.querySelector(".card");
console.log(firstcard);
//console.log(firstcard.childNodes);//NodeList(5) [text, h2, text, p, text] text là khoảng trống
//console.log(firstcard.children);//HTMLCollection(2) [h2, p]
//cx dc nhma nó là htmlCollection
console.log(firstcard.classList);//['card', 'p-2', 'mb-3']
console.log(firstcard.className);//"card p-2 mb-3"
//className là thêm 1 mảng dài, còn classList là nhét thêm 1 class vô mảng
console.log(firstcard.nextElementSibling);//return Node giống nó nhưng ở dưới
console.log(firstcard.firstChild);//text | kh ngon
console.log(firstcard.firstElementChild);//h2 | ngon 

//tạo ms element
//mình sẽ thử dùng js tạo ra 1 cái card mới
// và bỏ vào ds
let newCard = document.createElement("div");
// newCard.classList.add("card","p-2","mb-3");
newCard.className = "card p-2 mb-3";
newCard.innerHTML =`
    <h2>Tui dc tạo = js</h2>
    <p>tui là một node phake</p>
`;//templete string

let cardGroup = document.querySelector(".card-group");
//cardGroup.appendChild(newCard);//nhét dô cúi
cardGroup.replaceChild(newCard,cardGroup.children[1]);

//gán thêm prop vào node để lưu trữ gtri
firstcard.setAttribute("ahihi","1");
console.log(firstcard.getAttribute("ahihi"));//1
firstcard.removeAttribute("ahihi");


