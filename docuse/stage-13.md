Pangkas waktu boot lewat empat pengaturan: drop-in mkinitcpio berbasis hook systemd + kompresi lz4 (dengan autodetect untuk sistem terpasang), mount root langsung rw di cmdline (melewati remount ganda), aktivasi berbasis socket untuk layanan berat seperti Docker, serta libahci.ignore_sss=1 untuk mencegah jeda probe SATA berurutan. Keempatnya memangkas durasi fase initrd dan userspace tanpa mengorbankan kompatibilitas di banyak desktop.

1. Rampingkan initramfs lewat drop-in mkinitcpio.conf.d

Simpan di airootfs/etc/mkinitcpio.conf.d/99-radova-boot.conf (sesuai dukungan drop-in di mkinitcpio - ArchWiki dan tips percepatan di Improving performance/Boot process - ArchWiki):
bash
HOOKS=(base systemd autodetect microcode modconf kms keyboard sd-vconsole block filesystems)
COMPRESSION="lz4"
MODULES_DECOMPRESS="no"
Use code with caution.
• Kenapa lz4 dan MODULES_DECOMPRESS="no": Pada SSD/NVMe modern, kecepatan dekompresi lz4 biasanya mengalahkan ukuran file zstd yang sedikit lebih kecil, sementara MODULES_DECOMPRESS="no" menghindari pemakaian CPU dan RAM ekstra di awal boot untuk mendekompresi seluruh modul sekaligus.
• Tetap sertakan base dan autodetect: Hook base menyediakan biner dasar untuk pemulihan darurat, dan autodetect memangkas modul initramfs sesuai hardware mesin setelah distro terpasang (untuk image live ISO sendiri, biarkan preset Archiso yang memuat modul lintas hardware).

2. Hindari remount root dan jeda probe SATA lewat cmdline

Tambahkan rw (menggantikan ro) serta libahci.ignore_sss=1 ke baris parameter boot yang sudah kamu susun sebelumnya:
text
rw zswap.enabled=0 nowatchdog libahci.ignore_sss=1 lsm=landlock,lockdown,yama,integrity,apparmor,bpf
Use code with caution.
• Tanpa hook fsck ganda: Menurut Improving performance/Boot process - ArchWiki, memakai rw pada kernel cmdline menghindari proses remount partisi root, dan systemd-fsck@.service tetap menangani pemeriksaan filesystem yang relevan tanpa perlu menaruh hook fsck di initramfs.
• Lewati staggered spin-up SATA: libahci.ignore_sss=1 mencegah kernel memindai antarmuka ATA satu per satu pada motherboard/drive yang melaporkan fitur tersebut padahal semua drive sudah menyala bersamaan saat tombol power ditekan.

3. Keluarkan layanan development berat dari critical chain boot

• Gunakan docker.socket, bukan docker.service: Aktifkan systemctl enable docker.socket (dan matikan docker.service saat boot) agar daemon container baru berjalan saat perintah docker pertama kali dipanggil, tidak menahan graphical.target.
• Pakai bootloader ringan: systemd-boot atau Limine dengan timeout singkat (1–2 detik) memangkas jeda pra-kernel dibanding menu bootloader berat sambil tetap menyediakan akses cepat ke snapshot pemulihan.

4. Cara mengukur titik lambat setelah boot

• Jalankan systemd-analyze untuk melihat rincian waktu firmware, loader, kernel, initrd, dan userspace.
• Jalankan systemd-analyze critical-chain graphical.target (atau systemd-analyze plot > boot.svg) untuk menemukan layanan mana yang paling lama menahan tampilan login.
Kalau seluruh lapisan optimasi dari kernel sampai waktu boot ini sudah sesuai keinginanmu, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
