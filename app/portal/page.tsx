'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function DashboardRouter() {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      // Niba atinjiye, jya kuri login
      if (!user) {
        router.replace('/login');
        return;
      }

      // Reba niba ari Admin
      const { data: admin } = await supabase.from('admins').select('role').eq('user_id', user.id).maybeSingle();
      if (admin) {
        router.replace('/admin');
        return;
      }

      // Reba niba ari Provider
      const { data: provider } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
      if (provider) {
        router.replace('/provider/dashboard');
        return;
      }

      // Niba atari Admin cyangwa Provider, ni Umuguzi (Buyer)
      router.replace('/buyer');
    })();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]">
      <p className="font-bold text-[#101B3F]">Loading your dashboard...</p>
    </div>
  );
}