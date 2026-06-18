interface ProposalContent {
  coverLetter: string;
  about: string;
  portfolio: string;
  coreFeatures: string[];
  integrations: { name: string; description: string }[];
  websiteStructure: string[];
  appStructure: string[];
  approach: {
    planning: string[];
    design: string[];
    build: string[];
    testTrain: string[];
    launch: string[];
    support: string[];
  };
  timeline: { phase: string; date: string }[];
  costItems: { name: string; price: number; qty: number }[];
  totalCost: number;
  paymentTerms: string;
  terms: string;
}

interface Client {
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

interface Sender {
  name: string;
  company: string;
}

interface ProposalRendererProps {
  content: ProposalContent;
  client: Client;
  sender: Sender;
  status: string;
  signature?: string | null;
  proposalId: string;
  onSignClick?: () => void;
}

export default function ProposalRenderer({
  content,
  client,
  sender,
  status,
  signature,
  proposalId,
  onSignClick,
}: ProposalRendererProps) {
  const subtotal = content.costItems?.reduce((sum, item) => sum + item.price * item.qty, 0) ?? content.totalCost ?? 0;

  return (
    <div
      className="bg-white max-w-4xl mx-auto shadow-lg"
      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      dir="ltr"
    >
      {/* Cover Page */}
      <div
        className="relative min-h-screen flex flex-col justify-between p-16"
        style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #C0392B 100%)" }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Decorative circles */}
        <div className="absolute" style={{ width: 500, height: 500, borderRadius: "50%", border: "80px solid rgba(220,38,38,0.7)", top: "10%", left: "-10%", zIndex: 1 }} />
        <div className="absolute" style={{ width: 300, height: 300, borderRadius: "50%", border: "60px solid rgba(30,58,138,0.8)", bottom: "5%", right: "-5%", zIndex: 1 }} />
        <div className="absolute" style={{ width: 120, height: 120, borderRadius: "50%", background: "rgba(220,38,38,0.8)", top: "8%", right: "20%", zIndex: 1 }} />

        <div className="relative z-10">
          <h1
            className="text-white font-bold"
            style={{ fontSize: "3.5rem", lineHeight: 1.1, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
          >
            Web App Development<br />Proposal
          </h1>
        </div>

        <div className="relative z-10 flex justify-between text-white">
          <div>
            <p className="font-bold mb-1">Prepared for:</p>
            <p>{client.firstName} {client.lastName}</p>
            <p>{client.company}</p>
          </div>
          <div className="text-right">
            <p className="font-bold mb-1">Prepared by:</p>
            <p>{sender.name}</p>
            <p>{sender.company}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-16 py-12 space-y-12" style={{ color: "#1a1a2e", lineHeight: 1.8 }}>

        {/* Client info */}
        <div>
          <p><strong>Company:</strong> {client.company}</p>
          {client.address && (
            <p><strong>Address:</strong> {client.address} {client.city} {client.state} {client.postalCode}</p>
          )}
        </div>

        {/* Cover Letter */}
        <section>
          <SectionTitle>Cover Letter</SectionTitle>
          <p className="mb-4">Dear {client.firstName} {client.lastName},</p>
          <div style={{ whiteSpace: "pre-line" }}>{content.coverLetter}</div>
        </section>

        {/* Table of Contents */}
        <section>
          <SectionTitle>Table of Contents</SectionTitle>
          <div className="space-y-1">
            {[
              `About ${sender.company}`,
              "Portfolio",
              "Core Features",
              "Our Approach",
              "Project Timeline",
              "Project Cost",
              "Terms and Conditions",
              "Final Agreement",
            ].map((item) => (
              <p key={item} className="font-semibold">{item}</p>
            ))}
          </div>
        </section>

        {/* About */}
        <section>
          <SectionTitle>About {sender.company}</SectionTitle>
          <p>{content.about}</p>
        </section>

        {/* Portfolio */}
        <section>
          <SectionTitle>Portfolio</SectionTitle>
          <p>{content.portfolio}</p>
        </section>

        {/* Core Features */}
        <section>
          <SectionTitle>Core Features</SectionTitle>
          <p className="mb-3">
            {client.company} focuses on delivering quality to customers. As such, we have identified the following core features:
          </p>
          <ol className="list-decimal list-inside space-y-1 mb-6">
            {content.coreFeatures?.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ol>

          <SubTitle>Integrations</SubTitle>
          <p className="mb-3">{sender.company} will add the following integrations:</p>
          <ul className="space-y-1">
            {content.integrations?.map((int, i) => (
              <li key={i} className="flex gap-2">
                <span>•</span>
                <span><strong>{int.name}</strong> — {int.description}</span>
              </li>
            ))}
          </ul>

          <SubTitle className="mt-6">Website Structure</SubTitle>
          <p className="mb-3">The basic website structure we implement contains the following:</p>
          <ul className="space-y-1">
            {content.websiteStructure?.map((item, i) => (
              <li key={i} className="flex gap-2"><span>•</span>{item}</li>
            ))}
          </ul>

          <SubTitle className="mt-6">App Structure</SubTitle>
          <ul className="space-y-1">
            {content.appStructure?.map((item, i) => (
              <li key={i} className="flex gap-2"><span>•</span>{item}</li>
            ))}
          </ul>
        </section>

        {/* Approach */}
        <section>
          <SectionTitle>Our Approach</SectionTitle>
          <p className="mb-6">
            {sender.company} applies a six-step framework to every development project. This allows us to
            break projects down into distinct phases and monitor progression and results more effectively.
          </p>

          {([
            ["1", "Planning", content.approach?.planning],
            ["2", "Design", content.approach?.design],
            ["3", "Build", content.approach?.build],
            ["4", "Test & Train", content.approach?.testTrain],
            ["5", "Launch", content.approach?.launch],
            ["6", "Support", content.approach?.support],
          ] as [string, string, string[]][]).map(([num, title, steps]) => (
            <div key={num} className="mb-6">
              <div className="flex items-start gap-4 mb-3">
                <span className="text-2xl font-bold" style={{ color: "#C0392B", minWidth: 32 }}>{num}</span>
                <SubTitle>{title}</SubTitle>
              </div>
              <ul className="space-y-1 pr-8">
                {steps?.map((step, i) => (
                  <li key={i} className="flex gap-2"><span>•</span>{step}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Timeline */}
        <section>
          <SectionTitle>Project Timeline</SectionTitle>
          <p className="mb-4">
            Below is a breakdown of your project timeline, according to preliminary analysis and following our
            standard execution process:
          </p>
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ borderBottom: "2px solid #1E3A8A" }}>
                <th className="text-left py-3 font-bold" style={{ color: "#1E3A8A" }}>Web &amp; App Development Phase</th>
                <th className="text-left py-3 font-bold" style={{ color: "#1E3A8A" }}>Date Complete</th>
              </tr>
            </thead>
            <tbody>
              {content.timeline?.map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td className="py-3">{row.phase}</td>
                  <td className="py-3">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Cost */}
        <section>
          <SectionTitle>Project Cost</SectionTitle>
          <p className="mb-4">Here is how the costs associated with the project break down:</p>
          <table className="w-full border-collapse mb-4">
            <thead>
              <tr style={{ borderBottom: "2px solid #1E3A8A" }}>
                <th className="text-left py-3 font-bold" style={{ color: "#1E3A8A" }}>Name</th>
                <th className="text-left py-3 font-bold" style={{ color: "#1E3A8A" }}>Price</th>
                <th className="text-left py-3 font-bold" style={{ color: "#1E3A8A" }}>QTY</th>
                <th className="text-right py-3 font-bold" style={{ color: "#1E3A8A" }}>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {content.costItems?.map((item, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td className="py-3">{item.name}</td>
                  <td className="py-3">${item.price.toLocaleString()}</td>
                  <td className="py-3">{item.qty}</td>
                  <td className="py-3 text-right">${(item.price * item.qty).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end">
            <div className="space-y-1 text-right min-w-48">
              <div className="flex justify-between gap-8"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between gap-8"><span>Discount</span><span>$0</span></div>
              <div className="flex justify-between gap-8"><span>Tax</span><span>$0</span></div>
              <div className="flex justify-between gap-8 font-bold text-lg border-t border-gray-300 pt-2">
                <span>Total</span><span>${subtotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
          {content.paymentTerms && (
            <p className="mt-6 text-sm">{content.paymentTerms}</p>
          )}
        </section>

        {/* Terms */}
        <section>
          <SectionTitle>Terms and Conditions</SectionTitle>
          <p style={{ whiteSpace: "pre-line" }}>{content.terms}</p>
        </section>

        {/* Signature Section */}
        <section>
          <SectionTitle>Final Agreement</SectionTitle>

          {status === "paid" || status === "signed" ? (
            <div className="mb-8">
              <div className="border border-green-200 bg-green-50 rounded-xl p-4 flex items-center gap-3 mb-6">
                <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-green-700 font-medium">
                  {status === "paid" ? "This proposal has been signed and paid." : "This proposal has been signed."}
                </span>
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-16 mt-8">
            <div>
              <p className="font-bold mb-8">{sender.company}</p>
              <div className="border-b-2 border-gray-400 pb-2 mb-2" style={{ height: 60 }} />
              <p className="text-sm text-gray-500">{sender.name}</p>
            </div>
            <div>
              <p className="font-bold mb-8">{client.company}</p>
              {signature ? (
                <div className="mb-2" style={{ height: 60 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={signature} alt="Client signature" style={{ maxHeight: 60, maxWidth: "100%" }} />
                </div>
              ) : (
                <div className="border-b-2 border-gray-400 pb-2 mb-2" style={{ height: 60 }} />
              )}
              <p className="text-sm text-gray-500">{client.firstName} {client.lastName}</p>
            </div>
          </div>

          {/* Sign & Pay button */}
          {status !== "paid" && status !== "signed" && onSignClick && (
            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">Please review this proposal and sign below to proceed.</p>
              <button
                onClick={onSignClick}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Sign &amp; Pay
              </button>
            </div>
          )}

          {status === "signed" && (
            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">Thank you for signing. Please proceed with payment to confirm your project.</p>
              <button
                onClick={async () => {
                  const res = await fetch("/api/stripe/checkout", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ proposalId }),
                  });
                  const data = await res.json();
                  if (data.url) window.location.href = data.url;
                }}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Proceed to Payment (₪50)
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-bold text-2xl mb-4"
      style={{ color: "#1E3A8A", borderBottom: "2px solid #e5e7eb", paddingBottom: 8 }}
    >
      {children}
    </h2>
  );
}

function SubTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={`font-bold text-lg mb-2 ${className}`} style={{ color: "#C0392B" }}>
      {children}
    </h3>
  );
}
