# ============================================
# HAFI — AUDIT & AUTO-SETUP SCRIPT
# ============================================
param(
    [switch]$Apply,
    [switch]$Force,
    [switch]$RemoveExtra
)

$ErrorActionPreference = "Continue"
$here = "C:\Users\Fabien\hafi"
Set-Location $here

Write-Host "`n============================" -ForegroundColor Cyan
Write-Host "  HAFI AUDIT & AUTO-SETUP" -ForegroundColor Cyan
Write-Host "============================`n" -ForegroundColor Cyan
Write-Host "Location: $here"
Write-Host "Mode: $(if ($Apply) {'APPLY (will change files)'} else {'DRY-RUN (read-only)'})"
Write-Host "Force overwrite: $Force | Remove extras: $RemoveExtra`n"

# ---------- Known MVP structure ----------
$requiredFolders = @(
    "components",
    "app\housing",
    "app\restaurants",
    "app\listings",
    "app\listings\[slug]",
    "app\provider\listings",
    "app\provider\listings\new"
)

$requiredFiles = [ordered]@{
    "lib\supabase-server.ts" = @"
import { createClient } from '@supabase/supabase-js';

export function supabaseServer() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
"@

    "components\uploader.tsx" = @"
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export function Uploader({ listingId }: { listingId: string }) {
  const [imgs, setImgs] = useState<{ url: string; path: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onUp(e: React.ChangeEvent<HTMLInputElement>) {
    const fs = e.target.files;
    if (!fs?.length) return;
    setBusy(true);
    setErr(null);

    for (const f of Array.from(fs)) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
        setErr('JPG/PNG/WebP gusa');
        continue;
      }
      if (f.size > 5 * 1024 * 1024) {
        setErr('Max 5MB kuri foto');
        continue;
      }

      const path = ``\${listingId}/\${crypto.randomUUID()}-\${f.name}``;
      const { error: upErr } = await supabase.storage
        .from('listing-images')
        .upload(path, f);

      if (upErr) {
        setErr(upErr.message);
        continue;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from('listing-images').getPublicUrl(path);

      await supabase.from('listing_images').insert({
        listing_id: listingId,
        url: publicUrl,
        storage_path: path,
        is_cover: imgs.length === 0,
      });

      setImgs((p) => [...p, { url: publicUrl, path }]);
    }
    setBusy(false);
  }

  return (
    <div>
      <label className="inline-block cursor-pointer rounded-lg bg-[#FF6B00] px-5 py-2.5 font-semibold text-white">
        {busy ? 'Uploading...' : 'Upload photos'}
        <input type="file" multiple accept="image/*" onChange={onUp} className="hidden" />
      </label>
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {imgs.map((i) => (
          <img key={i.path} src={i.url} alt="" className="h-24 w-full rounded-lg object-cover" />
        ))}
      </div>
    </div>
  );
}
"@

    "app\housing\page.tsx" = @"
import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HousingPage() {
  const sb = supabaseServer();
  const { data } = await sb
    .from('listings')
    .select('id, slug, title, location, price, currency, rent_period, listing_images(url, is_cover)')
    .eq('listing_type', 'housing')
    .eq('status', 'approved')
    .order('published_at', { ascending: false });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Housing in Musanze</h1>
        <p className="mt-1 text-gray-600">{data?.length ?? 0} listings</p>
      </div>
      {!data?.length ? (
        <p className="rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta nzu yagaragara ubu. Garuka vuba.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((l: any) => {
            const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
            return (
              <Link key={l.id} href={\`/listings/\${l.slug}\`} className="group block overflow-hidden rounded-xl border bg-white transition hover:shadow-lg">
                <div className="aspect-[4/3] bg-gray-100">
                  {cover ? (
                    <img src={cover.url} alt={l.title} className="h-full w-full object-cover transition group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-gray-400">No image</div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold text-[#101B3F] line-clamp-2">{l.title}</p>
                  <p className="mt-1 text-sm text-gray-500">📍 {l.location}</p>
                  <p className="mt-2 font-bold text-[#2457FF]">
                    {Number(l.price).toLocaleString()} {l.currency}
                    {l.rent_period && <span className="text-sm font-normal text-gray-500"> / {l.rent_period}</span>}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
"@

    "app\restaurants\page.tsx" = @"
import { supabaseServer } from '@/lib/supabase-server';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function RestaurantsPage() {
  const sb = supabaseServer();
  const { data } = await sb
    .from('listings')
    .select('id, slug, title, location, cuisine_type, listing_images(url, is_cover)')
    .eq('listing_type', 'restaurant')
    .eq('status', 'approved')
    .order('published_at', { ascending: false });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <Link href="/" className="text-sm font-semibold text-[#2457FF]">← Back to HAFI</Link>
        <h1 className="mt-2 text-3xl font-black text-[#101B3F]">Restaurants in Musanze</h1>
        <p className="mt-1 text-gray-600">{data?.length ?? 0} restaurants</p>
      </div>
      {!data?.length ? (
        <p className="rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta resitora yagaragara ubu.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((l: any) => {
            const cover = l.listing_images?.find((i: any) => i.is_cover) ?? l.listing_images?.[0];
            return (
              <Link key={l.id} href={\`/listings/\${l.slug}\`} className="group block overflow-hidden rounded-xl border bg-white transition hover:shadow-lg">
                <div className="aspect-[4/3] bg-gray-100">
                  {cover ? (
                    <img src={cover.url} alt={l.title} className="h-full w-full object-cover transition group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-gray-400">No image</div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold text-[#101B3F] line-clamp-2">{l.title}</p>
                  <p className="mt-1 text-sm text-gray-500">📍 {l.location}</p>
                  {l.cuisine_type && <p className="mt-2 text-sm font-semibold text-[#2457FF]">{l.cuisine_type}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
"@

    "app\provider\listings\page.tsx" = @"
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

type Row = {
  id: string; title: string; listing_type: string; price: number;
  currency: string; status: string; rejection_reason: string | null; created_at: string;
};

export default function MyListingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<Row[]>([]);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace('/login'); return; }
      const { data: p } = await supabase.from('providers').select('id').eq('profile_id', user.id).maybeSingle();
      if (!p) { router.replace('/provider/register'); return; }
      const { data } = await supabase
        .from('listings')
        .select('id, title, listing_type, price, currency, status, rejection_reason, created_at')
        .eq('provider_id', p.id)
        .order('created_at', { ascending: false });
      setListings((data || []) as Row[]);
      setLoading(false);
    })();
  }, [router]);

  if (loading) {
    return <main className="flex min-h-screen items-center justify-center bg-[#F3F6FF]"><p className="font-semibold text-[#101B3F]">Loading...</p></main>;
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#101B3F]">My Listings</h1>
        <Link href="/provider/listings/new" className="rounded-lg bg-[#2457FF] px-4 py-2 text-sm font-semibold text-white">+ New</Link>
      </div>
      {listings.length === 0 ? (
        <p className="mt-8 rounded-xl border-2 border-dashed p-10 text-center text-gray-500">Nta listing ufite. Kanda “+ New”.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {listings.map((l) => (
            <li key={l.id} className="rounded-xl border p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[#101B3F]">{l.title}</p>
                  <p className="text-sm text-gray-500">{l.listing_type} · {Number(l.price).toLocaleString()} {l.currency}</p>
                  {l.rejection_reason && <p className="mt-2 text-sm text-red-600">Reason: {l.rejection_reason}</p>}
                </div>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium">{l.status.replaceAll('_', ' ')}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
"@
}

# ---------- AUDIT ----------
Write-Host "[1/4] Checking folders..." -ForegroundColor Yellow
$missingFolders = @()
foreach ($f in $requiredFolders) {
    if (Test-Path -LiteralPath $f) {
        Write-Host "  OK    $f" -ForegroundColor Green
    } else {
        Write-Host "  MISS  $f" -ForegroundColor Red
        $missingFolders += $f
    }
}

Write-Host "`n[2/4] Checking files..." -ForegroundColor Yellow
$missingFiles = @()
$differFiles = @()
foreach ($f in $requiredFiles.Keys) {
    if (Test-Path -LiteralPath $f) {
        $existing = (Get-Content -LiteralPath $f -Raw).Trim()
        $expected = $requiredFiles[$f].Trim()
        if ($existing -eq $expected) {
            Write-Host "  OK    $f" -ForegroundColor Green
        } else {
            Write-Host "  DIFF  $f (exists but content differs)" -ForegroundColor Yellow
            $differFiles += $f
        }
    } else {
        Write-Host "  MISS  $f" -ForegroundColor Red
        $missingFiles += $f
    }
}

# Required files that already existed before (verify)
$preExisting = @(
    "package.json", "tsconfig.json", "next.config.ts", ".env.local",
    "lib\supabase.ts", "app\page.tsx", "app\layout.tsx", "app\globals.css",
    "app\admin\page.tsx", "app\login\page.tsx", "app\signup\page.tsx",
    "app\provider\register\page.tsx", "app\provider\status\page.tsx"
)
Write-Host "`n[3/4] Verifying pre-existing files..." -ForegroundColor Yellow
$missingPre = @()
foreach ($f in $preExisting) {
    if (Test-Path -LiteralPath $f) {
        Write-Host "  OK    $f" -ForegroundColor Green
    } else {
        Write-Host "  MISS  $f (WARNING: core file missing!)" -ForegroundColor Red
        $missingPre += $f
    }
}

# Env check
Write-Host "`n[4/4] Checking .env.local..." -ForegroundColor Yellow
if (Test-Path ".env.local") {
    $envContent = Get-Content ".env.local" -Raw
    if ($envContent -match "NEXT_PUBLIC_SUPABASE_URL") { Write-Host "  OK    NEXT_PUBLIC_SUPABASE_URL" -ForegroundColor Green }
    else { Write-Host "  MISS  NEXT_PUBLIC_SUPABASE_URL" -ForegroundColor Red }
    if ($envContent -match "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY") { Write-Host "  OK    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" -ForegroundColor Green }
    else { Write-Host "  MISS  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" -ForegroundColor Red }
} else {
    Write-Host "  MISS  .env.local" -ForegroundColor Red
}

# ---------- SUMMARY ----------
Write-Host "`n========== SUMMARY ==========" -ForegroundColor Cyan
Write-Host "Missing folders: $($missingFolders.Count)"
Write-Host "Missing files:   $($missingFiles.Count)"
Write-Host "Differing files: $($differFiles.Count)"
Write-Host "Missing core:    $($missingPre.Count)"

# ---------- APPLY ----------
if ($Apply) {
    Write-Host "`n========== APPLYING ==========" -ForegroundColor Cyan

    foreach ($f in $missingFolders) {
        New-Item -ItemType Directory -Force -LiteralPath $f | Out-Null
        Write-Host "  Created folder: $f" -ForegroundColor Green
    }

    foreach ($f in $missingFiles) {
        $dir = Split-Path $f -Parent
        if ($dir -and -not (Test-Path -LiteralPath $dir)) {
            New-Item -ItemType Directory -Force -LiteralPath $dir | Out-Null
        }
        $requiredFiles[$f] | Set-Content -LiteralPath $f -NoNewline -Encoding UTF8
        Write-Host "  Created file:   $f" -ForegroundColor Green
    }

    if ($Force -and $differFiles.Count -gt 0) {
        foreach ($f in $differFiles) {
            $requiredFiles[$f] | Set-Content -LiteralPath $f -NoNewline -Encoding UTF8
            Write-Host "  Overwrote:      $f (Force)" -ForegroundColor Yellow
        }
    } elseif ($differFiles.Count -gt 0) {
        Write-Host "`n  (Use -Force to overwrite differing files)" -ForegroundColor Yellow
    }

    # Homepage links fix
    if (Test-Path "app\page.tsx") {
        $c = Get-Content "app\page.tsx" -Raw
        $changed = $false
        if ($c -match '/#housing') { $c = $c -replace '/#housing','/housing'; $changed = $true }
        if ($c -match '/#food')    { $c = $c -replace '/#food','/restaurants'; $changed = $true }
        if ($changed) {
            $c | Set-Content "app\page.tsx" -NoNewline -Encoding UTF8
            Write-Host "  Updated homepage links" -ForegroundColor Green
        } else {
            Write-Host "  Homepage links already correct" -ForegroundColor Green
        }
    }
}

# ---------- REMOVE EXTRA ----------
if ($RemoveExtra -and $Apply) {
    Write-Host "`n========== EXTRAS ==========" -ForegroundColor Yellow
    Write-Host "NOT auto-deleting (manual review required). Extra files in app/:" -ForegroundColor Yellow
    Get-ChildItem -Path "app" -Recurse -File -ErrorAction SilentlyContinue |
        Where-Object { $_.FullName -notmatch 'node_modules|\.next' } |
        ForEach-Object { Write-Host "  $($_.FullName.Replace($here, '.'))" }
}

Write-Host "`n========== DONE ==========" -ForegroundColor Cyan
if (-not $Apply) {
    Write-Host "This was DRY-RUN. To apply changes:" -ForegroundColor Yellow
    Write-Host "  .\hafi-audit.ps1 -Apply" -ForegroundColor White
    Write-Host "To also overwrite differing files:" -ForegroundColor Yellow
    Write-Host "  .\hafi-audit.ps1 -Apply -Force" -ForegroundColor White
}
