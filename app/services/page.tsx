'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Search,
  Lightbulb,
  Rocket,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

const process = [
  {
    number: '01',
    title: 'Performance Marketing',
    icon: Search,
    description:
      'Data-driven campaigns engineered to optimize your acquisition costs and maximize your overall return on investment.',
    features: [
      'ROI & ROAS Optimization',
      'Data Tracking & Analytics',
      'Audience Attribution',
      'Conversion-Led Growth',
    ],
    rotate: '-5deg',
  },
  {
    number: '02',
    title: 'PPC Marketing',
    icon: Lightbulb,
    description:
      'High-intent pay-per-click search campaigns that put your brand directly in front of active buyers at the perfect moment.',
    features: [
      'Google & Bing Search Ads',
      'Intent Keyword Bidding',
      'Ad Copy Optimization',
      'Cost-Per-Click Reduction',
    ],
    rotate: '3deg',
  },
  {
    number: '03',
    title: 'Paid Media',
    icon: Rocket,
    description:
      'Scalable social and display advertising strategies that capture attention and build predictable customer acquisition funnels.',
    features: [
      'Meta & LinkedIn Ads',
      'Retargeting Campaigns',
      'Creative Asset Strategy',
      'Audience Lookalike Scaling',
    ],
    rotate: '-3deg',
  },
  {
    number: '04',
    title: 'SEO Service',
    icon: TrendingUp,
    description:
      'Dominating search engine results to secure sustainable organic growth, authority, and a continuous stream of organic leads.',
    features: [
      'Technical SEO Audits',
      'On-Page Optimization',
      'Authority Link Building',
      'Local & Global SEO',
    ],
    rotate: '5deg',
  },
  {
    number: '05',
    title: 'Content Marketing',
    icon: Search,
    description:
      'Creating high-value content assets mapped across your buyer persona journeys to capture, nurture, and close leads.',
    features: [
      'Blogs & In-Depth Guides',
      'Lead Generation Magnets',
      'Funnel-Based Copywriting',
      'Brand Authority Building',
    ],
    rotate: '-2deg',
  },
  {
    number: '06',
    title: 'Mobile Performance',
    icon: Lightbulb,
    description:
      'Optimizing marketing structures for fast, frictionless mobile experiences and highly-effective mobile app user acquisition.',
    features: [
      'Mobile App Marketing',
      'Mobile UX Optimization',
      'App Store Optimization (ASO)',
      'Cross-Device Tracking',
    ],
    rotate: '2deg',
  },
  {
    number: '07',
    title: 'Programmatic Advertising',
    icon: Rocket,
    description:
      'Leveraging advanced Demand-Side Platforms (DSPs) and real-time bidding algorithms to purchase hyper-targeted ad placements instantly.',
    features: [
      'DSP Software Integration',
      'Real-Time Bidding (RTB)',
      'Behavioral Data Targeting',
      'Premium Inventory Access',
    ],
    rotate: '-4deg',
  },
  {
    number: '08',
    title: 'Brand Promotion',
    icon: TrendingUp,
    description:
      'Elevating market presence and cultivating lasting consumer trust through strategic omni-channel awareness initiatives.',
    features: [
      'Brand Equity & Voice',
      'Omni-Channel Campaigns',
      'Influencer & PR Outreach',
      'Top-of-Mind Awareness',
    ],
    rotate: '4deg',
  },
];

export default function ServicesProcess() {
  return (
    <section className="process-section">

      <div className="container">

        <span className="section-tag">
          OUR PROCESS
        </span>

        <h2 className="section-title">
          From Strategy to
          <span> Measurable Growth</span>
        </h2>

        <p className="section-description">
          Every successful campaign follows a proven framework. We don't just
          provide marketing services—we build predictable growth systems.
        </p>

        <div className="timeline">

          {/* SVG Connector */}

          <svg
            className="timeline-line"
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
          >
            <path
              d="
              M70 120
              C180 10 280 10 360 120
              S560 230 650 120
              S860 10 960 120
              S1100 220 1160 120
              "
              fill="none"
              stroke="#ff8a00"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8 8"
            />
          </svg>

          {process.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="process-card"
                style={{
                  transform: `rotate(${item.rotate})`,
                }}
              >
                <div className="card-glow"></div>

                <div className="card-number">
                  {item.number}
                </div>

                <div className="icon-wrapper">
                  <Icon size={20} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <ul>

                  {item.features.map((feature) => (

                    <li key={feature}>
                      <CheckCircle2 size={14} />
                      {feature}
                    </li>

                  ))}

                </ul>

              </div>
            );
          })}
        </div>

        <div className="process-footer">

          <Link href="/contact" className="primary-btn">
            Start Your Growth Journey
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}