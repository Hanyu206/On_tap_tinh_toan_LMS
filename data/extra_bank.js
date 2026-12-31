// Ngân hàng câu hỏi THÊM (dự đoán & mở rộng) tách biệt cho cả 9 bài Truyền động điện
// Gồm đủ 4 dạng: single (chọn 1 / đúng-sai), multi (chọn nhiều), drag (ghép/sắp xếp), fill (điền từ/công thức)

window.EXTRA_BANK = [
  {
    "id": "ex_b1_1",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong hệ tọa độ [M, ω] của động cơ điện, cặp góc phần tư nào ứng với TRẠNG THÁI ĐỘNG CƠ (M·ω > 0)?",
    "answers": [
      {
        "text": "Góc phần tư I và III",
        "correct": true
      },
      {
        "text": "Góc phần tư I và IV",
        "correct": false
      },
      {
        "text": "Góc phần tư II và IV",
        "correct": false
      },
      {
        "text": "Góc phần tư II và III",
        "correct": false
      }
    ],
    "explanation": "Bài 1 (Hình 4 góc phần tư tr.10): Góc I (M>0, ω>0) và góc III (M<0, ω<0) có M·ω > 0 là trạng thái động cơ."
  },
  {
    "id": "ex_b1_2",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong phương trình đặc tính cơ máy sản xuất Mc = Mc0 + (Mcđm − Mc0)(ωc / ωcđm)^x, bơm ly tâm và quạt gió ứng với giá trị x nào?",
    "answers": [
      {
        "text": "x = 0",
        "correct": false
      },
      {
        "text": "x = 1",
        "correct": false
      },
      {
        "text": "x = 2",
        "correct": true
      },
      {
        "text": "x = −1",
        "correct": false
      }
    ],
    "explanation": "Bài 1 (mục 1.3): x = 2 ⇒ Mc tỉ lệ bình phương tốc độ (quạt gió, máy bơm ly tâm)."
  },
  {
    "id": "ex_b1_3",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép giá trị số mũ x của đặc tính cơ máy sản xuất với nhóm tải tương ứng:",
    "groups": [
      {
        "zone": "x = 0 (Mc = const, βc = 0)",
        "items": [
          "Cơ cấu nâng hạ hàng (tời, cần trục), ăn dao máy cắt gọt"
        ]
      },
      {
        "zone": "x = 1 (βc = const > 0)",
        "items": [
          "Máy phát ĐC1C KTĐL tải thuần trở, ma sát trượt"
        ]
      },
      {
        "zone": "x = 2 (Mc ~ ω²)",
        "items": [
          "Quạt gió, máy bơm ly tâm"
        ]
      },
      {
        "zone": "x = −1 (Pc = const, βc < 0)",
        "items": [
          "Truyền động chính máy tiện, phay, khoan"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 1 (mục 1.3): Ghi nhớ 4 giá trị đặc trưng x = 0, 1, 2, −1."
  },
  {
    "id": "ex_b1_4",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Khi giảm từ thông Φ của động cơ 1 chiều KTĐL (giữ Uư = Uđm, Rf = 0), những đại lượng nào THAY ĐỔI? (chọn 2 đáp án đúng)",
    "answers": [
      {
        "text": "Tốc độ không tải lý tưởng ω0 tăng",
        "correct": true
      },
      {
        "text": "Dòng điện ngắn mạch Inm tăng",
        "correct": false
      },
      {
        "text": "Độ lớn độ cứng |β| giảm (đặc tính mềm hơn)",
        "correct": true
      },
      {
        "text": "Mômen ngắn mạch Mnm giữ nguyên không đổi",
        "correct": false
      }
    ],
    "explanation": "Bài 1 (mục 1.6.3): Giảm Φ ⇒ ω0 tăng χ lần, |β| giảm χ² lần, Mnm giảm χ lần; riêng Inm = Uđm/Rư không đổi."
  },
  {
    "id": "ex_b1_5",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Khi tăng điện trở phụ Rf trong mạch phần ứng ĐC1C KTĐL (giữ Uư = Uđm, Φ = Φđm), chọn 2 nhận định ĐÚNG:",
    "answers": [
      {
        "text": "Tốc độ không tải lý tưởng ω0 không đổi",
        "correct": true
      },
      {
        "text": "Độ cứng đặc tính cơ β không đổi (các đường song song)",
        "correct": false
      },
      {
        "text": "Dòng ngắn mạch Inm và mômen ngắn mạch Mnm đều giảm",
        "correct": true
      },
      {
        "text": "Dùng để điều chỉnh tốc độ trên tốc độ định mức",
        "correct": false
      }
    ],
    "explanation": "Bài 1: Thêm Rf làm mềm đặc tính (|β| giảm), giảm Inm và Mnm, giữ nguyên ω0, chỉ giảm tốc dưới ωđm."
  },
  {
    "id": "ex_b1_6",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền hệ số thích hợp vào công thức tính gần đúng điện trở phần ứng ĐC1C (khi biết ηđm, Uđm, Iđm): Rư ≈ ........ × (1 − ηđm) × (Uđm / Iđm)",
    "fillAnswers": [
      "0,5",
      "0.5",
      "1/2"
    ],
    "explanation": "Bài 1 (công thức 1.34): Rư ≈ 0,5 · (1 − ηđm) · (Uđm / Iđm)."
  },
  {
    "id": "ex_b1_7",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền tên trạng thái: Khi Pđiện < 0 và Pcơ < 0, động cơ đang làm việc ở trạng thái ........",
    "fillAnswers": [
      "hãm tái sinh",
      "Hãm tái sinh"
    ],
    "explanation": "Bài 1 (bảng trạng thái làm việc tr.8–9): Hãm tái sinh trả năng lượng điện về lưới (Pđiện < 0, Pcơ < 0)."
  },
  {
    "id": "ex_b1_8",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong công thức liên hệ giữa hệ số sức điện động Ke và hệ số kết cấu K của ĐC1C (Eư = KΦω = KeΦn), quan hệ ĐÚNG về mặt toán học là gì?",
    "answers": [
      {
        "text": "Ke = K / 9,55 ≈ 0,1047·K",
        "correct": true
      },
      {
        "text": "Ke = 9,55·K",
        "correct": false
      },
      {
        "text": "Ke = 0,155·K",
        "correct": false
      },
      {
        "text": "Ke = 60·K",
        "correct": false
      }
    ],
    "explanation": "Vì ω = 2πn/60 = n/9,55 nên KΦω = (K/9,55)Φn ⇒ Ke = K/9,55 ≈ 0,1047·K (lưu ý PDF tr.14 in nhầm 0,155K)."
  },
  {
    "id": "ex_b1_9",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép đại lượng ở hệ đơn vị tương đối của ĐC1C KTĐL (khi Φ = Φđm) với biểu thức đúng:",
    "groups": [
      {
        "zone": "Điện trở cơ bản Rcb",
        "items": [
          "Uđm / Iđm"
        ]
      },
      {
        "zone": "Phương trình ĐTCĐ tương đối",
        "items": [
          "ω* = 1 − R* · I*"
        ]
      },
      {
        "zone": "Độ cứng tự nhiên βTN",
        "items": [
          "−(KΦđm)² / Rư"
        ]
      },
      {
        "zone": "Hằng số từ thông định mức KΦđm",
        "items": [
          "(Uđm − Iđm·Rư) / ωđm"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 1 (mục 1.6.2 & 1.6.4): Các công thức nền tảng khi tính toán và dựng ĐTC."
  },
  {
    "id": "ex_b1_10",
    "lesson": 1,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Bẫy lý thuyết: Ở trạng thái xác lập của hệ truyền động điện quay (J = const), điều nào sau đây chắc chắn ĐÚNG?",
    "answers": [
      {
        "text": "Tốc độ động cơ ω luôn bằng 0",
        "correct": false
      },
      {
        "text": "Mđ = Mc nên dω/dt = 0 và ω = const",
        "correct": true
      },
      {
        "text": "Mđ > Mc nên tốc độ tăng dần",
        "correct": false
      },
      {
        "text": "Công suất điện bằng 0",
        "correct": false
      }
    ],
    "explanation": "Bài 1 (mục 1.5.3): Trạng thái xác lập khi Mđ − Mc = 0 ⇒ dω/dt = 0 ⇒ ω = ωxl = const."
  },
  {
    "id": "ex_b2_1",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Tại sao KHÔNG cho phép động cơ điện một chiều kích từ nối tiếp làm việc ở chế độ không tải?",
    "answers": [
      {
        "text": "Vì dòng điện ngắn mạch quá lớn làm cháy cổ góp ngay lập tức",
        "correct": false
      },
      {
        "text": "Vì khi không tải, từ thông chỉ còn Φdư rất nhỏ nên tốc độ vọt lên rất cao gây mất an toàn cơ khí",
        "correct": true
      },
      {
        "text": "Vì mômen điện từ bằng vô cùng khi Iư = 0",
        "correct": false
      },
      {
        "text": "Vì động cơ tự chuyển sang hãm tái sinh trả năng lượng quá mạnh",
        "correct": false
      }
    ],
    "explanation": "Bài 2 (mục 2.3.1): Φ = C·Iư ⇒ khi Iư rất nhỏ chỉ còn Φdư ⇒ ωkt = Uư / (KΦdư) rất lớn."
  },
  {
    "id": "ex_b2_2",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 ưu điểm nổi bật của động cơ điện một chiều kích từ nối tiếp (KTNT) so với kích từ độc lập (KTĐL):",
    "answers": [
      {
        "text": "Khả năng quá tải và khởi động lớn (vùng chưa bão hòa M tỉ lệ I²)",
        "correct": true
      },
      {
        "text": "Tốc độ hoàn toàn không đổi khi tải biến đổi mạnh",
        "correct": false
      },
      {
        "text": "Ít bị ảnh hưởng khả năng chịu tải khi điện áp lưới sụt giảm",
        "correct": true
      },
      {
        "text": "Có thể hãm tái sinh dễ dàng khi hạ tải nặng",
        "correct": false
      }
    ],
    "explanation": "Bài 2 (mục 2.3): KTNT hợp tải nặng/giao thông đường dây dài; nhược điểm là không chạy không tải và không có hãm tái sinh."
  },
  {
    "id": "ex_b2_3",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Khi khởi động động cơ 1 chiều KTĐL nhiều cấp bằng phương pháp giải tích, nếu biết bội số dòng điện khởi động λ và điện trở phần ứng Rư, công thức cấp thứ nhất là: Rf1 = (........ − 1) · Rư",
    "fillAnswers": [
      "λ",
      "lambda",
      "lam đa"
    ],
    "explanation": "Bài 2 (công thức 2.11e): Rfi = λ^(i−1)·(λ − 1)·Rư ⇒ Rf1 = (λ − 1)·Rư."
  },
  {
    "id": "ex_b2_4",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Sắp xếp thứ tự đúng các bước tính toán m cấp điện trở khởi động cưỡng bức cho ĐC1C KTĐL (biết I1 và m):",
    "groups": [
      {
        "zone": "Bước 1",
        "items": [
          "Xác định dòng cực đại I1 ≤ (2 ÷ 2,5)Iđm và tính Rm = Uđm / I1"
        ]
      },
      {
        "zone": "Bước 2",
        "items": [
          "Tính bội số dòng khởi động λ = (Rm / Rư)^(1/m)"
        ]
      },
      {
        "zone": "Bước 3",
        "items": [
          "Tính từng cấp điện trở Rfi = λ^(i−1)·(λ − 1)·Rư"
        ]
      },
      {
        "zone": "Bước 4",
        "items": [
          "Kiểm tra lại tổng Rư + ΣRfi = Rm và dòng chuyển cấp I2 = I1 / λ"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 2 (mục 2.1.2 — Phương pháp giải tích)."
  },
  {
    "id": "ex_b2_5",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép đúng đặc điểm của từng trạng thái hãm động cơ điện một chiều KTĐL:",
    "groups": [
      {
        "zone": "Hãm tái sinh",
        "items": [
          "Xảy ra khi ω > ω0 (Eư > Uư), trả điện năng về lưới, kinh tế nhất"
        ]
      },
      {
        "zone": "Hãm ngược",
        "items": [
          "Eư cùng chiều Uư, tiêu thụ cả điện lưới và cơ năng thành nhiệt trên Rư + Rf"
        ]
      },
      {
        "zone": "Hãm động năng KTĐL",
        "items": [
          "Cắt phần ứng khỏi lưới đóng vào Rh, giữ nguyên nguồn kích từ"
        ]
      },
      {
        "zone": "Hãm động năng tự kích",
        "items": [
          "Cắt cả phần ứng lẫn kích từ khỏi lưới, vẫn hãm được khi mất điện lưới"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 2 (mục 2.2): So sánh 4 kiểu hãm thường gặp nhất trong đề thi."
  },
  {
    "id": "ex_b2_6",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Khi thực hiện hãm động năng kích từ độc lập cho ĐC1C KTĐL, nếu giảm điện trở hãm Rh thì đặc tính cơ hãm thay đổi thế nào?",
    "answers": [
      {
        "text": "Đặc tính càng cứng hơn, hãm nhanh hơn (nhưng phải kiểm tra |Ihđ| ≤ 2 ÷ 2,5 Iđm)",
        "correct": true
      },
      {
        "text": "Đặc tính càng mềm hơn, thời gian hãm kéo dài",
        "correct": false
      },
      {
        "text": "Tốc độ không tải lý tưởng ω0 tăng lên",
        "correct": false
      },
      {
        "text": "Động cơ chuyển sang hãm tái sinh",
        "correct": false
      }
    ],
    "explanation": "Bài 2 (mục 2.2.3): ω = −[(Rư + Rh)/(KΦ)²]·M ⇒ Rh nhỏ thì |β| lớn (đặc tính cứng) nhưng dòng ban đầu lớn."
  },
  {
    "id": "ex_b2_7",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Đúng hay sai: Trong hãm động năng tự kích của ĐC1C KTĐL, đường đặc tính cơ là đường thẳng tuyến tính vì từ thông Φ không đổi.",
    "answers": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ],
    "explanation": "Bài 2 (mục 2.2.3): Trong hãm tự kích, dòng kích từ giảm theo tốc độ nên Φ giảm ⇒ đặc tính cơ là đường phi tuyến."
  },
  {
    "id": "ex_b2_8",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Khi tính toán điện trở khởi động bình thường (cho trước số cấp m và dòng chuyển cấp I2), công thức tìm bội số λ là:",
    "answers": [
      {
        "text": "λ = (Uđm / (Rư · I2))^(1 / (m + 1))",
        "correct": true
      },
      {
        "text": "λ = (Uđm / (Rư · I2))^(1 / m)",
        "correct": false
      },
      {
        "text": "λ = (Rư · I2) / Uđm",
        "correct": false
      },
      {
        "text": "λ = m · (I2 / Iđm)",
        "correct": false
      }
    ],
    "explanation": "Bài 2 (mục 2.1.2): Thay I1 = λ·I2 vào λ^m = Uđm / (Rư·I1) sẽ được λ^(m+1) = Uđm / (Rư·I2)."
  },
  {
    "id": "ex_b2_9",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 điều kiện ĐÚNG khi tính toán hãm ngược bằng cách đảo chiều điện áp phần ứng ĐC1C KTĐL:",
    "answers": [
      {
        "text": "Phải mắc thêm điện trở phụ Rf để hạn chế |Ihđ| ≤ (2 ÷ 2,5)Iđm",
        "correct": true
      },
      {
        "text": "Không cần điện trở phụ vì Eư ngược chiều Uư nên dòng tự giảm",
        "correct": false
      },
      {
        "text": "Tổn thất năng lượng lớn nhất trong các phương pháp hãm",
        "correct": true
      },
      {
        "text": "Vẫn hãm được bình thường ngay cả khi mất điện lưới hoàn toàn",
        "correct": false
      }
    ],
    "explanation": "Bài 2 (mục 2.2.2): Đảo áp làm Eư cùng chiều Uư ⇒ bắt buộc thêm Rf, tốn năng lượng nhất và cần có điện lưới."
  },
  {
    "id": "ex_b2_10",
    "lesson": 2,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền công thức: Trong ĐC1C kích từ nối tiếp ở vùng mạch từ chưa bão hòa (Φ = C·Iư), dòng điện phần ứng liên hệ với mômen theo biểu thức Iư = √(M / (........))",
    "fillAnswers": [
      "K.C",
      "KC",
      "K·C",
      "K*C",
      "K C"
    ],
    "explanation": "Bài 2 (công thức 2.30): M = KΦIư = K·C·Iư² ⇒ Iư = √(M / (K·C))."
  },
  {
    "id": "ex_b3_1",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép khoảng giá trị độ trượt s với chế độ làm việc tương ứng của động cơ không đồng bộ 3 pha:",
    "groups": [
      {
        "zone": "s < 0 (ω > ω1)",
        "items": [
          "Hãm tái sinh (trả công suất tác dụng về lưới)"
        ]
      },
      {
        "zone": "0 < s ≤ 1 (0 ≤ ω < ω1)",
        "items": [
          "Chế độ động cơ bình thường"
        ]
      },
      {
        "zone": "s > 1 (quay ngược chiều từ trường)",
        "items": [
          "Chế độ hãm ngược"
        ]
      },
      {
        "zone": "s = 0 (ω = ω1)",
        "items": [
          "Không tải lý tưởng (I'2 = 0, M = 0)"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 3 (mục 3.1.1 & 3.3)."
  },
  {
    "id": "ex_b3_2",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép tác động của việc thay đổi thông số với hệ quả lên đặc tính cơ động cơ KĐB 3 pha:",
    "groups": [
      {
        "zone": "Giảm điện áp lưới Uf < Uđm",
        "items": [
          "ω1, sth không đổi; Mth giảm theo bình phương Uf"
        ]
      },
      {
        "zone": "Thêm điện trở phụ R'2f vào rôto dây quấn",
        "items": [
          "ω1, Mth không đổi; sth tăng tỉ lệ thuận"
        ]
      },
      {
        "zone": "Thêm điện kháng phụ X1f vào stato",
        "items": [
          "ω1 không đổi; sth và Mth đều giảm, cứng hơn R1f"
        ]
      },
      {
        "zone": "Tăng số đôi cực từ p",
        "items": [
          "ω1 giảm (2πf1/p); sth không phụ thuộc p"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 3 (mục 3.1.2): Câu hỏi bẫy rất hay ra trong đề trắc nghiệm!"
  },
  {
    "id": "ex_b3_3",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Khi thêm điện trở phụ R'2f vào mạch rôto động cơ KĐB rôto dây quấn, muốn giữ nguyên mômen tải Mc thì độ trượt nhân tạo sNT liên hệ với sTN theo công thức nào?",
    "answers": [
      {
        "text": "sNT = sTN · (R'2 + R'2f) / R'2",
        "correct": true
      },
      {
        "text": "sNT = sTN · R'2 / (R'2 + R'2f)",
        "correct": false
      },
      {
        "text": "sNT = sTN · √((R'2 + R'2f) / R'2)",
        "correct": false
      },
      {
        "text": "sNT = sTN (không đổi)",
        "correct": false
      }
    ],
    "explanation": "Bài 3 (công thức 3.6): s / sth = const ⇒ sNT / sTN = (R'2 + R'2f) / R'2."
  },
  {
    "id": "ex_b3_4",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong chế độ hãm tái sinh của động cơ KĐB 3 pha (s < 0), phát biểu nào sau đây là ĐÚNG về trao đổi công suất với lưới điện?",
    "answers": [
      {
        "text": "Trả cả công suất tác dụng P lẫn công suất phản kháng Q về lưới",
        "correct": false
      },
      {
        "text": "Trả công suất tác dụng P về lưới nhưng vẫn NHẬN công suất phản kháng Q từ lưới để tạo từ trường",
        "correct": true
      },
      {
        "text": "Không trao đổi công suất phản kháng Q với lưới",
        "correct": false
      },
      {
        "text": "Cả dòng tác dụng và phản kháng đều đổi dấu",
        "correct": false
      }
    ],
    "explanation": "Bài 3 (mục 3.3.1): Trong biểu thức I2s = Itd + jIpk, khi s < 0 chỉ Itd đổi dấu, còn Ipk tỉ lệ s² nên giữ nguyên dấu."
  },
  {
    "id": "ex_b3_5",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 nhận định ĐÚNG về phương trình Kloss rút gọn (khi R1 ≪ Xnm, α = 0):",
    "answers": [
      {
        "text": "M = 2·Mth / (s/sth + sth/s)",
        "correct": true
      },
      {
        "text": "Khi s ≪ sth (vùng làm việc), đặc tính cơ gần tuyến tính với độ cứng âm β ≈ −2Mth/(ω1·sth)",
        "correct": true
      },
      {
        "text": "Mômen tới hạn Mth tỉ lệ bậc nhất với điện áp Uf",
        "correct": false
      },
      {
        "text": "Độ trượt tới hạn sth tỉ lệ thuận với bình phương R'2",
        "correct": false
      }
    ],
    "explanation": "Bài 3 (mục 3.1.1b): Mth tỉ lệ Uf² và sth ≈ R'2/Xnm tỉ lệ bậc nhất với R'2."
  },
  {
    "id": "ex_b3_6",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền tên công thức: Biểu thức M = 2·Mth(1 + α·sth) / (s/sth + sth/s + 2α·sth) được gọi là công thức ........",
    "fillAnswers": [
      "Kloss",
      "kloss",
      "Klos"
    ],
    "explanation": "Bài 3 (mục 3.1.1b): Công thức Kloss dạng đầy đủ (có xét α = R1/R'2)."
  },
  {
    "id": "ex_b3_7",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Khi điều chỉnh tần số f1 cho động cơ KĐB 3 pha (với R1 ≈ 0), điều kiện để giữ mômen tới hạn Mth ≈ const là gì?",
    "answers": [
      {
        "text": "Giữ Uf / f1 = const",
        "correct": true
      },
      {
        "text": "Giữ Uf · f1 = const",
        "correct": false
      },
      {
        "text": "Giữ Uf = const",
        "correct": false
      },
      {
        "text": "Giữ Uf / f1² = const",
        "correct": false
      }
    ],
    "explanation": "Bài 3 (mục 3.1.2): Mth ≈ [3p / (8π²Lnm)] · (Uf / f1)² ⇒ giữ Uf/f1 = const thì Mth không đổi."
  },
  {
    "id": "ex_b3_8",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Ở động cơ đồng bộ cực ẩn (phần tự học Bài 3), mômen điện từ đạt cực đại Mmax tại góc tải θ bằng bao nhiêu?",
    "answers": [
      {
        "text": "θ = 0°",
        "correct": false
      },
      {
        "text": "θ = 45°",
        "correct": false
      },
      {
        "text": "θ = 90° (π/2)",
        "correct": true
      },
      {
        "text": "θ = 180° (π)",
        "correct": false
      }
    ],
    "explanation": "Bài 3 (mục 3.4): M = Mmax·sin θ đạt cực đại khi sin θ = 1 ⇔ θ = π/2."
  },
  {
    "id": "ex_b3_9",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Đúng hay sai: Khi so sánh thêm R1f và thêm X1f có cùng trị số (X1f = R1f) vào mạch stato động cơ KĐB, dùng X1f cho đặc tính cơ cứng hơn và ít tổn thất công suất hơn.",
    "answers": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ],
    "explanation": "Bài 3 (mục 3.1.2): Dùng điện kháng X1f hầu như không sinh tổn thất nhiệt như R1f và đặc tính cơ cứng hơn."
  },
  {
    "id": "ex_b3_10",
    "lesson": 3,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền hệ số: Khi tính toán điện trở khởi động hình tia cho ĐC KĐB rôto dây quấn, mômen chuyển cấp trên phải thỏa mãn M1 ≤ ........ · Mth",
    "fillAnswers": [
      "0,85",
      "0.85"
    ],
    "explanation": "Bài 3 (mục 3.2): Chọn M1 ≤ 0,85·Mth và M2 ≥ (1,1 ÷ 1,3)·Mđm."
  },
  {
    "id": "ex_b4_1",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Phát biểu nào ĐÚNG khi so sánh độ cứng đặc tính cơ giữa hệ F-Đ và hệ T-Đ (cùng động cơ DC)?",
    "answers": [
      {
        "text": "Hệ T-Đ có tổng trở RΣ lớn hơn nên độ cứng |β| nhỏ hơn (đặc tính mềm hơn) so với F-Đ",
        "correct": true
      },
      {
        "text": "Hệ T-Đ có RΣ lớn hơn nên độ cứng |β| lớn hơn F-Đ",
        "correct": false
      },
      {
        "text": "Hai hệ luôn có độ cứng đặc tính cơ bằng nhau",
        "correct": false
      },
      {
        "text": "Hệ T-Đ chỉ điều chỉnh được bằng từ thông",
        "correct": false
      }
    ],
    "explanation": "Bài 4 (mục 4.3.3): |β| = (KΦđm)² / RΣ; vì RΣ của T-Đ lớn hơn nên |β|T-Đ < |β|F-Đ (lưu ý PDF tr.20 gõ nhầm dấu >)."
  },
  {
    "id": "ex_b4_2",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong hệ T-Đ làm việc ở chế độ dòng gián đoạn, mối quan hệ giữa tốc độ không tải lý tưởng thực tế ω0 và tốc độ giả tưởng ω'0 = Ud0·cos α / (KΦđm) là gì?",
    "answers": [
      {
        "text": "Luôn có ω0 > ω'0",
        "correct": true
      },
      {
        "text": "Luôn có ω0 < ω'0",
        "correct": false
      },
      {
        "text": "Luôn bằng nhau ω0 = ω'0",
        "correct": false
      },
      {
        "text": "Chỉ bằng nhau khi α = 90°",
        "correct": false
      }
    ],
    "explanation": "Bài 4 (mục 4.3.3): Do dòng gián đoạn, E tiến tới U2m (khi α ≤ π/p) hoặc U2m·cos(α−π/p) > Ud0·cos α."
  },
  {
    "id": "ex_b4_3",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền điều kiện góc: Trong hệ T-Đ đảo chiều điều khiển chung theo phương pháp phối hợp tuyến tính (triệt tiêu dòng cân bằng 1 chiều), tổng hai góc điều khiển phải thỏa mãn α1 + α2 = ........ độ",
    "fillAnswers": [
      "180",
      "180°",
      "π",
      "pi"
    ],
    "explanation": "Bài 4 (mục 4.3.4b): |Ud2nl| = |Ud1cl| ⇒ cos α1 + cos α2 = 0 ⇒ α1 + α2 = 180° (π)."
  },
  {
    "id": "ex_b4_4",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép đặc điểm tương ứng cho hệ truyền động T-Đ đảo chiều điều khiển chung và điều khiển riêng:",
    "groups": [
      {
        "zone": "Điều khiển chung (α1 + α2 = 180°)",
        "items": [
          "Tác động nhanh nhưng có dòng cân bằng tức thời, cần cuộn kháng cân bằng"
        ]
      },
      {
        "zone": "Điều khiển riêng",
        "items": [
          "Không có dòng cân bằng, bỏ cuộn kháng cân bằng nhưng phải chờ t ≥ td + toff"
        ]
      },
      {
        "zone": "Chế độ nghịch lưu phụ thuộc",
        "items": [
          "Xảy ra khi α > 90°, cần đảm bảo βmin ≥ γ + δ để tránh đột biến"
        ]
      },
      {
        "zone": "Chế độ biên liên tục",
        "items": [
          "Đường phân ranh giới giữa vùng dòng liên tục và gián đoạn (dạng nửa elip)"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 4 (mục 4.3.3 & 4.3.4)."
  },
  {
    "id": "ex_b4_5",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 nhược điểm của hệ truyền động máy phát – động cơ (F-Đ) so với hệ chỉnh lưu T-Đ:",
    "answers": [
      {
        "text": "Cồng kềnh, ồn, phải lắp đặt ít nhất 3 máy điện quay (công suất lắp đặt ≥ 3 PĐ)",
        "correct": true
      },
      {
        "text": "Không thể làm việc ở cả 4 góc phần tư",
        "correct": false
      },
      {
        "text": "Có từ dư và hiện tượng từ trễ nên khó điều chỉnh sâu",
        "correct": true
      },
      {
        "text": "Khả năng quá tải kém hơn hệ T-Đ",
        "correct": false
      }
    ],
    "explanation": "Bài 4 (mục 4.2.3): F-Đ ưu điểm là 4 góc phần tư & quá tải tốt; nhược điểm là cồng kềnh, ồn, từ dư/trễ."
  },
  {
    "id": "ex_b4_6",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong sơ đồ chỉnh lưu tia 3 pha (p = 3, Ud0 = 1,17·U2) ở góc mở α = 90°, giá trị tốc độ giả tưởng ω'0 và tốc độ không tải thực tế ω0 lần lượt là:",
    "answers": [
      {
        "text": "ω'0 = 0 và ω0 > 0",
        "correct": true
      },
      {
        "text": "ω'0 > 0 và ω0 = 0",
        "correct": false
      },
      {
        "text": "Cả hai đều bằng 0",
        "correct": false
      },
      {
        "text": "Cả hai đều bằng U2m / (KΦđm)",
        "correct": false
      }
    ],
    "explanation": "Bài 4 (tr.23–24): α = 90° ⇒ cos 90° = 0 ⇒ ω'0 = 0; nhưng α > 60° nên ω0 = U2m·cos(90°−60°)/(KΦđm) > 0."
  },
  {
    "id": "ex_b4_7",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Thời gian đảo chiều dòng phần ứng bằng tiếp điểm T/N và đảo chiều từ thông kích từ ở hệ T-Đ xấp xỉ khoảng nào?",
    "answers": [
      {
        "text": "Phần ứng > 0,1 s; từ thông ≈ 2,5 s",
        "correct": true
      },
      {
        "text": "Phần ứng ≈ 2,5 s; từ thông > 0,1 s",
        "correct": false
      },
      {
        "text": "Cả hai đều dưới 1 ms",
        "correct": false
      },
      {
        "text": "Phần ứng ≈ 10 s; từ thông ≈ 0,5 s",
        "correct": false
      }
    ],
    "explanation": "Bài 4 (tr.29–30): Mạch kích từ có điện cảm lớn nên đảo chiều từ thông chậm hơn rất nhiều (≈ 2,5 s)."
  },
  {
    "id": "ex_b4_8",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Đúng hay sai: Hệ truyền động T-Đ đơn (một bộ chỉnh lưu không đảo chiều) vẫn có thể hãm tái sinh ở góc phần tư II khi động cơ đang quay thuận.",
    "answers": [
      {
        "text": "Đúng",
        "correct": false
      },
      {
        "text": "Sai",
        "correct": true
      }
    ],
    "explanation": "Bài 4 (mục 4.3.3): Hệ T-Đ đơn chỉ dẫn dòng 1 chiều (I ≥ 0), nên hãm tái sinh chỉ xảy ra ở góc phần tư IV (ω < 0, tải thế năng kéo lùi với α > 90°)."
  },
  {
    "id": "ex_b4_9",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền ký hiệu: Trong hệ T-Đ điều khiển chung, dòng cân bằng tức thời được cuộn kháng cân bằng hạn chế không vượt quá ........% dòng định mức.",
    "fillAnswers": [
      "10",
      "10%"
    ],
    "explanation": "Bài 4 (mục 4.3.4b): Cuộn kháng cân bằng hạn chế icb ≤ 10%·Iđm."
  },
  {
    "id": "ex_b4_10",
    "lesson": 4,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Trong hệ T-Đ chế độ dòng liên tục, tổng trở tương đương RΣ gồm những thành phần nào? (chọn 3 đáp án đúng)",
    "answers": [
      {
        "text": "Điện trở máy biến áp quy đổi Rba và cuộn kháng lọc Rd",
        "correct": true
      },
      {
        "text": "Điện trở phần ứng động cơ Rư",
        "correct": true
      },
      {
        "text": "Điện trở chuyển mạch tương đương Rcm = m·Xa / (2π)",
        "correct": true
      },
      {
        "text": "Điện trở cuộn dây kích từ Rkt",
        "correct": false
      }
    ],
    "explanation": "Bài 4 (tr.19): RΣ = Rba + Rd + Rư + Rcm (không bao gồm Rkt của mạch kích từ riêng)."
  },
  {
    "id": "ex_b5_1",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Đúng hay sai: Khi điều chỉnh trơn thời gian đóng tđ và thời gian ngắt tn của van bán dẫn mắc song song điện trở R0 trong mạch rôto đã chỉnh lưu, ta điều chỉnh trơn được điện trở tương đương mạch rôto động cơ KĐB.",
    "answers": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ],
    "explanation": "Bài 5: Rtđ = [tđ / (tđ + tn)]·R0 = γ·R0, thay đổi liên tục từ 0 đến R0."
  },
  {
    "id": "ex_b5_2",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép 3 phương pháp điều khiển hệ truyền động xung áp – động cơ với đặc điểm đúng:",
    "groups": [
      {
        "zone": "Giữ Tck không đổi, thay đổi tđ",
        "items": [
          "Phương pháp điều chế độ rộng xung (PWM) phổ biến nhất"
        ]
      },
      {
        "zone": "Giữ tđ không đổi, thay đổi Tck",
        "items": [
          "Điều chế tần số xung (thay đổi tần số đóng cắt)"
        ]
      },
      {
        "zone": "Vừa đổi Tck vừa đổi tđ",
        "items": [
          "Phương pháp điều khiển hỗn hợp"
        ]
      },
      {
        "zone": "Khi khóa K ngắt (dòng i2)",
        "items": [
          "Dòng phần ứng duy trì nhờ năng lượng điện cảm Lư qua diode đệm V0"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 5 (json/bai5.json): Tổng hợp nguyên lý điều khiển xung áp."
  },
  {
    "id": "ex_b5_3",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 linh kiện bán dẫn CÓ THỂ dùng làm khóa điều khiển đóng cắt trong hệ truyền động xung áp – động cơ:",
    "answers": [
      {
        "text": "IGBT",
        "correct": true
      },
      {
        "text": "Diode thường",
        "correct": false
      },
      {
        "text": "GTO",
        "correct": true
      },
      {
        "text": "Điện trở nhiệt",
        "correct": false
      }
    ],
    "explanation": "Bài 5: Khóa điều khiển phải không tiếp điểm và đóng cắt bằng tín hiệu điện (IGBT, GTO, Thyristor — KHÔNG dùng Diode)."
  },
  {
    "id": "ex_b5_4",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền khoảng giá trị: Độ rộng xung điện áp γ = tđ / Tck trong hệ truyền động xung áp nằm trong khoảng từ 0 đến ........",
    "fillAnswers": [
      "1"
    ],
    "explanation": "Bài 5: 0 ≤ γ ≤ 1 ⇒ Utb = γ·U ≤ U."
  },
  {
    "id": "ex_b5_5",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong sơ đồ điều chỉnh điện áp xoay chiều 3 pha dùng thyristor để điều chỉnh tốc độ động cơ KĐB, cặp thyristor ở mỗi pha có thể thay thế bằng linh kiện nào?",
    "answers": [
      {
        "text": "Triac",
        "correct": true
      },
      {
        "text": "Diode Zener",
        "correct": false
      },
      {
        "text": "MOSFET đơn",
        "correct": false
      },
      {
        "text": "Tụ điện",
        "correct": false
      }
    ],
    "explanation": "Bài 5: Mỗi pha gồm 2 thyristor mắc song song ngược chiều nhau, tương đương 1 Triac."
  },
  {
    "id": "ex_b5_6",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Bẫy lý thuyết: Khi giảm độ rộng xung γ trong hệ truyền động xung áp – động cơ DC (giả sử ở chế độ dòng liên tục), độ cứng đặc tính cơ β thay đổi như thế nào?",
    "answers": [
      {
        "text": "Không đổi (các đường thẳng song song)",
        "correct": true
      },
      {
        "text": "Tăng dần về vô cùng",
        "correct": false
      },
      {
        "text": "Giảm nhanh theo γ²",
        "correct": false
      },
      {
        "text": "Trở thành đường hypebol",
        "correct": false
      }
    ],
    "explanation": "Bài 5: Trong chế độ dòng liên tục ω = γU/(KΦđm) − [RΣ/(KΦđm)²]·M nên độ cứng β = −(KΦđm)²/RΣ không đổi (nhưng ở dòng gián đoạn độ cứng giảm mạnh!)."
  },
  {
    "id": "ex_b5_7",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền số: Trong sơ đồ biến tần nguồn áp 3 pha gồm 6 van bán dẫn S1–S6, điện áp ra giữa các pha lệch nhau về thời gian một góc ........ độ.",
    "fillAnswers": [
      "120",
      "120°"
    ],
    "explanation": "Bài 5: Hệ thống 3 pha đối xứng lệch nhau 120° điện."
  },
  {
    "id": "ex_b5_8",
    "lesson": 5,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong sơ đồ điều chỉnh tốc độ động cơ KĐB kiểu nối tầng van điện, bộ nghịch lưu dùng để làm gì?",
    "answers": [
      {
        "text": "Chỉnh lưu điện áp xoay chiều rôto thành một chiều",
        "correct": false
      },
      {
        "text": "Chuyển đổi năng lượng một chiều (từ mạch rôto) thành xoay chiều có tần số lưới trả về lưới",
        "correct": true
      },
      {
        "text": "Lọc sóng hài bậc cao ở stato",
        "correct": false
      },
      {
        "text": "Tạo từ trường kích từ một chiều cho rôto",
        "correct": false
      }
    ],
    "explanation": "Bài 5: Nối tầng van điện thu hồi công suất trượt thay vì đốt thành nhiệt trên điện trở phụ."
  },
  {
    "id": "ex_b6_1",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nKhi chọn công suất động cơ làm việc với phụ tải dài hạn không đổi thì không cần kiểm nghiệm động cơ về quá tải mômen, nhưng vẫn phải kiểm nghiệm điều kiện khởi động và phát nóng.",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      },
      {
        "text": "Sai",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_2",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nỞ máy điện làm mát cưỡng bức bằng quạt, hệ số tỏa nhiệt A không phụ thuộc vào tốc độ quay của động cơ.",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": false
      },
      {
        "text": "Sai",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "ex_b6_3",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nĐiều kiện cơ bản nhất trong các chỉ tiêu kỹ thuật khi chọn động cơ là động cơ phải thỏa mãn điều kiện phát nóng khi làm việc bình thường cũng như khi quá tải.",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      },
      {
        "text": "Sai",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_4",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nKhi dùng động cơ dài hạn để làm việc với phụ tải ngắn hạn lặp lại, người ta thường chọn công suất định mức Pđm ≤ Plv để tận dụng hết khả năng phát nóng cho phép của động cơ.",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      },
      {
        "text": "Sai",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_5",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nĐối với tải công suất không đổi (P = const), nếu dùng động cơ một chiều điều chỉnh điện áp phần ứng thay cho điều chỉnh từ thông thì công suất lắp đặt động cơ cần chọn vẫn giữ nguyên bằng công suất yêu cầu (Pđm = Pyc).",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": false
      },
      {
        "text": "Sai",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "ex_b6_6",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nKhi kiểm nghiệm phát nóng theo phương pháp mômen đẳng trị cho động cơ không đồng bộ, điều kiện bắt buộc là từ thông Φ2 = const và cosφ2 = const (gần tốc độ định mức).",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      },
      {
        "text": "Sai",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_7",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nPhương pháp điều chỉnh điện áp dùng thyristor cho động cơ không đồng bộ có hiệu suất cao hơn so với phương pháp điều chỉnh tần số.",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": false
      },
      {
        "text": "Sai",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "ex_b6_8",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nTrong quá trình phát nóng từ nhiệt độ môi trường (Δϑbđ = 0), sau khoảng thời gian bằng hằng số thời gian phát nóng τđm thì nhiệt sai đạt khoảng 63,2% giá trị nhiệt sai ổn định.",
    "img": null,
    "answers": [
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      },
      {
        "text": "Sai",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_9",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Khi chọn động cơ có công suất quá nhỏ so với yêu cầu của phụ tải thì sẽ dẫn đến những hậu quả nào? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Giảm hệ số công suất cosφ và tăng vốn đầu tư",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ có thể không làm việc được hoặc bị quá tải",
        "img": null,
        "correct": true
      },
      {
        "text": "Phát nóng quá nhiệt độ cho phép gây cháy hoặc giảm tuổi thọ động cơ",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ thường xuyên làm việc ở chế độ non tải",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_10",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Trong quá trình làm việc, tổn thất năng lượng ΔW sinh ra trong máy điện được chia làm 2 thành phần nào? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Thành phần tỏa ra môi trường xung quanh",
        "img": null,
        "correct": true
      },
      {
        "text": "Thành phần sinh công cơ học trên trục",
        "img": null,
        "correct": false
      },
      {
        "text": "Thành phần đốt nóng động cơ",
        "img": null,
        "correct": true
      },
      {
        "text": "Thành phần tổn thất công suất phản kháng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_11",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Đâu là đặc điểm của động cơ chuyên dụng cho chế độ ngắn hạn lặp lại? (chọn 3 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Độ bền cơ khí cao",
        "img": null,
        "correct": true
      },
      {
        "text": "Mômen quán tính nhỏ (để đảm bảo khởi động và hãm thường xuyên)",
        "img": null,
        "correct": true
      },
      {
        "text": "Khả năng quá tải lớn",
        "img": null,
        "correct": true
      },
      {
        "text": "Thời gian làm việc liên tục đủ đạt nhiệt sai ổn định",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_12",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Để kiểm nghiệm công suất động cơ sau khi đã chọn sơ bộ, bắt buộc phải kiểm nghiệm theo những điều kiện nào? (chọn 3 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Kiểm nghiệm điều kiện phát nóng (Δϑ ≤ Δϑcp)",
        "img": null,
        "correct": true
      },
      {
        "text": "Kiểm nghiệm quá tải về mômen (MđmĐC > Mc max)",
        "img": null,
        "correct": true
      },
      {
        "text": "Kiểm nghiệm mômen khởi động (MkđĐC ≥ Mc mở máy)",
        "img": null,
        "correct": true
      },
      {
        "text": "Kiểm nghiệm điện áp rơi trên bộ biến đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_13",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Khi chọn công suất động cơ cho phụ tải dài hạn biến đổi, cần phải kiểm nghiệm lại theo các điều kiện nào? (chọn 3 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Kiểm nghiệm điều kiện phát nóng",
        "img": null,
        "correct": true
      },
      {
        "text": "Kiểm nghiệm điều kiện quá tải về mômen",
        "img": null,
        "correct": true
      },
      {
        "text": "Kiểm nghiệm điều kiện khởi động",
        "img": null,
        "correct": true
      },
      {
        "text": "Kiểm nghiệm độ sụt áp lưới điện",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_14",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Để tính chọn công suất động cơ điện cho hệ truyền động có điều chỉnh tốc độ, cần nắm được những yêu cầu cơ bản nào? (chọn 3 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Đặc tính phụ tải Pyc(ω), Myc(ω) và đồ thị phụ tải Pc(t), Mc(t), ω(t)",
        "img": null,
        "correct": true
      },
      {
        "text": "Phạm vi điều chỉnh tốc độ D = ωmax / ωmin",
        "img": null,
        "correct": true
      },
      {
        "text": "Loại động cơ sử dụng, phương pháp điều chỉnh và bộ biến đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Nhiệt độ cấp cách điện của máy biến áp nguồn",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_15",
    "lesson": 6,
    "source": "extra",
    "type": "multi",
    "text": "Đâu là những yêu cầu thuộc chỉ tiêu kinh tế khi chọn động cơ trong hệ truyền động điện? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Vốn đầu tư nhỏ, chi phí vận hành ít, bảo quản và sửa chữa thấp",
        "img": null,
        "correct": true
      },
      {
        "text": "Làm việc với hiệu suất kinh tế cao, sử dụng hết công suất",
        "img": null,
        "correct": true
      },
      {
        "text": "Thỏa mãn điều kiện phát nóng khi làm việc bình thường và quá tải",
        "img": null,
        "correct": false
      },
      {
        "text": "Thích ứng với môi trường làm việc (chống nước, chống nổ...)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_16",
    "lesson": 6,
    "source": "extra",
    "type": "drag",
    "text": "Kéo thả các chế độ làm việc của động cơ điện khớp với đặc điểm và ví dụ tương ứng:",
    "img": null,
    "groups": [
      {
        "zone": "Chế độ dài hạn",
        "items": [
          "Phụ tải duy trì trong thời gian đủ dài để nhiệt độ động cơ đạt trị số ổn định"
        ]
      },
      {
        "zone": "Chế độ ngắn hạn",
        "items": [
          "Thời gian làm việc ngắn chưa đủ đạt nhiệt sai ổn định thì nghỉ; thời gian nghỉ đủ dài để nguội về nhiệt độ môi trường (VD: cửa xả đập nước)"
        ]
      },
      {
        "zone": "Chế độ ngắn hạn lặp lại",
        "items": [
          "Phụ tải có tính chu kỳ, làm việc và nghỉ xen kẽ; nhiệt độ chưa đạt ổn định đã giảm và chưa về ban đầu lại tăng (VD: cầu trục, thang máy)"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "ex_b6_17",
    "lesson": 6,
    "source": "extra",
    "type": "drag",
    "text": "Ghép các ký hiệu trong phương trình phát nóng với ý nghĩa phù hợp:",
    "img": null,
    "groups": [
      {
        "zone": "Δϑ",
        "items": [
          "Nhiệt sai (độ chênh lệch nhiệt độ giữa máy điện và môi trường 0°C)"
        ]
      },
      {
        "zone": "C",
        "items": [
          "Nhiệt dung của máy điện (nhiệt lượng cần để tăng nhiệt độ lên 1°C, đơn vị J/độ)"
        ]
      },
      {
        "zone": "A",
        "items": [
          "Hệ số tỏa nhiệt (W/độ), phụ thuộc tốc độ truyền nhiệt của không khí làm mát"
        ]
      },
      {
        "zone": "τ",
        "items": [
          "Hằng số thời gian phát nóng (giây)"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "ex_b6_18",
    "lesson": 6,
    "source": "extra",
    "type": "drag",
    "text": "Ghép giá trị các hệ số suy giảm truyền nhiệt (α và β) theo loại động cơ:",
    "img": null,
    "groups": [
      {
        "zone": "α (giảm truyền nhiệt khi khởi động & hãm) – Động cơ một chiều",
        "items": [
          "0,75"
        ]
      },
      {
        "zone": "α (giảm truyền nhiệt khi khởi động & hãm) – Động cơ xoay chiều",
        "items": [
          "0,5"
        ]
      },
      {
        "zone": "β (giảm làm mát khi nghỉ t0) – Động cơ một chiều",
        "items": [
          "0,5"
        ]
      },
      {
        "zone": "β (giảm làm mát khi nghỉ t0) – Động cơ không đồng bộ",
        "items": [
          "0,25"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "ex_b6_19",
    "lesson": 6,
    "source": "extra",
    "type": "drag",
    "text": "Ghép 3 điều kiện kiểm nghiệm công suất động cơ với biểu thức tương ứng:",
    "img": null,
    "groups": [
      {
        "zone": "Kiểm nghiệm phát nóng",
        "items": [
          "Δϑ ≤ Δϑcp"
        ]
      },
      {
        "zone": "Kiểm nghiệm quá tải về mômen",
        "items": [
          "MđmĐC > Mc max"
        ]
      },
      {
        "zone": "Kiểm nghiệm mômen khởi động",
        "items": [
          "MkđĐC ≥ Mc mở máy"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "ex_b6_20",
    "lesson": 6,
    "source": "extra",
    "type": "drag",
    "text": "Ghép các phương pháp kiểm nghiệm phát nóng gián tiếp với điều kiện áp dụng chính:",
    "img": null,
    "groups": [
      {
        "zone": "Phương pháp tổn thất trung bình",
        "items": [
          "Tính gần đúng từ tổn thất ΔPi ở các giai đoạn và so sánh ΔPtb ≤ ΔPđmĐC"
        ]
      },
      {
        "zone": "Phương pháp dòng điện đẳng trị",
        "items": [
          "Dựa trên tổn thất biến đổi tỷ lệ với bình phương dòng điện (V = bI²)"
        ]
      },
      {
        "zone": "Phương pháp mômen đẳng trị",
        "items": [
          "Áp dụng khi mômen tỷ lệ với dòng điện (Φ = const với ĐC 1 chiều; Φ2, cosφ2 = const với ĐCKĐB)"
        ]
      },
      {
        "zone": "Phương pháp công suất đẳng trị",
        "items": [
          "Áp dụng trong truyền động có tốc độ ít thay đổi (P ~ M)"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "ex_b6_21",
    "lesson": 6,
    "source": "extra",
    "type": "drag",
    "text": "Ghép môi trường làm việc với kiểu động cơ cần chọn cho thích ứng (Chỉ tiêu kỹ thuật):",
    "img": null,
    "groups": [
      {
        "zone": "Môi trường ẩm ướt",
        "items": [
          "Động cơ kiểu chống nước"
        ]
      },
      {
        "zone": "Môi trường có hóa chất ăn mòn",
        "items": [
          "Động cơ kiểu chống hóa chất"
        ]
      },
      {
        "zone": "Môi trường dễ cháy nổ",
        "items": [
          "Động cơ kiểu chống nổ"
        ]
      },
      {
        "zone": "Môi trường khô, sạch",
        "items": [
          "Động cơ kiểu hở"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "ex_b6_22",
    "lesson": 6,
    "source": "extra",
    "type": "fill",
    "text": "Điền từ/cụm từ còn thiếu vào chỗ trống:\n'Nhiệt độ cho phép t°cp của động cơ phụ thuộc vào ........ và kết cấu của từng loại động cơ.'",
    "img": null,
    "fillAnswers": [
      "vật liệu chế tạo",
      "Vật liệu chế tạo",
      "cấp cách điện",
      "vật liệu chế tạo (cấp cách điện)"
    ]
  },
  {
    "id": "ex_b6_23",
    "lesson": 6,
    "source": "extra",
    "type": "fill",
    "text": "Điền công thức còn thiếu:\nTrong chế độ làm việc ngắn hạn lặp lại, hệ số đóng điện tương đối được xác định bởi biểu thức ε% = ........ × 100%.",
    "img": null,
    "fillAnswers": [
      "tlv / Tck",
      "tlv/Tck",
      "tlv / (tlv + tn)"
    ]
  },
  {
    "id": "ex_b6_24",
    "lesson": 6,
    "source": "extra",
    "type": "fill",
    "text": "Điền biểu thức còn thiếu:\nTrong phương trình phát nóng máy điện, nhiệt sai ổn định khi làm việc lâu dài là Δϑ∞ = ........",
    "img": null,
    "fillAnswers": [
      "ΔP / A",
      "ΔP/A"
    ]
  },
  {
    "id": "ex_b6_25",
    "lesson": 6,
    "source": "extra",
    "type": "fill",
    "text": "Điền biểu thức còn thiếu:\nĐối với phụ tải công suất không đổi (P = const), nếu dùng phương pháp điều chỉnh điện áp phần ứng thì công suất động cơ cần chọn là Pđm = ........ × Pyc.",
    "img": null,
    "fillAnswers": [
      "D",
      "ωmax/ωmin"
    ]
  },
  {
    "id": "ex_b6_26",
    "lesson": 6,
    "source": "extra",
    "type": "fill",
    "text": "Điền từ/cụm từ còn thiếu:\n'Đối với động cơ có ........ tự làm mát, khi tính tổn thất trung bình hoặc dòng điện đẳng trị phải tính đến hệ số suy giảm truyền nhiệt α khi khởi động/hãm và β khi dừng máy.'",
    "img": null,
    "fillAnswers": [
      "quạt gió",
      "Quạt gió"
    ]
  },
  {
    "id": "ex_b6_27",
    "lesson": 6,
    "source": "extra",
    "type": "fill",
    "text": "Điền biểu thức còn thiếu:\nTrong phương pháp tổn thất trung bình, tổn thất công suất định mức của động cơ được xác định theo công thức ΔPđmĐC = Pđm × ........",
    "img": null,
    "fillAnswers": [
      "(1 - ηđm) / ηđm",
      "(1-ηđm)/ηđm"
    ]
  },
  {
    "id": "ex_b6_28",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Trong phương pháp kiểm nghiệm phát nóng động cơ có quạt gió tự làm mát, hệ số suy giảm truyền nhiệt khi khởi động và hãm α đối với động cơ xoay chiều bằng bao nhiêu?",
    "img": null,
    "answers": [
      {
        "text": "0,75",
        "img": null,
        "correct": false
      },
      {
        "text": "0,5",
        "img": null,
        "correct": true
      },
      {
        "text": "0,25",
        "img": null,
        "correct": false
      },
      {
        "text": "0,4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_29",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Trong phương pháp kiểm nghiệm phát nóng động cơ có quạt gió tự làm mát, hệ số suy giảm truyền nhiệt khi khởi động và hãm α đối với động cơ một chiều bằng bao nhiêu?",
    "img": null,
    "answers": [
      {
        "text": "0,5",
        "img": null,
        "correct": false
      },
      {
        "text": "0,25",
        "img": null,
        "correct": false
      },
      {
        "text": "0,75",
        "img": null,
        "correct": true
      },
      {
        "text": "1,0",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_30",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Đâu không phải là thời gian đóng điện tiêu chuẩn (ε%) của động cơ ngắn hạn lặp lại?",
    "img": null,
    "answers": [
      {
        "text": "15%",
        "img": null,
        "correct": false
      },
      {
        "text": "25%",
        "img": null,
        "correct": false
      },
      {
        "text": "50%",
        "img": null,
        "correct": true
      },
      {
        "text": "40%",
        "img": null,
        "correct": false
      },
      {
        "text": "60%",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_31",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Đối với phụ tải yêu cầu công suất không đổi (P = const) trong toàn dải điều chỉnh tốc độ từ ωmin đến ωmax, mômen yêu cầu cực đại được xác định bằng?",
    "img": null,
    "answers": [
      {
        "text": "Mmax = Pđm / ωmax",
        "img": null,
        "correct": false
      },
      {
        "text": "Mmax = Pđm / ωmin",
        "img": null,
        "correct": true
      },
      {
        "text": "Mmax = Pđm × ωmax",
        "img": null,
        "correct": false
      },
      {
        "text": "Mmax = Pđm × ωmin",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_32",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Đối với phụ tải yêu cầu mômen không đổi (M = const) trong phạm vi điều chỉnh tốc độ, công suất yêu cầu cực đại được xác định bằng?",
    "img": null,
    "answers": [
      {
        "text": "Pmax = Mđm × ωmin",
        "img": null,
        "correct": false
      },
      {
        "text": "Pmax = Mđm / ωmax",
        "img": null,
        "correct": false
      },
      {
        "text": "Pmax = Mđm × ωmax",
        "img": null,
        "correct": true
      },
      {
        "text": "Pmax = Mđm / ωmin",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_33",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Trong phương pháp dòng điện đẳng trị, khi đường cong dòng điện quá độ có dạng tăng trưởng lớn, công thức tính gần đúng trị số dòng điện Ii cho đoạn thứ i là?",
    "img": null,
    "answers": [
      {
        "text": "Ii = (Iđi + Ici) / 2",
        "img": null,
        "correct": false
      },
      {
        "text": "Ii = √(Iđi . Ici + ΔI² / 3)",
        "img": null,
        "correct": true
      },
      {
        "text": "Ii = √(Iđi² + Ici²)",
        "img": null,
        "correct": false
      },
      {
        "text": "Ii = √(Iđi . Ici) / 3",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_34",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Cho đồ thị phụ tải của máy sản xuất: t(s) = [22, 9, 40, 40, 8], Mc(Nm) = [40, 60, 55, 70, 120]; tốc độ yêu cầu nyc = 1200 vòng/phút. Động cơ kéo có Pđm = 15 kW, nđm = 1000 vòng/phút. Kiểm tra điều kiện phát nóng của động cơ trên?",
    "img": null,
    "answers": [
      {
        "text": "Pđt ≈ 8,14 kW < Pđm = 15 kW → Thỏa mãn điều kiện phát nóng",
        "img": null,
        "correct": true
      },
      {
        "text": "Pđt ≈ 18,5 kW > Pđm = 15 kW → Không thỏa mãn điều kiện phát nóng",
        "img": null,
        "correct": false
      },
      {
        "text": "Mđt ≈ 160 Nm > Mđm = 143,3 Nm → Không thỏa mãn điều kiện phát nóng",
        "img": null,
        "correct": false
      },
      {
        "text": "Pđt = 15 kW = Pđm → Vừa đủ điều kiện phát nóng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b6_35",
    "lesson": 6,
    "source": "extra",
    "type": "single",
    "text": "Cho đồ thị phụ tải của máy sản xuất: t(s) = [50, 70, 90, 25, 50, 73, 40], Mc(Nm) = [230, 0, 200, 30, 230, 0, 0]. Động cơ kéo có Pđm = 11 kW, nđm = 620 vòng/phút, εđc = 60%. Xác định hệ số đóng điện tương đối của phụ tải và mômen định mức của động cơ?",
    "img": null,
    "answers": [
      {
        "text": "ε% ≈ 54% và Mđm ≈ 169,4 Nm",
        "img": null,
        "correct": true
      },
      {
        "text": "ε% ≈ 60% và Mđm ≈ 149,6 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "ε% ≈ 45% và Mđm ≈ 169,4 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "ε% ≈ 54% và Mđm ≈ 143,3 Nm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "ex_b7_1",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép mã thông số cài đặt biến tần Siemens MM440 với đúng chức năng của nó:",
    "groups": [
      {
        "zone": "P0010 = 1",
        "items": [
          "Cho phép hiệu chỉnh thông số cho phù hợp với motor"
        ]
      },
      {
        "zone": "P0100 = 0",
        "items": [
          "Xác lập nguồn điện tần số 50 Hz"
        ]
      },
      {
        "zone": "P0300 = 1",
        "items": [
          "Chọn kiểu motor không đồng bộ"
        ]
      },
      {
        "zone": "P3900 = 1",
        "items": [
          "Lưu/nhớ các giá trị thông số động cơ vừa khai báo"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 7.pdf (trang 7): Khai báo thông số động cơ trên MM440."
  },
  {
    "id": "ex_b7_2",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép phương pháp điều khiển tốc độ trên biến tần MM440 với cặp thông số (P0700, P1000) đúng:",
    "groups": [
      {
        "zone": "Điều khiển trên màn hình BOP",
        "items": [
          "P0700 = 1; P1000 = 1"
        ]
      },
      {
        "zone": "Điều khiển bằng phương pháp số (DIN)",
        "items": [
          "P0700 = 2; P1000 = 3"
        ]
      },
      {
        "zone": "Điều khiển bằng tương tự (biến trở DC SET)",
        "items": [
          "P0700 = 2; P1000 = 2"
        ]
      }
    ],
    "decoys": [
      "P0700 = 1; P1000 = 3"
    ],
    "explanation": "Bài 7.pdf (trang 7–9): 3 bài thực hành cốt lõi của Bài 7."
  },
  {
    "id": "ex_b7_3",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép các chân đầu vào số DIN của biến tần MM440 (Bài 2) với giá trị cài đặt đúng:",
    "groups": [
      {
        "zone": "P0701 (DIN1 – ON/OFF)",
        "items": [
          "1"
        ]
      },
      {
        "zone": "P0702 (DIN2 – Đảo chiều quay)",
        "items": [
          "12"
        ]
      },
      {
        "zone": "P0703 (DIN3 – Báo/xác nhận lỗi)",
        "items": [
          "9"
        ]
      },
      {
        "zone": "P0704–P0706 (DIN4–6 – Tần số cố định)",
        "items": [
          "15"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 7.pdf (trang 8): Bảng gán chức năng các chân DIN1–DIN6."
  },
  {
    "id": "ex_b7_4",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trên bàn phím BOP của biến tần MM440, nếu muốn theo dõi dòng ra (A), tần số ra (Hz), thế ra (V) khi biến tần đang hoạt động, ta thao tác phím nào?",
    "answers": [
      {
        "text": "Nhấn giữ phím Fn khoảng 2 giây",
        "correct": true
      },
      {
        "text": "Nhấn đồng thời phím Fn + P",
        "correct": false
      },
      {
        "text": "Nhấn giữ phím Jog",
        "correct": false
      },
      {
        "text": "Nhấn phím O một lần",
        "correct": false
      }
    ],
    "explanation": "Bài 7.pdf (trang 3, mục 8): Nhấn phím Fn trong khoảng 2 giây khi biến tần đang hoạt động để duyệt các dữ liệu đo."
  },
  {
    "id": "ex_b7_5",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 phát biểu ĐÚNG về phím dừng (O) trên bàn phím BOP biến tần MM440:",
    "answers": [
      {
        "text": "OFF1: nhấn 1 lần dừng biến tần theo thời gian giảm tốc (mặc định)",
        "correct": true
      },
      {
        "text": "OFF2: nhấn 2 lần hoặc nhấn giữ để dừng tự do, chức năng luôn tác dụng",
        "correct": true
      },
      {
        "text": "Phím (O) chỉ hoạt động khi đặt P0700 = 2",
        "correct": false
      },
      {
        "text": "Nhấn phím (O) sẽ tự động xóa toàn bộ thông số P0300–P0311",
        "correct": false
      }
    ],
    "explanation": "Bài 7.pdf (trang 2–3, mục 3)."
  },
  {
    "id": "ex_b7_6",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền mức số: Trong bảng thông số P0003 của biến tần MM440, mức truy cập \"Chuyên gia\" tương ứng với giá trị P0003 = ........",
    "fillAnswers": [
      "3"
    ],
    "explanation": "Bài 7.pdf (trang 5): P0003: 0=NSD, 1=Chuẩn, 2=Mở rộng, 3=Chuyên gia, 4=Phục vụ."
  },
  {
    "id": "ex_b7_7",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trong Bài 7, sau khi cài xong thông số motor và đặt P3900 = 1 để lưu, cần trả 2 thông số nào về 0 để biến tần sẵn sàng làm việc?",
    "answers": [
      {
        "text": "P0004 = 0 và P0010 = 0",
        "correct": true
      },
      {
        "text": "P0300 = 0 và P0304 = 0",
        "correct": false
      },
      {
        "text": "P0700 = 0 và P1000 = 0",
        "correct": false
      },
      {
        "text": "P0100 = 0 và P0310 = 0",
        "correct": false
      }
    ],
    "explanation": "Bài 7.pdf (trang 7): Sau khi P3900 = 1 thì đặt lại P0004 = 0 và P0010 = 0."
  },
  {
    "id": "ex_b7_8",
    "lesson": 7,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Khi bật cả 3 công tắc DIN4, DIN5, DIN6 trong Bài 2 (MM440), tần số vận hành thực tế sẽ tuân theo quy tắc nào?",
    "answers": [
      {
        "text": "Bằng tổng các tần số cố định (P1004, P1005, P1006) nhưng không vượt quá Max (P1082)",
        "correct": true
      },
      {
        "text": "Luôn cố định bằng 50 Hz",
        "correct": false
      },
      {
        "text": "Tự động giảm về 0 Hz để bảo vệ",
        "correct": false
      },
      {
        "text": "Chỉ nhận giá trị lớn nhất trong P1004, P1005, P1006",
        "correct": false
      }
    ],
    "explanation": "Bài 7.pdf (trang 8)."
  },
  {
    "id": "ex_b8_1",
    "lesson": 8,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép ngõ ra của module điều khiển PEC-502 với cực G–K của thyristor đúng trong Bài 1 (cầu 1 pha điều khiển hoàn toàn):",
    "groups": [
      {
        "zone": "OUT1/A-B",
        "items": [
          "SCR1"
        ]
      },
      {
        "zone": "OUT3/A-B",
        "items": [
          "SCR2"
        ]
      },
      {
        "zone": "OUT2/A-B",
        "items": [
          "SCR4"
        ]
      },
      {
        "zone": "OUT4/A-B",
        "items": [
          "SCR3"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 8.pdf (trang 4): Chú ý OUT2 đi với SCR4 và OUT4 đi với SCR3 (dễ bị hỏi bẫy đảo chéo!)."
  },
  {
    "id": "ex_b8_2",
    "lesson": 8,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Điểm khác nhau cốt lõi về phần mạch lực giữa Bài 1 và Bài 2 trong Bài 8 là gì?",
    "answers": [
      {
        "text": "Bài 1 dùng 4 SCR (PE-513/1 và PE-513/2); Bài 2 dùng 2 diode D1, D2 (PE-512) và 2 SCR1, SCR2 (PE-513)",
        "correct": true
      },
      {
        "text": "Bài 1 dùng nguồn 380VAC; Bài 2 dùng nguồn 12VDC",
        "correct": false
      },
      {
        "text": "Bài 1 điều chỉnh bằng P3; Bài 2 không có biến trở P3",
        "correct": false
      },
      {
        "text": "Bài 2 dùng cả 4 ngõ ra OUT1–OUT4 giống Bài 1",
        "correct": false
      }
    ],
    "explanation": "Bài 8.pdf (trang 4–6): Bài 1 là cầu hoàn toàn, Bài 2 là cầu bán điều khiển."
  },
  {
    "id": "ex_b8_3",
    "lesson": 8,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền tên biến trở: Trong cả hai bài thực hành của Bài 8, để thay đổi góc điều khiển α và điện áp DC đầu vào động cơ ta vặn biến trở ........",
    "fillAnswers": [
      "P3",
      "p3"
    ],
    "explanation": "Bài 8.pdf (trang 4 và 6, Bước 4): Vặn biến trở P3."
  },
  {
    "id": "ex_b8_4",
    "lesson": 8,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Bẫy thực hành: Nếu cấp nguồn ~24VAC vào cầu chỉnh lưu ngược thứ tự X–Y so với nguồn đồng bộ đã cấp cho PEC-502 thì điều gì sẽ xảy ra?",
    "answers": [
      {
        "text": "Sai pha đồng bộ giữa xung kích G–K và điện áp nguồn mạch lực",
        "correct": true
      },
      {
        "text": "Động cơ vẫn điều chỉnh mượt y hệt bình thường",
        "correct": false
      },
      {
        "text": "Chỉ làm đảo chiều kim đồng hồ đo Vôn",
        "correct": false
      },
      {
        "text": "Không ảnh hưởng vì là nguồn xoay chiều",
        "correct": false
      }
    ],
    "explanation": "Bài 8.pdf (trang 4 và 6): Luôn yêu cầu cấp đúng thứ tự X–Y tương ứng với nguồn đã cấp cho PEC-502."
  },
  {
    "id": "ex_b8_5",
    "lesson": 8,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 điều kiện ĐÚNG khi thực hiện Bước 1 và Bước 2 chuẩn bị module PEC-502 (Bài 8):",
    "answers": [
      {
        "text": "Cấp nguồn ±12VDC và GND từ PE-500PS",
        "correct": true
      },
      {
        "text": "Nối chốt Vrefo với Vrefi để đưa thế điều khiển góc cắt cho các bộ so sánh",
        "correct": true
      },
      {
        "text": "Đưa module vào rãnh dưới trước rồi mới gài rãnh trên",
        "correct": false
      },
      {
        "text": "Để đồng hồ đo ở thang xoay chiều khi đo 2 đầu động cơ DC",
        "correct": false
      }
    ],
    "explanation": "Bài 8.pdf (trang 3–6)."
  },
  {
    "id": "ex_b8_6",
    "lesson": 8,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Đúng hay sai: Trong bảng báo cáo thực hành Bài 8, sinh viên đo điện áp DC trên 2 đầu động cơ rồi ghi vào bảng gồm 2 cột là \"Điện áp đo\" và \"Góc điều khiển α\".",
    "answers": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ],
    "explanation": "Bài 8.pdf (trang 5 và 6)."
  },
  {
    "id": "ex_b9_1",
    "lesson": 9,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Ghép các phần tử trong hệ thí nghiệm máy phát – động cơ (F-Đ) Bài 9 với đúng chức năng:",
    "groups": [
      {
        "zone": "M1",
        "items": [
          "Động cơ 3 pha KĐB kéo máy phát G1"
        ]
      },
      {
        "zone": "G1",
        "items": [
          "Máy phát DC kích từ độc lập cấp áp phần ứng cho M2"
        ]
      },
      {
        "zone": "M2",
        "items": [
          "Động cơ DC kích từ độc lập (đối tượng khảo sát)"
        ]
      },
      {
        "zone": "G2 + R1",
        "items": [
          "Máy phát tải nối với điện trở công suất R1"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 9.pdf (trang 2–3, mục 9.1.4b)."
  },
  {
    "id": "ex_b9_2",
    "lesson": 9,
    "source": "extra",
    "img": null,
    "type": "drag",
    "text": "Sắp xếp thứ tự đúng khi khởi động hệ thí nghiệm F-Đ ở Bài 9 (Bước 3–4):",
    "groups": [
      {
        "zone": "Bước 1",
        "items": [
          "Thiết lập DC CONTROL ở DC3, K3 ở 1, SET VALUE ở MIN, DC1 phải, DC2 trái"
        ]
      },
      {
        "zone": "Bước 2",
        "items": [
          "Bật công tắc AUX POWER (PS-100) cấp điện phần điều khiển"
        ]
      },
      {
        "zone": "Bước 3",
        "items": [
          "Bật công tắc 3 pha MAIN POWER (PS-300) cấp điện phần công suất"
        ]
      },
      {
        "zone": "Bước 4",
        "items": [
          "Nhấn START/ON để Contactor K1 đóng, motor M1 quay"
        ]
      }
    ],
    "decoys": [],
    "explanation": "Bài 9.pdf (trang 5)."
  },
  {
    "id": "ex_b9_3",
    "lesson": 9,
    "source": "extra",
    "img": null,
    "type": "fill",
    "text": "Điền tên vị trí công tắc: Để giữ điện áp kích từ cho máy phát G1 không đổi khi chạy không tải hệ F-Đ, đặt công tắc chọn phản hồi của DC CONTROL ở vị trí ........",
    "fillAnswers": [
      "DC3",
      "dc3"
    ],
    "explanation": "Bài 9.pdf (trang 5, mục 1)."
  },
  {
    "id": "ex_b9_4",
    "lesson": 9,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Trên bộ điều khiển xung áp 4 góc phần tư (FOUR-QUADRANTS DC CHOPPER) ở Bài 9, muốn đảo chiều quay động cơ một chiều ta gạt công tắc sang cặp khóa nào?",
    "answers": [
      {
        "text": "Từ Q1–Q2 xuống Q3–Q4",
        "correct": true
      },
      {
        "text": "Từ Q1–Q3 sang Q2–Q4",
        "correct": false
      },
      {
        "text": "Tháo cầu chì FUSE 2A",
        "correct": false
      },
      {
        "text": "Chuyển DC1 về vị trí 0",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 6, Bước 2–3)."
  },
  {
    "id": "ex_b9_5",
    "lesson": 9,
    "source": "extra",
    "img": null,
    "type": "multi",
    "text": "Chọn 2 phát biểu ĐÚNG về kết nối đo lường trên giao diện MI-605 (Bài 9):",
    "answers": [
      {
        "text": "A1, V1 nối qua INPUT 1 & 2 để đo dòng và áp phần ứng máy phát – động cơ",
        "correct": true
      },
      {
        "text": "A2, V2 nối qua INPUT 3 & 4 để đo dòng và áp phần ứng máy phát – tải",
        "correct": true
      },
      {
        "text": "K3 dùng để đóng cắt nguồn 3 pha R–S–T",
        "correct": false
      },
      {
        "text": "Cần bật MAIN POWER trước khi cấp dây đo vào MI-605",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 3): A1/V1 (INPUT 1&2), A2/V2 (INPUT 3&4), K3 để đảo chiều hoặc ngắt thế kích từ."
  },
  {
    "id": "ex_b9_6",
    "lesson": 9,
    "source": "extra",
    "img": null,
    "type": "single",
    "text": "Đúng hay sai: Khi kết thúc thí nghiệm Bài 1 hệ F-Đ, cần vặn biến trở đặt tốc độ SET VALUE về 0 (rìa trái) trước khi tắt bằng nút STOP.",
    "answers": [
      {
        "text": "Đúng",
        "correct": true
      },
      {
        "text": "Sai",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 5)."
  }
];
