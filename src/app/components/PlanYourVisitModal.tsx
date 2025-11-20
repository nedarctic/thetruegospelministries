'use client';

import React, { useState } from 'react';
import { urbanist } from '../fonts';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';

interface PlanYourVisitModalProps {
  isOpen: boolean;
  closeModal: () => void;
}

export const PlanYourVisitModal = ({ isOpen, closeModal }: PlanYourVisitModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [modalState, setModalState] = useState<'loading' | 'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalState('loading');

    try {
      const res = await fetch('/api/plan-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setModalState('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        const error = await res.json();
        setErrorMessage(error.message || 'Something went wrong. Please try again.');
        setModalState('error');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('A network error occurred. Please try again.');
      setModalState('error');
    }
  };

  const resetModal = () => {
    setModalState(null);
    setErrorMessage(null);
    closeModal();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={`bg-white rounded-2xl w-full max-w-lg p-6 md:p-10 text-black relative ${urbanist.className}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <button
              className="absolute top-4 right-4 text-black font-bold text-xl"
              onClick={resetModal}
            >
              <IoClose size={28} />
            </button>

            {modalState === null && (
              <>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Plan Your Visit</h2>
                <p className="text-sm md:text-base mb-6">
                  We&apos;d love to welcome you! Fill out the form below to help us prepare for your visit.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input
                    name="name"
                    type="text"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="border border-black rounded-md p-3 w-full text-sm"
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-black rounded-md p-3 w-full text-sm"
                  />
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number (optional)"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border border-black rounded-md p-3 w-full text-sm"
                  />
                  <textarea
                    name="message"
                    placeholder="How can we assist you during your visit?"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="border border-black rounded-md p-3 w-full text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-black text-white py-3 rounded-md text-sm md:text-base font-bold"
                  >
                    Submit Request
                  </button>
                </form>
              </>
            )}

            {modalState === 'loading' && (
              <>
                <h2 className="text-xl font-semibold mb-2">Submitting...</h2>
                <p className="text-sm text-gray-600">Please wait while we process your request.</p>
              </>
            )}

            {modalState === 'success' && (
              <>
                <h2 className="text-xl font-semibold mb-2">Thank You!</h2>
                <p className="text-sm text-gray-700 mb-4">
                  Your visit request has been received. We look forward to seeing you!
                </p>
                <button
                  onClick={resetModal}
                  className="bg-black text-white py-2 px-4 rounded-md font-bold text-sm"
                >
                  Close
                </button>
              </>
            )}

            {modalState === 'error' && (
              <>
                <h2 className="text-xl font-semibold mb-2 text-red-600">Something went wrong</h2>
                <p className="text-sm text-gray-700 mb-4">{errorMessage}</p>
                <button
                  onClick={() => setModalState(null)}
                  className="bg-black text-white py-2 px-4 rounded-md font-bold text-sm"
                >
                  Try Again
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
