// scripts/seed123Mantra.ts

import { initializeApp, cert, getApps, type ServiceAccount } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import serviceAccount from "../serviceAccountKey.json" with { type: "json" };

if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
    storageBucket: "mantra-b5907.firebasestorage.app",
  });
}

const db = getFirestore("mantra123");

async function seed123Mantra() {
  const batch = db.batch();

  // settings/site
  batch.set(db.doc("settings/site"), {
    brandName: "1-2-3 Mantra",
    whatsappNumber: "+917207395447",
    phone: "+917207395447",
    email: "hello@123mantra.com",
    location: "Hyderabad, India",
    primaryCtaLabel: "Get My Free Website Ideas",
    whatsappMessage:
      "Hi 1-2-3 Mantra, I would like free website ideas for my business.",
    socialLinks: {
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
    },
  });

  // siteContent/homepage
  batch.set(db.doc("siteContent/homepage"), {
    header: {
      navItems: [
        { label: "Home", href: "#home", order: 1 },
        { label: "Our Work", href: "#our-work", order: 2 },
        { label: "What We Create", href: "#what-we-create", order: 3 },
        { label: "Why Us", href: "#why-us", order: 4 },
        { label: "FAQs", href: "#faqs", order: 5 },
        { label: "Contact", href: "#contact", order: 6 },
      ],
      ctaLabel: "Get My Free Website Ideas",
    },

    hero: {
      eyebrow: "WE LISTEN FIRST",
      headlineLines: [
        { text: "Discover", colorRole: "black" },
        { text: "Your Website", colorRole: "blue" },
        { text: "For Free.", colorRole: "gold" },
      ],
      description:
        "See what your business could look like online before you spend a single rupee.",
      ctaLabel: "Get My Free Website Ideas",
      mobileHeroAssetId: "asset-05-mobile-hero",
      desktopHeroAssetId: "asset-06-desktop-hero",
    },

    trustBadges: [
      {
        label: "Just 10–15 mins",
        iconAssetId: "asset-11-clock",
        highlighted: false,
        order: 1,
      },
      {
        label: "Completely FREE",
        iconAssetId: "asset-12-gift",
        highlighted: true,
        order: 2,
      },
      {
        label: "No Obligation",
        iconAssetId: "asset-13-handshake",
        highlighted: false,
        order: 3,
      },
      {
        label: "No Sales Pressure",
        iconAssetId: "asset-14-shield-heart",
        highlighted: false,
        order: 4,
      },
      {
        label: "Yours to Keep",
        iconAssetId: "asset-15-lock",
        highlighted: false,
        order: 5,
      },
    ],

    whatWeCreate: {
      heading: "Here’s what we’ll create for you",
      items: [
        {
          title: "Logo Concepts",
          description: "Multiple logo directions to choose from.",
          assetId: "asset-08-logo-concepts",
          order: 1,
        },
        {
          title: "Colour Palettes",
          description: "Different colour combinations that suit your industry.",
          assetId: "asset-09-colour-palettes",
          order: 2,
        },
        {
          title: "Homepage Concepts",
          description: "See what your future website could look like.",
          assetId: "asset-10-homepage-concepts",
          order: 3,
        },
      ],
    },

    benefits: {
      heading: "Why business owners love this",
      items: [
        {
          title: "Clear direction",
          description: "Know exactly what will work for you.",
          iconAssetId: "asset-16-clear-direction",
          order: 1,
        },
        {
          title: "Fresh ideas",
          description: "Get new ideas you might not have thought of.",
          iconAssetId: "asset-17-fresh-ideas",
          order: 2,
        },
        {
          title: "Expert advice",
          description: "Benefit from 20+ years of IT experience.",
          iconAssetId: "asset-18-expert-advice",
          order: 3,
        },
        {
          title: "Confidence before spending money",
          description: "Be sure before you invest in your website.",
          iconAssetId: "asset-19-confidence",
          order: 4,
        },
        {
          title: "Save time and avoid costly mistakes",
          description: "Avoid wrong decisions that cost you more.",
          iconAssetId: "asset-20-save-time",
          order: 5,
        },
      ],
    },

    workSection: {
      heading: "Our Work",
      description: "Websites we’ve designed for businesses across different industries.",
    },

    faqSection: {
      heading: "Still not sure?",
      description: "Here are some things people often wonder.",
      items: [
        {
          question: "What’s the catch?",
          answer:
            "There is no catch. We listen to your business, create a few website ideas, and share them with you for free. If you like the direction, we can discuss building it.",
          order: 1,
        },
        {
          question: "Will this become a sales call?",
          answer:
            "No. The first conversation is relaxed and pressure-free. We only discuss next steps if you are interested.",
          order: 2,
        },
        {
          question: "I don’t know anything about websites.",
          answer:
            "That is completely fine. You only need to explain your business. We will translate that into website ideas.",
          order: 3,
        },
        {
          question: "How much time will this take?",
          answer:
            "Usually 10–15 minutes is enough for the first conversation.",
          order: 4,
        },
        {
          question: "Is my information safe with you?",
          answer:
            "Yes. Your business information is treated respectfully and is not shared with anyone.",
          order: 5,
        },
      ],
    },

    finalCta: {
      heading: "Ready to see what’s possible?",
      description:
        "Spend 10–15 minutes telling us about your business. We’ll send you:",
      checklist: [
        "Logo ideas",
        "Colour palettes",
        "Homepage concepts",
        "Practical advice",
      ],
      ctaLabel: "Get My Free Website Ideas",
      assetId: "asset-07-final-cta-illustration",
    },

    footer: {
      tagline:
        "We listen to your business, create ideas that make sense and build websites that help you grow.",
      quickLinks: ["Home", "Our Work", "FAQ", "Contact"],
      services: [
        "Website Design",
        "Website Development",
        "Redesign",
        "Maintenance",
        "SEO Basics",
      ],
      expertBox: {
        heading: "Who You’ll Be Talking To",
        points: [
          "20+ Years IT Experience",
          "Business Analysis",
          "Software Development",
          "Solution Design",
          "Helping businesses solve problems",
        ],
        note: "No sales pressure. Just practical advice.",
      },
    },
  });

  // workProjects
  const projects = [
    {
      id: "waterproofing",
      title: "K Janardhana Rao",
      industry: "Waterproofing Solutions",
      thumbnailAssetId: "asset-21-waterproofing-thumbnail",
      liveUrl: "",
      order: 1,
      isActive: true,
    },
    {
      id: "sri-genetic-homeopathy",
      title: "Sri Genetic Homeopathy",
      industry: "Healthcare",
      thumbnailAssetId: "asset-22-homeopathy-thumbnail",
      liveUrl: "",
      order: 2,
      isActive: true,
    },
    {
      id: "body-station-gym",
      title: "Body Station Gym",
      industry: "Fitness",
      thumbnailAssetId: "asset-23-body-station-thumbnail",
      liveUrl: "",
      order: 3,
      isActive: true,
    },
    {
      id: "bearing-and-bearings",
      title: "Bearing & Bearings INC",
      industry: "Industrial",
      thumbnailAssetId: "asset-24-bearings-thumbnail",
      liveUrl: "",
      order: 4,
      isActive: true,
    },
    {
      id: "ram-and-co",
      title: "Ram & Co.",
      industry: "Pre-Owned Cars",
      thumbnailAssetId: "asset-25-ram-co-thumbnail",
      liveUrl: "",
      order: 5,
      isActive: true,
    },
  ];

  projects.forEach((project) => {
    batch.set(db.doc(`workProjects/${project.id}`), project);
  });

  // testimonials
  const testimonials = [
    {
      id: "janardhana-rao",
      name: "Janardhana Rao",
      company: "K Janardhana Rao Waterproofing",
      quote:
        "They listened to our needs and gave us exactly what we wanted. The website has brought us many new customers.",
      rating: 5,
      avatarAssetId: "asset-26-janardhana-avatar",
      order: 1,
      isActive: true,
    },
    {
      id: "mallikarjun-rao",
      name: "Dr. Mallikarjun Rao",
      company: "Sri Genetic Homeopathy",
      quote:
        "The ideas and suggestions were beyond our expectations. Very professional and easy to work with.",
      rating: 5,
      avatarAssetId: "asset-27-doctor-avatar",
      order: 2,
      isActive: true,
    },
    {
      id: "jacky-janaki-ram",
      name: "Jacky (Janaki Ram)",
      company: "Ram & Co.",
      quote:
        "Great experience! Quick, clear and very creative concepts. Highly recommend 1-2-3 Mantra.",
      rating: 5,
      avatarAssetId: "asset-28-jacky-avatar",
      order: 3,
      isActive: true,
    },
  ];

  testimonials.forEach((testimonial) => {
    batch.set(db.doc(`testimonials/${testimonial.id}`), testimonial);
  });

  // assets placeholder records
const assets = [
  // Branding
  ["asset-01-logo-primary", "Primary Logo", "branding/01-logo-primary.png"],
  ["asset-02-logo-white", "White Logo", "branding/02-logo-white.png"],
  ["asset-03-favicon", "Favicon", "branding/03-favicon.png"],
  ["asset-04-og-image", "Open Graph Image", "branding/04-open-graph-image.png"],

  // Hero
  ["asset-05-mobile-hero", "Mobile Hero Image", "hero/05-hero-mobile.png"],
  ["asset-06-desktop-hero", "Desktop Hero Image", "hero/06-hero-desktop.png"],

  // CTA Illustration
  ["asset-07-final-cta-illustration", "Final CTA Illustration", "illustrations/07-cta-illustration.png"],

  // Concepts
  ["asset-08-logo-concepts", "Logo Concepts", "concepts/08-logo-concepts.png"],
  ["asset-09-colour-palettes", "Colour Palettes", "concepts/09-colour-palettes.png"],
  ["asset-10-homepage-concepts", "Homepage Concepts", "concepts/10-homepage-concepts.png"],

  // Portfolio
  ["asset-21-waterproofing-thumbnail", "Waterproofing Project Thumbnail", "portfolio/21-project-waterproofing.png"],
  ["asset-22-homeopathy-thumbnail", "Homeopathy Project Thumbnail", "portfolio/22-project-homeopathy.png"],
  ["asset-23-body-station-thumbnail", "Body Station Thumbnail", "portfolio/23-project-body-station.png"],
  ["asset-24-bearings-thumbnail", "Bearing & Bearings Thumbnail", "portfolio/24-project-bearing-and-bearings.png"],
  ["asset-25-ram-co-thumbnail", "Ram & Co Thumbnail", "portfolio/25-project-ram-and-co.png"],
  ["asset-26-mukramin-thumbnail", "Mukramin Thumbnail", "portfolio/26-project-mukramin.png"],

  // Testimonials
  ["asset-26-janardhana-avatar", "Janardhana Rao Avatar", "avatars/26-avatar-janardhana-rao.png"],
  ["asset-27-doctor-avatar", "Dr Mallikarjun Rao Avatar", "avatars/27-avatar-dr-mallikarjun-rao.png"],
  ["asset-28-jacky-avatar", "Jacky Avatar", "avatars/28-avatar-jacky.png"],
];

  assets.forEach(([id, name, storagePath], index) => {
    batch.set(db.doc(`assets/${id}`), {
      id,
      name,
      type: storagePath.split(".").pop(),
      storagePath: `123mantra/${storagePath}`,
      alt: name,
      order: index + 1,
      isActive: true,
    });
  });

  await batch.commit();
  console.log("✅ 1-2-3 Mantra seed data uploaded successfully.");
}

seed123Mantra().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
