const { PrismaClient } = require('@prisma/client'); // untuk memanggil library Prisma
const prisma = new PrismaClient(); // untuk mengaktifkan Prisma

async function main() { // untuk meminta komputer menungu database selesai diproses
    console.log("Mulai menanam data...")

    for(let i = 1; i <= 20;i++){ // untuk looping 20 kali
        await prisma.siswa.create({ // untuk menunggu sampai siswa selesai dibuat baru lanjut
            data: {
                nama: `Siswa Ke-${i}`, 
                
                kelas: "XII",

                // fungsi if untuk menentukan jika i genap jurusannya IPA, kalau ganjil IPS
                jurusan: i % 2 === 0 ? "IPA" : "IPS", 
                
                email: `siswa${i}@sekolah.com`,
                
                nilai: 70 + i 
            },
            });
        }
        console.log("✅ Berhasil membuat 20 data dummy!");
    }

// 6. MENJALANKAN FUNGSI & MEMBERSIHKAN KONEKSI
main()
  .catch((e) => {
    // untuk menampilkan error ditengah jalan jika ada
    console.error(e); 
    process.exit(1); // Matikan proses dengan kode error
  })
  .finally(async () => {
    await prisma.$disconnect(); // untuk memutus koneksi mau itu gagal atau berhasil
  });