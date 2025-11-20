'use client';

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import Link from "next/link";
import { poppins } from "../fonts";

export const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
    { href: '/signin', label: 'Sign In' },
    { href: '/signup', label: 'Sign Up' },
  ];

  return (
    <div>
      {/* Hamburger Icon */}
      <IoMenu
        onClick={() => setIsOpen(true)}
        size={32}
        className="text-white cursor-pointer"
      />

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black bg-opacity-40 z-40"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30, duration: 2 }}
              className="fixed right-0 top-0 h-full w-72 sm:w-80 bg-white z-50 shadow-2xl p-6 flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h2 className={`${poppins.className} text-xl font-bold text-gray-800`}>Menu</h2>
                <FaTimes
                  onClick={handleClose}
                  className="text-2xl text-gray-800 cursor-pointer"
                />
              </div>

              {/* Navigation Links */}
              <ul className="flex flex-col space-y-5">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      onClick={handleClose}
                      className={`${poppins.className} text-lg text-gray-900 hover:text-blue-600 transition-colors duration-200`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};