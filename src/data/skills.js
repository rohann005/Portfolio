// ============================================================
//  EDIT YOUR SKILLS HERE
//  Each item needs a name and an icon. Icons come from the "react-icons" package:
//  https://react-icons.github.io/react-icons/  (Fa = Font Awesome, Si = Simple Icons)
// ============================================================
import { FaCode, FaGithub, FaLaptopCode, FaServer, FaDatabase, FaTools } from "react-icons/fa";
import {
  SiCss3,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

export const skillCategories = [
  {
    title: "Frontend",
    icon: FaLaptopCode,
    items: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss3 },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "React.js", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Responsive Web Design", icon: FaLaptopCode },
    ],
  },
  {
    title: "Backend",
    icon: FaServer,
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaServer },
    ],
  },
  {
    title: "Database",
    icon: FaDatabase,
    items: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "Tools",
    icon: FaTools,
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: FaCode },
      { name: "Postman", icon: SiPostman },
    ],
  },
];
