import { useState } from "react";
import AnimatedCard from "@/components/ui/AnimatedCard";

const experiences = [
  {
    id: "vagoge",
    title: "DevOps Engineer",
    company: "Vagoge",
    logo: "/vgg.png",
    period: "Jun 2025 - Present",
    location: "Ha Noi, Viet Nam",
    description: [
      " Designed and maintained Docker, Kubernetes, Gitlab CI, Helm, and Kustomize to enable scalable, secure, and fully automated CI/CD pipelines for Staging, UAT, and Production environments.",
      " Implemented high-availability and disaster recovery architecture for ClickHouse and K8s Cluster across multiple environments.",
      " Engineered automation solutions using Ansible and Bash for deploy offline software, and on-server operations, enhancing reliability and reducing manual intervention.",
      " Reduced vulnerabilities by 90% by integrating SAST, DAST and SonarQube into CI/CD.",
      " Enforced consistency across environments using Helm and Kustomize in Kubernetes deployments.",
      " Built an observability platform using Grafana, Prometheus and Loki for proactive monitoring.",
      " Collaborated closely with development, QA, and security teams to align infrastructure changes with application requirements, reducing misconfigurations and deployment issues.",
    ],
  },
  {
    id: "zsolution",
    title: "Fresher DevOps Engineer",
    company: "ZSolution",
    logo: "/zs.png",
    period: "Sep 2024 - May 2025",
    location: "Ha Noi, Viet Nam",
    description: [
      " Designed and maintained CI/CD pipelines on Azure DevOps for Staging, UAT, and Production environments.",
      " Deployed applications to Kubernetes clusters using the Ingress → Service → Pod (via Deployment) workflow with Kustomize and Helm charts.",
      " Implemented GitOps practices with ArgoCD, integrating both Kustomize and Helm for configuration management.",
      " Automated the provisioning and deployment process of Odoo-based SaaS projects for new customers using Ansible.",
      " Used Terraform to provision infrastructure on VNG Cloud (Kubernetes clusters, virtual servers, VPCs, subnets, database engines, etc.).",
      " Migrated project source code and environments from CMC Cloud to FPT Cloud and VNG Cloud.",
      " Performed PoCs and managed VMs and services across multiple cloud providers including CMC Cloud, FPT Cloud, and VNG Cloud.",
    ],
  },
  {
    id: "websosanh",
    title: "Intern System Adminitrator",
    company: "Websosanh",
    logo: "/wss.png",
    period: "Aug 2023 - Aug 2024",
    location: "Ha Noi, Viet Nam",
    description: [
      " Participated in configuring and deploying a geo-distributed CDN system in a test environment.",
      " I​nstalled and configured DNS services (Bind9, gdnsd) within the test environment.",
      " Set up and managed Nginx services for various use cases including proxying, URL redirection, rate limiting, load balancing, and caching in the test environment.",
      " Configured firewall rules using iptables to secure the test environment.",
      " Troubleshot internal network issues and performed virtualization machine on physical servers.",
    ],
  },
];

const Experience = () => {
  const [activeExperience, setActiveExperience] = useState(experiences[0].id);

  const handleTabClick = (id: string) => {
    setActiveExperience(id);
  };

  const activeExp =
    experiences.find((exp) => exp.id === activeExperience) || experiences[0];

  return (
    <section id="experience" className="py-20 md:py-28 relative bg-accent/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="chip mb-4">My Journey</span>
          <h2 className="section-title">Professional Experience</h2>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible space-x-4 md:space-x-0 md:space-y-2 p-1 pb-4">
                {experiences.map((exp) => (
                  <button
                    key={exp.id}
                    className={`p-4 text-left rounded-lg transition-all flex-shrink-0 flex items-center space-x-3 ${
                      activeExperience === exp.id
                        ? "bg-white dark:bg-black/20 shadow-md"
                        : "hover:bg-white/50 dark:hover:bg-white/5"
                    }`}
                    onClick={() => handleTabClick(exp.id)}
                  >
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h3
                        className={`font-medium truncate ${
                          activeExperience === exp.id
                            ? "text-yousaf"
                            : "text-foreground/70"
                        }`}
                      >
                        {exp.company}
                      </h3>
                      <p className="text-sm text-foreground/60 truncate">
                        {exp.period}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-8">
              <AnimatedCard className="glass-card rounded-2xl p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {activeExp.title}
                    </h3>
                    <p className="text-yousaf">{activeExp.company}</p>
                    <p className="text-sm text-foreground/60 mt-1">
                      {activeExp.period} • {activeExp.location}
                    </p>
                  </div>
                  <img
                    src={activeExp.logo}
                    alt={activeExp.company}
                    className="w-16 h-16 rounded-lg object-cover hidden sm:block"
                  />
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
