Tambahkan systemd-oomd (penjaga anti-freeze saat RAM penuh), pasangan qdisc fq + buffer jaringan untuk _tcp_cong_alg="bbr" yang sudah aktif, serta sysctl hardening runtime (ASLR penuh, kptr_restrict, ptrace_scope, dan proteksi jaringan)—empat lapisan ini menutup celah stabilitas, keamanan, dan responsivitas tanpa menambah beban CPU pada build linux-radova.

1. Stabilitas & responsivitas saat RAM penuh (systemd-oomd)

Ketika pengguna memuat model AI besar, membuka puluhan tab browser, dan menjalankan compile atau game sekaligus, kernel OOM killer bawaan sering terlambat bertindak sehingga desktop membeku total. Aktifkan systemd-oomd.service bawaan systemd di ISO lalu tambahkan drop-in airootfs/etc/systemd/oomd.conf.d/99-radova.conf (merujuk manual oomd.conf(5)): [1] (https://wiki.archlinux.org/title/Improving_performance)
ini
[OOM]
DefaultMemoryPressureLimit=50%
DefaultMemoryPressureDurationSec=20s
Use code with caution.
• Alasan lebih responsif dari default: Batas bawaan systemd-oomd adalah 60% selama 30 detik. Menurunkannya ke 50% dan 20s membuat proses yang memakan RAM berlebihan dihentikan lebih cepat sebelum desktop macet, sambil tetap memberi ruang napas bagi lonjakan alokasi sesaat. [1] (https://man.archlinux.org/man/oomd.conf.5.en)

2. Performa & latensi jaringan (fq pacing untuk BBR + buffer soket)

Karena customization.cfg kamu sudah memakai _tcp_cong_alg="bbr", kode sumber BBR di kernel Linux memang mengharuskan fq (fair queueing dengan pacing) agar kendali laju paketnya bekerja optimal. Simpan di airootfs/etc/sysctl.d/99-radova-network.conf (mengacu pada ArchWiki sysctl): [1] (https://wiki.archlinux.org/title/Talk:Sysctl)
ini
net.core.default_qdisc = fq
net.core.netdev_max_backlog = 16384
net.core.somaxconn = 8192
net.core.rmem_max = 16777216
net.core.wmem_max = 16777216
Use code with caution.
• Dampak langsung: Antrean paket fq menjaga ping game tetap stabil saat ada unduhan besar (seperti bobot model AI atau update Steam), sedangkan batas buffer 16777216 byte (16 MiB) dan somaxconn = 8192 membantu koneksi cepat serta server lokal. [1] (https://wiki.archlinux.org/title/Sysctl), [2] (https://wiki.archlinux.org/title/Talk:Sysctl)

3. Keamanan runtime tanpa overhead CPU (sysctl hardening)

Simpan di airootfs/etc/sysctl.d/99-radova-security.conf (merujuk panduan Security ArchWiki dan sysctl hardening):
ini
kernel.kptr_restrict = 2
kernel.yama.ptrace_scope = 1
vm.mmap_rnd_bits = 32
vm.mmap_rnd_compat_bits = 16
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
Use code with caution.
• Nol beban performa: Mengacak entropi ASLR proses 64-bit (32 bit) dan 32-bit (16 bit) menyamai tingkat pengacakan linux-hardened tanpa biaya per-operasi CPU, sementara ptrace_scope = 1 membatasi proses asing mengintip memori aplikasi lain tanpa mengganggu debugger pada proses anak. [1] (https://wiki.archlinux.org/title/Security)

4. Distribusi interrupt perangkat keras (irqbalance)

• Aktifkan irqbalance.service di ISO: Menurut Improving performance, layanan ini membagi beban interrupt kartu jaringan, NVMe, dan USB ke banyak core CPU sehingga satu core tidak kewalahan saat bermain game sambil melakukan streaming atau transfer data berat.
Kalau seluruh tuning ini sudah pas, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap agar build linux-radova siap dijalankan di GitHub Actions.
