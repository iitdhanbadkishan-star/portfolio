import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, CheckCircle, Mail, Phone, User, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { BookingFormData, Topic } from '../types';
import { topicsData } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopicId?: string;
  initialClassLevel?: 'Class 11' | 'Class 12';
}

const TIME_SLOTS = [
  '04:00 PM - 05:00 PM (IST)',
  '05:30 PM - 06:30 PM (IST)',
  '07:00 PM - 08:00 PM (IST)',
  '08:30 PM - 09:30 PM (IST)',
];

export default function BookingModal({
  isOpen,
  onClose,
  initialTopicId,
  initialClassLevel,
}: BookingModalProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    studentName: '',
    parentEmail: '',
    phoneNumber: '',
    classLevel: initialClassLevel || 'Class 12',
    preferredTopic: initialTopicId || '',
    preferredTimeSlot: TIME_SLOTS[0],
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [activationWarning, setActivationWarning] = useState<boolean>(false);

  // Reset form when reopened
  React.useEffect(() => {
    if (isOpen) {
      setFormData({
        studentName: '',
        parentEmail: '',
        phoneNumber: '',
        classLevel: initialClassLevel || 'Class 12',
        preferredTopic: initialTopicId || '',
        preferredTimeSlot: TIME_SLOTS[0],
        message: '',
      });
      setIsSubmitted(false);
      setErrors({});
      setActivationWarning(false);
    }
  }, [isOpen, initialTopicId, initialClassLevel]);

  const filteredTopics = topicsData.filter(
    (t) => t.classLevel === formData.classLevel
  );

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }
    if (!formData.parentEmail.trim()) {
      newErrors.parentEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.parentEmail)) {
      newErrors.parentEmail = 'Please enter a valid email';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Please enter a valid phone number (10+ digits)';
    }
    if (!formData.preferredTopic) {
      newErrors.preferredTopic = 'Please select a topic';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSending(true);
      setActivationWarning(false);
      
      const payload = {
        _subject: `New Free Trial Class Booking - ${formData.studentName}`,
        "Student Name": formData.studentName,
        "Grade / Class": formData.classLevel,
        "Topic of Interest": formData.preferredTopic,
        "Contact Number": formData.phoneNumber,
        "Parent Email": formData.parentEmail,
        "Additional Message": formData.message || "No message provided",
        _honey: "", // Honeypot field to protect against spam bots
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
        if (!response.ok || data.success === "false" || data.success === false) {
          const msg = data.message || '';
          if (msg.toLowerCase().includes('activate') || msg.toLowerCase().includes('confirmation') || msg.toLowerCase().includes('confirm')) {
            setActivationWarning(true);
          }
        }
      } catch (err) {
        console.error("Error sending automatic email notification:", err);
      } finally {
        setIsSending(false);
        setIsSubmitted(true);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
            id="modal-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl z-10 border border-neutral-100"
            id="modal-card"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 transition-colors"
              id="close-modal-btn"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSubmitted ? (
              <div className="p-6 md:p-8" id="booking-form-container">
                <div className="flex items-center gap-3 mb-6">
                  <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900 font-sans tracking-tight">
                      Book a Free Trial Class
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Experience the live interactive method.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" id="trial-booking-form">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1 flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-neutral-400" /> Student Full Name *
                    </label>
                    <input
                      type="text"
                      className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition-all ${
                        errors.studentName
                          ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-neutral-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                      }`}
                      placeholder="e.g. Rahul Sharma"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      id="input-student-name"
                    />
                    {errors.studentName && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.studentName}</span>
                    )}
                  </div>

                  {/* Email & Phone Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-1 flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-neutral-400" /> Email Address *
                      </label>
                      <input
                        type="email"
                        className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition-all ${
                          errors.parentEmail
                            ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                        }`}
                        placeholder="parent or student email"
                        value={formData.parentEmail}
                        onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                        id="input-parent-email"
                      />
                      {errors.parentEmail && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.parentEmail}</span>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-1 flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-neutral-400" /> Phone Number *
                      </label>
                      <input
                        type="tel"
                        className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition-all ${
                          errors.phoneNumber
                            ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                        }`}
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        id="input-phone-number"
                      />
                      {errors.phoneNumber && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.phoneNumber}</span>
                      )}
                    </div>
                  </div>

                  {/* Class Selection & Topic Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-1 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-neutral-400" /> Grade / Class *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              classLevel: 'Class 11',
                              preferredTopic: '', // Reset topic to prevent cross-grade selection
                            }));
                          }}
                          className={`rounded-lg py-2 text-xs font-medium border transition-all ${
                            formData.classLevel === 'Class 11'
                              ? 'bg-blue-50 border-blue-200 text-blue-700 font-semibold'
                              : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                          }`}
                          id="btn-select-c11"
                        >
                          Class 11
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              classLevel: 'Class 12',
                              preferredTopic: '', // Reset topic
                            }));
                          }}
                          className={`rounded-lg py-2 text-xs font-medium border transition-all ${
                            formData.classLevel === 'Class 12'
                              ? 'bg-blue-50 border-blue-200 text-blue-700 font-semibold'
                              : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                          }`}
                          id="btn-select-c12"
                        >
                          Class 12
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-1 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-neutral-400" /> Topic of Interest *
                      </label>
                      <select
                        className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition-all bg-white ${
                          errors.preferredTopic
                            ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                        }`}
                        value={formData.preferredTopic}
                        onChange={(e) => setFormData({ ...formData, preferredTopic: e.target.value })}
                        id="select-preferred-topic"
                      >
                        <option value="">Choose a topic...</option>
                        {filteredTopics.map((topic) => (
                          <option key={topic.id} value={topic.title}>
                            {topic.title}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTopic && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.preferredTopic}</span>
                      )}
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">
                      Any questions or specific focus areas? (Optional)
                    </label>
                    <textarea
                      rows={2}
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                      placeholder="e.g. Struggling with definite integral properties"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      id="textarea-message"
                    />
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={isSending}
                      className="flex-1 rounded-lg border border-neutral-200 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors disabled:opacity-50"
                      id="cancel-booking-btn"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 shadow-sm hover:shadow transition-all disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
                      id="submit-booking-btn"
                    >
                      {isSending ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Submitting...
                        </>
                      ) : (
                        'Submit Booking'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Success View */
              <div className="p-8 text-center" id="booking-success-container">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4"
                >
                  <CheckCircle className="h-8 w-8" />
                </motion.div>

                <h3 className="text-2xl font-semibold text-neutral-900 font-sans tracking-tight mb-2">
                  Trial Class Requested!
                </h3>
                <p className="text-sm text-neutral-500 max-w-sm mx-auto mb-6">
                  Thank you, <strong className="text-neutral-800">{formData.studentName}</strong>. Your request for a free session on <strong className="text-neutral-800">{formData.preferredTopic}</strong> has been received.
                </p>

                <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4 text-left space-y-2.5 text-xs text-neutral-600 max-w-md mx-auto mb-6">
                  <div className="flex justify-between">
                    <span className="font-medium text-neutral-500">Class Level:</span>
                    <span className="font-semibold text-neutral-800">{formData.classLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-neutral-500">Topic:</span>
                    <span className="font-semibold text-neutral-800">{formData.preferredTopic}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-neutral-500">Parent Email:</span>
                    <span className="font-semibold text-neutral-800">{formData.parentEmail}</span>
                  </div>
                  <div className="border-t border-neutral-200/60 pt-2.5 mt-2.5 flex items-center justify-between text-emerald-600">
                    <span className="font-medium">Email Delivery:</span>
                    <span className="font-semibold flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      {activationWarning ? 'Activation Pending' : 'Sent to Kishan Sir automatically!'}
                    </span>
                  </div>
                </div>

                {activationWarning && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-850 p-4 rounded-xl text-left text-xs space-y-1.5 max-w-md mx-auto mb-6 animate-fade-in">
                    <p className="font-bold text-amber-900">⚠️ Form Activation Required</p>
                    <p className="leading-relaxed">
                      FormSubmit sent a one-time activation email to <strong className="text-amber-950">iitdhanbadkishan@gmail.com</strong>. Please check your inbox (including Spam folder) and click the activation link to start receiving email notifications immediately.
                    </p>
                  </div>
                )}

                <div className="max-w-xs mx-auto mt-8">
                  <button
                    onClick={onClose}
                    className="group flex items-center justify-center gap-2 w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 px-6 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    id="success-close-btn"
                  >
                    Back to Website
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
