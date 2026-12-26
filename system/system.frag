# ==============================================================================
# linux-karim Kconfig fragment (AMD Ryzen Raven/Picasso + UKI + LUKS + LLVM)
# ==============================================================================

# 1. Identitas kernel tanpa prefix tkg
CONFIG_LOCALVERSION="-karim"

# --- EFI stub & early display handoff (cegah blank screen saat systemd-boot) ---
CONFIG_EFI=y
CONFIG_EFI_STUB=y
CONFIG_EFI_MIXED=y
CONFIG_SYSFB=y
CONFIG_SYSFB_SIMPLEFB=y
CONFIG_DRM=y
CONFIG_DRM_KMS_HELPER=y
CONFIG_DRM_SIMPLEDRM=y
CONFIG_FB=y
CONFIG_FB_EFI=y
CONFIG_FRAMEBUFFER_CONSOLE=y

# --- GPU: jadikan modul agar initramfs memuatnya setelah EFI handoff ---
CONFIG_DRM_AMDGPU=m
CONFIG_DRM_AMDGPU_SI=n
CONFIG_DRM_AMDGPU_CIK=n

# --- Storage & LUKS (tetap built-in sesuai setup sebelumnya) ---
CONFIG_BLK_DEV=y
CONFIG_NVME_CORE=y
CONFIG_BLK_DEV_NVME=y
CONFIG_BLK_DEV_DM=y
CONFIG_DM_CRYPT=y
CONFIG_CRYPTO=y
CONFIG_CRYPTO_AES=y
CONFIG_CRYPTO_XTS=y
CONFIG_CRYPTO_USER_API_SKCIPHER=y

# --- Filesystems ---
CONFIG_EXT4_FS=y
CONFIG_BTRFS_FS=y
CONFIG_VFAT_FS=y
CONFIG_NLS_CODEPAGE_437=y
CONFIG_NLS_ISO8859_1=y

# --- Kompresi kernel (lebih ringkas / kompatibel dengan handoff) ---
CONFIG_KERNEL_ZSTD=y
CONFIG_RD_ZSTD=y

# --- Matikan opsi LLVM/hardening eksperimental yang berisiko memutus early boot ---
# CONFIG_LTO_CLANG_THIN is not set
# CONFIG_LTO_CLANG_FULL is not set
# CONFIG_CFI_CLANG is not set
# CONFIG_SHADOW_CALL_STACK is not set
# CONFIG_KASAN is not set