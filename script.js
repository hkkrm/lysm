const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");
const app = document.getElementById("app");

const card = document.getElementById("card");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const cardTitle = document.getElementById("cardTitle");
const reasonText = document.getElementById("reasonText");

const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");

const hearts = document.getElementById("hearts");

const shuffle = (array) => { 
  for (let i = array.length - 1; i > 0; i--) { 
    const j = Math.floor(Math.random() * (i + 1)); 
    [array[i], array[j]] = [array[j], array[i]]; 
  } 
  return array; 
}; 

const reasonslist = [
    "çünkü beni olduğum gibi kabullendin",
    "çünkü beni yargılamayacağını biliyorum",
    "çünkü güven veriyorsun ve endişelerimi gidermek için elinden geleni yapıyorsun",
    "çünkü ben uygulamadığımda bile benim iyiliğimi düşünüp tavsiye veriyorsun",
    "çünkü çabaladığını hissettiriyorsun",
    "çünkü gururundansa beni seçiyorsun",
    "çünkü iyi veya kötü farketmeksizin duygularını gösteriyorsun",
    "çünkü aramıza perde çekmiyorsun",
    "çünkü yaptığım hatalara karşı sabırlı davranıyorsun",
    "çünkü bana karşı anlayışlı davranıyorsun",
    "çünkü aramızın en kötü olduğu zamanlarda bile düzeltmek için çaba sarfediyorsun",
    "çünkü çocuksu davranışlarımı görmezden geliyorsun",
    "çünkü varlığın beni rahatlatiyor",
    "çünkü beni başka insanlarla mukayese etmiyor ve herkesten üstte tutuyorsun",
    "çünkü beklentilerimi görmezden gelmiyorsun",
    "çünkü geleceğimiz olmasını istiyorsun",
    "çünkü beni başkalarına göstermekten çekinmiyorsun",
    "çünkü gözlerimi gözlerinden ayıramıyorum",
    "çünkü gurur yapıp isteklerimi görmezden gelmiyorsun",
    "çünkü kokun içimi rahatlatıyor",
    "çünkü sevmediğin bir şey yapsak bile benimle vakit geçirmek için çabalıyorsun",
    "çünkü önerdiğim şeyleri [ben seninkileri asla izlemesem bile (özür dilerim😢)] izliyorsun",
    "çünkü senden bir şey istediğimde yapamasan bile elinden geldiği kadar çabalıyorsun",
    "çünkü kızılacak şeyler yaptığımda kızmaktan çekinmeyerek olgunlaşmamı sağlıyorsun",
    "çünkü geleceğimiz için sorumlu hissediyorsun"
];

const reasons = shuffle(reasonslist);

let current = 0;

startBtn.addEventListener("click", () => {
  updateCard();
  welcome.classList.add("hidden");
  app.classList.remove("hidden");

  createHearts();
});

card.addEventListener("click", () => {
  card.classList.toggle("flip");
});

function updateCard() {
  card.classList.remove("flip");

  setTimeout(() => {
    cardTitle.innerText = "Sebep #" + (current + 1);

    reasonText.innerText = reasons[current % reasons.length];

    counter.innerText = current + 1 + " / 25";

    progressBar.style.width = (current + 1)*4 + "%";
  }, 200);
}

nextBtn.addEventListener("click", () => {
  if (current < 24) {
    current++;
  }

  updateCard();

  createHearts();

  if (current === 24) {
    launchConfetti();
  }
});

prevBtn.addEventListener("click", () => {
  if (current > 0) {
    current--;
  }

  updateCard();
});

function createHearts() {
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement("div");

    heart.className = "heart-float";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.bottom = "0px";

    heart.style.animationDelay = Math.random() + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
}

function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let pieces = [];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,

      y: Math.random() * canvas.height - canvas.height,

      size: Math.random() * 8 + 4,

      speed: Math.random() * 4 + 2,

      color: `hsl(${Math.random() * 360},100%,60%)`,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((p) => {
      ctx.fillStyle = p.color;

      ctx.fillRect(p.x, p.y, p.size, p.size);

      p.y += p.speed;

      if (p.y > canvas.height) {
        p.y = -20;
      }
    });

    requestAnimationFrame(animate);
  }

  animate();

  setTimeout(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 6000);
}
