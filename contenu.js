/* LE SEUL FICHIER À MODIFIER AU QUOTIDIEN
   Attention à garder les guillemets et les virgules. */

const SITE = {

  // Couleurs : "futur", "nuit", "zellige", "terracotta" ou "emeraude"
  couleurs: "futur",

  nom: "Moul lMathFi",
  instagram: "https://www.instagram.com/moul_lmath",      // colle ici le lien de ta page
  email: "",      // adresse de contact affichée sur la page legal.html ; vide = lien vers Instagram
  apropos: "On Moul lMathFi, I explain maths and finance in Darija through short, visual reels. Here you will find the full working in PDF notes, and simulations you can play with yourself. It is for students and for anyone curious who wants to understand, not just memorise.",

  // Statistiques de visite Google ("GTM-..." ou "G-..."). Mets "" pour les couper.
  statistiques: "GTM-585JVGJC",

  // Une ligne par PDF. Dépose le fichier à côté des autres, sans dossier.
  fiches: [
    { titre: "The derivative", theme: "Calculus", texte: "From the rate of change to the tangent, with the full working for x².", fichier: "derivee.pdf" },
    { titre: "Monty Hall", theme: "Probability", texte: "Why switching doors wins two times out of three.", fichier: "monty-hall.pdf" },
    { titre: "Calls and Black-Scholes", theme: "Finance", texte: "The payoff, the formula and a worked example in DH.", fichier: "call-black-scholes.pdf" },
  ],

  // Une ligne par simulation. Dépose le fichier à côté des autres, sans dossier.
  simulations: [
    { titre: "The secant becomes a tangent", theme: "Calculus", texte: "Bring the two points together and watch the slope.", fichier: "derivee.html" },
    { titre: "The three doors", theme: "Probability", texte: "Play, then run 1,000 games at once.", fichier: "monty-hall.html" },
    { titre: "The birthday paradox", theme: "Probability", texte: "How many people until two share a birthday?", fichier: "anniversaires.html" },
    { titre: "Stock price paths", theme: "Finance", texte: "Adjust μ and σ in a geometric Brownian motion.", fichier: "bourse.html" },
    { titre: "The price of a call", theme: "Finance", texte: "Change the five ingredients of Black-Scholes.", fichier: "call.html" },
  ],
};

/* Ne pas modifier : applique la palette (?couleurs=nuit dans l'adresse permet d'en essayer une) */
document.documentElement.dataset.couleurs = new URLSearchParams(location.search).get("couleurs") || SITE.couleurs;
