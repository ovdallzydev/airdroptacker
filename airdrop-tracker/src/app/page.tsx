'use client';

import { useState, useEffect } from 'react';
import { motion } from '@/lib/motion';
import { supabase } from '@/lib/supabase';
import StatsCard from '@/components/StatsCard';
import TimelineChart from '@/components/TimelineChart';
import AirdropCard from '@/components/AirdropCard';

import { Airdrop } from '@/types';

export default function Home() {
  const [airdrops, setAirdrops] = useState<Airdrop[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    selesai: 0,
    proses: 0,
    expired: 0,
  });

  useEffect(() => {
    const fetchAirdrops = async () => {
      const { data, error } = await supabase.from('airdrops').select('*');
      if (error) {
        console.error('Error fetching airdrops:', error);
      } else if (data) {
        setAirdrops(data as Airdrop[]);
        calculateStats(data as Airdrop[]);
      }
    };

    fetchAirdrops();
  }, []);

  const calculateStats = (data: Airdrop[]) => {
    const total = data.length;
    const selesai = data.filter((a) => a.status === 'Selesai').length;
    const proses = data.filter((a) => a.status === 'Proses').length;
    const expired = data.filter((a) => a.status === 'Expired').length;
    setStats({ total, selesai, proses, expired });
  };

  return (
    <div>
      <div className="relative isolate overflow-hidden h-[calc(80vh-5rem)] flex items-center justify-center">
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-heading"
            style={{ textShadow: '0 0 10px var(--neon-cyan), 0 0 20px var(--neon-purple)' }}
          >
            Airdrop Tracker
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeInOut' }}
            className="mt-6 text-lg leading-8 text-gray-300"
          >
            Track your crypto airdrops with a futuristic touch.
          </motion.p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Airdrops" value={stats.total} color="cyan" />
        <StatsCard title="Selesai" value={stats.selesai} color="green" />
        <StatsCard title="Proses" value={stats.proses} color="purple" />
        <StatsCard title="Expired" value={stats.expired} color="cyan" />
      </div>

      <TimelineChart />

      <div className="mt-10">
        <h2 className="text-2xl font-bold text-white mb-5 font-heading">Recent Airdrops</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {airdrops.map((airdrop) => (
            <AirdropCard key={airdrop.id} id={airdrop.id} projectName={airdrop.project_name} deadline={airdrop.deadline || ''} status={airdrop.status} />
          ))}
        </div>
      </div>
    </div>
  );
}