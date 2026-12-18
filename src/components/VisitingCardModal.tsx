import React, { useState } from 'react';
import { 
  Phone, Mail, Globe, MapPin, Sparkles, ShieldCheck, 
  Printer, Copy, Check, MessageCircle, 
  RotateCw, Award, ExternalLink, Crown, Download, Share2
} from 'lucide-react';
import cardFrontImg from '../assets/images/male_massager_visiting_card_front_1793584908743.jpg';
import cardBackImg from '../assets/images/male_massager_visiting_card_back_1793584923336.jpg';

interface VisitingCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VisitingCardModal({ isOpen, onClose }: VisitingCardModalProps) {
  const [activeSide, setActiveSide] = useState<'front' | 'back'>('front');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const phone = "+91 9101478093";
  const email = "malemassageratyourplace@gmail.com";
  const website = "male-massager-at-your-place.vercel.app";
  const whatsappUrl = "https://wa.me/919101478093?text=Hi..%20I%20need%20a%20relaxing%20and%20refreshing%20massage%20service%20in%20my%20place%2C%20can%20I%20get%20now%3F";

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#0e0f14] border border-amber-400/30 rounded-[32px] p-5 sm:p-8 shadow-2xl shadow-black my-auto text-white">
        
        {/* Glow ambient background in dialog */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header & Close */}
        <div className="flex items-center justify-between pb-5 border-b border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-500 to-amber-600 flex items-center justify-center text-black shadow-lg shadow-gold/20 font-bold">
              <Crown className="w-5 h-5 fill-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                  Official Luxury Visiting Card
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Ready to Save
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-medium">
                High-Resolution 24K Gold Foil Physical Card (Tap to Save or Share)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-zinc-900/90 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-gold/50 transition-all cursor-pointer hover:rotate-90"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Card Side Toggle Buttons */}
        <div className="flex items-center justify-center gap-3 my-5 relative z-10">
          <div className="inline-flex p-1 rounded-2xl bg-zinc-900/90 border border-white/10 shadow-inner">
            <button
              onClick={() => setActiveSide('front')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSide === 'front' 
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-lg shadow-gold/30' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              ✦ Front Side (Logo & Contact)
            </button>
            <button
              onClick={() => setActiveSide('back')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSide === 'back' 
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-lg shadow-gold/30' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              ✦ Back Side (Services & QR)
            </button>
          </div>
          <button
            onClick={() => setActiveSide(activeSide === 'front' ? 'back' : 'front')}
            className="p-2.5 rounded-2xl bg-zinc-900 text-zinc-300 hover:text-amber-300 border border-white/10 hover:border-amber-400/50 transition-all cursor-pointer"
            title="Flip to other side"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* ============================================================== */}
        {/* THE VISITING CARD IMAGE CANVAS                                 */}
        {/* ============================================================== */}
        <div 
          id="magnetic-visiting-card-print"
          className="relative mx-auto w-full max-w-xl rounded-2xl overflow-hidden border-2 border-amber-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.85)] group transition-all"
        >
          <img 
            src={activeSide === 'front' ? cardFrontImg : cardBackImg} 
            alt={activeSide === 'front' ? "Visiting Card Front" : "Visiting Card Back"}
            className="w-full h-auto object-cover rounded-xl transition-all duration-300 group-hover:scale-[1.01]"
          />

          {/* Floating Quick Download Badge */}
          <a
            href={activeSide === 'front' ? cardFrontImg : cardBackImg}
            download={`male_massager_visiting_card_${activeSide}.jpg`}
            className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/80 hover:bg-black text-amber-300 text-xs font-bold border border-amber-400/50 backdrop-blur-md shadow-lg transition-all hover:scale-105"
            title="Download Card Image"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save Image</span>
          </a>
        </div>

        <p className="text-center text-[11px] text-zinc-400 mt-3">
          💡 <em>Tip: Long press (or right click) on the image above to save it to your photos, or tap "Save Image".</em>
        </p>

        {/* Copy Notification Toast */}
        {copiedText && (
          <div className="mt-3 text-center text-xs text-emerald-400 font-semibold flex items-center justify-center gap-1.5 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Copied {copiedText} to clipboard! Ready to paste.</span>
          </div>
        )}

        {/* Action Buttons Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/10">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-900/30 cursor-pointer active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            Chat WhatsApp
          </a>

          <button
            onClick={() => handleCopy(
              `✨ Male Massager At Your Place ✨\n` +
              `👑 Premium In-Home & Hotel Outcall Massage Therapy (Exclusively for Females & Single Ladies)\n` +
              `🛡️ 100% Private, Certified Therapists & Warm Herbal Oils\n` +
              `📞 WhatsApp/Call: ${phone}\n` +
              `🌐 Website: https://${website}\n` +
              `✉️ Email: ${email}\n` +
              `⚡ Special Offer: Flat ₹1,000 OFF on all bookings!`,
              'Card Details'
            )}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-bold border border-white/10 transition-all cursor-pointer active:scale-95 hover:border-amber-400/40"
          >
            <Copy className="w-4 h-4 text-amber-400" />
            Copy All Info
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-bold border border-white/10 transition-all cursor-pointer active:scale-95 hover:border-amber-400/40"
          >
            <Printer className="w-4 h-4 text-zinc-300" />
            Print Card
          </button>

          <a
            href={activeSide === 'front' ? cardFrontImg : cardBackImg}
            download={`visiting_card_${activeSide}.jpg`}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-black text-xs font-extrabold transition-all shadow-lg shadow-gold/20 cursor-pointer active:scale-95"
          >
            <Download className="w-4 h-4" />
            Download JPG
          </a>
        </div>

        {/* Print Styling Sheet */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            body * {
              visibility: hidden !important;
            }
            #magnetic-visiting-card-print, 
            #magnetic-visiting-card-print * {
              visibility: visible !important;
            }
            #magnetic-visiting-card-print {
              position: fixed !important;
              left: 50% !important;
              top: 50% !important;
              transform: translate(-50%, -50%) !important;
              width: 3.5in !important;
              height: 2in !important;
              border: none !important;
              box-shadow: none !important;
            }
          }
        `}} />
      </div>
    </div>
  );
}
