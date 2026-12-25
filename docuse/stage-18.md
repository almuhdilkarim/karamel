Untuk menulis dan memvalidasi file YAML GitHub Actions, Zed sangat nyaman lewat ekstensi komunitas + file_types di settings.json, tetapi Zed belum memiliki panel GUI bawaan untuk memantau status run workflow atau log job seperti ekstensi resmi GitHub Actions di VS Code. Untuk memantau status build linux-radova dan log error langsung dari dalam Zed, pasangkan dengan CLI gh (github-cli) di terminal terintegrasi atau server MCP GitHub.

1. Penulisan & validasi workflow YAML di Zed

• Ekstensi GitHub Actions (neoncitylights/zed-github-actions): Tersedia di halaman ekstensi GitHub Actions — Zed Extension dan memakai gh-actions-language-server (berbasis @actions/languageserver) untuk validasi sintaks, ekspresi ${{ }}, dan autocomplete; opsional mendukung sessionToken (PAT) di initialization_options untuk membaca metadata repo dari GitHub.
• Alternatif GitHub YAML (notpeter/github-yaml-zed): Menambahkan pewarnaan sintaks bertingkat untuk blok ${{ }}, blok run: (Bash), serta script: (JavaScript pada actions/github-script), lengkap dengan skema validasi JSON Schema untuk file workflow, action.yml, dan dependabot.yml.
• Wajib petakan file_types secara manual: Zed tidak mengaktifkan asosiasi glob folder .github/workflows/ otomatis dari ekstensi agar tidak bentrok dengan YAML bawaan, jadi tambahkan ke ~/.config/zed/settings.json (sesuaikan nama bahasa dengan ekstensi yang dipilih—"GitHub Actions" atau "GitHub Workflow"): [1] (https://zed.dev/extensions/github-actions), [2] (https://github.com/notpeter/github-yaml-zed), [3] (https://github.com/neoncitylights/zed-github-actions)
json
{
  "file_types": {
    "GitHub Actions": [
      "**/.github/workflows/*.{yml,yaml}",
      "**/.github/actions/**/action.{yml,yaml}"
    ]
  }
}
Use code with caution.

2. Memantau run & memicu build dari dalam Zed

• Git bawaan hanya mencakup operasi repositori lokal: Panel Git bawaan Zed menangani stage, commit, diff, branch, push, dan pull, belum menyediakan sidebar log workflow GitHub Actions.
• Sertakan paket github-cli (gh) di packages.x86_64 ISO: Dari terminal bawaan Zed (atau lewat tasks.json di proyek), kamu bisa memicu dan memantau build linux-radova secara langsung:bash
gh workflow run build-linux-radova.yml
gh run watch
gh run view --log-failed
Use code with caution.
• Bonus integrasi AI di Zed: Karena Zed mendukung server MCP secara native, menghubungkan MCP server GitHub memungkinkan panel AI di Zed membaca status run dan log kegagalan build tanpa harus berpindah ke browser. [1] (https://zed.dev/docs/git), [2] (https://zed.dev/git)
Kalau seluruh pilihan alat dari kernel sampai editor sudah pas, saya bisa langsung susunkan file .github/workflows/build-linux-radova.yml utuh yang menggabungkan customization.cfg, seluruh blok radova-ai.myfrag (1 sampai 11), penghapusan sufiks -dirty, dan build paket linux-radova serta linux-radova-headers.
