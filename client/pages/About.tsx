import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Page Title */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 animate-slide-up">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Me
            </span>
          </h1>
          <p
            className="text-xl text-foreground/60 max-w-2xl animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            Learn more about my journey as a designer
          </p>
        </div>
      </section>

      {/* Placeholder Content */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-12 text-center animate-fade-in">
            <div className="mb-6">
              <div className="inline-block p-4 bg-primary/10 rounded-full">
                <div className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary-foreground">
                    AR
                  </span>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">About This Page</h2>
            <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
              This is a placeholder page. The About section is ready to be
              filled with your story, background, and experience.
            </p>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 mb-8">
              <p className="text-foreground/70 mb-4">
                Tell me what you'd like on this page. You can ask me to:
              </p>
              <ul className="text-left max-w-md mx-auto space-y-3 text-foreground/60 mb-6">
                <li className="flex items-start gap-3">
                  <ArrowRight
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <span>Add your professional biography and background</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <span>Create an experience timeline or journey section</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <span>Add your photo and personal story</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                  />
                  <span>Include testimonials or client feedback</span>
                </li>
              </ul>
            </div>

            <Link
              to="/"
              className="inline-block px-6 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
