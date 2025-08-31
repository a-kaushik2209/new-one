"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatCard {
  label: string;
  value: string;
  description?: string;
}

interface StatsBentoProps {
  stats: StatCard[];
}

const StatsBento: React.FC<StatsBentoProps> = ({ stats }) => {
  return (
    <div className="stats-bento-grid">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="stats-card glass-effect rounded-2xl p-6 hover-lift relative overflow-hidden border border-emerald-500/20"
        >
          <div className="relative z-10">
            <div className="text-3xl font-bold text-emerald-400 mb-2">
              {stat.value}
            </div>
            <div className="text-lg font-medium text-white mb-1">
              {stat.label}
            </div>
            {stat.description && (
              <div className="text-sm text-gray-400">
                {stat.description}
              </div>
            )}
          </div>
          
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-2xl" />
        </motion.div>
      ))}
    </div>
  );
};

export default StatsBento;