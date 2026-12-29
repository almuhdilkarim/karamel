Untuk **Arch Linux** (kernel custom harian seperti **Radova Linux** dengan **BORE** dan **Waydroid/Binder**, tanpa kebutuhan *kernel crash dump* atau *KGDB* harian), blok debug dan tracing tersebut paling tepat diturunkan ke profil **ringan-namun-fungsional**—mempertahankan BTF/BPF yang dibutuhkan tooling modern, sambil mematikan *overhead* compile dan *boot delay*.

### Tabel Nilai Optimasi (Rekomendasi Harian / Desktop Arch)

| Opsi Kconfig | Nilai Kamu | Rekomendasi | Alasan Singkat |
| --- | --- | --- | --- |
| `CONFIG_DEBUG_INFO` | `y` | `y` *(atau `n` jika build sangat sempit)* | Wajib ada jika `DEBUG_INFO_BTF=y`; matikan hanya jika ingin memangkas waktu/disk build agresif. |
| `CONFIG_DEBUG_INFO_DWARF5` | `y` | `y` | Format DWARF5 lebih ringkas dari DWARF4 saat `DEBUG_INFO=y`. |
| `CONFIG_DEBUG_INFO_BTF` | `y` | `y` | Diperlukan untuk eBPF CO-RE, `bpftool`, dan observability modern. |
| `CONFIG_DEBUG_INFO_BTF_MODULES` | `y` | `is not set` | Mengurangi waktu linking modul & ukuran artefak. |
| `CONFIG_GDB_SCRIPTS` | `y` | `is not set` | Tidak diperlukan untuk penggunaan harian. |
| `CONFIG_FTRACE` | `y` | `y` | Fondasi tracing; tetap aman disimpan. |
| `CONFIG_FUNCTION_TRACER` | `y` | `is not set` | Mengurangi *overhead* pemanggilan fungsi saat tidak aktif tracing. |
| `CONFIG_FUNCTION_GRAPH_TRACER` | `y` | `is not set` | Menurunkan *latency* trace graph. |
| `CONFIG_DYNAMIC_FTRACE` | `y` | `y` | Memungkinkan *tracepoint* dinamis tanpa biaya penuh *function tracer*. |
| `CONFIG_KPROBE_EVENTS` | `y` | `y` | Berguna untuk diagnostik/BPF probe insidental. |
| `CONFIG_UPROBE_EVENTS` | `y` | `is not set` | Matikan bila tidak memakai userspace probing rutin. |
| `CONFIG_BPF_EVENTS` | `y` | `y` | Pertahankan untuk kompatibilitas BPF/telemetry. |
| `CONFIG_KFENCE` | `y` | `is not set` | Menghemat memori & pemeriksaan alokasi harian. |
| `CONFIG_SLUB_DEBUG` | `y` | `is not set` | Menghindari *fastpath* SLUB melambat. |
| `CONFIG_DEBUG_VM` | `y` | `is not set` | Menghilangkan validasi VM berat di *runtime*. |
| `CONFIG_DEBUG_PREEMPT` | `y` | `is not set` | Penting untuk konsistensi *latency* BORE/desktop. |
| `CONFIG_LOCKUP_DETECTOR` | `y` | `is not set` | Mengurangi *timer/watchdog overhead* harian. |
| `CONFIG_PANIC_ON_OOPS` | `y` | `is not set` | Mencegah sistem langsung *reboot/panic* pada *oops* ringan. |
| `CONFIG_BOOT_PRINTK_DELAY` | `y` | `is not set` | Menghilangkan jeda artifisial saat *boot*. |

### Fragment Siap Pakai (`debug-opt.config`)

```ini
CONFIG_DEBUG_INFO=y
CONFIG_DEBUG_INFO_DWARF5=y
CONFIG_DEBUG_INFO_BTF=y
# CONFIG_DEBUG_INFO_BTF_MODULES is not set
# CONFIG_GDB_SCRIPTS is not set

CONFIG_FTRACE=y
# CONFIG_FUNCTION_TRACER is not set
# CONFIG_FUNCTION_GRAPH_TRACER is not set
CONFIG_DYNAMIC_FTRACE=y
CONFIG_KPROBE_EVENTS=y
# CONFIG_UPROBE_EVENTS is not set
CONFIG_BPF_EVENTS=y

# CONFIG_KFENCE is not set
# CONFIG_SLUB_DEBUG is not set
# CONFIG_DEBUG_VM is not set
# CONFIG_DEBUG_PREEMPT is not set
# CONFIG_LOCKUP_DETECTOR is not set
# CONFIG_PANIC_ON_OOPS is not set
# CONFIG_BOOT_PRINTK_DELAY is not set

```

### Langkah Penerapan & Verifikasi

1. **Terapkan fragment ke .config:** Di direktori source kernel.
```bash
scripts/kconfig/merge_config.sh -m .config debug-opt.config
make olddefconfig

```

*Verification:* Jalankan `grep -E 'CONFIG_BOOT_PRINTK_DELAY|CONFIG_PANIC_ON_OOPS|CONFIG_DEBUG_INFO_BTF=' .config` dan pastikan `BOOT_PRINTK_DELAY` serta `PANIC_ON_OOPS` tidak aktif (`is not set` atau tidak ada), sedangkan `BTF=y`.


2. **Pastikan pahole tersedia saat build:** Cek dependensi BTF.
```bash
command -v pahole && pahole --version

```

*Verification:* `pahole` terdeteksi di `PATH` sehingga tahap `BTF` pada `make` tidak gagal.