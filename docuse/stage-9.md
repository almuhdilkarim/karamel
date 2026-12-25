Untuk audio perangkat (DAC/speaker/headphone kabel), aktifkan pergantian sample rate otomatis (default.clock.allowed-rates) agar musik tidak di-resample paksa, lalu untuk Bluetooth aktifkan bluez5.enable-sbc-xq = true dan prioritaskan codec kualitas tinggi (ldac, aptx_hd, aptx, aac, sbc_xq) melalui drop-in WirePlumber 0.5. Karena batas memori realtime (99-radova-audio.conf) sudah disiapkan sebelumnya, dua drop-in ini langsung meningkatkan kejernihan audio kabel maupun nirkabel tanpa menambah beban CPU berarti.

1. Audio perangkat kabel & DAC (airootfs/etc/pipewire/pipewire.conf.d/99-radova-audio.conf)

ini
context.properties = {
  default.clock.allowed-rates = [ 44100 48000 88200 96000 176400 192000 ]
}
Use code with caution.
• Tanpa resampling paksa: Secara default PipeWire hanya memakai 48000 Hz sehingga lagu 44100 Hz (kualitas CD) ikut dikonversi. Menurut PipeWire/Troubleshooting - ArchWiki, mendaftarkan daftar allowed-rates membuat PipeWire otomatis menyesuaikan sample rate ke nilai asli stream selama DAC atau codec motherboard mendukungnya.
• Saat resampling tetap diperlukan: Jika dua aplikasi memutar sample rate berbeda bersamaan, PipeWire memakai algoritma Spa dengan resample.quality = 4 secara default (skala 0 sampai 14 menurut manual pipewire-props(7)). Bila ingin menaikkannya ke 10, taruh stream.properties = { resample.quality = 10 } di /etc/pipewire/client.conf.d/99-radova.conf dan /etc/pipewire/pipewire-pulse.conf.d/99-radova.conf. [1] (https://wiki.archlinux.org/title/PipeWire/Troubleshooting), [2] (https://docs.pipewire.org/page_man_pipewire-props_7.html)

2. Audio Bluetooth (airootfs/etc/wireplumber/wireplumber.conf.d/51-radova-bluetooth.conf)

WirePlumber 0.5 sudah meninggalkan konfigurasi Lua dan memakai format SPA-JSON di wireplumber.conf.d/: [1] (https://bbs.archlinux.org/viewtopic.php?id=300230), [2] (https://wiki.archlinux.org/title/Bluetooth_headset)
ini
monitor.bluez.properties = {
  bluez5.enable-sbc-xq = true
  bluez5.enable-msbc = true
  bluez5.codecs = [ sbc sbc_xq aac ldac aptx aptx_hd aptx_ll lc3 ]
}
Use code with caution.
• Peningkatan langsung di semua headphone Bluetooth: Menurut dokumentasi Bluetooth configuration — WirePlumber, bluez5.enable-sbc-xq = true membuka bitrate tinggi pada codec sbc_xq sehingga headphone yang tidak mendukung LDAC atau aptX tetap terdengar jauh lebih jernih, sementara bluez5.enable-msbc = true meningkatkan kejernihan mikrofon saat panggilan/voice chat. [1] (https://pipewire.pages.freedesktop.org/wireplumber/daemon/configuration/bluetooth.html), [2] (https://julian.pages.freedesktop.org/wireplumber/daemon/configuration/bluetooth.html)
• Paket codec di packages.x86_64: Pastikan pipewire-audio terpasang (satu komentator di Reddit r/linuxaudio mencatat bahwa pustaka plugin codec aptX Bluetooth disediakan oleh paket tersebut). [1] (https://www.reddit.com/r/linuxaudio/comments/1op6439/how_can_the_aptx_bluetooth_codec_be_enabled_on_an/)
• Catatan kompatibilitas headset: Biarkan bluez5.roles pada nilai bawaannya (memakai hfp_hf dan hfp_ag tanpa hsp_ag), karena menurut dokumentasi WirePlumber sebagian headset seperti Sony WH-1000XM3 bermasalah bila hsp_ag dan hfp_ag aktif bersamaan. [1] (https://pipewire.pages.freedesktop.org/wireplumber/daemon/configuration/bluetooth.html)

3. Cara cepat memeriksa hasil setelah boot

• Jalankan pw-top di terminal saat memutar musik atau game untuk melihat sample rate aktif pada tiap perangkat (saran dari satu komentator di EndeavourOS Forum).
• Setelah mengedit konfigurasi di sesi yang sedang berjalan, muat ulang layanan pengguna dengan systemctl --user restart pipewire pipewire-pulse (dicatat oleh satu komentator di Manjaro Linux Forum). [1] (https://forum.endeavouros.com/t/hifi-sound-configuration-for-pipewire/65407), [2] (https://forum.manjaro.org/t/set-resampling-quality-with-pipewire/141082)
Kalau bagian audio ini sudah pas, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap untuk mem-build paket linux-radova dan linux-radova-headers di GitHub Actions.
