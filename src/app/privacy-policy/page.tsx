'use client';

import React from 'react';
import Link from 'next/link';
import { urbanist, poppins } from '../fonts';

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col items-center justify-center bg-black min-h-screen w-full pt-40">
      <main className="w-10/12 md:w-10/12 lg:w-2/3 bg-white rounded-2xl md:rounded-4xl p-8 md:p-16 text-black">
        <h1 className={`text-3xl md:text-4xl font-bold text-center mb-4 ${poppins.className}`}>Privacy Policy</h1>
        <p className={`text-sm text-center text-gray-600 mb-12 ${urbanist.className}`}>Effective Date: July 9, 2025</p>

        <section className={`${urbanist.className} space-y-10 text-sm md:text-base leading-relaxed text-black`}>
          <div>
            <h2 className="text-xl font-semibold mb-2">1. What We Collect</h2>
            <p>We collect only the information you provide when submitting a form on our site:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Full name</strong></li>
              <li><strong>Email address</strong></li>
              <li><strong>Phone number</strong> (optional)</li>
              <li><strong>How you’d like to get involved</strong></li>
              <li><strong>Visit-related details or questions</strong></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">2. Why We Collect This</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To assist you in joining us for Sabbath services or ministry activities</li>
              <li>To respond to your inquiries and provide relevant information</li>
              <li>To notify our ministry team and coordinate follow-up if needed</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">3. How Your Data Is Used</h2>
            <p>We <strong>do not</strong> sell, rent, or share your information with third parties. Your data is used solely for internal communication and follow-up regarding your interest in the ministry.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">4. Who Can Access This Information</h2>
            <p>Only authorized team members within The True Gospel Ministries can access form submissions. Your details are never published publicly or shared without consent.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
            <p>
              We use secure methods to store and handle your data. All form submissions are protected by HTTPS encryption and securely stored in our private system.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>You may request to view, update, or delete your data</li>
              <li>You may contact us at any time to withdraw your information</li>
            </ul>
            <p className="mt-2 break-words">
              To make a request, email us at:
              <Link href="mailto:admin@thetruegospelministries.org" className="text-black underline ml-1">admin@thetruegospelministries.org</Link>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">7. Changes to This Policy</h2>
            <p>We may occasionally update this policy. Any changes will be posted here along with the new effective date.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">8. Contact Us</h2>
            <p>
              For any questions or concerns, please reach out to us at:
              <Link href="mailto:admin@thetruegospelministries.org" className="text-black underline break-words ml-1">admin@thetruegospelministries.org</Link>
            </p>
          </div>
        </section>

        <div className="mt-16 text-center text-sm text-gray-600">
          <Link href="/" className={`rounded-md bg-black text-white px-4 py-2 ${poppins.className} font-bold`}>Return to Home</Link>
        </div>
      </main>
    </div>
  );
}
