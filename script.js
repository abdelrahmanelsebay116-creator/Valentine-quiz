const music = document.getElementById("bgMusic");

const quiz = [
  {
    q: "ايه اكتر لحظه بتحسي فيها اني بحبك؟",
    a: ["لما بفضل باصصلك", "وقت سكوتنا سوا", "لما بمسك ايدك"]
  },
  {
    q: "تفتكري انا بحب ايه فيكي؟",
    a: ["روحك", "ضحكتك", "كل تفصيله فيكي (دي الصح)"]
  },
  {
    q: "بتحبيني؟",
    a: ["آه", "أكيد", "طبعًا 💗"]
  }
];

let index = 0;

const qEl = document.getElementById("question");
const aEl = document.getElementById("answers");

function loadQuestion() {
  aEl.innerHTML = "";
  qEl.textContent = quiz[index].q;

  quiz[index].a.forEach(text => {
    const btn = document.createElement("button");
    btn.textContent = text;

    btn.onclick = () => {
      if (music.paused) music.play();
      next();
    };

    aEl.appendChild(btn);
  });
}

function next() {
  index++;
  if (index < quiz.length) {
    loadQuestion();
  } else {
    showFinal();
  }
}

function showFinal() {
  const card = document.querySelector(".card");

  card.innerHTML = `
    <h1>Happy Valentine’s Day 💗</h1>
    <p id="finalText" style="font-size:18px; color:#555; line-height:1.9;"></p>
  `;

  const text = `
نغم انتي اهم واجمل حاجه عندي 
فبرمجت كل ده عشان يبقي مفاجأه ليكي
وعشان خاطر عيونك الحلوين دول 
كنت عايز اقلك انك أجمل وأحلى حاجة دخلت حياتي،  
وأني عمري ما حبيت ولا هحب قدك 
وان مهما حصل هفضل بحبك  
أكتر من نفسي  
وأكتر من أي حاجة.  
كل عيد حب
وإنتِ حبي ♥️✨
بحبك ♥️✨
`;

  let i = 0;
  const speed = 50;
  const finalText = document.getElementById("finalText");

  function typeWriter() {
    if (i < text.length) {
      finalText.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    }
  }

  typeWriter();
}

loadQuestion();