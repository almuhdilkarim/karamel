Di lapisan sesi desktopnya sendiri, fokuskan pada empat hal: firewall berbasis nftables (firewalld atau ufw), rollback snapshot otomatis setiap transaksi pacman (snapper + snap-pac), pasangan xdg-desktop-portal yang tepat untuk Wayland, serta akselerasi video GPU (VA-API/Vulkan) untuk browser dan compositor. Karena kernel linux-radova, zram, sysctl, dan pacman/makepkg sudah beres, keempat bagian ini langsung menjaga sesi grafis tetap aman, mulus, dan mudah dipulihkan jika update Arch bermasalah.

1. Firewall aktif bawaan (pilih satu saja)

• Arch tidak mengaktifkan firewall secara default: Pilih salah satu di ISO—jangan jalankan keduanya bersamaan agar aturan nftables tidak saling bentrok, seperti diingatkan panduan LinuxCapable Firewalld dan ArchWiki Uncomplicated Firewall.
• Untuk distro multi-desktop + VM/container (KVM, Docker/Podman): firewalld lebih cocok karena memakai model zona (misalnya zona public sebagai default dan zona libvirt khusus VM) di atas nftables.
• Untuk aturan sederhana satu antarmuka: ufw (dengan GUI opsional gufw) lebih ringkas:bash
ufw default deny
ufw enable
Use code with caution.

2. Stabilitas rollback otomatis saat update (`snapper` + `snap-pac`)

• Snapshot sebelum dan sesudah pacman: Karena partisi root distromu sudah memakai BTRFS_FS=y, pasang snapper dan snap-pac (lihat snap-pac(8)) agar setiap pacman -Syu, pemasangan paket, atau penghapusan paket otomatis membuat snapshot pre dan post.
• Tetap aman dengan swap: Karena swap distromu memakai /dev/zram0 (bukan swapfile di dalam subvolume root), pembuatan snapshot Btrfs tidak terhambat aturan NOCOW swapfile di ArchWiki Btrfs.
• Pemulihan cepat: Jika pembaruan desktop atau driver GPU merusak sesi grafis, pengguna bisa membalikkan perubahan lewat snapper undochange atau memilih entri snapshot dari menu bootloader (misalnya Limine atau grub-btrfs).

3. Responsivitas & isolasi sesi Wayland (`xdg-desktop-portal`)

• Pasangkan backend compositor dengan portal GTK: Jika distromu memakai Hyprland (selaras dengan komponen userspace Omarchy), pasang xdg-desktop-portal-hyprland bersama xdg-desktop-portal-gtk karena menurut Hyprland Wiki xdg-desktop-portal-hyprland, backend Hyprland menangani screen sharing dan global shortcuts sementara dialog pemilih file ditangani xdg-desktop-portal-gtk.
• Keamanan izin per aplikasi: Melalui xdg-desktop-portal, aplikasi desktop dan browser meminta izin layar atau file lewat D-Bus tanpa harus diberi akses langsung ke seluruh jendela lain seperti pada X11.
• Sinkronisasi environment saat login: Pastikan sesi compositor mengekspor variabel lingkungan ke systemd --user agar portal tidak lambat saat membuka aplikasi pertama kali:bash
dbus-update-activation-environment --systemd --all
Use code with caution.

4. Performa render & pemutaran video desktop

• Aktifkan decode video perangkat keras (VA-API): Sertakan paket driver sesuai GPU pengguna (mesa untuk AMD/Intel generasi lama, intel-media-driver untuk Intel modern, dan libva-nvidia-driver untuk NVIDIA) supaya pemutaran video 4K, Discord, OBS, dan browser tidak membebani CPU saat gaming atau menjalankan AI lokal.
• Jaga efek compositor tetap ringan: Matikan animasi berlapis atau blur ber-radius besar pada profil default compositor agar latensi input mouse/keyboard tetap rendah di layar refresh rate tinggi maupun GPU terintegrasi.
Kalau bagian desktop ini sudah pas, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
