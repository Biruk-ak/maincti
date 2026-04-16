import React from 'react';
import { motion } from 'motion/react';
import { Code, Target, Search, Share2, Shield, Palette, Layers, TrendingUp } from 'lucide-react';

import imgDigitalMarketing from "figma:asset/1c63d0734d330886e8f6e945d940a0eb8ed3225f.png";
import imgBasicMarketing from "figma:asset/21609997b2b1b5544377a435abcfb0825cd4dc3e.png";
import imgSEO from "figma:asset/21ac6af7d82d2465bd5b6dc54c72a3cd39866473.png";

export function Zones() {
  return (
    <div className="pt-24 overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#123458] to-[#1a4570] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-[#D9A20E]/20 backdrop-blur-sm px-4 py-2 rounded-full text-[#D9A20E] mb-4 border border-[#D9A20E]/30">
              <span className="font-semibold">OUR COURSES</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Comprehensive Courses for{' '}
              <span className="text-[#D9A20E]">Digital Excellence</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
              Designed to nurture skills and expertise for meaningful and successful careers
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <CourseCard
              icon={<Target className="w-12 h-12" />}
              title="Basic Digital Marketing"
              description="Detailed program of digital techniques that enable you to make the most of all available tools and develop the best strategies to meet your marketing goals."
              features={[
                "Marketing fundamentals",
                "Digital marketing strategies",
                "Campaign planning and execution",
                "Marketing analytics and metrics",
                "Practical hands-on projects"
              ]}
              image={imgBasicMarketing}
              color="#123458"
              delay={0}
            />
            <CourseCard
              icon={<TrendingUp className="w-12 h-12" />}
              title="Advanced Digital Marketing"
              description="Everything you need to succeed in the corporate world of marketing and advertising with advanced strategies and techniques."
              features={[
                "Advanced marketing strategies",
                "Marketing automation",
                "Data-driven decision making",
                "Multi-channel campaigns",
                "ROI optimization"
              ]}
              image={imgDigitalMarketing}
              color="#D9A20E"
              delay={0.1}
            />
            <CourseCard
              icon={<Search className="w-12 h-12" />}
              title="Search Engine Optimization"
              description="Optimize website content and structure to enhance visibility in search engine results with keyword research and link building strategies."
              features={[
                "Keyword research techniques",
                "On-page optimization",
                "Link building strategies",
                "Technical SEO",
                "SEO analytics and reporting"
              ]}
              image={imgSEO}
              color="#123458"
              delay={0.2}
            />
            <CourseCard
              icon={<Share2 className="w-12 h-12" />}
              title="Social Media Management"
              description="Create, schedule, and analyze content across various social media platforms to engage audiences and build brand presence effectively."
              features={[
                "Social media strategy",
                "Content creation and curation",
                "Platform management",
                "Community engagement",
                "Analytics and reporting"
              ]}
              image={imgBasicMarketing}
              color="#D9A20E"
              delay={0.3}
            />
            <CourseCard
              icon={<Code className="w-12 h-12" />}
              title="Website Development"
              description="Build and design websites using HTML, CSS, JavaScript, and WordPress to create functional and visually appealing online experiences."
              features={[
                "HTML & CSS fundamentals",
                "JavaScript programming",
                "WordPress CMS",
                "Responsive web design",
                "Web development best practices"
              ]}
              image={imgDigitalMarketing}
              color="#123458"
              delay={0.4}
            />
            <CourseCard
              icon={<Palette className="w-12 h-12" />}
              title="Digital Content Creation"
              description="Craft compelling digital content including writing, graphic design, video production, and multimedia storytelling to engage audiences."
              features={[
                "Content writing strategies",
                "Graphic design basics",
                "Video production",
                "Multimedia storytelling",
                "Content optimization"
              ]}
              image={imgSEO}
              color="#D9A20E"
              delay={0.5}
            />
            <CourseCard
              icon={<Layers className="w-12 h-12" />}
              title="Digital Skills (8 Levels)"
              description="Comprehensive program covering digital competencies from foundational concepts to advanced skills like coding and data analytics."
              features={[
                "Computer literacy",
                "Internet basics",
                "Digital tools mastery",
                "Advanced coding",
                "Data analytics fundamentals"
              ]}
              image={imgBasicMarketing}
              color="#123458"
              delay={0.6}
            />
            <CourseCard
              icon={<Shield className="w-12 h-12" />}
              title="Cyber Security & IT Support"
              description="Secure digital assets, prevent cyber threats, and troubleshoot technical issues with network security and IT infrastructure management."
              features={[
                "Network security basics",
                "Encryption techniques",
                "Incident response",
                "IT support fundamentals",
                "Infrastructure management"
              ]}
              image={imgDigitalMarketing}
              color="#D9A20E"
              delay={0.7}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#123458] to-[#1a4570] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to Start Your <span className="text-[#D9A20E]">Learning Journey?</span>
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Register now and begin your transformative digital skills education
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-[#D9A20E] text-[#123458] px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-[#D9A20E]/50 transition-all"
            >
              Register Now
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function CourseCard({
  icon,
  title,
  description,
  features,
  image,
  color,
  delay
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  image: string;
  color: string;
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group"
    >
      <div className="bg-white border-2 border-black rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-2xl">
        <div className="aspect-video overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="p-8">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-white"
            style={{ backgroundColor: color }}
          >
            {icon}
          </div>
          <h3 className="text-[#123458] text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            {title}
          </h3>
          <p className="text-[#123458]/70 text-lg mb-6 leading-relaxed">
            {description}
          </p>
          <div className="space-y-2">
            <div className="text-[#123458] font-semibold text-sm mb-3">What You'll Learn:</div>
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#D9A20E] rounded-full mt-2 flex-shrink-0" />
                <p className="text-[#123458]/70 text-sm">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
