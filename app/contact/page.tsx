"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import { submitContactForm } from "@/app/actions/contact";
import { MapPin, Phone, Mail, Clock, Send, Users } from "lucide-react";

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = content[lang].contact; // Focus just on the contact dictionary
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm(formData);
    if (result.success) {
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
    }
    setIsSubmitting(false);
  };

  return (
    <div className="pt-20 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-serif font-bold text-primary mb-6">{t.title}</h1>
          <div className="w-20 h-1.5 bg-accent mb-8 rounded-full mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Contact Form Column */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-stone-200">
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-3">
              <Mail className="text-primary" /> {t.title}
            </h3>
            
            {isSuccess ? (
              <div className="bg-emerald-50 text-emerald-800 p-6 rounded-2xl border border-emerald-200 flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                  <Send className="text-emerald-600" />
                </div>
                <p className="font-medium text-lg">{t.form.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-stone-700 mb-2">{t.form.name}</label>
                    <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-stone-700 mb-2">{t.form.phone}</label>
                    <input type="tel" id="phone" name="phone" required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-stone-700 mb-2">{t.form.subject}</label>
                  <input type="text" id="subject" name="subject" required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-stone-700 mb-2">{t.form.message}</label>
                  <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow resize-none"></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send size={20} />
                      {t.form.submit}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Membership & Map Column */}
          <div className="flex flex-col gap-10">
            {/* Membership Drive Card */}
            <div className="bg-linear-to-br from-primary to-primary-light p-8 md:p-10 rounded-3xl shadow-xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <Users size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-4">{t.membership.title}</h3>
                <p className="text-stone-200 text-lg leading-relaxed mb-8">
                  {t.membership.text}
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                    <Phone className="text-accent shrink-0" />
                    <span className="font-bold text-xl tracking-wider">{t.phone}</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                    <Clock className="text-accent shrink-0" />
                    <span className="font-medium">{t.timings}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Info & Logic Location */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 flex items-start gap-4">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" />
               </div>
               <div>
                  <h4 className="font-bold text-lg text-stone-900 mb-1">Library Location</h4>
                  <p className="text-stone-600 leading-relaxed">{t.address}</p>
               </div>
            </div>
          </div>
        </div>

        {/* Global Map spanning full width at bottom */}
        <div className="h-125 w-full rounded-3xl overflow-hidden shadow-lg border border-stone-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15696.536967733226!2d76.32688035!3d10.3310065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7faf2ceea558b%3A0x6b4fb6c1f1ec3c80!2sAnnanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
