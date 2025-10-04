import { Target, Eye, Award, Users, BookOpen, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const AboutPage = () => {
  const values = [
    {
      icon: BookOpen,
      title: "Quality Journalism",
      description: "We maintain the highest standards of journalistic integrity and fact-based reporting."
    },
    {
      icon: Users,
      title: "Community First",
      description: "We foster a community of engaged readers and value diverse perspectives and conversations."
    },
    {
      icon: TrendingUp,
      title: "Trending Topics",
      description: "Our content covers the stories that matter most, from lifestyle to entertainment and beyond."
    },
    {
      icon: Award,
      title: "Excellence in Storytelling",
      description: "We craft compelling narratives that inform, inspire, and entertain our global audience."
    }
  ];

  const milestones = [
    {
      year: "2018",
      title: "Platform Launched",
      description: "Founded with a mission to deliver engaging, high-quality news and lifestyle content."
    },
    {
      year: "2019",
      title: "1 Million Readers",
      description: "Reached our first million monthly readers, establishing ourselves as a trusted news source."
    },
    {
      year: "2021",
      title: "Content Expansion",
      description: "Expanded our coverage to include entertainment, lifestyle, and trending topics."
    },
    {
      year: "2022",
      title: "Global Recognition",
      description: "Received industry awards for innovative digital journalism and reader engagement."
    },
    {
      year: "2024",
      title: "Community Growth",
      description: "Grew to serve over 5 million monthly readers worldwide with diverse, quality content."
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About News & Stories
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Your trusted source for engaging news, lifestyle content, and stories that matter 
            to you and your community.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <Card className="shadow-card">
            <CardHeader>
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                To deliver high-quality, engaging news and lifestyle content that informs, 
                inspires, and entertains. We are committed to journalistic integrity, diverse 
                perspectives, and stories that matter to our global community. Our mission is 
                to be the trusted voice that keeps you connected to the world around you.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-secondary-foreground" />
              </div>
              <CardTitle className="text-2xl">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                To be the go-to digital platform for readers worldwide seeking authentic, 
                engaging, and diverse content. We envision a future where quality journalism 
                and storytelling thrive, where communities are informed and empowered, and 
                where every story we share makes a meaningful connection with our audience.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* What We Cover */}
        <section className="mb-20">
          <div className="bg-muted rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              What We Cover
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                News & Stories is your comprehensive source for content that matters. We cover breaking news, 
                trending topics, lifestyle guides, entertainment updates, and human interest stories that 
                resonate with diverse audiences worldwide. Our editorial team works tirelessly to bring you 
                accurate, engaging, and timely content across multiple categories.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                In today's fast-paced digital world, staying informed is more important than ever. Our platform 
                combines traditional journalistic values with modern storytelling techniques to deliver content 
                that is both informative and enjoyable to read. From in-depth features to quick news updates, 
                we cater to readers with varying interests and preferences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our commitment to quality means every article is carefully researched, fact-checked, and crafted 
                to provide value to our readers. We believe in the power of storytelling to educate, inspire, 
                and connect people, and we're dedicated to maintaining the trust our community places in us.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our research and drive our commitment to scientific excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center shadow-card hover:shadow-hover transition-smooth">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones in our mission to deliver quality news and engaging stories.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className="relative flex items-center mb-8 md:mb-12">
                <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm md:absolute md:left-1/2 md:-translate-x-1/2">
                  {index + 1}
                </div>
                
                <div className={`ml-6 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:ml-auto'}`}>
                  <Card className="shadow-card">
                    <CardHeader>
                      <div className="text-sm text-primary font-semibold mb-1">
                        {milestone.year}
                      </div>
                      <CardTitle className="text-xl">{milestone.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {milestone.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;