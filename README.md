# 🌸 Portfolio — Fadhila Zalfa Alisya

> Portfolio website pribadi sebagai Frontend Developer, UI/UX Designer, dan Project Manager.

🌐 **Live Demo**: [fadhila-portfolio.vercel.app](https://fadhila-portfolio.vercel.app)

---

## 📸 Preview

<!-- Tambahkan screenshot setelah deploy -->
> Screenshot akan ditambahkan setelah website live di Vercel

---

## 👩‍💻 Tentang Website

Website portofolio ini dibuat sebagai tugas mata kuliah **Desain Antarmuka Pengguna (UI/UX)** — Semester Genap 2025/2026, sekaligus sebagai portofolio profesional yang dapat digunakan untuk keperluan karir.

### Target Pengguna
- Recruiter dan HRD perusahaan teknologi
- Klien potensial yang membutuhkan jasa frontend development atau UI/UX design
- Rekan sesama developer/designer yang ingin berkolaborasi
- Dosen dan civitas akademika

---

## 🎨 Desain UI/UX

### Prinsip yang Diterapkan

| Prinsip | Implementasi |
|---------|-------------|
| **Konsistensi** | Warna, font, dan spacing konsisten di semua section |
| **Hierarki Visual** | Ukuran font berjenjang, kontras warna terang-gelap |
| **Navigasi Jelas** | Fixed navbar dengan anchor scroll ke setiap section |
| **Feedback Visual** | Hover animation, border color change, translate on hover |
| **Responsif** | Grid layout adaptif untuk mobile, tablet, dan desktop |
| **Aksesibilitas** | Kontras warna memadai, semantic HTML, alt text |

### Pilihan Desain
- **Warna**: Dark background (#150810) dengan aksen Pink (#FF3D8A) dan Yellow (#F5C842) — bold & playful
- **Tipografi**: Dela Gothic One (heading, display) + Nunito (body) — kombinasi playful & readable
- **Animasi**: Framer Motion — fade up on scroll, hover lift effect

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animasi | Framer Motion |
| Hosting | Vercel |
| Font | Dela Gothic One + Nunito (Google Fonts) |
| Version Control | Git + GitHub |

---

## 📁 Struktur Project

```
fadhila-portfolio/
├── app/
│   ├── globals.css        # Global styles + Tailwind directives
│   ├── layout.tsx         # Root layout & SEO metadata
│   └── page.tsx           # Halaman utama (assembles all sections)
├── components/
│   ├── data.ts            # ⭐ Semua konten — edit di sini
│   ├── Navbar.tsx         # Fixed navigation bar (responsive)
│   ├── Hero.tsx           # Landing section dengan animasi
│   ├── About.tsx          # Profil, kontak, dan skills
│   ├── Experience.tsx     # Pengalaman kerja & organisasi
│   ├── Education.tsx      # Riwayat pendidikan
│   ├── Certifications.tsx # Sertifikat & pencapaian
│   ├── Contact.tsx        # CTA dan link kontak
│   └── Footer.tsx         # Footer sederhana
└── public/                # Aset statis (foto, dll)
```

---

## ✨ Fitur Website

- ✅ **Fully Responsive** — optimal di mobile, tablet, dan desktop
- ✅ **Smooth Scroll Animations** — Framer Motion fade-up on viewport
- ✅ **Hover Interactions** — lift effect, border glow, color transitions
- ✅ **Mobile-friendly Navbar** — hamburger menu untuk layar kecil
- ✅ **SEO Optimized** — Next.js metadata API
- ✅ **Dark Aesthetic** — high contrast, playful color palette
- ✅ **One-page Layout** — anchor navigation antar section
- ✅ **Easy to Customize** — semua konten terpusat di `components/data.ts`

---

## 🚀 Cara Menjalankan Lokal

### Prerequisites
- Node.js 18+
- npm

### Instalasi

```bash
# 1. Clone repository
git clone https://github.com/zalfaa22/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

```bash
# Build production
npm run build
npm start
```

---

## 🌐 Deploy ke Vercel

**Cara termudah:**
1. Push repository ke GitHub
2. Buka [vercel.com](https://vercel.com) → **Add New Project**
3. Import repository GitHub kamu
4. Klik **Deploy** — selesai!

Vercel otomatis deploy ulang setiap ada `git push` ke branch `main`.

---

## 📬 Kontak

- **Email**: fadhilazalfa@gmail.com
- **LinkedIn**: [linkedin.com/in/fadhila-zalfa-alisya-b2aa68259](https://linkedin.com/in/fadhila-zalfa-alisya-b2aa68259)
- **GitHub**: [github.com/zalfaa22](https://github.com/zalfaa22)

---

## 📝 Lisensi

MIT License — bebas digunakan sebagai referensi atau template.