Untuk distro Arch + Hyprland yang mengutamakan stabilitas, performa, dan pemakaian RAM hemat, saya paling merekomendasikan Firefox (langsung dari repo resmi [extra]), karena pertambahan RAM-nya paling landai saat banyak tab terbuka, tersedia native tanpa AUR, dan mendukung uBlock Origin penuh maupun Multi-Account Containers. Pilih Brave jika kamu lebih memprioritaskan skor JavaScript/rendering berbasis Chromium serta pemblokir iklan bawaan tanpa perlu memasang ekstensi tambahan, atau Chromium murni bila butuh basis Blink paling polos langsung dari repo resmi Arch. [1] (https://www.jitbit.com/alexblog/zen-review-benchmark/), [2] (https://dev.to/weatherclockdash/firefox-vs-chrome-in-2026-an-honest-comparison-for-regular-users-1ci), [3] (https://www.superchargebrowser.com/library/which-browser-uses-least-ram-2026/), [4] (https://commandlinux.com/statistics/best-linux-web-browser/)

Browser	Paket Arch	Engine	Keunggulan utama	Catatan pemakaian
Firefox	firefox ([extra])	Gecko	Pertumbuhan RAM paling hemat saat 30–50 tab aktif	Membatasi proses konten hingga 8 sehingga tab tambahan berbagi proses
Brave	brave-bin (AUR)	Blink	Performa Chromium cepat dengan pemblokir iklan bawaan	Harus dikemas lewat AUR/repo kustom distromu
Chromium	chromium ([extra])	Blink	Kompatibilitas situs/web-app luas langsung dari [extra]	Tiap tab memakai proses renderer terpisah sehingga RAM cepat naik

AI Mode reply for Untuk browser yang stabel, performance Dan low memory footprint saya bisa pakai apaExport to Sheets

Tuning praktis agar Firefox makin ringan & mulus di Hyprland

• Aktifkan tab unloading saat memori mulai penuh: Firefox sudah menyediakan fitur pelepasan tab tidak aktif otomatis ketika tekanan memori tinggi (dapat dipantau dan diuji lewat about:unloads), dan bisa ditambah ekstensi seperti Auto Tab Discard (saran satu komentator di Reddit r/browsers) bila pengguna sering membuka puluhan tab seharian. [1] (https://www.reddit.com/r/browsers/comments/1dulu6o/is_chromium_more_optimized_and_uses_less/), [2] (https://tabgroupvault.com/blog/firefox-vs-chrome-ram-usage-2026)
• Kurangi beban iklan dan skrip berat sejak awal: Memasang uBlock Origin langsung memangkas eksekusi JavaScript dan pemakaian memori per tab tanpa mengubah stabilitas situs. [1] (https://dev.to/weatherclockdash/firefox-vs-chrome-in-2026-an-honest-comparison-for-regular-users-1ci)
• Selaraskan dengan variabel sesi uwsm: Variabel export MOZ_ENABLE_WAYLAND=1 yang sudah kita taruh di ~/.config/uwsm/env memastikan Firefox berjalan native di Wayland sehingga scrolling dan decode video GPU (VA-API) lebih mulus.
Kalau pilihan browser ini sudah pas, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap yang menggabungkan customization.cfg, seluruh blok radova-ai.myfrag, penghapusan sufiks -dirty, dan build paket linux-radova serta linux-radova-headers.
