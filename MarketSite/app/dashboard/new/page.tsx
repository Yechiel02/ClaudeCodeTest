"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProposalPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const [clientFirstName, setClientFirstName] = useState("");
  const [clientLastName, setClientLastName] = useState("");
  const [clientCompany, setClientCompany] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [clientCity, setClientCity] = useState("");
  const [clientState, setClientState] = useState("");
  const [clientPostalCode, setClientPostalCode] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderCompany, setSenderCompany] = useState("");
  const [description, setDescription] = useState("");

  function handleStep1(e: React.FormEvent) {
    e.preventDefault();
    setStep(2);
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setGenerating(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description,
          clientFirstName,
          clientLastName,
          clientCompany,
          clientAddress,
          clientCity,
          clientState,
          clientPostalCode,
          senderName,
          senderCompany,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");

      router.push(`/proposal/${data.id}?new=1`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "שגיאה ביצירת ההצעה");
      setGenerating(false);
    }
  }

  if (generating) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Claude מייצר את ההצעה...</h2>
          <p className="text-gray-500">אנחנו בונים עבורך הצעה מקצועית ומותאמת אישית</p>
          <p className="text-gray-400 text-sm mt-2">זה עשוי לקחת כ-20 שניות</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-lg font-bold text-gray-900">הצעה חדשה</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Steps indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className={`flex items-center gap-2 text-sm font-medium ${step === 1 ? "text-blue-600" : "text-green-600"}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === 1 ? "bg-blue-600 text-white" : "bg-green-500 text-white"}`}>
              {step === 1 ? "1" : "✓"}
            </div>
            פרטי לקוח
          </div>
          <div className="flex-1 h-px bg-gray-200" />
          <div className={`flex items-center gap-2 text-sm font-medium ${step === 2 ? "text-blue-600" : "text-gray-400"}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"}`}>
              2
            </div>
            תיאור הפרויקט
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          {step === 1 ? (
            <form onSubmit={handleStep1} className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">פרטי הלקוח ושלך</h2>
                <p className="text-gray-500 text-sm">המידע יופיע בכותרת ובמכתב הפתיחה של ההצעה</p>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">הפרטים שלך (שולח)</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">שם מלא</label>
                    <input
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="ישראל ישראלי"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">שם החברה</label>
                    <input
                      value={senderCompany}
                      onChange={(e) => setSenderCompany(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="My Dev Studio"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">פרטי הלקוח</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">שם פרטי</label>
                    <input
                      value={clientFirstName}
                      onChange={(e) => setClientFirstName(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">שם משפחה</label>
                    <input
                      value={clientLastName}
                      onChange={(e) => setClientLastName(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Smith"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm text-gray-600 mb-1">שם החברה</label>
                    <input
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm text-gray-600 mb-1">כתובת (אופציונלי)</label>
                    <input
                      value={clientAddress}
                      onChange={(e) => setClientAddress(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="123 Main St"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">עיר</label>
                    <input
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Tel Aviv"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">מדינה / מיקוד</label>
                    <div className="flex gap-2">
                      <input
                        value={clientState}
                        onChange={(e) => setClientState(e.target.value)}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="IL"
                      />
                      <input
                        value={clientPostalCode}
                        onChange={(e) => setClientPostalCode(e.target.value)}
                        className="w-24 px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="6100"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-2"
              >
                המשך לשלב הבא
              </button>
            </form>
          ) : (
            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">תאר את הפרויקט</h2>
                <p className="text-gray-500 text-sm">Claude ישתמש בתיאור זה כדי לייצר הצעה מקצועית ומותאמת</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  תיאור הפרויקט
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                  placeholder={`לדוגמה: הלקוח הוא חנות בגדים מקוונת שצריכה אתר + אפליקציה. הם רוצים מערכת קטלוג מוצרים, עגלת קניות, ו-dashboard לניהול הזמנות. הפרויקט אמור להסתיים תוך 3 חודשים. הם רוצים אינטגרציה עם Stripe לתשלומים ו-Mailchimp לניוזלטר...`}
                />
                <p className="text-xs text-gray-400 mt-1">ככל שהתיאור מפורט יותר, ההצעה תהיה טובה יותר</p>
              </div>

              {error && (
                <div className="text-sm p-3 rounded-lg bg-red-50 text-red-700">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
                >
                  חזור
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  ייצור הצעה עם Claude
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
