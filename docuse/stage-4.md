Lapisan terakhir yang masih kosong adalah parameter boot kernel (cmdline) dan Mandatory Access Control ringan berbasis AppArmor dengan cache profil, karena kernel linux-radova, zram, sysctl, udev, pacman/makepkg, serta sesi desktopnya sudah lengkap. Setelah ini, seluruh tumpukan sistem sudah siap langsung masuk ke pembuatan workflow GitHub Actions.

1. Satukan parameter boot kernel (cmdline)

• Satu baris cmdline yang rapi untuk ISO dan installer: Masukkan parameter berikut pada entri bootloader (systemd-boot, Limine, atau GRUB):```text
zswap.enabled=0 nowatchdog lsm=landlock,lockdown,yama,integrity,apparmor,bpf
*   **Peran tiap parameter:** `zswap.enabled=0` memastikan `zswap` tidak mengompres memori ganda sebelum masuk ke `/dev/zram0`; `nowatchdog` mematikan *hardware watchdog* yang tidak diperlukan di desktop; dan `lsm=...` mengaktifkan `AppArmor` berdampingan dengan `landlock`, `lockdown`, `yama`, serta `bpf` yang sudah terpasang di `radova-ai.myfrag`.

<Header level="###" display="2. Aktifkan AppArmor + cache profil agar boot tetap cepat" />
*   **Tambahan di `radova-ai.myfrag`:** Sesuai panduan [AppArmor ArchWiki](https://wiki.archlinux.org/title/AppArmor "AppArmor - ArchWiki") [1.3.2], pastikan dua simbol ini aktif agar kernel siap memuat profil `AppArmor` (dan kamu bisa menyetel `CONFIG_LSM` langsung bila tidak ingin menulis `lsm=` di bootloader):```ini
CONFIG_SECURITY_APPARMOR=y
CONFIG_AUDIT=y
CONFIG_LSM="landlock,lockdown,yama,integrity,apparmor,bpf"

• Percepat waktu boot: Pasang paket apparmor, aktifkan apparmor.service, lalu aktifkan baris write-cache pada airootfs/etc/apparmor/parser.conf supaya profil dikompilasi ke cache biner di /var/cache/apparmor/ dan tidak memperlambat setiap boot. [1] (https://wiki.archlinux.org/title/AppArmor)

3. Sinkronisasi kunci PGP Arch otomatis

• Biarkan archlinux-keyring-wkd-sync.timer aktif di sistem terpasang: Menurut pacman/Package signing ArchWiki, timer mingguan ini memperbarui tanda tangan kunci pengembang Arch yang sudah dipercaya lewat WKD sehingga pengguna tidak terganggu error marginal trust saat menjalankan pacman -Syu setelah lama tidak update.
• Jangan memblokir proses instalasi live ISO: Pada lingkungan live ISO atau jaringan yang membatasi keyserver, pastikan skrip installer tidak menunggu archlinux-keyring-wkd-sync.service selesai agar instalasi tidak macet. [1] (https://wiki.archlinux.org/title/Pacman/Package_signing)
Semua lapisan dari kernel sampai bootloader sudah lengkap—kalau kamu siap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml utuh untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
