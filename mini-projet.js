
const competences = [
  { code: "C1", description: "Maquetter une application" },
  { code: "C2", description: "Réaliser une interface utilisateur web statique et adaptable" },
  { code: "C3", description: "Développer une interface utilisateur web dynamique" },
  { code: "C4", description: "Réaliser une interface utilisateur avec une solution de gestion de contenu ou e-commerce" },
  { code: "C5", description: "Créer une base de données - niveau 1" },
  { code: "C6", description: "Développer les composants d’accès aux données - niveau 1" },
  { code: "C7", description: "Développer la partie back-end d’une application web ou web mobile - niveau 1" },
  { code: "C8", description: "Framework FrontEnd (React, VueJs...)" }
];

let score = 0;
const totalQuestions = 5;

function melanger(array) {
  return array.sort(() => Math.random() - 0.5);
}

function jouer() {
  console.log(" Jeu de compétences !");
  console.log("Tape le bon code (C1 à C8) pour chaque description donnée.\n");

  const questions = melanger(competences).slice(0, totalQuestions);

  for (let i = 0; i < questions.length; i++) {
    const current = questions[i];
    const reponse = prompt(` Lis la compétence suivante :\n\n"${current.description}"\n\n 👉 Quel est le Code correct pour cette compétence ?`);

    if (reponse && reponse.trim().toUpperCase() === current.code) {
      console.log("✅ Bonne reponse !");
      score++;
    } else {
      console.log(` ❌ Mauvaise reponse. La bonne reponse était : ${current.code}`);
    }

    console.log(`Score actuel : ${score}/${i + 1}\n`);
  }

  console.log(` Jeu terminé ! Ton score final est : ${score}/${totalQuestions}`);

  if (score === totalQuestions) {
    console.log(" Parfait ! Tu connais très bien les compétences !");
  } else if (score >= totalQuestions / 2) {
    console.log(" Pas mal ! Continue à t'entraîner !");
  } else {
    console.log(" Il faut réviser un peu plus !");
  }
}

jouer();







