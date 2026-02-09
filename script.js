// LANDING PAGE: chocolate hearts
function createChocolateHeart(){
  const el = document.createElement("div");
  el.textContent = "🍫";
  el.style.position = "absolute";
  el.style.left = Math.random()*100 + "vw";
  el.style.top = "-20px";
  el.style.fontSize = (Math.random()*24+14) + "px";
  el.style.opacity = 0.8;
  const container = document.querySelector(".chocolate-hearts");
  if(container){
    container.appendChild(el);
    setTimeout(()=> el.remove(), 5000);
  }
}
setInterval(createChocolateHeart, 300);

// WISHES PAGE: animate blocks on scroll
const wishBlocks = document.querySelectorAll(".wish-block");
wishBlocks.forEach((block, i)=>{
  block.style.animationDelay = (i*0.5) + "s";
  block.style.opacity = 1;
  block.style.transform = "translateY(0)";
});

// FINAL GIFT: open gift + chocolate flow + letter-by-letter
const openBtn = document.getElementById("openGift");
if(openBtn){
  const loveText = document.getElementById("loveText");
  const song = document.getElementById("song");
  const giftGif = document.querySelector(".gift-gif");
  const message = "Salina, I love you so much 😘💖 I want to marry you ❤️🍫";

  openBtn.addEventListener("click", () => {
    giftGif.style.display = "block";
    song.play();
    loveText.textContent = "";
    let i=0;
    const interval = setInterval(()=>{
      if(i<message.length){
        loveText.textContent += message[i];
        i++;
      } else {
        clearInterval(interval);
      }
    }, 150); // slow typing
  });

  // Chocolate flow
  function chocolateFlow(){
    const el = document.createElement("div");
    el.textContent = "🍫";
    el.style.position = "absolute";
    el.style.left = Math.random()*100 + "vw";
    el.style.top = "-20px";
    el.style.fontSize = (Math.random()*30+20) + "px";
    el.style.opacity = 0.8;
    document.querySelector(".section3").appendChild(el);

    let top=-20;
    const fall = setInterval(()=>{
      if(top < window.innerHeight+20){
        top+=3; // slow flow
        el.style.top = top+"px";
      } else {
        clearInterval(fall);
        el.remove();
      }
    },20);
  }
  setInterval(chocolateFlow, 400);

  // Floating hearts
  function floatingHearts(icon){
    const el = document.createElement("div");
    el.textContent = icon;
    el.style.position="absolute";
    el.style.left = Math.random()*100 + "vw";
    el.style.bottom="-20px";
    el.style.fontSize = (Math.random()*24+18)+"px";
    el.style.opacity=0.8;
    document.querySelector(".section3").appendChild(el);
    setTimeout(()=>el.remove(),7000);
  }
  setInterval(()=>floatingHearts("❤️"),800);
  setInterval(()=>floatingHearts("💖"),1000);
}