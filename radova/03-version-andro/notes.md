# Relase note:
- upstream using vanila linux
- bore scheduler support
- waydroid support

# add Rust kernel toolchain packages to action 
rust rust-bindgen rust-src

final packages
pacman -Syu --noconfirm --needed base-devel clang lld llvm bc libelf pahole tar xz zstd git rust rust-bindgen rust-src

# enable config
CONFIG_RUST=y
CONFIG_ANDROID_BINDER_IPC_RUST=y
CONFIG_ANDROID_BINDERFS=y
CONFIG_ANDROID_BINDER_DEVICES=""
CONFIG_MEMFD_CREATE=y
CONFIG_PSI=y

# disable config

```
# CONFIG_GCC_PLUGINS is not set
# CONFIG_GCC_PLUGIN_LATENT_ENTROPY is not set
```

1. Sinkronisasi Dependensi (linux-radova_2.yml & PKGBUILD)

Di workflow kamu sudah ada rust rust-bindgen rust-src, tetapi di PKGBUILD daftar makedepends belum menyertakan ketiganya—padahal makepkg -s mengecek makedepends dari PKGBUILD. Selain itu, di PKGBUILD kamu ada clang / llvm yang tidak terpakai jika build tetap memakai GCC (CONFIG_CC_IS_GCC=y), sementara bindgen membutuhkan libclang (sudah ditarik oleh rust-bindgen).

Tambahkan ke makedepends di PKGBUILD:
Code snippet
```
makedepends=(
	bc
	binutils
	clang
	cpio
	gettext
	glibc
	libelf
	libgcc
	llvm
	openssl
	pahole
	perl
	python
	rust
	rust-bindgen
	rust-src
	tar
	xxhash
	xz
	zlib
	zstd
)
```
(Catatan: di Arch Linux paketnya rust-bindgen; hindari memasang bindgen ganda jika tidak perlu, cukup rust-bindgen.)


To build and run Waydroid on Arch Linux with Linux Kernel 7.4, configure your kernel build dependencies and linux-tkg / PKGBUILD settings to support the Rust Binder driver, then install Waydroid from the official extra repository. [1] (https://bbs.archlinux.org/viewtopic.php?id=303763), [2] (https://waydroid.org/guides/waydroid-arch-linux/)

1. Kernel Build Configuration (linux-tkg / PKGBUILD)

• Build Dependencies (makedepends): Ensure your build environment (local or CI container) installs the Rust kernel toolchain packages before running makepkg:bash
sudo pacman -S --needed rust rust-bindgen rust-src
Use code with caution.
(If using a custom PKGBUILD, add rust, rust-bindgen, and rust-src to the makedepends array.)
• linux-tkg customization.cfg: Make sure Rust is not disabled in your config (_rust_disable="false"), and append the Binder options to your custom kernel config fragment (linux-tkg-userpatches or custom .cfg):ini
version 1
```
CONFIG_RUST=y
CONFIG_ANDROID_BINDER_IPC_RUST=y
CONFIG_ANDROID_BINDERFS=y
CONFIG_ANDROID_BINDER_DEVICES=""
CONFIG_MEMFD_CREATE=y
CONFIG_PSI=y
```

version 2
```
CONFIG_RUST=y
CONFIG_MMU=y
CONFIG_NET=y
CONFIG_ANDROID_BINDER_IPC_RUST=y
CONFIG_ANDROID_BINDER_DEVICES="binder,hwbinder,vndbinder"
CONFIG_MEMFD_CREATE=y
CONFIG_PSI=y
```


Use code with caution.
• Note on binder_linux-dkms: Do not install binder_linux-dkms from the AUR on Kernel 7.4; out-of-tree C binder DKMS modules fail to build against 7.4's removed C binder headers, and built-in CONFIG_ANDROID_BINDER_IPC_RUST=y replaces it completely. [1] (https://github.com/frogging-family/linux-tkg), [2] (https://bbs.archlinux.org/viewtopic.php?id=303763)

2. Install & Initialize Waydroid on Arch

Once booted into your 7.4 kernel, install Waydroid from the official Arch extra repository (no AUR helper needed for the base package): [1] (https://waydroid.org/guides/waydroid-arch-linux/)
bash
# 1. Install Waydroid
sudo pacman -S waydroid

# 2. Initialize Android images (choose vanilla or GAPPS)
sudo waydroid init -s GAPPS
# Or for vanilla without Google services:
# sudo waydroid init

# 3. Enable and start the container daemon
sudo systemctl enable --now waydroid-container
Use code with caution.

3. Arch-Specific Post-Install Fixes

• Firewall (ufw / firewalld / nftables): If Waydroid has no internet access, allow traffic and forwarding on the waydroid0 interface:bash
# If using ufw:
sudo ufw allow 53
sudo ufw allow 67
sudo ufw default allow FORWARD
Use code with caution.
• Docker Conflict: If you have Docker installed on Arch, Docker sets iptables FORWARD policy to DROP, breaking Waydroid networking. Add "iptables": false or allow forwarding for waydroid0.
• ARM Translation & Extras: Install waydroid-helper (via AUR/Chaotic-AUR) or run waydroid-script-git to add libndk (recommended for AMD CPUs) or libhoudini (recommended for Intel CPUs): [1] (https://wiki.archlinux.org/title/Waydroid), [2] (https://forum.garudalinux.org/t/the-ultimate-guide-to-running-android-apps-on-arch-linux-with-waydroid-works-on-any-distro/15902), [3] (https://waydroid.org/guides/waydroid-arch-linux/)
bash
yay -S waydroid-script-git
sudo waydroid-extras install libndk   # AMD
# sudo waydroid-extras install libhoudini # Intel
Use code with caution.
Would you like:
A GitHub Actions PKGBUILD / linux-tkg snippet that injects these Rust Binder flags automatically during CI buildsInstructions for Google Play certification (android_id registration) so Play Store apps sign in properlyWayland compositor tweaks (e.g., multi-window mode or resolution scaling for Hyprland/Sway/KDE)


# verification

```
ls -la /dev/binderfs /dev/binder* 2>/dev/null || true
zgrep -E 'CONFIG_ANDROID_BINDER|CONFIG_RUST=' /proc/config.gz
```