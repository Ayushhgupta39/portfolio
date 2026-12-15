"use client";

import { Skill } from "../utils/interface";
import { ParallaxText } from "./ui/ParallaxText";
import { Container, SectionLabel } from "./ui/Typography";
import { Transition } from "./ui/Transitions";

interface SkillsProps {
  skills: Skill[];
}

/* Grouped the way the resume reads, so a recruiter can scan by domain */
const groups: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "HTML/CSS"],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "React Native (Expo)",
      "TailwindCSS",
      "Shadcn/UI",
      "Nativewind",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Hono",
      "REST APIs",
      "SSE Streaming",
    ],
  },
  {
    title: "Databases",
    items: [
      "PostgreSQL",
      "MongoDB",
      "DynamoDB",
      "Redis",
      "Prisma ORM",
      "Drizzle ORM",
      "Cloudflare KV",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, Cognito, Amplify, CloudFront)",
      "Cloudflare (Workers, R2, Queues, AutoRAG)",
      "Docker",
      "Railway",
      "CI/CD",
      "GitHub Actions",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Wrangler", "ESLint", "Agile/Scrum"],
  },
];

function Skills({ skills }: SkillsProps) {
  const enabled = skills.filter((skill) => skill.enabled);

  /* Deal the skills across the three rows so each one shows a different
     set, rather than three copies of the same list scrolling past. */
  const rows: typeof enabled[] = [[], [], []];
  enabled.forEach((skill, i) => rows[i % 3].push(skill));

  const marquee = (row: typeof enabled) => (
    <>
      {row.map((skill) => (
        <span
          key={skill._id}
          className="whitespace-nowrap px-5 font-display text-2xl uppercase tracking-tight text-foreground/[0.11] md:px-8 md:text-4xl"
        >
          {skill.name}
        </span>
      ))}
    </>
  );

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden py-16 md:py-20"
    >
      {/* Marquee band — atmosphere, set behind the real content */}
      <div className="select-none space-y-1 py-2" aria-hidden="true">
        <ParallaxText baseVelocity={-4}>{marquee(rows[0])}</ParallaxText>
        <ParallaxText baseVelocity={4}>{marquee(rows[1])}</ParallaxText>
        <ParallaxText baseVelocity={-2.5}>{marquee(rows[2])}</ParallaxText>
      </div>

      {/* The scannable version */}
      <Container className="pt-14 md:pt-16">
        <SectionLabel index="04">Technical Skills</SectionLabel>
        <div className="grid gap-x-12 gap-y-9 pt-2 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <Transition
              key={group.title}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
            >
              <div className="border-t border-border pt-4">
                <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary pb-3.5">
                  {group.title}
                </h4>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-secondary/30 px-3 py-1.5 text-[0.8rem] text-foreground/70 transition-colors duration-300 hover:border-primary/40 hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Transition>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
