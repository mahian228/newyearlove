// ====== EDIT YOUR CONTENT HERE ======
window.CONFIG = {
  title: "Our Little Memories",          // browser tab title
  name: "My Love",                        // the person's name
  welcomeTitle: "A Little Surprise for You",
  welcomeButton: "Open Your Memories",
  passcode: {
    enabled: true,
    code: "110924",                       // proposal date DDMMYY
    placeholder: "Enter secret code",
    hint: "Hint: Proposal date DDMMYY 6 numbers",
    wrongMessage: "Almost! Try again, my love"
  },
  newYearTag: "Since 11 · 09 · 2024",
  newYearGreeting: "Another year, and I still want to spend it with you. Here are a few of my favourite moments, saved just for you.",
  galleryTitle: "Our Little Memories",
  galleryHint: "Tap a photo to open it. Swipe to see more.",
  promisesTitle: "Promises for 2027",
  promisesHint: "Tap a card to flip it",
  promises: [
    { icon: "date", title: "More Little Dates", text: "More café afternoons, late-night snacks, and spontaneous rides together." },
    { icon: "heart", title: "Always Your Safe Place", text: "To listen with patience, hold your hand tight, and cheer for every dream you chase." },
    { icon: "camera", title: "Capturing Every Smile", text: "Taking way too many photos so we never run out of memories to look back on." },
    { icon: "rose", title: "Choosing You Daily", text: "Loving you on the quiet ordinary days just as much as the big special ones." }
  ],
  letterButton: "Read My Message",
  letter: [
    "Thank you for every laugh, every quiet evening and every small adventure we shared this year.",
    "You make ordinary days feel like something worth keeping in an album.",
    "I can't wait to fill the next pages with you."
  ],
  letterSignoff: "All yours,",
  letterFrom: "Mahian",
  hug: {
    label: "Press & hold for a warm hug",
    holding: "Holding you close...",
    doneLabel: "Warm hug delivered — hold again anytime",
    message: "Close your eyes for a second — this is me wrapping my arms around you tightly, wishing I could hold you right now. Happy New Year, my love."
  },
  finalTitle: "Cheers to 2027!",
  finalMessage: "May this year be full of warm hugs, big dreams and many more photos together. I love you.",
  replayButton: "Replay Our Memories",
  finalHint: "Tap anywhere on the night sky for fireworks",

  // Photos: put files in /photos. w/h = real pixel size (any size ratio works; used to prevent layout shift).
  // Landscape photos (w > h) automatically get a wide card. Missing files show a cute placeholder.
  photos: [
    { src: "photos/IMG_20250329_234341.jpg", w: 1400, h: 1184, caption: "Half hearts, whole love", date: "March 29, 2025" },
    { src: "photos/IMG20250410155402.jpg", w: 1400, h: 787, caption: "On our way together", date: "April 10, 2025" },
    { src: "photos/IMG20250410155404.jpg", w: 1400, h: 787, caption: "My favourite smile", date: "April 10, 2025" },
    { src: "photos/IMG20250410162120.jpg", w: 1400, h: 1050, caption: "By the water with you", date: "April 10, 2025" },
    { src: "photos/IMG20250603164657.jpg", w: 787, h: 1400, caption: "Holding on tight", date: "June 3, 2025" },
    { src: "photos/PXL_20260719_164343328.NIGHT.jpg", w: 1400, h: 787, caption: "Cozy café afternoon", date: "July 19, 2026" },
    { src: "photos/PXL_20261119_163201191.NIGHT.jpg", w: 1400, h: 787, caption: "Picking what to eat", date: "November 19, 2026" },
    { src: "photos/IMG20261119163225.jpg", w: 788, h: 1400, caption: "Waiting for our food", date: "November 19, 2026" },
    { src: "photos/PXL_20261121_160138544.NIGHT.jpg", w: 788, h: 1400, caption: "A little sparkle", date: "November 21, 2026" },
    { src: "photos/IMG20261121162135.jpg", w: 1400, h: 787, caption: "Pizza date", date: "November 21, 2026" },
    // Snapchat photos had no date in their filename or EXIF metadata — add dates & reorder if you'd like:
    { src: "photos/Snapchat-11396779.jpg", w: 1400, h: 788, caption: "Café selfie", date: "" },
    { src: "photos/Snapchat-1106238172.jpg", w: 720, h: 1280, caption: "Sweetest moment", date: "" },
    { src: "photos/Snapchat-395691182.jpg", w: 788, h: 1400, caption: "Silly and cute", date: "" }
  ]
};
