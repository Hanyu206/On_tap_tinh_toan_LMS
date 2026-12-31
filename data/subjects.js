// Danh sách các môn học trong hệ thống Ôn tập (chạy 100% offline).
// Khi muốn thêm môn mới sau này:
//   1. Tạo thư mục hoặc file dữ liệu mới trong data/ (ví dụ data/dien_tu_cong_suat.js)
//   2. Thêm một đối tượng môn học mới vào mảng window.SUBJECTS bên dưới
//   3. Nạp file script đó trong index.html

window.SUBJECTS = [
  {
    id: 'truyen-dong-dien',
    name: 'Truyền Động Điện',
    short: 'TĐĐ',
    icon: 'bolt',
    meta: '9 bài giảng',
    ready: true
  }
];
