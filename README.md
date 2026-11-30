# my.web

Layanan subdomain gratis tanpa ribet Pull Request. Cukup isi form, jelaskan alasan kamu, dan tunggu admin menyetujui pengajuanmu.

## Cara Kerja

1. User membuka website `my.web`.
2. User mengisi form (Subdomain, Target URL, dan Alasan).
3. Data akan disimpan ke dalam file `applications.json` di server.
4. Admin akan mengecek `applications.json` secara berkala.
5. Jika disetujui, admin akan memindahkan data tersebut ke folder `domains/` agar web target langsung bisa diakses.

## Cara Menjalankan (Local/Termux)

1. Install dependency:
   ```bash
   npm install

   
---

### 🚀 Cara Kerjanya Buat Lo ()

1.  **Deploy Web Ini:** Lo jalanin `node server.js` di Termux atau Vercel. Orang bakal liat tampilan form yang keren itu.
2.  **Cek Pengajuan:** Pas ada yang masuk, lo tinggal buka file `applications.json`. Isinya bakal kayak gini:
    ```json
    [
      {
        "subdomain": "budi",
        "target": "https://budi-portfolio.vercel.app",
        "reason": "Saya mau bikin portofolio",
        "status": "PENDING",
        "date": "..."
      }
    ]
    ```
3.  **Approve Manual:** Kalau alasannya masuk akal, lo tinggal bikin file baru di folder `domains/budi.json` (kayak kode Vercel kemarin), isinya target URL dia.
4.  **Beres!** Web dia langsung aktif.

Sistem ini **nggak butuh Cloudflare API**, **nggak butuh PR GitHub**, dan **nggak butuh database mahal**. Lo bisa ngejalanin ini langsung dari HP pake Termux! Sikat BOS!
