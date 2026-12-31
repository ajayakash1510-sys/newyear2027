/**
 * ============================================================================
 *  CREATOR EDITABLE CONTENT CONFIGURATION — NEW YEAR 2027 FOR WINNIEEE
 * ============================================================================
 *  Edit EVERY visible word on the website right here.
 *  No React component needs to be touched when you customise your text.
 *
 *  Tips:
 *  - Multi-paragraph fields accept an array of strings (each item = 1 paragraph).
 *  - Line breaks ("\n") inside any paragraph string are preserved automatically.
 *  - In `wishes.items`, you can freely add new wishes, remove wishes, or reorder
 *    them by moving objects up/down in the array.
 *  - Photo file paths live separately in `src/config/images.ts`.
 *  - Photo captions and subtitles are editable right here under `memories`.
 * ============================================================================
 */

export interface WishItem {
  /** Unique key for React rendering */
  id: string;
  /** Short wish title or theme heading */
  heading: string;
  /** Personal wish message (supports \n line breaks and any message length) */
  message: string;
  /** Optional subtle theme label shown as unboxed quiet text */
  theme?: string;
}

export interface MemoryText {
  /** Small quiet chapter label above the frame */
  eyebrow: string;
  /** Primary caption beneath the photograph */
  caption: string;
  /** Optional supporting line or date/place note */
  subtitle: string;
}

export interface SiteContent {
  meta: {
    websiteTitle: string;
    brandWordmark: string;
    recipientName: string;
    creatorName: string;
    yearLabel: string;
  };
  navigation: {
    welcome: string;
    memories: string;
    wishes: string;
    letter: string;
    surprise: string;
    actionLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  opening: {
    eyebrow: string;
    greeting: string;
    recipientDisplay: string;
    subtitle: string;
    enterButtonLabel: string;
    hintText: string;
  };
  welcome: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    paragraphs: string[];
    closingNote: string;
  };
  memories: {
    sectionLabel: string;
    placeholderLabel: string;
    placeholderCaption: string;
    lightboxCloseLabel: string;
    lightboxPrevLabel: string;
    lightboxNextLabel: string;
    memory1: MemoryText;
    memory2: MemoryText;
    memory3: MemoryText;
  };
  wishes: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    readCardHint: string;
    modalCloseLabel: string;
    modalPrevLabel: string;
    modalNextLabel: string;
    items: WishItem[];
  };
  letter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    envelopeLabel: string;
    envelopeSubLabel: string;
    openButtonLabel: string;
    closeButtonLabel: string;
    letterHeading: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    dateLine: string;
  };
  finalSurprise: {
    eyebrow: string;
    yearDisplay: string;
    heading: string;
    messageParagraphs: string[];
    closingSignature: string;
    fireworksButtonLabel: string;
    replayButtonLabel: string;
  };
  footer: {
    dedicationLine: string;
    yearNote: string;
  };
}

export const SITE_CONTENT: SiteContent = {
  meta: {
    websiteTitle: 'Happy New Year 2027 — For Winnieeeee',
    brandWordmark: 'For Winnieeeee · 2027',
    recipientName: 'Thejaswini (Winnieeeee)',
    creatorName: 'Ajay',
    yearLabel: '2026 → 2027',
  },

  navigation: {
    welcome: 'Welcome',
    memories: 'Memories',
    wishes: 'Wishes',
    letter: 'Letter',
    surprise: 'Surprise',
    actionLabel: 'Celebrate 2027',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
  },

  opening: {
    eyebrow: 'A New Year Gift · From Ajay',
    greeting: 'Happy New Year 2027',
    recipientDisplay: 'Winnieeeee',
    subtitle:
      'A new year.... countless possibilities.... and another chapter of beautiful memoriesss.....',
    enterButtonLabel: 'Open Your Surprise',
    hintText:
      'A little something from me to you....filled with memories... wishes...and thoughts I wanted you to carry into 2027... ♡',
  },

  welcome: {
    eyebrow: 'Chapter 01 · Beginning',
    heading: 'Stepping Into 2027...',
    subtitle:
      "Before we begin another year, there's a little something I wanted to tell you...",
    paragraphs: [
      "Looking back at 2026..... there are so many lil moments that made this year memorable...Some were unexpected...some were simple...and some became memories that I'll always be glad we got to create... Maybe not every day was perfect....but having those little moments to look back on makes this year a little more special...",
      "And somewhere between all those moments... you became a part of so many little things that made my year better... From random conversations to silly laughs and all those unexpected moments... each one has its own place in my memories... Maybe you didn't realise it, but your presence added a little more happiness to my 2026...",
      "And now....as we step into 2027... I genuinely hope this year brings youu everything you've been working towards and even more beautiful things than you expect... More reasons to smile...new experiences to enjoy....dreams turning into reality and countless little moments that make you happy... Nalla enjoy pannungahh.... make the most of every opportunity and create memories that you'll always cherish.....",
    ],
    closingNote: '',
  },

  memories: {
    sectionLabel: '2026 Memories',
    placeholderLabel: '16:9 Landscape Photograph',
    placeholderCaption: 'Add your photo file in src/config/images.ts',
    lightboxCloseLabel: 'Close',
    lightboxPrevLabel: 'Previous',
    lightboxNextLabel: 'Next',

    memory1: {
      eyebrow: 'Memory 01 · First photo together',
      caption: "The first of many memories we didn't know we'd be creating...",
      subtitle:
        'Our very first picture together... a simple moment from 2026 that became the beginning of a little collection of memories worth keeping... ❤️📸',
    },

    memory2: {
      eyebrow: 'Memory 02 · Random photo from 2026',
      caption: 'Not every special memory is planned...',
      subtitle:
        'Just a random picture from somewhere in between 2026... nothing planned, just one of those little moments that became a memory worth keeping... ✨🤍',
    },

    memory3: {
      eyebrow: 'Memory 03 · Photo from 30 December 2026',
      caption: 'One more memory before the year came to an end...',
      subtitle:
        'A little moment from the very end of 2026... another picture to look back at and smile about, knowing that this year gave us memories worth carrying forward... 🥹❤️',
    },
  },

  wishes: {
    eyebrow: 'Chapter 02 · For The Year Ahead',
    heading: 'Wishes for Your 2027',
    subtitle: '',
    readCardHint: 'Open wish',
    modalCloseLabel: 'Close',
    modalPrevLabel: 'Previous wish',
    modalNextLabel: 'Next wish',
    items: [
      {
        id: 'wish-dreams-goals',
        theme: 'Dreams & Goals',
        heading: 'May Your Dreams Find Their Way...',
        message:
          "I hope 2027 brings you closer to everyyything you've been dreaming of... May all your hard work turn into something beautifullll gurlll.....and may you get opportunities that take you even further than you imagined... Keep believing in yourself and never stop exploring what you're capable of... ❤️",
      },
      {
        id: 'wish-happiness-moments',
        theme: 'Happiness & Little Moments',
        heading: 'More Reasons to Smile...',
        message:
          'I hope your 2027 is filled with countless reasons to smile... more silly laughs, unexpected happiness, beautiful surprises and those little moments that make an ordinary day feel special... May you find happiness even in the simplest things and enjoy every bit of this year... 🤍✨',
      },
      {
        id: 'wish-new-experiences',
        theme: 'New Experiences & Adventures',
        heading: "Here's to Everything New...",
        message:
          "I hope this year brings youuu so many new experiences... places you've never been to, things you've always wanted to try and moments you never expected but end up loving..... Take every opportunity that comes your way... step out of your comfort zone and make 2027 a year full of stories you'll happily tell later...🤍✨",
      },
      {
        id: 'wish-success-growth',
        theme: 'Success & Growth',
        heading: 'Keep Growing, Keep Glowing...',
        message:
          "May 2027 be the year you surprise yourself with how much you can achieve... Keep learning new things, overcoming challenges and becoming more confident in everything you do... Never underestimate your abilities, gurlll... you've got so much potential waiting to unfold... Keep going at your own pace... I'm always rooting for youuu... ❤️✨",
      },
      {
        id: 'wish-peace-strength',
        theme: 'Peace & Strength',
        heading: 'A Little More Peace, A Lot More Strength...',
        message:
          "Not every day has to be perfect... there might be challenging moments, unexpected changes and days when things don't go as planned... But through it all, may you find the strength to keep moving forward and the peace to take things one step at a time... Be gentle with yourself and remember that it's okay to pause too... 🤍🫂",
      },
      {
        id: 'wish-memories-people',
        theme: 'Beautiful Memories & People',
        heading: "Moments I'll Always Wish You Have...",
        message:
          "May 2027 bring you countless moments that make your heart happyyyy...people who make you feel valued and memories that stay with you for a lifetime... I may not be beside you for every little moment or get to witness every new chapter of your journey... but that doesn't stop me from wishing the very best for youuu🫂... Even from wherever I am, I'll always be genuinely happy knowing you're making beautiful memories...growing...smiling and experiencing everything life has waiting for youuu... So go out there, enjoy every little thing and make this year truly yours... ❤️🫂",
      },
      {
        id: 'wish-promise-for-us',
        theme: 'A Promise for Us',
        heading: 'No Matter How Much Life Changes...',
        message:
          "2026 gave us so many little moments that I'll always be grateful for... and as we step into another year, there's one little wish I have for us... I know life will keep changing, we'll meet new people, experience new things and have our own journeys to follow... Maybe we'll get busy, maybe our conversations won't always be the same and maybe there'll be moments when we miss the way things used to be... But even through all those changes, I hope we never lose the bond we've built... Like I promised you, I don't want us to become strangers someday... I may not always be around for every chapter, but I'll always wish to see you doing well and being happy... Here's to growing through life, finding our own paths and still having a little place in each other's stories... ❤️🫂",
      },
      {
        id: 'wish-new-chapter-18',
        theme: 'New Chapter at 18',
        heading: "Here's to Your Beautiful New Chapter...",
        message:
          "Here's to all the beautiful things you haven't even imagined yet... unexpected opportunities, happy coincidences, new beginnings and little surprises that make you realise how wonderful life can be... 2027 is bringing you a whole new chapter as you step into 18... May this year be filled with experiences that help you grow, moments that make you feel alive and memories you'll cherish for years... Enjoy every bit of this new chapter, Winnieeeee... there's so much waiting for youuu... ❤️✨",
      },
    ],
  },

  letter: {
    eyebrow: 'Chapter 03 · A Personal Note',
    heading: 'A Letter for Winnieeeee',
    subtitle: 'Click the envelope below whenever you are ready to open it.',
    envelopeLabel: 'For Winnieeeee',
    envelopeSubLabel: 'Click the seal to open',
    openButtonLabel: 'Open Letter',
    closeButtonLabel: 'Fold & Close Letter',
    letterHeading: '',
    greeting: '',
    paragraphs: [
      'Before this year begins...I just wanted to take a little moment to write down a few things... Not because I have something extraordinary to sayyy.... but because there are some thoughts that deserve more than just a random text or a passing conversation... And somehow, I felt like putting them all together here...',
      "Honestly, when I look back at this year, I realise that some of the most memorable parts weren't really about what happened, but about the people who were part of those moments... And you were definitely one of those people...",
      'Oru year full ah daa pottu kupudu kupudu solliyae poiduchu... aana madam innum eppavadhu illa thonrapo dhaan daa use pandringaaa... en pulla edha mattum seiya maatraaa... Actually madam, indha year mattum illa... last 2 years ah vaaye adha dhaan sollitu iruken... aana nee innum koopdala diiii......indha varushamm aachuu kupuduriya nuu paakureennnn...',
      "Sometimes, I don't think you realise how much happiness you bring into the little things... the way you speak, your random reactions, your silly conversations and even the smallest things you do without thinking twice... Those little parts of you are what make you so uniquely youuu... And honestly, I'm glad I got to know and experience those sides of you... ❤️",
      "Finallyyy, year full ah inga polam, anga polam nu neraya reels paathutu irundhom... and year end la, expected ah unexpected ah nu kooda solla therla... but chechii, idhu honestly one of the best memories I'll carry for a lifetime... ❤️🫂",
      "Whatever changes the coming year brings, I'm genuinely thankful that our paths crossed and that I got to share so many little pieces of life with you... Some people make ordinary moments worth remembering, and you're one of them... ❤️",
      "Anywayyy, that's all I wanted to put into words before 2027 begins... I hope you enjoy reading this little surprise as much as I enjoyed putting it together... Happy New Year once again, Chechiiii... Here's to another year of being youuu... ❤️🫂",
    ],
    closing: '',
    signature: 'Ajay',
    dateLine: 'New Year’s Eve · 2026 / 2027',
  },

  finalSurprise: {
    eyebrow: 'The Finale · A New Beginning',
    yearDisplay: '2027',
    heading: 'One More Thing, Winnieeeee...',
    messageParagraphs: [
      "Hope you enjoyed this little surprise, Winnieeeee... ❤️ I put it together with so many little thoughts and memories from 2026... I hope it brought a smile to your face and made your New Year's Eve a little more special... Here's to all the beautiful moments waiting for you in 2027... ✨",
    ],
    closingSignature: '',
    fireworksButtonLabel: 'Once Again, Happy New Year ✨',
    replayButtonLabel: 'Replay From Beginning',
  },

  footer: {
    dedicationLine: 'Crafted by Ajay for Thejaswini (Winnieeeee)',
    yearNote: 'New Year 2027',
  },
};
