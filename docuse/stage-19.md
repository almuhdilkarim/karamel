Perlu jika target kernel linux-radova kamu adalah Linux 7.0 ke atas (atau 6.19.5+): aktifkan CONFIG_CRYPTO_MLDSA=y untuk verifikasi tanda tangan modul kernel pasca-kuantum (ML-DSA / FIPS 204), sedangkan untuk pertukaran kunci TLS dan SSH (ML-KEM / X25519MLKEM768 dan mlkem768x25519-sha256), seluruh bebannya berada di userspace (OpenSSL 3.5+ dan OpenSSH 10.0+), bukan di kernel.

1. Tambahan di radova-ai.myfrag (Linux 6.19.5+ / 7.0+)

Tempelkan blok ini di bagian bawah radova-ai.myfrag bila kamu membangun dari seri kernel terbaru:
ini
# 12. Kriptografi pasca-kuantum (verifikasi tanda tangan modul ML-DSA / FIPS 204)
CONFIG_CRYPTO_MLDSA=y
CONFIG_MODULE_SIG=y
CONFIG_MODULE_SIG_SHA512=y
Use code with caution.
• Fungsi nyata di kernel: Menurut kernelconfig.io CONFIG_CRYPTO_MLDSA dan catatan rilis Canonical Post-Quantum Cryptography, dukungan verifikasi tanda tangan ML-DSA (crypto/mldsa.c) sudah masuk sejak Linux 6.19.5 dan dipakai untuk memverifikasi modul kernel pada Linux 7.0 (yang juga menghapus penandatanganan modul SHA-1). Implementasinya hanya melakukan verifikasi tanda tangan dengan dampak performa minimal saat pemuatan modul.
• Aman untuk seri kernel lebih lama: Jika kamu mem-build seri kernel sebelum 6.19.5, olddefconfig otomatis mengabaikan CONFIG_CRYPTO_MLDSA=y tanpa menggagalkan kompilasi.
• Tetap kompatibel dengan DKMS desktop: Jangan mengaktifkan CONFIG_MODULE_SIG_FORCE=y pada ISO multi-desktop agar pengguna tetap bisa memuat modul DKMS pihak ketiga (seperti NVIDIA atau dongle Wi-Fi) sebelum mereka mendaftarkan kunci MOK sendiri.

2. Bagian pasca-kuantum yang tidak ada di mainline kernel

• ML-KEM dan X-Wing belum masuk mainline: Patch dukungan ML-KEM (FIPS 203) dan hybrid X-Wing di kernel baru diajukan sebagai proof-of-concept pada Mei 2026 (lihat laporan Phoronix ML-KEM + X-Wing), sehingga belum ada simbol Kconfig mainline yang perlu ditambahkan untuk pertukaran kunci tersebut.
• Proteksi koneksi harian ditangani userspace Arch: Pastikan paket openssl (3.5+) dan openssh (10.0+) di ISO selalu mutakhir karena keduanya sudah mendukung pertukaran kunci hybrid pasca-kuantum (X25519MLKEM768 pada TLS 1.3 dan mlkem768x25519-sha256 pada SSH) secara otomatis tanpa perlu tambahan opsi kernel.
Kalau seluruh blok kernel 1 sampai 12 beserta konfigurasi pendampingnya sudah lengkap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml utuh untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
