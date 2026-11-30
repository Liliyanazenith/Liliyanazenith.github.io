const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const APPS_FILE = path.join(__dirname, 'applications.json');

// Pastikan file JSON ada
if (!fs.existsSync(APPS_FILE)) {
    fs.writeFileSync(APPS_FILE, JSON.stringify([], null, 2));
}

// API Terima Pendaftaran
app.post('/api/apply', (req, res) => {
    const { subdomain, target, reason } = req.body;

    if (!subdomain || !target || !reason) {
        return res.status(400).json({ success: false, message: "Semua kolom wajib diisi!" });
    }

    // Cek format subdomain (huruf kecil, angka, strip)
    if (!/^[a-z0-9-]+$/.test(subdomain)) {
        return res.status(400).json({ success: false, message: "Subdomain hanya boleh huruf kecil, angka, dan strip." });
    }

    try {
        const apps = JSON.parse(fs.readFileSync(APPS_FILE, 'utf8'));
        
        // Cek apakah subdomain udah dipake
        if (apps.find(a => a.subdomain === subdomain)) {
            return res.status(400).json({ success: false, message: "Subdomain sudah diajukan atau terdaftar." });
        }

        // Simpan pengajuan
        apps.push({
            subdomain,
            target,
            reason,
            status: "PENDING", // PENDING, APPROVED, REJECTED
            date: new Date().toISOString()
        });

        fs.writeFileSync(APPS_FILE, JSON.stringify(apps, null, 2));
        
        res.json({ 
            success: true, 
            message: "Pengajuan berhasil! Tunggu admin review ya BOS." 
        });
    } catch (e) {
        res.status(500).json({ success: false, message: "Server error." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});
