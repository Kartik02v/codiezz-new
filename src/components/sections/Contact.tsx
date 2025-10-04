'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative bg-deep-space">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 20% 50%, rgba(123,47,255,0.1) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk text-white mb-4">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Ready to transform your ideas into reality? Get in touch with us today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name Input */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-midnight-black border border-dark-gray rounded-lg text-white placeholder-transparent peer focus:border-electric-cyan focus:outline-none transition-colors"
                    placeholder="Name"
                  />
                  <label className="absolute left-4 -top-2.5 bg-midnight-black px-2 text-sm text-silver peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:bg-midnight-black peer-focus:text-electric-cyan transition-all">
                    Name
                  </label>
                </motion.div>

                {/* Email Input */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-midnight-black border border-dark-gray rounded-lg text-white placeholder-transparent peer focus:border-electric-cyan focus:outline-none transition-colors"
                    placeholder="Email"
                  />
                  <label className="absolute left-4 -top-2.5 bg-midnight-black px-2 text-sm text-silver peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:bg-midnight-black peer-focus:text-electric-cyan transition-all">
                    Email
                  </label>
                </motion.div>
              </div>

              {/* Subject Input */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-midnight-black border border-dark-gray rounded-lg text-white placeholder-transparent peer focus:border-electric-cyan focus:outline-none transition-colors"
                  placeholder="Subject"
                />
                <label className="absolute left-4 -top-2.5 bg-midnight-black px-2 text-sm text-silver peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:bg-midnight-black peer-focus:text-electric-cyan transition-all">
                  Subject
                </label>
              </motion.div>

              {/* Message Textarea */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-midnight-black border border-dark-gray rounded-lg text-white placeholder-transparent peer focus:border-electric-cyan focus:outline-none transition-colors resize-none"
                  placeholder="Message"
                />
                <label className="absolute left-4 -top-2.5 bg-midnight-black px-2 text-sm text-silver peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-sm peer-focus:bg-midnight-black peer-focus:text-electric-cyan transition-all">
                  Message
                </label>
                <span className="absolute bottom-3 right-3 text-xs text-dim-gray">
                  {formData.message.length}/500
                </span>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="relative w-full py-4 bg-gradient-primary text-white font-semibold rounded-lg overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span
                  className="relative z-10"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: isSubmitting ? 0 : 1 }}
                >
                  Send Message
                </motion.span>
                
                {isSubmitting && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  </motion.div>
                )}
                
                {submitStatus === 'success' && (
                  <motion.div
                    className="absolute inset-0 bg-matrix-green flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-white">✓ Message Sent!</span>
                  </motion.div>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Email */}
            <motion.div
              className="flex items-start gap-4 group"
              whileHover={{ x: 5 }}
            >
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Email</h3>
                <a href="mailto:hello@codiezz.com" className="text-silver hover:text-electric-cyan transition-colors">
                  hello@codiezz.com
                </a>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              className="flex items-start gap-4 group"
              whileHover={{ x: 5 }}
            >
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Phone</h3>
                <a href="tel:+1234567890" className="text-silver hover:text-electric-cyan transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              className="flex items-start gap-4 group"
              whileHover={{ x: 5 }}
            >
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Office</h3>
                <p className="text-silver">
                  123 Tech Street, Suite 100<br />
                  San Francisco, CA 94107
                </p>
              </div>
            </motion.div>

            {/* Social Media */}
            <div className="pt-8 border-t border-dark-gray">
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {['github', 'linkedin', 'twitter', 'instagram'].map((social) => (
                  <motion.a
                    key={social}
                    href={`https://${social}.com`}
                    className="w-10 h-10 bg-carbon-black rounded-full flex items-center justify-center hover:bg-gradient-primary transition-all duration-300 group"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-silver group-hover:text-white capitalize text-xs">
                      {social[0]}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}