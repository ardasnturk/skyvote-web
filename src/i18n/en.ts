import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "{app} – Hourly Rain, Wind and Model Consensus Weather",
    description:
      "{app} is a free weather app for iPhone: hour-by-hour rain in millimetres, wind speed, direction and gusts, and a vote of four weather models so you know how sure the forecast is. No ads, no account, no tracking.",
  },
  nav: {
    features: "Features",
    models: "Model vote",
    privacy: "Privacy",
    faq: "FAQ",
    download: "Download",
    comingSoon: "Coming soon",
    language: "Language",
    menu: "Menu",
    skip: "Skip to content",
  },
  appStore: { small: "Download on the", large: "App Store", soonSmall: "Coming soon to the", soonLarge: "App Store" },
  footer: {
    tagline: "Hour-by-hour rain, wind and a vote of four weather models, as simple as the weather app you already know. Free, with no ads, no account and no tracking.",
    product: "Product",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    support: "Support",
    rights: "All rights reserved.",
    trademarks: "Apple, iPhone, Apple Weather and App Store are trademarks of Apple Inc.",
    data: "Weather data:",
  },
  home: {
    hero: {
      eyebrow: "Free weather app for iPhone",
      title: "The detail of a pro forecast.",
      highlight: "The calm of a simple one.",
      subtitle:
        "{app} shows how much rain is coming hour by hour, where the wind blows from and how hard it gusts, and how many weather models agree. One clean screen, ordered by what matters to you.",
      badges: ["Free", "No ads", "No account", "No tracking"],
    },
    consensus: {
      label: "Model vote",
      sentence: "Dry for now, but 2 of 4 models expect light rain around 15:00.",
      models: "models expect rain",
    },
    features: {
      eyebrow: "What you get",
      title: "Everything you check, nothing you don't",
      subtitle: "The numbers a sailor, cyclist or gardener looks for, without the cluttered map.",
      items: [
        {
          title: "Rain in millimetres, every hour",
          text: "Not just a percentage. See how many millimetres fall each hour and the chance of rain, so a 0.1 mm drizzle and a 6 mm downpour never look the same.",
        },
        {
          title: "Wind, direction and gusts",
          text: "Speed and gusts on one chart, with arrows that show where the wind blows each hour. Pick km/h, m/s, knots or Beaufort.",
        },
        {
          title: "Four models, one honest sentence",
          text: "ECMWF, ICON, GFS and Météo-France each make their own forecast. {app} counts how many of them expect rain and tells you in plain words.",
        },
        {
          title: "Minute-by-minute rain and alerts",
          text: "Where Apple Weather offers them, you see rain for the next hour minute by minute and official weather alerts at the top.",
        },
        {
          title: "Sea, UV and air quality",
          text: "Wave height and sea temperature near the coast, UV index and air quality, all in cards you can turn on or off.",
        },
        {
          title: "Your places, offline too",
          text: "Your location plus saved places, with city search. The last forecast stays on your iPhone, so you still see it without a connection.",
        },
      ],
    },
    vote: {
      eyebrow: "The model vote",
      title: "How sure is the forecast?",
      text: "Weather models often disagree, and a single number hides that. {app} asks four of them, hour by hour. The numbers on screen come from the best-match model; the sentence on top tells you what the majority thinks.",
      points: [
        "A model counts as rain when it expects at least 0.1 mm in the hour.",
        "Tap the rain card to see each model as its own line.",
        "When only one model says rain, you know to hold your plans loosely.",
      ],
      sentence: "Rain from about 14:00, heaviest around 16:00. 3 of 4 models agree.",
      hours: "Hour",
      legend: "Models expecting rain, out of 4",
    },
    personal: {
      eyebrow: "Made for you",
      title: "You decide what comes first",
      text: "On first launch {app} asks what matters to you. Drag rain, wind, sea, temperature, UV or air quality into your order and switch off what you don't need. The home screen follows that order, and you can change it any time in Settings.",
      topics: ["Rain", "Wind", "Sea & waves", "Temperature", "UV & sun", "Air quality"],
    },
    shots: {
      eyebrow: "A look inside",
      title: "Simple on top, deep when you tap",
      captions: ["Home: the sentence and your cards", "Wind first, if that's what you need", "Each model, hour by hour", "Choose what matters to you"],
      alts: [
        "Skyvote home screen showing 12 degrees and clear, the sentence 'Rain possible tomorrow around 02:00, but only 2 of 4 models agree', and a rain card with hourly millimetres",
        "Skyvote home screen with the wind card first, showing 17 km/h wind, 40 km/h gusts from the north-east and hourly direction arrows",
        "Skyvote rain detail screen with a 72-hour bar chart of rain in millimetres and one line per weather model: ECMWF, ICON, GFS and Météo-France",
        "Skyvote onboarding screen 'What matters to you?' with rain, wind, sea and waves, temperature, UV and sun, and air quality toggles",
      ],
    },
    privacy: {
      eyebrow: "Privacy",
      title: "Your weather, not your data",
      subtitle: "{app} has no account, no ads, no analytics and no server of its own.",
      items: [
        { title: "Location stays approximate", text: "Your location is rounded to two decimal places (about a kilometre) before it is sent to the weather services." },
        { title: "Nothing to sign up for", text: "No account, no email, no login. Open the app and see the weather." },
        { title: "No tracking", text: "No analytics SDK, no advertising identifiers, no third-party trackers." },
        { title: "Stored on your iPhone", text: "Your settings, saved places and the last forecast live on your device only." },
      ],
      more: "Read the privacy policy",
    },
    sources: {
      eyebrow: "Where the data comes from",
      title: "Open data, credited",
      text: "{app} is free because it builds on open weather data and asks for it straight from your iPhone.",
      items: [
        {
          title: "Open-Meteo",
          text: "Forecasts from ECMWF, ICON, GFS and Météo-France, plus marine, air quality and city search. Data by Open-Meteo.com, licensed under CC BY 4.0.",
        },
        {
          title: "Apple Weather",
          text: "Official weather alerts and minute-by-minute rain for the next hour, where available. Provided through Apple WeatherKit.",
        },
      ],
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Is it really free?",
          a: "Yes. No ads, no in-app purchases, no subscription. {app} uses free weather services and has no server to pay for.",
        },
        {
          q: "Why do the numbers and the sentence sometimes differ?",
          a: "The numbers come from the best-match model, the one Open-Meteo picks as most accurate for your place. The sentence reports what the majority of the four models expects. When they disagree, you see both, which is the point.",
        },
        {
          q: "Which iPhones does it run on?",
          a: "iPhone with iOS {ios} or later. It also runs on iPad with the iPhone layout.",
        },
        {
          q: "Which languages?",
          a: "English and Turkish.",
        },
        {
          q: "Do I have to share my location?",
          a: "No. If you decline, you can search for a city and save places instead.",
        },
        {
          q: "When is it out?",
          a: "Soon. {app} is in testing and coming to the App Store.",
        },
      ],
    },
    cta: {
      title: "Know if it will rain, and how sure that is.",
      subtitle: "{app} is coming soon to the App Store. Free, with no ads and no account.",
    },
  },
  legal: {
    updated: "Last updated: December 8, 2026",
    back: "Back to home",
    privacyTitle: "Privacy Policy",
    privacyIntro:
      "This policy explains how the {app} app for iPhone (“{app}”, “the app”), developed by {developer}, handles information. The short version: no account, no ads, no analytics, no tracking and no server of our own. To show the forecast, the app sends an approximate location to two weather services, and that is all that leaves your device.",
    privacySections: [
      {
        title: "1. What the app does not do",
        paragraphs: [
          "{app} has no user accounts and never asks for your name, email address or phone number. It shows no ads, contains no analytics or advertising SDKs, does not use the advertising identifier and does not track you across apps or websites. It does not sell or share personal data.",
          "We, the developer, do not run a server for the app. We do not receive your location, your saved places or your settings.",
        ],
      },
      {
        title: "2. Location",
        paragraphs: [
          "If you allow it, {app} uses your location while the app is in use (“When In Use”) to show the forecast where you are. The app does not ask for access to your location in the background.",
          "Your precise location is used on your device only. Before any request leaves your iPhone, the coordinates are rounded to two decimal places, which is roughly one kilometre. Only these rounded coordinates are sent to the weather services listed below.",
          "You can decline or withdraw location access at any time in the iOS Settings app. You can still use {app} by searching for a city.",
        ],
      },
      {
        title: "3. Weather services",
        paragraphs: [
          "Open-Meteo (https://open-meteo.com/): the app requests forecasts from several weather models, marine and air quality data for the rounded coordinates. When you search for a city, the name you type is also sent to the Open-Meteo geocoding service so that places with the same name in different regions can be listed. The home screen widgets request the same forecasts from Open-Meteo in the background for the rounded coordinates of the place each widget shows. When you open the weather map, the app requests forecasts and air quality for a grid of points covering the area you are looking at (rounded coordinates, not your own position). Open-Meteo's privacy policy applies: https://open-meteo.com/en/terms",
          "Apple WeatherKit: the app requests official weather alerts and, where available, minute-by-minute rain for the next hour for the rounded coordinates. Apple's privacy policy applies: https://www.apple.com/legal/privacy/",
          "Apple Maps (MapKit): when you search for a city, the text you type is sent to Apple to find matching places, and the rounded coordinates of your current location are sent to Apple to look up its place name. Apple's privacy policy applies: https://www.apple.com/legal/privacy/",
          "These requests are made directly from your device. Like any internet request, they reveal your device's IP address to the service that answers them. No account, identifier or other personal data is sent with them.",
        ],
      },
      {
        title: "4. Data stored on your device",
        paragraphs: [
          "Your settings (units, the order of your topics, language), your saved places and the most recent forecasts are stored on your iPhone only, so the app works quickly and offline. They are not uploaded anywhere by the app. Deleting the app deletes this data.",
        ],
      },
      {
        title: "5. Data Apple may share with us",
        paragraphs: [
          "If you have chosen to share analytics with app developers in your iPhone settings, Apple may give us aggregated, anonymous usage and crash data through App Store Connect. We use it only to fix bugs. You can turn this off in Settings › Privacy & Security › Analytics & Improvements.",
          "The app may ask you to rate it using Apple's standard rating prompt. Ratings and reviews are handled by Apple.",
        ],
      },
      {
        title: "6. Support emails",
        paragraphs: [
          "If you email us at {email}, we receive your email address and whatever you write, and use them only to answer you. We do not add you to any mailing list.",
        ],
      },
      {
        title: "7. Children",
        paragraphs: [
          "{app} does not knowingly collect personal information from anyone, including children.",
        ],
      },
      {
        title: "8. Changes",
        paragraphs: [
          "If this policy changes, we will update this page and the date at the top. If the app ever starts handling data differently, the policy will be updated before that version is released.",
        ],
      },
      {
        title: "9. Contact",
        paragraphs: ["Questions about privacy: {email}"],
      },
    ],
    termsTitle: "Terms of Use",
    termsIntro:
      "These terms apply to the {app} app for iPhone and this website, developed by {developer}. By using {app} you agree to them. Apple's Standard Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) also applies.",
    termsSections: [
      {
        title: "1. The app",
        paragraphs: [
          "{app} is free. It has no ads, no in-app purchases and no subscription. It shows weather forecasts and related information from third-party services.",
        ],
      },
      {
        title: "2. Forecasts can be wrong",
        paragraphs: [
          "Weather forecasts are predictions, not guarantees. The data can be inaccurate, incomplete, out of date or unavailable, and different weather models can disagree. The model vote shows how much the models agree; it is not a measure of certainty.",
          "Do not rely on {app} for safety-critical decisions, for example at sea, in the mountains, in the air, during severe weather or when life, health or property is at risk. Always check official forecasts and warnings from your national weather service and follow the instructions of local authorities. Alerts shown in the app may be late, incomplete or missing.",
        ],
      },
      {
        title: "3. Data sources and attribution",
        paragraphs: [
          "Weather data by Open-Meteo.com (https://open-meteo.com/), licensed under Creative Commons Attribution 4.0 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). The underlying model data comes from national weather services including ECMWF, DWD (ICON), NOAA (GFS) and Météo-France.",
          "Weather alerts and minute-by-minute rain are provided by Apple Weather. Data sources and legal attribution: https://developer.apple.com/weatherkit/data-source-attribution/",
          "{app} is not affiliated with or endorsed by Open-Meteo, Apple or any weather service.",
        ],
      },
      {
        title: "4. Acceptable use",
        paragraphs: [
          "Use {app} for personal, non-commercial purposes. Do not try to extract the app's data in bulk, reverse engineer it beyond what the law allows, or use it in a way that breaks the terms of the data providers.",
        ],
      },
      {
        title: "5. No warranty and limitation of liability",
        paragraphs: [
          "{app} is provided “as is” and “as available”, without warranties of any kind. To the extent the law allows, {developer} is not liable for any loss or damage arising from the use of, or reliance on, the app or its data. Nothing in these terms limits rights you have under consumer law that cannot be limited.",
        ],
      },
      {
        title: "6. Changes",
        paragraphs: [
          "The app, its features and these terms may change. The date at the top shows the latest version. Continuing to use {app} after a change means you accept the updated terms.",
        ],
      },
      {
        title: "7. Contact",
        paragraphs: ["Questions about these terms: {email}"],
      },
    ],
  },
  support: {
    title: "Support",
    intro: "Something not working, a place showing the wrong weather, or an idea? Write to us and we'll get back to you.",
    emailLabel: "Email",
    emailHint: "Please mention your iPhone model, iOS version and, if it's about a forecast, the place and time.",
    faqTitle: "Common questions",
    topics: [
      {
        title: "The forecast is wrong",
        text: "Forecasts are predictions and models sometimes miss. Check the model vote: when only one or two of four models expect rain, the forecast is uncertain. Tap the rain card to see each model.",
      },
      {
        title: "Change what comes first",
        text: "Open Settings in the app to reorder rain, wind, sea, temperature, UV and air quality, or turn cards off. The home screen follows your order.",
      },
      {
        title: "Location isn't working",
        text: "Allow location for {app} in iOS Settings › Privacy & Security › Location Services, or search for a city and save it as a place.",
      },
      {
        title: "No minute-by-minute rain or alerts",
        text: "These come from Apple Weather and are not available in every country. Where they're missing, the card is hidden and the rest of the app works as usual.",
      },
      {
        title: "Units",
        text: "Pick °C or °F, km/h, m/s, knots or Beaufort for wind, and mm or inches for rain in the app's Settings.",
      },
      {
        title: "Offline",
        text: "The last forecast is kept on your iPhone, so you can still see it without a connection. It refreshes when you're back online.",
      },
    ],
  },
};
