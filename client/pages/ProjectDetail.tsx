import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneMockup from "@/components/PhoneMockup";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const projectDetails: Record<string, any> = {
    "agroweather-app": {
      title: "AgroWeather App",
      subtitle: "Farmer-Focused Weather & Crop Advisory",
      category: "App Design",
      year: "2025",
      challenge:
        "Farmers needed real-time weather data and crop advisory information, but existing weather apps were not designed for agricultural use. The interface was cluttered, hard to read in outdoor conditions, and lacked critical farming-specific alerts like pesticide spray recommendations and soil moisture tracking.",
      solution:
        "Designed a dedicated agricultural weather app with large, easy-to-read icons, high-contrast colors for outdoor visibility, and offline capability. Implemented visual alerts for critical farming decisions (rain forecasts before pesticide spraying) and real-time soil moisture monitoring. The interface prioritizes simplicity with minimal text and color-coded information.",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2Fbe9da917ef564f83a50a66220ddae385?format=webp&width=800",
      mockupScreens: [
        {
          title: "Weather Dashboard",
          description:
            "Main weather dashboard displaying current conditions, temperature, and soil moisture information.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2Fab2dae8900e0428baf0800a4e3da60ca?format=webp&width=800",
        },
        {
          title: "Mobile App Interface",
          description:
            "Clean mobile interface with easy-to-read weather data and forecast information.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F7406a3e067be42cd8b32a1d1f06d331e?format=webp&width=800",
        },
        {
          title: "Offline Mode",
          description:
            "Offline capability showing last updated data to ensure farmers have access even without connectivity.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2Fa40ee7350ef24eb2b288d0de69f2d1d0?format=webp&width=800",
        },
        {
          title: "Design System & Components",
          description:
            "Comprehensive design system with reusable components, typography, and color palette guidelines.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F72421e60fdb7404cbbd9b10fd9d9e9f9?format=webp&width=800",
        },
        {
          title: "UX Strategy Overview",
          description:
            "User research findings and UX goals that guided the design process and problem-solving approach.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F8c6b33b07dd74fed91a83cf04d50b7b3?format=webp&width=800",
        },
        {
          title: "Interactive Prototypes",
          description:
            "Interactive prototypes and wireframes showing the complete user journey and interaction patterns.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F2af2908530084ecf8c3e2c9dc2c6b841?format=webp&width=800",
        },
        {
          title: "Settings & Customization",
          description:
            "User settings panel allowing customization of theme, language, notifications, and location preferences.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F5314d7bc464b4f4ab8c6009a1d64cbec?format=webp&width=800",
        },
        {
          title: "Final Settings Interface",
          description:
            "Polished settings interface with intuitive navigation and comprehensive user control options.",
          image:
            "https://cdn.builder.io/api/v1/image/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F79496fbf8bd14404a855c99f84d747eb?format=webp&width=800",
        },
      ],
      images: [
        "https://cdn.builder.io/o/assets%2F61dacd5c91b34b0ba55d4b6c49c26bc5%2F40c4043be8db4d4997c2f8c062acc5e5?alt=media&token=8ec9c617-d685-4f7b-a35c-79a73b960c3e&apiKey=61dacd5c91b34b0ba55d4b6c49c26bc5",
      ],
      tags: ["Web Design", "UX Research", "UI Design", "Design System"],
      highlights: [
        {
          title: "User Research",
          description:
            "Interviewed 20+ farmers across different regions to understand daily challenges and accessibility needs in outdoor conditions",
        },
        {
          title: "Offline Capability",
          description:
            "Implemented offline-first architecture allowing farmers to access cached weather data without constant connectivity",
        },
        {
          title: "Critical Alert System",
          description:
            "Designed visual alert banners for high-priority farming decisions like pesticide spray recommendations before rain",
        },
        {
          title: "High Contrast Design",
          description:
            "Optimized colors and typography for outdoor visibility with large icons and minimal text for quick comprehension",
        },
      ],
      result:
        "The new app increased farmer engagement by 60% and improved decision-making speed by 40%. Users reported significantly better accessibility in outdoor conditions and appreciated the offline functionality. The app saw a 4.8-star rating with over 50,000 downloads in the first quarter.",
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
            <p className="text-xl font-bold text-foreground">
              {project.client}
            </p>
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

          {/* Mockups Section */}
          {project.mockupScreens && (
            <div className="mb-16">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Design Mockups
              </h2>
              <p className="text-lg text-foreground/70 mb-12">
                Explore the complete design of the application with detailed
                mockups and screen designs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.mockupScreens.map((screen: any, index: number) => (
                  <div
                    key={index}
                    className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
                  >
                    <div className="relative overflow-hidden h-96 bg-muted">
                      <img
                        src={screen.image}
                        alt={screen.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {screen.title}
                      </h3>
                      <p className="text-foreground/60 text-sm leading-relaxed">
                        {screen.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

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
            Interested in Working{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Together?
            </span>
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
