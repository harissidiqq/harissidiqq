# Portofolio Website (Single Page)

Next.js (App Router) · TypeScript · Tailwind CSS · Lucide Icons

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Mengubah konten

- Semua teks, proyek, pengalaman, dan tautan: `data/portfolio.ts`
- Foto: taruh di `public/` lalu ubah `photo` di `data/portfolio.ts`
- CV: `public/cv.pdf`

## Struktur

```
app/
  layout.tsx            Font, Navbar, Footer
  page.tsx              Menyusun semua bagian dalam satu halaman
components/
  Navbar.tsx            Navbar sticky, shortcut ke bagian, garis biru bergerak
  Section.tsx           Pembungkus bagian (id untuk shortcut)
  sections/             Hero, About, Skills, Experience, Projects, Education, Contact
data/portfolio.ts       Sumber konten
```
