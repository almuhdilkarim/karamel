Untuk daya tahan baterai tanpa mengorbankan performa saat dicolok listrik, aktifkan driver scaling CPU modern (intel_pstate dan amd_pstate mode active) di radova-ai.myfrag, lalu pilih satu layanan userspace saja—saya rekomendasikan tuned bersama lapisan kompatibilitas tuned-ppd karena otomatis berpindah profil saat adaptor dipasang/dicabut dan tetap mendukung tombol mode daya desktop (seperti powerprofilesctl di bar/panel).

1. Tambahan kernel di radova-ai.myfrag

Tambahkan blok ini di bagian bawah radova-ai.myfrag supaya CPU Intel maupun AMD modern memakai mekanisme Energy Performance Preference (EPP) perangkat keras dan perangkat idle bisa turun ke mode hemat daya:
ini
# 10. Efisiensi daya & baterai (desktop hemat idle + laptop)
CONFIG_X86_INTEL_PSTATE=y
CONFIG_X86_AMD_PSTATE=y
CONFIG_X86_AMD_PSTATE_DEFAULT_MODE=3
CONFIG_CPU_FREQ_GOV_SCHEDUTIL=y
CONFIG_PM_RUNTIME=y
CONFIG_PCIEASPM=y
CONFIG_PCIEASPM_DEFAULT=y
CONFIG_SND_HDA_POWER_SAVE_DEFAULT=1
Use code with caution.
• Kenapa CONFIG_X86_AMD_PSTATE_DEFAULT_MODE=3: Nilai 3 mengaktifkan mode active (EPP), sehingga firmware CPU AMD Ryzen mengatur lonjakan dan penurunan clock jauh lebih cepat serta hemat daya dibanding polling perangkat lunak biasa.
• Aman untuk PC desktop: Pada PC desktop tanpa baterai, profil daya tetap berada di mode seimbang/performa dan PCIEASPM_DEFAULT=y mengikuti pengaturan BIOS/UEFI motherboard agar tidak memicu perangkat PCIe bermasalah.

2. Pilihan layanan manajemen daya di userspace (pilih satu saja)

Menurut panduan CPU frequency scaling - ArchWiki, jangan mengaktifkan dua daemon manajemen daya secara bersamaan karena keduanya akan saling menimpa parameter kernel yang sama: [1] (https://wiki.archlinux.org/title/CPU_frequency_scaling)

Opsi paket	Keunggulan utama	Catatan pemakaian
tuned + tuned-ppd	Profil otomatis deteksi AC/baterai dan kompatibel dengan D-Bus power-profiles-daemon	Pilihan paling fleksibel untuk distro yang dipakai di PC desktop maupun laptop
tlp + tlp-pd	Penghematan baterai agresif bawaan (USB, PCIe, Wi-Fi, audio) dan mendukung API power-profiles-daemon sejak TLP 1.9	Mask systemd-rfkill.service dan systemd-rfkill.socket agar tidak bentrok
power-profiles-daemon	Ringan dan sederhana (power-saver, balanced, performance)	Hanya mengatur knob dasar; tidak sedetail tuned atau tlp

2. Pilihan layanan manajemen daya di userspace (pilih satu saja)Export to Sheets
• Aktivasi tuned di ISO: Pasang paket tuned di packages.x86_64, lalu aktifkan tuned.service dan tuned-ppd.service (bila sebelumnya sempat memasang power-profiles-daemon sebagai dependensi paket lain, lakukan systemctl mask power-profiles-daemon.service). [1] (https://wiki.archlinux.org/title/CPU_frequency_scaling)

3. Cara memeriksa penghematan daya nyata

• Pasang powertop untuk memantau status idle (C-states) yang sebenarnya; seperti disepakati komentator di Reddit r/archlinux, angka frekuensi minimum dari cpupower sering terlihat tinggi (misalnya 1400 MHz pada Ryzen 3500U) padahal inti CPU sebenarnya sudah tidur di idle state. [1] (https://www.reddit.com/r/archlinux/comments/pkrk24/linux_has_very_bad_battery_duration_compared_to/)
Kalau seluruh lapisan dari kernel sampai manajemen baterai ini sudah lengkap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml utuh untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
