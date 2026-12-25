/* Typed master CV — migrated verbatim from data/cv.json (Hugo).
   Single source of truth: homepage, /for/[slug] variants, PDF and llms.txt
   all read from here. Tag typos fail the build: FocusTag is a closed union. */

export type FocusTag = "ai" | "brand" | "content" | "design-system" | "events" | "front-end" | "illustration" | "leadership" | "marketing" | "mentoring" | "mobile" | "photo-video" | "product" | "research" | "social" | "strategy" | "ui" | "ux" | "visual-direction" | "web";

export interface Point {
  text: string;
  tags: FocusTag[];
  extra?: boolean;
}

export interface Featured {
  label: string;
  title: string;
  text: string;
  url: string;
}

export interface Work {
  id: string;
  company: string;
  period: string;
  start: string;
  earlier?: boolean;
  about: string;
  points: Point[];
  ai?: boolean;
  featured?: Featured;
  cases: { label: string; url: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  text: string;
}

export interface Cv {
  name: string;
  role: string;
  headline: string;
  lede: string;
  intro: string;
  profile: string;
  toolchain: string[];
  contact: {
    sites: { label: string; url: string }[];
    social: { label: string; url: string }[];
  };
  skills: SkillGroup[];
  education: { title: string; school: string }[];
  languages: { title: string; text: string; url?: string }[];
  works: Work[];
}

export const cv: Cv = {
  "name": "Allan Reyes",
  "role": "Designer and visual director",
  "headline": "Designer & Visual Director — brand, product and content",
  "lede": "Designer and visual director.",
  "intro": "18 years across brand, visual identity, marketing and digital product. I take a brief to a visual direction and carry it through to production, from concept to code, with AI as part of my creative process.",
  "profile": "Designer with 18 years of experience across brand, visual identity, marketing and digital product. I take a brief to a visual direction and carry it through to production, from concept to code. I run Ulam Pinoy, a food channel and website with 66.4K subscribers and 11.3M views. AI is part of my creative process, from research and moodboards to design systems and event production.",
  "toolchain": [
    "pencil",
    "camera",
    "Figma",
    "code",
    "AI"
  ],
  "contact": {
    "sites": [
      {
        "label": "allanrey.es",
        "url": "https://allanrey.es"
      },
      {
        "label": "ulampinoy.com",
        "url": "https://ulampinoy.com"
      }
    ],
    "social": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/allanreyes/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/ulampinoy/"
      }
    ]
  },
  "skills": [
    {
      "id": "figma-code",
      "title": "Figma and code",
      "text": "Figma since its early days, exploring Figma Weave. Framer. HTML, CSS, JavaScript. Git, VS Code, IntelliJ IDEA"
    },
    {
      "id": "ai",
      "title": "AI",
      "text": "Claude, Gemini, Figma AI and Netlify Agent Runners, for research, moodboards, color science, design systems and event production"
    },
    {
      "id": "brand",
      "title": "Brand and visual direction",
      "text": "Visual identity, campaign and marketing design, photography and video direction, illustration, print (InDesign, Illustrator, Photoshop)"
    },
    {
      "id": "photo-video",
      "title": "Photo and video",
      "text": "Lightroom, Final Cut Pro, DaVinci Resolve, Cavalry, Screenflow"
    },
    {
      "id": "earlier-tools",
      "title": "Earlier tools",
      "text": "Sketch, Adobe XD, Principle, Zeplin"
    }
  ],
  "education": [
    {
      "title": "B.S. Computer Science",
      "school": "Lyceum Northwestern University"
    }
  ],
  "languages": [
    {
      "title": "English: C2 Proficient",
      "text": "",
      "url": "https://cert.efset.org/YLATk6"
    },
    {
      "title": "Spanish: Intermediate",
      "text": ""
    },
    {
      "title": "Tagalog: Native",
      "text": ""
    }
  ],
  "works": [
    {
      "id": "airgateway",
      "company": "AirGateway",
      "period": "Jun 2021 – Present · on call until Oct 2024",
      "start": "2021-06",
      "about": "Next-generation travel distribution service offering real-time content from 40+ NDC and low-cost airlines.",
      "points": [
        {
          "text": "Led the redesign of the official website, airgateway.com: positioning, visual direction, design system and front-end, designed and built in code.",
          "tags": [
            "brand",
            "visual-direction",
            "web",
            "design-system",
            "front-end"
          ]
        },
        {
          "text": "Full-stack design across brand, marketing and implementation, including campaign materials for conferences and social media.",
          "tags": [
            "brand",
            "marketing",
            "events",
            "social"
          ]
        },
        {
          "text": "Use AI for research, moodboards, color science and design system work, and to build the company's event stand.",
          "tags": [
            "ai",
            "design-system",
            "events"
          ]
        },
        {
          "text": "Defined, designed and built BookingPad, the company's NDC-ready travel agent app.",
          "tags": [
            "product",
            "ux",
            "ui"
          ]
        },
        {
          "text": "Improve user flows on the partner self-serve web app, working directly with the founder and the dev team.",
          "tags": [
            "product",
            "ux"
          ]
        }
      ],
      "ai": true,
      "featured": {
        "label": "Featured · New website",
        "title": "airgateway.com, redesigned",
        "text": "A new site that makes NDC simple for managed travel sellers: sharper message, bolder type, and a component system built in code.",
        "url": "/projects/airgateway/"
      },
      "cases": [
        {
          "label": "airgateway.com",
          "url": "https://airgateway.com/"
        }
      ]
    },
    {
      "id": "rockhero",
      "company": "Rock Hero",
      "period": "Jun 2021 – Oct 2024",
      "start": "2021-06",
      "about": "Leading super app for food and product shopping and delivery in Gibraltar.",
      "points": [
        {
          "text": "Full-stack design across brand, marketing and implementation.",
          "tags": [
            "brand",
            "marketing"
          ]
        },
        {
          "text": "Helped define the rebranding strategy.",
          "tags": [
            "brand",
            "strategy"
          ]
        },
        {
          "text": "Used AI in social media marketing campaigns.",
          "tags": [
            "ai",
            "marketing",
            "social"
          ]
        },
        {
          "text": "Designed and prototyped the native iOS and Android apps for stores and end users, and built a bespoke back-office web app with the dev team.",
          "tags": [
            "product",
            "ux",
            "ui",
            "mobile"
          ]
        },
        {
          "text": "Developed a Figma design component system.",
          "tags": [
            "design-system",
            "ui"
          ]
        }
      ],
      "ai": true,
      "cases": []
    },
    {
      "id": "ulampinoy",
      "company": "Ulam Pinoy",
      "period": "Oct 2011 – Present",
      "start": "2011-10",
      "about": "Own food channel and website: 66.4K YouTube subscribers, 11.3M views.",
      "points": [
        {
          "text": "Complete visual design, branding, web design, photography, video production, illustration, icon design and copywriting.",
          "tags": [
            "brand",
            "visual-direction",
            "web",
            "photo-video",
            "illustration",
            "content"
          ]
        },
        {
          "text": "Create and manage social media marketing campaigns across YouTube, Instagram, Facebook and TikTok.",
          "tags": [
            "marketing",
            "social",
            "content"
          ]
        }
      ],
      "cases": [
        {
          "label": "Case study",
          "url": "/projects/ulampinoy/"
        },
        {
          "label": "ulampinoy.com",
          "url": "https://ulampinoy.com"
        }
      ]
    },
    {
      "id": "orbitalads",
      "company": "Orbital Ads",
      "period": "Oct 2020 – May 2021",
      "start": "2020-10",
      "about": "Paid search automation software for Google Ads and Microsoft Advertising.",
      "points": [
        {
          "text": "Improved and tested web app user flows; built a Figma component system and a living UI pattern library with the dev team.",
          "tags": [
            "product",
            "ux",
            "ui",
            "design-system"
          ]
        },
        {
          "text": "Mentored junior designers and interns.",
          "tags": [
            "leadership",
            "mentoring"
          ]
        }
      ],
      "cases": []
    },
    {
      "id": "nextchance",
      "company": "Next Chance Group (TheMotion, Buyviu, AdGoClick)",
      "period": "Jun 2017 – Aug 2019",
      "start": "2017-06",
      "about": "TheMotion: automatic production of video ads at scale; the first Spanish company to become a Facebook Marketing and Instagram Partner in the Creative Platforms category.",
      "points": [
        {
          "text": "Turned a command-line-only API product into a self-serve web app for creating video ads and launching campaigns.",
          "tags": [
            "product",
            "ux"
          ]
        },
        {
          "text": "Designed back-office tools for operations and API integrations, and built a design system with a living UI pattern library, implemented in code.",
          "tags": [
            "product",
            "design-system",
            "front-end"
          ]
        },
        {
          "text": "Worked inside the engineering team with the product owner: validated the technical requirements, then prototyped and usability-tested the flows, from low-fidelity mockups to interactive iterations.",
          "tags": [
            "product",
            "ux",
            "research"
          ],
          "extra": true
        }
      ],
      "cases": [
        {
          "label": "TheMotion",
          "url": "/projects/themotion/"
        },
        {
          "label": "AdGoClick",
          "url": "/projects/adgoclick/"
        }
      ]
    },
    {
      "id": "packlink",
      "company": "Packlink",
      "period": "Mar 2014 – Apr 2017",
      "start": "2014-03",
      "about": "Online comparison, booking and management service for shipping.",
      "points": [
        {
          "text": "Hired as the first product designer. Created the brand and the UI design system.",
          "tags": [
            "brand",
            "design-system",
            "product"
          ]
        },
        {
          "text": "Designed and implemented the complete UX/UI for the consumer site (packlink.com), the business app (Packlink Pro) and the back-office app for the Packlink API.",
          "tags": [
            "product",
            "ux",
            "ui",
            "front-end"
          ]
        },
        {
          "text": "Worked closely with the product owner and UX researchers to prototype and test workflows, including a Packlink Pro onboarding designed to get new business users to their first shipment during sign-up.",
          "tags": [
            "product",
            "ux",
            "research"
          ],
          "extra": true
        },
        {
          "text": "Helped the founders recruit and structure the product team, and mentored junior designers and interns.",
          "tags": [
            "leadership",
            "mentoring"
          ]
        }
      ],
      "cases": [
        {
          "label": "Case study",
          "url": "/projects/packlink/"
        }
      ]
    },
    {
      "id": "webpop",
      "company": "WebPop",
      "period": "Mar 2010 – Oct 2013",
      "start": "2010-03",
      "earlier": true,
      "about": "Cloud CMS and hosting for custom websites; the precursor to Netlify.",
      "points": [
        {
          "text": "Creative direction, brand and marketing design, UI/UX design and front-end coding (HTML and CSS).",
          "tags": [
            "visual-direction",
            "brand",
            "marketing",
            "ux",
            "ui",
            "front-end"
          ]
        }
      ],
      "cases": [
        {
          "label": "Case study",
          "url": "/projects/webpop/"
        }
      ]
    },
    {
      "id": "domestika",
      "company": "Domestika",
      "period": "Apr 2008 – Oct 2013",
      "start": "2008-04",
      "earlier": true,
      "about": "Largest Spanish-speaking community for creative professionals.",
      "points": [
        {
          "text": "Complete redesign of domestika.org: prototypes, illustrations, icons and hand-coded front-end HTML and CSS.",
          "tags": [
            "web",
            "ui",
            "illustration",
            "front-end"
          ]
        },
        {
          "text": "Designed and implemented some of the annual websites for MADinSpain, its yearly global event.",
          "tags": [
            "web",
            "events",
            "front-end"
          ]
        }
      ],
      "cases": [
        {
          "label": "Case study",
          "url": "/projects/domestika/"
        }
      ]
    },
    {
      "id": "marketgoo",
      "company": "MarketGoo",
      "period": "2012",
      "start": "2012",
      "earlier": true,
      "about": "Do-it-yourself online marketing web app for small businesses.",
      "points": [
        {
          "text": "Complete visual design of the website and app UI, including illustrations, custom icons, screencast demo and photography. Responsive front-end built with Zurb Foundation.",
          "tags": [
            "ui",
            "illustration",
            "photo-video",
            "front-end",
            "web"
          ]
        }
      ],
      "cases": [
        {
          "label": "Case study",
          "url": "/projects/marketgoo/"
        }
      ]
    }
  ]
};
