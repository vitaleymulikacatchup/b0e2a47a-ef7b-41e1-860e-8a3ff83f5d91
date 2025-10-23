"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Car, Star, Shield, CreditCard, Users, TrendingUp, MessageSquare, Handshake } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="AutoDeal"
          button={{
            text: "Get Quote",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Find Your Perfect Car Today"
          description="Discover premium vehicles with unbeatable prices, comprehensive warranties, and exceptional customer service at AutoDeal."
          tag="Premium Cars"
          tagIcon={Car}
          imageSrc="https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          buttons={[
            {
              text: "Browse Cars",
              href: "product"
            },
            {
              text: "Get Quote",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We connect car buyers with their dream vehicles through trusted partnerships, transparent pricing, and comprehensive support that makes car purchasing simple and stress-free."
          buttons={[
            {
              text: "Learn More",
              href: "about"
            },
            {
              text: "View Inventory",
              href: "product"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="Why Choose AutoDeal"
          description="Experience the difference with our comprehensive car buying services designed to make your purchase seamless and confident."
          tag="Features"
          tagIcon={Star}
          features={[
            {
              title: "Quality Inspection",
              description: "Every vehicle undergoes rigorous multi-point inspections to ensure safety, reliability, and performance standards.",
              icon: Shield,
              button: {
                text: "Learn More",
                href: "features"
              }
            },
            {
              title: "Flexible Financing",
              description: "Get approved with competitive rates and flexible payment options tailored to your budget and credit situation.",
              icon: CreditCard,
              button: {
                text: "Get Approved",
                href: "financing"
              }
            },
            {
              title: "Expert Support",
              description: "Our experienced team provides personalized guidance throughout your entire car buying journey.",
              icon: Users,
              button: {
                text: "Contact Us",
                href: "contact"
              }
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardTwo
          title="Featured Vehicles"
          description="Explore our carefully curated selection of premium vehicles from trusted brands."
          tag="Inventory"
          tagIcon={Car}
          products={[
            {
              id: "1",
              brand: "Toyota",
              name: "Camry Hybrid LE",
              price: "$32,500",
              rating: 5,
              reviewCount: "2.1k",
              imageSrc: "https://images.pexels.com/photos/34400565/pexels-photo-34400565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Toyota Camry Hybrid LE",
              onProductClick: () => window.open('/vehicles/camry-hybrid', '_blank')
            },
            {
              id: "2",
              brand: "Honda",
              name: "CR-V EX-L",
              price: "$38,900",
              rating: 5,
              reviewCount: "1.8k",
              imageSrc: "https://images.pexels.com/photos/27497542/pexels-photo-27497542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Honda CR-V EX-L",
              onProductClick: () => window.open('/vehicles/crv-exl', '_blank')
            },
            {
              id: "3",
              brand: "Ford",
              name: "F-150 XLT",
              price: "$45,200",
              rating: 4,
              reviewCount: "3.2k",
              imageSrc: "https://images.pexels.com/photos/16033911/pexels-photo-16033911.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Ford F-150 XLT",
              onProductClick: () => window.open('/vehicles/f150-xlt', '_blank')
            },
            {
              id: "4",
              brand: "BMW",
              name: "M3 Competition",
              price: "$78,900",
              rating: 5,
              reviewCount: "892",
              imageSrc: "https://images.pexels.com/photos/17623967/pexels-photo-17623967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "BMW M3 Competition",
              onProductClick: () => window.open('/vehicles/m3-competition', '_blank')
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardTwo
          title="Proven Track Record"
          description="Numbers that speak to our commitment to customer satisfaction and quality service."
          tag="Statistics"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              value: "15,000+",
              description: "Cars Sold Successfully"
            },
            {
              id: "2",
              value: "98%",
              description: "Customer Satisfaction Rate"
            },
            {
              id: "3",
              value: "25+",
              description: "Years of Experience"
            },
            {
              id: "4",
              value: "50+",
              description: "Trusted Brand Partners"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Team"
          description="Experienced professionals dedicated to helping you find the perfect vehicle."
          tag="Team"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Michael Rodriguez",
              role: "Sales Manager",
              imageSrc: "https://images.pexels.com/photos/4895435/pexels-photo-4895435.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              socialLinks: [{
                icon: "Linkedin",
                url: "https://linkedin.com/in/michael-rodriguez"
              }]
            },
            {
              id: "2",
              name: "Sarah Chen",
              role: "Finance Specialist",
              imageSrc: "https://images.pexels.com/photos/8942091/pexels-photo-8942091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              socialLinks: [{
                icon: "Linkedin",
                url: "https://linkedin.com/in/sarah-chen"
              }]
            },
            {
              id: "3",
              name: "David Thompson",
              role: "Customer Advisor",
              imageSrc: "https://images.pexels.com/photos/7144177/pexels-photo-7144177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              socialLinks: [{
                icon: "Linkedin",
                url: "https://linkedin.com/in/david-thompson"
              }]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Real experiences from satisfied customers who found their perfect vehicle with us."
          tag="Reviews"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Jennifer Martinez",
              role: "Marketing Director",
              testimonial: "AutoDeal made car buying effortless. Their team was professional, transparent about pricing, and helped me find exactly what I needed within my budget.",
              imageSrc: "https://images.pexels.com/photos/4173201/pexels-photo-4173201.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Robert Kim",
              role: "Business Owner",
              testimonial: "Outstanding service from start to finish. The financing process was smooth, and I drove away with confidence knowing I got a great deal on a quality vehicle.",
              imageSrc: "https://images.pexels.com/photos/9520199/pexels-photo-9520199.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "Lisa Johnson",
              role: "Teacher",
              testimonial: "The inspection report gave me complete peace of mind. AutoDeal's commitment to quality and customer service exceeded my expectations.",
              imageSrc: "https://images.pexels.com/photos/5710218/pexels-photo-5710218.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "4",
              name: "Alex Wong",
              role: "Software Engineer",
              testimonial: "Fast, reliable, and trustworthy. I've already recommended AutoDeal to three friends who are all extremely happy with their purchases.",
              imageSrc: "https://images.pexels.com/photos/5158246/pexels-photo-5158246.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofTwo
          title="Trusted Brand Partners"
          description="We work with leading automotive brands to bring you the best vehicles and service."
          tag="Partners"
          tagIcon={Handshake}
          logos={[
            "https://images.pexels.com/photos/18234150/pexels-photo-18234150.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/18234150/pexels-photo-18234150.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/104372/pexels-photo-104372.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Ready to Find Your Next Car?"
          description="Get personalized recommendations and competitive quotes from our experienced team."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: false
            },
            {
              name: "budget",
              type: "text",
              placeholder: "Budget Range",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your ideal vehicle or any specific requirements...",
            rows: 4,
            required: false
          }}
          imageSrc="https://images.pexels.com/photos/376674/pexels-photo-376674.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Modern car showroom"
          buttonText="Get Quote"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Inventory",
              items: [
                {
                  label: "New Cars",
                  href: "new-cars"
                },
                {
                  label: "Used Cars",
                  href: "used-cars"
                },
                {
                  label: "Certified Pre-Owned",
                  href: "certified"
                },
                {
                  label: "Trade-In",
                  href: "trade-in"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Financing",
                  href: "financing"
                },
                {
                  label: "Insurance",
                  href: "insurance"
                },
                {
                  label: "Extended Warranty",
                  href: "warranty"
                },
                {
                  label: "Service Center",
                  href: "service"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Careers",
                  href: "careers"
                },
                {
                  label: "Reviews",
                  href: "reviews"
                }
              ]
            }
          ]}
          copyrightText="© 2025 | AutoDeal - Premium Car Sales"
        />
      </div>
    </ThemeProvider>
  );
}