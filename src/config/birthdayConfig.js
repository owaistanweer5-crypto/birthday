/**
 * ============================================================================
 * BIRTHDAY SURPRISE CONFIGURATION
 * ============================================================================
 * Customize every text, message, wish, and music setting from this single file.
 * To add your own background music:
 *   1. Place an audio file (e.g. MP3) inside `public/music/birthday-song.mp3`
 *   2. Or update `audio.customAudioUrl` below to point to your file path.
 *   If no file is placed there, the built-in dreamy crystal music-box synth
 *   plays automatically when the user clicks the Play Music button.
 * ============================================================================
 */

export const birthdayConfig = {
  meta: {
    sisterLabel: "My Dear Sister",
    occasionTag: "A Celestial Birthday Celebration",
    fromName: "With Endless Love",
  },

  preloader: {
    title: "Gathering Starlight...",
    subtitle: "Preparing something magical just for you",
  },

  intro: {
    eyebrow: "Tonight The Stars Shine For You",
    headline: "Something Special Is Waiting For You...",
    description:
      "Take a quiet breath, touch the stardust, and step into a little universe crafted with love for the most wonderful sister in the world.",
    buttonText: "Open Your Surprise ✨",
  },

  reveal: {
    eyebrow: "The Magic Unfolds",
    headline: "HAPPY BIRTHDAY, MY DEAR SISTER! ❤️",
    subtitle:
      "Every moment with you is a treasure. Today, the whole sky celebrates the light, warmth, and joy you bring into our lives.",
    giftPrompt: "Tap the gift box to open it again anytime",
    scrollCue: "Scroll gently to continue",
  },

  cake: {
    eyebrow: "Close Your Eyes",
    headline: "Make Your Birthday Wish",
    subtitle:
      "Five glowing candles are burning bright just for you. Whisper a wish from your heart and blow them out.",
    buttonMakeWish: "Make a Wish",
    buttonRelight: "Relight Candles ✨",
    wishGrantedBadge: "Wish Released To The Stars",
    wishGrantedText:
      "May every silent dream in your heart bloom into something unforgettable this year.",
    candleCount: 5,
  },

  message: {
    eyebrow: "From My Heart To Yours",
    heading: "A Little Message For You ❤️",
    salutation: "Dearest Sister,",
    lines: [
      "From our earliest childhood laughter to the quiet conversations only we understand, having you as my sister has been life's sweetest gift.",
      "You carry a rare kind of grace—strong when the world feels heavy, gentle when someone needs comfort, and radiant in everything you do.",
      "Never forget how deeply you are loved, how endlessly proud I am of the person you are becoming, and how bright your future shines.",
      "Today is all about celebrating your kindness, your laughter, and the magic you bring simply by being you.",
    ],
    closing: "Happy Birthday, forever and always.",
    replayButton: "Replay Letter",
  },

  interactive: {
    eyebrow: "Play With Stardust",
    heading: "Little Sparks of Joy",
    subtitle:
      "Tap below to send waves of love across the night sky and unlock a secret birthday note tucked away just for you.",
    heartCard: {
      title: "Send Floating Hearts",
      description:
        "Every tap releases a shower of glowing hearts straight toward the stars.",
      buttonText: "Send Love ❤️",
      milestones: [
        "A gentle spark of love!",
        "The sky is blushing pink!",
        "Hearts overflowing with joy!",
        "Infinite sisterly love unlocked ✨",
      ],
    },
    surpriseCard: {
      title: "Sealed Starlight Note",
      description:
        "I tucked one extra secret blessing inside this crystal envelope.",
      buttonReveal: "Reveal Hidden Message ✨",
      buttonHide: "Seal Envelope Again",
      hiddenTitle: "A Secret Promise For You",
      hiddenMessage:
        "No matter where life takes us or how fast the years fly by, you will always have me cheering loudest in your corner—through every storm, every triumph, and every midnight laugh. You deserve the softest, happiest life imaginable. 💖",
    },
  },

  finale: {
    eyebrow: "Forever Cherished",
    headline: "You Are Truly Special!",
    finalMessage:
      "May your life always be filled with happiness, love and endless blessings. Happy Birthday! ❤️",
    replayButton: "Relive The Surprise ✨",
  },

  audio: {
    /**
     * To use your own music file:
     *   1. Place your MP3 inside `public/music/birthday-song.mp3`
     *   2. Set `customAudioUrl: "/music/birthday-song.mp3"` below.
     * Leave empty ("") to use the built-in dreamy crystal music-box synth.
     */
    customAudioUrl: "",
    trackTitle: "Starlight Lullaby (Birthday Chime)",
    volume: 0.45,
  },
};
