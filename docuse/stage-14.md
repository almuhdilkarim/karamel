Untuk distro Hyprland milikmu, saya lebih merekomendasikan Ghostty (ejaan resminya dengan dua huruf t) sebagai terminal bawaan, karena sudah tersedia di repositori resmi [extra] Arch Linux, memakai GTK4 native Wayland dengan bawaan siap pakai tanpa konfigurasi panjang, dan tetap mendukung Kitty Graphics Protocol untuk pratinjau gambar di TUI seperti yazi. Pilih kitty bila kamu mengutamakan pemakaian RAM lebih hemat, single-instance startup yang lebih cepat, serta fitur lanjutan seperti kittens, sessions, dan remote control.

Aspek	Ghostty	kitty
Bahasa & UI di Linux	Zig + GTK4 native Wayland	C + Python
Pengalaman bawaan	Siap pakai dengan font JetBrains Mono tertanam & tema bawaan	Lebih banyak opsi di kitty.conf untuk kustomisasi mendalam
Protokol gambar TUI	Mendukung penuh Kitty Graphics Protocol	Protokol asli + ekosistem kittens (icat, diff, SSH)
Sesi & skrip lanjutan	Split dan tab native; belum memiliki fitur sessions seperti kitty	Mendukung sessions, remote control, dan edit scrollback di Neovim
Benchmark Hyprland (RAM & FPS)	174 MB RAM dan 135 FPS (DOOM-fire-zig)	91 MB RAM dan 273 FPS (DOOM-fire-zig)

AI Mode reply for Oke selanjutnya terminal lebih baik mana ghostly atau kittyExport to Sheets

Pertimbangan praktis untuk ISO linux-radova

• Alasan Ghostty nyaman sebagai default desktop: Pengaturan cukup berupa pasangan key = value sederhana di ~/.config/ghostty/config.ghostty (untuk Ghostty 1.2.3 ke atas) yang bisa dimuat ulang langsung lewat Ctrl+Shift+, tanpa menutup jendela, dan paketnya tinggal dimasukkan ke packages.x86_64 sebagai ghostty. [1] (https://ghostty.org/docs/config), [2] (https://ghostty.org/docs/install/binary)
• Alasan kitty unggul bagi power user dan mesin RAM kecil: Pada pengujian independen vizenc/terminal-benchmark di GitHub di Arch Linux dengan Hyprland (konfigurasi bawaan), kitty memakai memori hampir setengahnya (91 MB berbanding 174 MB) dan mencatat frame rate lebih tinggi saat teks atau log build mengalir deras. [1] (https://github.com/moktavizen/terminal-benchmark), [2] (https://grigio.org/which-is-the-best-linux-terminal-alacritty-kitty-ghostty-foot-its-not-easy/)
Kalau pilihan terminal ini sudah mantap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap yang menggabungkan customization.cfg, seluruh blok radova-ai.myfrag, penghapusan sufiks -dirty, dan build paket linux-radova serta linux-radova-headers.
