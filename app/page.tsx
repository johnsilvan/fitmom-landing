'use client';

import { motion } from 'framer-motion';
import { ClockIcon, ShieldCheckIcon, EyeIcon } from '@heroicons/react/24/outline';
import EmailSignup from './components/EmailSignup';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-50">
      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Your AI Fitness Coach
            <span className="block text-rose-600">for New Moms</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
            Safe, postpartum workouts with real-time form tracking.
            <span className="block mt-2">No gym. No guesswork. Just your phone.</span>
          </p>

          {/* Email Signup Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <EmailSignup variant="hero" />
          </motion.div>

          {/* Trust Badge */}
          <p className="mt-8 text-sm text-gray-500">
            Join <strong>1,000+</strong> moms getting early access
          </p>
        </motion.div>
      </section>

      {/* The Problem Section */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            You're not alone in this struggle
          </h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              {
                icon: ClockIcon,
                gradient: "from-rose-400 to-orange-400",
                title: "No Time for the Gym",
                description: "Between feeding schedules and nap times, finding an hour to leave home feels impossible."
              },
              {
                icon: ShieldCheckIcon,
                gradient: "from-rose-400 to-pink-500",
                title: "Scared of Injury",
                description: "Worried about diastasis recti, pelvic floor damage, or doing exercises wrong without guidance."
              },
              {
                icon: EyeIcon,
                gradient: "from-pink-400 to-purple-400",
                title: "Need Real Accountability",
                description: "Video workouts are easy to skip or do incorrectly. You need something that actually watches you."
              }
            ].map((problem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${problem.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <problem.icon className="w-10 h-10 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{problem.title}</h3>
                <p className="text-gray-600 leading-relaxed">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-24 bg-gradient-to-b from-rose-50 to-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">
            Meet Your AI Coach
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            The first fitness app that actually watches your form and coaches you in real-time
          </p>

          <div className="max-w-4xl mx-auto space-y-16">
            {[
              {
                step: "1",
                title: "Choose Your Workout",
                description: "Pick from doctor-vetted, postpartum-safe exercises designed for your recovery stage."
              },
              {
                step: "2",
                title: "Your Camera Watches You",
                description: "Our AI tracks your body position in real-time, just like a personal trainer would."
              },
              {
                step: "3",
                title: "Get Live Feedback",
                description: "Instant corrections on your form, rep counting, and encouragement as you work out."
              }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row items-center gap-8"
              >
                <div className="flex-shrink-0 w-20 h-20 bg-rose-600 text-white rounded-full flex items-center justify-center text-3xl font-bold">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Everything You Need, Nothing You Don't
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              "Doctor-vetted postpartum exercises",
              "AI camera tracks your movements",
              "Real-time form correction",
              "15-minute workouts that fit your schedule",
              "Safe for diastasis recti & pelvic floor recovery",
              "No equipment needed to start"
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-lg text-gray-700">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-b from-rose-600 to-rose-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Be the First to Try It
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
              We're launching soon. Join the waitlist to get exclusive early access and special founding member pricing.
            </p>

            <EmailSignup variant="footer" />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">
            © 2026 FitMom AI. Built with ❤️ for new moms everywhere.
          </p>
          <p className="text-xs mt-4">
            Made by moms, for moms. Coming soon.
          </p>
        </div>
      </footer>
    </div>
  );
}
