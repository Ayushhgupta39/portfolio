const site_url =
  process.env.NEXT_PUBLIC_APP_URL || "https://ayush-gupta-portfolio.vercel.app";

export const siteConfig = {
  name: "Ayush Gupta | Software Engineer",
  description:
    "Software engineer building production systems across web, mobile, and cloud. FastAPI and DynamoDB on AWS, RAG on Cloudflare Workers, React and React Native on the front.",
  url: site_url,
  ogImage: `${site_url}/_static/og-image.png`,
  links: {
    twitter: "https://x.com/Ayushh_gif",
    github: "https://github.com/Ayushhgupta39",
    linkedin: "https://www.linkedin.com/in/ayush-gupta-b0a06a237/",
  },
  mailSupport: "ayushgupta3902@gmail.com",
};
