import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Zap, 
  Users, 
  Globe, 
  Shield, 
  Star, 
  ArrowRight,
  Code,
  Rocket,
  Heart,
  Briefcase
} from "lucide-react";

const Landing = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast Search",
      description: "Find relevant React jobs in seconds with our AI-powered search and filtering system."
    },
    {
      icon: Users,
      title: "Top Companies",
      description: "Connect with leading tech companies and startups actively hiring React developers."
    },
    {
      icon: Globe,
      title: "Remote Friendly",
      description: "Discover remote, hybrid, and on-site opportunities from companies worldwide."
    },
    {
      icon: Shield,
      title: "Verified Jobs",
      description: "All job postings are verified and reviewed to ensure quality and legitimacy."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Frontend Developer",
      company: "TechCorp",
      content: "Found my dream job in just 2 weeks! The platform made it so easy to connect with amazing companies.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Full Stack Engineer",
      company: "StartupXYZ",
      content: "The quality of job opportunities here is unmatched. Highly recommend to any tech professional.",
      rating: 5
    },
    {
      name: "Emily Johnson",
      role: "DevOps Engineer",
      company: "InnovateLabs",
      content: "Clean, professional platform with genuine opportunities. Landed 3 interviews in my first week!",
      rating: 5
    }
  ];

  const jobCategories = [
    { name: "Frontend Developer", count: "847 jobs", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" },
    { name: "Full Stack Engineer", count: "623 jobs", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" },
    { name: "DevOps Engineer", count: "312 jobs", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300" },
    { name: "Backend Developer", count: "451 jobs", color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300" },
    { name: "Data Scientist", count: "198 jobs", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300" },
    { name: "Product Manager", count: "87 jobs", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300" }
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why IT Professionals Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built by developers, for developers. We understand what you're looking for in your next tech role.
          </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center group-hover:shadow-primary/20 group-hover:shadow-lg transition-all duration-300">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Popular Tech Categories
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore opportunities across different technology specializations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {jobCategories.map((category, index) => (
              <Link key={index} to="/browse" className="group">
                <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                          {category.name}
                        </h3>
                        <Badge variant="secondary" className={category.color}>
                          {category.count}
                        </Badge>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/browse">
              <Button size="lg" className="gradient-primary hover-glow">
                View All Jobs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by Tech Professionals
            </h2>
            <p className="text-lg text-muted-foreground">
              See what developers and tech professionals are saying about their experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80 group">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Code className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="border-0 shadow-elegant gradient-primary text-white">
            <CardContent className="p-12 text-center">
              <Rocket className="h-16 w-16 mx-auto mb-6 animate-float" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Launch Your Career?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of tech professionals who have found their perfect job through our platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/browse">
                  <Button size="lg" variant="secondary" className="min-w-[160px]">
                    Browse Jobs
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="lg" variant="outline" className="min-w-[160px] bg-white/10 border-white/20 text-white hover:bg-white/20">
                    Create Account
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Landing;