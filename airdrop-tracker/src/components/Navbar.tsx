import Link from 'next/link';
import { motion } from '@/lib/motion';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 bg-black bg-opacity-20 backdrop-blur-md rounded-b-2xl shadow-lg">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-white font-heading" style={{ textShadow: '0 0 5px var(--neon-cyan)' }}>
              Airdrop Tracker
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Dashboard
              </Link>
              <Link href="/new" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                New Airdrop
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
