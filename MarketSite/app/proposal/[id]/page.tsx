"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase-client";
import ProposalRenderer from "@/components/ProposalRenderer";
import SignaturePad from "@/components/SignaturePad";
import SuccessAnimation from "@/components/SuccessAnimation";

interface Proposal {
  id: string;
  title: string;
  status: string;
  client: {
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  sender: { name: string; company: string };
  content: Record<string, unknown>;
  signature?: string | null;
}

export default function ProposalPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;

  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isNew = searchParams.get("new") === "1";
  const isSuccessReturn = searchParams.get("success") === "1";

  const fetchProposal = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("proposals")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      setNotFound(true);
    } else {
      setProposal(data);
      if (isSuccessReturn && data.status === "paid") {
        setShowSuccess(true);
      }
    }
    setLoading(false);
  }, [id, isSuccessReturn]);

  useEffect(() => {
    fetchProposal();
  }, [fetchProposal]);

  async function handleSignComplete() {
    setShowSignaturePad(false);
    await fetchProposal();
  }

  function handleSuccessClose() {
    setShowSuccess(false);
    window.history.replaceState({}, "", `/proposal/${id}`);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (notFound || !proposal) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Proposal not found</h1>
          <p className="text-gray-500">This proposal may have been removed or the link is incorrect.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100" dir="ltr">
      {/* Top bar for owner */}
      {isNew && (
        <div className="bg-blue-600 text-white px-6 py-3">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Your proposal is ready!</span>
            </div>
            <button
              onClick={() => {
                const url = `${window.location.origin}/proposal/${id}`;
                navigator.clipboard.writeText(url);
                alert("Link copied to clipboard!");
              }}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded-lg text-sm font-medium transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy link for client
            </button>
          </div>
        </div>
      )}

      {/* Print button */}
      <div className="max-w-4xl mx-auto px-4 py-4 flex justify-end gap-3">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 px-4 py-2 rounded-lg hover:bg-white transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Save as PDF
        </button>
      </div>

      {/* Proposal */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <ProposalRenderer
          content={proposal.content as unknown as Parameters<typeof ProposalRenderer>[0]["content"]}
          client={proposal.client}
          sender={proposal.sender}
          status={proposal.status}
          signature={proposal.signature}
          proposalId={id}
          onSignClick={() => setShowSignaturePad(true)}
        />
      </div>

      {/* Signature pad modal */}
      {showSignaturePad && (
        <SignaturePad
          proposalId={id}
          onComplete={handleSignComplete}
          onCancel={() => setShowSignaturePad(false)}
        />
      )}

      {/* Success animation */}
      {showSuccess && (
        <SuccessAnimation onClose={handleSuccessClose} />
      )}

      {/* Print styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .max-w-4xl { max-width: 100% !important; }
          .shadow-lg { box-shadow: none !important; }
        }
      `}</style>
    </div>
  );
}
