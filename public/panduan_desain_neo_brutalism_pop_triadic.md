# Design System Specification: Neo-Brutalism (Pop Triadic)

Dokumen ini adalah panduan desain untuk membangun website portofolio bergaya **Neo-Brutalism** dengan skema warna **Pop Triadic**. Gunakan spesifikasi ini sebagai acuan utama untuk styling, warna, tipografi, dan komponen UI.

---

## 1. Color Palette (Pop Triadic)

### Core Neutrals
| Role | Name | HEX | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Background Primary** | Pure White | `#FFFFFF` | Latar belakang utama area konten & teks panjang |
| **Background Secondary** | Off-White / Paper | `#F4F4F0` | Latar belakang alternatif, *card*, atau grid background |
| **Border & Text Primary** | Pitch Black | `#000000` | Semua garis tepi (*border*), *hard shadow*, dan teks utama |
| **Text Secondary** | Dark Gray | `#333333` | Teks deskripsi atau sub-informasi (hindari abu-abu terlalu pudar) |

### Triadic Accents
| Role | Name | HEX | Text Color on Top | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Accent 1 (Primary CTA)** | Lime Green | `#A3E635` | `#000000` (Hitam) | Tombol aksi utama (*CTA*), logo badge, highlight penting |
| **Accent 2 (Highlight/Block)** | Coral Pink | `#FF6B9D` | `#000000` (Hitam) | Blok *section* (Hero/Experience), bingkai gambar, aksen navigasi |
| **Accent 3 (Secondary CTA)** | Electric Purple | `#7C3AED` | `#FFFFFF` (Putih) | Tombol kontak, *badge* sapaan, blok CTA *footer*, *code snippet card* |

### CSS Variables Snippet
```css
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F4F4F0;
  --text-primary: #000000;
  --text-secondary: #333333;
  --border-color: #000000;

  --accent-lime: #A3E635;
  --accent-pink: #FF6B9D;
  --accent-purple: #7C3AED;
}
```

---

## 2. Styling & Component Rules

1. **Borders (Garis Tepi):**
   - Wajib gunakan garis tepi hitam solid pada *card*, tombol, *badge*, *input*, dan pembatas antar *section*.
   - Ketebalan standar: `2px solid #000000` (atau `3px solid #000000` untuk elemen besar/utama).
2. **Hard Shadows (Bayangan Tanpa Blur):**
   - Dilarang menggunakan *soft shadow* (`blur > 0`).
   - Gunakan bayangan solid tajam: `box-shadow: 4px 4px 0px #000000;` (untuk tombol/elemen kecil) atau `6px 6px 0px #000000;` (untuk *card* besar).
3. **Border Radius:**
   - Gunakan sudut tajam (`border-radius: 0px`) secara konsisten di seluruh website untuk kesan brutalist murni, atau maksimal `4px` jika ingin sedikit lembut. Jangan mencampur sudut tajam dengan tombol *pill* (`9999px`).
4. **No Gradients:**
   - Gunakan warna solid (*flat color*). Hindari gradasi warna.
5. **Micro-Interaction (Efek Tombol Ditekan):**
   - Saat *hover* atau *active*, elemen bergeser ke arah bayangan sehingga terasa mekanis.

```css
.brutal-btn {
  background-color: var(--accent-lime);
  color: var(--text-primary);
  border: 2px solid var(--border-color);
  box-shadow: 4px 4px 0px var(--border-color);
  font-weight: 700;
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.brutal-btn:hover {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px var(--border-color);
}

.brutal-btn:active {
  transform: translate(4px, 4px);
  box-shadow: 0px 0px 0px var(--border-color);
}
```

---

## 3. Typography Recommendations

- **Headings (Judul):** Sans-serif tebal dan geometris (*Space Grotesk*, *Archivo Black*, *Syne*, atau *Lexend Mega*) dengan `font-weight: 800` atau `900`, *uppercase* untuk judul *section*.
- **Body Text:** Sans-serif bersih (*Inter* atau *Plus Jakarta Sans*) atau Monospace (*Space Mono*, *JetBrains Mono*).
- **Labels, Dates, & Tech Stack Badges:** Wajib menggunakan *Monospace* (`JetBrains Mono` / `IBM Plex Mono`) agar terasa teknis dan rapi.

---

## 4. Guidelines Penerapan pada Website Portofolio

- **Proporsi Warna (60-30-10):**
  - **60% Netral (`#FFFFFF` / `#F4F4F0`):** Gunakan untuk area yang banyak teks seperti daftar *Experience*, deskripsi proyek, dan *Skills*. Bisa ditambahkan pola *subtle grid* tipis di latar belakang putih.
  - **30% Blok Warna Besar:** Gunakan `Color Blocking` untuk membagi *layout* (misalnya: sisi kanan *Hero Section* berwarna Coral Pink `#FF6B9D`, kolom *Certifications* berwarna Lime Green `#A3E635`, dan *Footer CTA* berwarna Electric Purple `#7C3AED`).
  - **10% Aksen Kecil:** Gunakan untuk tombol CTA, *tag/badge*, dan ikon media sosial.
- **Kontras Teks:**
  - Di atas **Lime Green** (`#A3E635`) dan **Coral Pink** (`#FF6B9D`) -> **Selalu gunakan teks Hitam (`#000000`)**.
  - Di atas **Electric Purple** (`#7C3AED`) -> **Selalu gunakan teks Putih (`#FFFFFF`)**.
- **Framing Gambar & Screenshot Proyek:**
  - Semua foto profil dan *screenshot* proyek wajib dibungkus dengan `border: 2px solid #000000` dan `box-shadow` solid agar warna gambar tidak bertabrakan dengan tema website.