const yesBtn = document.getElementsByClassName("yes-btn")[0];
const noBtn = document.getElementsByClassName("no-btn")[0];
console.log(yesBtn);
let count = 0;

noBtn.addEventListener("click", () => {
  count++;
  console.log(count);
  console.log("Hello");
  if (count == 1) {
    noBtn.innerText = "Are you sure?";
    console.log(noBtn);
    if (noBtn.innerText === "Are you sure?") {
      yesBtn.style.padding = "20px 35px";
      yesBtn.style.fontSize = "40px";
    }
  }
  if (count == 2) {
    noBtn.innerText = "Really sure?";
    if (noBtn.innerText === "Really sure?") {
      yesBtn.style.padding = "40px 55px";
      yesBtn.style.fontSize = "60px";
    }
  }
  if (count == 3) {
    noBtn.innerText = "Are you positive?";
    if (noBtn.innerText === "Are you positive?") {
      yesBtn.style.padding = "60px 75px";
      yesBtn.style.fontSize = "80px";
    }
  }
  if (count == 3) {
    noBtn.innerText = "Pookie please....";
    if (noBtn.innerText === "Pookie please....") {
      yesBtn.style.padding = "80px 95px";
      yesBtn.style.fontSize = "100px";
    }
  }
  if (count == 4) {
    noBtn.innerText = "Just think about it!";
    if (noBtn.innerText === "Just think about it!") {
      yesBtn.style.padding = "100px 105px";
      yesBtn.style.fontSize = "120px";
    }
  }
  if (count == 5) {
    noBtn.innerText = "If you say no, I will really be sad..";
    if (noBtn.innerText === "If you say no, I will really be sad..") {
      yesBtn.style.padding = "120px 125px";
      yesBtn.style.fontSize = "140px";
    }
  }
  if (count == 6) {
    noBtn.innerText = "It will really be sad ...";
    if (noBtn.innerText === "It will really be sad ...") {
      yesBtn.style.padding = "140px 1450px";
      yesBtn.style.fontSize = "160px";
    }
  }
  if (count == 7) {
    noBtn.innerText = "It will very very be sad";
    if (noBtn.innerText === "It will very very be sad") {
      yesBtn.style.width = "100%";
      yesBtn.style.fontSize = "180px";
    }
  }

  //   if (count = 2) {
  //   }
  console.log(count);
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes-page.html";
});
