# lspci output
00:00.0 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Root Complex
00:00.2 IOMMU: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 IOMMU
00:01.0 Host bridge: Advanced Micro Devices, Inc. [AMD] Family 17h (Models 00h-1fh) PCIe Dummy Host Bridge
00:01.1 PCI bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 PCIe GPP Bridge [6:0]
00:01.2 PCI bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 PCIe GPP Bridge [6:0]
00:01.3 PCI bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 PCIe GPP Bridge [6:0]
00:01.4 PCI bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 PCIe GPP Bridge [6:0]
00:08.0 Host bridge: Advanced Micro Devices, Inc. [AMD] Family 17h (Models 00h-1fh) PCIe Dummy Host Bridge
00:08.1 PCI bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Internal PCIe GPP Bridge 0 to Bus A
00:08.2 PCI bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Internal PCIe GPP Bridge 0 to Bus B
00:14.0 SMBus: Advanced Micro Devices, Inc. [AMD] FCH SMBus Controller (rev 61)
00:14.3 ISA bridge: Advanced Micro Devices, Inc. [AMD] FCH LPC Bridge (rev 51)
00:18.0 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 0
00:18.1 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 1
00:18.2 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 2
00:18.3 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 3
00:18.4 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 4
00:18.5 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 5
00:18.6 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 6
00:18.7 Host bridge: Advanced Micro Devices, Inc. [AMD] Raven/Raven2 Device 24: Function 7
02:00.0 Network controller: Qualcomm Atheros QCA9377 802.11ac Wireless Network Adapter (rev 31)
03:00.0 Ethernet controller: Realtek Semiconductor Co., Ltd. RTL8111/8168/8211/8411 PCI Express Gigabit Ethernet Controller (rev 15)
04:00.0 Non-Volatile memory controller: Realtek Semiconductor Co., Ltd. RTS5772DL NVMe SSD Controller (DRAM-less) (rev 01)
05:00.0 VGA compatible controller: Advanced Micro Devices, Inc. [AMD/ATI] Picasso/Raven 2 [Radeon Vega Series / Radeon Vega Mobile Series] (rev c2)
05:00.1 Audio device: Advanced Micro Devices, Inc. [AMD/ATI] Raven/Raven2/Fenghuang HDMI/DP Audio Controller
05:00.2 Encryption controller: Advanced Micro Devices, Inc. [AMD] Raven/Raven2/FireFlight/Renoir/Cezanne Platform Security Processor
05:00.3 USB controller: Advanced Micro Devices, Inc. [AMD] Raven USB 3.1
05:00.4 USB controller: Advanced Micro Devices, Inc. [AMD] Raven USB 3.1
05:00.5 Multimedia controller: Advanced Micro Devices, Inc. [AMD] Audio Coprocessor
05:00.6 Audio device: Advanced Micro Devices, Inc. [AMD] Ryzen HD Audio Controller
05:00.7 Non-VGA unclassified device: Advanced Micro Devices, Inc. [AMD] Raven/Raven2/Renoir Non-Sensor Fusion Hub
06:00.0 SATA controller: Advanced Micro Devices, Inc. [AMD] FCH SATA Controller [AHCI mode] (rev 61)

#nvme-cli

```shell
sudo nvme id-ctrl -H /dev/nvme0
```
WARNING: 'id-ctrl' is deprecated and will be removed in the next major version, use 'nvme id ctrl' instead
WARNING: '-H' is deprecated and will be removed in the next major version, use '--verbose/-v' instead
Non-Volatile memory controller: Realtek Semiconductor Co., Ltd. RTS5772DL NVMe SSD Controller (DRAM-less)

NVME Identify Controller:
255:00    : Controller Capabilities and Features
vid       : 0x10ec
ssvid     : 0x10ec
sn        : TPBF2502270130105225
mn        : TEAM TM8FPK001T
fr        : VF100C6B
rab       : 5
ieee      : 00e04c
cmic      : 0
    [3:3] : 0               ANA not supported
    [2:2] : 0               PCI
    [1:1] : 0               Single Controller
    [0:0] : 0               Single Port

mdts      : 6
cntlid    : 0x1
ver       : 0x10400
rtd3r     : 0x7a120
rtd3e     : 0x1e8480
oaes      : 0x200
  [31:31] : 0               Discovery Log Change Notice Not Supported
  [27:27] : 0               Zone Descriptor Changed Notices Not Supported
  [22:22] : 0               Rate Limiting Configuration Change Notices Not Supported
  [21:21] : 0               Lost Host Communication Notices Not Supported
  [20:20] : 0               Cross-Controller Reset Completed Notices Not Supported
  [19:19] : 0               Allocated Namespace Attribute Notices Not Supported
  [17:17] : 0               Reachability Groups Change Notices Not Supported
  [16:16] : 0               Temperature Threshold Hysteresis Recovery Not Supported
  [15:15] : 0               Normal NSS Shutdown Event Not Supported
  [14:14] : 0               Endurance Group Event Aggregate Log Page Change Notice Not Supported
  [13:13] : 0               LBA Status Information Notices Not Supported
  [12:12] : 0               Predictable Latency Event Aggregate Log Change Notices Not Supported
  [11:11] : 0               Asymmetric Namespace Access Change Notices Not Supported
    [9:9] : 0x1             Firmware Activation Notices Supported
    [8:8] : 0               Attached Namespace Attribute Changed Event Not Supported

ctratt    : 0
  [24:23] : 0               Idle I/O Exit Latency Limit Not Supported
  [22:22] : 0               Voltage Measurement Not Supported
  [21:21] : 0               Power Measurement Not Supported
  [20:20] : 0               Power Limit Not Supported
  [19:19] : 0               Flexible Data Placement Not Supported
  [18:18] : 0               Reservations and Host Identifier Interaction Not Supported
  [17:17] : 0               HMB Restrict Non-Operational Power State Access Not Supported
  [16:16] : 0               MDTS and Size Limits Exclude Metadata Not Supported
  [15:15] : 0               Extended LBA Formats Not Supported
  [14:14] : 0               Delete NVM Set Not Supported
  [13:13] : 0               Delete Endurance Group Not Supported
  [12:12] : 0               Variable Capacity Management Not Supported
  [11:11] : 0               Fixed Capacity Management Not Supported
  [10:10] : 0               Multi Domain Subsystem Not Supported
    [9:9] : 0               UUID List Not Supported
    [8:8] : 0               SQ Associations Not Supported
    [7:7] : 0               Namespace Granularity Not Supported
    [6:6] : 0               Traffic Based Keep Alive Not Supported
    [5:5] : 0               Predictable Latency Mode Not Supported
    [4:4] : 0               Endurance Groups Not Supported
    [3:3] : 0               Read Recovery Levels Not Supported
    [2:2] : 0               NVM Sets Not Supported
    [1:1] : 0               Non-Operational Power State Permissive Not Supported
    [0:0] : 0               128-bit Host Identifier Not Supported

rrls      : 0
bpcap     : 0
    [2:2] : 0               Set Features Boot Partition Write Protection Not Supported
    [1:0] : 0               RPMB Boot Partition Write Protection Support Not Specified

chsi      : 0
    [0:0] : 0               CXL HDM Not Supported

nssl      : 0
plsi      : 0
    [1:1] : 0               Power Loss Signaling with Forced Quiescence Not Supported
    [0:0] : 0               Power Loss Signaling with Emergency Power Fail Not Supported

cntrltype : 1
    [7:0] : 0x1             I/O Controller

fguid     : 00000000-0000-0000-0000-000000000000
crdt1     : 0
crdt2     : 0
crdt3     : 0
crcap     : 0
    [1:1] : 0               RGRPID may change while the namespace is attached to any controller.
    [0:0] : 0               Reachability Reporting Not Supported

ciu       : 0
cirn      : 0
nvmsr     : 0
    [1:1] : 0               NVM subsystem Not part of an Enclosure
    [0:0] : 0               NVM subsystem Not part of a Storage Device

vwci      : 0
    [7:7] : 0               VPD Write Cycles Remaining field is Not valid.
    [6:0] : 0               VPD Write Cycles Remaining

mec       : 0
    [1:1] : 0               NVM subsystem Not contains a Management Endpoint on a PCIe port
    [0:0] : 0               NVM subsystem Not contains a Management Endpoint on an SMBus/I2C port

511:256   : Admin Command Set Attributes & Optional Controller Capabilities
oacs      : 0x17
  [13:13] : 0               Ctrl-scoped Command/Feature Lockdown Not Supported
  [12:12] : 0               Exported NVM Subsystem Not Supported
  [11:11] : 0               Host Managed Live Migration Not Supported
  [10:10] : 0               Lockdown Command and Feature Not Supported
    [9:9] : 0               Get LBA Status Capability Not Supported
    [8:8] : 0               Doorbell Buffer Config Not Supported
    [7:7] : 0               Virtualization Management Not Supported
    [6:6] : 0               NVMe-MI Send and Receive Not Supported
    [5:5] : 0               Directives Not Supported
    [4:4] : 0x1             Device Self-test Supported
    [3:3] : 0               NS Management and Attachment Not Supported
    [2:2] : 0x1             FW Commit and Download Supported
    [1:1] : 0x1             Format NVM Supported
    [0:0] : 0x1             Security Send and Receive Supported

acl       : 0
aerl      : 3
frmw      : 0x2
    [5:5] : 0               Multiple FW or Boot Update Detection Not Supported
    [4:4] : 0               Firmware Activate Without Reset Not Supported
    [3:1] : 0x1             Number of Firmware Slots
    [0:0] : 0               Firmware Slot 1 Read/Write

lpa       : 0x2
    [6:6] : 0               Telemetry Log Data Area 4 Not Supported
    [5:5] : 0               LID 0x0, Scope of each command in LID 0x5, 0x12, 0x13 Not Supported
    [4:4] : 0               Persistent Event log Not Supported
    [3:3] : 0               Telemetry host/controller initiated log page Not Supported
    [2:2] : 0               Extended data for Get Log Page Not Supported
    [1:1] : 0x1             Command Effects Log Page Supported
    [0:0] : 0               SMART/Health Log Page per NS Not Supported

elpe      : 7
    [7:0] : 0x7             Error Log Page Entries (ELPE), 0's based

npss      : 4
    [7:0] : 0x4             Number of Power States Support (NPSS), 0's based

avscc     : 0x1
    [0:0] : 0x1             Admin Vendor Specific Commands uses NVMe Format

apsta     : 0x1
    [0:0] : 0               Autonomous Power State Transitions Not Supported

wctemp    : 373
   [15:0] : 0x175           100 °C (373 K, 212 °F) Warning Composite Temperature Threshold (WCTEMP)

cctemp    : 383
   [15:0] : 0x17f           110 °C (383 K, 230 °F) Critical Composite Temperature Threshold (CCTEMP)

mtfa      : 150
hmpre     : 16384
hmmin     : 8192
tnvmcap   : 1024209543168
  [127:0] : 1024209543168   Total NVM Capacity (TNVMCAP)

unvmcap   : 0
  [127:0] : 0               Unallocated NVM Capacity (UNVMCAP)

rpmbs     : 0
  [31:24] : 0               Access Size
  [23:16] : 0               Total Size
    [5:3] : 0               Authentication Method
    [2:0] : 0               Number of RPMB Units

edstt     : 5
dsto      : 1
    [1:1] : 0               Host-Initiated Refresh capability Not Supported
    [0:0] : 0x1             NVM subsystem supports only one device self-test operation in progress at a time

fwug      : 1
kas       : 1200
hctma     : 0x1
    [0:0] : 0x1             Host Controlled Thermal Management Supported

mntmt     : 333
   [15:0] : 0x14d           60 °C (333 K, 140 °F) Minimum Thermal Management Temperature (MNTMT)

mxtmt     : 393
   [15:0] : 0x189           120 °C (393 K, 248 °F) Maximum Thermal Management Temperature (MXTMT)

sanicap   : 0xa0000002
  [31:30] : 0x2             Media is additionally modified after sanitize operation completes successfully
  [29:29] : 0x1             No-Deallocate After Sanitize bit in Sanitize command Not Supported
    [5:5] : 0               Sanitize Purge Request and Reporting Not Supported
    [3:3] : 0               Media Verification and Post-Verification Deallocation state Not Supported
    [2:2] : 0               Overwrite Sanitize Operation Not Supported
    [1:1] : 0x1             Block Erase Sanitize Operation Supported
    [0:0] : 0               Crypto Erase Sanitize Operation Not Supported

hmminds   : 1020
hmmaxd    : 16
nsetidmax : 0
endgidmax : 0
anatt     : 0
anacap    : 0
    [7:7] : 0               Non-zero group ID Not Supported
    [6:6] : 0               Group ID does change
    [4:4] : 0               ANA Change state Not Supported
    [3:3] : 0               ANA Persistent Loss state Not Supported
    [2:2] : 0               ANA Inaccessible state Not Supported
    [1:1] : 0               ANA Non-optimized state Not Supported
    [0:0] : 0               ANA Optimized state Not Supported

anagrpmax : 0
nanagrpid : 0
pels      : 0
domainid  : 0
kpioc     : 0
    [1:1] : 0               Key Per I/O capability Not apply to all namespaces
    [0:0] : 0               Key Per I/O capability Not Supported

mptfawr   : 0
rmdca     : 0
    [2:2] : 0               Restore Default Capacity Management Configuration Not Supported
    [1:1] : 0               Restore Default Namespace Configuration Not Supported
    [0:0] : 0               Restore Default NVM Subsystem Configuration Not Supported

megcap    : 0
tmpthha   : 0
    [2:0] : 0               Temperature Threshold Maximum Hysteresis

mupa      : 0
    [1:0] : 0               Maximum Unlimited Power Scale (not reported)

cqt       : 0
cdpa      : 0
    [0:0] : 0               HMAC-SHA-384 Not Supported

mup       : 0
ipmsr     : 0
   [15:8] : 0               Sample Rate Scale (Not reported)
    [7:0] : 0               Sample Rate Value

msmt      : 0
mnens     : 0
mnecpens  : 0
mensnn    : 0
ensa      : 0
    [1:1] : 0               Exported NVM Subsystem Support Migration Not Supported
    [0:0] : 0               Exported NVM Subsystem Template Not Supported

endsfs    : 0
    [1:1] : 0               Exported Namespace Format 1 Not Supported
    [0:0] : 0               Exported Namespace Format 0 Not Supported

1971:512  : NVM Command Set Attributes
sqes      : 0x66
    [7:4] : 0x6             Max SQ Entry Size (64)
    [3:0] : 0x6             Min SQ Entry Size (64)

cqes      : 0x44
    [7:4] : 0x4             Max CQ Entry Size (16)
    [3:0] : 0x4             Min CQ Entry Size (16)

maxcmd    : 4
nn        : 1
oncs      : 0x5d
  [12:12] : 0               Namespace Zeroes Not Supported
  [11:11] : 0               Maximum Write Zeroes with Deallocate Not Supported
  [10:10] : 0               All Fast Copy Not Supported
    [9:9] : 0               Copy Single Atomicity Not Supported
    [8:8] : 0               Copy Not Supported
    [7:7] : 0               Verify Not Supported
    [6:6] : 0x1             Timestamp Supported
    [5:5] : 0               Reservations Not Supported
    [4:4] : 0x1             Save and Select Supported
    [3:3] : 0x1             Write Zeroes Support Variants
    [2:2] : 0x1             Dataset Management Support Variants
    [1:1] : 0               Write Uncorrectable Support Variants
    [0:0] : 0x1             Compare Command Supported

fuses     : 0
    [0:0] : 0               Fused Compare and Write Not Supported

fna       : 0
    [3:3] : 0               Format NVM Broadcast NSID (FFFFFFFFh) Supported
    [2:2] : 0               Crypto Erase Not Supported as part of Secure Erase
    [1:1] : 0               Crypto Erase Applies to Single Namespace(s)
    [0:0] : 0               Format Applies to Single Namespace(s)

vwc       : 0x5
    [2:1] : 0x2             The Flush command does not support NSID set to FFFFFFFFh
    [0:0] : 0x1             Volatile Write Cache Present

awun      : 0
awupf     : 0
icsvscc   : 1
    [0:0] : 0x1             NVM Vendor Specific Commands uses NVMe Format

nwpc      : 0
    [2:2] : 0               Permanent Write Protect Not Supported
    [1:1] : 0               Write Protect Until Power Supply Not Supported
    [0:0] : 0               No Write Protect and Write Protect Namespace Not Supported

acwu      : 0
ocfs      : 0
    [4:4] : 0               Controller Copy Format 4h Not Supported
    [3:3] : 0               Controller Copy Format 3h Not Supported
    [2:2] : 0               Controller Copy Format 2h Not Supported
    [1:1] : 0               Controller Copy Format 1h Not Supported
    [0:0] : 0               Controller Copy Format 0h Not Supported

sgls      : 0
   [15:8] : 0               SGL Descriptor Threshold
    [1:0] : 0               Scatter-Gather Lists Not Supported

mnan      : 1
maxdna    : 0
maxcna    : 0
oaqd      : 0
rhiri     : 0
hirt      : 0
cmmrtd    : 0
nmmrtd    : 0
minmrtg   : 0
maxmrtg   : 0
trattr    : 0
    [2:2] : 0               Memory Range Tracking Length Limit
    [1:1] : 0               Tracking User Data Changes Not Supported
    [0:0] : 0               Track Host Memory Changes Not Supported

mcudmq    : 0
mnsudmq   : 0
mcmr      : 0
nmcmr     : 0
mcdqpc    : 0
subnqn    : nqn.2018-05.com.example:nvme:nvm-subsystem-OTPBF2502270130105225
2047:1972 : Fabric Specific
ioccsz    : 0
iorcsz    : 0
icdoff    : 0
fcatt     : 0
    [0:0] : 0               Dynamic Controller Model

msdbd     : 0
ofcs      : 0
    [0:0] : 0               Disconnect command Not Supported

dctype    : 0
    [0:2] : 0               Discovery Controller Type: not reported

ccrl      : 0
3071:2048 : Power State Descriptors
ps        : 5 states
ps      mp state             enlat   exlat rrt rrl rwt rwl idle_power active_power workload epfrt fqvt epfvt max_bandwidth miiell
-- ------- --------------- ------- ------- --- --- --- --- ---------- ------------ -------- ----- ---- ----- ------------- ------
 0   8.00W operational           -       -   0   0   0   0          -            - -        -     -    -                 -      -
 1   5.00W operational           -       -   1   1   1   1          -            - -        -     -    -                 -      -
 2   4.00W operational           -       -   2   2   2   2          -            - -        -     -    -                 -      -
 3 0.1000W non-operational  5000us 10000us   3   3   3   3          -            - -        -     -    -                 -      -
 4 0.0050W non-operational 17000us 60000us   4   4   4   4          -            - -        -     -    -                 -      -

4095:3072 : Vendor Specific

# ram ouput
```shell
sudo dmidecode -t memory
```

# dmidecode 3.7
Getting SMBIOS data from sysfs.
SMBIOS 3.1.1 present.

Handle 0x000B, DMI type 16, 23 bytes
Physical Memory Array
	Location: System Board Or Motherboard
	Use: System Memory
	Error Correction Type: None
	Maximum Capacity: 64 GiB
	Error Information Handle: 0x000E
	Number Of Devices: 2

Handle 0x000C, DMI type 17, 40 bytes
Memory Device
	Array Handle: 0x000B
	Error Information Handle: 0x000F
	Total Width: 64 bits
	Data Width: 64 bits
	Size: 8 GiB
	Form Factor: SODIMM
	Set: None
	Locator: DIMM 0
	Bank Locator: P0 CHANNEL A
	Type: DDR4
	Type Detail: Synchronous Unbuffered (Unregistered)
	Speed: 2667 MT/s
	Manufacturer: Hynix
	Serial Number: 28A93655
	Asset Tag: Not Specified
	Part Number:                     
	Rank: 2
	Configured Memory Speed: 2400 MT/s
	Minimum Voltage: 1.2 V
	Maximum Voltage: 1.2 V
	Configured Voltage: 1.2 V

Handle 0x000D, DMI type 17, 40 bytes
Memory Device
	Array Handle: 0x000B
	Error Information Handle: 0x0010
	Total Width: 64 bits
	Data Width: 64 bits
	Size: 4 GiB
	Form Factor: SODIMM
	Set: None
	Locator: DIMM 0
	Bank Locator: P0 CHANNEL B
	Type: DDR4
	Type Detail: Synchronous Unbuffered (Unregistered)
	Speed: 2667 MT/s
	Manufacturer: Hynix
	Serial Number: 00000000
	Asset Tag: Not Specified
	Part Number: HMA851S6CJR6N-VK    
	Rank: 1
	Configured Memory Speed: 2400 MT/s
	Minimum Voltage: 1.2 V
	Maximum Voltage: 1.2 V
	Configured Voltage: 1.2 V

  
