'use client';

import { motion } from '@/lib/motion';

interface StatsCardProps {
  title: string;
  value: number;
  color: 'cyan' | 'purple' | 'green';
}

const colors = {
  cyan: 'shadow-cyan-500/50',
  purple: 'shadow-purple-500/50',
  green: 'shadow-green-500/50',
};

const StatsCard = ({ title, value, color }: StatsCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`bg-black bg-opacity-20 backdrop-blur-md rounded-lg p-6 text-center shadow-lg ${colors[color]}`}
    >
      <h3 className="text-lg font-medium text-gray-300">{title}</h3>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
    </motion.div>
  );
};

export default StatsCard;
