// Static data for M&A Nail Design — services, gallery, team, reviews, blog
window.SALON_DATA = {
  services: {
    hands: [
      { id: "pose-sm", key: "s_pose_sm", sizeKey: "s_pose_sm_size", price: 45, duration: 90 },
      { id: "pose-lxl", key: "s_pose_lxl", sizeKey: "s_pose_lxl_size", price: 55, duration: 105 },
      { id: "remplissage", key: "s_remplissage", descKey: "s_remplissage_d", price: 35, duration: 75 },
      { id: "semi", key: "s_semi", descKey: "s_semi_d", price: 30, duration: 60 },
      { id: "rubber", key: "s_rubber", descKey: "s_rubber_d", price: 35, duration: 70 },
      { id: "pose-naturel", key: "s_pose_naturel", descKey: "s_pose_naturel_d", price: 35, duration: 70 },
      { id: "manucure", key: "s_manucure", descKey: "s_manucure_d", price: 20, duration: 30 },
      { id: "depose", key: "s_depose", descKey: "s_depose_d", price: 5, duration: 20 },
    ],
    art: [
      { id: "art-full", key: "s_art_full", price: 10, duration: 30 },
      { id: "french", key: "s_french", price: 5, duration: 15 },
      { id: "babyboomer", key: "s_babyboomer", price: 5, duration: 15 },
    ],
    feet: [
      { id: "pied-semi", key: "s_pied_semi", price: 30, duration: 45 },
      { id: "pied-rubber", key: "s_pied_rubber", price: 35, duration: 60 },
    ],
  },

  gallery: [
    // [id, name, tag, palette, occasion]
    { id: 1, name: "Pearl French", tag: "french", colors: ["#fdfaf3", "#e8d4a8"], occasion: "mariage" },
    { id: 2, name: "Babyboomer Nude", tag: "baby", colors: ["#f5e0c8", "#fdfaf3"], occasion: "natural" },
    { id: 3, name: "Gold Chrome", tag: "chrome", colors: ["#d4a857", "#b8893d"], occasion: "color" },
    { id: 4, name: "Rouge Profond", tag: "color", colors: ["#7a1f2c", "#3a0d12"], occasion: "color" },
    { id: 5, name: "Marbre Doré", tag: "art", colors: ["#fdfaf3", "#d4a857", "#0a1929"], occasion: "art" },
    { id: 6, name: "Nude Glow", tag: "natural", colors: ["#e8d4b8", "#d4b896"], occasion: "natural" },
    { id: 7, name: "Black Velvet", tag: "color", colors: ["#0a1929", "#1f3d5c"], occasion: "color" },
    { id: 8, name: "Almond Pink", tag: "natural", colors: ["#f0c8c0", "#e8b8a8"], occasion: "natural" },
    { id: 9, name: "Crystal Bridal", tag: "mariage", colors: ["#fdfaf3", "#ebe1cb", "#d4a857"], occasion: "mariage" },
    { id: 10, name: "French Couture", tag: "french", colors: ["#fdfaf3", "#d4a857"], occasion: "french" },
    { id: 11, name: "Smoked Lavender", tag: "color", colors: ["#8a7a99", "#5a4d6c"], occasion: "color" },
    { id: 12, name: "Geometric Lines", tag: "art", colors: ["#0a1929", "#d4a857"], occasion: "art" },
    { id: 13, name: "Mocha Cream", tag: "natural", colors: ["#a88860", "#d4b896"], occasion: "natural" },
    { id: 14, name: "Holographic", tag: "chrome", colors: ["#e8c8d4", "#a8c8e8", "#c8e8a8"], occasion: "color" },
    { id: 15, name: "Floral Wedding", tag: "mariage", colors: ["#fdfaf3", "#f0c8c8", "#d4a857"], occasion: "mariage" },
    { id: 16, name: "Espresso", tag: "color", colors: ["#3a2418", "#5a3a28"], occasion: "color" },
  ],

  team: [
    { id: "ana", name: "Ana-Maria", role: "Fondatrice · Nail Artist", years: 8, instagram: "@nailsdesign_madaetana" },
    { id: "luna", name: "Luna", role: "Nail Technician", years: 4, instagram: "@luna.nails" },
    { id: "elena", name: "Elena", role: "Nail Artist · Specialist Art", years: 6, instagram: "@elena.naildesign" },
  ],

  reviews: [
    {
      stars: 5,
      quote: { fr: "Travail d'orfèvre. Mes ongles tiennent 4 semaines impeccables. L'accueil est chaleureux et le salon impeccable.", ro: "Muncă de bijutier. Unghiile rezistă 4 săptămâni impecabile. Primirea e călduroasă, salonul impecabil.", en: "Goldsmith-level work. My nails last 4 weeks flawlessly. The welcome is warm and the studio impeccable." },
      name: "Camille R.", date: { fr: "il y a 2 semaines", ro: "acum 2 săptămâni", en: "2 weeks ago" },
    },
    {
      stars: 5,
      quote: { fr: "J'ai testé plusieurs salons à Nantes — M&A est de loin le meilleur. Précision, hygiène, conseils. Je ne vais plus ailleurs.", ro: "Am încercat mai multe saloane la Nantes — M&A e de departe cel mai bun. Precizie, igienă, sfaturi. Nu mai merg în altă parte.", en: "I tried several studios in Nantes — M&A is by far the best. Precision, hygiene, advice. I don't go anywhere else." },
      name: "Sophie L.", date: { fr: "il y a 1 mois", ro: "acum o lună", en: "1 month ago" },
    },
    {
      stars: 5,
      quote: { fr: "Ana-Maria a transformé mes ongles abîmés en véritables bijoux. Babyboomer parfait, hyper durable. Merci !", ro: "Ana-Maria a transformat unghiile mele deteriorate în bijuterii. Babyboomer perfect, durabil. Mulțumesc!", en: "Ana-Maria turned my damaged nails into real jewels. Perfect babyboomer, super durable. Thank you!" },
      name: "Andreea M.", date: { fr: "il y a 3 semaines", ro: "acum 3 săptămâni", en: "3 weeks ago" },
    },
  ],

  blog: [
    {
      id: 1,
      cat: { fr: "Conseils", ro: "Sfaturi", en: "Tips" },
      title: { fr: "Comment faire durer votre semi-permanent 4 semaines", ro: "Cum faci să reziste semipermanentul 4 săptămâni", en: "How to make your semi-permanent last 4 weeks" },
      excerpt: { fr: "Cinq gestes simples qui prolongent la tenue de votre vernis longue durée — et un sixième que personne ne fait.", ro: "Cinci gesturi simple care prelungesc rezistența lacului — și unul pe care nimeni nu îl face.", en: "Five simple habits that extend the wear of your long-lasting polish — and a sixth nobody does." },
      date: "12.04.2026", read: 4,
    },
    {
      id: 2,
      cat: { fr: "Tendances", ro: "Tendințe", en: "Trends" },
      title: { fr: "French moderne : la version 2026", ro: "French modern: versiunea 2026", en: "Modern French: the 2026 version" },
      excerpt: { fr: "Le french iconique se réinvente — couleurs douces, finitions chrome, lignes asymétriques. Notre sélection.", ro: "French-ul iconic se reinventează — culori subtile, finisaje chrome, linii asimetrice. Selecția noastră.", en: "The iconic French is reinvented — soft colors, chrome finishes, asymmetric lines. Our pick." },
      date: "28.03.2026", read: 6,
    },
    {
      id: 3,
      cat: { fr: "Soin", ro: "Îngrijire", en: "Care" },
      title: { fr: "Cuticules : pourquoi on ne les coupe jamais", ro: "Cuticule: de ce nu le tăiem niciodată", en: "Cuticles: why we never cut them" },
      excerpt: { fr: "On vous explique pourquoi notre protocole repousse-cuticules est meilleur pour la santé de l'ongle sur le long terme.", ro: "Îți explicăm de ce protocolul nostru de împingere e mai bun pentru sănătatea unghiei pe termen lung.", en: "Here's why our cuticle-pushing protocol is better for long-term nail health." },
      date: "15.03.2026", read: 3,
    },
  ],

  // Pre-built style recommendations the AI can pull from
  styleRecs: [
    { id: 5, name: "Marbre Doré", desc: { fr: "Élégant, intemporel — parfait pour les grandes occasions.", ro: "Elegant, atemporal — perfect pentru ocazii speciale.", en: "Elegant, timeless — perfect for big occasions." } },
    { id: 9, name: "Crystal Bridal", desc: { fr: "Subtil, lumineux — la signature mariage.", ro: "Subtil, luminos — semnătura de nuntă.", en: "Subtle, luminous — our wedding signature." } },
    { id: 1, name: "Pearl French", desc: { fr: "Le french revisité, perlé — chic et discret.", ro: "French-ul revizitat, perlat — chic și discret.", en: "The French reinterpreted, pearled — chic and discreet." } },
    { id: 12, name: "Geometric Lines", desc: { fr: "Lignes dorées sur fond marine — graphique, signature M&A.", ro: "Linii aurii pe fond marin — grafic, semnătura M&A.", en: "Gold lines on navy — graphic, M&A signature." } },
  ],
};
