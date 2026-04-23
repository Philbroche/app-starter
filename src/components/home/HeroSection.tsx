import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { Button } from '../ui/Button';
import { trackClick } from '../../lib/analytics';
import { useBooking } from '../../context/BookingContext';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../translations';

export function HeroSection() {
  const { openModal } = useBooking();
  const { language } = useLanguage();
  const t = translations[language].hero;

  return (
    <section className="relative min-h-screen overflow-hidden bg-deepBg">
      {/* Decorative gradient background — replace with a product screenshot, image, or custom visual */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(0,229,255,0.15) 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(255,107,53,0.12) 0%, transparent 55%), #0b1220',
        }}
      />

      {/* Subtle dark vignette to keep text legible over any background */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,18,32,0.4) 0%, rgba(11,18,32,0.7) 50%, rgba(11,18,32,0.4) 100%)',
        }}
      />

      <div className="relative z-[2] min-h-screen flex flex-col items-center justify-center text-center w-full px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center mb-6"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold tracking-wide"
              style={{
                color: 'var(--brand-accent, #00E5FF)',
                borderColor: 'rgba(0,229,255,0.35)',
                backgroundColor: 'rgba(0,229,255,0.10)',
              }}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>{t.badge}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4">
              {t.headline}
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {t.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => {
                  trackClick('hero_cta_primary', 'button');
                  openModal();
                }}
                className="w-full sm:w-auto !text-xs sm:!text-lg !px-4 sm:!px-8"
              >
                {t.cta}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
