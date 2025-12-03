import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const projectDetails: Record<string, any> = {
    "easy-easy": {
      title: "Easy Easy",
      subtitle: "Coding Education Platform",
      category: "App Design",
      year: "2024",
      client: "Easy Easy EdTech",
      role: "Lead UX/UI Designer",
      challenge:
        "Easy Easy needed a modern, intuitive platform that makes coding education accessible to beginners. The existing interface was overwhelming with complex navigation and outdated visual design.",
      solution:
        "I designed a clean, progressive learning interface with simplified navigation, interactive code examples, and a modern gradient-based design system. The platform now features a smooth onboarding experience and gamified learning elements.",
      image:
        "https://cdn.builder.io/o/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F40c4043be8db4d4997c2f8c062acc5e5?alt=media&token=8ec9c617-d685-4f7b-a35c-79a73b960c3e&apiKey=61dacd5c91b34b0ba55d4b6c49c26bc5",
      images: [
        "https://cdn.builder.io/o/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F40c4043be8db4d4997c2f8c062acc5e5?alt=media&token=8ec9c617-d685-4f7b-a35c-79a73b960c3e&apiKey=61dacd5c91b34b0ba55d4b6c49c26bc5",
      ],
      tags: ["Web Design", "UX Research", "UI Design", "Design System"],
      highlights: [
        {
          title: "User Research",
          description:
            "Conducted 15+ user interviews with coding beginners to understand pain points",
        },
        {
          title: "Progressive Learning",
          description:
            "Designed a multi-level learning path that adapts to user skill progression",
        },
        {
          title: "Gamification",
          description:
            "Implemented achievement systems and progress tracking to increase engagement",
        },
        {
          title: "Modern Design System",
          description:
            "Created comprehensive design system with reusable components and patterns",
        },
      ],
      result:
        "The redesigned platform increased user retention by 45% and reduced bounce rate by 32%. Users reported significantly improved learning satisfaction.",
      tools: ["Figma", "Adobe XD", "Protopie", "FigJam"],
    },
  };

  const project = projectDetails[slug || ""];

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="pt-40 px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <button
            onClick={() => navigate("/")}
            className="text-primary hover:text-secondary transition-colors"
          >
            Back to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-foreground/60 hover:text-foreground transition-colors duration-300 mb-8"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </button>

          <div className="mb-12">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary font-medium text-sm mb-6">
              {project.category}
            </span>

            <h1 className="text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              {project.title}
            </h1>

            <p className="text-2xl text-foreground/70">{project.subtitle}</p>
          </div>

          {/* Project Image */}
          <div className="relative rounded-2xl overflow-hidden mb-16 h-96 lg:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="text-sm font-semibold text-foreground/60 uppercase mb-2">
              Year
            </h3>
            <p className="text-xl font-bold text-foreground">{project.year}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground/60 uppercase mb-2">
              Client
            </h3>
            <p className="text-xl font-bold text-foreground">{project.client}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground/60 uppercase mb-2">
              Role
            </h3>
            <p className="text-xl font-bold text-foreground">{project.role}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground/60 uppercase mb-2">
              Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool: string) => (
                <span key={tool} className="text-sm font-medium text-primary">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Challenge */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Challenge
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Solution
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              {project.solution}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {project.highlights.map((highlight: any, index: number) => (
                <div
                  key={index}
                  className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
                >
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-foreground/60">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Result */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Result
            </h2>
            <div className="p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl">
              <p className="text-xl text-foreground leading-relaxed">
                {project.result}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 py-8 border-t border-border">
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-4 py-2 bg-muted rounded-full text-sm font-medium text-foreground/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Interested in Working <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Together?</span>
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help bring your vision to life.
          </p>
          <a
            href="mailto:ragasudhan1718@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105"
          >
            Get in Touch
            <ExternalLink size={18} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
