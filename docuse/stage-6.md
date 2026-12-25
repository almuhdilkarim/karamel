Untuk distro desktop yang sudah memakai systemd-networkd dan iwd, saya lebih merekomendasikan systemd-resolved karena langsung terintegrasi tanpa konfigurasi manual saat pindah jaringan Wi-Fi, mendukung DNS-over-TLS (DNSOverTLS) serta DNSSEC bawaan, dan memisahkan DNS per antarmuka (misalnya saat VPN atau container aktif). Pilih dnsmasq hanya jika kamu memang butuh fitur khusus seperti aturan domain kustom (address=/.../) untuk development lokal atau layanan DHCP/TFTP ringan.

Perbandingan praktis di desktop


Aspek	systemd-resolved	dnsmasq
Integrasi systemd-networkd + iwd	Otomatis menerima DNS dari DHCP & IPv6 RA	Perlu set UseDNS=no di .network dan konfigurasi manual
DNS terenkripsi (DoT)	Bawaan (DNSOverTLS=opportunistic / yes)	Tidak bawaan (perlu proxy tambahan seperti stubby/dnscrypt-proxy)
DNS per antarmuka / VPN	Bawaan (split DNS per link)	Terbatas tanpa skrip tambahan
Aturan domain lokal (.test, wildcard)	Terbatas	Sangat fleksibel (address=/lokal.test/127.0.0.1)
Permukaan serangan & isolasi	Berjalan dengan sandbox unit systemd & systemd-resolve	Proses tunggal ringan; lebih sederhana tetapi fitur isolasi bawaan lebih sedikit

Perbandingan praktis di desktopExport to Sheets

Rekomendasi konfigurasi systemd-resolved untuk ISO linux-radova

Simpan drop-in di airootfs/etc/systemd/resolved.conf.d/99-radova.conf dan arahkan /etc/resolv.conf sebagai symlink ke /run/systemd/resolve/stub-resolv.conf (sesuai panduan systemd-resolved ArchWiki):
ini
[Resolve]
DNSOverTLS=opportunistic
DNSSEC=allow-downgrade
Cache=yes
LLMNR=no
MulticastDNS=resolve
Use code with caution.
• Aman untuk banyak jaringan desktop: DNSOverTLS=opportunistic dan DNSSEC=allow-downgrade mengenkripsi serta memvalidasi DNS jika server mendukungnya, namun tidak membuat pengguna gagal membuka halaman login captive portal Wi-Fi publik atau router rumah lama.
• Tutup permukaan serangan yang jarang dipakai: LLMNR=no mematikan protokol resolusi nama lokal lama yang rawan spoofing di jaringan LAN bersama.
Kalau pilihan DNS ini sudah pas, saya bisa:
• Lanjut bahas optimasi kecepatan & keamanan boot (systemd-boot / Limine + UKI)
• Langsung susun file .github/workflows/build-linux-radova.yml lengkap dengan semua pengaturan yang sudah kita bahas
