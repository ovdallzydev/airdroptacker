'use client';

import dynamic from 'next/dynamic';

const DynamicNavbar = dynamic(() => import('@/components/Navbar'), { ssr: false });

export default DynamicNavbar;