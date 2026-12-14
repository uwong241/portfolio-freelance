/**
 * Single content layer. Every visible string lives here, in both languages.
 * Add a project later by appending to `projects.items` (see type below).
 */

export type Locale = 'en' | 'id';

export interface ProjectItem {
  title: string;
  role: string;
  summary: string;
  result: string;
  stack: string[];
  href?: string;
}

export interface CertItem {
  title: string;
  issuer: string;
  issued: string;
  validUntil: string;
  code: string;
  image: string;
}

export interface Dict {
  meta: { title: string; description: string };
  nav: {
    about: string;
    expertise: string;
    homelab: string;
    certificates: string;
    contact: string;
    cta: string;
  };
  hero: {
    status: string;
    headline: string;
    roles: string[];
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    quote: string;
    portraitAlt: string;
    portraitCaption: string;
    portraitHint: string;
    facts: { k: string; v: string }[];
  };
  expertise: {
    label: string;
    heading: string;
    sub: string;
    items: { title: string; body: string; stack: string[] }[];
  };
  homelab: {
    label: string;
    heading: string;
    sub: string;
    legend: string;
    exposure: string;
    exposureNote: string;
    outside: string;
    services: string;
    vrrpNote: string;
  };
  certificates: {
    label: string;
    heading: string;
    sub: string;
    verify: string;
    issued: string;
    validUntil: string;
    close: string;
    open: string;
    items: CertItem[];
  };
  projects: { label: string; heading: string; sub: string; items: ProjectItem[] };
  contact: {
    label: string;
    heading: string;
    sub: string;
    name: string;
    namePh: string;
    email: string;
    emailPh: string;
    message: string;
    messagePh: string;
    send: string;
    sending: string;
    successTitle: string;
    successBody: string;
    again: string;
    error: string;
    networkError: string;
    direct: string;
    privacy: string;
  };
  footer: { built: string; rights: string; top: string };
}

const en: Dict = {
  meta: {
    title: 'Ahmad Daffa — Linux, Network & Infrastructure Engineer',
    description:
      'Self-taught Linux system administrator, network engineer, AI and infrastructure engineer. Homelab-built experience across Proxmox, MikroTik, Tailscale, NFS and local LLM inference.',
  },
  nav: {
    about: 'about',
    expertise: 'expertise',
    homelab: 'homelab',
    certificates: 'certs',
    contact: 'contact',
    cta: 'Get in touch',
  },
  hero: {
    status: 'Vocational high school student · TKJ',
    headline: 'Infrastructure that stays up, stays quiet, stays yours',
    roles: [
      'Linux System Administrator',
      'Network Engineer',
      'AI Engineer',
      'Infrastructure Engineer',
      'Software Development',
    ],
    bio: 'I build and break my own infrastructure to learn how it holds together — Linux, routing, virtualization, storage, and local AI, all running on hardware I put back to work.',
    primaryCta: 'See the homelab',
    secondaryCta: 'Start a conversation',
    scroll: 'scroll',
  },
  about: {
    label: 'About',
    heading: 'Self-taught since the 9th grade',
    paragraphs: [
      'I got into IT in the first year of junior high and never really left. Everything I know about operating systems, networking, AI, software and infrastructure I taught myself — mostly by breaking a homelab and then having to fix it.',
      'Those fields are not separate to me. A network is only as good as the kernel underneath it, and a model is only as useful as the machine that serves it. Working across all of them at once is the whole point.',
    ],
    quote:
      'Good infrastructure is not about how much compute it can carry. It is about how secure and how efficient it stays while carrying it.',
    portraitAlt: 'Portrait of Ahmad Daffa',
    portraitCaption: 'Ahmad Daffa',
    portraitHint: 'move the cursor over the portrait',
    facts: [
      { k: 'Based in', v: 'Indonesia' },
      { k: 'Learning since', v: 'Grade 9, junior high' },
      { k: 'Environment', v: 'Self-hosted homelab' },
      { k: 'Focus', v: 'Linux · network · infra · AI' },
    ],
  },
  expertise: {
    label: 'Expertise',
    heading: 'Five disciplines, one lab',
    sub: 'Every claim below is something running on real hardware at home — not a course certificate.',
    items: [
      {
        title: 'Linux & systems',
        body: 'Daily driver and server admin across Arch, Debian, NixOS and Fedora. Headless administration over SSH, systemd units, storage layout, and recovering a box that will not boot.',
        stack: ['Arch', 'Debian', 'NixOS', 'systemd', 'SSH', 'Bash'],
      },
      {
        title: 'Networking & routing',
        body: 'Subnetting, NAT, DHCP and firewall chains on MikroTik RouterOS and CHR. Segmented VLANs, routing between virtual bridges and the physical gateway, and WireGuard overlays for remote access.',
        stack: ['MikroTik', 'CHR', 'TCP/IP', 'VLAN', 'NAT', 'Tailscale', 'WireGuard'],
      },
      {
        title: 'Virtualization & storage',
        body: 'Multi-node Proxmox VE with KVM and LXC guests, Corosync quorum, and NFS storage served from OpenMediaVault with automount so a dead share never hangs a boot.',
        stack: ['Proxmox VE', 'KVM', 'LXC', 'Corosync', 'NFS', 'OpenMediaVault'],
      },
      {
        title: 'Local AI infrastructure',
        body: 'Running GGUF models through llama.cpp on hardware with no GPU. Quantization choices, context-window memory cost, and thread affinity tuned until token generation stops stalling.',
        stack: ['llama.cpp', 'GGUF', 'Local LLM', 'AI agents', 'TTS'],
      },
      {
        title: 'Software & automation',
        body: 'The glue: Python and Bash for provisioning, parsing and monitoring, Git for everything, and small web tools when a service needs a face.',
        stack: ['Python', 'Bash', 'Git', 'TypeScript', 'React'],
      },
    ],
  },
  homelab: {
    label: 'Homelab',
    heading: 'The lab this is all tested on',
    sub: 'The current topology: a VRRP pair behind the ONT, eight VLANs hanging off the gatekeeper, and a WireGuard tunnel out to a VPS for public exposure.',
    legend: 'Solid = physical or routed link · dashed = VRRP / healthcheck or overlay',
    exposure: 'Public exposure path',
    exposureNote:
      'Inbound traffic never touches the house directly: Cloudflare DNS points at the VPS, nginx proxy manager terminates TLS there, and WireGuard carries it back to the gatekeeper.',
    outside: 'Outside the local-network frame',
    services: 'services',
    vrrpNote: 'VRRP keepalive between the pair, with healthcheck on the gatekeeper',
  },
  certificates: {
    label: 'Certificates',
    heading: 'Verified coursework',
    sub: 'Each certificate links to Dicoding\u2019s public verification page. Click one to read it full size.',
    verify: 'Verify',
    issued: 'Issued',
    validUntil: 'Valid until',
    close: 'Close',
    open: 'Open certificate',
    items: [
      {
        title: 'Belajar Dasar Cloud dan Gen AI di AWS',
        issuer: 'Dicoding Indonesia',
        issued: '27 Oct 2026',
        validUntil: '27 Oct 2029',
        code: 'ERZR7YERNZYV',
        image: '/certs/aws-cloud.webp',
      },
      {
        title: 'Belajar Dasar Manajemen Proyek',
        issuer: 'Dicoding Indonesia',
        issued: '29 Mar 2026',
        validUntil: '29 Mar 2029',
        code: 'ERZRLKVVQZYV',
        image: '/certs/project-management.webp',
      },
      {
        title: 'Spec-Driven Development dengan Kiro',
        issuer: 'Dicoding Indonesia',
        issued: '25 Jun 2026',
        validUntil: '25 Jun 2029',
        code: '1RXYD2LV3XVM',
        image: '/certs/spec-driven-dev.webp',
      },
    ],
  },
  projects: {
    label: 'Work',
    heading: 'Selected work',
    sub: 'Case studies are added here as projects ship.',
    items: [],
  },
  contact: {
    label: 'Contact',
    heading: "Let's talk infrastructure",
    sub: 'A broken network, a box that will not boot, or a service that needs to live somewhere — send it over.',
    name: 'Your name',
    namePh: 'Jane Doe',
    email: 'Email',
    emailPh: 'you@example.com',
    message: 'Message',
    messagePh: 'What are you trying to build or fix?',
    send: 'Send message',
    sending: 'Sending',
    successTitle: 'Message delivered',
    successBody: 'It landed in my inbox. I usually reply within a day.',
    again: 'Send another',
    error: 'Something went wrong. Please try again.',
    networkError: 'Network error. Please try again later.',
    direct: 'Prefer GitHub?',
    privacy: 'Sent via Web3Forms — nothing is stored on this site.',
  },
  footer: { built: 'Built with React, Vite and Tailwind', rights: 'All rights reserved', top: 'Back to top' },
};

const id: Dict = {
  meta: {
    title: 'Ahmad Daffa — Linux, Jaringan & Infrastruktur',
    description:
      'Linux system administrator, network engineer, AI engineer, dan infrastructure engineer otodidak. Pengalaman nyata dari homelab: Proxmox, MikroTik, Tailscale, NFS, dan inferensi LLM lokal.',
  },
  nav: {
    about: 'tentang',
    expertise: 'keahlian',
    homelab: 'homelab',
    certificates: 'sertifikat',
    contact: 'kontak',
    cta: 'Hubungi saya',
  },
  hero: {
    status: 'Siswa SMK · TKJ',
    headline: 'Infrastruktur yang tetap hidup, tetap tenang, tetap milikmu',
    roles: [
      'Linux System Administrator',
      'Network Engineer',
      'AI Engineer',
      'Infrastructure Engineer',
      'Software Development',
    ],
    bio: 'Saya membangun dan sengaja merusak infrastruktur sendiri untuk paham cara kerjanya — Linux, routing, virtualisasi, storage, dan AI lokal, semuanya jalan di perangkat yang saya hidupkan lagi.',
    primaryCta: 'Lihat homelab',
    secondaryCta: 'Mulai diskusi',
    scroll: 'gulir',
  },
  about: {
    label: 'Tentang',
    heading: 'Otodidak sejak kelas 9 SMP',
    paragraphs: [
      'Saya mulai tertarik pada IT sejak awal kelas 9 SMP dan tidak pernah benar-benar berhenti. Semua yang saya tahu soal sistem operasi, networking, AI, software, dan infrastruktur saya pelajari sendiri — kebanyakan karena merusak homelab lalu harus memperbaikinya.',
      'Bagi saya bidang-bidang itu tidak terpisah. Jaringan sebagus apa pun bergantung pada kernel di bawahnya, dan model secanggih apa pun bergantung pada mesin yang melayaninya. Mengerjakan semuanya sekaligus justru intinya.',
    ],
    quote:
      'Infrastruktur yang baik bukan soal seberapa banyak beban komputasi yang ditampung, tapi seberapa aman dan efisien ia tetap berjalan saat menampungnya.',
    portraitAlt: 'Foto Ahmad Daffa',
    portraitCaption: 'Ahmad Daffa',
    portraitHint: 'arahkan kursor ke foto',
    facts: [
      { k: 'Lokasi', v: 'Indonesia' },
      { k: 'Belajar sejak', v: 'Kelas 9 SMP' },
      { k: 'Lingkungan', v: 'Homelab mandiri' },
      { k: 'Fokus', v: 'Linux · jaringan · infra · AI' },
    ],
  },
  expertise: {
    label: 'Keahlian',
    heading: 'Lima disiplin, satu lab',
    sub: 'Semua yang tertulis di bawah ini berjalan di perangkat nyata di rumah — bukan sekadar sertifikat kursus.',
    items: [
      {
        title: 'Linux & sistem',
        body: 'Sehari-hari sekaligus admin server di Arch, Debian, NixOS, dan Fedora. Administrasi headless lewat SSH, unit systemd, tata letak storage, dan menyelamatkan mesin yang gagal boot.',
        stack: ['Arch', 'Debian', 'NixOS', 'systemd', 'SSH', 'Bash'],
      },
      {
        title: 'Jaringan & routing',
        body: 'Subnetting, NAT, DHCP, dan firewall chain di MikroTik RouterOS dan CHR. VLAN tersegmentasi, routing antara bridge virtual dan gateway fisik, serta overlay WireGuard untuk akses jarak jauh.',
        stack: ['MikroTik', 'CHR', 'TCP/IP', 'VLAN', 'NAT', 'Tailscale', 'WireGuard'],
      },
      {
        title: 'Virtualisasi & storage',
        body: 'Proxmox VE multi-node dengan guest KVM dan LXC, kuorum Corosync, serta NFS dari OpenMediaVault dengan automount supaya share yang mati tidak menggantung proses boot.',
        stack: ['Proxmox VE', 'KVM', 'LXC', 'Corosync', 'NFS', 'OpenMediaVault'],
      },
      {
        title: 'Infrastruktur AI lokal',
        body: 'Menjalankan model GGUF lewat llama.cpp di perangkat tanpa GPU. Memilih kuantisasi, menghitung biaya memori context window, dan menyetel thread affinity sampai generasi token berhenti tersendat.',
        stack: ['llama.cpp', 'GGUF', 'LLM lokal', 'AI agent', 'TTS'],
      },
      {
        title: 'Software & otomasi',
        body: 'Perekatnya: Python dan Bash untuk provisioning, parsing, dan monitoring, Git untuk semuanya, plus tool web kecil saat sebuah layanan butuh antarmuka.',
        stack: ['Python', 'Bash', 'Git', 'TypeScript', 'React'],
      },
    ],
  },
  homelab: {
    label: 'Homelab',
    heading: 'Lab tempat semua ini diuji',
    sub: 'Topologi saat ini: sepasang router VRRP di belakang ONT, delapan VLAN di bawah gatekeeper, dan tunnel WireGuard ke VPS untuk eksposur publik.',
    legend: 'Garis penuh = tautan fisik atau routed · putus-putus = VRRP / healthcheck atau overlay',
    exposure: 'Jalur eksposur publik',
    exposureNote:
      'Traffic masuk tidak pernah langsung ke rumah: Cloudflare DNS menunjuk ke VPS, nginx proxy manager menutup TLS di sana, lalu WireGuard membawanya kembali ke gatekeeper.',
    outside: 'Di luar kotak local network',
    services: 'service',
    vrrpNote: 'VRRP keepalive antar pasangan, dengan healthcheck di gatekeeper',
  },
  certificates: {
    label: 'Sertifikat',
    heading: 'Kursus yang terverifikasi',
    sub: 'Tiap sertifikat tertaut ke halaman verifikasi publik Dicoding. Klik untuk melihat ukuran penuh.',
    verify: 'Verifikasi',
    issued: 'Terbit',
    validUntil: 'Berlaku hingga',
    close: 'Tutup',
    open: 'Buka sertifikat',
    items: [
      {
        title: 'Belajar Dasar Cloud dan Gen AI di AWS',
        issuer: 'Dicoding Indonesia',
        issued: '27 Okt 2026',
        validUntil: '27 Okt 2029',
        code: 'ERZR7YERNZYV',
        image: '/certs/aws-cloud.webp',
      },
      {
        title: 'Belajar Dasar Manajemen Proyek',
        issuer: 'Dicoding Indonesia',
        issued: '29 Mar 2026',
        validUntil: '29 Mar 2029',
        code: 'ERZRLKVVQZYV',
        image: '/certs/project-management.webp',
      },
      {
        title: 'Spec-Driven Development dengan Kiro',
        issuer: 'Dicoding Indonesia',
        issued: '25 Jun 2026',
        validUntil: '25 Jun 2029',
        code: '1RXYD2LV3XVM',
        image: '/certs/spec-driven-dev.webp',
      },
    ],
  },
  projects: {
    label: 'Karya',
    heading: 'Karya terpilih',
    sub: 'Studi kasus ditambahkan ke sini begitu proyek selesai.',
    items: [],
  },
  contact: {
    label: 'Kontak',
    heading: 'Mari bicara soal infrastruktur',
    sub: 'Jaringan bermasalah, mesin yang gagal boot, atau layanan yang butuh tempat tinggal — kirim saja.',
    name: 'Nama',
    namePh: 'Nama kamu',
    email: 'Email',
    emailPh: 'kamu@contoh.com',
    message: 'Pesan',
    messagePh: 'Apa yang mau kamu bangun atau perbaiki?',
    send: 'Kirim pesan',
    sending: 'Mengirim',
    successTitle: 'Pesan terkirim',
    successBody: 'Pesannya sudah masuk ke inbox saya. Biasanya saya balas dalam sehari.',
    again: 'Kirim lagi',
    error: 'Ada yang gagal. Coba lagi ya.',
    networkError: 'Gangguan jaringan. Coba beberapa saat lagi.',
    direct: 'Lebih suka lewat GitHub?',
    privacy: 'Dikirim lewat Web3Forms — tidak ada data yang disimpan di situs ini.',
  },
  footer: { built: 'Dibangun dengan React, Vite, dan Tailwind', rights: 'Hak cipta dilindungi', top: 'Kembali ke atas' },
};

export const dictionaries: Record<Locale, Dict> = { en, id };
export const DEFAULT_LOCALE: Locale = 'en';
