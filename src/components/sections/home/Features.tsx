'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Shield, Zap, BarChart3, CreditCard, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Features for Modern Finance',
  subtitle:
    'Everything your small business needs to manage finances efficiently and grow confidently',
  ctaText: 'Get Started Today',
  ctaHref: '/contact',
  features: [
    {
      id: '1',
      icon: 'TrendingUp',
      title: 'Smart Analytics',
      description:
        'Real-time insights and predictive analytics to help you make informed financial decisions and identify growth opportunities.',
    },
    {
      id: '2',
      icon: 'Shield',
      title: 'Bank-Level Security',
      description:
        'Enterprise-grade encryption and security protocols protect your sensitive financial data with military-grade protection.',
    },
    {
      id: '3',
      icon: 'Zap',
      title: 'Instant Payments',
      description:
        'Process payments in seconds with our lightning-fast payment infrastructure and automated reconciliation system.',
    },
    {
      id: '4',
      icon: 'BarChart3',
      title: 'Financial Reporting',
      description:
        'Generate comprehensive financial reports and statements with automated bookkeeping and tax preparation tools.',
    },
    {
      id: '5',
      icon: 'CreditCard',
      title: 'Multi-Currency Support',
      description:
        'Accept payments in 150+ currencies with automatic conversion and competitive exchange rates for global businesses.',
    },
    {
      id: '6',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Invite team members with role-based permissions and collaborative tools for seamless financial management.',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  CreditCard,
  Users,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-lg mb-6">
                    <IconComponent className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-semibold mb-4">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Transform Your Business Finance?
            </h3>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of small businesses already using our platform to streamline their
              financial operations.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-3"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
