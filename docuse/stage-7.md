Pisahkan peran dengan tegas: biarkan iwd hanya menangani autentikasi Wi-Fi (EnableNetworkConfiguration=false) dan serahkan DHCP, routing, serta IPv6PrivacyExtensions ke systemd-networkd, supaya tidak terjadi balapan dua klien DHCP maupun konflik IPv6 di berbagai desktop pengguna.

1. Konfigurasi iwd (airootfs/etc/iwd/main.conf)

ini
[General]
EnableNetworkConfiguration=false
AddressRandomization=network
Use code with caution.
• Tanpa bentrok DHCP: Dengan EnableNetworkConfiguration=false, iwd tidak ikut meminta IP atau menulis rute sendiri (sesuai manual iwd.config(5)).
• Privasi MAC per jaringan: AddressRandomization=network mengacak alamat MAC secara konsisten per SSID, sehingga lebih privat di jaringan publik tanpa membuat router rumah terus menganggap PC sebagai perangkat baru.

2. Profil systemd-networkd untuk kabel dan Wi-Fi

Karena distromu dipasang di banyak motherboard dan adapter berbeda, gunakan pencocokan Type= alih-alih nama antarmuka tetap seperti enp1s0 atau wlp2s0:
• airootfs/etc/systemd/network/20-wired.network:ini
[Match]
Type=ether

[Link]
RequiredForOnline=routable

[Network]
DHCP=yes
IPv6PrivacyExtensions=yes

[DHCPv4]
RouteMetric=100

[IPv6AcceptRA]
RouteMetric=100
Use code with caution.
• airootfs/etc/systemd/network/25-wireless.network:ini
[Match]
Type=wlan

[Link]
RequiredForOnline=routable

[Network]
DHCP=yes
IPv6PrivacyExtensions=yes

[DHCPv4]
RouteMetric=600

[IPv6AcceptRA]
RouteMetric=600
Use code with caution.
• Prioritas otomatis & privasi IPv6: Ketika kabel LAN dan Wi-Fi tersambung bersamaan, RouteMetric=100 otomatis memprioritaskan kabel daripada Wi-Fi (600). Menurut panduan IPv6 ArchWiki, systemd-networkd tidak mengaktifkan IPv6 privacy extensions secara default dan tidak membaca sysctl use_tempaddr, jadi IPv6PrivacyExtensions=yes perlu ditulis langsung di file .network.
• Boot tidak tertahan saat offline: Jika kamu mengaktifkan systemd-networkd-wait-online.service, tambahkan --any pada ExecStart lewat drop-in agar boot desktop tidak menunggu baik LAN maupun Wi-Fi sama-sama online.

3. Pastikan jalur DNS bersih & layanan aktif di ISO

• Jika memakai systemd-resolved: Aktifkan systemd-resolved.service bersama systemd-networkd.service dan iwd.service (sesuai panduan systemd-networkd ArchWiki) supaya DNS dari DHCP dan Router Advertisement otomatis diteruskan.
• Jika memakai resolver lokal lain (misalnya dnsmasq): Tambahkan UseDNS=no di bagian [DHCPv4], [DHCPv6], dan [IPv6AcceptRA] agar systemd-networkd tidak menimpa konfigurasi DNS lokalmu.
Kalau kamu masih ingin mengecek lapisan lain sebelum menulis workflow, saya bisa bahas optimasi kecepatan & keamanan boot (systemd-boot / Limine + UKI) atau langsung menyusun file .github/workflows/build-linux-radova.yml lengkap.
