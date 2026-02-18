const express = require('express'); // untuk memanggil express
const { PrismaClient } = require('@prisma/client'); // untuk memanggil prisma

const app = express(); // untuk membuat servernya
const prisma = new PrismaClient(); // untuk menyalaka koneksi database

const PORT = 3000; // untuk set port nya

app.use(express.json()); // agar aplikasi bisa membaca JSON

app.get('/siswa', async (req, res) => { // untuk mengecek database
    try {
        const semuaSiswa = await prisma.siswa.findMany();
        
        res.json(semuaSiswa); // kirim jawaban dalam bentuk JSON
    } catch (error) {
        res.status(500).json({ error: "Gagal mengambil data" }); // untuk memberitahu jika ada error
    }
});

app.post('/siswa', async (req, res) => { // untuk menambahkan sesuatu ke database
    try {
        const { nama, kelas, jurusan, email, nilai } = req.body; // permintaan dari user
  
        const siswaBaru = await prisma.siswa.create({
            data: { nama, kelas, jurusan, email, nilai } // menyuruh database untuk membuat sesuai input user
        });

        res.json({ message: "Siswa berhasil dibuat", data: siswaBaru });
    } catch (error) {

        res.status(400).json({ error: "Gagal membuat siswa" });
    }
});

app.put('/siswa/:id', async (req, res) => { // untuk mengupdate/mengedit database
    try {
        const idSiswa = parseInt(req.params.id);
        
        // untuk mengambil data baru dari body
        const { nama, kelas, jurusan, email, nilai } = req.body;

        const siswaUpdate = await prisma.siswa.update({
            where: { id: idSiswa }, // untuk mencari siswa berdasarkan ID
            data: { nama, kelas, jurusan, email, nilai } // lalu ubah menjadi format data ini
        });
        
        res.json({ message: "Data berhasil diupdate", data: siswaUpdate });
    } catch (error) {
        res.status(400).json({ error: "Gagal update" });
    }
});

app.delete('/siswa/:id', async (req, res) => { // untuk menghapus database
    try {
        const idSiswa = parseInt(req.params.id);

        await prisma.siswa.delete({
            where: { id: idSiswa } // menghapus siswa sesuai ID yang dimasukan
        });
        
        res.json({ message: "Siswa berhasil dihapus" });
    } catch (error) {
        res.status(400).json({ error: "Gagal menghapus" });
    }
});

// untuk menyalakan server
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});