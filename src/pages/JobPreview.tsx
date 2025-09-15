import { useLocation, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Building, 
  Calendar,
  Users,
  Globe,
  Heart,
  Share2,
  ArrowLeft,
  ExternalLink,
  Send,
  Edit,
  Eye
} from "lucide-react";

interface JobData {
  title: string;
  company: string;
  location: string;
  type: string;
  experience: string;
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements: string;
  benefits: string;
  applyEmail: string;
  companyWebsite: string;
  skills: string[];
  isRemote: boolean;
}

const JobPreview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const jobData = location.state?.jobData as JobData;

  // Fallback if no data is passed
  if (!jobData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">No Job Data Found</h2>
            <p className="text-muted-foreground mb-6">
              Please go back to the job posting form to preview your job.
            </p>
            <Link to="/post">
              <Button>Back to Post Job</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatSalary = () => {
    if (jobData.salaryMin && jobData.salaryMax) {
      return `$${parseInt(jobData.salaryMin).toLocaleString()} - $${parseInt(jobData.salaryMax).toLocaleString()}`;
    }
    return "Salary not specified";
  };

  const formatRequirements = () => {
    return jobData.requirements.split('\n').filter(req => req.trim());
  };

  const formatBenefits = () => {
    return jobData.benefits.split('\n').filter(benefit => benefit.trim());
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Actions */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/post" 
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Edit
          </Link>
          
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="text-base px-4 py-2">
              <Eye className="h-4 w-4 mr-2" />
              Preview Mode
            </Badge>
            <Button 
              onClick={() => navigate('/post', { state: { jobData } })}
              variant="outline"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Job
            </Button>
            <Link to="/post">
              <Button className="gradient-primary hover-glow">
                <Send className="h-4 w-4 mr-2" />
                Post New Job
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Header */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
              <CardHeader className="pb-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-primary">
                      <Building className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">{jobData.title}</h1>
                      <p className="text-xl text-muted-foreground font-medium">{jobData.company}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-base px-4 py-2 font-medium bg-accent/10 text-accent border-accent/30">
                    {jobData.type}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center space-x-3 p-4 bg-secondary/30 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold text-foreground">
                        {jobData.location}{jobData.isRemote && " (Remote)"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-secondary/30 rounded-xl">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Salary Range</p>
                      <p className="font-semibold text-foreground">{formatSalary()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-secondary/30 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Experience</p>
                      <p className="font-semibold text-foreground">{jobData.experience}</p>
                    </div>
                  </div>
                </div>

                {jobData.skills.length > 0 && (
                  <div className="flex items-center justify-between pt-8 border-t border-border/50">
                    <div className="flex flex-wrap gap-3">
                      {jobData.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 transition-colors px-3 py-1 text-sm font-medium">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-colors">
                        <Heart className="h-4 w-4 mr-2" />
                        Save Job
                      </Button>
                      <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-colors">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                )}
              </CardHeader>
            </Card>

            {/* Job Description */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {jobData.description}
                </p>
              </CardContent>
            </Card>

            {/* Requirements */}
            {jobData.requirements && (
              <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {formatRequirements().map((requirement, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Benefits */}
            {jobData.benefits && (
              <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
                <CardHeader>
                  <CardTitle>Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {formatBenefits().map((benefit, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Job Application CTA Section */}
            <Card className="border-2 border-primary/20 shadow-primary hover:shadow-glow bg-gradient-to-br from-primary/5 to-secondary/5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/40 sticky top-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="font-bold text-2xl mb-2">Ready to Apply?</h3>
                  <p className="text-lg text-muted-foreground mb-4">Join our team and make an impact</p>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    Application deadline: March 15, 2024
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button className="w-full h-14 text-lg font-semibold gradient-primary hover-glow transition-all duration-300">
                    <Send className="h-4 w-4 mr-2" />
                    Apply Now
                  </Button>
                  <Button variant="outline" className="w-full h-12 text-base hover:bg-primary/10 hover:text-primary transition-colors">
                    <Heart className="h-4 w-4 mr-2" />
                    Save for Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Company Info Section */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Building className="h-5 w-5 mr-2" />
                  About {jobData.company}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {jobData.company} is looking for talented individuals to join our growing team.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-border/30">
                    <span className="text-muted-foreground font-medium">Industry</span>
                    <span className="font-semibold">Technology</span>
                  </div>
                  {jobData.companyWebsite && (
                    <div className="flex items-center justify-between py-2">
                      <span className="text-muted-foreground font-medium">Website</span>
                      <a 
                        href={jobData.companyWebsite} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center text-primary hover:underline font-semibold"
                      >
                        Visit
                        <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </div>
                  )}
                  {jobData.applyEmail && (
                    <div className="flex items-center justify-between py-2">
                      <span className="text-muted-foreground font-medium">Contact</span>
                      <span className="font-semibold text-sm">{jobData.applyEmail}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPreview;