import { motion } from 'motion/react';
import imgBasicMarketing from "figma:asset/21609997b2b1b5544377a435abcfb0825cd4dc3e.png";
import imgDigitalMarketing from "figma:asset/1c63d0734d330886e8f6e945d940a0eb8ed3225f.png";
import imgSEO from "figma:asset/21ac6af7d82d2465bd5b6dc54c72a3cd39866473.png";
import imgStudent from "figma:asset/476d63f0eddf6bfef7cf10c287ae1b2e29bc8b53.png";

export function Gallery() {
  const images = [
    { src: imgBasicMarketing, title: "Digital Marketing Class", category: "Training" },
    { src: imgDigitalMarketing, title: "Web Development Workshop", category: "Development" },
    { src: imgSEO, title: "SEO Training Session", category: "SEO" },
    { src: imgStudent, title: "Student Success", category: "Students" },
    { src: imgBasicMarketing, title: "Team Collaboration", category: "Collaboration" },
    { src: imgDigitalMarketing, title: "Cyber Security Lab", category: "IT Security" },
    { src: imgSEO, title: "Social Media Workshop", category: "Social Media" },
    { src: imgStudent, title: "Graduate Celebration", category: "Graduates" },
    { src: imgBasicMarketing, title: "Content Creation", category: "Training" },
  ];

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
              <span className="font-semibold">GALLERY</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Our Learning <span className="text-[#D9A20E]">Environment</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
              Real photos from our training sessions showing students learning, collaborating, and succeeding
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123458]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <div className="font-bold text-lg mb-1">{img.title}</div>
                    <div className="text-sm text-[#D9A20E]">{img.category}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 bg-gradient-to-br from-[#123458] to-[#1a4570] rounded-3xl p-12 text-white"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center" style={{ fontFamily: 'var(--font-display)' }}>
              Our Impact in Numbers
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#D9A20E] mb-2" style={{ fontFamily: 'var(--font-display)' }}>100+</div>
                <div className="text-white/80">Enrolled Trainees</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#D9A20E] mb-2" style={{ fontFamily: 'var(--font-display)' }}>10+</div>
                <div className="text-white/80">Classes Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#D9A20E] mb-2" style={{ fontFamily: 'var(--font-display)' }}>8</div>
                <div className="text-white/80">Courses Offered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#D9A20E] mb-2" style={{ fontFamily: 'var(--font-display)' }}>100%</div>
                <div className="text-white/80">Satisfaction Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[#123458] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to <span className="text-[#D9A20E]">Get Started?</span>
            </h2>
            <p className="text-[#123458]/70 text-lg mb-8 max-w-2xl mx-auto">
              Register now and join our community of digital professionals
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
