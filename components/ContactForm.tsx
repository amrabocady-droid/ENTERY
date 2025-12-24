
import React, { useState } from 'react';
import { FormStatus } from '../types';
import { saveContactMessage } from '../services/firebase';
import { enhanceMessage } from '../services/gemini';
import Button from './Button';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEnhance = async () => {
    if (!formData.message) return;
    setIsEnhancing(true);
    try {
      const refined = await enhanceMessage(formData.message);
      setFormData(prev => ({ ...prev, message: refined }));
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(FormStatus.SUBMITTING);
    setErrorMessage('');

    try {
      await saveContactMessage({
        ...formData,
        timestamp: Date.now()
      });
      setStatus(FormStatus.SUCCESS);
      alert("Data saved successfully");
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(FormStatus.IDLE), 5000);
    } catch (err) {
      console.error(err);
      setStatus(FormStatus.ERROR);
      setErrorMessage('Failed to connect to Firebase. Ensure your config is valid in services/firebase.ts.');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full mx-auto border border-slate-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Get in touch</h2>
        <p className="text-slate-500">Fill out the form below and we'll reach out shortly.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div className="relative">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="message" className="text-sm font-semibold text-slate-700">Your Message</label>
            <button
              type="button"
              onClick={handleEnhance}
              disabled={isEnhancing || !formData.message}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 disabled:opacity-50"
            >
              {isEnhancing ? (
                <span className="animate-pulse">Refining...</span>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  AI Enhance
                </>
              )}
            </button>
          </div>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="How can we help you?"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400 resize-none"
          />
        </div>

        {status === FormStatus.ERROR && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
            <p className="text-sm text-red-600">{errorMessage}</p>
          </div>
        )}

        {status === FormStatus.SUCCESS && (
          <div className="p-4 bg-green-50 border border-green-100 rounded-lg">
            <p className="text-sm text-green-600">Successfully sent! We'll be in touch.</p>
          </div>
        )}

        <Button 
          type="submit" 
          className="w-full h-12"
          isLoading={status === FormStatus.SUBMITTING}
        >
          Send Message
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
