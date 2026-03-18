import { motion } from 'framer-motion';
import InfiniteGallery from '@/components/ui/3d-gallery-photography';
import { ShoppingCart, Award, CheckCircle, Linkedin, Youtube, Instagram, Twitter, MessageCircle, Phone, Mail, MapPin, ExternalLink, Download, Star, Users, Play, BarChart3, MessageSquare, FileText, Video, RefreshCw, UserCheck, Rocket, ChevronLeft, ChevronRight, Building2, Briefcase, TrendingUp, Quote, Check, Code, Server, Layout, Brain, Database, ClipboardCheck, GraduationCap, Layers, Trophy, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState, useRef } from 'react';
import { Badge } from '@/components/ui/badge';
import CountUp from 'react-countup';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// --- BooksSection.tsx ---

const books = [
  {
    title: 'The Art of Cracking Java Interviews',
    description: 'Complete guide with 500+ interview Q&As, 300+ quizzes, system design & behavioral prep. Your one-stop guide for FAANG and product-based companies.',
    image: '/images/book-java.jpg',
    link: '#',
  },
  {
    title: 'The Art of Data Structures and Algorithms',
    description: '391-page quick reference with visual aids, brute force to optimized solutions. Ideal for college students, job seekers & interview prep.',
    image: '/images/book-dsa.jpg',
    link: '#',
  },
];

export function BooksSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Top selling{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              books
            </span>
          </h2>
        </motion.div>

        {/* Books Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {books.map((book, index) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Book Cover */}
                <div className="flex-shrink-0 mx-auto sm:mx-0">
                  <div className="w-40 h-52 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Book Info */}
                <div className="flex flex-col flex-grow text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {book.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                    {book.description}
                  </p>
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white w-full sm:w-auto">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Get this book
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


// --- CertificatesSection.tsx ---

const features = [
  'Industry-recognized certification',
  'Verified by top tech companies',
  'Shareable on LinkedIn',
  'Lifetime validity',
  'Showcases your skills',
];

export function CertificatesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-purple-600 font-semibold">Industry Recognized</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Certificates
              </span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Get job-ready with affordable, career-aligned training programs taught by expert instructors from top companies and universities. Start pursuing your career dreams today with our program and get InterviewCafe certified.
            </p>

            {/* Features List */}
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Certificate Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform z-10">
              <img
                src="/images/certificate.jpg"
                alt="InterviewCafe Certificate"
                className="w-full aspect-[3/2] object-cover"
              />
            </div>

            {/* Decorative elements */}
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="absolute -top-4 -right-4 w-24 h-24 bg-purple-200 rounded-full blur-2xl opacity-50" />
            <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }} className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-200 rounded-full blur-2xl opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// --- ContactFormSection.tsx ---

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-600' },
  { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
  { icon: Twitter, href: '#', label: 'X', color: 'hover:bg-gray-800' },
  { icon: MessageCircle, href: '#', label: 'Discord', color: 'hover:bg-indigo-600' },
];

export function ContactFormSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    query: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your submission! We will get back to you shortly.');
    setFormData({ fullName: '', email: '', mobile: '', query: '' });
  };

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Have questions?{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Request a callback
              </span>
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Our experts are here to guide you through your career journey. Get personalized advice and clear your doubts.
            </p>

            {/* Tagline */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
              <p className="text-white text-lg font-medium">
                Helping ambitious learners upskill themselves & shift to FAANG & top product based companies.
              </p>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-gray-400 text-sm mb-4 uppercase tracking-wider">Follow Us</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className={`w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white transition-colors ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-purple-400" />
                <span>+91-9701101993</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-purple-400" />
                <span>info@interviewcafe.io</span>
              </div>
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                <span>Aakriti Esta, Besided Divino Villas, Tellapur, Hyderabad, Telangana - 502032</span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.6,
                  when: "beforeChildren",
                  staggerChildren: 0.1
                }
              }
            }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <motion.h3 variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="text-2xl font-bold text-gray-900 mb-2">
                Book a <span className="text-purple-600">free counseling</span>
              </motion.h3>
              <motion.p variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="text-gray-600 text-sm mb-6">
                Fill out the form below and we&apos;ll get back to you shortly.
              </motion.p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
<div>
                  <Label htmlFor="fullName" className="text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
<div>
                  <Label htmlFor="email" className="text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
<div>
                  <Label htmlFor="mobile" className="text-gray-700">
                    Mobile Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="Enter your mobile number"
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
<div>
                  <Label htmlFor="query" className="text-gray-700">
                    Your Query
                  </Label>
                  <Textarea
                    id="query"
                    placeholder="Tell us about your query..."
                    rows={4}
                    value={formData.query}
                    onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                    className="mt-1.5 resize-none"
                  />
                </div>
                </motion.div>

                <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                  <Button
                    type="submit"
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6"
                  >
                    Request Callback
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// --- FounderSection.tsx ---

export function FounderSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Founder Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/founder.jpg"
                alt="Santosh Mishra - Founder"
                className="w-full aspect-[3/4] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
              
              {/* Name badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4">
                  <h3 className="text-xl font-bold text-gray-900">Santosh Mishra</h3>
                  <p className="text-purple-600 font-medium">Founder & CEO</p>
                  <p className="text-gray-500 text-sm">SDE @ Microsoft, Author, Public Speaker</p>
                </div>
              </div>
            </div>

            {/* LinkedIn Button */}
            <a
              href="https://www.linkedin.com/in/iamsantoshmishra/"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4"
            >
              <Button
                size="icon"
                className="bg-white/90 hover:bg-white text-blue-600 shadow-lg"
              >
                <Linkedin className="w-5 h-5" />
              </Button>
            </a>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Meet Our{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Founder
              </span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Author, public speaker and trainer with over 10 years in EdTech. Has mentored 50,000+ students, served as a judge, and been featured twice on Humans of Bombay and three times on JoshTalks, alongside top news coverage.
            </p>

            {/* As Featured In */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">As Featured In</h3>
              <p className="text-gray-600 text-sm mb-4">
                From a village lantern to the world&apos;s biggest tech stage — one story that moved a nation. Featured by The Economic Times, Humans of Bombay, Aaj Tak, Times Square New York, and many more.
              </p>
              
              {/* Media Logos */}
              <div className="flex flex-wrap gap-3">
                {['Economic Times', 'Humans of Bombay', 'Aaj Tak', 'Josh Talks', 'Times Square'].map((media) => (
                  <span
                    key={media}
                    className="px-4 py-2 bg-white rounded-lg text-gray-700 text-sm font-medium border border-gray-200"
                  >
                    {media}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://www.linkedin.com/in/iamsantoshmishra/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Linkedin className="w-4 h-4 mr-2" />
                Connect on LinkedIn
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// --- HeroSection.tsx ---

const programHighlights = [
  { icon: UserCheck, text: 'Learn from FAANG Engineers', color: 'bg-orange-100 text-orange-600' },
  { icon: BarChart3, text: 'AI-Powered Progress Tracker', color: 'bg-green-100 text-green-600' },
  { icon: MessageSquare, text: 'Company-Specific AI Mock Interviews', color: 'bg-pink-100 text-pink-600' },
  { icon: FileText, text: 'Premium Notes & Resume Templates', color: 'bg-blue-100 text-blue-600' },
  { icon: Video, text: 'Live Classes & Doubt Sessions', color: 'bg-purple-100 text-purple-600' },
  { icon: RefreshCw, text: 'Regular Content Updates', color: 'bg-teal-100 text-teal-600' },
  { icon: Users, text: 'HR & Soft Skills Training', color: 'bg-indigo-100 text-indigo-600' },
  { icon: Rocket, text: 'Job-Ready Portfolio Projects', color: 'bg-rose-100 text-rose-600' },
];

export function HeroSection() {





  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900 pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="pt-8 lg:pt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-6 bg-purple-500/20 text-purple-300 border-purple-500/30 hover:bg-purple-500/30">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse" />
                LIVE + RECORDED
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Placement{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Training Program
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-300 mb-4"
            >
              Become Placement-Ready with Just ONE Program - DSA, Full Stack, AI / ML, CS Fundamentals, Aptitude, & AI-Powered Mock Interviews.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-400 mb-8 border-l-4 border-purple-500 pl-4"
            >
              Access India&apos;s most <span className="text-white font-semibold">trusted placement training</span> - plus personalized mentorship and mock interviews.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 transition-all hover:scale-[1.02]"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Brochure
              </Button>
            </motion.div>
          </div>

          {/* Right Content - Program Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:pt-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md mx-auto lg:ml-auto"
            >
              {/* Card Header */}
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-500 p-6">
                <div className="relative z-10">
                  <p className="text-purple-100 text-sm font-semibold tracking-wider mb-1">CAMPUS</p>
                  <h3 className="text-white text-xl font-bold mb-1">TRAINING PROGRAM</h3>
                  <p className="text-purple-100 text-xs">Your Shortcut to Cracking FAANG & IT Companies</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">SM</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Santosh Mishra</p>
                      <p className="text-purple-100 text-xs">SDE @ Microsoft, Author</p>
                    </div>
                  </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              </div>

              {/* CTA Button */}
              <div className="p-4">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 rounded-xl shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40 transition-all hover:scale-[1.02]">
                  <Play className="w-4 h-4 mr-2" />
                  Book a Free Consultation Call
                </Button>
              </div>

              {/* Program Highlights */}
              <div className="px-4 pb-4">
                <h4 className="text-gray-900 font-semibold text-center mb-4">Program Highlights</h4>
                <div className="space-y-2">
                  {programHighlights.map((item, index) => (
                    <motion.div
                      key={item.text}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.color}`}>
                        <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-gray-700 text-sm">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 bg-white rounded-2xl shadow-xl p-6 lg:p-8"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Trusted by <span className="text-purple-600 font-bold"><CountUp end={50} duration={2} enableScrollSpy scrollSpyOnce />+ engineering colleges</span>, with{' '}
                  <span className="text-purple-600 font-bold"><CountUp end={50000} duration={2} separator="," enableScrollSpy scrollSpyOnce />+ Careers Transformed</span>, an average CTC of{' '}
                  <span className="text-purple-600 font-bold"><CountUp end={15} duration={2} enableScrollSpy scrollSpyOnce />+ LPA</span>, and with a{' '}
                  <span className="text-purple-600 font-bold"><CountUp end={97.8} decimals={1} duration={2} enableScrollSpy scrollSpyOnce />% success rate</span>.
                </p>
              </div>
              <div className="flex items-center justify-end gap-8">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400/50 text-yellow-400" />
                  </div>
                  <a href="#" className="text-purple-600 text-sm font-medium hover:underline">
                    20,000+ ratings
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">500K+</p>
                    <p className="text-xs text-gray-500">Community</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// --- NewsMediaSection.tsx ---

const newsArticles = [
  {
    source: 'Economic Times',
    title: 'From studying with a lantern to working for Microsoft, this farmer proved that there\'s no shortcut to success',
    excerpt: 'Once mocked for his poor English and dismissed as a fool for his scores, Santosh Mishra is now part of the software engineering team at Microsoft. The Economic Times traces his journey from a Bihar village to one of the world\'s most coveted jobs.',
    link: '#',
  },
  {
    source: 'Aaj Tak',
    title: 'बार-बार हुआ फेल, फिर बिहार के लड़के ने कैसे इंटरनेशनल कंपनी में पाई नौकरी?',
    excerpt: 'बिहार के संतोष कुमार शर्मा की सफलता की कहानी वायरल हो रही है. वह बार-बार फेल हुए, लोगों ने उन पर सवाल उठाए, लेकिन उन्होंने हार नहीं मानी. संतोष अब माइक्रोसॉफ्ट में काम करते हैं.',
    link: '',
  },
  {
    source: 'ABP News',
    title: 'किसान बनकर खेती की, लैंप में करते थे पढ़ाई, स्कूल में हुए फेल पर आज हैं माइक्रोसॉफ्ट में इंजीनियर',
    excerpt: 'संतोष मिश्रा बिहार के एक छोटे गांव में पले-बढ़े थे. उनके गांव में बिजली की समस्या थी, इस कारण वह लैंप की रोशनी में पढ़ाई किया करते थे. आज वे माइक्रोसॉफ्ट में इंजीनियर हैं.',
    link: '#',
  },
  {
    source: 'India Times',
    title: 'मां-बाप चाहते थे वो गांव में खेती करें, लोगों ने मज़ाक उड़ाया, अब Microsoft में कर रहे नौकरी',
    excerpt: 'असफलता का यह मतलब नहीं है कि आप असफल हो चुके हैं. बिहार के संतोष कुमार मिश्रा की कहानी इसी लाइन पर फिट बैठती है, जो कई बार परीक्षाओं में असफल होने के बाद आज Microsoft में नौकरी कर रहे हैं.',
    link: '#',
  },
  {
    source: 'Money Control',
    title: '\'I always failed in school\': Meet the farmer who became a Microsoft engineer',
    excerpt: 'From studying under lanterns in a remote village to working at Microsoft, Santosh Mishra has come a long way – and he\'s raring to do more.',
    link: '#',
  },
];

export function NewsMediaSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Featured in news &{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                media
              </span>
            </h2>
          </div>
          
          {/* Navigation Buttons */}
          <div className="hidden sm:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* News Cards Carousel */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {newsArticles.map((article, index) => (
            <motion.div
              key={article.source}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-[350px] snap-start"
            >
              <div className="bg-slate-50 rounded-2xl p-6 h-full flex flex-col">
                {/* Source Badge */}
                <div className="mb-4">
                  <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-medium">
                    {article.source}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-4">
                  {article.excerpt}
                </p>

                {/* Read More Link */}
                <a
                  href={article.link}
                  className="inline-flex items-center text-purple-600 font-medium text-sm hover:underline"
                >
                  Read more
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


// --- PanIndiaSection.tsx ---

const sampleImages = [
  { src: 'https://images.unsplash.com/photo-1741332966416-414d8a5b8887?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8', alt: 'Image 1' },
  { src: 'https://images.unsplash.com/photo-1754769440490-2eb64d715775?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 2' },
  { src: 'https://images.unsplash.com/photo-1758640920659-0bb864175983?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 3' },
  { src: 'https://plus.unsplash.com/premium_photo-1758367454070-731d3cc11774?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MXx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 4' },
  { src: 'https://images.unsplash.com/photo-1746023841657-e5cd7cc90d2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 5' },
  { src: 'https://images.unsplash.com/photo-1741715661559-6149723ea89a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1MHx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 6' },
  { src: 'https://images.unsplash.com/photo-1725878746053-407492aa4034?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1OHx8fGVufDB8fHx8fA%3D%3D', alt: 'Image 7' },
  { src: 'https://images.unsplash.com/photo-1752588975168-d2d7965a6d64?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2M3x8fGVufDB8fHx8fA%3D%3D', alt: 'Image 8' },
];



export function PanIndiaSection() {





  const animatedStats = [
    { value: <CountUp end={50} duration={2} enableScrollSpy scrollSpyOnce />, suffix: '+', label: 'Partner Colleges' },
    { value: <CountUp end={50000} duration={2} separator="," enableScrollSpy scrollSpyOnce />, suffix: '+', label: 'Students Mentored' },
    { value: <CountUp end={20} duration={2} enableScrollSpy scrollSpyOnce />, suffix: '+', label: 'Cities Covered' },
    { value: <CountUp end={500} duration={2} enableScrollSpy scrollSpyOnce />, suffix: '+', label: 'Seminars Delivered' },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pan-India{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Presence
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-2">
            Empowering Students Across Top Institutes
          </p>
          <p className="text-gray-500 text-sm max-w-3xl mx-auto">
            Our founder personally visits campuses to bridge the gap between academia and industry. Here are glimpses from some of our impactful seminars, workshops, and placement training sessions.
          </p>
        </motion.div>

        {/* Infinite 3D Gallery */}
        <div className="mb-12 cursor-pointer relative group">
          <InfiniteGallery
            images={sampleImages}
            speed={1.2}
            zSpacing={3}
            visibleCount={8}
            className="h-[500px] w-full rounded-2xl overflow-hidden"
          />
          <div className="absolute inset-x-0 bottom-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <span className="bg-black/50 text-white backdrop-blur-md px-4 py-2 rounded-full text-xs font-medium tracking-wide">
              Scroll or use arrows to explore
            </span>
          </div>
        </div>

        {/* Stats */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
          {animatedStats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-white rounded-2xl shadow-sm"
            >
              <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-2">
                {stat.value}{stat.suffix}
              </p>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// --- PlacementSuccessSection.tsx ---

const companies = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix',
  'Adobe', 'Salesforce', 'Oracle', 'IBM', 'Intel', 'Uber',
  'Airbnb', 'LinkedIn', 'Twitter', 'Spotify', 'Stripe', 'Square',
];

export function PlacementSuccessSection() {




  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Placement
            </span>{' '}
            Success
          </h2>
          <p className="text-gray-600 text-lg">
            Students of our Clients have Secured Placements in These Top Companies
          </p>
        </motion.div>

        {/* Placement Statistics */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <p className="text-3xl font-bold text-gray-900 mb-1"><CountUp end={1200} duration={2} separator="," enableScrollSpy scrollSpyOnce />+</p>
            <p className="text-gray-600 text-sm">Students Placed</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <Briefcase className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <p className="text-3xl font-bold text-gray-900 mb-1"><CountUp end={150} duration={2} enableScrollSpy scrollSpyOnce />+</p>
            <p className="text-gray-600 text-sm">Companies Visited</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <p className="text-3xl font-bold text-gray-900 mb-1"><CountUp end={8.5} decimals={1} duration={2} enableScrollSpy scrollSpyOnce /> LPA</p>
            <p className="text-gray-600 text-sm">Average CTC</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <p className="text-3xl font-bold text-gray-900 mb-1"><CountUp end={45} duration={2} enableScrollSpy scrollSpyOnce /> LPA</p>
            <p className="text-gray-600 text-sm">Highest CTC</p>
          </div>
          </motion.div>
        </div>

        {/* Company Logos Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden py-8"
        >
          {/* First Row - Left to Right */}
          <div className="flex animate-marquee-left mb-4">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`row1-${index}`}
                className="flex-shrink-0 mx-4 px-6 py-3 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center gap-2"
              >
                <Building2 className="w-5 h-5 text-purple-600" />
                <span className="text-gray-700 font-medium whitespace-nowrap">{company}</span>
              </div>
            ))}
          </div>

          {/* Second Row - Right to Left */}
          <div className="flex animate-marquee-right">
            {[...companies.reverse(), ...companies].map((company, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 mx-4 px-6 py-3 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center gap-2"
              >
                <Building2 className="w-5 h-5 text-purple-600" />
                <span className="text-gray-700 font-medium whitespace-nowrap">{company}</span>
              </div>
            ))}
          </div>

          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none z-10" />
        </motion.div>
      </div>
    </section>
  );
}


// --- SyllabusSection.tsx ---

const modules = [
  { title: 'Basic Problem Solving & DSA', duration: '2 Weeks', content: 'Introduction to programming fundamentals, basic problem-solving techniques, and foundational data structures.' },
  { title: 'Fundamental Algorithms', duration: '2 Weeks', content: 'Sorting algorithms, searching techniques, and basic algorithm analysis.' },
  { title: 'Fundamental Data Structures', duration: '4 Weeks', content: 'Arrays, linked lists, stacks, queues, and their applications in problem-solving.' },
  { title: 'Heaps & Dynamic Programming', duration: '3 Weeks', content: 'Heap data structure, priority queues, and dynamic programming paradigms.' },
  { title: 'Graph Algorithms', duration: '3 Weeks', content: 'Graph representations, BFS, DFS, shortest path algorithms, and minimum spanning trees.' },
  { title: 'Advanced Data Structures & Algorithms', duration: '3 Weeks', content: 'Trees, tries, segment trees, and advanced problem-solving patterns.' },
  { title: 'Computer Science Fundamentals', duration: '3 Weeks', content: 'Operating Systems, Database Management Systems, and Computer Networks.' },
  { title: 'Full Stack Development', duration: '2 Weeks', content: 'Frontend and backend development, APIs, and database integration.' },
  { title: 'Generative AI for Software Engineers', duration: '2 Weeks', content: 'Introduction to AI/ML, LLMs, and practical applications for developers.' },
  { title: 'Project Building Supports', duration: '2 Weeks', content: 'Hands-on project development with mentor guidance and code reviews.' },
  { title: 'Quantitative Aptitude', duration: '2 Weeks', content: 'Mathematical reasoning, logical puzzles, and problem-solving strategies.' },
  { title: 'Mock Interviews', duration: '2 Weeks', content: 'Technical and HR mock interviews with detailed feedback sessions.' },
  { title: 'Pre-Placement Tests', duration: '4 Weeks', content: 'Company-specific test preparation and practice assessments.' },
  { title: 'Resume Building', duration: '1/2 Week', content: 'Resume optimization, LinkedIn profile building, and portfolio creation.' },
  { title: 'Special Classes & Career Guidance', duration: '1/2 Week', content: 'Industry insights, career planning, and placement strategy sessions.' },
  { title: 'Mentorship & Career Guidance', duration: '1 Week', content: 'One-on-one mentorship sessions and personalized career counseling.' },
];

export function SyllabusSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Explore our{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Syllabus
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Curriculum is specifically engineered to meet the expectations of leading tech companies
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {modules.map((module, index) => (
              <motion.div key={module.title} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <AccordionItem
                value={`item-${index}`}
                className="border border-gray-200 rounded-xl overflow-hidden data-[state=open]:border-purple-200"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </span>
                      <span className="text-gray-900 font-medium text-left">
                        Module {index + 1} :- {module.title}
                      </span>
                    </div>
                    <span className="text-gray-500 text-sm hidden sm:block">
                      ({module.duration})
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <div className="pl-12">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {module.content}
                    </p>
                    <p className="text-purple-600 text-sm mt-2 font-medium sm:hidden">
                      Duration: {module.duration}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}


// --- TestimonialsSection.tsx ---

const testimonials = [
  {
    name: 'Abhishek Jain',
    role: 'College Student',
    company: 'American Express',
    quote: 'I was unsure how to prepare for product companies until I joined InterviewCafe. The mentorship, resume feedback, and systematic preparation gave me the confidence I needed. The program\'s focus on real interview patterns and communication skills helped me crack American Express. Thank you for the support!',
    avatar: 'AJ',
  },
  {
    name: 'Chetan Verma',
    role: 'College Student',
    company: 'Intellect Design Arena',
    quote: 'InterviewCafe helped me build a strong foundation in DSA and technical concepts. The mentorship and structured learning path kept me focused, and the mock interviews prepared me for the real thing. I\'m happy to have joined Intellect Design Arena with the skills and confidence I gained here.',
    avatar: 'CV',
  },
  {
    name: 'Priya Sharma',
    role: 'College Student',
    company: 'Techmatrix Consulting',
    quote: 'The Campus Training Program gave me clarity on what to study and how to present myself in interviews. Santosh sir\'s guidance and the practice sessions were invaluable. I\'m thankful to InterviewCafe for helping me secure my role at Techmatrix Consulting and start my career on the right note.',
    avatar: 'PS',
  },
  {
    name: 'Rahul Kumar',
    role: 'College Student',
    company: 'Techmatrix Consulting',
    quote: 'I came in with limited confidence in my technical and interview skills. InterviewCafe\'s mentorship and structured preparation changed that completely. The mock interviews and feedback helped me improve every week. I\'m proud to have been placed at Techmatrix Consulting and would recommend this program to anyone serious about their career.',
    avatar: 'RK',
  },
];

const TestimonialsSectionContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const TestimonialsSectionItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            We have helped build{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              50,000+ Careers
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Hear from our students who transformed their careers with our guidance.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={TestimonialsSectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={TestimonialsSectionItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-slate-50 rounded-2xl p-6 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Quote className="w-5 h-5 text-purple-600" />
              </div>

              {/* Quote Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6 pr-12">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Building2 className="w-3 h-3 text-purple-600" />
                    <span className="text-purple-600 text-sm font-medium">{testimonial.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


// --- ThreeStepSection.tsx ---

const steps = [
  {
    number: 1,
    title: 'Master Industry-Relevant',
    highlight: 'Skills',
    description: 'Start with crystal-clear fundamentals and scale to advanced problem-solving.',
    items: [
      'Programming in Java, Python, C++',
      'Data Structures & Algorithms',
      'Computer Science Core (OS, DBMS)',
      'Full Stack Specialization',
      'System Design & Architecture',
    ],
  },
  {
    number: 2,
    title: 'Build a Remarkable',
    highlight: 'Portfolio',
    description: 'Apply your skills in real-world projects and showcase your capabilities.',
    items: [
      'Netflix-like Streaming App',
      'Amazon-style E-commerce Platform',
      'System Design Case Studies',
      'GitHub-integrated Portfolio',
      'Resume & LinkedIn Optimization',
    ],
  },
  {
    number: 3,
    title: 'Crack Top Product',
    highlight: 'Companies',
    description: 'Simulate the real hiring experience through guided mock rounds.',
    items: [
      '10+ Mock Interviews (HR + Tech)',
      'STAR-based Behavioral Prep',
      'Resume Reviews & Strategy',
      'AI-Powered Feedback',
      'Weekly Challenges & Tests',
    ],
  },
];

const ThreeStepSectionContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const ThreeStepSectionItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export function ThreeStepSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our 3-Step approach to{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              make you industry ready
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            A proven path designed to transform you from a student into a high-performing software engineer.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={ThreeStepSectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 relative"
        >
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-purple-200 via-purple-300 to-purple-200" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={ThreeStepSectionItemVariants}
              className="relative"
            >
              {/* Step Number */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center shadow-lg shadow-purple-600/30 relative z-10">
                  <span className="text-4xl font-bold text-white">{step.number}</span>
                </div>
              </div>

              {/* Content Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {step.title}
                </h3>
                <p className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-3">
                  {step.highlight}
                </p>
                <p className="text-gray-600 text-sm mb-6">
                  {step.description}
                </p>

                {/* Items List */}
                <ul className="space-y-3">
                  {step.items.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 + itemIndex * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


// --- WhatYouLearnSection.tsx ---

const topics = [
  {
    icon: Code,
    title: 'Data Structures & Algorithms',
    description: 'Master DSA with real-world problem solving using patterns, coding challenges, and interview-focused preparation.',
  },
  {
    icon: Server,
    title: 'System Design & Scalability',
    description: 'Learn to design scalable systems, understand distributed architectures, and master high-level design concepts.',
  },
  {
    icon: Layout,
    title: 'Full Stack Development Projects',
    description: 'Work on frontend + backend projects, gain GitHub experience, and create a standout portfolio.',
  },
  {
    icon: Brain,
    title: 'Artificial Intelligence and Machine Learning',
    description: 'Master modern AI and Deep Learning to build and deploy intelligent systems. Focus on real-world projects using TensorFlow and PyTorch for immediate industry application.',
  },
  {
    icon: Database,
    title: 'CS Fundamentals & Programming',
    description: 'Build a solid foundation in OS, DBMS, CN, and core programming concepts – a must for tech interviews.',
  },
  {
    icon: MessageCircle,
    title: 'Aptitude & Communication Skills',
    description: 'Crack placement rounds with confidence – from reasoning to verbal ability to public speaking.',
  },
  {
    icon: ClipboardCheck,
    title: 'Interview Preparation & Mock Tests',
    description: '10 + AI-guided & mentor-led mock interviews with behavioural + technical question practice and performance feedback.',
  },
  {
    icon: Briefcase,
    title: 'Career Guidance & Placement Support',
    description: 'Get expert help with resume building, LinkedIn profile optimization, and job search strategies.',
  },
];

const WhatYouLearnSectionContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const WhatYouLearnSectionItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export function WhatYouLearnSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What You&apos;ll{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Learn
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything You Need, All in One Program From Basics to Brilliance.
          </p>
        </motion.div>

        {/* Topics Grid */}
        <motion.div
          variants={WhatYouLearnSectionContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {topics.map((topic) => (
            <motion.div
              key={topic.title}
              variants={WhatYouLearnSectionItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 border border-gray-100 transition-shadow hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                <topic.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {topic.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {topic.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


// --- WhyProgramSection.tsx ---

const WhyProgramSectionContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const WhyProgramSectionItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export function WhyProgramSection() {



  const features = [
    {
      icon: GraduationCap,
      title: 'Built for Campus Success',
      description: 'Designed specifically for college students aiming for top IT/MNC jobs.',
      bgColor: 'bg-blue-50',
      iconColor: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Brain,
      title: 'AI-Enhanced Training',
      description: 'Personalized learning with AI-based feedback, mock interviews & adaptive tests.',
      bgColor: 'bg-green-50',
      iconColor: 'bg-green-100 text-green-600',
    },
    {
      icon: Layers,
      title: 'All-in-One Prep',
      description: 'Covers DSA, Full Stack, AI / ML, CS Fundamentals, Aptitude, Resume, AI Mock Interviews & Soft Skills.',
      bgColor: 'bg-pink-50',
      iconColor: 'bg-pink-100 text-pink-600',
    },
    {
      icon: Users,
      title: 'Industry-Mentored Curriculum',
      description: 'Reviewed and taught by experts from Microsoft, Google, and top product companies.',
      bgColor: 'bg-orange-50',
      iconColor: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Trophy,
      title: `$<CountUp end={1000} duration={2} separator="," enableScrollSpy scrollSpyOnce />+ Success Stories`,
      description: `Proven track record with $<CountUp end={25} duration={2} enableScrollSpy scrollSpyOnce />+ college partnerships and $<CountUp end={1000} duration={2} separator="," enableScrollSpy scrollSpyOnce />+ student placements.`,
      bgColor: 'bg-purple-50',
      iconColor: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Target,
      title: 'Outcome-Focused',
      description: 'Not just learning - real projects, real mock interviews, real confidence.',
      bgColor: 'bg-teal-50',
      iconColor: 'bg-teal-100 text-teal-600',
    },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why This{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Program?
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            The Only Program That Combines Traditional Strength with{' '}
            <span className="text-purple-600 font-semibold">AI Innovation</span>.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div>
          <motion.div
            variants={WhyProgramSectionContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={WhyProgramSectionItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`${feature.bgColor} rounded-2xl p-6 transition-shadow hover:shadow-lg`}
            >
              <div className={`w-12 h-12 ${feature.iconColor} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
