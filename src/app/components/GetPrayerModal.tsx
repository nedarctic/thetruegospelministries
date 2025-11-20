'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { urbanist } from '../fonts';
import { IoClose } from 'react-icons/io5';

interface GetPrayerModalProps {
  isOpen: boolean;
  closeModal: () => void;
}

export const GetPrayerModal = ({ isOpen, closeModal }: GetPrayerModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    prayerRequest: '',
  });

  const [modalState, setModalState] = useState<'loading' | 'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalState('loading');

    try {
      const res = await fetch('/api/get-prayer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setModalState('success');
        setFormData({ name: '', email: '', prayerRequest: '' });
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
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={`bg-white rounded-2xl w-full max-w-xl p-6 md:p-10 text-black relative ${urbanist.className}`}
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
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Get a Prayer</h2>
                <p className="text-sm md:text-base mb-6">
                  Submit your prayer request and our ministry team will prayerfully intercede on your behalf.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    required
                    placeholder="Full Name"
                    className="border border-black rounded-md p-3 w-full text-sm"
                  />
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    required
                    placeholder="Email Address"
                    className="border border-black rounded-md p-3 w-full text-sm"
                  />
                  <textarea
                    name="prayerRequest"
                    value={formData.prayerRequest}
                    onChange={handleChange}
                    placeholder="Your Prayer Request..."
                    className="border border-black rounded-md p-3 w-full text-sm"
                    rows={5}
                    required
                  />
                  <button
                    type="submit"
                    className="bg-black text-white py-3 rounded-md text-sm md:text-base font-bold"
                  >
                    Send Request
                  </button>
                </form>
              </>
            )}

            {modalState === 'loading' && (
              <>
                <h2 className="text-xl font-semibold mb-2">Submitting...</h2>
                <p className="text-sm text-gray-600">Please wait while we send your prayer request.</p>
              </>
            )}

            {modalState === 'success' && (
              <>
                <h2 className="text-xl font-semibold mb-2">Thank You!</h2>
                <p className="text-sm text-gray-700 mb-4">
                  Your request has been received. We will lift you up in prayer.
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
