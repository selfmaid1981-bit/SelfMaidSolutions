import { SEOHead } from '@/components/ui/seo-head';
import { CleaningHeader, CleaningFooter } from "@/components/cleaning-public";

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Users, Leaf, Clock, Star, Phone, Heart, Award, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Fully Insured',
    description: 'Complete peace of mind with comprehensive insurance coverage.'
  },
  {
    icon: Users,
    title: 'Background Checked',
    description: 'All team members undergo thorough background checks.'
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'Safe, non-toxic cleaning products for your family and pets.'
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    description: 'We work around your schedule, including weekends.'
  }
];

const stats = [
  { number: '500+', label: 'Happy Customers' },
  { number: '16 Years', label: 'Experience' },
  { number: '24/7', label: 'Support Available' },
  { number: '100%', label: 'Satisfaction Guarantee' }
];

const certifications = [
  'Fully Licensed & Insured',
  'Bonded for Your Protection',
  'All Staff Background Checked',
  'Ongoing Professional Training',
  'Eco-Friendly Certified Products',
  'COVID-19 Safety Protocols'
];

export default function About() {
  return (
    <>
      <SEOHead
        title="About Self-Maid Cleaning | Family-Owned Since 2009 | Montgomery, Prattville, Selma AL"
        description="Family-owned cleaning company serving Montgomery, Prattville, Selma, Homewood, and Clanton, AL for 16 years. Fully insured, background-checked team. Eco-friendly products. 500+ happy customers."
        keywords="cleaning company Montgomery AL, Prattville cleaning service, Selma cleaning company, Homewood cleaners Alabama, Clanton cleaning service, insured cleaners Alabama, background checked cleaners, eco-friendly cleaning Montgomery, family owned cleaning business, trusted cleaners Prattville AL, experienced cleaning company Montgomery, professional cleaning team Alabama, licensed and insured cleaners Montgomery, bonded cleaning service Prattville, local cleaning company Montgomery AL, established cleaning business Alabama, reliable cleaners Prattville, Montgomery area cleaning service, best cleaning company Montgomery, top rated cleaners Prattville AL, 5 star cleaning service Montgomery, woman owned cleaning business Alabama, veteran owned cleaning Montgomery, minority owned cleaning service Prattville, BBB accredited cleaning Alabama, highly rated cleaners Montgomery, Google 5 star cleaning Prattville, Yelp best cleaning Montgomery, Nextdoor recommended cleaning Alabama, Angi certified cleaner Montgomery, HomeAdvisor approved Prattville, Thumbtack top pro cleaning Alabama, customer reviews cleaning Montgomery, testimonials cleaning Prattville, before after cleaning photos Montgomery, cleaning company values Alabama"
      />
      
      <div className="cleaning-public min-h-screen">
        <CleaningHeader />
        
        <section className="cleaning-intro"><div className="cleaning-public-wrap">
          <p className="cleaning-kicker">Self-Maid Cleaning Solutions</p><h1>About Self-Maid</h1><p>A family-owned cleaning business serving Central Alabama since 2009.</p>
        </div></section>

        {/* Company story and service standards */}
        <section className="py-16 bg-[var(--clean-surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-primary font-semibold mb-4"><Star className="w-5 h-5 fill-[var(--clean-gold)]"/> Established 2009</div>
                <h2 className="cleaning-content-title mb-6">A company built on care.</h2>
                <div className="space-y-4 text-muted-foreground text-lg">
                  <p>Self-Maid was founded to deliver a level of cleanliness, consistency and professionalism that clients can feel the moment they enter their space.</p>
                  <p>From residential homes to rental properties and commercial spaces, each service begins with a clear understanding of the property, its condition and the customer's priorities.</p>
                  <p>Self-Maid coordinates service with eligible cleaning professionals and confirms availability and scope before booking. Our focus is a dependable customer experience, clear communication and consistent quality.</p>
                </div>
              </div>
              <Card className="bg-white dark:bg-slate-800 shadow-xl">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6"><div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><Award className="w-6 h-6 text-primary"/></div><div><h3 className="text-xl font-bold">The Self-Maid standard</h3><p className="text-muted-foreground text-sm">Care in every detail</p></div></div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5"/><span>Personalized quotes based on actual scope, size and condition.</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5"/><span>Provider eligibility and availability confirmed before service.</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5"/><span>Clear expectations, attention to detail and quality-focused follow-through.</span></li>
                  </ul>
                  <p className="mt-6 border-t pt-4 text-primary font-serif text-xl italic">Your Mess is Our Masterpiece.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Certifications & Trust Badges */}
        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-center text-2xl font-bold text-foreground mb-8">Why You Can Trust Us In Your Home</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow" data-testid={`certification-${index}`}>
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main About Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Why Choose Self-Maid Cleaning?
                </h2>
                <p className="text-muted-foreground text-lg mb-6">
                  With years of experience serving Alabama communities, we understand what it takes to keep your space spotless. We confirm the scope and eligibility of the professionals who will perform each service.
                </p>
                <p className="text-muted-foreground text-lg mb-8">
                  We believe cleaning shouldn't be a chore that weighs you down. Our aim is to make every service reliable, professional and thoughtfully coordinated.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-start" data-testid={`feature-${index}`}>
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 mt-1">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="bg-[#1F2A37] rounded-2xl p-8 text-center shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} data-testid={`about-stat-${index}`}>
                      <div className="text-3xl lg:text-4xl font-bold text-[#C6A969] mb-1 font-serif">{stat.number}</div>
                      <div className="text-white/70 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Mission Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
            <Card className="p-8 bg-primary/5 border-primary/20">
              <CardContent className="p-0">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Through hard work and meticulous attention to detail, we're committed to serving our 
                  Alabama community by creating clean, peaceful spaces where families and businesses can thrive. 
                  We believe that a spotless environment fosters peace of mind, and we're dedicated to helping 
                  our neighbors enjoy the comfort and tranquility they deserve.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#1F2A37] py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4 font-serif italic">
              Ready to Experience the Self-Maid Difference?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Join hundreds of satisfied customers across Alabama and discover professional cleaning you can count on.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:334-669-4824"
                className="cleaning-primary"
                data-testid="about-cta-phone"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call (334) 669-4824
              </a>
              <a 
                href="/quote" 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-lg text-lg font-bold transition-colors"
                data-testid="about-cta-contact"
              >
                Get Free Quote
              </a>
            </div>
          </div>
        </section>

        <CleaningFooter />
      </div>
    </>
  );
}
