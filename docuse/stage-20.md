LUKS2 bawaan Arch Linux dengan aes-xts-plain64 (kunci 512 bit = dua kunci AES-256) dan PBKDF: argon2id sudah aman terhadap ancaman kuantum tanpa perlu ML-KEM atau patch kernel tambahan, karena enkripsi disk memakai kriptografi simetris yang tidak rentan terhadap algoritma Shor.

1. Mengapa LUKS2 tidak butuh ML-KEM / Kyber

• Algoritma Shor hanya menyerang kunci publik asimetris (seperti RSA dan ECC pada TLS atau SSH), sedangkan enkripsi volume disk memakai cipher simetris (AES-256 pada mode XTS dengan total kunci 512 bit). [1] (https://www.insidedeeptech.com/aes-encryption-aes-256-quantum-grover-cnsa-full-guide/), [2] (https://forums.linuxmint.com/viewtopic.php?t=466421)
• Dampak algoritma Grover sangat terbatas: Secara teori Grover mengurangi pencarian kunci AES-256 dari 2^256 menjadi sekitar 2^128 langkah berurutan, namun pencarian itu sangat sulit diparalelkan dan tetap berada di kategori keamanan pasca-kuantum tertinggi NIST (Category 5, serta diwajibkan pada CNSA 2.0). [1] (https://www.insidedeeptech.com/aes-encryption-aes-256-quantum-grover-cnsa-full-guide/), [2] (https://iqcdl.org/blog/aes-256-quantum-safe-symmetric-crypto-grover-guide)
• Argon2id menahan tebakan passphrase: Sebagai fungsi derivasi kunci yang boros memori (memory-hard), argon2id membuat setiap percobaan tebakan passphrase membutuhkan RAM dan waktu komputasi besar. [1] (https://www.fosslinux.com/156591/hardening-ubuntu-26-04-tpm-2-0-luks3-and-post-quantum-security.htm), [2] (https://www.beigemedia.org/article/luks-encryption-quantum-security)

2. Perintah format LUKS2 yang direkomendasikan untuk installer linux-radova

Format volume langsung di mesin pengguna agar cryptsetup menyesuaikan biaya memori argon2id dengan kapasitas RAM perangkat tersebut: [1] (https://commandlinux.com/statistics/linux-encryption-usage-luks-dm-crypt-deployment-rates/)
bash
cryptsetup luksFormat \
  --type luks2 \
  --cipher aes-xts-plain64 \
  --key-size 512 \
  --hash sha512 \
  --pbkdf argon2id \
  /dev/nvme0n1p2
Use code with caution.
• Verifikasi hasil header: Jalankan sudo cryptsetup luksDump /dev/nvme0n1p2 untuk memastikan Version: 2, Cipher: aes-xts-plain64, Cipher key: 512 bits, dan PBKDF: argon2id.
• Pakai passphrase panjang atau acak: Karena sisi cipher sudah sangat kuat, titik terlemah pada enkripsi disk tetap passphrase pendek yang mudah ditebak. [1] (https://www.fosslinux.com/156591/hardening-ubuntu-26-04-tpm-2-0-luks3-and-post-quantum-security.htm), [2] (https://forums.linuxmint.com/viewtopic.php?t=466421)

3. Titik yang justru perlu diperhatikan bila memakai unlock otomatis

• Hindari keyslot berbasis RSA lama (misalnya skrip pembuka kunci kustom berbasis sertifikat RSA) jika tujuanmu tahan pasca-kuantum; gunakan passphrase kuat, kunci pemulihan acak 256 bit, atau pengikatan TPM2 (systemd-cryptenroll) yang memakai kunci simetris/hash modern.
• Selaras dengan Limine: Karena Limine dan partisi /efi terpisah menyimpan kernel di luar volume root LUKS2, argon2id tetap berjalan penuh di initrd saat membuka root tanpa terhambat keterbatasan parser PBKDF bootloader lama. [1] (https://commandlinux.com/statistics/linux-encryption-usage-luks-dm-crypt-deployment-rates/)
Kalau seluruh lapisan dari kernel sampai enkripsi disk LUKS2 ini sudah lengkap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml utuh yang menggabungkan customization.cfg, seluruh blok radova-ai.myfrag (1 sampai 12), penghapusan sufiks -dirty, dan build paket linux-radova serta linux-radova-headers.
