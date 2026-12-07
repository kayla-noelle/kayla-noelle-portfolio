/**
 * All portfolio projects live here.
 *
 * To add a project, copy one of the objects below and give it a unique `slug`.
 * The slug becomes its URL: { slug: "my-project" } -> /work/my-project
 *
 * The homepage carousel, the /work gallery and the /work/:slug case study pages
 * all read from this list, so a new entry shows up everywhere automatically.
 */

export type CaseStudySection = {
  heading: string;
  body: string;
};

export type Project = {
  slug: string;
  name: string;
  /** One-line summary shown on cards. */
  description: string;
  tags: string[];
  /** Link to the live site, shown as a button on the case study page. */
  liveUrl?: string;
  /** Imported image (or a path in /public) used on cards and the case study hero. */
  image?: string;
  comingSoon?: boolean;
  role?: string;
  year?: string;
  /** Longer intro paragraph at the top of the case study. */
  overview?: string;
  /** Free-form case study sections, rendered in order. */
  sections?: CaseStudySection[];
  /** Small-header sections shown directly under the tool badges, in order. */
  introSections?: IntroSection[];
  /** Before/after screenshots shown side by side under the intro sections (paths in /public). */
  comparison?: { before: string; after: string };
};

export type IntroSection = {
  heading: string;
  /** One string per paragraph. */
  paragraphs?: string[];
  /** Bulleted points; `title` is shown in bold before the text. */
  bullets?: { title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "that-pizza-place",
    name: "That Pizza Place",
    description: "Redesigning a beloved Carlsbad pizza place website",
    tags: ["React", "JavaScript", "Tailwind CSS", "Claude"],
    liveUrl: "https://majestic-begonia-ac7c57.netlify.app/",
    image: "/ThatPizzaPlace_89.webp",
    introSections: [
      {
        heading: "Project Overview",
        paragraphs: [
          "That Pizza Place is a beloved local pizza place in Carlsbad, California. Established in 1978, the restaurant temporarily closed during the pandemic. Four local friends couldn't bear to see the place closed, so they made it their mission to bring it back to life. Now the pizza place continues to be a local favorite and is going strong. However, I felt that their website presented an opportunity to be more engaging and user friendly.",
          "The goal of this redesign was to improve navigation and make it easier for customers to explore the menu and place orders.",
        ],
      },
      {
        heading: "Design Approach",
        paragraphs: [
          "I focused on simplifying the navigation and making the most important customer actions immediately accessible.",
        ],
        bullets: [
          {
            title: "Streamlined Navigation",
            body: "Replaced the oversized logo with an alternative brand mark to create more breathing room in the header and prevent the navigation from obstructing the initial viewport.",
          },
          {
            title: "Clearer Calls to Action",
            body: "Introduced two prominent CTA buttons in the hero section: \"Order Online\" and \"View Menu.\" This gives customers two direct paths depending on whether they're ready to order or still exploring their options.",
          },
          {
            title: "Improved First Impression",
            body: "Refocused the hero section to communicate the restaurant's personality while making key information and actions easier to find.",
          },
        ],
      },
    ],
    comparison: { before: "/oldwebsite.png", after: "/newwebsite.png" },
  },
  {
    slug: "tubby-todd",
    name: "Tubby Todd",
    description: "Contributed to Tubby Todd's e-commerce experience",
    tags: ["Shopify", "Liquid", "JavaScript"],
    liveUrl: "https://tubbytodd.com/",
    image: "/tubby-todd.jpeg",
  },
  {
    slug: "esker-beauty",
    name: "Esker Beauty",
    description: "Coming Soon",
    tags: [],
    image: "/EskerBeauty.jpeg",
    comingSoon: true,
  },
  {
    slug: "preserve-magazine",
    name: "Preserve Magazine",
    description: "Coming Soon",
    tags: [],
    image: "/preservemag.avif",
    comingSoon: true,
  },
];

export const getProjectBySlug = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug);
