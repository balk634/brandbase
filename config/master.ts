/**
 * Master Configuration File
 */
export const masterConfig = {
  // Global metadata & SEO
  // Controls how the site appears in search engines and social media shares.
  metadata: {
    description:
      "BrandBase builds the software clinics, restaurants and growing businesses run on, and the websites their customers find them through. Based in Mumbai.",
    baseUrl: "https://brandbase.in",
    keywords: [
      "brand management agency india",
      "social media growth agency",
      "short-form video production reels",
      "visual identity and brand design",
      "b2b content marketing strategy",
      "executive personal branding linkedin",
      "conversion-first websites",
      "custom backend systems india",
      "custom crm systems india",
      "clinic management system india",
      "medbase clinic software",
      "restaurant management system india",
      "foodbase restaurant software",
      "custom management software",
      "ecommerce website development india",
      "next.js development agency",
      "business workflow automation",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "https://brandbase.in",
      siteName: "BrandBase",
      images: [
        {
          url: "/images/og/home.png",
          width: 1200,
          height: 630,
          alt: "BrandBase: software for clinics, restaurants and growing businesses, built in Mumbai",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
    },
  },

  // Analytics & tracking
  analytics: {
    // Off since 23 Dec 2026: Clarity's session recorder took more processing while scrolling than the rest of the site.
    // To turn it back on, put the project ID here: "w7u3ctuvjz".
    microsoftClarityId: "",
  },

  // Contact & social
  // Used in the Footer, Contact page, and Legal pages for global consistency.
  contact: {
    email: process.env.CONTACT_TO_EMAIL || "info@brandbase.in",
    phone: "+91 9939146979",
    address: {
      street: "",
      locality: "",
      city: "Mumbai",
      state: "",
      postalCode: "",
      country: "India",
    },
    social: {
      linkedin: "https://www.linkedin.com/company/brandbase-in/",
      instagram: "https://www.instagram.com/brandbase.in/",
    },
  },

  // Team & about
  // Populates the "About Us" section and team member cards.
  about: {
    showTeam: false,
    team: [
      {
        name: "Balkrishna",
        role: "Technical Lead",
        image: "/images/team/balkrishna.jpg",
        description: "Focuses on client acquisition, Brand strategy, and overseeing the creative vision."
      },
      {
        name: "Harshwardhan Pawar",
        role: "Head of Content",
        image: "/images/team/harsh.jpg",
        description: "Handles social media management, brand voice, and the shaping narraative of the brand."
      },
      {
        name: "Shweta Dwivedi",
        role: "Operations & Project Manager",
        image: "/images/team/shweta.jpg",
        description: "Keeps the team on schedule, manages client communication, and ensures seamless delivery."
      },
      {
        name: "Vinit Sen",
        role: "Lead UI/UX Designer",
        image: "/images/team/vinit.jpg",
        description: "Handles the visual identity and website interfaces."
      },
      {
        name: "Shivam Sawarn",
        role: "Strategy Consultant",
        image: "/images/team/shivam.jpg",
        description: "Focuses on building the server infrastructure, applications, and digital products."
      },
      {
        name: "Shivalay Rathore",
        role: "Head of Growth",
        image: "/images/team/shivalay.jpg",
        description: "Focuses on running paid ads, performance marketing, and conversion rate optimization (CRO)."
      },
    ]
  },
};
