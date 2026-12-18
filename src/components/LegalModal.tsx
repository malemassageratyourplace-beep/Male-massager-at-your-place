import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms';
  onClose: () => void;
}

export default function LegalModal({ type, onClose }: LegalModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-[#16181f] border border-border/60 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-300">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-zinc-900/60">
          <div className="flex items-center space-x-2">
            {type === 'privacy' ? (
              <ShieldCheck className="w-5 h-5 text-gold" />
            ) : (
              <FileText className="w-5 h-5 text-gold" />
            )}
            <h3 className="text-lg font-bold text-white">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm leading-relaxed text-zinc-300">
          {type === 'privacy' ? (
            <>
              <p className="text-xs text-zinc-400">Last updated: September 2026</p>
              
              <h4 className="font-semibold text-white text-base">1. Introduction</h4>
              <p>
                Welcome to Male Massager At Your Place. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we handle your personal information, your rights, and how the law protects you.
              </p>

              <h4 className="font-semibold text-white text-base">2. Information We Collect</h4>
              <p>
                When you book an appointment, we may collect information including your name, contact phone number/WhatsApp, address/hotel location, and session preferences. This data is strictly used for fulfilling doorstep wellness appointments.
              </p>

              <h4 className="font-semibold text-white text-base">3. Google AdSense & Cookies</h4>
              <p>
                We use Google AdSense to serve advertisements on our website. Google, as a third-party vendor, uses cookies (including the DoubleClick DART cookie) to serve ads based on your visit to this site and other sites on the Internet.
              </p>
              <p>
                Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-gold underline">Google Ads Settings</a>. Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-gold underline">aboutads.info</a>.
              </p>

              <h4 className="font-semibold text-white text-base">4. Data Security</h4>
              <p>
                We maintain appropriate administrative and technical safeguards to protect the security, confidentiality, and integrity of your personal information.
              </p>

              <h4 className="font-semibold text-white text-base">5. Contact Us</h4>
              <p>
                If you have questions regarding this Privacy Policy, please contact us at <a href="mailto:malemassageratyourplace@gmail.com" className="text-gold underline">malemassageratyourplace@gmail.com</a> or via WhatsApp.
              </p>
            </>
          ) : (
            <>
              <p className="text-xs text-zinc-400">Last updated: September 2026</p>

              <h4 className="font-semibold text-white text-base">1. Therapeutic & Wellness Services Only</h4>
              <p>
                Male Massager At Your Place provides certified, non-sexual, professional therapeutic massage and wellness bodywork exclusively. We maintain strict professional ethics.
              </p>

              <h4 className="font-semibold text-white text-base">2. Free Booking & Payment</h4>
              <p>
                We offer Free Booking (₹0 advance) with Pay After Meeting—you pay the session fee directly in Cash or UPI after your massage is completed. Full Online Payment is also available at checkout. All service discounts apply as stated.
              </p>

              <h4 className="font-semibold text-white text-base">3. Cancellation & Refund Policy</h4>
              <p>
                Cancellations made more than 2 hours before scheduled therapist departure are eligible for prompt refunds or rescheduling. Please refer to our Refund Policy page for full details.
              </p>

              <h4 className="font-semibold text-white text-base">4. Conduct & Safety</h4>
              <p>
                Both clients and therapists are entitled to a safe, comfortable, and respectful environment. Any inappropriate request will result in immediate termination of the session without refund.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-border/40 bg-zinc-900/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold rounded-lg bg-gold text-black hover:bg-gold-light transition-all"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
