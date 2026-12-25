Tutorial ini merangkum seluruh racikan linux-radova dari awal sampai verifikasi pasca-boot—mulai dari menghilangkan label -dirty dan prefix tkg, menyetel performa ala CachyOS untuk banyak desktop x86_64, menambahkan dukungan AI lokal/Omarchy, gaming (NTSYNC), development, dan hardening ringan KSPP, hingga konfigurasi airootfs/etc/ dan skrip radova-check.

1. Pahami penyebab -dirty dan siapkan struktur repo

• linux-tkg meng-checkout kode sumber kernel ke repo Git aktif (linux-src-git). Saat patch tkg, perubahan customization.cfg, dan fragmen .myfrag diterapkan tanpa commit baru, scripts/setlocalversion menambahkan sufiks -dirty.
• Mengganti nama kernel saja tidak mematikan pemeriksaan Git tersebut, jadi baris printf.*-dirty pada scripts/setlocalversion perlu dinonaktifkan tepat sebelum olddefconfig dijalankan.
• Susun file konfigurasi di dalam repo distromu dengan tata letak berikut:text
linux-tkg-userpatches/
  <versi-kernel>/
    radova-ai.myfrag
airootfs/
  etc/
    modules-load.d/ntsync.conf
    systemd/zram-generator.conf
    systemd/journald.conf.d/99-radova-size.conf
    sysctl.d/99-radova-zram.conf
    sysctl.d/99-radova-userns.conf
    sysctl.d/99-radova-desktop.conf
    udev/rules.d/60-radova-ioschedulers.rules
    security/limits.d/99-radova-audio.conf
  usr/
    local/
      bin/radova-check
Use code with caution.

2. Atur customization.cfg untuk banyak desktop x86_64

1. Buka customization.cfg dan gunakan huruf kecil serta tanda hubung (linux-radova) agar valid untuk PKGBUILD Arch Linux dan uname -r.
2. Pakai _processor_opt="generic" dan _modprobeddb="false" agar ISO bisa booting di CPU desktop tua maupun baru tanpa kehilangan driver GPU, Wi-Fi, atau penyimpanan.
3. Aktifkan scheduler bore, compiler llvm, dan _lto_mode="thin" agar paralel di banyak core serta aman terhadap batas waktu 6 jam GitHub Actions:bash
_distro="Arch"
_custom_pkgbase="linux-radova"
_kernel_localversion="-radova"

# Kompatibilitas lintas desktop x86_64
_processor_opt="generic"
_modprobeddb="false"

# Performa ala CachyOS
_cpusched="bore"
_compiler="llvm"
_lto_mode="thin"
_timer_freq="1000"
_tickless="2"
_default_cpu_gov="schedutil"
_tcp_cong_alg="bbr"
_STRIP="true"
Use code with caution.
4. Pastikan paket linux-radova-headers ikut masuk ke repositori distromu supaya modul DKMS (seperti NVIDIA atau dongle Wi-Fi eksternal) bisa dikompilasi sesuai versi kernel.

3. Simpan fragmen kernel radova-ai.myfrag

Simpan blok berikut sebagai radova-ai.myfrag di dalam folder linux-tkg-userpatches/<versi-kernel>/. Isinya mencakup identitas -radova, tuning responsivitas ala CachyOS (PREEMPT_DYNAMIC, sched-ext, MGLRU), GPU lintas vendor dan NPU/AI lokal (sejalan dengan kebutuhan userspace Omarchy seperti Ollama, LM Studio, dan sandbox agent), driver penyimpanan built-in, hardening ringan rekomendasi KSPP (tanpa patch penuh linux-hardened, INIT_ON_FREE_DEFAULT_ON, PAGE_POISONING, DEBUG_VIRTUAL, slab_nomerge, nosmt, atau plugin GCC), gaming (NTSYNC dan HID/controller), io_uring, serta perkakas development (OverlayFS, KVM, VFIO, DEBUG_INFO_BTF):
ini
# ==============================================================================
# radova-ai.myfrag
# Target: linux-radova (multi-desktop x86_64, performa CachyOS, AI Omarchy,
#         hardening ringan KSPP, gaming NTSYNC, I/O cepat, & development)
# ==============================================================================

# 1. Identitas kernel tanpa prefix tkg
CONFIG_LOCALVERSION="-radova"
# CONFIG_LOCALVERSION_AUTO is not set

# 2. Responsivitas & scheduler ala CachyOS
CONFIG_PREEMPT=y
CONFIG_PREEMPT_DYNAMIC=y
CONFIG_SCHED_CLASS_EXT=y
CONFIG_BPF_SYSCALL=y
CONFIG_BPF_JIT=y
CONFIG_TRANSPARENT_HUGEPAGE=y
CONFIG_TRANSPARENT_HUGEPAGE_MADVISE=y
CONFIG_LRU_GEN=y
CONFIG_LRU_GEN_ENABLED=y

# 3. Dukungan GPU lintas vendor (desktop campuran + AI lokal ROCm/Xe/NPU)
CONFIG_DRM_AMDGPU=m
CONFIG_HSA_AMD=y
CONFIG_HSA_AMD_SVM=y
CONFIG_DRM_I915=m
CONFIG_DRM_XE=m
CONFIG_DRM_NOUVEAU=m
CONFIG_DRM_SIMPLEDRM=y
CONFIG_DRM_ACCEL=y
CONFIG_DRM_ACCEL_IVPU=m
CONFIG_HMM_MIRROR=y
CONFIG_ZONE_DEVICE=y
CONFIG_DEVICE_PRIVATE=y

# 4. Penyimpanan & filesystem umum di banyak desktop
CONFIG_BLK_DEV_NVME=y
CONFIG_SATA_AHCI=y
CONFIG_BTRFS_FS=y
CONFIG_EXT4_FS=y
CONFIG_ZRAM=m
CONFIG_CRYPTO_ZSTD=y
CONFIG_ZRAM_BACKEND_ZSTD=y

# 5. Diagnostik crash & sandbox harness agent Omarchy
CONFIG_COREDUMP=y
CONFIG_ELF_CORE=y
CONFIG_USER_NS=y
CONFIG_CGROUPS=y
CONFIG_MEMCG=y

# 6. Hardening ringan rekomendasi KSPP (overhead rendah)
CONFIG_STRICT_KERNEL_RWX=y
CONFIG_STRICT_MODULE_RWX=y
CONFIG_SLAB_FREELIST_HARDENED=y
CONFIG_SLAB_FREELIST_RANDOM=y
CONFIG_SHUFFLE_PAGE_ALLOCATOR=y
CONFIG_HARDENED_USERCOPY=y
CONFIG_RANDOMIZE_KSTACK_OFFSET_DEFAULT=y
CONFIG_INIT_ON_ALLOC_DEFAULT_ON=y
# CONFIG_INIT_ON_FREE_DEFAULT_ON is not set
CONFIG_CFI_CLANG=y
CONFIG_SHADOW_CALL_STACK=y
CONFIG_SECURITY_YAMA=y
CONFIG_SECURITY_LANDLOCK=y
CONFIG_SECURITY_LOCKDOWN_LSM=y
CONFIG_LOCK_DOWN_KERNEL_FORCE_NONE=y
CONFIG_BPF_UNPRIV_DEFAULT_OFF=y
# CONFIG_X86_VSYSCALL_EMULATION is not set
# CONFIG_KEXEC is not set
# CONFIG_KEXEC_FILE is not set

# 7. Gaming modern (Proton/Wine NTSYNC, controller, audio USB latensi rendah)
CONFIG_NTSYNC=m
CONFIG_FUTEX=y
CONFIG_FUTEX_PI=y
CONFIG_HIDRAW=y
CONFIG_UHID=y
CONFIG_USB_HIDDEV=y
CONFIG_JOYSTICK_XPAD=m
CONFIG_HID_SONY=m
CONFIG_HID_PLAYSTATION=m
CONFIG_HID_NINTENDO=m

# 8. AI lokal & I/O cepat (streaming bobot model LLM & dataset besar)
CONFIG_IO_URING=y
CONFIG_FUSE_FS=m
CONFIG_SQUASHFS=m
CONFIG_SQUASHFS_ZSTD=y

# 9. Development (Docker/Podman/Distrobox, KVM/QEMU, GPU passthrough, debugging)
CONFIG_OVERLAY_FS=m
CONFIG_BRIDGE=m
CONFIG_VETH=m
CONFIG_NETFILTER=y
CONFIG_NF_TABLES=m
CONFIG_VIRTUALIZATION=y
CONFIG_KVM=m
CONFIG_KVM_INTEL=m
CONFIG_KVM_AMD=m
CONFIG_VFIO=m
CONFIG_VFIO_PCI=m
CONFIG_PERF_EVENTS=y
CONFIG_DEBUG_INFO_BTF=y
CONFIG_IKCONFIG=y
CONFIG_IKCONFIG_PROC=y
Use code with caution.

4. Siapkan perintah penyesuaian PKGBUILD sebelum makepkg

Sebelum masuk ke penyusunan file YAML workflow pada tahap berikutnya, perintah inti yang akan dijalankan tepat sebelum makepkg adalah:
bash
sed -i 's/^_custom_pkgbase=.*/_custom_pkgbase="linux-radova"/' customization.cfg
sed -i 's/^_kernel_localversion=.*/_kernel_localversion="-radova"/' customization.cfg
sed -i 's/^_processor_opt=.*/_processor_opt="generic"/' customization.cfg
sed -i 's/^_modprobeddb=.*/_modprobeddb="false"/' customization.cfg
sed -i 's/^_cpusched=.*/_cpusched="bore"/' customization.cfg
sed -i 's/^_compiler=.*/_compiler="llvm"/' customization.cfg
sed -i 's/^_lto_mode=.*/_lto_mode="thin"/' customization.cfg
sed -i 's/^_timer_freq=.*/_timer_freq="1000"/' customization.cfg
sed -i '/olddefconfig/i \  sed -i "s/printf.*-dirty/true/" scripts/setlocalversion' PKGBUILD
Use code with caution.

5. Buat file konfigurasi userspace di airootfs/etc/

1. Muat modul ntsync otomatis di airootfs/etc/modules-load.d/ntsync.conf:ini
ntsync
Use code with caution.
2. Konfigurasikan zram0 di airootfs/etc/systemd/zram-generator.conf (tambahkan juga zswap.enabled=0 pada parameter boot agar tidak terjadi kompresi ganda):ini
[zram0]
zram-size = min(ram / 2, 16384)
compression-algorithm = zstd
swap-priority = 100
fs-type = swap
Use code with caution.
3. Atur sysctl untuk zram di airootfs/etc/sysctl.d/99-radova-zram.conf:ini
vm.swappiness = 180
vm.watermark_boost_factor = 0
vm.watermark_scale_factor = 125
vm.page-cluster = 0
Use code with caution.
4. Atur batas user_namespaces di airootfs/etc/sysctl.d/99-radova-userns.conf:ini
user.max_user_namespaces = 16384
Use code with caution.
5. Atur sysctl gaming dan development di airootfs/etc/sysctl.d/99-radova-desktop.conf:ini
vm.max_map_count = 2147483642
kernel.split_lock_mitigate = 0

fs.inotify.max_user_watches = 524288
fs.inotify.max_user_instances = 1024
Use code with caution.
6. Atur I/O scheduler otomatis per jenis drive di airootfs/etc/udev/rules.d/60-radova-ioschedulers.rules:ini
ACTION=="add|change", SUBSYSTEM=="block", KERNEL=="nvme[0-9]*n[0-9]*", ATTR{queue/rotational}=="0", ATTR{queue/scheduler}="none"
ACTION=="add|change", SUBSYSTEM=="block", KERNEL=="sd[a-z]*|mmcblk[0-9]*", ATTR{queue/rotational}=="0", ATTR{queue/scheduler}="mq-deadline"
ACTION=="add|change", SUBSYSTEM=="block", KERNEL=="sd[a-z]*", ATTR{queue/rotational}=="1", ATTR{queue/scheduler}="bfq"
Use code with caution.
7. Atur batas memori audio realtime PipeWire di airootfs/etc/security/limits.d/99-radova-audio.conf:ini
@realtime - rtprio 98
@realtime - memlock unlimited
Use code with caution.
8. Batasi ukuran log journald di airootfs/etc/systemd/journald.conf.d/99-radova-size.conf:ini
[Journal]
SystemMaxUse=256M
RuntimeMaxUse=64M
Use code with caution.

6. Lengkapi paket, layanan, dan opsi mount ISO

1. Tambahkan paket zram-generator, ananicy-cpp, scx-scheds, scx-tools, dan realtime-privileges ke packages.x86_64 (serta komponen userspace Omarchy seperti Hyprland, Ollama, LM Studio, dan OpenCode bila ingin langsung disertakan).
2. Aktifkan ananicy-cpp.service dan fstrim.timer secara bawaan; jangan mengaktifkan gamemode bersamaan dengan ananicy-cpp agar tidak saling berebut nilai nice.
3. Masukkan pengguna desktop ke grup realtime untuk PipeWire.
4. Pada /etc/fstab (atau skrip installer), tambahkan opsi mount noatime, serta compress=zstd:1 khusus partisi Btrfs.

7. Pasang dan jalankan skrip verifikasi radova-check

1. Simpan skrip berikut di airootfs/usr/local/bin/radova-check:bash
#!/usr/bin/env bash
set -uo pipefail

failures=0

pass() {
  printf '[PASS] %s\n' "$1"
}

warn() {
  printf '[WARN] %s\n' "$1"
}

fail() {
  printf '[FAIL] %s\n' "$1"
  failures=$((failures + 1))
}

check_sysctl() {
  local key="$1"
  local expected="$2"
  local actual

  if ! actual="$(sysctl -n "$key" 2>/dev/null)"; then
    fail "sysctl $key tidak ditemukan"
    return
  fi

  if [[ "$actual" == "$expected" ]]; then
    pass "sysctl $key = $actual"
  else
    fail "sysctl $key = $actual (diharapkan: $expected)"
  fi
}

active_scheduler() {
  local sched_file="$1"
  local raw
  raw="$(< "$sched_file")"
  if [[ "$raw" =~ \[([^]]+)\] ]]; then
    printf '%s\n' "${BASH_REMATCH[1]}"
  else
    printf '%s\n' "$raw"
  fi
}

echo "=== Pemeriksaan Pasca-Boot linux-radova ==="

krel="$(uname -r)"
if [[ "$krel" == *-radova ]] && [[ "$krel" != *tkg* ]] && [[ "$krel" != *-dirty* ]]; then
  pass "uname -r = $krel"
else
  fail "uname -r = $krel (diharapkan berakhiran -radova tanpa tkg/-dirty)"
fi

if [[ -c /dev/ntsync ]]; then
  pass "/dev/ntsync aktif sebagai character device"
else
  fail "/dev/ntsync tidak tersedia (cek /etc/modules-load.d/ntsync.conf)"
fi

if command -v zramctl >/dev/null 2>&1; then
  zram_line="$(zramctl --noheadings --output NAME,ALGORITHM,DISKSIZE /dev/zram0 2>/dev/null || true)"
  if [[ -n "$zram_line" ]] && [[ "$zram_line" == *zstd* ]]; then
    pass "zramctl: $zram_line"
  else
    fail "zram0 belum aktif atau tidak memakai zstd (output: ${zram_line:-kosong})"
  fi
else
  fail "perintah zramctl tidak ditemukan (pasang util-linux)"
fi

check_sysctl "vm.swappiness" "180"
check_sysctl "vm.watermark_boost_factor" "0"
check_sysctl "vm.watermark_scale_factor" "125"
check_sysctl "vm.page-cluster" "0"
check_sysctl "user.max_user_namespaces" "16384"
check_sysctl "vm.max_map_count" "2147483642"
check_sysctl "kernel.split_lock_mitigate" "0"
check_sysctl "fs.inotify.max_user_watches" "524288"
check_sysctl "fs.inotify.max_user_instances" "1024"

if [[ -r /sys/module/zswap/parameters/enabled ]]; then
  zswap_state="$(< /sys/module/zswap/parameters/enabled)"
  if [[ "$zswap_state" == "N" ]]; then
    pass "zswap nonaktif (enabled=N)"
  else
    fail "zswap masih aktif (enabled=$zswap_state; tambahkan zswap.enabled=0 di bootloader)"
  fi
fi

found_block=0
for dev_path in /sys/block/nvme*n* /sys/block/sd* /sys/block/mmcblk*; do
  [[ -r "$dev_path/queue/scheduler" && -r "$dev_path/queue/rotational" ]] || continue
  found_block=1
  dev_name="${dev_path##*/}"
  rot="$(< "$dev_path/queue/rotational")"
  cur="$(active_scheduler "$dev_path/queue/scheduler")"

  if [[ "$dev_name" == nvme* ]]; then
    expected="none"
  elif [[ "$rot" == "0" ]]; then
    expected="mq-deadline"
  else
    expected="bfq"
  fi

  if [[ "$cur" == "$expected" ]]; then
    pass "I/O scheduler $dev_name = $cur"
  else
    fail "I/O scheduler $dev_name = $cur (diharapkan: $expected)"
  fi
done
if [[ "$found_block" -eq 0 ]]; then
  warn "tidak ada perangkat blok nvme/sd/mmcblk terdeteksi"
fi

if command -v systemctl >/dev/null 2>&1; then
  if systemctl is-active --quiet ananicy-cpp.service; then
    pass "ananicy-cpp.service aktif"
  else
    fail "ananicy-cpp.service tidak aktif"
  fi
else
  warn "systemctl tidak tersedia untuk memeriksa ananicy-cpp.service"
fi

if command -v scxctl >/dev/null 2>&1; then
  scx_out="$(scxctl get 2>&1 | tr '\n' ' ' | sed 's/[[:space:]]\+$//')"
  if [[ -n "$scx_out" ]]; then
    pass "scxctl tersedia ($scx_out)"
  else
    pass "scxctl tersedia (scheduler default BORE aktif)"
  fi
else
  fail "perintah scxctl tidak ditemukan (pasang scx-tools dan scx-scheds)"
fi

echo "=== Selesai: $failures kegagalan ==="
exit $((failures > 0 ? 1 : 0))
Use code with caution.
2. Beri izin eksekusi dengan chmod +x airootfs/usr/local/bin/radova-check, lalu jalankan radova-check di terminal setelah booting dengan linux-radova.
Kalau sudah siap lanjut ke tahap workflow, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml lengkap berdasarkan langkah di atas.
