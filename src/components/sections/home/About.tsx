'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Target, Award, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'About Our Mission',
  subtitle: 'Empowering Small Businesses with Smart Financial Technology',
  description:
    "We're dedicated to revolutionizing how small businesses manage their finances. Our cutting-edge fintech solutions provide the tools and insights needed to make informed financial decisions, streamline operations, and accelerate growth.",
  imageUrl:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop&crop=center',
  imageAlt: 'Modern office space with financial technology displays',
  stats: [
    { label: 'Businesses Served', value: '10,000+', icon: 'Users' },
    { label: 'Years of Experience', value: '8+', icon: 'Award' },
    { label: 'Success Rate', value: '98%', icon: 'Target' },
  ],
  values: [
    {
      title: 'Innovation First',
      description:
        'We leverage cutting-edge technology to solve complex financial challenges for small businesses.',
    },
    {
      title: 'Customer Success',
      description:
        "Your growth is our priority. We're committed to delivering solutions that drive real results.",
    },
    {
      title: 'Trust & Security',
      description:
        'Bank-level security and transparent practices ensure your financial data is always protected.',
    },
  ],
  ctaText: 'Learn More About Our Solutions',
  ctaHref: '/solutions',
  teamText: 'Meet Our Team',
  teamHref: '/team',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-6 w-6" />;
      case 'Award':
        return <Award className="h-6 w-6" />;
      case 'Target':
        return <Target className="h-6 w-6" />;
      default:
        return <Users className="h-6 w-6" />;
    }
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl bg-muted">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
              {config.stats.map((stat, idx) => (
                <Card key={idx} className="bg-card text-card-foreground border-border">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-3 text-primary">
                      {getIcon(stat.icon)}
                    </div>
                    <div className="text-3xl font-bold mb-2">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="grid gap-8 md:grid-cols-3">
            {config.values.map((value, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-4">
                    <span data-editable={`values[${idx}].title`}>{value.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`values[${idx}].description`}>{value.description}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary text-primary-foreground rounded-2xl p-12">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">Ready to Transform Your Business?</h3>
            <p className="text-primary-foreground/90 mb-8 text-lg">
              Join thousands of small businesses already using our platform to streamline their
              financial operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-background text-foreground hover:bg-background/90"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate(config.teamHref)}
                data-editable-href="teamHref"
                data-href={config.teamHref}
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <span data-editable="teamText">{config.teamText}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
