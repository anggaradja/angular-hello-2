# Angular Astrapay Frontend - Assessment
Berikut adalah Frontend Project untuk aplikasi Spring Boot, yang sesuai dengan konvensi yang digunakan pada Astrapay Assessment.

## Package Structure
```
astrapay-angular-frontend/
│
├── .angular/                      # Konfigurasi internal Angular CLI
├── .vscode/                      # Konfigurasi editor VS Code (opsional)
├── node_modules/                # Semua dependencies yang diunduh dari NPM
│
├── src/                         # Folder utama source code aplikasi
│   ├── app/                     # Modul utama aplikasi Angular
│   │   ├── hello/               # Komponen form input data
│   │   │   ├── hello.component.ts       # File komponen TypeScript
│   │   │   ├── hello.component.html     # Template HTML
│   │   │   └── hello.component.css      # Style untuk komponen
│   │   │
│   │   ├── hello-list/          # Komponen untuk menampilkan data list
│   │   │   ├── hello-list.component.ts       # File komponen TypeScript
│   │   │   ├── hello-list.component.html     # Template HTML
│   │   │   ├── hello-list.component.css      # Style untuk komponen
│   │   │   └── hello-list.component.spec.ts  # File untuk unit testing
│   │   │
│   │   ├── app.component.ts     # Komponen root aplikasi
│   │   ├── app.component.html   # Template HTML utama
│   │   ├── app.module.ts        # Modul utama aplikasi Angular
│   │   └── app-routing.module.ts # Modul routing Angular
│   │
│   ├── index.html               # HTML utama aplikasi Angular
│   ├── main.ts                  # Entry point aplikasi Angular
│   ├── polyfills.ts             # Konfigurasi polyfill untuk browser lama
│   └── styles.css               # CSS global aplikasi
│
├── angular.json                 # Konfigurasi proyek Angular CLI
├── package.json                 # Metadata proyek dan dependensi
├── package-lock.json            # Lock file untuk dependency
├── proxy.conf.json              # Konfigurasi proxy untuk API backend
├── tsconfig.json                # Konfigurasi TypeScript global
└── tsconfig.app.json            # Konfigurasi TypeScript untuk aplikasi Angular

```

## Tentang

1. Aplikasi ini merupakan, Frontend dengan menggunakan Angular dengan tampilan form sederhana
2. Setelah aplikasi dijalankan, dapat di akses pada localhost:4200/hello
3. Data yang disimpan bersifat sementara hanya disimpan pada memori, dan akan hilang setelah di restart

## Tampilan Aplikasi
Halaman Awal
<img width="1440" height="823" alt="Screenshot 2025-08-07 at 07 09 56" src="https://github.com/user-attachments/assets/09f49f3b-e89e-40fd-9309-7b1d77986ca8" />

Input Data dan Tampilan Data
<img width="1440" height="823" alt="Screenshot 2025-08-07 at 07 13 57" src="https://github.com/user-attachments/assets/1fac98e6-8e8c-4e68-841d-299a9ce66e03" />

Delete Data
<img width="1440" height="823" alt="Screenshot 2025-08-07 at 07 15 27" src="https://github.com/user-attachments/assets/d2c756ee-a640-4add-982c-dde45b740673" />

## Notes
1. Fitur Edit data masih belum berfungsi
2. Fitur lihat semua data belum berfungsi
3. Tombol "Clear" hanya untuk menghapus form
4. Data bisa di tambahkan langsung melalui POSTMAN
5. Tampilan Navbar masih belum berfungsi dan file yang berkaitan tidak di upload.

