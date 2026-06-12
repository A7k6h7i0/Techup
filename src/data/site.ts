export const siteConfig = {
  name: "TechUp",
  tagline: "Technology IT Solutions & Services",
  email: "hello@yourdomain.com",
  phone: "+7 (928)-123-45-45",
  address: "69 Queen St, Melbourne Australia",
  copyright: "Copyright © 2020. All Rights Reserved",
};

export const navLinks = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Home v1", href: "/" },
      { label: "Home v2", href: "/home-v2" },
    ],
  },
  { label: "IT Services", href: "/it-services" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Blog",
    href: "/blog",
    children: [{ label: "Single Post", href: "/blog/lorem-ipsum-dolor-sit-amet" }],
  },
  {
    label: "Pages",
    href: "#",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Careers", href: "/careers" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const footerServices = [
  "How it works",
  "Web Development",
  "Work Portfolio",
  "SEO & Backlinks",
  "SMM production",
  "Collaboration",
];

export const footerAbout = [
  "Our mission",
  "Our story",
  "Team Members",
  "Plan & Pricing",
  "Career",
  "Live Chat",
];

export const features = [
  {
    icon: "percent",
    label: "Market Research",
    title: "Market Statics Growth & Advance Analysis",
    color: "bg-techup-mint-light",
  },
  {
    icon: "battery",
    label: "Financial Services",
    title: "Free Consultation & Bank Loan.",
    color: "bg-techup-yellow-light",
  },
  {
    icon: "eye",
    label: "Online Marketing",
    title: "Target Audience & Alexa Rank.",
    color: "bg-techup-purple-light",
  },
];

export const services = [
  {
    title: "UI/UX Analysis",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
    imageKey: "serviceUi" as const,
    color: "bg-techup-mint-light",
  },
  {
    title: "SEO & Backlinks",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
    imageKey: "serviceSeo" as const,
    color: "bg-techup-yellow-light",
  },
  {
    title: "Development",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
    imageKey: "serviceDev" as const,
    color: "bg-techup-purple-light",
  },
  {
    title: "SMM production",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
    imageKey: "serviceSmm" as const,
    color: "bg-techup-pink-light",
  },
];

export const skills = [
  { label: "Social Media Marketing", value: 90 },
  { label: "Web Development", value: 80 },
  { label: "Web Design", value: 95 },
];

export const counters = [
  { prefix: "", value: 1.2, suffix: " M", label: "Clients Worldwide", subtitle: "Successful work with" },
  { prefix: "", value: 98, suffix: "", label: "FINISHED PROJECTS", subtitle: "Successfully completed" },
  { prefix: "", value: 1246, suffix: "", label: "SKILLED EXPERTS", subtitle: "We have more than" },
  { prefix: "", value: 980, suffix: "", label: "MEDIA POSTS", subtitle: "Blog update" },
];
