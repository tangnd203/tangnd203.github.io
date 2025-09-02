import { useState } from "react";
import AnimatedCard from "@/components/ui/AnimatedCard";

const projects = [
    {
    id: "ansible",
    title: "Ansible deploy SaaS",
    company:"ZSolution",
    period: "Feb 2025",
    description: [
      " Objective: Automate deployment and infrastructure management for a SaaS product to reduce manual effort and configuration risks.",
      " Role & Technologies: Built Ansible playbooks/roles to automate software deployment for new customers.",
      " Outcome: Cut deployment time from 30 minutes to just 5 minutes, ensuring faster onboarding and consistent configurations.",
    ],
  },
  {
    id: "cdn",
    title: "CDN System",
    company: "Dan Tri Newspaper",
    period: "Jul 2024",
    description: [
      " Objective: Accelerate content delivery and optimize user experience in Vietnam and internationally for Dân Trí online newspaper.",
      " Role & Technologies: Developed an in-house CDN with Edge Servers, gdnsd routing, caching layers (Varnish/Nginx), and optimized replication between origin servers.",
      " Outcome: Reduced latency by 40–60%, offloaded >50% traffic from origin servers, lowered infrastructure costs, and significantly improved web service performance.",
    ],
  },
    {
    id: "ha",
    title: "High Availability System",
    company:"Websosanh",
    period: "May 2024",
    description: [
      " Objective: Build a high-availability system to ensure continuous service operation and minimize downtime.",
      " Role & Technologies: Designed HA architecture with Load Balancer (HAProxy/Nginx), Database Cluster (MySQL Galera/PostgreSQL), Keepalived for failover, Prometheus & Grafana for monitoring.",
      " Outcome: Achieved >99.99% uptime, improved system capacity by 3x, and minimized service interruption risks.",
    ],
  },
  {
    id: "devsecopsAI",
    title: "DevSecOps + Gen AI",
    company: "Scientific Article",
    period: "Doing",
    description: [
      " Doing",
    ],
  },
    {
    id: "devsecopsSBOM",
    title: "DevSecOps hashing SBOM",
    company: "Scientific Article",
    period: "Pending",
    description: [
      " Pending",
    ],
  },
];

const Project = () => {
  const [activeProject, setActiveProject] = useState(projects[0].id);

  const handleTabClick = (id: string) => {
    setActiveProject(id);
  };

  const activeExp =
    projects.find((exp) => exp.id === activeProject) || projects[0];

  return (
    <section id="project" className="py-20 md:py-28 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="chip mb-4">My Achievements</span>
          <h2 className="section-title">Typical Project</h2>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8">
              <AnimatedCard className="glass-card rounded-2xl p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {activeExp.title}
                    </h3>
                    <p className="text-yousaf">{activeExp.company}</p>
                    <p className="text-sm text-foreground/60 mt-1">
                      {/* {activeExp.period} • {activeExp.location} */}
                      {activeExp.period}
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {activeExp.description.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-yousaf mr-3">•</span>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            </div>
            <div className="md:col-span-4">
              <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible space-x-4 md:space-x-0 md:space-y-2 p-1 pb-4 ">
                {projects.map((exp) => (
                  <button
                    key={exp.id}
                    className={`p-4 text-left rounded-lg transition-all flex-shrink-0 flex items-center space-x-3 ${
                      activeProject === exp.id
                        ? "bg-accent dark:bg-accent/50 shadow-md"
                        : "hover:bg-accent/50 dark:hover:bg-white/5 "
                    }`}
                    onClick={() => handleTabClick(exp.id)}
                  >
                    <div className="min-w-0 ">
                      <h3
                        className={`font-medium truncate ${
                          activeProject === exp.id
                            ? "text-tangnd"
                            : "text-foreground/70"
                        }`}
                      >
                        {exp.title}
                      </h3>
                      <p className="text-sm text-foreground/60 truncate">
                        {exp.period}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
