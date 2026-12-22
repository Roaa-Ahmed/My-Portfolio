/* ==========================================================================
   DATA: this is the only file you edit to add a video or a design piece.
   Both sections build themselves from the two arrays below.
   ==========================================================================

   VIDEO CLIP
     {
       src:    "assets/video/my-clip.mp4",     // a file in assets/video/, or a full URL
       poster: "assets/img/video/my-clip.jpg", // a still from the video, 16:9
       label:  "Brand ad",                     // small badge on the tile
       title:  "Samra",                        // caption under the tile
       meta:   "15s · 2026"
     }
   Grab a poster frame from a video with ffmpeg:
     ffmpeg -ss 7 -i clip.mp4 -frames:v 1 -q:v 3 poster.jpg

   DESIGN GROUP: one card on the page, opened to show every piece in it.
   `cover` is the image shown on the card (leave it out to use the first piece).

   DESIGN PIECE: any shape, shown inside its box without cropping
     {
       src:   "assets/img/design/my-poster.jpg",
       title: "Burger poster",
       meta:  "Portrait poster · 887 × 1280",
       alt:   "Short description for screen readers"
     }

   AN EMPTY SLOT (still to be filled): leave out `src`, add `slot` instead:
     { slot: "assets/img/design/logo-1.jpg", title: "Logo, brand mark", meta: "add an image" }
   ========================================================================== */

window.PORTFOLIO_VIDEOS = [
  {
    src: "assets/video/samra-ad.mp4",
    poster: "assets/img/video/samra-ad.jpg",
    label: "Brand ad",
    title: "Samra",
    meta: "Brand ad · 15s · 2026"
  },
  {
    src: "assets/video/devfest-ismailia-2026.mp4",
    poster: "assets/img/video/devfest-ismailia-2026.jpg",
    label: "Event promo",
    title: "Devfest Ismailia 2026",
    meta: "Event promo · 46s"
  },
  {
    src: "assets/video/devfest-ismailia-2026-team.mp4",
    poster: "assets/img/video/devfest-ismailia-2026-team.jpg",
    label: "Event film",
    title: "Devfest Ismailia 2026",
    meta: "Organizing team · 38s"
  },
  {
    src: "assets/video/workout-routine.mp4",
    poster: "assets/img/video/workout-routine.jpg",
    label: "Fitness",
    title: "Workout routine",
    meta: "Five exercises · 47s"
  },
  {
    src: "assets/video/training-drills.mp4",
    poster: "assets/img/video/training-drills.jpg",
    label: "Promo",
    title: "Training drills",
    meta: "10s"
  },
];

window.PORTFOLIO_DESIGN = [
  {
    kind: "Logos",
    cover: "assets/img/design/rova-crest.jpg",
    items: [
      { src: "assets/img/design/rova-crest.jpg", title: "Rova", meta: "Logo · crest, gold on black",
        alt: "Rova logo: a gold crown and laurel crest around an R, with the line A touch of you" },
      { src: "assets/img/design/rova-monogram.jpg", title: "Rova", meta: "Logo · monogram, watercolour leaves",
        alt: "Rova logo: a white R monogram over dark watercolour leaves with a Rova script band" },
      { src: "assets/img/design/rova-silhouette.jpg", title: "Rova", meta: "Logo · silhouette on deep green",
        alt: "Rova logo: a gold female silhouette above the Rova wordmark on deep green" },
      { src: "assets/img/design/glory-sports.jpg", title: "Glory Sports Shop", meta: "Logo · gold line art",
        alt: "Glory Sports Shop logo: gold line-art eye holding crystals, with wings" },
      { src: "assets/img/design/dija-boutique.jpg", title: "Dija Surprise Boutique", meta: "Logo · monogram",
        alt: "Dija Surprise Boutique logo: a serif D with floral line art on cream" },
      { src: "assets/img/design/tashkeel-digital.jpg", title: "Tashkeel Digital", meta: "Logo · wordmark",
        alt: "Tashkeel Digital logo: a blue wave mark above the TASHKEEL wordmark" }
    ]
  },
  {
    kind: "Posters",
    cover: "assets/img/design/burger-poster.jpg",
    items: [
      { src: "assets/img/design/burger-poster.jpg", title: "Burger poster", meta: "Poster · 887 × 1280",
        alt: "Burger poster: a BURGER wordmark above a burger with a ketchup splash" },
      { src: "assets/img/design/paradise-pizza.jpg", title: "Paradise Pizza poster", meta: "Poster · 1254 × 1254",
        alt: "Paradise Pizza poster: a pizza above the Paradise Pizza wordmark and an Order Now button" },
      { src: "assets/img/design/seafood-poster.jpg", title: "Seafood poster", meta: "Poster · 1254 × 1254",
        alt: "Arabic seafood poster: a bowl of rice topped with shrimp under an Arabic headline on a coral red ground" },
      { src: "assets/img/design/coffee-visual.jpg", title: "Coffee visual", meta: "Poster · 1254 × 1254",
        alt: "Coffee visual: a cup with latte art beside roasted beans and dark chocolate on a cafe table" }
    ]
  },
  {
    kind: "Invitations",
    cover: "assets/img/design/invitation-en.jpg",
    items: [
      { src: "assets/img/design/invitation-en.jpg", title: "Wedding invitation", meta: "Client work · English",
        alt: "Wedding invitation: floral line-work frame, love script" },
      { src: "assets/img/design/invitation-ar.jpg", title: "Wedding invitation", meta: "Client work · Arabic, right to left",
        alt: "Arabic wedding invitation: sage and terracotta watercolour" }
    ]
  },
  {
    kind: "Print",
    cover: "assets/img/design/eagles-card.jpg",
    items: [
      { src: "assets/img/design/eagles-card.jpg", title: "Eagles ID card", meta: "Print · business card",
        alt: "Eagles ID card design with a gold-ringed eagle mascot badge" }
    ]
  }
];
