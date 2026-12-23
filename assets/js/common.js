/* ==========================================================================
   Teleindia Networks Private Limited — Common UI, Navigation & Chrome
   Dark Glassmorphism Edition
   ========================================================================== */

if (window.tailwind) {
  window.tailwind.config = {
    theme: {
      extend: {
        colors: {
          'ti-bg': '#0F2B52',
          'ti-bg2': '#15396B',
          'ti-accent': '#4EA8FF',
          'ti-accent2': '#005AAA',
          'ti-highlight': '#44B649',
          'ti-muted': '#D8E4F3',
          'ti-blue': '#4EA8FF',
          'ti-blue-dark': '#005AAA',
          'ti-navy': '#0F2B52',
          'ti-green': '#44B649',
          'ti-green-dark': '#2E8B33',
          'ti-charcoal': '#D8E4F3'
        },
        fontFamily: {
          sans: ['Manrope', 'system-ui', 'sans-serif'],
          display: ['Plus Jakarta Sans', 'Manrope', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace']
        },
        spacing: { 18: '4.5rem' }
      }
    }
  };
}

window.TeleindiaUI = (function () {
  const ICONS = {
    'chevron-down': '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>',
    'arrow-right': '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>',
    'arrow-up': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>',
    'menu': '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>',
    'close': '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>',
    'cpu': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/></svg>',
    'anchor': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="5" r="3"/><path d="M12 8v13m-7-5a7 7 0 0014 0m-2-3h3m-16 0h3"/></svg>',
    'activity': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    'layers': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    'package': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>',
    'clipboard-check': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>',
    'truck': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    'zap': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    'globe': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>',
    'shield-check': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4"/></svg>',
    'target': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    'award': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><path stroke-linecap="round" stroke-linejoin="round" d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/></svg>',
    'trending-up': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M23 6l-9.5 9.5-5-5L1 18"/><path stroke-linecap="round" stroke-linejoin="round" d="M17 6h6v6"/></svg>',
    'users': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path stroke-linecap="round" stroke-linejoin="round" d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>',
    'building': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>',
    'server': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path stroke-linecap="round" d="M6 7h.01M6 17h.01M10 7h8M10 17h8"/></svg>',
    'sun': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>',
    'radio': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M19.1 4.9c3.9 3.9 3.9 10.3 0 14.2M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><circle cx="12" cy="12" r="2"/></svg>',
    'sparkles': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zM6 17l.9 2.1L9 20l-2.1.9L6 23l-.9-2.1L3 20l2.1-.9L6 17z"/></svg>',
    'landmark': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3l9 5H3l9-5z"/></svg>',
    'briefcase': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m-6 5h20"/></svg>',
    'trophy': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9H4.5a2.5 2.5 0 010-5H6m12 5h1.5a2.5 2.5 0 000-5H18M6 4h12v6a6 6 0 01-12 0V4zm6 12v4m-4 0h8"/></svg>',
    'tower': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v13m-5 0l5-13 5 13M8.5 16h7M9.5 12h5M8.5 6.5a5 5 0 017 0M5.5 4a9 9 0 0113 0"/><circle cx="12" cy="8" r="1.4" fill="currentColor"/></svg>',
    'key': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="4.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 2l-9.6 9.6M15.5 7.5l3 3M18 5l2.5 2.5"/></svg>',
    'badge-check': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2l2.4 2.1 3.2-.2.8 3.1 2.7 1.8-1.1 3 1.1 3-2.7 1.8-.8 3.1-3.2-.2L12 22l-2.4-2.1-3.2.2-.8-3.1L2.9 15l1.1-3-1.1-3 2.7-1.8.8-3.1 3.2.2L12 2z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4"/></svg>',
    'compass': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon stroke-linejoin="round" points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    'hard-hat': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2 18h20M4 18v-3a8 8 0 0116 0v3M10 7V4a2 2 0 114 0v3"/></svg>',
    'plane': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    'calendar': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path stroke-linecap="round" d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/></svg>',
    'database': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    'lock': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path stroke-linecap="round" d="M7 11V7a5 5 0 0110 0v4"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>',
    'leaf': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path stroke-linecap="round" d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    'newspaper': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2"/></svg>',
    'book': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"/></svg>',
    'map-pin': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    'check': '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>',
    'download': '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
    'phone': '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>',
    'mail': '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path stroke-linecap="round" stroke-linejoin="round" d="M22 6l-10 7L2 6"/></svg>',
    'whatsapp': '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.359c1.469.797 3.141 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.141c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/></svg>',
    'linkedin': '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    'send': '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
  };

  function icon(name, extraClass) {
    const svg = ICONS[name] || ICONS['arrow-right'];
    if (!extraClass) return svg;
    if (/class="[^"]*"/.test(svg)) {
      return svg.replace(/class="[^"]*"/, `class="${extraClass}"`);
    }
    return svg.replace('<svg ', `<svg class="${extraClass}" `);
  }

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About Us', href: 'about.html' },
    {
      id: 'services',
      label: 'Services',
      href: 'services.html',
      mega: true,
      submenu: [
        { label: 'Deployment & Integration', desc: 'Survey, install, commission & handover', href: 'service-detail.html?service=deployment', icon: 'cpu' },
        { label: 'Managed Services', desc: 'NOC, BSS/OSS & SLA operations', href: 'service-detail.html?service=managed', icon: 'activity' },
        { label: 'Submarine Network Solutions', desc: 'Subsea DWDM, upgrades & migration', href: 'service-detail.html?service=submarine', icon: 'anchor' },
        { label: 'Warehousing & Logistics', desc: 'Procurement, storage & site dispatch', href: 'service-detail.html?service=warehousing', icon: 'truck' },
        { label: 'Product Reselling', desc: 'Telecom & optical product sourcing', href: 'service-detail.html?service=product-reselling', icon: 'package' },
        { label: 'Consulting & Audit', desc: 'Network & site readiness assessments', href: 'service-detail.html?service=consulting', icon: 'clipboard-check' },
        { label: 'MOFN', desc: '100G/400G optical & DCI infrastructure', href: 'service-detail.html?service=mofn', icon: 'zap' }
      ]
    },
    {
      id: 'solutions',
      label: 'Solutions',
      href: 'industries.html',
      submenu: [
        { label: 'Telecom Operators', desc: 'Carrier deployment, integration & NOC', href: 'industry-detail.html?industry=telecom-operators', icon: 'activity' },
        { label: 'OEMs & Technology Partners', desc: 'Field engineering extension', href: 'industry-detail.html?industry=oems-partners', icon: 'cpu' },
        { label: 'Enterprise', desc: 'Campus, DCI & WAN solutions', href: 'industry-detail.html?industry=enterprise', icon: 'building' },
        { label: 'BFSI', desc: 'High-availability secure connectivity', href: 'industry-detail.html?industry=bfsi', icon: 'shield-check' },
        { label: 'Utilities & Infrastructure', desc: 'Mission-critical network engineering', href: 'industry-detail.html?industry=utilities-infrastructure', icon: 'zap' }
      ]
    },
    {
      id: 'projects',
      label: 'Projects',
      href: 'projects.html',
      submenu: [
        { label: 'Case Studies', desc: 'Verified telecom engagements', href: 'projects.html#case-studies', icon: 'clipboard-check' },
        { label: 'Project Portfolio', desc: 'Real-world delivery stories', href: 'projects.html#project-portfolio', icon: 'layers' },
        { label: 'Clients & Partners', desc: 'Operators, OEMs & consortiums', href: 'clients.html', icon: 'users' }
      ]
    },
    {
      id: 'insights',
      label: 'Insights',
      href: 'insights.html',
      submenu: [
        { label: 'Industry Insights', desc: 'Telecom networks, connectivity & tech updates', href: 'blog.html', icon: 'book' },
        { label: 'News & Announcements', desc: 'Company news and business updates', href: 'news.html', icon: 'newspaper' },
        { label: 'Events & Engagements', desc: 'Internal celebrations and industry events', href: 'events.html', icon: 'users' },
        { label: 'Awards & Recognition', desc: 'Milestones and team recognition', href: 'awards.html', icon: 'award' },
        { label: 'Downloads', desc: 'Brochures, documents and resources', href: 'insights.html#downloads', icon: 'download' }
      ]
    },
    { id: 'careers', label: 'Careers', href: 'careers.html' },
    { id: 'contact', label: "Let's Connect", href: 'contact.html', isCta: true }
  ];

  function renderHeader(activeKey) {
    const mount = document.getElementById('site-header');
    if (!mount) return;

    const mapActive = (id) => {
      if (activeKey === 'industries') return id === 'solutions';
      if (activeKey === 'clients') return id === 'projects';
      if (['blog', 'news', 'events', 'awards'].includes(activeKey)) return id === 'insights';
      return id === activeKey;
    };

    const desktopLinks = NAV_ITEMS.map((item) => {
      const isActive = mapActive(item.id);
      if (item.isCta) {
        return `<a href="${item.href}" class="ml-2 btn-primary !py-2.5 !px-5 text-sm btn-magnetic ${isActive ? 'ring-2 ring-ti-highlight/50' : ''}">
          <span>${item.label}</span>
          ${icon('arrow-right')}
        </a>`;
      }
      if (item.submenu) {
        const panelClass = item.mega ? 'nav-dropdown-panel mega-wide' : 'nav-dropdown-panel';
        const gridClass = item.mega ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-1';
        const subItemsHtml = item.submenu.map((sub) => `
          <a href="${sub.href}" class="dropdown-link">
            <span class="dropdown-icon">${icon(sub.icon)}</span>
            <span>
              <span class="block text-sm font-semibold text-white leading-snug">${sub.label}</span>
              <span class="block text-xs text-ti-muted mt-0.5 leading-snug">${sub.desc}</span>
            </span>
          </a>
        `).join('');
        return `
          <div class="nav-item-dropdown">
            <a href="${item.href}" class="nav-link ${isActive ? 'active' : ''}" aria-haspopup="true">
              <span>${item.label}</span>
              <span class="nav-chevron text-ti-muted/70">${icon('chevron-down')}</span>
            </a>
            <div class="${panelClass}"><div class="${gridClass}">${subItemsHtml}</div></div>
          </div>`;
      }
      return `<a href="${item.href}" class="nav-link ${isActive ? 'active' : ''}">${item.label}</a>`;
    }).join('');

    const mobileLinks = NAV_ITEMS.map((item, idx) => {
      const isActive = mapActive(item.id);
      if (item.submenu) {
        const subHtml = item.submenu.map((sub) => `
          <a href="${sub.href}" class="flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm text-ti-muted hover:text-white hover:bg-white/5">
            <span class="text-ti-accent">${icon(sub.icon)}</span><span>${sub.label}</span>
          </a>`).join('');
        return `
          <div class="border-b border-white/10 py-1.5">
            <div class="flex items-center justify-between">
              <a href="${item.href}" class="py-2.5 px-2 font-semibold text-base ${isActive ? 'text-ti-accent' : 'text-white'}">${item.label}</a>
              <button type="button" class="mobile-acc-btn p-2.5 text-ti-muted hover:text-white" data-acc-target="mob-sub-${idx}" aria-label="Toggle ${item.label} submenu">${icon('chevron-down')}</button>
            </div>
            <div id="mob-sub-${idx}" class="hidden pl-1 pb-2 space-y-0.5">${subHtml}</div>
          </div>`;
      }
      if (item.isCta) {
        return `<div class="pt-5"><a href="${item.href}" class="btn-primary w-full justify-center text-sm"><span>${item.label}</span>${icon('arrow-right')}</a></div>`;
      }
      return `<div class="border-b border-white/10 py-1.5"><a href="${item.href}" class="block py-2.5 px-2 font-semibold text-base ${isActive ? 'text-ti-accent' : 'text-white'}">${item.label}</a></div>`;
    }).join('');

    mount.innerHTML = `
      <div class="site-topbar" id="site-topbar">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="site-topbar__inner">
            <div class="site-topbar__left">
              <span class="site-topbar__item">
                ${icon('globe', 'site-topbar__icon')}
                <span>India · Singapore · UAE · USA · Australia</span>
              </span>
              <a href="mailto:info@teleindia.com" class="site-topbar__item site-topbar__link">
                ${icon('mail', 'site-topbar__icon')}
                <span>info@teleindia.com</span>
              </a>
            </div>
            <div class="site-topbar__right">
              <a href="tel:+918041238900" class="site-topbar__item site-topbar__link">
                ${icon('phone', 'site-topbar__icon')}
                <span>+91 80 4123 8900</span>
              </a>
              <a href="contact.html" class="site-topbar__item site-topbar__link">
                ${icon('clipboard-check', 'site-topbar__icon')}
                <span>Business Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <header class="site-header" id="main-navbar">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="nav-inner flex items-center justify-between gap-4">
            <a href="index.html" class="site-logo flex items-center shrink-0 focus:outline-none group" aria-label="Teleindia Home">
              <img src="assets/images/teleindia-logo.png" alt="Teleindia - total telecom solutions" class="site-logo__img" />
            </a>
            <nav class="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">${desktopLinks}</nav>
            <div class="flex items-center gap-2 lg:hidden">
              <a href="contact.html" class="hidden sm:inline-flex btn-primary"><span>Let's Connect</span></a>
              <button type="button" id="mobile-menu-open" class="inline-flex items-center justify-center p-2.5 rounded-xl text-white hover:bg-white/10 transition-colors" aria-label="Open navigation menu">${icon('menu')}</button>
            </div>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
        <div class="mobile-drawer-panel p-5 sm:p-8">
          <div class="flex items-center justify-between pb-5 border-b border-white/10">
            <img src="assets/images/teleindia-logo.png" alt="Teleindia" class="site-logo__img" />
            <button type="button" id="mobile-menu-close" class="p-2 rounded-xl text-ti-muted hover:text-white hover:bg-white/10" aria-label="Close navigation menu">${icon('close')}</button>
          </div>
          <div class="mt-4 flex-1 overflow-y-auto">${mobileLinks}</div>
          <div class="pt-5 mt-4 border-t border-white/10 text-xs text-ti-muted space-y-1">
            <p class="font-semibold text-white">Teleindia Networks Private Limited</p>
            <p>Bengaluru (HQ) · Singapore · Sharjah, UAE</p>
            <p class="text-ti-accent font-medium">+91 80 4123 8900 · info@teleindia.com</p>
          </div>
        </div>
      </div>`;
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer-modern text-ti-muted overflow-hidden">
        <div class="absolute inset-0 bg-teleindia-grid opacity-20 pointer-events-none"></div>
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div class="lg:col-span-4 space-y-5">
              <div class="inline-flex footer-logo rounded-2xl px-4 py-3">
                <img src="assets/images/teleindia-logo.png" alt="Teleindia - total telecom solutions" class="h-10 w-auto object-contain" />
              </div>
              <p class="text-sm leading-relaxed max-w-sm">
                Since 2006, Teleindia Networks Private Limited has delivered end-to-end telecom engineering, submarine network solutions, MOFN, managed services, consulting and equipment supply across India, Singapore and the UAE.
              </p>
              <div class="flex items-center gap-3 pt-1">
                <a href="https://wa.me/918041238900?text=Hello%20Teleindia%2C%20I%20would%20like%20to%20enquire%20about%20your%20telecom%20solutions." target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-xl glass-panel hover:border-ti-highlight/40 text-white flex items-center justify-center transition-colors" aria-label="Chat on WhatsApp">${icon('whatsapp', 'w-4 h-4')}</a>
                <a href="mailto:info@teleindia.com" class="w-10 h-10 rounded-xl glass-panel hover:border-ti-accent/40 text-white flex items-center justify-center" aria-label="Email Teleindia">${icon('mail', 'w-4 h-4')}</a>
                <a href="tel:+918041238900" class="w-10 h-10 rounded-xl glass-panel hover:border-ti-accent/40 text-white flex items-center justify-center" aria-label="Call Teleindia">${icon('phone', 'w-4 h-4')}</a>
                <a href="contact.html" class="w-10 h-10 rounded-xl glass-panel hover:border-ti-accent/40 text-white flex items-center justify-center" aria-label="Contact Teleindia">${icon('linkedin', 'w-4 h-4')}</a>
              </div>
            </div>
            <div class="lg:col-span-2">
              <h3 class="text-lg font-mono-tech font-bold text-white uppercase tracking-widest mb-4">Navigate</h3>
              <ul class="space-y-2.5 text-sm">
                <li><a href="index.html" class="footer-link-item">Home</a></li>
                <li><a href="about.html" class="footer-link-item">About Us</a></li>
                <li><a href="services.html" class="footer-link-item">Services</a></li>
                <li><a href="industries.html" class="footer-link-item">Solutions</a></li>
                <li><a href="projects.html" class="footer-link-item">Projects</a></li>
                <li><a href="clients.html" class="footer-link-item">Clients &amp; Partners</a></li>
                <li><a href="careers.html" class="footer-link-item">Careers</a></li>
                <li><a href="insights.html" class="footer-link-item">Insights</a></li>
                <li><a href="contact.html" class="footer-link-item">Contact</a></li>
              </ul>
            </div>
            <div class="lg:col-span-3">
              <h3 class="text-lg font-mono-tech font-bold text-white uppercase tracking-widest mb-4">Services</h3>
              <ul class="space-y-2.5 text-sm">
                <li><a href="service-detail.html?service=deployment" class="footer-link-item">Deployment &amp; Integration</a></li>
                <li><a href="service-detail.html?service=managed" class="footer-link-item">Managed Services</a></li>
                <li><a href="service-detail.html?service=submarine" class="footer-link-item">Submarine Network Solutions</a></li>
                <li><a href="service-detail.html?service=warehousing" class="footer-link-item">Warehousing &amp; Logistics</a></li>
                <li><a href="service-detail.html?service=product-reselling" class="footer-link-item">Product Reselling</a></li>
                <li><a href="service-detail.html?service=consulting" class="footer-link-item">Consulting &amp; Audit</a></li>
                <li><a href="service-detail.html?service=mofn" class="footer-link-item">MOFN</a></li>
              </ul>
            </div>
            <div class="lg:col-span-3">
              <h3 class="text-lg font-mono-tech font-bold text-white uppercase tracking-widest mb-4">Global Presence</h3>
              <div class="space-y-3 text-sm">
                <a href="contact.html" class="block p-3.5 rounded-xl glass-panel hover:border-ti-accent/30 transition-colors">
                  <p class="text-[11px] font-mono-tech font-bold text-ti-highlight uppercase tracking-wider">India · Headquarters</p>
                  <p class="text-white font-semibold mt-0.5">Bengaluru, Karnataka</p>
                  <p class="text-xs text-ti-muted mt-1">+91 80 4123 8900</p>
                </a>
                <a href="contact.html" class="block p-3.5 rounded-xl glass-panel hover:border-ti-accent/30 transition-colors">
                  <p class="text-[11px] font-mono-tech font-bold text-ti-accent uppercase tracking-wider">Singapore · APAC</p>
                  <p class="text-white font-semibold mt-0.5">Singapore</p>
                  <p class="text-xs text-ti-muted mt-1">+65 6532 4800</p>
                </a>
                <a href="contact.html" class="block p-3.5 rounded-xl glass-panel hover:border-ti-accent/30 transition-colors">
                  <p class="text-[11px] font-mono-tech font-bold text-ti-accent uppercase tracking-wider">UAE · MEA</p>
                  <p class="text-white font-semibold mt-0.5">Sharjah, United Arab Emirates</p>
                  <p class="text-xs text-ti-muted mt-1">+971 6 557 8200</p>
                </a>
              </div>
            </div>
          </div>
          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ti-muted">
            <p>&copy; <span id="footer-year">${new Date().getFullYear()}</span> Teleindia Networks Private Limited. All rights reserved.</p>
            <p>Maintained by <a href="https://webideasole.com/" target="_blank" rel="noopener noreferrer" class="text-ti-accent hover:text-ti-highlight font-semibold transition-colors">Web Idea Solution LLP</a></p>
          </div>
        </div>
      </footer>
      <button type="button" id="back-to-top" class="back-to-top" aria-label="Back to top">${icon('arrow-up')}</button>
      <div class="whatsapp-float-wrap" id="whatsapp-widget">
        <div class="whatsapp-popover" id="whatsapp-popover" aria-hidden="true">
          <div class="bg-gradient-to-r from-[#075E54] to-[#128C7E] text-white px-4 py-3.5 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">${icon('whatsapp', 'w-5 h-5')}</span>
              <div>
                <p class="font-display font-bold text-sm leading-tight">Teleindia Desk</p>
                <p class="text-[11px] text-emerald-100 flex items-center gap-1.5 mt-0.5"><span class="w-1.5 h-1.5 rounded-full bg-[#25D366]"></span><span>Typically replies promptly</span></p>
              </div>
            </div>
            <button type="button" id="wa-popover-close" class="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10" aria-label="Close WhatsApp widget">${icon('close', 'w-4 h-4')}</button>
          </div>
          <div class="p-4 space-y-3 bg-[#15396B]">
            <p class="text-xs text-ti-muted glass-panel p-3 rounded-xl leading-relaxed">Hello! How can Teleindia's telecom engineering team help you today?</p>
            <a href="https://wa.me/918041238900?text=Hello%20Teleindia%2C%20I%20would%20like%20to%20connect%20with%20your%20team." target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors">${icon('whatsapp', 'w-4 h-4')}<span>Start Chat on WhatsApp</span></a>
          </div>
        </div>
        <button type="button" id="whatsapp-fab" class="whatsapp-fab" aria-label="Chat with Teleindia on WhatsApp" aria-expanded="false">${icon('whatsapp', 'w-6 h-6')}<span class="hidden sm:inline">WhatsApp</span></button>
      </div>
      <div id="ti-toast" class="ti-toast" role="status" aria-live="polite"></div>`;
  }

  function initNavigationBehaviors() {
    const header = document.getElementById('main-navbar');
    const backToTop = document.getElementById('back-to-top');
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('show', y > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const toggleDrawer = (open) => {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-menu-open', open);
    };
    if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));

    document.querySelectorAll('.mobile-acc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-acc-target'));
        if (!target) return;
        const isHidden = target.classList.contains('hidden');
        target.classList.toggle('hidden', !isHidden);
        btn.classList.toggle('rotate-180', isHidden);
      });
    });

    const waFab = document.getElementById('whatsapp-fab');
    const waPopover = document.getElementById('whatsapp-popover');
    const waClose = document.getElementById('wa-popover-close');
    const waWidget = document.getElementById('whatsapp-widget');
    const toggleWa = (open) => {
      if (!waPopover || !waFab) return;
      waPopover.classList.toggle('is-open', open);
      waPopover.setAttribute('aria-hidden', String(!open));
      waFab.setAttribute('aria-expanded', String(open));
    };
    if (waFab && waPopover) {
      waFab.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWa(!waPopover.classList.contains('is-open'));
      });
    }
    if (waClose) waClose.addEventListener('click', () => toggleWa(false));
    document.addEventListener('click', (e) => {
      if (waWidget && waPopover && waPopover.classList.contains('is-open') && !waWidget.contains(e.target)) toggleWa(false);
    });
  }

  let revealEnterObserver = null;
  let revealExitObserver = null;

  function ensureRevealObservers() {
    if (revealEnterObserver && revealExitObserver) return;
    revealEnterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.gsapBound === '1') return;
        const delay = el.getAttribute('data-delay');
        el.style.transitionDelay = delay ? `${delay}ms` : '0ms';
        el.classList.add('is-visible');
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });
    revealExitObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.gsapBound === '1') return;
        el.style.transitionDelay = '0ms';
        if (entry.boundingClientRect.top < 0) el.classList.add('is-above-viewport');
        else el.classList.remove('is-above-viewport');
        el.classList.remove('is-visible');
      });
    }, { threshold: 0, rootMargin: '48px 0px 48px 0px' });
  }

  function initScrollReveals(root = document) {
    const elements = root.querySelectorAll('[data-reveal]');
    if (!elements.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    ensureRevealObservers();
    elements.forEach((el) => {
      if (el.dataset.tiRevealBound === '1') return;
      el.dataset.tiRevealBound = '1';
      revealEnterObserver.observe(el);
      revealExitObserver.observe(el);
    });
  }

  let counterObserver = null;
  function initCounters(root = document) {
    const counters = root.querySelectorAll('[data-counter]');
    if (!counters.length) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = (el) => {
      if (el._counterRaf) cancelAnimationFrame(el._counterRaf);
      const target = parseFloat(el.getAttribute('data-counter'));
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      if (prefersReduced) { el.textContent = `${prefix}${target}${suffix}`; return; }
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
        if (progress < 1) el._counterRaf = requestAnimationFrame(step);
        else el._counterRaf = null;
      };
      el._counterRaf = requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window) || prefersReduced) { counters.forEach(animate); return; }
    if (!counterObserver) {
      counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            if (el.dataset.counterActive !== '1') { el.dataset.counterActive = '1'; animate(el); }
          } else {
            if (el._counterRaf) { cancelAnimationFrame(el._counterRaf); el._counterRaf = null; }
            el.dataset.counterActive = '';
          }
        });
      }, { threshold: 0.25 });
    }
    counters.forEach((c) => {
      if (c.dataset.tiCounterBound === '1') return;
      c.dataset.tiCounterBound = '1';
      counterObserver.observe(c);
    });
  }

  function showToast(message) {
    const toast = document.getElementById('ti-toast');
    if (!toast) return;
    toast.innerHTML = `<span class="text-ti-highlight">${icon('check')}</span><span>${message}</span>`;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  function paginate({ items, page = 1, perPage = 6, containerEl, scrollTargetEl, itemLabel = 'results', onPageChange }) {
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
    const safePage = Math.min(Math.max(1, Number(page) || 1), totalPages);
    const startIdx = (safePage - 1) * perPage;
    const pageItems = items.slice(startIdx, startIdx + perPage);
    if (containerEl) {
      if (totalItems === 0) containerEl.innerHTML = '';
      else {
        const fromNum = startIdx + 1;
        const toNum = Math.min(startIdx + perPage, totalItems);
        const pageButtons = Array.from({ length: totalPages }, (_, idx) => {
          const p = idx + 1;
          return `<button type="button" class="ti-page-btn ${p === safePage ? 'is-active' : ''}" data-ti-page="${p}" aria-label="Page ${p}" ${p === safePage ? 'aria-current="page"' : ''}>${p}</button>`;
        }).join('');
        containerEl.innerHTML = `
          <nav class="ti-pagination-bar" aria-label="Pagination">
            <p class="text-xs sm:text-sm">Showing <strong class="font-mono-tech text-white">${fromNum}&ndash;${toNum}</strong> of <strong class="font-mono-tech text-ti-accent">${totalItems}</strong> ${itemLabel}</p>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" class="ti-page-btn" data-ti-page="${safePage - 1}" ${safePage <= 1 ? 'disabled' : ''} aria-label="Previous page"><span>&larr; Prev</span></button>
              ${pageButtons}
              <button type="button" class="ti-page-btn" data-ti-page="${safePage + 1}" ${safePage >= totalPages ? 'disabled' : ''} aria-label="Next page"><span>Next &rarr;</span></button>
            </div>
          </nav>`;
        containerEl.onclick = (e) => {
          const btn = e.target.closest('[data-ti-page]');
          if (!btn || btn.disabled) return;
          const nextPage = Number(btn.getAttribute('data-ti-page'));
          if (nextPage === safePage || nextPage < 1 || nextPage > totalPages) return;
          if (typeof onPageChange === 'function') onPageChange(nextPage);
          if (scrollTargetEl) {
            const top = scrollTargetEl.getBoundingClientRect().top + window.scrollY - 120;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          }
        };
      }
    }
    return { pageItems, safePage, totalPages };
  }

  function renderBlogCard(post, idx = 0) {
    return `
      <article class="ti-card-rich flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 70}">
        <div>
          <a href="blog-detail.html?slug=${post.slug}" class="ti-card-media h-52 block">
            <img src="${post.image}" alt="${post.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-ti-accent/20 border border-ti-accent/30 text-ti-accent text-xs font-semibold">${post.category}</span>
              <span class="px-2.5 py-1 rounded-md bg-black/50 backdrop-blur font-mono-tech text-xs text-sky-200">${post.readTime}</span>
            </div>
          </a>
          <div class="p-6 sm:p-7">
            <a href="blog-detail.html?slug=${post.slug}"><h3 class="font-display text-xl font-bold text-white group-hover:text-ti-accent transition-colors leading-snug">${post.title}</h3></a>
            <p class="mt-3 text-sm text-ti-muted leading-relaxed">${post.excerpt}</p>
          </div>
        </div>
        <div class="mx-6 sm:mx-7 mb-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <div><p class="text-xs font-semibold text-white">${post.author.name}</p><p class="text-[11px] text-ti-muted">${post.date}</p></div>
          <a href="blog-detail.html?slug=${post.slug}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-ti-accent hover:text-ti-highlight"><span>Read More</span>${icon('arrow-right')}</a>
        </div>
      </article>`;
  }

  function renderNewsCard(item, idx = 0, headingTag = 'h2') {
    const tag = headingTag === 'h3' ? 'h3' : 'h2';
    return `
      <article class="ti-card-rich flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 70}">
        <div>
          <a href="news-detail.html?slug=${item.slug}" class="ti-card-media h-48 block">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-semibold bg-ti-highlight/20 border border-ti-highlight/30 text-ti-highlight">${item.category}</span>
              <span class="px-2.5 py-1 rounded-md bg-black/50 backdrop-blur font-mono-tech text-xs text-slate-100">${item.date}</span>
            </div>
          </a>
          <div class="p-6 sm:p-7">
            <a href="news-detail.html?slug=${item.slug}"><${tag} class="font-display text-xl font-bold text-white group-hover:text-ti-accent transition-colors leading-snug">${item.title}</${tag}></a>
            <p class="mt-3 text-sm text-ti-muted leading-relaxed">${item.summary}</p>
          </div>
        </div>
        <div class="mx-6 sm:mx-7 mb-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm">
          <span class="text-xs text-ti-muted flex items-center gap-1">${icon('map-pin', 'w-3.5 h-3.5 text-ti-accent')} ${item.location}</span>
          <a href="news-detail.html?slug=${item.slug}" class="inline-flex items-center gap-1.5 font-semibold text-ti-accent hover:text-ti-highlight"><span>Read More</span>${icon('arrow-right')}</a>
        </div>
      </article>`;
  }

  function initJourneyRoadmap({
    steps = [],
    sectionId = 'journey',
    pinId = 'home-journey-pin',
    viewportId = 'home-journey-viewport',
    trackId = 'home-journey-track',
    svgId = 'hj-zigzag',
    echoId = 'hj-zigzag-echo',
    baseId = 'hj-zigzag-base',
    flowId = 'hj-zigzag-flow',
    tipId = 'hj-zigzag-tip',
    stepLabelId = 'hj-step-label',
    yearLabelId = 'hj-year-label'
  } = {}) {
    const journeySection = document.getElementById(sectionId);
    const journeyPin = document.getElementById(pinId);
    const journeyTrack = document.getElementById(trackId);
    const journeyViewport = document.getElementById(viewportId);
    const zigzagSvg = document.getElementById(svgId);
    const zigzagEcho = document.getElementById(echoId);
    const zigzagBase = document.getElementById(baseId);
    const zigzagFlow = document.getElementById(flowId);
    const zigzagTip = document.getElementById(tipId);
    const stepLabel = document.getElementById(stepLabelId);
    const yearLabel = document.getElementById(yearLabelId);

    if (!journeySection || !journeyTrack || !journeyViewport || !steps.length) return;

    const MILESTONE_ICONS = ['map-pin', 'globe', 'layers', 'award', 'zap', 'target', 'shield-check', 'globe', 'cpu', 'globe', 'zap', 'layers', 'shield-check', 'globe', 'cpu', 'award'];
    const cardsHtml = steps.map((item, idx) => {
      const lane = idx % 2 === 0 ? 'is-up' : 'is-down';
      const iconName = item.icon || MILESTONE_ICONS[idx % MILESTONE_ICONS.length];
      return `
      <article class="hj-card ${lane}${item.color === 'green' ? ' is-green' : ''}${idx === 0 ? ' is-active' : ''}" data-hj-card="${idx}" tabindex="0" aria-label="${item.year}: ${item.title}">
        <div class="hj-card__copy">
          <span class="hj-card__bg-year" aria-hidden="true">${item.year}</span>
          <div class="hj-card__top-row">
            <span class="hj-card__year">${item.year}</span>
          </div>
          <h3 class="hj-card__title">${item.title}</h3>
        </div>
        <div class="hj-card__hex-wrap" aria-hidden="true">
          <span class="hj-card__hex-halo"></span>
          <span class="hj-card__hex">${icon(iconName)}</span>
        </div>
      </article>`;
    }).join('');

    const mount = document.createElement('div');
    mount.innerHTML = cardsHtml;
    Array.from(mount.children).forEach((el) => journeyTrack.appendChild(el));

    const cards = Array.from(journeyTrack.querySelectorAll('[data-hj-card]'));
    const total = cards.length;
    let pathLength = 1;
    let activeIdx = 0;
    let nodeProgress = [];
    let tProgress = 0;      // logical 0 -> 1 timeline progress (2006 -> 2026)
    let targetWaveP = 0;    // target SVG arc fraction
    let displayWaveP = 0;   // smoothly eased SVG arc fraction
    let currentX = 0;       // smoothly damped horizontal track offset
    let hoveredIdx = null;
    let inView = true;
    let phase = 'forward';  // 'forward' | 'hold' | 'rewind'
    let phaseElapsed = 0;
    let lastTs = null;
    let rafId = null;

    const FLOW_DURATION = 75000;   // 75s calm slow left -> right journey across 29 milestones
    const HOLD_DURATION = 2400;    // 2.4s pause at latest milestone
    const REWIND_DURATION = 1000;  // 1s gentle crossfade reset back to 2006 (strictly left -> right)
    const pad = (n) => String(n).padStart(2, '0');

    const getHexPoint = (card) => {
      const hex = card.querySelector('.hj-card__hex');
      if (!hex) return null;
      const trackRect = journeyTrack.getBoundingClientRect();
      const hexRect = hex.getBoundingClientRect();
      return {
        x: hexRect.left - trackRect.left + hexRect.width / 2,
        y: hexRect.top - trackRect.top + hexRect.height / 2
      };
    };

    const getWaveForT = (tVal) => {
      if (!nodeProgress.length) return tVal;
      const clamped = Math.max(0, Math.min(1, tVal));
      const fIdx = clamped * (total - 1);
      const i0 = Math.floor(fIdx);
      const i1 = Math.min(total - 1, i0 + 1);
      const frac = fIdx - i0;
      const p0 = nodeProgress[i0] ?? 0;
      const p1 = nodeProgress[i1] ?? p0;
      return p0 + (p1 - p0) * frac;
    };

    const buildWavePath = () => {
      if (!zigzagSvg || !zigzagBase || !zigzagFlow || !cards.length) return;
      const pts = cards.map(getHexPoint).filter(Boolean);
      if (pts.length < 2) return;

      const w = journeyTrack.scrollWidth;
      const h = journeyTrack.clientHeight || 410;
      zigzagSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      zigzagSvg.setAttribute('width', String(w));
      zigzagSvg.setAttribute('height', String(h));

      // Smooth flowing cubic-Bezier sine wave passing cleanly through each hexagon vertex
      const leadStartX = Math.max(0, pts[0].x - 70);
      const leadStartY = pts[0].y - 16;
      const segs = [];
      segs.push(`M ${leadStartX.toFixed(1)} ${leadStartY.toFixed(1)} C ${(leadStartX + 32).toFixed(1)} ${pts[0].y.toFixed(1)}, ${(pts[0].x - 26).toFixed(1)} ${pts[0].y.toFixed(1)}, ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`);

      const prefixPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const cumSegLengths = [];
      prefixPath.setAttribute('d', segs[0]);
      cumSegLengths.push(prefixPath.getTotalLength() || 0);

      for (let i = 1; i < pts.length; i += 1) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const dx = curr.x - prev.x;
        const c1x = prev.x + dx * 0.48;
        const c2x = curr.x - dx * 0.48;
        segs.push(` C ${c1x.toFixed(1)} ${prev.y.toFixed(1)}, ${c2x.toFixed(1)} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`);
        prefixPath.setAttribute('d', segs.join(''));
        cumSegLengths.push(prefixPath.getTotalLength() || 0);
      }

      const last = pts[pts.length - 1];
      const tailX = Math.min(w, last.x + 70);
      const tailY = last.y + (pts.length % 2 === 0 ? -16 : 16);
      segs.push(` C ${(last.x + 28).toFixed(1)} ${last.y.toFixed(1)}, ${(tailX - 28).toFixed(1)} ${tailY.toFixed(1)}, ${tailX.toFixed(1)} ${tailY.toFixed(1)}`);

      const fullD = segs.join('');
      if (zigzagEcho) zigzagEcho.setAttribute('d', fullD);
      zigzagBase.setAttribute('d', fullD);
      zigzagFlow.setAttribute('d', fullD);
      pathLength = zigzagFlow.getTotalLength() || 1;
      nodeProgress = cumSegLengths.map((len) => Math.max(0, Math.min(1, len / pathLength)));
      zigzagFlow.style.strokeDasharray = String(pathLength);

      const initialWave = hoveredIdx !== null ? (nodeProgress[hoveredIdx] ?? getWaveForT(tProgress)) : getWaveForT(tProgress);
      targetWaveP = initialWave;
      displayWaveP = initialWave;
    };

    const setActiveCardUI = (idx) => {
      const clampedIdx = Math.max(0, Math.min(total - 1, idx));
      if (clampedIdx === activeIdx && cards[clampedIdx]?.classList.contains('is-active')) return;
      activeIdx = clampedIdx;
      cards.forEach((card, i) => {
        const dist = Math.abs(i - activeIdx);
        card.classList.toggle('is-active', i === activeIdx);
        card.classList.toggle('is-near', dist === 1);
      });
      if (stepLabel) stepLabel.textContent = `${pad(activeIdx + 1)} / ${pad(total)}`;
      if (yearLabel) yearLabel.textContent = steps[activeIdx].year;
    };

    const renderWaveAndCamera = (waveP, dtSec, snapCamera = false, panCamera = true, panSpeed = 2.4) => {
      if (!zigzagFlow || !pathLength) return null;
      const p = Math.max(0, Math.min(1, waveP));
      zigzagFlow.style.strokeDashoffset = String(pathLength * (1 - p));
      const pt = zigzagFlow.getPointAtLength(pathLength * p);
      if (zigzagTip && pt) {
        zigzagTip.setAttribute('cx', String(pt.x));
        zigzagTip.setAttribute('cy', String(pt.y));
        zigzagTip.classList.add('is-on');
      }

      const maxTravel = Math.max(0, journeyTrack.scrollWidth - journeyViewport.clientWidth);
      if (pt && maxTravel > 0 && (snapCamera || panCamera)) {
        const desiredX = Math.max(0, Math.min(maxTravel, pt.x - journeyViewport.clientWidth * 0.46));
        if (snapCamera) {
          currentX = desiredX;
        } else {
          const factor = 1 - Math.exp(-Math.min(0.1, dtSec) * panSpeed);
          currentX += (desiredX - currentX) * factor;
        }
        journeyTrack.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;
      }
      return pt;
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isViewportHovered = false;
    let manualScrubUntil = 0;

    journeyViewport.addEventListener('mouseenter', () => {
      isViewportHovered = true;
      inView = true;
    });
    journeyViewport.addEventListener('mouseleave', () => {
      isViewportHovered = false;
      hoveredIdx = null;
      targetWaveP = getWaveForT(tProgress);
    });

    // Hovering / focusing pauses track panning cleanly in place (zero cursor-chase bounce)
    cards.forEach((card, i) => {
      const enter = () => {
        if (performance.now() < manualScrubUntil) return;
        inView = true;
        hoveredIdx = i;
        journeyViewport.style.opacity = '1';
        targetWaveP = nodeProgress[i] ?? (total > 1 ? i / (total - 1) : 0.5);
        setActiveCardUI(i);
      };
      const leave = () => {
        hoveredIdx = null;
        if (!isViewportHovered) {
          targetWaveP = getWaveForT(tProgress);
        }
      };
      card.addEventListener('mouseenter', enter);
      card.addEventListener('focus', enter);
      card.addEventListener('mouseleave', leave);
      card.addEventListener('blur', leave);
      card.addEventListener('click', () => {
        inView = true;
        tProgress = total > 1 ? i / (total - 1) : 0;
        phase = 'forward';
        phaseElapsed = 0;
        hoveredIdx = i;
        targetWaveP = nodeProgress[i] ?? getWaveForT(tProgress);
        setActiveCardUI(i);
      });
    });

    // Mouse wheel & trackpad scroll over the Journey viewport scrubs smoothly left-to-right
    journeyViewport.addEventListener('wheel', (e) => {
      if (reduced) return;
      const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!dominant) return;
      const canForward = dominant > 0 && tProgress < 0.996;
      const canBackward = dominant < 0 && tProgress > 0.004;
      if (!canForward && !canBackward && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;

      e.preventDefault();
      e.stopPropagation();
      inView = true;
      hoveredIdx = null;
      manualScrubUntil = performance.now() + 950;
      journeyViewport.style.opacity = '1';
      phase = 'forward';
      phaseElapsed = 0;
      const span = Math.max(950, journeyTrack.scrollWidth * 0.42);
      tProgress = Math.max(0, Math.min(1, tProgress + dominant / span));
      targetWaveP = getWaveForT(tProgress);
      setActiveCardUI(Math.round(tProgress * (total - 1)));
    }, { passive: false });

    // Mouse click-drag & touch swipe horizontal scrubbing inside viewport
    let dragStartX = null;
    let dragStartT = 0;
    let didDrag = false;
    journeyViewport.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      inView = true;
      dragStartX = e.clientX;
      dragStartT = tProgress;
      didDrag = false;
      journeyViewport.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (dragStartX === null) return;
      const dx = dragStartX - e.clientX;
      if (Math.abs(dx) > 4) {
        didDrag = true;
        hoveredIdx = null;
        manualScrubUntil = performance.now() + 950;
        const span = Math.max(320, journeyTrack.scrollWidth * 0.48);
        tProgress = Math.max(0, Math.min(1, dragStartT + dx / span));
        targetWaveP = getWaveForT(tProgress);
        setActiveCardUI(Math.round(tProgress * (total - 1)));
      }
    });
    window.addEventListener('pointerup', () => {
      if (dragStartX === null) return;
      dragStartX = null;
      journeyViewport.classList.remove('is-dragging');
      if (didDrag) manualScrubUntil = performance.now() + 600;
    });

    const tick = (ts) => {
      if (lastTs === null) lastTs = ts;
      const dtMs = Math.min(64, Math.max(0, ts - lastTs));
      const dtSec = dtMs / 1000;
      lastTs = ts;

      const now = performance.now();
      const isScrubbing = now < manualScrubUntil;

      if (!reduced && (inView || isScrubbing || dragStartX !== null)) {
        const pauseAuto = isViewportHovered || hoveredIdx !== null || isScrubbing || dragStartX !== null;

        if (!pauseAuto) {
          if (phase === 'forward') {
            tProgress += dtMs / FLOW_DURATION;
            if (tProgress >= 1) {
              tProgress = 1;
              phase = 'hold';
              phaseElapsed = 0;
            }
          } else if (phase === 'hold') {
            phaseElapsed += dtMs;
            if (phaseElapsed >= HOLD_DURATION) {
              phase = 'rewind';
              phaseElapsed = 0;
            }
          } else if (phase === 'rewind') {
            phaseElapsed += dtMs;
            const r = Math.min(1, phaseElapsed / REWIND_DURATION);
            if (r < 0.5) {
              journeyViewport.style.opacity = String(1 - r * 2);
            } else {
              if (tProgress !== 0) {
                tProgress = 0;
                targetWaveP = getWaveForT(0);
                displayWaveP = targetWaveP;
                setActiveCardUI(0);
                renderWaveAndCamera(displayWaveP, dtSec, true, true);
              }
              journeyViewport.style.opacity = String((r - 0.5) * 2);
            }
            if (r >= 1) {
              journeyViewport.style.opacity = '1';
              phase = 'forward';
              phaseElapsed = 0;
            }
          }
          targetWaveP = getWaveForT(tProgress);
          setActiveCardUI(Math.round(tProgress * (total - 1)));
        }

        const waveAlpha = hoveredIdx !== null ? Math.min(1, dtSec * 6.5) : isScrubbing ? Math.min(1, dtSec * 14) : Math.min(1, dtSec * 6.5);
        displayWaveP += (targetWaveP - displayWaveP) * waveAlpha;
        // Never pan the horizontal track while hovering a card (prevents bounce under cursor)
        const allowPan = isScrubbing || (!isViewportHovered && hoveredIdx === null);
        renderWaveAndCamera(displayWaveP, dtSec, false, allowPan, isScrubbing ? 7.5 : 2.4);
      }

      rafId = requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            if (inView) lastTs = null;
          });
        },
        { threshold: 0.05 }
      );
      io.observe(journeySection);
    }

    requestAnimationFrame(() => {
      buildWavePath();
      setActiveCardUI(0);
      renderWaveAndCamera(nodeProgress[0] ?? 0.04, 0.016, true);
      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        journeySection.classList.add('is-static');
        renderWaveAndCamera(1, 0.016, true);
      }
    });

    window.addEventListener('resize', () => {
      buildWavePath();
      renderWaveAndCamera(displayWaveP, 0.016, true);
    }, { passive: true });
  }

  function scriptTags() {
    return '';
  }

  function initPage(activeKey) {
    renderHeader(activeKey);
    renderFooter();
    initNavigationBehaviors();
    initScrollReveals();
    initCounters();
    if (window.TeleindiaAnim) {
      window.TeleindiaAnim.boot({ skipLenis: false });
    }
  }

  return {
    initPage,
    initScrollReveals,
    initCounters,
    initJourneyRoadmap,
    showToast,
    getQueryParam,
    paginate,
    renderBlogCard,
    renderNewsCard,
    icon,
    scriptTags
  };
})();
