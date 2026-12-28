/* LE SEUL FICHIER À MODIFIER AU QUOTIDIEN
   Attention à garder les guillemets et les virgules. */

const SITE = {

  // Couleurs : "terracotta", "zellige", "nuit" ou "emeraude"
  couleurs: "zellige",

  nom: "Moul lMaths",
  instagram: "https://www.instagram.com/moul_lmath",      // colle ici le lien de ta page
  apropos: "Sur Moul lMathFi, j'explique les maths et la finance en darija, dans des reels courts et visuels. Ici, tu retrouves le détail des calculs en fiches PDF et des simulations à manipuler toi-même. C'est pour les étudiants et pour tous les curieux qui veulent comprendre, pas juste apprendre par cœur.",

  // Une ligne par PDF. Dépose le fichier à côté des autres, sans dossier.
  fiches: [
    { titre: "La dérivée", theme: "Analyse", texte: "Du taux de variation à la tangente, avec le calcul complet pour x².", fichier: "derivee.pdf" },
    { titre: "Monty Hall", theme: "Probabilités", texte: "Pourquoi changer de porte fait gagner deux fois sur trois.", fichier: "monty-hall.pdf" },
    { titre: "Le Call et Black-Scholes", theme: "Finance", texte: "Le payoff, la formule et un exemple chiffré en DH.", fichier: "call-black-scholes.pdf" },
  ],

  // Une ligne par simulation. Dépose le fichier à côté des autres, sans dossier.
  simulations: [
    { titre: "La sécante devient tangente", theme: "Analyse", texte: "Rapproche les deux points et regarde la pente.", fichier: "derivee.html" },
    { titre: "Les trois portes", theme: "Probabilités", texte: "Joue, puis lance 1 000 parties d'un coup.", fichier: "monty-hall.html" },
    { titre: "Le paradoxe des anniversaires", theme: "Probabilités", texte: "Combien de personnes pour une date commune ?", fichier: "anniversaires.html" },
    { titre: "Trajectoires d'un cours de Bourse", theme: "Finance", texte: "Règle μ et σ d'un mouvement brownien géométrique.", fichier: "bourse.html" },
    { titre: "Le prix d'un Call", theme: "Finance", texte: "Fais varier les cinq ingrédients de Black-Scholes.", fichier: "call.html" },
  ],
};

/* Ne pas modifier : applique la palette (?couleurs=nuit dans l'adresse permet d'en essayer une) */
document.documentElement.dataset.couleurs = new URLSearchParams(location.search).get("couleurs") || SITE.couleurs;
