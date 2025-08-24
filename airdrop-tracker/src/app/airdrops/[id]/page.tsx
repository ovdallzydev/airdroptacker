'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from '@/lib/motion';
import { supabase } from '@/lib/supabase';
import { Airdrop } from '@/types';

const AirdropDetailPage = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [airdrop, setAirdrop] = useState<Airdrop | null>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchAirdrop = async () => {
      const { data, error } = await supabase
        .from('airdrops')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching airdrop:', error);
      } else if (data) {
        setAirdrop(data as Airdrop);
        setStatus(data.status);
      }
    };

    if (id) {
      fetchAirdrop();
    }
  }, [id]);

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus);
    const { error } = await supabase
      .from('airdrops')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async () => {
    const { error } = await supabase
      .from('airdrops')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting airdrop:', error);
    } else {
      router.push('/');
    }
  };

  if (!airdrop) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-black bg-opacity-20 backdrop-blur-md rounded-lg p-8 shadow-lg"
      >
        <h1 className="text-4xl font-bold text-white mb-4 font-heading" style={{ textShadow: '0 0 10px var(--neon-cyan)' }}>
          {airdrop.project_name}
        </h1>
        <p className="text-gray-400 mb-6">Airdrop ID: {id}</p>

        <div className="space-y-4">
          <p><strong className="text-gray-300">Link:</strong> <a href={airdrop.link || '#'} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">{airdrop.link}</a></p>
          <p><strong className="text-gray-300">Reward:</strong> {airdrop.reward}</p>
          <p><strong className="text-gray-300">Deadline:</strong> {airdrop.deadline}</p>
        </div>

        <div className="mt-8">
          <label htmlFor="status" className="block text-sm font-medium text-gray-300 mb-2">
            Status
          </label>
          <div className="relative">
            <select
              id="status"
              value={status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="appearance-none w-full bg-black bg-opacity-30 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
              style={{ boxShadow: '0 0 10px var(--neon-purple)' }}
            >
              <option>Belum Dikerjakan</option>
              <option>Proses</option>
              <option>Selesai</option>
              <option>Expired</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 15px #ff0000' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Delete Airdrop
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default AirdropDetailPage;