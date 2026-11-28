'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS, GOOGLE_REVIEWS } from '@/lib/constants';
import { AnimatedCounter } from '@/components/motion/InteractiveControls';
import { EASE_OUT } from '@/components/motion/tokens';

export function ReviewSlider() {
  const reduced = useReducedMotion();

  return (
    <div className="reviews-grid">
      <div className="reviews-score-box">
        <span className="floor-mark">GOOGLE RATING</span>
        <div className="reviews-big-num tabular">
          <AnimatedCounter to={4.7} decimals={1} />
          <small> / 5</small>
        </div>
        <div className="reviews-stars" aria-label="4.7 out of 5 stars">
          {[0, 1, 2, 3, 4].map((s) => (
            <motion.span
              key={s}
              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.28, delay: s * 0.06, ease: EASE_OUT }
              }
            >
              <Star size={18} fill="currentColor" />
            </motion.span>
          ))}
        </div>
        <span className="reviews-count tabular">
          <AnimatedCounter to={BUSINESS.reviews} /> Google Reviews
        </span>
      </div>

      <div className="reviews-quotes">
        {GOOGLE_REVIEWS.map((item) => (
          <blockquote key={item.quote} className="review-quote-item">
            <p>“{item.quote}”</p>
            <footer>— {item.source}</footer>
          </blockquote>
        ))}

        <div className="reviews-disclosure">
          Another supplied Google review raised concerns about equipment quality and maintenance. We
          encourage prospective members to visit the floor in person and speak with the team.
        </div>

        <div style={{ marginTop: '24px' }}>
          <a
            className="text-cta text-cta-dark"
            href="https://www.google.com/maps/search/?api=1&query=Classic+Fitness+HSR+Layout+Bengaluru"
            target="_blank"
            rel="noreferrer"
          >
            <span>View Classic Fitness on Google Maps</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
