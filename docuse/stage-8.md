Untuk Hyprland terbaru (yang sudah memakai konfigurasi Lua hyprland.lua), fokuskan optimasi pada direct_scanout = 2 (otomatis untuk game fullscreen), allow_tearing = true dengan aturan immediate = true per game, vrr = 2, serta pemisahan variabel lingkungan sesi lewat uwsm alih-alih menaruhnya di file konfigurasi Hyprland. Keempat langkah ini memangkas latensi input saat gaming sekaligus menjaga desktop tetap mulus di berbagai kombinasi GPU AMD, Intel, dan NVIDIA.

1. Latensi rendah & gaming (direct_scanout, vrr, dan tearing)

Masukkan opsi berikut di hyprland.lua (merujuk dokumentasi Tearing - Hyprland Wiki dan Variables - Hyprland Wiki):
lua
hl.config({
  general = {
    allow_tearing = true,
  },
  misc = {
    vrr = 2,
  },
  render = {
    direct_scanout = 2,
  },
})

-- Aktifkan tearing hanya pada game kompetitif tertentu saat fullscreen
hl.window_rule({
  match = { class = "cs2" },
  immediate = true,
})
Use code with caution.
• Kenapa direct_scanout = 2 dan vrr = 2: Nilai 2 mengaktifkan direct scanout otomatis khusus jendela bertipe game dan menyalakan VRR hanya pada aplikasi fullscreen, sehingga desktop harian tidak ikut mengalami kedipan refresh rate atau gangguan grafis.
• Syarat immediate = true: Tearing hanya aktif ketika game berjalan fullscreen dan tidak ada notifikasi, bar, atau overlay lain di monitor yang sama.

2. Pisahkan variabel lingkungan lewat uwsm (bukan di hyprland.lua)

Menurut panduan Hyprland - ArchWiki, kelola sesi dengan uwsm dan pisahkan variabel lingkungan dalam format export KEY=VALUE tanpa komentar:
• ~/.config/uwsm/env (umum untuk semua aplikasi grafis):bash
export MOZ_ENABLE_WAYLAND=1
export QT_QPA_PLATFORM=wayland;xcb
export SDL_VIDEODRIVER=wayland,x11
Use code with caution.
• ~/.config/uwsm/env-hyprland (khusus Hyprland & Aquamarine AQ_*):bash
export AQ_DRM_DEVICES=/dev/dri/card0:/dev/dri/card1
Use code with caution.
Aktifkan baris AQ_DRM_DEVICES hanya pada skrip deteksi multi-GPU/laptop hybrid agar urutan GPU primer tidak tertukar antar boot.
• Catatan khusus GPU NVIDIA: Hindari menyetel GBM_BACKEND=nvidia-drm maupun WLR_NO_HARDWARE_CURSORS=1 (sudah usang di Hyprland modern), dan cukup set LIBVA_DRIVER_NAME=nvidia bila paket libva-nvidia-driver terpasang. Untuk XWAYLAND_NO_GLAMOR=1, pendapat pengguna di Reddit r/hyprland terbelah: opsi ini membantu mengatasi glitch aplikasi XWayland tertentu, tetapi menurunkan performa game secara drastis kecuali dijalankan lewat Gamescope—jadi jangan diaktifkan secara global di ISO.

3. Paket pendamping wajib di ISO

• polkit (atau seatd.service): Wajib tersedia agar Hyprland bisa memperoleh izin perangkat input/DRM saat login tanpa gagal start.
• Validasi otomatis sebelum merilis ISO: Jalankan Hyprland --verify-config di skrip pengujian agar kesalahan sintaks pada profil default hyprland.lua langsung tertangkap sebelum ISO dipublikasikan.
Kalau seluruh lapisan dari kernel sampai Hyprland ini sudah lengkap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml utuh untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
