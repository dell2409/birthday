const textConfig = {
  landing: {
    title: "Happy Birthday Baby !!🤗",
    subtitle: "I wanted to do something special for you, so I made this little surprise...",
    lastLine: "Click below to see what it is! ✨",
    button: "Click here for present🎁",
    footer: "Made with love, just for you 🤗",
  },

  // ActivityPage/Letter configuration
  letter: {
    headerTitle: "A Love Letter 💌",
    headerSubtitle: "From someone who loves you",
    letterHeaderTitle: "To My Dearest Love",
    letterMessage: `

Happy Birthday 🎉🎂! Hope your day is full of smiles, good vibes, and lots of cake. Wishing you a year filled with happiness, peace, and fun moments. Bas yeh kehna tha ki tu ek really amazing person hai, and I'm genuinely in love with you. Tu zyada overthink mat kiya kar life ko enjoy kar, thoda relax reh, and khush rehna seekh. You truly deserve all the good things coming your way. Apni smile aur apna vibe hamesha same rakhna. Aur haan, as someone who loves you, chahe kuch bhi ho ya jab bhi tujhe support chahiye, just know main hamesha tere saath hoon. Enjoy your special day and stay happy always 😊🎈!!
`,
    letterSignature: "With all my love, Always here for you 🤗",
    envelopeClickHint: "Click to open the envelope",
    specialDeliveryText: "Special Delivery 💌",
    continueButton: "Continue To See More ✨",
  },

  chillZone: {
    heading: "A Dedicated Playlist For You",
    subheading: "I Hope You'll Like It",
    chooseTrackHint: "Choose a track to start vibing ✨",
    continueButton: "Continue to Next ✨",
    tracks: [
      { id: 1, title: "Ek tu hi yaar mera", caption: "This one's for you — my love 💞" },
      { id: 2, title: "Kabhi Kabhi", caption: "No matter what, I'd always find my way back to you 🤍" },
      { id: 3, title: "Until I found u", caption: "Songs that make us smile 💞" }
    ]
  },

  cards: {
    heading: "Some Special Cards For You",
    subheading: "Click each card to reveal a special message!",
    tapLabel: "✨ Tap!",
    progress: {
      start: "Start by tapping any card above ✨",
      discovered: (n, total) => `${n} of ${total} messages discovered! Keep exploring 💕`,
      complete: "Amazing! You've discovered all the messages! 🎉"
    },
    popup: {
      title: "All Messages Unlocked!",
      message: "Each message is a note of appreciation for our love. ✨",
      openFinal: "Open the Final Letter 💌",
      stay: "Stay here a bit longer"
    },
    cardMessages: [
      "Madam ji thoda chutiye logo se dur raha kijiye. Aur kudhka dhyan rakhiye. Har koi Ashubodh nhi hota💖",
      "Baki toh kya hi bolu mast aapna dhyan rakh aur padhai karo is ys bano and most important khush raho.✨",
      "Aur ha roya mat kar although cute lagti h rote hue but still mat roya kar acha nhi lagta yrr aur waise bhi tujhe to pata hi h mujhe manane nhi aata🌸"
    ]
  },

  finalLetter: {
    title: "Final Love Letter",
    sealingText: "Sealing your letter...",
    sealButton: "Seal this Letter 💌",
    restartButton: "Restart",
    sealedTitle: "Letter Sealed with Love",
    sealedSubtitle: "Love Always",
    typedDefault: "✨",
    experienceAgain: "Experience Again ✨",
    sendKissButton: "Send a Virtual Hug 🤗",
    dateLocale: "en-US",
    // Letter content
    letterGreeting: "Hey Madam ji,",
    letterParagraphs: [
      "If life is repeated a thousand times, still i will choose you as my love again and again.",
      " I just wish I could just sit with you, talk endlessly, or even stay silent together.",
      " And i will come to meet you for sure kabhi na kabhi toh packa jinda raha toh😭😭.",
      "Happiest Birthday Baby Girl !!",    ],
    sealingNote: "Sealing will finish the experience."
  },

  common: {
    continue: "Continue to Next ✨",
    close: "Close",
    ok: "OK"
  }
};

export default textConfig;