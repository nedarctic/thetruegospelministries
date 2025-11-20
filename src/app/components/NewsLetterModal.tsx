import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { urbanist } from "../fonts";
import { IoClose } from "react-icons/io5";

interface NewsletterModalProps {
  isOpen: boolean;
  closeModal: () => void;
  state: "loading" | "success" | "error";
  errorMessage?: string;
}

const NewsletterModal = ({ isOpen, closeModal, state, errorMessage }: NewsletterModalProps) => {
  useEffect(() => {
    if (state === "success") {
      const timeout = setTimeout(() => {
        closeModal();
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [state, closeModal]);

  const getContent = () => {
    switch (state) {
      case "loading":
        return (
          <>
            <h2 className="text-xl font-semibold mb-2">Subscribing...</h2>
            <p className="text-sm text-gray-600">Please wait while we process your request.</p>
          </>
        );
      case "success":
        return (
          <>
            <h2 className="text-xl font-semibold mb-2">Thank You!</h2>
            <p className="text-sm text-gray-700 mb-4">
              You have successfully subscribed to our newsletter.
            </p>
            <button
              onClick={closeModal}
              className="bg-black text-white py-2 px-4 rounded-md font-bold text-sm"
            >
              Close
            </button>
          </>
        );
      case "error":
        return (
          <>
            <p className="text-xl text-black mb-4">{errorMessage}</p>
            <button
              onClick={closeModal}
              className="bg-black text-white py-2 px-4 rounded-md font-bold text-sm"
            >
              Close
            </button>
          </>
        );
    }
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
              onClick={closeModal}
            >
              <IoClose size={28} />
            </button>
            {getContent()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewsletterModal;
