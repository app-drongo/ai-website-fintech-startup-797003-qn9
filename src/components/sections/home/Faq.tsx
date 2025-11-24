'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Get answers to common questions about our fintech solutions for small businesses',
  ctaText: 'Still have questions? Contact us',
  ctaHref: '/contact',
  faqs: [
    {
      id: '1',
      question: 'How secure is my financial data?',
      answer:
        'We use bank-level encryption and comply with all financial regulations including PCI DSS and SOC 2 Type II. Your data is protected with 256-bit SSL encryption and stored in secure, audited data centers.',
    },
    {
      id: '2',
      question: 'What payment methods do you support?',
      answer:
        'We support all major payment methods including credit cards, ACH transfers, wire transfers, and digital wallets. Our platform integrates with over 50 payment processors to give you maximum flexibility.',
    },
    {
      id: '3',
      question: 'How long does it take to set up my account?',
      answer:
        'Most accounts are set up within 24-48 hours. Our automated verification process handles most applications instantly, though some may require additional documentation for compliance purposes.',
    },
    {
      id: '4',
      question: 'Do you offer customer support?',
      answer:
        'Yes! We provide 24/7 customer support via chat, email, and phone. Our dedicated support team includes financial technology specialists who understand your business needs.',
    },
    {
      id: '5',
      question: 'What are your pricing plans?',
      answer:
        'We offer flexible pricing based on your transaction volume and features needed. Plans start at $29/month for small businesses, with custom enterprise solutions available. No hidden fees or setup costs.',
    },
    {
      id: '6',
      question: 'Can I integrate with my existing accounting software?',
      answer:
        'Absolutely! We integrate with popular accounting platforms like QuickBooks, Xero, FreshBooks, and many others. Our API also allows custom integrations with your existing business tools.',
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const handleContactClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-12">
          {config.faqs.map((faq, idx) => {
            const isOpen = openItems.has(faq.id);

            return (
              <Card key={faq.id} className="bg-card text-card-foreground border-border">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-6 hover:bg-accent/50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg sm:text-xl font-semibold pr-4">
                        <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                      </h3>

                      <div className="flex-shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      className="px-6 pb-6 animate-in slide-in-from-top-2 duration-200"
                    >
                      <div className="pt-2 border-t border-border">
                        <p className="text-muted-foreground leading-relaxed">
                          <span data-editable={`faqs[${idx}].answer`}>{faq.answer}</span>
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-muted/50 rounded-2xl p-8 sm:p-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold mb-4">Need More Help?</h3>

            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Our support team is here to help you with any questions about our fintech solutions.
            </p>

            <Button
              onClick={handleContactClick}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
