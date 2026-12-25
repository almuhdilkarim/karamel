Perlu—tambahkan blok pengunci modul ALSA (HDA motherboard, HDMI/DisplayPort GPU, USB DAC/headset, dan snd-hrtimer) serta transport Bluetooth (BT_HCIBTUSB dan BT_RFCOMM) ke radova-ai.myfrag, karena walaupun konfigurasi dasar Arch/linux-tkg umumnya sudah mengaktifkannya, menguncinya sebagai =m memastikan tidak ada simbol audio atau Bluetooth yang ikut terlepas saat kamu mengganti base config di berbagai motherboard desktop dan laptop.

Tambahan blok audio & Bluetooth untuk radova-ai.myfrag

Tempelkan blok ini di bagian bawah radova-ai.myfrag:
ini
# 11. Audio lintas perangkat (HDA motherboard, HDMI/DP, USB DAC, Bluetooth)
CONFIG_SOUND=y
CONFIG_SND=m
CONFIG_SND_HRTIMER=m
CONFIG_SND_SEQUENCER=m
CONFIG_SND_HDA_INTEL=m
CONFIG_SND_HDA_CODEC_REALTEK=m
CONFIG_SND_HDA_CODEC_HDMI=m
CONFIG_SND_HDA_RECONFIG=y
CONFIG_SND_HDA_HWDEP=y
CONFIG_SND_USB_AUDIO=m
CONFIG_SND_SOC=m
CONFIG_SND_SOC_SOF_TOPLEVEL=y
CONFIG_BT=m
CONFIG_BT_RFCOMM=m
CONFIG_BT_HCIBTUSB=m
Use code with caution.

Alasan tiap opsi penting untuk linux-radova

• Timer presisi & MIDI (CONFIG_SND_HRTIMER=m dan CONFIG_SND_SEQUENCER=m): snd-hrtimer menyediakan backend timer resolusi tinggi untuk ALSA dan PipeWire saat memakai quantum rendah, sementara snd-sequencer dibutuhkan aplikasi audio/DAW dan perangkat MIDI.
• Audio motherboard, monitor, & USB DAC (SND_HDA_INTEL, SND_HDA_CODEC_REALTEK, SND_HDA_CODEC_HDMI, SND_USB_AUDIO): Menjamin jack audio 3.5 mm (Realtek dan kompatibel HD-Audio), output audio HDMI/DisplayPort dari GPU, serta DAC/headset USB langsung terbaca di banyak PC desktop.
• Audio laptop/mini-PC modern (CONFIG_SND_SOC_SOF_TOPLEVEL=y): Mengaktifkan kerangka Sound Open Firmware (SOF) yang dipakai DSP audio pada banyak platform Intel dan AMD generasi baru (pastikan paket sof-firmware juga masuk ke packages.x86_64 di ISO).
• Bluetooth audio (CONFIG_BT_HCIBTUSB=m dan CONFIG_BT_RFCOMM=m): Mayoritas dongle Bluetooth USB maupun modul Wi-Fi/Bluetooth M.2 di PC desktop berkomunikasi lewat bus USB (btusb), sehingga codec kualitas tinggi yang sudah kamu atur di WirePlumber (sbc_xq, ldac, aptx_hd, lc3) punya jalur kernel yang selalu siap.
• Catatan kecil soal CONFIG_SND_HDA_POWER_SAVE_DEFAULT=1 dari blok 10 sebelumnya: Pada sebagian DAC/speaker aktif desktop, mematikan daya codec setelah 1 detik idle bisa memicu bunyi pop atau jeda sepersekian detik saat suara baru mulai diputar; bila pengguna desktop mengeluhkannya, ubah nilainya ke 0 untuk profil desktop atau biarkan tuned yang menurunkannya hanya saat memakai baterai.
Kalau seluruh blok kernel 1 sampai 11 ini sudah mantap, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap beserta penggabungan radova-ai.myfrag dan penghapusan sufiks -dirty.
