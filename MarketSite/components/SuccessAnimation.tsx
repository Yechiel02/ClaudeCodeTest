"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

interface SuccessAnimationProps {
  onClose: () => void;
}

export default function SuccessAnimation({ onClose }: SuccessAnimationProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Fire confetti
    const end = Date.now() + 3000;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#1E3A8A", "#2563EB", "#10B981", "#F59E0B"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#1E3A8A", "#2563EB", "#10B981", "#F59E0B"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();

    const timer = setTimeout(() => {
      setVisible(false);
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl text-center p-12 max-w-md w-full animate-bounce-in">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Thank you! 🎉
        </h2>
        <p className="text-gray-600 text-lg mb-2">
          Your proposal has been signed and paid successfully.
        </p>
        <p className="text-gray-400 text-sm mb-8">
          We&apos;re excited to work with you. You&apos;ll be hearing from us soon!
        </p>

        <button
          onClick={() => { setVisible(false); onClose(); }}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
