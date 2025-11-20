'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { poppins, urbanist } from '../fonts';
import { IoClose } from 'react-icons/io5';
import { RiArrowDropDownLine } from 'react-icons/ri';

interface GetInvolvedModalProps {
  isOpen: boolean;
  closeModal: () => void;
}

export default function GetInvolvedModal({ isOpen, closeModal }: GetInvolvedModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
    message: ''
  });

  const [modalState, setModalState] = useState<'loading' | 'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const toggleSelect = () => setIsSelectOpen(!isSelectOpen);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalState('loading');

    try {
      const res = await fetch('/api/get-involved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setModalState('success');
        setFormData({ name: '', email: '', interest: '', message: '' });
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
                <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${poppins.className}`}>Get Involved</h2>
                <p className={`text-sm md:text-base mb-6`}>
                  Whether you&apos;re gifted in tech, passionate about outreach, or eager to help fund gospel work, there&apos;s a place for you in the mission.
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
                  <div className="relative">
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      onClick={toggleSelect}
                      required
                      className="appearance-none border border-black rounded-md p-3 w-full text-sm pr-10"
                    >
                      <option value="" disabled>Select How You Want to Help</option>
                      <option>Technical Support (media, IT, design)</option>
                      <option>Prayer & Outreach</option>
                      <option>Donations & Project Sponsorship</option>
                      <option>Music & Worship</option>
                      <option>Other (explain below)</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                      <RiArrowDropDownLine size={28} className={`transition-transform ${isSelectOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more or ask a question..."
                    className="border border-black rounded-md p-3 w-full text-sm"
                    rows={4}
                  />
                  <button
                    type="submit"
                    className={`bg-black text-white py-3 rounded-md text-sm md:text-base font-bold`}
                  >
                    Submit Interest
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
                  Your submission has been received. We&apos;ll get in touch soon!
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
}
