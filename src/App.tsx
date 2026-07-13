import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  GraduationCap, 
  Calendar, 
  ChevronDown, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  BookOpen, 
  Clock, 
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';
import { statsData, experienceData, testimonials, faqData } from './data';
import TopicsExplorer from './components/TopicsExplorer';
import BookingModal from './components/BookingModal';
import heroImage from './assets/images/math_hero_graphic_1783939666216.jpg';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState('');
  const [bookingClass, setBookingClass] = useState<'Class 11' | 'Class 12'>('Class 12');

  // Interactive FAQ state
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);

  // Quick inquiry state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquiryStatus, setInquiryStatus] = useState<{ type: 'success' | 'warning' | 'error' | null; message: string }>({ type: null, message: '' });
  const [isInquirySending, setIsInquirySending] = useState(false);

  const handleBookClass = (topicTitle = '', classLevel: 'Class 11' | 'Class 12' = 'Class 12') => {
    setBookingTopic(topicTitle);
    setBookingClass(classLevel);
    setIsBookingOpen(true);
  };

  const handleQuickInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryName && inquiryEmail && inquiryPhone && inquiryMsg) {
      setIsInquirySending(true);
      setInquiryStatus({ type: null, message: '' });
      
      const payload = {
        _subject: `New Quick Inquiry from ${inquiryName}`,
        "Sender Name": inquiryName,
        "Sender Email": inquiryEmail,
        "Sender Phone": inquiryPhone,
        "Message": inquiryMsg,
        _honey: "",
      };

      try {
        const response = await fetch("https://formsubmit.co/ajax/iitdhanbadkishan@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload)
        });
        
        const data = await response.json().catch(() => ({}));
        
        if (response.ok && data.success !== "false" && data.success !== false) {
          setInquiryStatus({
            type: 'success',
            message: 'Message Received! Kishan Sir will write back to you.'
          });
          setInquiryName('');
          setInquiryEmail('');
          setInquiryPhone('');
          setInquiryMsg('');
        } else {
          const msg = data.message || '';
          if (msg.toLowerCase().includes('activate') || msg.toLowerCase().includes('confirmation') || msg.toLowerCase().includes('confirm')) {
            setInquiryStatus({
              type: 'warning',
              message: 'Almost there! Please check your iitdhanbadkishan@gmail.com inbox (and spam) for a FormSubmit activation email and click the confirmation link to activate your form.'
            });
          } else {
            setInquiryStatus({
              type: 'error',
              message: msg || 'There was an issue sending your message. Please try again or reach out on WhatsApp.'
            });
          }
        }
      } catch (err) {
        console.error("Error sending quick inquiry email:", err);
        setInquiryStatus({
          type: 'error',
          message: 'Failed to send message. Please check your internet connection or contact via WhatsApp +91 9414723447.'
        });
      } finally {
        setIsInquirySending(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-blue-100 selection:text-blue-900 font-sans" id="app-root">
      {/* 1. HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-100" id="main-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo Name */}
          <a href="#app-root" className="heading-serif text-xl font-bold text-neutral-900 tracking-wide hover:opacity-90 transition-opacity">
            KISHAN SINGH
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <a href="#about" className="hover:text-neutral-950 transition-colors">About</a>
            <a href="#topics" className="hover:text-neutral-950 transition-colors">Topics</a>
            <a href="#contact" className="hover:text-neutral-950 transition-colors">Contact</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleBookClass()}
              className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
              id="header-cta-btn"
            >
              Book a Trial Class
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors"
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-b border-neutral-200 bg-white px-4 pt-2 pb-6 space-y-3 shadow-lg"
            id="mobile-nav-drawer"
          >
            <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-neutral-700 hover:bg-neutral-50 rounded-lg"
            >
              About
            </a>
            <a
              href="#topics"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-neutral-700 hover:bg-neutral-50 rounded-lg"
            >
              Topics
            </a>
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 text-base font-medium text-neutral-700 hover:bg-neutral-50 rounded-lg"
            >
              Contact
            </a>
            <div className="pt-2 px-3">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  handleBookClass();
                }}
                className="w-full text-center py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow"
                id="mobile-cta-btn"
              >
                Book a Free Trial Class
              </button>
            </div>
          </motion.div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="py-12 md:py-20 lg:py-24 overflow-hidden bg-white" id="hero">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left text column */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8" id="hero-left-content">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200 bg-neutral-50/50 text-xs font-medium text-neutral-600">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                For Class 11 & Class 12 students
              </div>

              {/* Title */}
              <h1 className="heading-serif text-[42px] sm:text-5xl md:text-6xl font-medium text-neutral-950 leading-[1.08] tracking-tight">
                Clear concepts, solved doubts, better results.
              </h1>

              {/* Paragraph */}
              <p className="text-neutral-500 font-sans text-sm sm:text-base leading-relaxed max-w-xl">
                I run live interactive Mathematics classes and daily doubt-solving sessions that help Class 11 and 12 students build strong fundamentals and stay exam-ready, one concept at a time.
              </p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => handleBookClass()}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md cursor-pointer"
                  id="hero-primary-cta"
                >
                  Book a free trial class <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#topics"
                  className="inline-flex items-center justify-center bg-white border border-neutral-200 hover:border-neutral-300 text-neutral-800 px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:bg-neutral-50"
                  id="hero-secondary-cta"
                >
                  View topics
                </a>
              </div>

              {/* Checkboxes column */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-neutral-100" id="hero-checkboxes">
                <div className="flex items-center gap-2.5 text-xs font-medium text-neutral-700">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Live interactive classes</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-neutral-700">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Daily doubt sessions</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-neutral-700">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Class 11 & 12 Mathematics</span>
                </div>
              </div>
            </div>

            {/* Right photo column */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end" id="hero-right-image">
              <div className="relative w-full max-w-sm lg:max-w-none aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-neutral-100 bg-neutral-100">
                <img
                  src={heroImage}
                  alt="Elegant mathematical geometry and calculus concepts on a blackboard"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform hover:scale-[1.02] transition-transform duration-700"
                  id="teacher-hero-portrait"
                />
                {/* Visual accent badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-xl p-3 border border-neutral-100/50 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-lg bg-blue-50 p-1.5 text-blue-600">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-800">IIT Dhanbad Alumnus</h4>
                      <p className="text-[10px] text-neutral-500">M.Tech - Math & Computing</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                    Verified Pro
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Horizontal Divider */}
      <hr className="border-neutral-200/60 max-w-6xl mx-auto" />

      {/* 3. ABOUT SECTION */}
      <section className="py-16 md:py-24 bg-[#fafafa]" id="about">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            {/* Left Header Column */}
            <div className="lg:col-span-5 space-y-3" id="about-left-header">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                About
              </span>
              <h2 className="heading-serif text-3xl sm:text-4xl md:text-5xl font-medium text-neutral-900 leading-tight">
                A teacher who stays until the doubt is gone.
              </h2>
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-7 space-y-6 text-sm text-neutral-600 leading-relaxed font-sans" id="about-right-text">
              <p>
                I'm Kishan, a full-time Mathematics educator focused on Class 11 and Class 12. My classes are live and interactive, so students can ask questions in real-time instead of passively watching recordings.
              </p>
              <p>
                Beyond regular lessons, I hold daily doubt-solving sessions where students bring in problems from school, homework, or previous years' papers. The goal is simple: no student should carry an unresolved doubt into the next class.
              </p>
              <p>
                Every batch is kept small so I can track progress closely, share regular feedback, and adapt the pace to how the class is actually learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Horizontal Divider */}
      <hr className="border-neutral-200/60 max-w-6xl mx-auto" />

      {/* 4. TOPICS SECTION */}
      <section className="py-16 md:py-24 bg-white" id="topics">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12" id="topics-header">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Curriculum & Coverage
            </span>
            <h2 className="heading-serif text-3xl md:text-4xl font-medium text-neutral-900 mt-2">
              Structured Math syllabus for Class 11 & 12
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm mt-3">
              Explore the detailed modules we teach. Each unit is mapped comprehensively to CBSE, ISC, and competitive foundations. Click on any topic to view its syllabus coverage.
            </p>
          </div>

          <TopicsExplorer onBookTopic={(title, lvl) => handleBookClass(title, lvl)} />
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-white" id="testimonials">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12" id="testimonials-header">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Student Stories
            </span>
            <h2 className="heading-serif text-3xl md:text-4xl font-medium text-neutral-900 mt-2">
              Words from my Board achievers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="testimonials-grid">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-neutral-50 border border-neutral-150 rounded-2xl p-6 relative flex flex-col justify-between" id={`testimonial-card-${idx}`}>
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-neutral-600 text-xs sm:text-sm italic leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-200/50">
                  <h4 className="font-bold text-neutral-900 text-xs sm:text-sm">{t.name}</h4>
                  <p className="text-[11px] text-blue-600 font-medium">{t.class}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Horizontal Divider */}
      <hr className="border-neutral-200/60 max-w-6xl mx-auto" />

      {/* 7. FAQS SECTION */}
      <section className="py-16 md:py-24 bg-[#fafafa]" id="faqs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12" id="faqs-header">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Got Questions?
            </span>
            <h2 className="heading-serif text-3xl md:text-4xl font-medium text-neutral-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4" id="faqs-list">
            {faqData.map((faq, idx) => {
              const isExpanded = expandedFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden transition-all duration-200"
                  id={`faq-item-${idx}`}
                >
                  <button
                    onClick={() => setExpandedFaqIdx(isExpanded ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-left font-semibold text-neutral-800 hover:text-neutral-950 transition-colors text-sm sm:text-base font-sans"
                    id={`btn-faq-${idx}`}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  <div className={`transition-all duration-200 ease-in-out overflow-hidden ${isExpanded ? 'max-h-40 border-t border-neutral-100' : 'max-h-0'}`}>
                    <p className="p-4 text-xs sm:text-sm text-neutral-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CONTACT & FOOTER SECTION */}
      <section className="bg-neutral-900 text-neutral-300 py-16 md:py-20 border-t border-neutral-850" id="contact">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Quick Inquiry / Contact Info */}
            <div className="lg:col-span-5 space-y-6 md:space-y-8" id="contact-left">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Get in Touch
                </span>
                <h2 className="heading-serif text-3xl md:text-4xl font-semibold text-white mt-2">
                  Let's unlock your mathematical potential.
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Whether you want to enroll in the upcoming Class 11/12 batches, ask about batch availability, or set up a tailored evaluation — write in or call today.
              </p>

              {/* Action Cards / Info List */}
              <div className="space-y-4 text-xs sm:text-sm text-neutral-300">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-neutral-800 p-2 text-blue-400 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-neutral-400 uppercase">Email</h4>
                    <p className="font-medium text-white hover:text-blue-400 transition-colors">
                      iitdhanbadkishan@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-neutral-800 p-2 text-blue-400 shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-neutral-400 uppercase">Phone & WhatsApp</h4>
                    <p className="font-medium text-white hover:text-blue-400 transition-colors">
                      +91 9414723447
                    </p>
                  </div>
                </div>


              </div>
            </div>

            {/* Quick message form */}
            <div className="lg:col-span-7 bg-neutral-800 border border-neutral-750 p-6 md:p-8 rounded-2xl space-y-6" id="contact-right-form">
              <div>
                <h3 className="text-lg font-bold text-white font-sans tracking-tight">
                  Have a quick question?
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Leave a direct message and I'll get back to you personally.
                </p>
              </div>

              {inquiryStatus.type && (
                <div className={`relative p-4 rounded-xl text-center space-y-1.5 animate-fade-in border ${
                  inquiryStatus.type === 'success' 
                    ? 'bg-emerald-950/40 border-emerald-900/50 text-emerald-300' 
                    : inquiryStatus.type === 'warning'
                    ? 'bg-amber-950/40 border-amber-900/50 text-amber-300'
                    : 'bg-red-950/40 border-red-900/50 text-red-300'
                }`}>
                  <button 
                    type="button"
                    onClick={() => setInquiryStatus({ type: null, message: '' })}
                    className="absolute right-3 top-3 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close message"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    {inquiryStatus.type === 'success' && 'Message Received!'}
                    {inquiryStatus.type === 'warning' && 'Email Activation Needed'}
                    {inquiryStatus.type === 'error' && 'Form Issue'}
                  </h4>
                  <p className="text-xs max-w-md mx-auto leading-relaxed px-4">
                    {inquiryStatus.message}
                  </p>
                </div>
              )}

              <form onSubmit={handleQuickInquiry} className="space-y-4" id="quick-inquiry-form">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isInquirySending}
                        className="w-full bg-neutral-850 border border-neutral-700/80 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-500 transition-all disabled:opacity-55"
                        placeholder="e.g. Amit"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        id="inquiry-name"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        disabled={isInquirySending}
                        className="w-full bg-neutral-850 border border-neutral-700/80 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-500 transition-all disabled:opacity-55"
                        placeholder="e.g. amit@gmail.com"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        id="inquiry-email"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        disabled={isInquirySending}
                        className="w-full bg-neutral-850 border border-neutral-700/80 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-500 transition-all disabled:opacity-55"
                        placeholder="e.g. +91 9876543210"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        id="inquiry-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                      Your Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      disabled={isInquirySending}
                      className="w-full bg-neutral-850 border border-neutral-700/80 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-500 transition-all resize-none disabled:opacity-55"
                      placeholder="Write your questions or batch enrollment requests..."
                      value={inquiryMsg}
                      onChange={(e) => setInquiryMsg(e.target.value)}
                      id="inquiry-message"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isInquirySending}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2.5 rounded-lg transition-all disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
                    id="submit-inquiry-btn"
                  >
                    {isInquirySending ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>

              {/* Extra visual CTA banner */}
              <div className="bg-neutral-850 border border-neutral-700/50 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="text-xs font-bold text-white">Ready for a complete session?</h4>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Experience the full virtual whiteboard method.</p>
                </div>
                <button
                  onClick={() => handleBookClass()}
                  className="whitespace-nowrap bg-white text-neutral-900 text-[11px] font-bold px-3.5 py-1.5 rounded-md hover:bg-neutral-100 transition-colors flex items-center gap-1"
                  id="form-bottom-book-btn"
                >
                  Book Free Session <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer bottom */}
          <div className="mt-16 pt-8 border-t border-neutral-800 text-center space-y-3" id="footer-bottom">
            <p className="text-[11px] text-neutral-500">
              © {new Date().getFullYear()} Kishan Singh. All Rights Reserved. IIT Dhanbad Alumni.
            </p>
            <p className="text-[10px] text-neutral-600 max-w-sm mx-auto leading-relaxed">
              Designed as a professional mathematics portfolio matching exact branding rules. Handcrafted with high precision.
            </p>
          </div>
        </div>
      </section>

      {/* 9. BOOKING MODAL */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialTopicId={bookingTopic}
        initialClassLevel={bookingClass}
      />
    </div>
  );
}
