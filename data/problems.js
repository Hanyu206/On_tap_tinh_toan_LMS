// Bộ bài tập tính toán Truyền động điện:
// 1. Các bài tập gốc trích từ PDF bài giảng (đã kiểm chứng số liệu từng bước)
// 2. Các bộ sinh bài tập ngẫu nhiên (Generator) để luyện tập không giới hạn

(function () {
  const rnd = (a, b, step = 1) => {
    const count = Math.floor((b - a) / step);
    return Number((a + Math.floor(Math.random() * (count + 1)) * step).toFixed(4));
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const f = (n, d = 2) => Number(n.toFixed(d)).toLocaleString('vi-VN', { maximumFractionDigits: d });
  const fx = (n, d = 2) => Number(n.toFixed(d));

  window.PDF_PROBLEMS = [
    {
      id: 'pdf_b1_c20',
      lesson: 1,
      source: 'Bài 1.pdf – Câu 20 (tr. 24)',
      difficulty: 'Cơ bản',
      title: 'Đặc tính cơ điện tự nhiên & nhân tạo của ĐC1C KTĐL',
      prompt: 'Cho động cơ điện một chiều kích từ độc lập có: Uđm = 220 V, nđm = 1000 vòng/phút, Iđm = 194 A, Rư = 0,42 Ω. Hãy tính các giá trị đặc trưng để dựng đặc tính cơ điện cho 4 trường hợp: (a) tự nhiên, (b) giảm từ thông còn 2/3 Φđm tại tải định mức, (c) giảm áp U = 1/3 Uđm, (d) thêm Rf = 0,52 Ω tại tải định mức.',
      hint: 'Tính ωđm = 2π·nđm / 60, sau đó KΦđm = (Uđm − Iđm·Rư) / ωđm. Dùng ω = U/(KΦ) − [R/(KΦ)]·I để tính từng ý.',
      parts: [
        { label: 'a) Hằng số KΦđm', unit: 'Wb (V·s/rad)', answer: 1.3228, tol: 0.02 },
        { label: 'a) Tốc độ không tải lý tưởng tự nhiên ω₀', unit: 'rad/s', answer: 166.32, tol: 1.5 },
        { label: 'b) Tốc độ khi Φ = 2/3 Φđm (tại Iđm, Rf = 0)', unit: 'rad/s', answer: 157.08, tol: 1.5 },
        { label: 'c) Tốc độ không tải ω₀c khi U = 1/3 Uđm', unit: 'rad/s', answer: 55.44, tol: 0.8 },
        { label: 'd) Tốc độ khi thêm Rf = 0,52 Ω (tại Iđm)', unit: 'rad/s', answer: 28.46, tol: 0.8 }
      ],
      steps: [
        'Tốc độ góc định mức: ωđm = 2π × 1000 / 60 ≈ 104,72 rad/s (dùng n/9,55 ≈ 104,71 rad/s).',
        'Hằng số từ thông: KΦđm = (Uđm − Iđm·Rư) / ωđm = (220 − 194 × 0,42) / 104,72 = 138,52 / 104,72 ≈ 1,3228 V·s/rad.',
        'a) Đặc tính tự nhiên: ω0 = Uđm / KΦđm = 220 / 1,3228 ≈ 166,32 rad/s (≈ 1588 v/p); Inm = 220 / 0,42 ≈ 523,81 A.',
        'b) Giảm Φ còn 2/3 Φđm: ω0b = 220 / (2/3 × 1,3228) ≈ 249,48 rad/s; tại Iđm: ωb = (220 − 194×0,42) / (2/3 × 1,3228) = 1,5 × 104,72 ≈ 157,08 rad/s.',
        'c) Giảm U còn 1/3 Uđm = 73,33 V: ω0c = 73,33 / 1,3228 ≈ 55,44 rad/s. Lưu ý tại Iđm thì Iđm·Rư = 81,48 V > 73,33 V ⇒ ωc ≈ −6,16 rad/s (động cơ không quay thuận nổi ở tải định mức nếu giảm áp sâu như vậy).',
        'd) Thêm Rf = 0,52 Ω (tổng R = 0,94 Ω): ω0 không đổi (= 166,32 rad/s); tại Iđm: ωd = (220 − 194 × 0,94) / 1,3228 ≈ 28,46 rad/s; Inm = 220 / 0,94 ≈ 234,04 A.'
      ]
    },
    {
      id: 'pdf_b2_c13',
      lesson: 2,
      source: 'Bài 2.pdf – Câu 13 (tr. 26)',
      difficulty: 'Trung bình',
      title: 'Hãm động năng kích từ độc lập (ĐC1C KTĐL)',
      prompt: 'Động cơ điện một chiều kích từ độc lập có: Iđm = 30 A, Rư = 0,45 Ω, Uđm = 220 V, nđm = 1400 v/p, Mc = 0,7 Mđm. Đang làm việc xác lập trên đặc tính cơ tự nhiên thì chuyển sang hãm động năng kích từ độc lập, biết dòng hãm ban đầu Ih = −2,1 Iđm. (a) Xác định điện trở hãm Rh đưa vào mạch phần ứng. (b) Tính tốc độ làm việc xác lập mới nxlh khi hãm với tải thế năng Mc = 0,7 Mđm.',
      hint: 'Trước hãm: Ixl = 0,7·Iđm ⇒ tính ωxl và E_bđ = KΦ·ωxl. Sau đó Rh = E_bđ / |Ih| − Rư. Khi xác lập hãm: |I| = 0,7·Iđm ⇒ ωh = −(Rư + Rh)·|I| / KΦ.',
      parts: [
        { label: 'a) Điện trở hãm động năng Rh', unit: 'Ω', answer: 2.892, tol: 0.05 },
        { label: 'b) Tốc độ xác lập khi hãm n_hxl (có dấu âm)', unit: 'v/p', answer: -475.8, tol: 10 }
      ],
      steps: [
        'ωđm = 2π × 1400 / 60 ≈ 146,61 rad/s.',
        'KΦđm = (220 − 30 × 0,45) / 146,61 = 206,5 / 146,61 ≈ 1,4085 V·s/rad.',
        'Trước khi hãm, Mc = 0,7 Mđm ⇒ Ixl = 0,7 × 30 = 21 A ⇒ E_bđ = Uđm − Ixl·Rư = 220 − 21 × 0,45 = 210,55 V (ωxl ≈ 149,48 rad/s).',
        'Dòng hãm ban đầu |Ih| = 2,1 × 30 = 63 A ⇒ Rh = E_bđ / |Ih| − Rư = 210,55 / 63 − 0,45 ≈ 2,892 Ω.',
        'Ở trạng thái xác lập hãm động năng (giả sử tải thế năng Mc = 0,7 Mđm ⇒ |I| = 21 A): ω_hxl = −(Rư + Rh) × 21 / 1,4085 = −3,342 × 21 / 1,4085 ≈ −49,83 rad/s.',
        'Quy đổi sang vòng/phút: n_hxl = −49,83 × 60 / (2π) ≈ −475,8 v/p.'
      ]
    },
    {
      id: 'pdf_b2_c14',
      lesson: 2,
      source: 'Bài 2.pdf – Câu 14 (tr. 26–27)',
      difficulty: 'Khá',
      title: 'Tính toán 4 cấp điện trở khởi động ĐC1C KTĐL',
      prompt: 'Tìm trị số các cấp điện trở mở máy của động cơ điện một chiều kích từ độc lập có: Pđm = 14 kW, Uđm = 110 V, Iđm = 140 A, nđm = 1000 v/p, biết I1 = 2,2 Iđm, mở máy với m = 4 cấp điện trở.',
      hint: 'Đề chưa cho Rư nên dùng công thức gần đúng trong Bài 1: ηđm = Pđm / (Uđm·Iđm) và Rư = 0,5·(1 − ηđm)·(Uđm / Iđm). Sau đó Rm = Uđm / I1, λ = (Rm / Rư)^(1/m).',
      parts: [
        { label: 'Điện trở phần ứng ước lượng Rư', unit: 'Ω', answer: 0.0357, tol: 0.002 },
        { label: 'Bội số dòng điện khởi động λ', unit: '', answer: 1.7783, tol: 0.02 },
        { label: 'Cấp điện trở Rf1', unit: 'Ω', answer: 0.0278, tol: 0.002 },
        { label: 'Cấp điện trở Rf4', unit: 'Ω', answer: 0.1563, tol: 0.005 }
      ],
      steps: [
        'Hiệu suất định mức: ηđm = Pđm / (Uđm·Iđm) = 14000 / (110 × 140) = 0,9091.',
        'Điện trở phần ứng (công thức 1.34): Rư ≈ 0,5 × (1 − 0,9091) × (110 / 140) ≈ 0,0357 Ω.',
        'Dòng điện cực đại I1 = 2,2 × 140 = 308 A ⇒ Điện trở tổng mạch khi bắt đầu mở máy: Rm = Uđm / I1 = 110 / 308 ≈ 0,3571 Ω.',
        'Bội số dòng điện khởi động (m = 4): λ = (Rm / Rư)^(1/4) = (0,3571 / 0,0357)^(1/4) = 10^0,25 ≈ 1,7783 (dòng chuyển cấp I2 = I1/λ ≈ 173,2 A).',
        'Trị số từng cấp điện trở (Rfi = λ^(i−1)·(λ − 1)·Rư):',
        '  • Rf1 = (1,7783 − 1) × 0,0357 ≈ 0,0278 Ω',
        '  • Rf2 = 1,7783 × 0,0278 ≈ 0,0494 Ω',
        '  • Rf3 = 1,7783 × 0,0494 ≈ 0,0879 Ω',
        '  • Rf4 = 1,7783 × 0,0879 ≈ 0,1563 Ω',
        'Kiểm tra tổng: Rư + Rf1 + Rf2 + Rf3 + Rf4 = 0,0357 + 0,3214 = 0,3571 Ω = Rm (chính xác!).'
      ]
    },
    {
      id: 'pdf_b2_c15',
      lesson: 2,
      source: 'Bài 2.pdf – Câu 15 (tr. 27)',
      difficulty: 'Trung bình',
      title: 'Tốc độ xác lập & Hãm ngược hạ tải ĐC1C KTĐL',
      prompt: 'Động cơ điện một chiều kích từ độc lập có: Iđm = 105 A, Uđm = 220 V, nđm = 1000 v/p, Rư = 0,056 Ω. Kết thúc khởi động, động cơ làm việc xác lập trên đặc tính cơ tự nhiên với Mc = 0,6 Mđm. (a) Tính tốc độ làm việc xác lập nxl. (b) Tính điện trở phụ Rf đưa vào mạch phần ứng để hạ tải ở chế độ hãm ngược với tốc độ n = −250 v/p.',
      hint: 'Khi hạ tải Mc = 0,6 Mđm ở hãm ngược (n < 0), E cùng chiều U và dòng hãm cân bằng tải là Ih = 0,6·Iđm ⇒ Rf = (U + |E|) / Ih − Rư.',
      parts: [
        { label: 'a) Tốc độ làm việc xác lập nxl', unit: 'v/p', answer: 1011, tol: 5 },
        { label: 'b) Điện trở phụ hãm ngược Rf', unit: 'Ω', answer: 4.286, tol: 0.08 }
      ],
      steps: [
        'ωđm = 2π × 1000 / 60 ≈ 104,72 rad/s; KΦđm = (220 − 105 × 0,056) / 104,72 = 214,12 / 104,72 ≈ 2,0447 V·s/rad.',
        'a) Với Mc = 0,6 Mđm ⇒ Ixl = 0,6 × 105 = 63 A.',
        'ωxl = (220 − 63 × 0,056) / 2,0447 = 216,472 / 2,0447 ≈ 105,87 rad/s ⇒ nxl ≈ 1011 v/p.',
        'b) Khi hãm ngược hạ tải ở n = −250 v/p ⇒ ωh = −26,18 rad/s ⇒ E = KΦ·ωh ≈ −53,53 V (ngược dấu nên cộng vào U).',
        'Cân bằng mômen tải: Ih = 0,6 × 105 = 63 A ⇒ U − E = Ih·(Rư + Rf) ⇒ Rf = (220 + 53,53) / 63 − 0,056 ≈ 4,286 Ω.'
      ]
    },
    {
      id: 'pdf_b4_c10',
      lesson: 4,
      source: 'Bài 4.pdf – Câu 10 (tr. 40)',
      difficulty: 'Khá',
      title: 'Xác định Ud và góc điều khiển α hệ T-Đ (tia 3 pha)',
      prompt: 'Động cơ điện một chiều có: Uđm = 220 V, Iđm = 64 A, Pđm = 12 kW, nđm = 685 v/p, Rư = 0,21 Ω. Hệ dùng bộ chỉnh lưu tiristo tia 3 pha có Ud0 = 245 V, RCL = 0,4 Ω, làm việc ở chế độ dòng liên tục. Xác định điện áp Ud và góc điều khiển α để đạt tốc độ ω = 81,3 rad/s với mômen tải Mc = 33,46 N·m.',
      hint: 'Tính KΦđm từ thông số định mức. Sau đó I = Mc / KΦđm, RΣ = Rư + RCL, Ud = KΦđm·ω + RΣ·I và α = arccos(Ud / Ud0).',
      parts: [
        { label: 'Điện áp chỉnh lưu yêu cầu Ud', unit: 'V', answer: 241.2, tol: 1.5 },
        { label: 'Góc điều khiển α', unit: 'độ', answer: 10.11, tol: 0.8 }
      ],
      steps: [
        'ωđm = 2π × 685 / 60 ≈ 71,73 rad/s.',
        'KΦđm = (Uđm − Iđm·Rư) / ωđm = (220 − 64 × 0,21) / 71,73 = 206,56 / 71,73 ≈ 2,8796 V·s/rad.',
        'Dòng điện phần ứng tương ứng tải Mc = 33,46 N·m: I = 33,46 / 2,8796 ≈ 11,62 A.',
        'Tổng trở mạch phần ứng: RΣ = Rư + RCL = 0,21 + 0,4 = 0,61 Ω.',
        'Điện áp chỉnh lưu yêu cầu: Ud = KΦđm·ω + RΣ·I = 2,8796 × 81,3 + 0,61 × 11,62 = 234,11 + 7,09 ≈ 241,20 V.',
        'Từ Ud = Ud0·cos α ⇒ cos α = 241,20 / 245 ≈ 0,9845 ⇒ α = arccos(0,9845) ≈ 10,11°.'
      ]
    },
    {
      id: 'pdf_b6_c11_12',
      lesson: 6,
      source: 'Bài 6.pdf – Câu 11 & 12 (tr. 16–17)',
      difficulty: 'Cơ bản',
      title: 'Kiểm nghiệm phát nóng (Mđt) & quá tải mômen',
      prompt: 'Cho đồ thị phụ tải gồm 5 đoạn: t = [22, 9, 40, 40, 8] s ứng với Mc = [40, 60, 55, 70, 120] N·m. Động cơ chọn có Pđm = 15 kW, nđm = 1000 v/p, hệ số quá tải λm = 1,5 (tốc độ yêu cầu nyc = 1200 v/p). Hãy tính Mđt, Mđm và Mmax của động cơ để kiểm tra điều kiện phát nóng và quá tải.',
      hint: 'Mđt = √(ΣMi²·ti / Σti). Mđm = Pđm / ωđm. Điều kiện phát nóng: Mđt ≤ Mđm; quá tải: Mmax = λm·Mđm ≥ Mcmax.',
      parts: [
        { label: 'Mômen đẳng trị Mđt', unit: 'N·m', answer: 64.81, tol: 0.6 },
        { label: 'Mômen định mức động cơ Mđm', unit: 'N·m', answer: 143.24, tol: 1.5 },
        { label: 'Mômen cực đại Mmax = λm·Mđm', unit: 'N·m', answer: 214.86, tol: 2 }
      ],
      steps: [
        'Chu kỳ làm việc: Tck = 22 + 9 + 40 + 40 + 8 = 119 s.',
        'Tổng ΣMi²·ti = 40²×22 + 60²×9 + 55²×40 + 70²×40 + 120²×8 = 35.200 + 32.400 + 121.000 + 196.000 + 115.200 = 499.800 N²·m²·s.',
        'Mômen đẳng trị: Mđt = √(499.800 / 119) = √4200 ≈ 64,81 N·m.',
        'Mômen định mức động cơ: ωđm = 2π × 1000 / 60 ≈ 104,72 rad/s ⇒ Mđm = 15.000 / 104,72 ≈ 143,24 N·m.',
        'Kiểm nghiệm phát nóng (Câu 11): Mđt = 64,81 N·m ≤ Mđm = 143,24 N·m ⇒ ĐẠT (lưu ý công suất động cơ chọn dư khá lớn; đồng thời nyc = 1200 v/p > nđm = 1000 v/p nên thực tế cần kiểm tra lại khả năng tăng tốc/tỉ số truyền).',
        'Kiểm nghiệm quá tải (Câu 12): Mmax = λm·Mđm = 1,5 × 143,24 = 214,86 N·m ≥ Mcmax = 120 N·m ⇒ ĐẠT.'
      ]
    },
    {
      id: 'pdf_b5_chopper_blt',
      lesson: 5,
      source: 'Bài 5.pdf – Mục 5.1.2 (tr. 4–5)',
      difficulty: 'Trung bình',
      title: 'Dòng biên liên tục IBLT & đặc tính cơ hệ xung áp – ĐC1C',
      prompt: 'Hệ truyền động xung áp – động cơ một chiều có nguồn U = 220 V, Rư = 0,5 Ω (bỏ qua Rb), Lư = 10 mH, tần số đóng cắt f = 250 Hz, KΦđm = 1,6 V·s/rad. Xét tại độ rộng xung γ = 0,5 (vị trí dòng biên liên tục cực đại) và tải mômen M = 40 N·m. Hãy tính: (a) hằng số thời gian điện từ Tư, (b) dòng biên liên tục IBLT, (c) tốc độ góc biên ωBLT, (d) tốc độ góc ω ở tải M = 40 N·m (dòng liên tục).',
      hint: 'Tư = Lư / Rư; Tck = 1 / f; Inm = U / Rư; IBLT = [Inm·γ(1 − γ) / (2Tư)]·Tck; ωBLT = γU / KΦđm − (Rư / KΦđm)·IBLT; ω = γU / KΦđm − [Rư / (KΦđm)²]·M.',
      parts: [
        { label: 'a) Hằng số thời gian điện từ Tư', unit: 's', answer: 0.02, tol: 0.001 },
        { label: 'b) Dòng biên liên tục IBLT (tại γ = 0,5)', unit: 'A', answer: 11.0, tol: 0.25 },
        { label: 'c) Tốc độ góc biên ωBLT', unit: 'rad/s', answer: 65.31, tol: 1.0 },
        { label: 'd) Tốc độ góc ω khi M = 40 N·m', unit: 'rad/s', answer: 60.94, tol: 1.0 }
      ],
      steps: [
        'Chu kỳ đóng cắt: Tck = 1 / f = 1 / 250 = 0,004 s (4 ms).',
        'a) Hằng số thời gian điện từ: Tư = Lư / Rư = 0,01 / 0,5 = 0,02 s (Tư ≫ Tck nên xấp xỉ tuyến tính hợp lệ).',
        'Dòng điện ngắn mạch giả tưởng: Inm = U / Rư = 220 / 0,5 = 440 A.',
        'b) Tại γ = 0,5, dòng biên liên tục đạt cực đại: IBLTmax = [440 × 0,5 × (1 − 0,5) / (2 × 0,02)] × 0,004 = (110 / 0,04) × 0,004 = 11,00 A (ứng với MBLT = 1,6 × 11 = 17,60 N·m).',
        'c) Tốc độ góc tại biên liên tục: ωBLT = (220 × 0,5) / 1,6 − (0,5 / 1,6) × 11 = 68,75 − 3,4375 ≈ 65,31 rad/s.',
        'd) Do M = 40 N·m > MBLT = 17,60 N·m ⇒ hệ làm việc ở vùng dòng liên tục: ω = 68,75 − [0,5 / 1,6²] × 40 = 68,75 − 7,8125 ≈ 60,94 rad/s.'
      ]
    },
    {
      id: 'pdf_b5_vsi_law',
      lesson: 5,
      source: 'Bài 5.pdf – Mục 5.3.5.2 (CT 5.58, 5.60–5.62, tr. 28–29)',
      difficulty: 'Khá',
      title: 'Luật điều chỉnh tần số – điện áp & biến tần nguồn áp 3 pha',
      prompt: 'Một quạt gió (đặc tính phụ tải có số mũ x = 2) dùng động cơ KĐB 3 pha có Usđm = 380 V, fsđm = 50 Hz, điều chỉnh tần số xuống fs = 30 Hz theo luật giữ hệ số quá tải mômen không đổi. Ngoài ra, xét một bộ biến tần nguồn áp 3 pha có điện áp một chiều ud = 515 V (chế độ 180°). Hãy tính: (a) điện áp stato Us cần cấp tại 30 Hz, (b) biên độ sóng cơ bản điện áp dây U¹abm, (c) giá trị hiệu dụng sóng cơ bản U¹ab, (d) giá trị hiệu dụng tổng Uab.',
      hint: 'Us = Usđm·(fs / fsđm)^(1 + x/2). Với biến tần nguồn áp: U¹abm = (2√3/π)·ud ≈ 1,103·ud; U¹ab = (√6/π)·ud ≈ 0,78·ud; Uab = (√6/3)·ud ≈ 0,816·ud.',
      parts: [
        { label: 'a) Điện áp stato Us tại fs = 30 Hz', unit: 'V', answer: 136.8, tol: 2.0 },
        { label: 'b) Biên độ sóng cơ bản U¹abm', unit: 'V', answer: 567.87, tol: 3.0 },
        { label: 'c) Hiệu dụng sóng cơ bản U¹ab', unit: 'V', answer: 401.54, tol: 2.5 },
        { label: 'd) Hiệu dụng toàn chuỗi Uab', unit: 'V', answer: 420.5, tol: 2.5 }
      ],
      steps: [
        'a) Theo công thức (5.58), với tải quạt gió x = 2 ⇒ số mũ 1 + x/2 = 1 + 2/2 = 2.',
        'Us = Usđm × (fs / fsđm)² = 380 × (30 / 50)² = 380 × 0,36 = 136,80 V.',
        'b) Biên độ sóng điều hòa cơ bản điện áp dây (CT 5.60): U¹abm = (2√3 / π) × 515 ≈ 1,10266 × 515 ≈ 567,87 V.',
        'c) Giá trị hiệu dụng sóng cơ bản (CT 5.61): U¹ab = (√6 / π) × 515 ≈ 0,77970 × 515 ≈ 401,54 V.',
        'd) Giá trị hiệu dụng toàn chuỗi điện áp dây (CT 5.62): Uab = (√6 / 3) × 515 ≈ 0,81650 × 515 ≈ 420,50 V.'
      ]
    }
  ];

  // Bộ sinh đề ngẫu nhiên — bấm "Sinh đề mới" để luyện vô hạn
  window.PROBLEM_GENERATORS = [
    {
      id: 'gen_b1_dc_params',
      lesson: 1,
      title: 'Thông số cơ bản ĐC1C KTĐL (KΦđm, ω₀, βTN, Inm)',
      difficulty: 'Cơ bản',
      generate() {
        const U = pick([110, 220, 440]);
        const n = pick([750, 1000, 1200, 1500]);
        const I = rnd(40, 180, 10);
        const Ru = rnd(0.15, 0.65, 0.05);
        if (I * Ru >= U * 0.45) {
          return this.generate();
        }
        const wdm = (2 * Math.PI * n) / 60;
        const Kphi = (U - I * Ru) / wdm;
        const w0 = U / Kphi;
        const Inm = U / Ru;
        const beta = -(Kphi * Kphi) / Ru;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Một động cơ một chiều kích từ độc lập có: Uđm = ${U} V, nđm = ${n} vòng/phút, Iđm = ${I} A, Rư = ${f(Ru)} Ω. Hãy tính KΦđm, tốc độ không tải lý tưởng ω₀, dòng ngắn mạch Inm và độ lớn độ cứng |βTN|.`,
          hint: 'ωđm = 2π·nđm / 60; KΦđm = (Uđm − Iđm·Rư) / ωđm; ω₀ = Uđm / KΦđm; Inm = Uđm / Rư; |βTN| = (KΦđm)² / Rư.',
          parts: [
            { label: 'KΦđm', unit: 'V·s/rad', answer: fx(Kphi, 3), tol: Math.max(0.02, Kphi * 0.015) },
            { label: 'Tốc độ không tải lý tưởng ω₀', unit: 'rad/s', answer: fx(w0, 2), tol: Math.max(0.8, w0 * 0.015) },
            { label: 'Dòng ngắn mạch Inm', unit: 'A', answer: fx(Inm, 2), tol: Math.max(2, Inm * 0.015) },
            { label: 'Độ cứng tự nhiên |βTN|', unit: 'N·m·s/rad', answer: fx(Math.abs(beta), 2), tol: Math.max(0.3, Math.abs(beta) * 0.025) }
          ],
          steps: [
            `ωđm = 2π × ${n} / 60 ≈ ${f(wdm, 2)} rad/s.`,
            `KΦđm = (${U} − ${I} × ${f(Ru)}) / ${f(wdm, 2)} ≈ ${f(Kphi, 4)} V·s/rad.`,
            `ω₀ = ${U} / ${f(Kphi, 4)} ≈ ${f(w0, 2)} rad/s.`,
            `Inm = ${U} / ${f(Ru)} ≈ ${f(Inm, 2)} A.`,
            `βTN = −(${f(Kphi, 4)})² / ${f(Ru)} ≈ −${f(Math.abs(beta), 2)} N·m·s/rad ⇒ |βTN| ≈ ${f(Math.abs(beta), 2)}.`
          ]
        };
      }
    },
    {
      id: 'gen_b1_dc_rf',
      lesson: 1,
      title: 'Tìm tốc độ khi thêm điện trở phụ Rf (ĐC1C KTĐL)',
      difficulty: 'Cơ bản',
      generate() {
        const U = pick([220, 440]);
        const n = pick([1000, 1400, 1500]);
        const I = rnd(30, 100, 10);
        const Ru = rnd(0.2, 0.5, 0.05);
        const Rf = rnd(0.4, 1.2, 0.1);
        const kLoad = pick([0.6, 0.7, 0.8, 1.0]);
        const wdm = (2 * Math.PI * n) / 60;
        const Kphi = (U - I * Ru) / wdm;
        const It = kLoad * I;
        const wnt = (U - It * (Ru + Rf)) / Kphi;
        const nnt = (wnt * 60) / (2 * Math.PI);
        if (nnt < 100) return this.generate();
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `ĐC1C KTĐL có Uđm = ${U} V, nđm = ${n} v/p, Iđm = ${I} A, Rư = ${f(Ru)} Ω. Mắc thêm điện trở phụ Rf = ${f(Rf)} Ω vào mạch phần ứng khi tải có mômen Mc = ${f(kLoad, 1)}·Mđm. Tính tốc độ góc ω và tốc độ quay n của động cơ.`,
          hint: 'Φ = const nên I = (Mc/Mđm)·Iđm. Sau đó tính ω = [Uđm − I·(Rư + Rf)] / KΦđm và n = 60ω / (2π).',
          parts: [
            { label: 'Tốc độ góc ω', unit: 'rad/s', answer: fx(wnt, 2), tol: Math.max(0.8, wnt * 0.015) },
            { label: 'Tốc độ quay n', unit: 'v/p', answer: fx(nnt, 1), tol: Math.max(8, nnt * 0.015) }
          ],
          steps: [
            `ωđm = 2π × ${n} / 60 ≈ ${f(wdm, 2)} rad/s; KΦđm = (${U} − ${I} × ${f(Ru)}) / ${f(wdm, 2)} ≈ ${f(Kphi, 4)}.`,
            `Dòng điện ứng với tải Mc = ${f(kLoad, 1)}·Mđm: I = ${f(kLoad, 1)} × ${I} = ${f(It, 1)} A.`,
            `ω = [${U} − ${f(It, 1)} × (${f(Ru)} + ${f(Rf)})] / ${f(Kphi, 4)} ≈ ${f(wnt, 2)} rad/s.`,
            `n = ω × 60 / (2π) ≈ ${f(nnt, 1)} v/p.`
          ]
        };
      }
    },
    {
      id: 'gen_b2_start_m',
      lesson: 2,
      title: 'Khởi động m cấp điện trở (phương pháp giải tích)',
      difficulty: 'Trung bình',
      generate() {
        const U = pick([110, 220, 440]);
        const I = rnd(40, 140, 10);
        const Ru = rnd(0.08, 0.25, 0.02);
        const k1 = pick([2.0, 2.2, 2.4, 2.5]);
        const m = pick([2, 3, 4]);
        const I1 = k1 * I;
        const Rm = U / I1;
        if (Rm <= Ru * 1.6) return this.generate();
        const lam = Math.pow(Rm / Ru, 1 / m);
        const Rf1 = (lam - 1) * Ru;
        const Rf2 = lam * Rf1;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Tính toán mở máy cưỡng bức m = ${m} cấp điện trở cho ĐC1C KTĐL có Uđm = ${U} V, Iđm = ${I} A, Rư = ${f(Ru)} Ω, biết dòng cực đại cho phép I1 = ${f(k1, 1)}·Iđm.`,
          hint: 'Rm = Uđm / I1; λ = (Rm / Rư)^(1/m); Rf1 = (λ − 1)·Rư; Rf2 = λ·Rf1.',
          parts: [
            { label: 'Điện trở tổng cấp lớn nhất Rm', unit: 'Ω', answer: fx(Rm, 3), tol: Math.max(0.01, Rm * 0.015) },
            { label: 'Bội số dòng khởi động λ', unit: '', answer: fx(lam, 3), tol: 0.025 },
            { label: 'Điện trở cấp 1 (Rf1)', unit: 'Ω', answer: fx(Rf1, 3), tol: Math.max(0.008, Rf1 * 0.02) },
            { label: 'Điện trở cấp 2 (Rf2)', unit: 'Ω', answer: fx(Rf2, 3), tol: Math.max(0.01, Rf2 * 0.02) }
          ],
          steps: [
            `I1 = ${f(k1, 1)} × ${I} = ${f(I1, 1)} A ⇒ Rm = ${U} / ${f(I1, 1)} ≈ ${f(Rm, 4)} Ω.`,
            `λ = (${f(Rm, 4)} / ${f(Ru)})^(1/${m}) ≈ ${f(lam, 4)} (dòng chuyển cấp I2 = I1 / λ ≈ ${f(I1 / lam, 1)} A).`,
            `Rf1 = (${f(lam, 4)} − 1) × ${f(Ru)} ≈ ${f(Rf1, 4)} Ω.`,
            `Rf2 = ${f(lam, 4)} × ${f(Rf1, 4)} ≈ ${f(Rf2, 4)} Ω.`
          ]
        };
      }
    },
    {
      id: 'gen_b2_dyn_brake',
      lesson: 2,
      title: 'Tính điện trở hãm động năng KTĐL (Rh)',
      difficulty: 'Trung bình',
      generate() {
        const U = pick([220, 440]);
        const n = pick([1000, 1200, 1400, 1500]);
        const I = rnd(25, 80, 5);
        const Ru = rnd(0.25, 0.75, 0.05);
        const kLoad = pick([0.6, 0.7, 0.8, 1.0]);
        const kh = pick([2.0, 2.1, 2.2, 2.4]);
        const Ebd = U - kLoad * I * Ru;
        const Ih = kh * I;
        const Rh = Ebd / Ih - Ru;
        if (Rh <= 0.2) return this.generate();
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `ĐC1C KTĐL (Uđm = ${U} V, nđm = ${n} v/p, Iđm = ${I} A, Rư = ${f(Ru)} Ω) đang chạy xác lập với Mc = ${f(kLoad, 1)}·Mđm thì chuyển sang hãm động năng kích từ độc lập. Biết dòng hãm ban đầu |Ihđ| = ${f(kh, 1)}·Iđm. Tính sức điện động E_bđ trước khi hãm và điện trở hãm Rh.`,
          hint: 'Ixl = (Mc/Mđm)·Iđm ⇒ E_bđ = Uđm − Ixl·Rư. Khi hãm (U = 0): Rh = E_bđ / |Ihđ| − Rư.',
          parts: [
            { label: 'Sức điện động E_bđ trước khi hãm', unit: 'V', answer: fx(Ebd, 2), tol: 1.5 },
            { label: 'Điện trở hãm động năng Rh', unit: 'Ω', answer: fx(Rh, 3), tol: Math.max(0.03, Rh * 0.02) }
          ],
          steps: [
            `Trước khi hãm: Ixl = ${f(kLoad, 1)} × ${I} = ${f(kLoad * I, 1)} A.`,
            `E_bđ = ${U} − ${f(kLoad * I, 1)} × ${f(Ru)} = ${f(Ebd, 2)} V.`,
            `|Ihđ| = ${f(kh, 1)} × ${I} = ${f(Ih, 1)} A.`,
            `Rh = E_bđ / |Ihđ| − Rư = ${f(Ebd, 2)} / ${f(Ih, 1)} − ${f(Ru)} ≈ ${f(Rh, 3)} Ω.`
          ]
        };
      }
    },
    {
      id: 'gen_b3_async_slip',
      lesson: 3,
      title: 'Tốc độ đồng bộ, độ trượt s & tần số rôto (KĐB 3 pha)',
      difficulty: 'Cơ bản',
      generate() {
        const f1 = pick([50, 60]);
        const p = pick([1, 2, 3, 4]);
        const n1 = (60 * f1) / p;
        const w1 = (2 * Math.PI * f1) / p;
        const sPct = rnd(2, 6, 0.5);
        const s = sPct / 100;
        const n = n1 * (1 - s);
        const f2 = s * f1;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Động cơ không đồng bộ 3 pha có tần số nguồn f1 = ${f1} Hz, số đôi cực p = ${p}, đang quay ổn định ở tốc độ n = ${f(n, 1)} vòng/phút. Hãy tính tốc độ đồng bộ n1, tốc độ góc đồng bộ ω1, độ trượt s (%) và tần số dòng rôto f2.`,
          hint: 'n1 = 60·f1 / p; ω1 = 2π·f1 / p; s = (n1 − n) / n1; f2 = s·f1.',
          parts: [
            { label: 'Tốc độ đồng bộ n1', unit: 'v/p', answer: fx(n1, 1), tol: 1 },
            { label: 'Tốc độ góc đồng bộ ω1', unit: 'rad/s', answer: fx(w1, 2), tol: 0.8 },
            { label: 'Độ trượt s', unit: '%', answer: fx(sPct, 2), tol: 0.2 },
            { label: 'Tần số dòng điện rôto f2', unit: 'Hz', answer: fx(f2, 2), tol: 0.15 }
          ],
          steps: [
            `n1 = 60 × ${f1} / ${p} = ${f(n1, 1)} vòng/phút.`,
            `ω1 = 2π × ${f1} / ${p} ≈ ${f(w1, 2)} rad/s.`,
            `s = (${f(n1, 1)} − ${f(n, 1)}) / ${f(n1, 1)} = ${f(s, 4)} = ${f(sPct, 2)}%.`,
            `f2 = s × f1 = ${f(s, 4)} × ${f1} = ${f(f2, 2)} Hz.`
          ]
        };
      }
    },
    {
      id: 'gen_b3_kloss',
      lesson: 3,
      title: 'Tính mômen theo công thức Kloss rút gọn (α = 0)',
      difficulty: 'Trung bình',
      generate() {
        const f1 = 50;
        const p = pick([2, 3]);
        const n1 = (60 * f1) / p;
        const Mth = rnd(120, 420, 20);
        const sth = rnd(0.12, 0.28, 0.02);
        const s = rnd(0.03, 0.10, 0.01);
        const M = (2 * Mth) / (s / sth + sth / s);
        const n = n1 * (1 - s);
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Một động cơ không đồng bộ 3 pha công suất lớn (bỏ qua R1) có f1 = ${f1} Hz, p = ${p}, mômen tới hạn Mth = ${Mth} N·m, độ trượt tới hạn sth = ${f(sth, 2)}. Khi động cơ quay ở tốc độ n = ${f(n, 1)} v/p, hãy tính độ trượt s và mômen điện từ M theo công thức Kloss rút gọn.`,
          hint: 'n1 = 60·f1 / p; s = (n1 − n) / n1; M = 2·Mth / (s/sth + sth/s).',
          parts: [
            { label: 'Độ trượt s (dạng thập phân)', unit: '', answer: fx(s, 3), tol: 0.004 },
            { label: 'Mômen điện từ M', unit: 'N·m', answer: fx(M, 2), tol: Math.max(2, M * 0.02) }
          ],
          steps: [
            `n1 = 60 × 50 / ${p} = ${n1} v/p.`,
            `s = (${n1} − ${f(n, 1)}) / ${n1} = ${f(s, 3)}.`,
            `Thay vào Kloss rút gọn: M = (2 × ${Mth}) / (${f(s, 3)}/${f(sth, 2)} + ${f(sth, 2)}/${f(s, 3)}) = ${2 * Mth} / ${f(s / sth + sth / s, 3)} ≈ ${f(M, 2)} N·m.`
          ]
        };
      }
    },
    {
      id: 'gen_b4_td_alpha',
      lesson: 4,
      title: 'Tìm điện áp Ud và góc mở α hệ T-Đ (dòng liên tục)',
      difficulty: 'Khá',
      generate() {
        const Ud0 = pick([245, 260, 300, 515]);
        const Kphi = rnd(1.5, 3.2, 0.1);
        const Rsum = rnd(0.35, 0.85, 0.05);
        const I = rnd(12, 45, 3);
        const alphaTarget = rnd(15, 60, 5);
        const Ud = Ud0 * Math.cos((alphaTarget * Math.PI) / 180);
        const w = (Ud - Rsum * I) / Kphi;
        if (w < 10) return this.generate();
        const Mc = Kphi * I;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Hệ truyền động T-Đ làm việc ở chế độ dòng liên tục có Ud0 = ${Ud0} V, RΣ = ${f(Rsum)} Ω, KΦđm = ${f(Kphi, 1)} V·s/rad. Để động cơ chạy ở tốc độ góc ω = ${f(w, 2)} rad/s với mômen tải Mc = ${f(Mc, 2)} N·m, hãy tính dòng điện I, điện áp chỉnh lưu Ud và góc điều khiển α.`,
          hint: 'I = Mc / KΦđm; Ud = KΦđm·ω + RΣ·I; α = arccos(Ud / Ud0).',
          parts: [
            { label: 'Dòng điện phần ứng I', unit: 'A', answer: fx(I, 2), tol: 0.4 },
            { label: 'Điện áp chỉnh lưu Ud', unit: 'V', answer: fx(Ud, 2), tol: 1.5 },
            { label: 'Góc điều khiển α', unit: 'độ', answer: fx(alphaTarget, 1), tol: 1.2 }
          ],
          steps: [
            `I = Mc / KΦđm = ${f(Mc, 2)} / ${f(Kphi, 1)} = ${f(I, 2)} A.`,
            `Ud = KΦđm·ω + RΣ·I = ${f(Kphi, 1)} × ${f(w, 2)} + ${f(Rsum)} × ${f(I, 2)} ≈ ${f(Ud, 2)} V.`,
            `cos α = Ud / Ud0 = ${f(Ud, 2)} / ${Ud0} ≈ ${f(Ud / Ud0, 4)} ⇒ α ≈ ${f(alphaTarget, 1)}°.`
          ]
        };
      }
    },
    {
      id: 'gen_b5_chopper',
      lesson: 5,
      title: 'Hệ xung áp – ĐC1C (Utb, ω₀, ω, Rtđ)',
      difficulty: 'Cơ bản',
      generate() {
        const U = pick([110, 220, 400]);
        const gamma = rnd(0.25, 0.85, 0.05);
        const Kphi = rnd(1.1, 2.4, 0.1);
        const Rsum = rnd(0.3, 0.9, 0.1);
        const M = rnd(15, 60, 5);
        const R0 = rnd(2, 8, 1);
        const Utb = gamma * U;
        const w0 = Utb / Kphi;
        const w = w0 - (Rsum / (Kphi * Kphi)) * M;
        const Rtd = gamma * R0;
        if (w <= 5) return this.generate();
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Hệ truyền động xung áp – động cơ DC (chế độ dòng liên tục) có nguồn U = ${U} V, độ rộng xung γ = ${f(gamma, 2)}, KΦđm = ${f(Kphi, 1)} V·s/rad, RΣ = ${f(Rsum, 1)} Ω, mômen tải M = ${M} N·m. Ngoài ra, xét thêm mạch băm điện trở rôto có R0 = ${R0} Ω với cùng γ. Tính Utb, ω0, tốc độ ω và Rtđ.`,
          hint: 'Utb = γ·U; ω0 = γU / KΦđm; ω = ω0 − [RΣ / (KΦđm)²]·M; Rtđ = γ·R0.',
          parts: [
            { label: 'Điện áp trung bình Utb', unit: 'V', answer: fx(Utb, 2), tol: 1 },
            { label: 'Tốc độ không tải lý tưởng ω₀', unit: 'rad/s', answer: fx(w0, 2), tol: 0.8 },
            { label: 'Tốc độ động cơ ω', unit: 'rad/s', answer: fx(w, 2), tol: 0.8 },
            { label: 'Điện trở tương đương Rtđ = γ·R0', unit: 'Ω', answer: fx(Rtd, 2), tol: 0.08 }
          ],
          steps: [
            `Utb = γ × U = ${f(gamma, 2)} × ${U} = ${f(Utb, 2)} V.`,
            `ω0 = Utb / KΦđm = ${f(Utb, 2)} / ${f(Kphi, 1)} ≈ ${f(w0, 2)} rad/s.`,
            `ω = ${f(w0, 2)} − [${f(Rsum, 1)} / (${f(Kphi, 1)})²] × ${M} ≈ ${f(w, 2)} rad/s.`,
            `Rtđ = γ × R0 = ${f(gamma, 2)} × ${R0} = ${f(Rtd, 2)} Ω.`
          ]
        };
      }
    },
    {
      id: 'gen_b5_blt',
      lesson: 5,
      title: 'Dòng biên liên tục IBLT & điểm B(ωBLT, MBLT) (hệ XA–Đ)',
      difficulty: 'Trung bình',
      generate() {
        const U = pick([110, 220, 440]);
        const Ru = rnd(0.2, 0.8, 0.1);
        const LuMh = pick([6, 8, 10, 12, 16]);
        const Lu = LuMh / 1000;
        const freq = pick([200, 250, 300, 400]);
        const Tck = 1 / freq;
        const Tu = Lu / Ru;
        const gamma = rnd(0.25, 0.75, 0.05);
        const Kphi = rnd(1.0, 2.2, 0.1);
        const Inm = U / Ru;
        const Iblt = (Inm * gamma * (1 - gamma) / (2 * Tu)) * Tck;
        const wblt = (U * gamma) / Kphi - (Ru / Kphi) * Iblt;
        const Mblt = Kphi * Iblt;
        if (wblt <= 5) return this.generate();
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Hệ xung áp – động cơ DC có U = ${U} V, Rư = ${f(Ru, 1)} Ω, Lư = ${LuMh} mH, tần số f = ${freq} Hz, KΦđm = ${f(Kphi, 1)} V·s/rad. Xét tại độ rộng xung γ = ${f(gamma, 2)}. Hãy tính dòng biên liên tục IBLT, tốc độ góc biên ωBLT và mômen biên MBLT.`,
          hint: 'Tư = Lư / Rư; Tck = 1 / f; Inm = U / Rư; IBLT = [Inm·γ(1 − γ) / (2Tư)]·Tck; ωBLT = γU / KΦđm − (Rư / KΦđm)·IBLT; MBLT = KΦđm·IBLT.',
          parts: [
            { label: 'Dòng biên liên tục IBLT', unit: 'A', answer: fx(Iblt, 2), tol: Math.max(0.2, Iblt * 0.025) },
            { label: 'Tốc độ góc biên ωBLT', unit: 'rad/s', answer: fx(wblt, 2), tol: Math.max(0.8, wblt * 0.015) },
            { label: 'Mômen biên MBLT', unit: 'N·m', answer: fx(Mblt, 2), tol: Math.max(0.3, Mblt * 0.025) }
          ],
          steps: [
            `Tư = Lư / Rư = ${f(Lu, 4)} / ${f(Ru, 1)} = ${f(Tu, 4)} s; Tck = 1 / ${freq} = ${f(Tck, 5)} s; Inm = ${U} / ${f(Ru, 1)} = ${f(Inm, 1)} A.`,
            `IBLT = [${f(Inm, 1)} × ${f(gamma, 2)} × ${f(1 - gamma, 2)} / (2 × ${f(Tu, 4)})] × ${f(Tck, 5)} ≈ ${f(Iblt, 2)} A.`,
            `ωBLT = (${U} × ${f(gamma, 2)}) / ${f(Kphi, 1)} − (${f(Ru, 1)} / ${f(Kphi, 1)}) × ${f(Iblt, 2)} ≈ ${f(wblt, 2)} rad/s.`,
            `MBLT = KΦđm × IBLT = ${f(Kphi, 1)} × ${f(Iblt, 2)} ≈ ${f(Mblt, 2)} N·m.`
          ]
        };
      }
    },
    {
      id: 'gen_b5_rotor_chopper',
      lesson: 5,
      title: 'Điều chỉnh trơn điện trở rôto bằng xung áp (tđ, tn, Rtđ)',
      difficulty: 'Cơ bản',
      generate() {
        const R0 = rnd(2, 12, 0.5);
        const Tms = pick([2, 4, 5, 10]);
        const rho = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
        const td = Tms * rho;
        const tn = Tms - td;
        const Rtd = R0 * rho;
        const freq = 1000 / Tms;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Trong sơ đồ điều chỉnh xung điện trở mạch rôto động cơ KĐB 3 pha (CT 5.3), điện trở nối song song với khóa bán dẫn T1 là R0 = ${f(R0, 1)} Ω. Chu kỳ đóng cắt Tck = ${Tms} ms, thời gian đóng khóa tđ = ${f(td, 2)} ms. Tính thời gian ngắt tn, hệ số lấp đầy ρ = tđ/Tck, tần số đóng cắt f và điện trở tương đương Rtđ.`,
          hint: 'tn = Tck − tđ; ρ = tđ / (tđ + tn) = tđ / Tck; f = 1 / Tck; Rtđ = ρ·R0.',
          parts: [
            { label: 'Thời gian ngắt khóa tn', unit: 'ms', answer: fx(tn, 2), tol: 0.05 },
            { label: 'Hệ số lấp đầy ρ = tđ/Tck', unit: '', answer: fx(rho, 3), tol: 0.01 },
            { label: 'Tần số đóng cắt f', unit: 'Hz', answer: fx(freq, 1), tol: 1 },
            { label: 'Điện trở tương đương Rtđ', unit: 'Ω', answer: fx(Rtd, 2), tol: 0.08 }
          ],
          steps: [
            `tn = Tck − tđ = ${Tms} − ${f(td, 2)} = ${f(tn, 2)} ms.`,
            `ρ = tđ / Tck = ${f(td, 2)} / ${Tms} = ${f(rho, 3)}.`,
            `f = 1 / (${Tms} × 10⁻³) = ${f(freq, 1)} Hz.`,
            `Rtđ = ρ × R0 = ${f(rho, 3)} × ${f(R0, 1)} = ${f(Rtd, 2)} Ω.`
          ]
        };
      }
    },
    {
      id: 'gen_b5_ac_loss_pole',
      lesson: 5,
      title: 'Điều chỉnh điện áp, tổn thất trượt ΔPs & đổi nối Δ → YY / Y → YY',
      difficulty: 'Trung bình',
      generate() {
        const Mth = rnd(120, 360, 20);
        const ubRatio = pick([0.6, 0.7, 0.75, 0.8, 0.85]);
        const Mthu = Mth * ubRatio * ubRatio;
        const f1 = 50;
        const p = pick([2, 3]);
        const w1 = (2 * Math.PI * f1) / p;
        const s = pick([0.1, 0.15, 0.2, 0.25, 0.3]);
        const Mc = rnd(40, 120, 10);
        const dPs = Mc * w1 * s;
        const mode = pick(['DY', 'YY']);
        const MthAfter = mode === 'DY' ? (2 * Mth) / 3 : 2 * Mth;
        const modeLabel = mode === 'DY' ? 'Δ → YY' : 'Y → YY';
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Một động cơ KĐB 3 pha có f1 = 50 Hz, p = ${p}, mômen tới hạn tự nhiên Mth = ${Mth} N·m. (a) Giảm điện áp stato còn Ub = ${f(ubRatio, 2)}·Uđm thì Mth,u bằng bao nhiêu? (b) Khi chạy với tải Mc = ${Mc} N·m ở độ trượt s = ${f(s, 2)}, tổn thất công suất trượt ΔPs là bao nhiêu? (c) Nếu đổi nối dây quấn kiểu ${modeLabel} (giữ nguyên điện áp nguồn), mômen tới hạn mới Mth,YY bằng bao nhiêu?`,
          hint: 'Mth,u = Mth·(Ub/Uđm)² (CT 5.1); ω1 = 2πf1/p; ΔPs = Mc·ω1·s (CT 5.4); đổi Δ→YY: Mth,YY = (2/3)·Mth, còn Y→YY: Mth,YY = 2·Mth.',
          parts: [
            { label: 'a) Mômen tới hạn khi giảm áp Mth,u', unit: 'N·m', answer: fx(Mthu, 2), tol: Math.max(1.5, Mthu * 0.02) },
            { label: 'b) Tổn thất công suất trượt ΔPs', unit: 'W', answer: fx(dPs, 1), tol: Math.max(10, dPs * 0.02) },
            { label: `c) Mômen tới hạn sau đổi nối (${modeLabel})`, unit: 'N·m', answer: fx(MthAfter, 2), tol: Math.max(1.5, MthAfter * 0.02) }
          ],
          steps: [
            `a) Theo (5.1): Mth,u = ${Mth} × (${f(ubRatio, 2)})² = ${f(Mthu, 2)} N·m.`,
            `b) ω1 = 2π × 50 / ${p} ≈ ${f(w1, 2)} rad/s ⇒ ΔPs = Mc·ω1·s = ${Mc} × ${f(w1, 2)} × ${f(s, 2)} ≈ ${f(dPs, 1)} W.`,
            mode === 'DY'
              ? `c) Đổi nối Δ → YY (CT 5.18): tốc độ tăng gấp đôi, sth không đổi, Mth,YY = (2/3)·Mth = (2/3) × ${Mth} ≈ ${f(MthAfter, 2)} N·m.`
              : `c) Đổi nối Y → YY (CT 5.20): tốc độ tăng gấp đôi, sth không đổi, Mth,YY = 2·Mth = 2 × ${Mth} = ${f(MthAfter, 2)} N·m.`
          ]
        };
      }
    },
    {
      id: 'gen_b5_vsi_freq',
      lesson: 5,
      title: 'Luật điều chỉnh U/f (CT 5.58) & điện áp biến tần nguồn áp',
      difficulty: 'Khá',
      generate() {
        const Usdm = pick([220, 380]);
        const fdm = 50;
        const fs = pick([20, 25, 30, 35, 40]);
        const x = pick([0, 1, 2]);
        const xName = x === 0 ? 'mômen hằng số (x = 0)' : x === 1 ? 'tuyến tính (x = 1)' : 'quạt gió/bơm li tâm (x = 2)';
        const exp = 1 + x / 2;
        const Us = Usdm * Math.pow(fs / fdm, exp);
        const ud = pick([300, 400, 515, 540, 600]);
        const Uab1 = (Math.sqrt(6) / Math.PI) * ud;
        const Uab = (Math.sqrt(6) / 3) * ud;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Động cơ KĐB 3 pha (Usđm = ${Usdm} V, fsđm = 50 Hz) kéo tải ${xName}, được điều chỉnh tần số xuống fs = ${fs} Hz giữ khả năng quá tải mômen không đổi. Sau đó xét bộ biến tần nguồn áp có ud = ${ud} V. Tính điện áp stato Us yêu cầu, điện áp dây hiệu dụng sóng cơ bản U¹ab và hiệu dụng toàn chuỗi Uab.`,
          hint: 'Us = Usđm·(fs/fsđm)^(1 + x/2) (CT 5.58); U¹ab = (√6/π)·ud ≈ 0,78·ud (CT 5.61); Uab = (√6/3)·ud ≈ 0,816·ud (CT 5.62).',
          parts: [
            { label: `Điện áp stato Us tại ${fs} Hz`, unit: 'V', answer: fx(Us, 2), tol: Math.max(1.5, Us * 0.02) },
            { label: 'Hiệu dụng sóng cơ bản U¹ab', unit: 'V', answer: fx(Uab1, 2), tol: 2.5 },
            { label: 'Hiệu dụng toàn chuỗi Uab', unit: 'V', answer: fx(Uab, 2), tol: 2.5 }
          ],
          steps: [
            `Số mũ theo (5.58): 1 + x/2 = 1 + ${x}/2 = ${f(exp, 1)}.`,
            `Us = ${Usdm} × (${fs} / 50)^${f(exp, 1)} ≈ ${f(Us, 2)} V.`,
            `Theo (5.61): U¹ab = (√6 / π) × ${ud} ≈ 0,7797 × ${ud} ≈ ${f(Uab1, 2)} V.`,
            `Theo (5.62): Uab = (√6 / 3) × ${ud} ≈ 0,8165 × ${ud} ≈ ${f(Uab, 2)} V.`
          ]
        };
      }
    },
    {
      id: 'gen_b6_mdt',
      lesson: 6,
      title: 'Tính mômen đẳng trị Mđt & kiểm nghiệm phát nóng',
      difficulty: 'Cơ bản',
      generate() {
        const ts = [rnd(10, 30, 5), rnd(10, 40, 5), rnd(15, 45, 5), rnd(5, 20, 5)];
        const Ms = [rnd(30, 70, 5), rnd(50, 110, 5), rnd(20, 60, 5), rnd(80, 140, 10)];
        const Tck = ts.reduce((a, b) => a + b, 0);
        const sumM2t = ts.reduce((s, t, i) => s + Ms[i] * Ms[i] * t, 0);
        const Mdt = Math.sqrt(sumM2t / Tck);
        const eps = ((ts[0] + ts[1] + ts[3]) / Tck) * 100;
        return {
          title: this.title,
          lesson: this.lesson,
          difficulty: this.difficulty,
          prompt: `Một động cơ làm việc theo chu kỳ gồm 4 giai đoạn: t = [${ts.join(', ')}] s ứng với mômen tải Mc = [${Ms.join(', ')}] N·m. Tính chu kỳ Tck và mômen đẳng trị Mđt (dùng để kiểm nghiệm phát nóng theo điều kiện Mđt ≤ Mđm).`,
          hint: 'Tck = Σti; Mđt = √(ΣMi²·ti / Tck).',
          parts: [
            { label: 'Tổng chu kỳ Tck', unit: 's', answer: Tck, tol: 0.1 },
            { label: 'Mômen đẳng trị Mđt', unit: 'N·m', answer: fx(Mdt, 2), tol: 0.6 }
          ],
          steps: [
            `Tck = ${ts.join(' + ')} = ${Tck} s.`,
            `ΣMi²·ti = ${Ms.map((m, i) => `${m}²×${ts[i]}`).join(' + ')} = ${sumM2t.toLocaleString('vi-VN')} N²·m²·s.`,
            `Mđt = √(${sumM2t.toLocaleString('vi-VN')} / ${Tck}) ≈ ${f(Mdt, 2)} N·m.`
          ]
        };
      }
    },
    {
      id: 'gen_b79_lab',
      lesson: 7,
      title: 'Quy đổi ω và tính mômen M (bảng đo thực hành Bài 7 & 9)',
      difficulty: 'Cơ bản',
      generate() {
        const n = pick([600, 750, 900, 1050, 1200, 1350, 1420]);
        const V2 = rnd(80, 210, 10);
        const A2 = rnd(0.8, 3.6, 0.2);
        const w = 0.105 * n;
        const P = V2 * A2;
        const M = P / w;
        return {
          title: this.title,
          lesson: pick([7, 9]),
          difficulty: this.difficulty,
          prompt: `Trong bảng đo thực hành, sinh viên ghi được tốc độ quay n = ${n} vòng/phút, dòng phần ứng A2 = ${f(A2, 1)} A và điện áp phần ứng V2 = ${V2} V. Hãy tính tốc độ góc ω (dùng hệ số 0,105 trong giáo trình), công suất P = A2·V2 và mômen M.`,
          hint: 'ω = 2πn / 60 ≈ 0,105·n; P = A2·V2; M = P / ω.',
          parts: [
            { label: 'Tốc độ góc ω', unit: 'rad/s', answer: fx(w, 2), tol: 0.8 },
            { label: 'Công suất P = A2·V2', unit: 'W', answer: fx(P, 2), tol: 1.5 },
            { label: 'Mômen M = P / ω', unit: 'N·m', answer: fx(M, 3), tol: Math.max(0.05, M * 0.02) }
          ],
          steps: [
            `ω = 0,105 × ${n} = ${f(w, 2)} rad/s (giá trị chính xác 2πn/60 ≈ ${f((2 * Math.PI * n) / 60, 2)} rad/s).`,
            `P = A2 × V2 = ${f(A2, 1)} × ${V2} = ${f(P, 2)} W.`,
            `M = P / ω = ${f(P, 2)} / ${f(w, 2)} ≈ ${f(M, 3)} N·m.`
          ]
        };
      }
    }
  ];
})();
