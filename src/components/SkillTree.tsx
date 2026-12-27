
import React from "react";
import { Icon } from "@iconify/react";
import {
  Server,
  Monitor,
  Cloud,
  Database,
  ShieldCheck,
  FlaskConical,
  Bot,
  Boxes,
  Layers,
  BrainCircuit,
  Network,
  Workflow,
  ListTree,
  Gauge,
} from "lucide-react";

import skills from "../data/skills.json";
import "./SkillsTree.css";

type SkillItem = {
  name: string;
  icon: string;
  image?: string | null;
};

type SkillGroup = {
  group: string;
  icon: string;
  items: SkillItem[];
};

const skillGroups = skills as SkillGroup[];

const categoryIcons: Record<string, React.ElementType> = {
  server: Server,
  monitor: Monitor,
  cloud: Cloud,
  database: Database,
  "shield-check": ShieldCheck,
  "flask-conical": FlaskConical,
  bot: Bot,
};

const logoMap: Record<string, string> = {
  java: "logos:java",
  springboot: "logos:spring-icon",
  hibernate: "logos:hibernate",
  react: "logos:react",
  typescript: "logos:typescript-icon",
  javascript: "logos:javascript",
  tailwindcss: "logos:tailwindcss-icon",
  redux: "logos:redux",
  aws: "logos:aws",
  s3: "simple-icons:amazons3",
  cloudwatch: "simple-icons:amazoncloudwatch",
  docker: "logos:docker-icon",
  kubernetes: "logos:kubernetes",
  jenkins: "logos:jenkins",
  terraform: "logos:terraform-icon",
  argocd: "simple-icons:argo",
  mysql: "logos:mysql",
  postgresql: "logos:postgresql",
  redis: "logos:redis",
  prisma: "simple-icons:prisma",
  springsecurity: "logos:spring-icon",
  jwt: "logos:jwt",
  oauth: "simple-icons:oauth",
  razorpay: "simple-icons:razorpay",
  junit: "simple-icons:junit5",
  mockito: "simple-icons:mockito",
  postman: "logos:postman-icon",
  swagger: "logos:swagger",
  maven: "logos:maven",
  jira: "logos:jira",
  sonarqube: "logos:sonarqube",
  openai: "simple-icons:openai",
  copilot: "simple-icons:microsoftcopilot",
  amazonq: "simple-icons:amazon",
};

const conceptIcons: Record<string, React.ElementType> = {
  microservices: Boxes,
  rest: Network,
  "api-gateway": Workflow,
  indexing: ListTree,
  caching: Database,
  optimization: Gauge,
  rbac: ShieldCheck,
  ai: BrainCircuit,
};

function Technology({ item }: { item: SkillItem }) {
  const [imageFailed, setImageFailed] = React.useState(false);
  const [logoFailed, setLogoFailed] = React.useState(false);

  const logo = logoMap[item.icon];
  const ConceptIcon = conceptIcons[item.icon] || Layers;
  const customImage = Boolean(item.image) && !imageFailed;

  return (
    <div className="skills-band-tech" title={item.name}>
      <div className="skills-band-logo">
        {customImage ? (
          <img
            src={item.image!}
            alt=""
            width="20"
            height="20"
            onError={() => setImageFailed(true)}
          />
        ) : logo && !logoFailed ? (
          <Icon
            icon={logo}
            width={20}
            height={20}
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <ConceptIcon size={18} strokeWidth={1.8} />
        )}
      </div>

      <span>{item.name}</span>
    </div>
  );
}

function SkillCategory({ group }: { group: SkillGroup }) {
  const CategoryIcon = categoryIcons[group.icon] || Layers;

  return (
    <div className="skills-band">
      <div className="skills-band-heading">
        <div className="skills-band-category-icon">
          <CategoryIcon size={18} strokeWidth={1.8} />
        </div>

        <div className="skills-band-category-info">
          <h3>{group.group}</h3>
          <span>{group.items.length} technologies</span>
        </div>
      </div>

      <div className="skills-band-divider" />

      <div className="skills-band-technologies">
        {group.items.map((item) => (
          <Technology
            key={`${group.group}-${item.icon}`}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

export default function SkillsTree() {
  return (
    <section className="skills-bands-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">
            02 / TECHNICAL EXPERTISE
          </span>

          <h2>
            Skills & <em>Expertise.</em>
          </h2>
        </div>

        <p>
          Technologies and tools I use to build scalable,
          reliable and modern applications.
        </p>
      </div>

      <div className="skills-bands-container">
        {skillGroups.map((group) => (
          <SkillCategory
            key={group.group}
            group={group}
          />
        ))}
      </div>
    </section>
  );
}
