# Simple User Directory App

Aplikasi web berbasis React untuk menampilkan data pengguna (nama, email, dan username) yang diambil langsung dari API publik. Project ini dibuat dengan struktur komponen yang rapi, interaktivitas pencarian *real-time*, tanpa menggunakan file CSS eksternal (*pure inline styles*), serta menerapkan 4 React Hooks utama.

---

## Fitur Utama
* Fetch API**: Mengambil data pengguna secara dinamis dari endpoint `https://jsonplaceholder.typicode.com/users`.
* Pencarian Real-Time**: Fitur *search bar* sederhana untuk menyaring pengguna berdasarkan nama atau username.
* Auto-Focus Input**: Kolom pencarian otomatis aktif (fokus) sesaat setelah halaman selesai dimuat.
* Arsitektur Komponen**: Kode dipisah secara modular menjadi komponen `Navbar`, `UserCard`, dan `Footer`.
* Zero External CSS**: Seluruh tampilan diatur menggunakan *Inline Styles* bawaan React.

---

## Tech Stack & React Hooks yang Digunakan
Aplikasi ini dibangun menggunakan teknologi berikut:
* **React** (Vite / Create React App)
* React Hooks yang diterapkan**:
  * `useState`: Mengelola state data user dan query pencarian.
  * `useEffect`: Melakukan fetch data ke API saat komponen pertama kali di-mount.
  * `useContext`: Berbagi state pencarian secara global antara komponen utama dan Navbar tanpa *prop drilling*.
  * `useRef`: Memberikan manipulasi DOM langsung untuk mendeteksi dan memfokuskan kolom input pencarian.

