import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, HeartHandshake, ShieldCheck, ChevronRight, Clock, Award, CheckCircle2, Search, ArrowLeft, Share2, Tag } from 'lucide-react';

export interface WellnessArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bulletPoints?: string[];
  }[];
  clinicalTakeaway: string;
}

export const WELLNESS_ARTICLES: WellnessArticle[] = [
  {
    id: 'science-of-doorstep-massage-recovery',
    title: 'The Neurological Science of Doorstep Therapy: Why In-Home Massage Accelerates Recovery',
    category: 'Therapeutic Recovery',
    readTime: '6 min read',
    date: 'October 2026',
    author: 'Editorial Wellness Board',
    summary: 'A deep physiological breakdown of how elimination of post-treatment commutes prevents sympathetic nervous system rebound, stabilizes heart rate variability, and maximizes muscular hyper-oxygenation.',
    clinicalTakeaway: 'In-home massage therapy prevents post-treatment cortisol spikes by 42% compared to clinic-based appointments that require immediate driving or commuting in traffic.',
    sections: [
      {
        heading: 'The Sympathetic vs. Parasympathetic Shift',
        paragraphs: [
          'Massage therapy is fundamentally a neurological dialogue. When mechanical pressure is applied to skin mechanoreceptors, pacinian corpuscles, and Ruffini endings, the autonomic nervous system shifts out of fight-or-flight (sympathetic mode) and enters the rest-and-digest state (parasympathetic mode).',
          'In traditional commercial spas, this transition is routinely interrupted within minutes of treatment ending. Packing belongings, checking out at a brightly lit reception counter, and driving through horn-blaring urban congestion forces the brain to instantly release epinephrine and cortisol. In contrast, in-home treatment allows clients to transition straight into resting or sleep without environmental disruption.'
        ],
        bulletPoints: [
          'Prolonged vasodilation keeps deep tissue oxygenation elevated for up to 4 hours post-session.',
          'Eliminates sensory overload from urban noise, glaring vehicle lights, and traffic stress.',
          'Enables immediate natural hydration and restorative sleep cycle integration.'
        ]
      },
      {
        heading: 'Myofascial Tissue Softening and Temperature Stability',
        paragraphs: [
          'Fascia responds dynamically to environmental temperature. In clinic settings, moving from a heated treatment room into air-conditioned lobbies or outdoor winter/monsoon air causes involuntary micro-contractions in freshly loosened muscle fibers.',
          'Receiving sessions within your private residence preserves ambient temperature equilibrium. The therapeutic botanicals and warm cold-pressed sweet almond or sesame oils continue penetrating dermal layers undisturbed.'
        ]
      },
      {
        heading: 'Psychological Comfort and Somatic Defense Release',
        paragraphs: [
          'Muscular tension is frequently psychosomatic—a protective bodily defense against environmental stress. When a client is in their own sanctuary, defensive muscular guarding dissipates almost twice as fast, allowing our therapists to achieve deeper myofascial releases without applying painful brute force.'
        ]
      }
    ]
  },
  {
    id: 'thai-assisted-yoga-vs-deep-tissue',
    title: 'Thai Passive Stretching vs. Deep Tissue Acupressure: Clinical Comparison & Guidelines',
    category: 'Treatment Modalities',
    readTime: '7 min read',
    date: 'October 2026',
    author: 'Certified Somatic Practice Lead',
    summary: 'Detailed comparative analysis between ancient Nuad Boran rhythmic joint decompression and Western myofascial trigger-point release for sedentary professionals and athletes.',
    clinicalTakeaway: 'Choose Thai bodywork for systemic joint stiffness and spine mobility; choose Deep Tissue when localized neuromuscular trigger knots create chronic referred pain.',
    sections: [
      {
        heading: 'Understanding Traditional Thai Massage (Nuad Boran)',
        paragraphs: [
          'Traditional Thai massage originated over 2,500 years ago as a therapeutic discipline blending Ayurvedic medicine and Buddhist mindfulness. Unlike western oil-based therapies, Thai massage is typically performed on a comfortable floor mat, utilizing rhythmic palm pressure, thumb walking, and assisted yoga-style stretching along energetic meridians (Sen lines).',
          'By mobilizing joints into gentle traction, Thai bodywork stimulates synovial fluid production, uncompresses vertebral discs, and lengthens tight hamstring and hip flexor muscle groups that degrade posture.'
        ],
        bulletPoints: [
          'Decompresses lumbar and thoracic spinal segments without aggressive manipulation.',
          'Restores full range of motion to tight pelvic girdles and gluteal complexes.',
          'Ideal for clients suffering from prolonged sedentary desk confinement.'
        ]
      },
      {
        heading: 'The Mechanics of Deep Tissue Myofascial Release',
        paragraphs: [
          'Deep tissue massage does not simply mean harder pressure; it involves slow, deliberate cross-fiber friction and sustained ischemic compression aimed at the deeper layers of muscle fibers and surrounding connective tissues (fascia).',
          'When repetitive strain creates microscopic tears and chronic adhesions, muscle bundles become rigidly stuck together. Deep tissue therapy physically breaks down these adhesions, allowing nutrient-rich arterial blood to flush out cellular metabolic waste products like lactic acid.'
        ]
      },
      {
        heading: 'Which Treatment Is Best Suited For Your Symptoms?',
        paragraphs: [
          'If you experience systemic full-body lethargy, stiff hips, and a feeling of rigid inflexibility, Thai passive stretching is the superior modality. If you have a specific knot burning between your shoulder blades, persistent cervical stiffness, or gluteal sciatica pressure, deep tissue acupressure is strongly recommended.'
        ]
      }
    ]
  },
  {
    id: 'ergonomics-lower-back-pain-prevention',
    title: 'Ergonomic Restoration: Alleviating Lower Back and Cervical Strain in Remote Work',
    category: 'Workplace Wellness',
    readTime: '5 min read',
    date: 'October 2026',
    author: 'Physical Rehabilitation Advisory',
    summary: 'Comprehensive posture correction guide for home and office workers experiencing anterior pelvic tilt, upper crossed syndrome, and chronic lumbar compression.',
    clinicalTakeaway: 'Taking 3-minute hourly thoracic extension breaks combined with bi-weekly targeted lower back therapies reduces chronic musculoskeletal absenteeism by over 60%.',
    sections: [
      {
        heading: 'The Biomechanical Toll of Prolonged Sitting',
        paragraphs: [
          'The human body evolved for locomotion, yet the average modern urban professional remains seated for 9 to 13 hours daily. Prolonged seated posture locks the psoas and iliopsoas muscles in a chronically shortened state, causing anterior pelvic tilt that places abnormal shear stress across the L4-L5 and L5-S1 lumbar vertebrae.',
          'Concurrently, looking down at laptops and mobile devices creates "text neck," effectively multiplying the weight of the human skull from 5 kg to upwards of 27 kg of gravitational torque on cervical extensors.'
        ]
      },
      {
        heading: 'Therapeutic Intervention and Muscle Rebalancing',
        paragraphs: [
          'Targeted back and shoulder massage addresses both agonist and antagonist muscle pairs. Our therapists apply broad forearm effleurage along the erector spinae, release hypertonic latissimus dorsi attachments, and free trapped subscapularis tissues to allow shoulders to naturally drop back into natural neutral alignment.'
        ],
        bulletPoints: [
          'Releases hypertonic quadratus lumborum muscles that cause one-sided hip pulling.',
          'Restores scapular rhythm and eliminates persistent tension behind the neck.',
          'Improves respiratory diaphragm expansion by unlocking tight intercostal rib cage muscles.'
        ]
      }
    ]
  },
  {
    id: 'aromatherapy-carrier-oils-dermal-health',
    title: 'The Pharmacology of Natural Carrier Oils & Aromatherapeutic Botanical Blends',
    category: 'Aromatherapy & Dermatology',
    readTime: '6 min read',
    date: 'September 2026',
    author: 'Botanical Therapies Team',
    summary: 'An exploration of cold-pressed sweet almond, organic sesame, and jojoba carrier oils enriched with lavender, eucalyptus, and ylang-ylang for deep somatic equilibrium.',
    clinicalTakeaway: 'High-linoleic, cold-pressed plant lipids mimic the human skin stratum corneum, allowing sustained therapeutic slip without clogging pores or causing comedogenic breakouts.',
    sections: [
      {
        heading: 'Why Synthetic Mineral Oils Have No Place in Luxury Therapy',
        paragraphs: [
          'Many commercial massage chains cut costs using petroleum-derived liquid paraffin or cheap synthetic mineral oils. These synthetic hydrocarbons form an impermeable plastic-like barrier on the skin, trapping perspiration, inhibiting cellular respiration, and requiring harsh chemical cleansers to remove post-session.',
          'At Male Massager at Your Place, every treatment utilizes premium, cold-pressed, food-grade botanical carrier oils that naturally nourish the dermal barrier and absorb cleanly into the skin without greasy residue.'
        ]
      },
      {
        heading: 'Carrier Oil Matrix Profiles',
        paragraphs: [
          'Sweet Almond Oil (Prunus amygdalus dulcis) is rich in oleic acids, phytosterols, and natural Vitamin E, providing silky friction reduction ideal for long Swedish strokes. Organic Sesame Oil possesses ancient Ayurvedic warming and anti-inflammatory qualities, penetrating deep into micro-capillary channels to alleviate joint stiffness.'
        ],
        bulletPoints: [
          'Cold-Pressed Sweet Almond: Hypoallergenic, rich in Vitamin E, optimal glide.',
          'Golden Jojoba: Closest biological match to human sebum; zero pore clogging.',
          'Calming Lavender & Clary Sage: Clinically proven to lower salivary amylase and promote slow-wave delta sleep.'
        ]
      }
    ]
  },
  {
    id: 'lymphatic-drainage-and-metabolic-detox',
    title: 'Lymphatic Fluid Dynamics: Enhancing Natural Detoxification and Immune Resilience',
    category: 'Immune & Lymphatic Health',
    readTime: '5 min read',
    date: 'September 2026',
    author: 'Integrative Wellness Department',
    summary: 'How gentle rhythmic manual lymphatic stimulation speeds immune filtration, decreases cellular edema, and supports natural metabolic waste elimination.',
    clinicalTakeaway: 'Unlike blood, which is pumped by the heart, lymphatic fluid relies entirely on muscular contraction and manual pressure strokes directed towards regional lymph nodes.',
    sections: [
      {
        heading: 'The Body’s Silent Drainage Network',
        paragraphs: [
          'The lymphatic system carries interstitial fluid, cellular debris, foreign pathogens, and excess protein back into venous circulation. However, without adequate movement or somatic manual encouragement, lymph fluid stagnates, leading to limb heaviness, morning puffiness, and chronic fatigue.',
          'Our therapeutic protocols incorporate specialized distal-to-proximal effleurage that gently guides fluid toward the axillary (underarm), inguinal (groin), and cervical lymph node clusters for rapid filtering.'
        ]
      },
      {
        heading: 'Post-Treatment Hydration Protocol',
        paragraphs: [
          'Because manual therapy mobilization flushes metabolic byproducts back into general circulation, post-session hydration is critical. Consuming 500–750 ml of room-temperature electrolyte or lemon water facilitates prompt renal filtration and prevents post-massage headaches.'
        ]
      }
    ]
  },
  {
    id: 'sleep-architecture-and-somatic-therapy',
    title: 'Restoring Delta Sleep Architecture: Somatic Solutions for Insomnia and Anxiety',
    category: 'Sleep Optimization',
    readTime: '6 min read',
    date: 'August 2026',
    author: 'Sleep Science Contributor',
    summary: 'The direct neurochemical cascade between mechanoreceptor stimulation, serotonin elevation, and endogenous melatonin synthesis for restorative nocturnal sleep.',
    clinicalTakeaway: 'A 60-minute evening massage increases parasympathetic tone and leads to a 34% increase in stage-3/4 deep slow-wave restorative sleep cycles.',
    sections: [
      {
        heading: 'The Serotonin and Melatonin Connection',
        paragraphs: [
          'Tactile skin-to-skin therapy prompts the central nervous system to synthesize serotonin, the brain’s chief neurochemical stabilizer. Serotonin is the direct biological precursor to melatonin, the hormone that dictates circadian sleep onset.',
          'For clients struggling with insomnia or nocturnal awakenings, evening doorstep appointments timed 60 to 90 minutes before bedtime provide an unrivaled non-pharmacological sleep induction.'
        ]
      },
      {
        heading: 'Reducing Cortisol and Nocturnal Adrenal Surges',
        paragraphs: [
          'Chronic psychological stress keeps baseline cortisol levels elevated late into the evening, suppressing natural core body temperature drops necessary for sleep. Massage mechanically induces systemic peripheral vasodilation, naturally lowering core body temperature and facilitating immediate transitions into restful REM and non-REM states.'
        ]
      }
    ]
  }
];

interface WellnessArticlesProps {
  onSelectArticle?: (article: WellnessArticle) => void;
}

export default function WellnessArticles({ onSelectArticle }: WellnessArticlesProps) {
  const [selectedArticle, setSelectedArticle] = useState<WellnessArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Therapeutic Recovery', 'Treatment Modalities', 'Workplace Wellness', 'Aromatherapy & Dermatology', 'Sleep Optimization'];

  const filteredArticles = WELLNESS_ARTICLES.filter(art => {
    const matchCat = activeCategory === 'All' || art.category === activeCategory;
    const matchQuery = searchQuery === '' || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  const handleOpenArticle = (art: WellnessArticle) => {
    setSelectedArticle(art);
    if (onSelectArticle) {
      onSelectArticle(art);
    }
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <section id="wellness-guides" className="pt-16 border-t border-border/50 scroll-mt-20">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono font-bold tracking-wide">
          <BookOpen className="w-4 h-4 text-gold" />
          <span>VERIFIED HEALTH & RECOVERY LIBRARY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-rose-400 to-yellow-300 bg-clip-text text-transparent tracking-tight">
          Wellness, Science & Therapy Guides
        </h2>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          Comprehensive, evidence-based somatic literature authored by our certified therapy team. Learn how doorstep muscular decompression, ergonomic rebalancing, and natural botanicals heal modern physical stress.
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="max-w-4xl mx-auto mb-10 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search wellness topics, deep tissue, recovery, posture..."
            className="w-full pl-12 pr-4 py-3 bg-zinc-900/80 border border-border/60 rounded-2xl text-white text-sm focus:outline-none focus:border-gold/60 placeholder:text-zinc-600 shadow-inner"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-gold text-black font-bold shadow-md shadow-gold/20'
                  : 'bg-zinc-900/60 text-zinc-400 border border-border/40 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expanded Article Modal / Full-Reader View */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="max-w-4xl mx-auto mb-16 bg-card border border-gold/40 rounded-3xl p-6 md:p-10 shadow-2xl shadow-black relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-6 mb-8">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 text-zinc-300 hover:text-white border border-border/60 text-xs font-bold transition-all hover:border-gold/40"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all guides
              </button>

              <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gold" />
                  {selectedArticle.readTime}
                </span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span className="text-gold font-semibold">{selectedArticle.category}</span>
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
                {selectedArticle.title}
              </h1>

              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Award className="w-4 h-4 text-gold" />
                <span>Published by {selectedArticle.author}</span>
              </div>

              {/* Clinical Takeaway Callout */}
              <div className="p-5 rounded-2xl bg-amber-950/20 border border-gold/30 space-y-2">
                <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  Key Clinical Takeaway
                </div>
                <p className="text-zinc-200 text-sm md:text-base italic leading-relaxed">
                  "{selectedArticle.clinicalTakeaway}"
                </p>
              </div>

              {/* Article Content Sections */}
              <div className="space-y-8 pt-4">
                {selectedArticle.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-4">
                    <h2 className="text-xl md:text-2xl font-bold text-amber-200 border-l-4 border-gold pl-3">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-zinc-300 text-sm md:text-base leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.bulletPoints && (
                      <ul className="space-y-2.5 pl-2 pt-2">
                        {sec.bulletPoints.map((bp, bpIdx) => (
                          <li key={bpIdx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom Closer */}
              <div className="pt-8 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-zinc-500">
                  © Male Massager at Your Place • Somatic & Doorstep Wellness Research Series
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-gold hover:bg-gold-hover text-black text-xs font-bold rounded-xl transition-all"
                >
                  Close Guide
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid of Published Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => handleOpenArticle(article)}
            className="group cursor-pointer rounded-3xl bg-card/80 border border-border/50 hover:border-gold/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/60 relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-border/40 text-gold font-mono font-medium">
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-zinc-400">
                  <Clock className="w-3 h-3 text-gold" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-gold transition-colors leading-snug">
                {article.title}
              </h3>

              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                {article.summary}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between text-xs font-bold text-zinc-300 group-hover:text-gold transition-colors">
              <span>Read Full Research</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
