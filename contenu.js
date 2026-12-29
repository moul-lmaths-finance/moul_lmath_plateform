/* LE SEUL FICHIER À MODIFIER AU QUOTIDIEN
   Attention à garder les guillemets et les virgules. */

const SITE = {

  // Couleurs : "sauge", "futur", "nuit", "zellige", "terracotta" ou "emeraude"
  couleurs: "sauge",

  nom: "Moul lMathFi",
  instagram: "https://www.instagram.com/moul_lmath",      // colle ici le lien de ta page
  apropos: "On Moul lMathFi, I explain maths and finance in Darija through short, visual reels. Here you will find the full working in PDF notes, and simulations you can play with yourself. It is for students and for anyone curious who wants to understand, not just memorise.",

  // Statistiques de visite Google ("GTM-..." ou "G-..."). Mets "" pour les couper.
  statistiques: "GTM-585JVGJC",

  // Une ligne par PDF. Dépose le fichier à côté des autres, sans dossier.
  fiches: [
    { titre: "The derivative", theme: "Calculus", fichier: "derivee.pdf" },
    { titre: "The positive medical test", theme: "Probability", fichier: "medical-test.pdf" },
    { titre: "Monty Hall", theme: "Probability", fichier: "monty-hall.pdf" },
    { titre: "The two envelopes", theme: "Probability", fichier: "two-envelopes.pdf" },
    { titre: "The birthday paradox", theme: "Probability", fichier: "birthday-paradox.pdf" },
    { titre: "The token collector", theme: "Probability", fichier: "coupon-collector.pdf" },
    { titre: "Stop at a girl", theme: "Probability", fichier: "stop-at-a-girl.pdf" },
    { titre: "From a random walk to GBM", theme: "Investing", fichier: "random-walk-gbm.pdf" },
    { titre: "Monte Carlo", theme: "Investing", fichier: "monte-carlo.pdf" },
    { titre: "The long term and the CLT", theme: "Investing", fichier: "long-term-clt.pdf" },
    { titre: "Up 10%, down 10%", theme: "Investing", fichier: "plus-minus-ten.pdf" },
    { titre: "Ponzi schemes", theme: "Investing", fichier: "ponzi.pdf" },
    { titre: "Options: types and prices", theme: "Options", fichier: "options.pdf" },
    { titre: "Black-Scholes-Merton", theme: "Options", fichier: "call-black-scholes.pdf" },
  ],

  // Une ligne par simulation. Un écran par thème, dans l'ordre ci-dessous.
  simulations: [
    { titre: "The secant becomes a tangent", theme: "Calculus", texte: "Bring the two points together and watch the slope.", fichier: "derivee.html" },
    { titre: "The positive medical test", theme: "Probability", texte: "Positive, but are you really sick?", fichier: "medical-test.html" },
    { titre: "The three doors", theme: "Probability", texte: "Play, then run 1,000 games at once.", fichier: "monty-hall.html" },
    { titre: "The two envelopes", theme: "Probability", texte: "Should you switch envelopes?", fichier: "two-envelopes.html" },
    { titre: "The birthday paradox", theme: "Probability", texte: "How many people until two share a birthday?", fichier: "anniversaires.html" },
    { titre: "The token collector", theme: "Probability", texte: "How many draws to complete the collection?", fichier: "coupon-collector.html" },
    { titre: "Stop at a girl", theme: "Probability", texte: "Does this rule bring more girls?", fichier: "stop-at-a-girl.html" },
    { titre: "From a random walk to GBM", theme: "Investing", texte: "From coin flips to a stock price, in three steps.", fichier: "random-walk-gbm.html" },
    { titre: "Stock price paths", theme: "Investing", texte: "Forty possible futures, in 3D.", fichier: "bourse.html" },
    { titre: "Monte Carlo", theme: "Investing", texte: "Average thousands of scenarios.", fichier: "monte-carlo.html" },
    { titre: "The long term and the CLT", theme: "Investing", texte: "Why time makes the average return clearer.", fichier: "long-term-clt.html" },
    { titre: "Up 10%, down 10%", theme: "Investing", texte: "Hold for 100 days. Do you break even?", fichier: "plus-minus-ten.html" },
    { titre: "Anatomy of a Ponzi scheme", theme: "Investing", texte: "Watch the cash run out.", fichier: "ponzi.html" },
    { titre: "Options: types and prices", theme: "Options", texte: "European, American, Asian, barrier.", fichier: "options.html" },
    { titre: "The price of a call", theme: "Options", texte: "The five ingredients, in 3D.", fichier: "call.html" },
    { titre: "Replicate, do not predict", theme: "Options", texte: "Follow an option day by day with shares and cash.", fichier: "hedging.html" },
  ],
};

/* Ne pas modifier : applique la palette (?couleurs=nuit dans l'adresse permet d'en essayer une) */
document.documentElement.dataset.couleurs = new URLSearchParams(location.search).get("couleurs") || SITE.couleurs;
