/**
 * Single content layer. Every visible string lives here, in both languages.
 */

export type Locale = 'en' | 'id';

export interface CertItem {
  title: string;
  issuer: string;
  issued: string;
  validUntil: string;
  code: string;
  image: string;
}

export interface SkillCategory {
  category: string;
  tier: string;
  focus: number; // 0..5 dots
  skills: string[];
}

export interface Dict {
  meta: { title: string; description: string };
  nav: { home: string; about: string; skills: string; certs: string; contact: string; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    roles: string[];
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    findMe: string;
  };
  badge: {
    junior: string;
    role: string;
    name: string;
    school: string;
    foot: string;
    hint: string;
    backHint: string;
    flipAria: string;
  };
  stats: { value: string; label: string; note: string }[];
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    quote: string;
    portraitAlt: string;
    portraitCaption: string;
    facts: { k: string; v: string }[];
  };
  skills: {
    label: string;
    heading: string;
    sub: string;
    focusLabel: string;
    items: SkillCategory[];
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
    notConfigured: string;
  };
  footer: { blurb: string; navTitle: string; connectTitle: string; rights: string; top: string };
}

const en: Dict = {
  meta: {
    title: 'Ahmad Daffa — Junior AI Engineer',
    description:
      'Junior AI engineer and vocational student in computer network engineering (TKJ). Self-taught Linux, networking, infrastructure and local AI, built in a homelab.',
  },
  nav: { home: 'Home', about: 'About', skills: 'Skills', certs: 'Certificates', contact: 'Contact', cta: 'Get in touch' },
  hero: {
    eyebrow: 'Welcome to',
    title: 'My Portfolio',
    roles: ['Junior AI Engineer', 'Linux Enthusiast', 'Network Explorer', 'Infrastructure Builder'],
    bio: 'Vocational student in computer network engineering who learns by building. Linux, routing, virtualization and local AI — all running on hardware I put back to work.',
    primaryCta: 'See the certificates',
    secondaryCta: 'Contact me',
    findMe: 'Find me',
  },
  badge: {
    junior: 'JUNIOR',
    role: 'AI ENGINEER',
    name: 'AHMAD DAFFA',
    school: 'COMPUTER NETWORK ENGINEERING',
    foot: 'PORTFOLIO 2026',
    hint: 'drag to swing · click to flip',
    backHint: 'click to flip back',
    flipAria: 'Flip the badge card',
  },
  stats: [
    { value: '3', label: 'Certificates', note: 'verified on Dicoding' },
    { value: '6', label: 'Capability areas', note: 'Linux · network · infra · AI' },
    { value: '8', label: 'VLANs', note: 'segmented homelab' },
  ],
  about: {
    label: 'About me',
    heading: 'Self-taught since the 9th grade',
    paragraphs: [
      'I got into IT in the first year of junior high and never really left. Everything I know about operating systems, networking, AI, software and infrastructure I taught myself — mostly by breaking a homelab and then having to fix it.',
      'Those fields are not separate to me. A network is only as good as the kernel underneath it, and a model is only as useful as the machine that serves it. Working across all of them at once is the whole point.',
    ],
    quote:
      'Good infrastructure is not about how much compute it can carry. It is about how secure and how efficient it stays while carrying it.',
    portraitAlt: 'Portrait of Ahmad Daffa',
    portraitCaption: 'Ahmad Daffa',
    facts: [
      { k: 'Based in', v: 'Indonesia' },
      { k: 'Education', v: 'Vocational school · TKJ' },
      { k: 'Environment', v: 'Self-hosted homelab' },
      { k: 'Focus', v: 'Linux · network · infra · AI' },
    ],
  },
  skills: {
    label: 'Skills',
    heading: 'Skills & Capabilities',
    sub: 'Six areas I actually run at home — the tier says where I honestly stand, the dots say where my attention is going right now.',
    focusLabel: 'focus now',
    items: [
      {
        category: 'Linux & System Administration',
        tier: 'Daily driver',
        focus: 4,
        skills: [
          'Arch Linux',
          'Debian',
          'Gentoo',
          'Fedora',
          'NixOS',
          'Linux CLI',
          'systemd',
          'SSH',
          'Package Management',
          'Filesystem Management',
          'Kernel Troubleshooting',
          'Server Administration',
        ],
      },
      {
        category: 'Virtualization & Infrastructure',
        tier: 'Hands-on',
        focus: 5,
        skills: [
          'Proxmox VE',
          'KVM',
          'LXC',
          'Virtual Machines',
          'Containers',
          'Proxmox Clustering',
          'Corosync',
          'Homelab Infrastructure',
          'Self-hosted Services',
          'Network Storage',
        ],
      },
      {
        category: 'Networking',
        tier: 'Working knowledge',
        focus: 4,
        skills: [
          'TCP/IP',
          'IPv4 Subnetting',
          'Routing',
          'DHCP',
          'NAT',
          'Static IP',
          'Network Troubleshooting',
          'NFS',
          'MikroTik RouterOS',
          'MikroTik CHR',
          'Tailscale',
          'Subnet Routing',
          'WireGuard',
        ],
      },
      {
        category: 'Development',
        tier: 'Growing',
        focus: 3,
        skills: ['Python', 'Bash Scripting', 'Git', 'Linux Dev Environments'],
      },
      {
        category: 'Cybersecurity',
        tier: 'Exploring',
        focus: 2,
        skills: [
          'Linux Security Fundamentals',
          'Network Security',
          'Penetration Testing Basics',
          'Attack Surface Awareness',
          'Infrastructure Security',
          'Defensive Security',
        ],
      },
      {
        category: 'Local AI Infrastructure',
        tier: 'Building',
        focus: 5,
        skills: [
          'llama.cpp',
          'GGUF Models',
          'Local LLM Inference',
          'Local AI Agents',
          'TTS Experimentation',
          'AI Infrastructure',
          'Resource Optimization',
        ],
      },
    ],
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
  contact: {
    label: 'Contact',
    heading: "Let's build something",
    sub: 'A broken network, a box that will not boot, an AI experiment, or a collaboration — send it over.',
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
    notConfigured: 'Form is not configured yet: VITE_WEB3FORMS_KEY is missing from the build.',
  },
  footer: {
    blurb: 'Junior AI engineer in the making — Linux, networking and infrastructure, built by hand.',
    navTitle: 'Navigation',
    connectTitle: 'Connect',
    rights: 'All rights reserved',
    top: 'Back to top',
  },
};

const id: Dict = {
  meta: {
    title: 'Ahmad Daffa — Junior AI Engineer',
    description:
      'Junior AI engineer dan siswa SMK Teknik Jaringan Komputer. Linux, jaringan, infrastruktur, dan AI lokal — dipelajari otodidak lewat homelab.',
  },
  nav: { home: 'Beranda', about: 'Tentang', skills: 'Keahlian', certs: 'Sertifikat', contact: 'Kontak', cta: 'Hubungi saya' },
  hero: {
    eyebrow: 'Selamat datang di',
    title: 'Portofolio Saya',
    roles: ['Junior AI Engineer', 'Penggemar Linux', 'Penjelajah Jaringan', 'Pembangun Infrastruktur'],
    bio: 'Siswa SMK Teknik Jaringan Komputer yang belajar dengan cara membangun. Linux, routing, virtualisasi, dan AI lokal — semuanya jalan di perangkat yang saya hidupkan lagi.',
    primaryCta: 'Lihat sertifikat',
    secondaryCta: 'Hubungi saya',
    findMe: 'Temukan saya',
  },
  badge: {
    junior: 'JUNIOR',
    role: 'AI ENGINEER',
    name: 'AHMAD DAFFA',
    school: 'TEKNIK JARINGAN KOMPUTER',
    foot: 'PORTOFOLIO 2026',
    hint: 'tarik untuk mengayun · klik untuk membalik',
    backHint: 'klik untuk membalik kembali',
    flipAria: 'Balik kartu badge',
  },
  stats: [
    { value: '3', label: 'Sertifikat', note: 'terverifikasi di Dicoding' },
    { value: '6', label: 'Bidang keahlian', note: 'Linux · jaringan · infra · AI' },
    { value: '8', label: 'VLAN', note: 'homelab tersegmentasi' },
  ],
  about: {
    label: 'Tentang saya',
    heading: 'Otodidak sejak kelas 9 SMP',
    paragraphs: [
      'Saya mulai tertarik pada IT sejak awal kelas 9 SMP dan tidak pernah benar-benar berhenti. Semua yang saya tahu soal sistem operasi, networking, AI, software, dan infrastruktur saya pelajari sendiri — kebanyakan karena merusak homelab lalu harus memperbaikinya.',
      'Bagi saya bidang-bidang itu tidak terpisah. Jaringan sebagus apa pun bergantung pada kernel di bawahnya, dan model secanggih apa pun bergantung pada mesin yang melayaninya. Mengerjakan semuanya sekaligus justru intinya.',
    ],
    quote:
      'Infrastruktur yang baik bukan soal seberapa banyak beban komputasi yang ditampung, tapi seberapa aman dan efisien ia tetap berjalan saat menampungnya.',
    portraitAlt: 'Foto Ahmad Daffa',
    portraitCaption: 'Ahmad Daffa',
    facts: [
      { k: 'Lokasi', v: 'Indonesia' },
      { k: 'Pendidikan', v: 'SMK · TKJ' },
      { k: 'Lingkungan', v: 'Homelab mandiri' },
      { k: 'Fokus', v: 'Linux · jaringan · infra · AI' },
    ],
  },
  skills: {
    label: 'Keahlian',
    heading: 'Skills & Capabilities',
    sub: 'Enam bidang yang benar-benar saya jalankan di rumah — tingkatnya jujur, titik-titiknya menunjukkan ke mana perhatian saya sekarang.',
    focusLabel: 'fokus sekarang',
    items: [
      {
        category: 'Linux & Administrasi Sistem',
        tier: 'Pemakaian harian',
        focus: 4,
        skills: [
          'Arch Linux',
          'Debian',
          'Gentoo',
          'Fedora',
          'NixOS',
          'Linux CLI',
          'systemd',
          'SSH',
          'Manajemen Paket',
          'Manajemen Filesystem',
          'Troubleshooting Kernel',
          'Administrasi Server',
        ],
      },
      {
        category: 'Virtualisasi & Infrastruktur',
        tier: 'Praktik langsung',
        focus: 5,
        skills: [
          'Proxmox VE',
          'KVM',
          'LXC',
          'Virtual Machine',
          'Container',
          'Proxmox Clustering',
          'Corosync',
          'Infrastruktur Homelab',
          'Layanan Self-hosted',
          'Network Storage',
        ],
      },
      {
        category: 'Jaringan',
        tier: 'Pemahaman kerja',
        focus: 4,
        skills: [
          'TCP/IP',
          'Subnetting IPv4',
          'Routing',
          'DHCP',
          'NAT',
          'Static IP',
          'Troubleshooting Jaringan',
          'NFS',
          'MikroTik RouterOS',
          'MikroTik CHR',
          'Tailscale',
          'Subnet Routing',
          'WireGuard',
        ],
      },
      {
        category: 'Pengembangan',
        tier: 'Berkembang',
        focus: 3,
        skills: ['Python', 'Bash Scripting', 'Git', 'Linux Dev Environments'],
      },
      {
        category: 'Keamanan Siber',
        tier: 'Menjelajah',
        focus: 2,
        skills: [
          'Dasar Keamanan Linux',
          'Keamanan Jaringan',
          'Dasar Penetration Testing',
          'Kesadaran Attack Surface',
          'Keamanan Infrastruktur',
          'Defensive Security',
        ],
      },
      {
        category: 'Infrastruktur AI Lokal',
        tier: 'Sedang dibangun',
        focus: 5,
        skills: [
          'llama.cpp',
          'Model GGUF',
          'Inferensi LLM Lokal',
          'AI Agent Lokal',
          'Eksperimen TTS',
          'Infrastruktur AI',
          'Optimasi Resource',
        ],
      },
    ],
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
  contact: {
    label: 'Kontak',
    heading: 'Mari membangun sesuatu',
    sub: 'Jaringan bermasalah, mesin yang gagal boot, eksperimen AI, atau ajakan kolaborasi — kirim saja.',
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
    notConfigured: 'Form belum dikonfigurasi: VITE_WEB3FORMS_KEY belum ada di build ini.',
  },
  footer: {
    blurb: 'Junior AI engineer yang sedang bertumbuh — Linux, jaringan, dan infrastruktur, dibangun dengan tangan.',
    navTitle: 'Navigasi',
    connectTitle: 'Terhubung',
    rights: 'Hak cipta dilindungi',
    top: 'Kembali ke atas',
  },
};

export const dictionaries: Record<Locale, Dict> = { en, id };
export const DEFAULT_LOCALE: Locale = 'en';
