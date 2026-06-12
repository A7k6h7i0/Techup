import { images } from "./images";

export const blogPosts = [
  {
    slug: "lorem-ipsum-dolor-sit-amet",
    title: "Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing Elit",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    category: "Tips",
    date: "August 14, 2020",
    image: images.blog1,
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    ],
  },
  {
    slug: "suspendisse-faucibus-nisi-eros",
    title: "Suspendisse Faucibus Nisi Eros At Maximus",
    excerpt:
      "Suspendisse faucibus nisi eros at maximus. Proin eget tortor risus. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar.",
    category: "Tips",
    date: "August 14, 2020",
    image: images.blog2,
    content: [
      "Suspendisse faucibus nisi eros at maximus. Proin eget tortor risus. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a.",
      "Curabitur aliquet quam id dui posuere blandit. Nulla quis lorem ut libero malesuada feugiat. Nulla quis lorem ut libero malesuada feugiat.",
    ],
  },
  {
    slug: "curabitur-tempus-aliquam-est",
    title: "Curabitur Tempus Aliquam Est, Nec Rhoncus",
    excerpt:
      "Curabitur tempus aliquam est, nec rhoncus dui pretium. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui.",
    category: "Tips",
    date: "August 14, 2020",
    image: images.blog3,
    content: [
      "Curabitur tempus aliquam est, nec rhoncus dui pretium. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui.",
      "Pellentesque in ipsum id orci porta dapibus. Donec sollicitudin molestie malesuada. Vivamus magna justo, lacinia eget consectetur sed.",
    ],
  },
];

export const faqs = [
  {
    question: "How do I install the TechUp template?",
    answer:
      "Install and activate the Envato Elements plugin, upload the kit file, import global kit styles first, then import individual templates one at a time.",
  },
  {
    question: "Do I need Elementor Pro?",
    answer:
      "Yes, TechUp requires Elementor Pro for full functionality including headers, footers, and advanced widgets like pricing tables and testimonials.",
  },
  {
    question: "Can I customize the colors and fonts?",
    answer:
      "Absolutely. TechUp uses global kit styles that let you change colors, typography, and spacing across all pages from a single settings panel.",
  },
  {
    question: "Is the template responsive?",
    answer:
      "Yes, every page and section is fully responsive and optimized for desktop, tablet, and mobile devices.",
  },
  {
    question: "What pages are included?",
    answer:
      "The kit includes Home v1, Home v2, About Us, IT Services, Pricing, Careers, Blog, Single Post, FAQs, and Contact pages.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Yes, we provide 24/7 customer support to help you with installation, customization, and any technical questions.",
  },
];

export const careers = [
  {
    title: "Senior UI/UX Designer",
    type: "Full Time",
    location: "Melbourne, Australia",
    department: "Design",
  },
  {
    title: "Frontend Developer",
    type: "Full Time",
    location: "Remote",
    department: "Engineering",
  },
  {
    title: "Digital Marketing Specialist",
    type: "Part Time",
    location: "Melbourne, Australia",
    department: "Marketing",
  },
  {
    title: "Project Manager",
    type: "Full Time",
    location: "Sydney, Australia",
    department: "Operations",
  },
];

export const teamMembers = [
  { name: "Mary Pope", role: "CEO & Founder", image: images.team1 },
  { name: "James Wilson", role: "Lead Developer", image: images.team2 },
  { name: "Sarah Chen", role: "UI/UX Designer", image: images.team3 },
  { name: "David Park", role: "Marketing Head", image: images.team4 },
];
