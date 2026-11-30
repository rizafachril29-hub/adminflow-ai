'use client';

import { useState } from 'react';
import {
  Activity, Archive, ArrowUpRight, Bell, Bot, CalendarDays, Check, ChevronDown,
  ChevronRight, CircleHelp, ClipboardList, Clock3, FileCheck2, FilePlus2,
  FileSpreadsheet, Files, FolderOpen, LayoutDashboard, Menu, MessageSquare,
  MoreHorizontal, Plus, Search, Send, Settings, ShieldCheck, Sparkles, Users,
  X
} from 'lucide-react';

type Section = 'Dashboard' | 'AI Assistant' | 'Dokumen' | 'Data Management' | 'Jadwal' | 'Tugas' | 'Approval Center' | 'Activity Logs' | 'User Management' | 'Pengaturan';

const navigation: { label: Section; icon: typeof LayoutDashboard; group: string }[] = [
  { label: 'Dashboard', icon: LayoutDashboard, group: 'WORKSPACE' },
  { label: 'AI Assistant', icon: Bot, group: 'WORKSPACE' },
  { label: 'Dokumen', icon: Files, group: 'WORKSPACE' },
  { label: 'Data Management', icon: FileSpreadsheet, group: 'WORKSPACE' },
  { label: 'Jadwal', icon: CalendarDays, group: 'WORKSPACE' },
  { label: 'Tugas', icon: ClipboardList, group: 'WORKSPACE' },
  { label: 'Approval Center', icon: ShieldCheck, group: 'CONTROL' },
  { label: 'Activity Logs', icon: Activity, group: 'CONTROL' },
  { label: 'User Management', icon: Users, group: 'ADMINISTRATION' },
  { label: 'Pengaturan', icon: Settings, group: 'ADMINISTRATION' },
];

const approvals = [
  { title: 'Surat Penawaran Harga', meta: 'Dibuat oleh Ril · 10 menit lalu', type: 'DOC', status: 'Menunggu' },
  { title: 'Rekap Data Peserta', meta: 'Dibuat oleh Admin · 35 menit lalu', type: 'XLS', status: 'Menunggu' },
  { title: 'Berita Acara Kegiatan', meta: 'Dibuat oleh Staf · 1 jam lalu', type: 'PDF', status: 'Menunggu' },
];

export default function Home() {
  const [active, setActive] = useState<Section>('Dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [approved, setApproved] = useState<string[]>([]);
  const [notice, setNotice] = useState('');

  function sendMessage() {
    const value = message.trim();
    if (!value) return;
    setMessages((items) => [...items, value]);
    setMessage('');
    setNotice('Mode demo: koneksi AI akan diaktifkan pada tahap integrasi AI Engine.');
  }

  const pageTitle = active === 'Dashboard' ? 'Dashboard' : active;
  const pageDescription = active === 'Dashboard'
    ? 'Ringkasan aktivitas administrasi dan pekerjaan tim Anda.'
    : `Ruang kerja ${active.toLowerCase()} AdminFlow AI.`;

  return (
    <main className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Tutup menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><Bot size={21} /></div>
          <div><div className="brand-name">AdminFlow <span>AI</span></div><div className="brand-sub">ADMINISTRATIVE WORKSPACE</div></div>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Tutup"><X size={18}/></button>
        </div>
        <div className="workspace-select"><div className="workspace-avatar">A</div><div className="workspace-copy"><strong>Admin Workspace</strong><span>Personal workspace</span></div><ChevronDown size={15} className="muted"/></div>
        {['WORKSPACE', 'CONTROL', 'ADMINISTRATION'].map((group) => (
          <div className="nav-group" key={group}>
            <div className="nav-label">{group}</div>
            {navigation.filter((item) => item.group === group).map(({ label, icon: Icon }) => (
              <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setMobileOpen(false); }}>
                <Icon size={17}/><span>{label}</span>{label === 'Approval Center' && <span className="nav-count">3</span>}
              </button>
            ))}
          </div>
        ))}
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>Butuh bantuan?</strong><p>Pusat bantuan AdminFlow AI.</p><button onClick={() => setNotice('Pusat bantuan akan tersedia pada tahap berikutnya.')}>Buka panduan <ArrowUpRight size={13}/></button></div>
          <div className="profile-row"><div className="profile-avatar">R</div><div className="profile-copy"><strong>Workspace Owner</strong><span>Administrator</span></div><MoreHorizontal size={18} className="muted"/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Buka menu"><Menu size={19}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{pageTitle}</strong></div></div>
          <div className="topbar-actions"><div className="system-status"><span/> Sistem siap</div><button className="icon-button" aria-label="Cari"><Search size={18}/></button><button className="icon-button notification-button" aria-label="Notifikasi"><Bell size={18}/><i/></button><div className="top-avatar">R</div></div>
        </header>

        <div className="content-wrap">
          <div className="page-heading"><div><div className="eyebrow">MONDAY, 30 NOVEMBER 2026</div><h1>{pageTitle}</h1><p>{pageDescription}</p></div><button className="primary-button" onClick={() => setActive('AI Assistant')}><Plus size={16}/> Buat pekerjaan</button></div>

          {active === 'Dashboard' && <>
            <section className="welcome-banner"><div className="welcome-copy"><div className="welcome-tag"><Sparkles size={13}/> ADMINFLOW AI WORKSPACE</div><h2>Selamat datang di ruang administrasi Anda.</h2><p>Kelola dokumen, data, jadwal, dan pekerjaan tim dari satu tempat.</p><button className="welcome-button" onClick={() => setActive('AI Assistant')}>Mulai dengan AI Assistant <ArrowUpRight size={15}/></button></div><div className="welcome-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><Bot size={42}/></div><div className="art-chip chip-a"><FileCheck2 size={16}/></div><div className="art-chip chip-b"><FileSpreadsheet size={16}/></div><div className="art-chip chip-c"><CalendarDays size={16}/></div></div></section>

            <div className="section-title-row"><div><h3>Ringkasan workspace</h3><p>Pantau aktivitas administrasi Anda.</p></div><button className="subtle-button">7 hari terakhir <ChevronDown size={14}/></button></div>
            <div className="stats-grid">
              <StatCard label="Total dokumen" value="128" change="Dokumen tersimpan" icon={<Files size={18}/>} tone="blue"/>
              <StatCard label="Tugas aktif" value="12" change="4 perlu ditindaklanjuti" icon={<ClipboardList size={18}/>} tone="violet"/>
              <StatCard label="Menunggu persetujuan" value={String(3 - approved.length)} change="Perlu pemeriksaan Anda" icon={<ShieldCheck size={18}/>} tone="amber"/>
              <StatCard label="Agenda mendatang" value="5" change="Dalam 7 hari ke depan" icon={<CalendarDays size={18}/>} tone="green"/>
            </div>

            <div className="dashboard-grid">
              <section className="panel approvals-panel"><div className="panel-heading"><div><h3>Menunggu persetujuan</h3><p>Periksa sebelum dokumen disimpan atau dikirim.</p></div><button className="text-button" onClick={() => setActive('Approval Center')}>Lihat semua <ArrowUpRight size={14}/></button></div>
                <div className="approval-list">{approvals.filter((item) => !approved.includes(item.title)).map((item) => <div className="approval-item" key={item.title}><div className={`file-type ${item.type.toLowerCase()}`}>{item.type}</div><div className="approval-copy"><strong>{item.title}</strong><span>{item.meta}</span></div><span className="pending-pill">Menunggu</span><button className="review-button" onClick={() => { setActive('Approval Center'); setNotice(`Pilih Setujui atau Tolak untuk ${item.title}.`); }}>Periksa</button></div>)}{approved.length === approvals.length && <div className="empty-state"><Check size={20}/> Semua permintaan demo sudah ditinjau.</div>}</div>
              </section>
              <section className="panel activity-panel"><div className="panel-heading"><div><h3>Aktivitas terbaru</h3><p>Aktivitas di workspace.</p></div><button className="icon-button"><MoreHorizontal size={18}/></button></div><div className="activity-list"><ActivityItem icon={<FilePlus2 size={15}/>} title="Dokumen dibuat" detail="Draft surat penawaran" time="10:42"/><ActivityItem icon={<Users size={15}/>} title="Workspace disiapkan" detail="Struktur pengguna dibuat" time="09:30"/><ActivityItem icon={<Archive size={15}/>} title="Arsip diperbarui" detail="Folder dokumen administrasi" time="Kemarin"/></div></section>
            </div>
            <section className="quick-actions"><div><h3>Akses cepat</h3><p>Mulai pekerjaan administrasi yang umum dilakukan.</p></div><div className="quick-grid"><QuickAction icon={<FilePlus2 size={19}/>} title="Buat dokumen" desc="Surat, berita acara, laporan" onClick={() => setActive('AI Assistant')}/><QuickAction icon={<FileSpreadsheet size={19}/>} title="Olah data" desc="Rekap dan tabel spreadsheet" onClick={() => setActive('Data Management')}/><QuickAction icon={<CalendarDays size={19}/>} title="Tambah jadwal" desc="Agenda dan pengingat" onClick={() => setActive('Jadwal')}/><QuickAction icon={<FolderOpen size={19}/>} title="Cari arsip" desc="Temukan dokumen tersimpan" onClick={() => setActive('Dokumen')}/></div></section>
          </>}

          {active === 'AI Assistant' && <section className="chat-panel"><div className="chat-header"><div className="assistant-avatar"><Bot size={21}/></div><div><strong>AdminFlow Assistant</strong><span><i/> Siap membantu pekerjaan administrasi</span></div><span className="demo-label">DEMO MODE</span></div><div className="chat-body"><div className="assistant-message"><div className="assistant-avatar small"><Sparkles size={15}/></div><div className="message-bubble"><strong>Halo, saya AdminFlow AI.</strong><p>Saya dapat membantu menyiapkan dokumen, mengolah data, membuat laporan, dan mengatur pekerjaan administrasi.</p><p>Untuk saat ini, antarmuka chat masih dalam mode demo. Integrasi AI akan ditambahkan pada tahap berikutnya.</p></div></div>{messages.map((item, i) => <div className="user-message" key={i}><div className="user-bubble">{item}</div></div>)}{notice && <div className="inline-notice">{notice}</div>}</div><div className="chat-compose"><textarea value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} placeholder="Contoh: Buatkan berita acara dari data berikut..."/><button className="send-button" onClick={sendMessage} aria-label="Kirim pesan"><Send size={17}/></button><div className="compose-hint">Enter untuk mengirim · Shift + Enter untuk baris baru</div></div></section>}

          {active === 'Approval Center' && <section className="panel full-panel"><div className="panel-heading"><div><h3>Permintaan persetujuan</h3><p>Tindakan hanya dijalankan setelah persetujuan diberikan.</p></div><span className="pending-pill">{3 - approved.length} menunggu</span></div>{approvals.map((item) => <div className="approval-item approval-expanded" key={item.title}><div className={`file-type ${item.type.toLowerCase()}`}>{item.type}</div><div className="approval-copy"><strong>{item.title}</strong><span>{item.meta}</span></div>{approved.includes(item.title) ? <span className="approved-pill"><Check size={13}/> Disetujui (demo)</span> : <><button className="review-button" onClick={() => setNotice(`Pratinjau ${item.title} belum tersedia pada data demo.`)}>Pratinjau</button><button className="approve-button" onClick={() => { setApproved((a) => [...a, item.title]); setNotice(`Persetujuan demo untuk ${item.title} dicatat di tampilan. Belum ada dokumen yang benar-benar disimpan.`); }}><Check size={14}/> Setujui demo</button><button className="reject-button" onClick={() => setNotice(`Penolakan demo untuk ${item.title} dipilih. Belum ada tindakan pada dokumen asli.`)}>Tolak</button></>}</div>)}</section>}

          {!['Dashboard', 'AI Assistant', 'Approval Center'].includes(active) && <section className="panel placeholder-panel"><div className="placeholder-icon"><Settings size={24}/></div><h2>{active}</h2><p>Modul ini sudah masuk dalam struktur navigasi AdminFlow AI.</p><p>Fungsi penyimpanan, pengelolaan data, dan integrasinya akan dibangun pada tahap berikutnya.</p><button className="primary-button" onClick={() => setActive('Dashboard')}>Kembali ke dashboard</button></section>}
          {notice && active !== 'AI Assistant' && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')}><X size={14}/></button></div>}
          <footer className="footer"><span>© 2026 AdminFlow AI</span><span>Foundation Preview · v0.1.0</span></footer>
        </div>
      </section>
    </main>
  );
}

function StatCard({ label, value, change, icon, tone }: { label: string; value: string; change: string; icon: React.ReactNode; tone: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className={`stat-icon ${tone}`}>{icon}</div></div><div className="stat-value">{value}</div><div className="stat-change">{change}</div></div>;
}
function ActivityItem({ icon, title, detail, time }: { icon: React.ReactNode; title: string; detail: string; time: string }) {
  return <div className="activity-item"><div className="activity-icon">{icon}</div><div className="activity-copy"><strong>{title}</strong><span>{detail}</span></div><time>{time}</time></div>;
}
function QuickAction({ icon, title, desc, onClick }: { icon: React.ReactNode; title: string; desc: string; onClick: () => void }) {
  return <button className="quick-action" onClick={onClick}><div className="quick-icon">{icon}</div><div><strong>{title}</strong><span>{desc}</span></div><ChevronRight size={16} className="quick-arrow"/></button>;
}
