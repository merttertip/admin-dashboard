# 🛠️ Admin Dashboard

Next.js 16 ve React 19 ile geliştirilmiş, ürün / kullanıcı / sipariş yönetimi ve grafiklerle gelen modern bir **yönetim paneli (admin dashboard)** uygulaması.

![Demo](./Screen.gif)

## ✨ Özellikler

- 🏠 **Anasayfa / Dashboard** — Özet kartları ve grafiklerle genel bakış
- 📦 **Ürün Yönetimi (CRUD)** — Ürünleri listele, ekle, düzenle ve sil
- 👥 **Kullanıcı Yönetimi** — Kullanıcı tablosu, detay modalı, banlama ve silme
- 🧾 **Sipariş Yönetimi** — Siparişleri tablo görünümünde listele
- 📊 **Grafikler** — Satış ve kategori dağılımı grafikleri (Chart.js)
- 🔔 **Bildirimler** — İşlem sonuçları için toast bildirimleri
- 📱 **Responsive Tasarım** — Tailwind CSS ile mobil uyumlu arayüz

## 🚀 Teknolojiler

| Kategori        | Kullanılan Araçlar                          |
| --------------- | ------------------------------------------- |
| **Framework**   | Next.js 16 (App Router), React 19           |
| **Dil**         | TypeScript 5                                |
| **Stil**        | Tailwind CSS v4                             |
| **Grafikler**   | Chart.js + react-chartjs-2                  |
| **İkonlar**     | react-icons                                 |
| **Bildirim**    | react-toastify                              |
| **Mock Backend**| json-server                                 |

## 📦 Kurulum

```bash
# Depoyu klonla
git clone <repo-url>
cd admin-dashboard

# Bağımlılıkları yükle
npm install
```

## ▶️ Çalıştırma

Uygulamanın çalışması için **iki terminal** gerekir; her ikisi de açık olmalıdır.

**1. Terminal — Mock API (json-server):**

```bash
npm run server
```

> `db.json` dosyasını izleyerek `http://localhost:4500` adresinde çalışır.

**2. Terminal — Next.js uygulaması:**

```bash
npm run dev
```

> Uygulama `http://localhost:3000` adresinde açılır.

## 📂 Proje Yapısı

```text
admin-dashboard/
├── db.json                 # json-server mock veritabanı
├── Screen.gif              # Demo görseli
└── src/
    ├── app/                # Sayfalar (App Router): anasayfa, products, users, orders
    ├── components/         # UI bileşenleri (form, table, modal, graphs, home...)
    ├── utils/              # service (API), action (server actions), constants
    └── types/              # TypeScript tip tanımları
```

## 📝 Summary

This project is an **admin dashboard** built with **Next.js 16, React 19, TypeScript, and Tailwind CSS**, featuring product/user/order management with chart support. Data is served through a mock API powered by `json-server`. To run it, simply start the API (`npm run server`) and the app (`npm run dev`) at the same time. 🚀
tt