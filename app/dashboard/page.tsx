'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function PortalRouter() {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.replace('/login');
        return;
      }

      // 1. Reba niba ari Admin
      const { data: admin } = await supabase.from('admins').select('role').eq('user_id', user.id).maybeSingle();
      if (admin) {
        router.replace('/admin');
        return;
      }

      // 2. Reba niba ari Provider (Umucuruzi)
      const { data: provider } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
      if (provider) {
        router.replace('/provider/dashboard');
        return;
      }

      // 3. Niba atari Admin cyangwa Provider, ni Umuguzi (Buyer)
      router.replace('/buyer');
    })();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F6FF]">
      <p className="font-bold text-[#101B3F]">Loading your portal...</p>
    </div>
  );
}