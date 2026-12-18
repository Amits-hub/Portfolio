import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    name: "QuantumShield",
    category: "Post Quantum Auth System",
    tech: "Python, FastAPI, liboqs, MongoDB Atlas, bcrypt",
    description:
      "Post-quantum login prototype using ML-KEM-768 and ML-DSA-65 in Classical, Hybrid, and PQC modes with SHA-256 session tokens, async MongoDB Atlas audit logs, risk scoring, human-in-the-loop escalation, and rehardening endpoints.",
    image: "/images/quantumshield.png",
    link: "https://github.com/Amits-hub/QuantumShield",
  },
  {
    name: "CHRONOS",
    category: "Bitemporal Legal Retrieval Engine",
    tech: "PostgreSQL, pgvector, SQLAlchemy, Docker Compose, Ollama, Gemini",
    description:
      "Bitemporal retrieval over versioned eCFR documents filtered by validity windows before ranking to stop temporal leakage, with FastAPI query and answer endpoints plus a React & Vite dashboard (49 backend and 24 frontend tests).",
    image: "/images/chronos.png",
    link: "https://github.com/Amits-hub/CHRONOS",
  },
  {
    name: "SAMPARK 360",
    category: "Government Data Integration",
    tech: "React, Vite, Tailwind, Leaflet, Recharts",
    description:
      "PM-AJAY portal prototype with dashboards, agency registry, fund ledger, approvals, Kanban board, Leaflet map views, and Recharts analytics built on in-memory mock data.",
    image: "/images/sampark360.png",
    link: "https://github.com/Amits-hub/Sampark360",
  },
  {
    name: "OceanPulse",
    category: "Oceanographic Visualization Platform",
    tech: "Three.js, GLTFLoader, OrbitControls, Framer Motion",
    description:
      "React and Vite visualization for NASA SWOT, PACE, and GRACE-FO missions with interactive ocean layers, synced narration, and four standalone Three.js 3D viewers using OrbitControls.",
    image: "/images/oceanpulse.png",
    link: "https://github.com/Amits-hub/OceanPulse",
  },
];

const Work = () => {
  useGSAP(() => {
    function getTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const workContainer = document.querySelector(".work-container");
      if (!box.length || !workContainer || !box[0].parentElement) return 0;
      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2 || 0;
      return Math.max(
        0,
        rect.width * box.length - (rectLeft + parentWidth) + padding
      );
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${Math.max(1, getTranslateX())}`,
          scrub: true,
          pin: true,
          pinType: "transform",
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      return () => {
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tech Stack</h4>
                <p>{project.tech}</p>
                <p className="work-desc">{project.description}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.name} - ${project.category}`}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
