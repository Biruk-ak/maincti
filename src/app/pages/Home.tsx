import { motion } from 'motion/react';
import { ArrowRight, Code, Cpu, Calendar, Sparkles, Award, Users, TrendingUp, CheckCircle2, Star, Zap, Heart, BookOpen, Target, Briefcase, Quote } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

// Import Figma assets
import imgHeroIllustration from "figma:asset/5a46c4d69160aaa14e8740bc86fa0975873856c7.png";

export function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#123458] via-[#1a4570] to-[#123458] min-h-screen pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#D9A20E]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D9A20E]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-block bg-[#D9A20E]/20 backdrop-blur-sm px-4 py-2 rounded-full text-[#D9A20E] mb-6 border border-[#D9A20E]/30">
                  <span className="font-semibold">Digital Skills For All • Addis Ababa, Ethiopia</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Your Path to{' '}
                  <span className="text-[#D9A20E]">Digital</span>
                  <br />
                  Excellence
                </h1>
                <p className="text-white/80 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
                  Master digital marketing, web development, and tech skills with <span className="text-[#D9A20E] font-semibold">international-standard training</span> adapted to the Ethiopian context.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/contact"
                      className="bg-[#D9A20E] text-[#123458] px-8 py-4 rounded-full font-bold text-lg inline-flex items-center justify-center gap-3 shadow-2xl hover:shadow-[#D9A20E]/50 transition-all"
                    >
                      <Calendar className="w-5 h-5" />
                      Register Now
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/about"
                      className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center justify-center gap-3 border-2 border-white/20 hover:bg-white/20 transition-all"
                    >
                      Learn More
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-3 gap-6 mt-12"
              >
                <div>
                  <div className="text-3xl font-bold text-[#D9A20E]" style={{ fontFamily: 'var(--font-display)' }}>8+</div>
                  <div className="text-white/60 text-sm">Courses</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#D9A20E]" style={{ fontFamily: 'var(--font-display)' }}>100+</div>
                  <div className="text-white/60 text-sm">Enrolled Trainees</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#D9A20E]" style={{ fontFamily: 'var(--font-display)' }}>100%</div>
                  <div className="text-white/60 text-sm">Job Opportunity</div>
                </div>
              </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative">
                <img
                  src={imgHeroIllustration}
                  alt="Digital skills training"
                  className="w-full h-auto drop-shadow-2xl rounded-3xl"
                />
                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-2xl border-4 border-[#D9A20E]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#D9A20E] rounded-xl flex items-center justify-center">
                      <Code className="w-6 h-6 text-[#123458]" />
                    </div>
                    <div>
                      <div className="text-[#123458] font-bold">Digital Marketing</div>
                      <div className="text-[#123458]/60 text-sm">Expert Training</div>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-2xl border-4 border-[#123458]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#123458] rounded-xl flex items-center justify-center">
                      <Cpu className="w-6 h-6 text-[#D9A20E]" />
                    </div>
                    <div>
                      <div className="text-[#123458] font-bold">Certified</div>
                      <div className="text-[#123458]/60 text-sm">Get Certified</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Why Choose CTI */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-[#D9A20E]/10 px-4 py-2 rounded-full text-[#D9A20E] font-semibold mb-4">
              Why Choose Us
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#123458] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Bridging The Educational Gap
            </h2>
            <p className="text-[#123458]/70 text-lg max-w-2xl mx-auto">
              At California Training Institute, we provide exceptional digital education with international-standard curricula adapted to local context
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: 'Qualified Trainers', desc: 'Learn from industry experts with extensive experience in digital marketing and technology.' },
              { icon: Sparkles, title: 'Get Certified', desc: 'Receive standardized certifications upon course completion recognized by industry.' },
              { icon: Users, title: 'Flexible Schedule', desc: 'Choose from various class schedules designed to accommodate your availability.' },
              { icon: TrendingUp, title: 'Job Opportunities', desc: 'Top-performing trainees get access to job opportunities from our partner companies.' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-[#123458]/5 to-transparent border-2 border-[#123458]/10 rounded-2xl p-6 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-[#D9A20E] rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#123458] mb-3">{item.title}</h3>
                <p className="text-[#123458]/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="bg-gradient-to-b from-[#123458]/5 to-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-[#123458]/10 px-4 py-2 rounded-full text-[#123458] font-semibold mb-4">
              Our Courses
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#123458] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Dive Into <span className="text-[#D9A20E]">Excellence</span>
            </h2>
            <p className="text-[#123458]/70 text-lg max-w-2xl mx-auto">
              Courses designed to nurture skills and expertise for meaningful careers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: 'Digital Marketing',
                desc: 'Master digital marketing techniques, strategies, and tools to excel in the corporate world of marketing and advertising.',
                color: 'from-blue-500 to-blue-600',
                projects: ['Basic Digital Marketing', 'Advanced Techniques', 'Campaign Management']
              },
              {
                icon: Code,
                title: 'Website Development',
                desc: 'Learn HTML, CSS, JavaScript, and WordPress to create functional and visually appealing websites.',
                color: 'from-green-500 to-green-600',
                projects: ['HTML & CSS', 'JavaScript', 'WordPress CMS']
              },
              {
                icon: Sparkles,
                title: 'SEO & Social Media',
                desc: 'Optimize website visibility and manage social media platforms to engage audiences effectively.',
                color: 'from-purple-500 to-purple-600',
                projects: ['Search Engine Optimization', 'Social Media Management', 'Content Strategy']
              },
              {
                icon: Briefcase,
                title: 'Cyber Security & IT',
                desc: 'Secure digital assets, prevent cyber threats, and provide IT support with industry-standard practices.',
                color: 'from-pink-500 to-pink-600',
                projects: ['Network Security', 'IT Support', 'Incident Response']
              },
            ].map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border-2 border-[#123458]/10 hover:shadow-2xl transition-all"
              >
                <div className={`bg-gradient-to-r ${course.color} p-6`}>
                  <course.icon className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-[#123458]/70 mb-4 leading-relaxed">{course.desc}</p>
                  <div className="space-y-2">
                    {course.projects.map((project, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[#123458]">
                        <CheckCircle2 className="w-4 h-4 text-[#D9A20E]" />
                        <span>{project}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/zones"
              className="inline-flex items-center gap-2 bg-[#123458] text-white px-8 py-4 rounded-full font-bold hover:bg-[#1a4570] transition-all"
            >
              See All Courses
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-[#D9A20E]/10 px-4 py-2 rounded-full text-[#D9A20E] font-semibold mb-4">
              Learning Benefits
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#123458] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              What Makes Us Different
            </h2>
            <p className="text-[#123458]/70 text-lg max-w-2xl mx-auto">
              California Training Institute provides more than just courses—we offer a comprehensive learning experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Free Resources',
                desc: 'Access to free tools and resources for future practice and continuous learning.',
                highlights: ['Digital Marketing Tools', 'Learning Materials', 'Templates & Guides']
              },
              {
                title: 'International Standards',
                desc: 'Learn international-standard knowledge adapted to the Ethiopian and local context.',
                highlights: ['Global Best Practices', 'Local Adaptation', 'Industry-Relevant Skills']
              },
              {
                title: 'Practical Training',
                desc: 'Hands-on experience with real projects and industry-standard certifications.',
                highlights: ['Live Projects', 'Certification', 'Career Support']
              },
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-[#123458] to-[#1a4570] rounded-3xl p-8 text-white hover:shadow-2xl transition-all"
              >
                <h3 className="text-2xl font-bold mb-3">{program.title}</h3>
                <p className="text-white/80 mb-6 leading-relaxed">{program.desc}</p>
                <div className="space-y-2">
                  {program.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-[#D9A20E]" />
                      <span className="text-sm text-white/90">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-[#123458]/5 to-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-[#123458]/10 px-4 py-2 rounded-full text-[#123458] font-semibold mb-4">
              Student Testimonials
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#123458] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              What People <span className="text-[#D9A20E]">Say About Us</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Zowi Kiya',
                role: 'Digital Marketing Graduate',
                quote: 'CTI is the best digital marketing training institute in Ethiopia. They provide international digital marketing courses with practice.',
                rating: 5
              },
              {
                name: 'Maya Mohammed',
                role: 'Course Participant',
                quote: 'I would recommend this place to anyone looking to further their skill set into the digital marketing field. My experience has been amazing.',
                rating: 5
              },
              {
                name: 'Bruktawit Negussie',
                role: 'Graduate',
                quote: 'Highly recommend digital marketing school in Addis. I learnt a lot and had a very good time at CTI.',
                rating: 5
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#123458]/10 hover:shadow-xl transition-all"
              >
                <Quote className="w-10 h-10 text-[#D9A20E] mb-4" />
                <p className="text-[#123458]/80 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D9A20E] text-[#D9A20E]" />
                  ))}
                </div>
                <div>
                  <div className="font-bold text-[#123458]">{testimonial.name}</div>
                  <div className="text-sm text-[#123458]/60">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-[#123458]/10 px-4 py-2 rounded-full text-[#123458] font-semibold mb-4">
              See It In Action
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#123458] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Our Learning <span className="text-[#D9A20E]">Environment</span>
            </h2>
            <p className="text-[#123458]/70 text-lg max-w-2xl mx-auto">
              Take a look at our training facilities and see our students in action
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              'https://images.unsplash.com/photo-1603354351226-d82bd4a635a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMHByb2dyYW1taW5nJTIwZWR1Y2F0aW9uJTIwa2lkc3xlbnwxfHx8fDE3NzYxNzIwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
              'https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHN0dWRlbnRzJTIwY29tcHV0ZXIlMjBzY2llbmNlfGVufDF8fHx8MTc3NjE3MjA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
              'https://images.unsplash.com/photo-1740205644066-0ca1535e19ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGNyZWF0aXZlJTIwdGVjaG5vbG9neSUyMHdvcmtzaG9wfGVufDF8fHx8MTc3NjE3MjA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="relative rounded-3xl overflow-hidden shadow-lg group cursor-pointer"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-110 duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123458]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-bold">View Gallery</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-[#123458] text-white px-8 py-4 rounded-full font-bold hover:bg-[#1a4570] transition-all"
            >
              View Full Gallery
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#123458] to-[#1a4570] py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D9A20E] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D9A20E] rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to Start Your <span className="text-[#D9A20E]">Digital Journey?</span>
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Enroll now for our transformative learning journey and let's build success together. Discover courses tailored to enhance your expertise.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="bg-[#D9A20E] text-[#123458] px-10 py-5 rounded-full font-bold text-lg inline-flex items-center gap-3 shadow-2xl hover:shadow-[#D9A20E]/50 transition-all"
                >
                  <Calendar className="w-6 h-6" />
                  Register Now
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/zones"
                  className="bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-full font-bold text-lg inline-flex items-center gap-3 border-2 border-white/20 hover:bg-white/20 transition-all"
                >
                  View Courses
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </motion.div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <BookOpen className="w-8 h-8 text-[#D9A20E] mx-auto mb-2" />
                <div className="text-white/60 text-sm">Free Resources</div>
              </div>
              <div>
                <Award className="w-8 h-8 text-[#D9A20E] mx-auto mb-2" />
                <div className="text-white/60 text-sm">Get Certified</div>
              </div>
              <div>
                <Users className="w-8 h-8 text-[#D9A20E] mx-auto mb-2" />
                <div className="text-white/60 text-sm">Flexible Schedule</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/zones" className="group">
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-[#123458] to-[#1a4570] rounded-3xl p-8 text-white h-full transition-all group-hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-[#D9A20E] rounded-2xl flex items-center justify-center mb-6">
                  <Code className="w-8 h-8 text-[#123458]" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  Our Courses
                </h3>
                <p className="text-white/80 mb-6">
                  Explore our comprehensive courses in digital marketing, web development, and more
                </p>
                <div className="flex items-center gap-2 text-[#D9A20E] font-semibold">
                  Discover Courses <ArrowRight className="w-5 h-5" />
                </div>
              </motion.div>
            </Link>

            <Link to="/about" className="group">
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-[#D9A20E] rounded-3xl p-8 text-[#123458] h-full transition-all group-hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-[#123458] rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-[#D9A20E]" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  About CTI
                </h3>
                <p className="text-[#123458]/80 mb-6">
                  Learn about our mission to provide world-class digital education in Ethiopia
                </p>
                <div className="flex items-center gap-2 text-[#123458] font-semibold">
                  Learn More <ArrowRight className="w-5 h-5" />
                </div>
              </motion.div>
            </Link>

            <Link to="/contact" className="group">
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white border-4 border-[#123458] rounded-3xl p-8 text-[#123458] h-full transition-all group-hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-[#D9A20E] rounded-2xl flex items-center justify-center mb-6">
                  <Calendar className="w-8 h-8 text-[#123458]" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  Get Started
                </h3>
                <p className="text-[#123458]/70 mb-6">
                  Contact us to learn more about our courses and enrollment process
                </p>
                <div className="flex items-center gap-2 text-[#D9A20E] font-semibold">
                  Contact Us <ArrowRight className="w-5 h-5" />
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
