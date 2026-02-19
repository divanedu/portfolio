import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Cog, TrendingUp, Lock, Rocket, Code2, Workflow } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Design: Dark Cyberpunk Professional
 * - Dark background (#1a1a2e) with neon accents (purple #b300ff, cyan #00ffff)
 * - Geometric, angular design with sharp transitions
 * - Smooth animations: fade-in-up, slide-in, parallax, glow effects
 * - Typography: Orbitron for headings, IBM Plex Sans for body, Space Mono for accents
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="text-2xl font-bold glow-text">
            ⚡ AUTOMATION
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#benefits" className="hover:text-accent transition-colors">Benefits</a>
            <a href="#cases" className="hover:text-accent transition-colors">Cases</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/5tpQZrbPHF8noCXAeDveBj/sandbox/GwyofX6mk0FjDUTyBwen4e-img-1_1771537286000_na1fn_aGVyby1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXRwUVpyYlBIRjhub0NYQWVEdmVCai9zYW5kYm94L0d3eW9mWDZtazBGakRVVHlCd2VuNGUtaW1nLTFfMTc3MTUzNzI4NjAwMF9uYTFmbl9hR1Z5YnkxaVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QvvYvyxWMMQKvy6F4t4Ja70RqOj7bZSCxeV5I36qpoxpG9peyRZwNr~pbJQCfIs81-VZ0kDiFIQ1AD0wb2~rOBDQ~DUmKHvuwsLWSOGD9RUt0EM-1VFSVGNi4JixWlxLyb4Wx~6kxvwa8qlUS0RIEmOVQORIIkDSXptcQOamOXS2EcbwX8Go~oM6dttkc11mmRK0peROC0x9dItfMQcoYPuaaYyMcBYWag~~rwgO0YqsGyeL~vQ31o3kVOpao50gAdDJzlxXCYt2EBYuieZCAxP1uof3nSnqTQEVaoroqyBH5LthYMYcX9cfYTo8Llvvt8Qm4z8QbLlSw0sy1dklVQ__')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-background/70 z-10" />

        {/* Content */}
        <div className="relative z-20 container text-center">
          <div className="slide-in-left">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
              AUTOMATION MASTER
            </h1>
          </div>

          <div className="slide-in-right">
            <p className="text-xl md:text-2xl text-accent mb-8 font-light">
              Streamline your business. Eliminate routine tasks. Scale faster.
            </p>
          </div>

          <div className="fade-in-up flex flex-col md:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-primary neon-border"
            >
              Get Started <ArrowRight className="ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent/10"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-accent">WHAT I DO</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Expert automation solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Workflow,
                title: "Workflow Automation",
                description: "Automate repetitive tasks and streamline your business processes",
              },
              {
                icon: Code2,
                title: "Integration Solutions",
                description: "Connect your tools and systems for seamless data flow",
              },
              {
                icon: Zap,
                title: "Performance Optimization",
                description: "Boost efficiency and reduce manual work by up to 80%",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="fade-in-up p-8 border-2 border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <service.icon className="w-12 h-12 text-accent mb-4 group-hover:text-primary transition-colors" />
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32 relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/5tpQZrbPHF8noCXAeDveBj/sandbox/GwyofX6mk0FjDUTyBwen4e-img-3_1771537292000_na1fn_YmVuZWZpdHMtdmlzdWFs.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXRwUVpyYlBIRjhub0NYQWVEdmVCai9zYW5kYm94L0d3eW9mWDZtazBGakRVVHlCd2VuNGUtaW1nLTNfMTc3MTUzNzI5MjAwMF9uYTFmbl9ZbVZ1WldacGRITXRkbWx6ZFdGcy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QsuVliQ8C~ZXnjgQ5ePis~~fzRTjblUqGavobK3kZ3jcsnSQ66r7Bu4nGKDT9E3aAapext2FaC4Myw36gwsaoJb9LwalzgLUrQbtjXYtquQLAjK5FUb1Najji8ZVw1J42AP3kLndQuMAoigt~B349nHmDIivEb3L0NOIl08y-39xXNK6nokM-daZbF26vpxbSycVs91KepCrpoT3Vq3CwQOJHbh61py77jqBqh9ZxlLk~UR3eTmHCBMx8wGSGRBvkSBd-ngbitm6XpRTcLTFBnLnXz~nD5kdFp1JeImmPcWIYNMugbvQQpHUI5ao3jnRNR0S~LPvT2fpXEjG~6acLg__')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-primary">WHY CHOOSE ME</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Proven benefits that drive real business results
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Increased Productivity",
                description: "Boost your team's output by automating time-consuming tasks",
              },
              {
                icon: Lock,
                title: "Enhanced Security",
                description: "Implement secure automation with data protection protocols",
              },
              {
                icon: Rocket,
                title: "Faster Growth",
                description: "Scale your operations without proportional cost increases",
              },
              {
                icon: Cog,
                title: "Seamless Integration",
                description: "Works with your existing tools and systems effortlessly",
              },
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="fade-in-up flex gap-6 p-6 rounded-lg bg-card/50 border border-border hover:border-accent/50 transition-all duration-300"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <benefit.icon className="w-10 h-10 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="cases" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-accent">CASE STUDIES</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Real results from real clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                company: "E-Commerce Store",
                challenge: "Manual order processing taking 4 hours daily",
                solution: "Implemented automated order routing and inventory sync",
                result: "90% time reduction, 0 manual errors",
              },
              {
                company: "SaaS Company",
                challenge: "Customer onboarding process was slow and error-prone",
                solution: "Built automated welcome sequence and account setup",
                result: "3x faster onboarding, improved retention by 25%",
              },
              {
                company: "Marketing Agency",
                challenge: "Data entry across multiple platforms consuming 20 hours/week",
                solution: "Created unified automation dashboard with API integrations",
                result: "Freed up 20 hours/week for strategic work",
              },
              {
                company: "Logistics Company",
                challenge: "Manual shipment tracking and notifications",
                solution: "Automated tracking system with real-time customer updates",
                result: "100% tracking accuracy, reduced support tickets by 60%",
              },
            ].map((caseStudy, idx) => (
              <div
                key={idx}
                className="fade-in-up p-8 border-2 border-border rounded-lg hover:border-primary transition-all duration-300 group"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <h3 className="text-2xl font-bold mb-4 text-primary group-hover:text-accent transition-colors">
                  {caseStudy.company}
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground font-mono">CHALLENGE</p>
                    <p className="text-foreground">{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-mono">SOLUTION</p>
                    <p className="text-foreground">{caseStudy.solution}</p>
                  </div>
                  <div>
                    <p className="text-sm text-accent font-mono">RESULT</p>
                    <p className="text-accent font-bold">{caseStudy.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
        </div>

        <div className="relative z-10 container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how automation can streamline your operations and drive growth
          </p>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-primary neon-border text-lg px-8 py-6"
          >
            Start Your Automation Journey <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-card/50">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-accent">GET IN TOUCH</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Let's discuss your automation needs
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 border-2 border-border rounded-lg hover:border-accent transition-colors">
              <p className="text-sm text-muted-foreground font-mono mb-2">EMAIL</p>
              <a href="mailto:contact@automation.expert" className="text-xl font-bold text-accent hover:text-primary transition-colors">
                contact@automation.expert
              </a>
            </div>

            <div className="p-6 border-2 border-border rounded-lg hover:border-accent transition-colors">
              <p className="text-sm text-muted-foreground font-mono mb-2">PHONE</p>
              <a href="tel:+1234567890" className="text-xl font-bold text-accent hover:text-primary transition-colors">
                +1 (234) 567-890
              </a>
            </div>

            <div className="p-6 border-2 border-border rounded-lg hover:border-accent transition-colors">
              <p className="text-sm text-muted-foreground font-mono mb-2">LOCATION</p>
              <p className="text-xl font-bold">Remote - Available Worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-background/50">
        <div className="container flex flex-col md:flex-row items-center justify-between">
          <p className="text-muted-foreground">
            © 2026 Automation Master. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Twitter</a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">LinkedIn</a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
