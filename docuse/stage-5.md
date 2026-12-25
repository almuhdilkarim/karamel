Fokuskan optimasi disk berikutnya pada empat hal: menghindari TRIM ganda (discard=async vs fstrim.timer), menyetel nodatacow (chattr +C) khusus folder VM/database/cache berat di Btrfs, menyetel antrean & read-ahead blok lewat udev, serta menyiapkan opsi aman NVMe APST untuk desktop yang SSD-nya suka hilang setelah idle. Karena I/O scheduler (none / mq-deadline / bfq), noatime, dan compress=zstd:1 sudah dibahas sebelumnya, keempat langkah ini langsung menyasar kecepatan baca/tulis acak dan stabilitas SSD lintas merek.

1. Pilih satu mekanisme TRIM saja (hindari dobel)

• Btrfs modern sudah memakai discard=async secara default: Menurut manual btrfs(5), kernel Linux sejak versi 6.2 otomatis mengaktifkan discard=async (mengumpulkan extent kosong dalam potongan besar sebelum dikirim ke SSD/NVMe) apabila perangkat mendukungnya.
• Jangan aktifkan discard=async bersamaan dengan fstrim.timer: Seperti dicatat komentator di Reddit r/btrfs (dengan opini beragam soal mana yang lebih disukai), panduan Arch menyarankan memilih salah satu saja—bila distromu memakai fstrim.timer mingguan (seperti yang disiapkan sebelumnya), tambahkan nodiscard pada opsi mount Btrfs, atau matikan fstrim.timer dan biarkan discard=async bekerja otomatis bagi desktop yang sering dimatikan.
• Opsi mount Btrfs rapi untuk installer: space_cache=v2 dan deteksi ssd sudah menjadi bawaan kernel modern menurut dokumentasi Btrfs Mount Options, jadi baris mount root cukup ringkas:```text
rw,noatime,compress=zstd:1,nodiscard,subvol=/@

<Header level="###" display="2. Matikan Copy-on-Write (`+C`) khusus folder tulis acak berat" />
*   **Jangan pakai `nodatacow` di seluruh partisi root:** Menurut diskusi di [Arch Linux Forums](https://bbs.archlinux.org/viewtopic.php?id=219581 "btrfs mount options Arch Linux Forums"), `nodatacow` ikut mematikan checksum (`nodatasum`) dan kompresi pada file baru, sehingga merugikan keamanan data sistem.
*   **Terapkan per direktori lewat `chattr +C` saat direktori masih kosong:** Untuk workload development dan AI lokal (image VM `/var/lib/libvirt/images` dan database vektor/SQLite lokal yang sering melakukan tulis acak), jalankan `chattr +C` pada folder target sebelum diisi file agar tidak terjadi fragmentasi CoW yang berat:```bash
chattr +C /var/lib/libvirt/images


3. Perbesar *read-ahead* dan `nr_requests` untuk NVMe/SSD lewat `udev`

• Tambahkan ke airootfs/etc/udev/rules.d/60-radova-ioschedulers.rules: Saat memuat file model AI GGUF/safetensors berukuran puluhan GB atau aset game besar secara berurutan, menaikkan read_ahead_kb ke 1024 (1 MiB) dan nr_requests ke 256 membantu aliran baca tetap penuh tanpa membebani CPU:```ini
ACTION=="add|change", SUBSYSTEM=="block", KERNEL=="nvme[0-9]n[0-9]|sd[a-z]*", ATTR{queue/rotational}=="0", ATTR{bdi/read_ahead_kb}="1024", ATTR{queue/nr_requests}="256"

<Header level="###" display="4. Stabilitas NVMe lintas motherboard (APST &amp; `fwupd`)" />
*   **Sertakan paket `fwupd` dan `nvme-cli` di `packages.x86_64`:** Mengikuti panduan [ArchWiki Solid state drive](https://wiki.archlinux.org/title/Solid_state_drive) dan [ArchWiki NVMe](https://wiki.archlinux.org/title/Solid_state_drive/NVMe), keduanya memudahkan pengguna memeriksa kesehatan SMART serta memperbarui firmware SSD langsung dari Linux.
*   **Sediakan profil boot darurat untuk NVMe yang bermasalah dengan hemat daya (`APST`):** Sejumlah SSD NVMe DRAM-less pada desktop/laptop tertentu bisa tiba-tiba menghilang saat masuk *low-power state*; jangan matikan APST secara global di default (karena menaikkan daya idle), cukup sediakan entri boot pemulihan atau catatan installer dengan parameter `nvme_core.default_ps_max_latency_us=0` bila pengguna mengalami drive terputus.

<FollowUp>
Kalau kamu masih ingin menggali lapisan lain sebelum menyusun workflow GitHub Actions, saya bisa bantu bahas optimasi **manajemen daya &amp; termal (`power-profiles-daemon` / `tuned`)** atau **keamanan &amp; kecepatan boot (`systemd-boot` / Limine + UKI)**.
</FollowUp>
