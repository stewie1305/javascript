const VALUES = [
  { id: "scissors", value: "✌🏿" },
  { id: "rock", value: "✊🏿" },
  { id: "paper", value: "🖐🏿" },
];

//tìm logic của game
//user dùng id làm valuePlayer "scissors"| "rock"|"paper"
//computer dùng data-id làm valueComputer "scissors"| "rock"|"paper"
//vd    valuePlayer : "rock"    |   valueComputer : "scissors"
//dùng để vào VALUES tìm index của ptu có id == valuePlayer|valueComputer
//      indexPlayer : 1         |   indexComputer:  0
//trg hợp thắng
// 0 - 2 = -2
// 1 - 0 = 1        indexPlayer - indexComputer = 1 || -2   thắng return 1
// 2 - 1 = 1
//trg hợp hòa       indexPlayer - indexComputer = 0         hòa   return 0
//còn lại                                                   thua  return -1

let i = 0;
const handleChange = () => {
  let computer = document.querySelector("#computer");
  computer.textContent = VALUES[i].value;
  computer.setAttribute("data-id", VALUES[i].id);
  i = i === VALUES.length - 1 ? 0 : ++i;
};
let interval = setInterval(handleChange, 100);

//làm hàm compare so sánh valuePlayer và valueComputer
//cho ra kết quả thắng 1 hòa 0 thua -1
const compare = (valuePlayer, valueComputer) => {
  let indexPlayer = VALUES.findIndex((item) => item.id == valuePlayer);
  let indexComputer = VALUES.findIndex((item) => item.id == valueComputer);
  let result = indexPlayer - indexComputer;
  if ([1, -2].includes(result)) return 1;
  else if (result == 0) return 0;
  else return -1;
};

//
const playerItem = document.querySelectorAll(".user");
//duyệt qua các item(nút) của player
playerItem.forEach((item) => {
  //nếu như có nút nào trong đó diễn ra sk click thì
  item.addEventListener("click", (event) => {
    //dừng máy lại lấy data-id của máy làm valueComputer
    clearInterval(interval);
    let computer = document.querySelector("#computer");
    let valueComputer = computer.dataset.id; //computer.getAttribute("data-id");
    let valuePlayer = event.target.id;
    let result = compare(valuePlayer, valueComputer);
    //duyệt các nút, xóa actived và thêm actived vào nút vừa nhấn
    playerItem.forEach((_item) => {
      _item.classList.remove("actived");
      _item.style.pointerEvents = "none";
    });
    event.target.classList.add("actived");
    //hiện thông báo kqua
    let alertDiv = document.createElement("div");
    alertDiv.classList.add("alert");
    let msg = "";
    if (result == 1) {
      msg = "Thắng ròi";
      alertDiv.classList.add("alert-success");
    } else if (result == 0) {
      msg = "Củng củng thoy";
      alertDiv.classList.add("alert-warning");
    } else {
      msg = "Thua ròi gà vải";
      alertDiv.classList.add("alert-dark");
    }
    alertDiv.textContent = msg;
    document.querySelector(".notification").appendChild(alertDiv);
    document.querySelector(".play-again").classList.remove("d-none");
  });
});
//sự kiện nút chs lại
document.querySelector("#btn-play-again").addEventListener("click", (event) => {
  //cho máy chạy lại
  clearInterval(interval);
  interval = setInterval(handleChange, 100);
  //xóa actived trả lại khả năng click
  playerItem.forEach((_item) => {
    _item.classList.remove("actived");
    _item.style.pointerEvents = "";
  });
  //xóa tbao
  document.querySelector(".notification").innerHTML = "";
  //ẩn nút chơi lại
  document.querySelector(".play-again").classList.add("d-none");
});
