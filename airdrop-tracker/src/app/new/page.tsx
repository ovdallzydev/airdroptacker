'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from '@/lib/motion';
import { supabase } from '@/lib/supabase';

const NewAirdropPage = () => {
  const router = useRouter();
  const [projectName, setProjectName] = useState('');
  const [link, setLink] = useState('');
  const [reward, setReward] = useState('');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName) {
      setError('Project name is required');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const { error: insertError } = await supabase.from('airdrops').insert([
      { project_name: projectName, link, reward, deadline: deadline || null },
    ]);

    setIsSubmitting(false);

    if (insertError) {
      setError('Failed to add airdrop. Please try again.');
      console.error('Error inserting airdrop:', insertError);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-10 font-heading" style={{ textShadow: '0 0 10px var(--neon-cyan)' }}>
        Add New Airdrop
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-gray-300">
            Project Name
          </label>
          <input
            type="text"
            id="projectName"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="mt-1 block w-full bg-black bg-opacity-20 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div>
          <label htmlFor="link" className="block text-sm font-medium text-gray-300">
            Link
          </label>
          <input
            type="text"
            id="link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="mt-1 block w-full bg-black bg-opacity-20 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div>
          <label htmlFor="reward" className="block text-sm font-medium text-gray-300">
            Reward
          </label>
          <input
            type="text"
            id="reward"
            value={reward}
            onChange={(e) => setReward(e.target.value)}
            className="mt-1 block w-full bg-black bg-opacity-20 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <div>
          <label htmlFor="deadline" className="block text-sm font-medium text-gray-300">
            Deadline
          </label>
          <input
            type="date"
            id="deadline"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="mt-1 block w-full bg-black bg-opacity-20 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50"
        >
          {isSubmitting ? 'Adding...' : 'Add Airdrop'}
        </motion.button>
        {error && (
          <motion.p
            initial={{ x: -10 }}
            animate={{ x: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="text-red-500 text-sm mt-2"
          >
            {error}
          </motion.p>
        )}
      </form>
    </div>
  );
};

export default NewAirdropPage;