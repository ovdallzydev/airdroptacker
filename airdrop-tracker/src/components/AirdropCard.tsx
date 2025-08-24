'use client';

import { motion } from '@/lib/motion';
import Link from 'next/link';

interface AirdropCardProps {
  id: string;
  projectName: string;
  deadline: string;
  status: 'Belum Dikerjakan' | 'Proses' | 'Selesai' | 'Expired';
}

const statusColors = {
  'Belum Dikerjakan': 'text-gray-400',
  'Proses': 'text-purple-400',
  'Selesai': 'text-green-400',
  'Expired': 'text-red-400',
};

const AirdropCard = ({ id, projectName, deadline, status }: AirdropCardProps) => {
  return (
    <Link href={`/airdrops/${id}`} passHref>
      <motion.div
        whileHover={{ scale: 1.03, boxShadow: '0 0 15px var(--neon-cyan)' }}
        className="bg-black bg-opacity-20 backdrop-blur-md rounded-lg p-6 shadow-lg cursor-pointer"
      >
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-white font-heading">{projectName}</h3>
          <span className={`text-sm font-medium ${statusColors[status]}`}>{status}</span>
        </div>
        <p className="mt-2 text-gray-400">Deadline: {deadline}</p>
      </motion.div>
    </Link>
  );
};

export default AirdropCard;
