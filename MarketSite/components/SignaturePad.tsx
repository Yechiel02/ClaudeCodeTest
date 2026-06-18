"use client";

import { useRef, useEffect, useState } from "react";
import SignaturePadLib from "signature_pad";

interface SignaturePadProps {
  proposalId: string;
  onComplete: () => void;
  onCancel: () => void;
}

export default function SignaturePad({ proposalId, onComplete, onCancel }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const padRef = useRef<SignaturePadLib | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    canvas.getContext("2d")?.scale(ratio, ratio);

    padRef.current = new SignaturePadLib(canvas, {
      backgroundColor: "rgb(255, 255, 255)",
      penColor: "rgb(10, 10, 80)",
      minWidth: 1.5,
      maxWidth: 3,
    });

    return () => {
      padRef.current?.off();
    };
  }, []);

  function handleClear() {
    padRef.current?.clear();
  }

  async function handleConfirm() {
    if (!padRef.current || padRef.current.isEmpty()) {
      setError("Please draw your signature first");
      return;
    }

    setError("");
    setSaving(true);

    try {
      const signatureData = padRef.current.toDataURL("image/png");

      const res = await fetch("/api/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposalId, signatureData }),
      });

      if (!res.ok) throw new Error("Failed to save signature");

      onComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Sign the Proposal</h2>
          <p className="text-gray-500 text-sm mt-1">Draw your signature in the box below</p>
        </div>

        <div className="p-6">
          <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50" style={{ height: 200 }}>
            <canvas
              ref={canvasRef}
              className="w-full h-full cursor-crosshair"
              style={{ touchAction: "none" }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">Sign above</p>

          {error && (
            <p className="text-sm text-red-600 mt-2 text-center">{error}</p>
          )}
        </div>

        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={handleClear}
            className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition text-sm"
          >
            Clear
          </button>
          <button
            onClick={onCancel}
            className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={saving}
            className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition text-sm disabled:opacity-50"
          >
            {saving ? "Saving..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
