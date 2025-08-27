let btns = document.querySelectorAll(".btns button");
let main = document.querySelector(".main");
let game = document.querySelector(".game");
let pargraph = document.querySelector(".game p");
let parentElement = document.querySelector(".conP");
let title = document.querySelector(".game h3");
let time = document.querySelector(".game span");
let textArea = document.querySelector(".game textarea");
let btnload = document.querySelector(".load");
let timer;
let b = true;
let success = false;

let jsArr = [
  "Stars shimmered, silent night embraced earth.",
  "Whispering winds carried secrets, ancient trees stood tall, watching.",
  "Beneath the moon's soft glow, mysteries unfolded, silently waiting.",
  "Echoes of forgotten melodies lingered, a timeless, haunting, gentle refrain.",
  "Dawn broke, colors awakened.",
  "A golden light spread, chasing shadows, revealing dewdrops on delicate petals, a symphony of nature's rebirth, a promise of a new day."
];
let randomNum = Math.floor(Math.random() * jsArr.length);
console.log(jsArr[randomNum].length)
let clock = {
  Kids: Math.floor(jsArr[randomNum].length * 3),
  Easy: Math.floor(jsArr[randomNum].length * 1.5),
  Medium: Math.floor(jsArr[randomNum].length / 2),
  Hard: Math.floor(jsArr[randomNum].length / 4),
};
let lvl = 40;

timer = timer - 1;
let myDiv = document.createElement("p");
let harder = true
btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    main.classList.add("start");
    timer = clock[btn.textContent];
    if(btn.textContent == "Kids") {
      harder = false
    }
    if (jsArr[randomNum].length > lvl) {
      timer = timer + 5;
    }
    time.textContent = `Seconds: ${timer}`;
    game.classList.add("start");
    go();
  });
});

function go() {
if(harder) {
  jsArr[randomNum].split("").forEach((e, i) => {
    let spans = document.createElement("span");
    spans.textContent = e;
    myDiv.appendChild(spans);
  });
} else {
  jsArr[randomNum].toLowerCase().split("").forEach((e, i) => {
    let spans = document.createElement("span");
    spans.textContent = e;
    myDiv.appendChild(spans);
  });
  
}


  myDiv.innerHTML = myDiv.innerHTML.trim();

parentElement.appendChild(myDiv);

let mySpan = myDiv.querySelectorAll("span");
mySpan[0].textContent = mySpan[0].textContent.trim();


// Function start
textArea.addEventListener("keyup", () => {
  start();
  let loop = textArea.value.trim().length;
  for (let i = 0; (i < loop) & (i < mySpan.length); i++) {
    if (mySpan[i].textContent == textArea.value[i]) {
      mySpan[i].style.color = "green";
    } else {
      mySpan[i].style.color = "red";
    }
  }
  for (let i = 0; i < mySpan.length; i++) {
    if (mySpan.length >= textArea.value.length) {
      for (let j = loop; j < mySpan.length; j++) {
        mySpan[j].style.color = "#C0C0C0";
      }
    }
  }
});
function start() {
  if (b) {
    let handle = setInterval(() => {
      time.style.color = "#FFA500";
      timer = timer - 1;
      time.textContent = `Seconds: ${timer}`;
      if (timer < 5) {
        time.style.color = "#FF0000";
      }
      if (timer == 0 || textArea.value == myDiv.textContent) {
        clearInterval(handle);
        if (myDiv.textContent == textArea.value) {
          time.style.color = "#008000";
          success = true;
        }
        endProject();
      }
    }, 1000);
  }
  b = false;
  let result = document.querySelector(".result");
function endProject() {
  let msg = document.createElement("h1");
  msg.classList.add("msg");
  btnload.classList.add("show");
  textArea.disabled = true;
  if (success) {
    msg.textContent = "Congratulations you did it!";
    msg.style.color = "green";
    result.appendChild(msg);
  } else {
    msg.textContent = "Unfortunately you failed";
    msg.style.color = "red";
    result.appendChild(msg);
    for (let i = 0; i < mySpan.length; i++) {
      if (mySpan[i].textContent != textArea.value[i]) {
        mySpan[i].style.color = "red";
      }
    }
  }
}}



}










btnload.onclick = () => {
  location.reload();
};

// let b = true

// let success = false

// function start() {
//   if(b) {
//     let handle = setInterval(() => {
//       time.style.color = "#FFA500"
//       timer = timer -1;
//       time.textContent = `Seconds: ${timer}`
//       if(timer < 5) {
//         time.style.color = "#FF0000"
//       }
//       if(timer == 0 || textArea.value == pargraph.textContent) {
//         clearInterval(handle)
//         if(textArea.value == pargraph.textContent) {
//         time.style.color = "#008000"
//         success = true;
//         }
//         endProject()
//       }
//     },1000)
//   }
//   b = false
// }

// function endProject() {
//   parentElement.innerHTML = ""
//   let msg = document.createElement("h1")

//   if(success) {
//       msg.textContent = "Congratulations you did it!";
//       msg.style.color = "green"
//       parentElement.appendChild(msg);
//   } else {
//     msg.textContent = "unfortunately you failed";
//           msg.style.color = "red"
//     parentElement.appendChild(msg);
//   }
//   btnload.classList.add("show")
//   textArea.disabled = true;
// }

// btnload.addEventListener("click", () => {
//   location.reload()
// })
