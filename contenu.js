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

  // Titre de chaque thème en Darija. Un thème absent d'ici s'affiche tel quel.
  themes: { Baccalaureate: "الباك", Probability: "الاحتمالات", Investing: "الاستثمار" },

  // Une ligne par PDF. « darija » est le grand titre, « titre » le petit titre anglais. Dépose le fichier à côté des autres, sans dossier.
  fiches: [
    { darija: "النهايات: علاش ⁦0/0⁩ ما كتعني والو؟", titre: "Limits and indeterminate forms", theme: "Baccalaureate", fichier: "limits.pdf" },
    { darija: "TVI: كيفاش تعرف بلي الحل كاين؟", titre: "The intermediate value theorem", theme: "Baccalaureate", fichier: "ivt.pdf" },
    { darija: "الاشتقاق و الدالة الأصلية: شنو العلاقة؟", titre: "Derivative and primitive", theme: "Baccalaureate", fichier: "derivee.pdf" },
    { darija: "دراسة دالة كاملة: خطوة بخطوة", titre: "The complete study of a function", theme: "Baccalaureate", fichier: "function-study.pdf" },
    { darija: "ln و exp: وحدة كتعكس الأخرى", titre: "Logarithm and exponential", theme: "Baccalaureate", fichier: "ln-exp.pdf" },
    { darija: "المعادلات التفاضلية: شكون هي الدالة؟", titre: "Differential equations", theme: "Baccalaureate", fichier: "differential-equations.pdf" },
    { darija: "الأعداد العقدية: الضرب هو الدوران", titre: "Complex numbers", theme: "Baccalaureate", fichier: "complex-numbers.pdf" },
    { darija: "test طلع positif: واش بصح راك مريض؟", titre: "The positive medical test", theme: "Probability", fichier: "medical-test.pdf" },
    { darija: "تلاتة ديال البيبان: تبدل الاختيار ولا لا ؟", titre: "Monty Hall", theme: "Probability", fichier: "monty-hall.pdf" },
    { darija: "المفارقة ديال جوج ديال les enveloppes", titre: "The two envelopes", theme: "Probability", fichier: "two-envelopes.pdf" },
    { darija: "جوج تزادو فنفس النهار!", titre: "The birthday paradox", theme: "Probability", fichier: "birthday-paradox.pdf" },
    { darija: "شحال خاصك تجمع باش تكمل la collection؟", titre: "The token collector", theme: "Probability", fichier: "coupon-collector.pdf" },
    { darija: "كيولدو حتى تزاد عندهم بنت", titre: "Stop at a girl", theme: "Probability", fichier: "stop-at-a-girl.pdf" },
    { darija: "من pile ou face حتى لثمن السهم ب GBM", titre: "From a random walk to GBM", theme: "Investing", fichier: "random-walk-gbm.pdf" },
    { darija: "Monte Carlo: جرّب المستقبل ألف مرة", titre: "Monte Carlo", theme: "Investing", fichier: "monte-carlo.pdf" },
    { darija: "واش الوقت كيعاون المستثمر؟", titre: "The long term and the CLT", theme: "Investing", fichier: "long-term-clt.pdf" },
    { darija: "طلع ب⁦10%⁩ وهبط ب⁦10%⁩", titre: "Up 10%, down 10%", theme: "Investing", fichier: "plus-minus-ten.pdf" },
    { darija: "Ponzi: كيخلص هادا بفلوس هادا", titre: "Ponzi schemes", theme: "Investing", fichier: "ponzi.pdf" },
    { darija: "شنو هي l'options وشحال كتسوى؟", titre: "Options: types and prices", theme: "Options", fichier: "options.pdf" },
    { darija: "Black-Scholes-Merton: بلا ما تتوقع الثمن", titre: "Black-Scholes-Merton", theme: "Options", fichier: "call-black-scholes.pdf" },
  ],

  // Une ligne par simulation. Un écran par thème, dans l'ordre ci-dessous.
  simulations: [
    { darija: "النهايات: علاش ⁦0/0⁩ ما كتعني والو؟", titre: "Limits and indeterminate forms", theme: "Baccalaureate", fichier: "limits.html" },
    { darija: "TVI: كيفاش تعرف بلي الحل كاين؟", titre: "The intermediate value theorem", theme: "Baccalaureate", fichier: "ivt.html" },
    { darija: "الاشتقاق و الدالة الأصلية: شنو العلاقة؟", titre: "Derivative and primitive", theme: "Baccalaureate", fichier: "derivee.html" },
    { darija: "دراسة دالة كاملة: خطوة بخطوة", titre: "The complete study of a function", theme: "Baccalaureate", fichier: "function-study.html" },
    { darija: "ln و exp: وحدة كتعكس الأخرى", titre: "Logarithm and exponential", theme: "Baccalaureate", fichier: "ln-exp.html" },
    { darija: "المعادلات التفاضلية: شكون هي الدالة؟", titre: "Differential equations", theme: "Baccalaureate", fichier: "differential-equations.html" },
    { darija: "الأعداد العقدية: الضرب هو الدوران", titre: "Complex numbers", theme: "Baccalaureate", fichier: "complex-numbers.html" },
    { darija: "test طلع positif: واش بصح راك مريض؟", titre: "The positive medical test", theme: "Probability", fichier: "medical-test.html" },
    { darija: "تلاتة ديال البيبان: تبدل الاختيار ولا لا ؟", titre: "The three doors", theme: "Probability", fichier: "monty-hall.html" },
    { darija: "المفارقة ديال جوج ديال les enveloppes", titre: "The two envelopes", theme: "Probability", fichier: "two-envelopes.html" },
    { darija: "جوج تزادو فنفس النهار!", titre: "The birthday paradox", theme: "Probability", fichier: "anniversaires.html" },
    { darija: "شحال خاصك تجمع باش تكمل la collection؟", titre: "The token collector", theme: "Probability", fichier: "coupon-collector.html" },
    { darija: "كيولدو حتى تزاد عندهم بنت", titre: "Stop at a girl", theme: "Probability", fichier: "stop-at-a-girl.html" },
    { darija: "من pile ou face حتى لثمن السهم ب GBM", titre: "From a random walk to GBM", theme: "Investing", fichier: "random-walk-gbm.html" },
    { darija: "سهم واحد، بزاف دالاحتمالات فالمستقبل", titre: "Stock price paths", theme: "Investing", fichier: "bourse.html" },
    { darija: "Monte Carlo: جرّب المستقبل ألف مرة", titre: "Monte Carlo", theme: "Investing", fichier: "monte-carlo.html" },
    { darija: "واش الوقت كيعاون المستثمر؟", titre: "The long term and the CLT", theme: "Investing", fichier: "long-term-clt.html" },
    { darija: "طلع ب⁦10%⁩ وهبط ب⁦10%⁩", titre: "Up 10%, down 10%", theme: "Investing", fichier: "plus-minus-ten.html" },
    { darija: "Ponzi: كيخلص هادا بفلوس هادا", titre: "Anatomy of a Ponzi scheme", theme: "Investing", fichier: "ponzi.html" },
    { darija: "شنو هي l'options وشحال كتسوى؟", titre: "Options: types and prices", theme: "Options", fichier: "options.html" },
    { darija: "شحال كيسوى واحد le call اليوم؟", titre: "The price of a call", theme: "Options", fichier: "call.html" },
    { darija: "Black-Scholes-Merton: بلا ما تتوقع الثمن", titre: "Replicate, do not predict", theme: "Options", fichier: "hedging.html" },
  ],
};

/* Ne pas modifier : applique la palette (?couleurs=nuit dans l'adresse permet d'en essayer une) */
document.documentElement.dataset.couleurs = new URLSearchParams(location.search).get("couleurs") || SITE.couleurs;
