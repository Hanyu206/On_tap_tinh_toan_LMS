// Câu hỏi lý thuyết chuẩn (tách biệt với Câu hỏi thêm trong extra_bank.js)
window.LESSONS = [
  {
    "id": 1,
    "code": "Bài 1",
    "title": "Giới thiệu chung & ĐTC động cơ 1 chiều KTĐL",
    "pdf": "Bài 1.pdf",
    "tag": "Lý thuyết + Tính toán"
  },
  {
    "id": 2,
    "code": "Bài 2",
    "title": "Khởi động, hãm ĐC 1 chiều KTĐL & KTNT",
    "pdf": "Bài 2.pdf",
    "tag": "Lý thuyết + Tính toán"
  },
  {
    "id": 3,
    "code": "Bài 3",
    "title": "Đặc tính cơ động cơ không đồng bộ 3 pha",
    "pdf": "Bài 3.pdf",
    "tag": "Lý thuyết + Tính toán"
  },
  {
    "id": 4,
    "code": "Bài 4",
    "title": "Hệ truyền động F-Đ và T-Đ",
    "pdf": "Bài 4.pdf",
    "tag": "Lý thuyết + Tính toán"
  },
  {
    "id": 5,
    "code": "Bài 5",
    "title": "Hệ xung áp – động cơ & Điều chỉnh tốc độ KĐB",
    "pdf": "bài 5.pdf",
    "tag": "Lý thuyết + Tính toán"
  },
  {
    "id": 6,
    "code": "Bài 6",
    "title": "Chọn công suất động cơ điện",
    "pdf": "Bài 6.pdf",
    "tag": "Lý thuyết + Tính toán"
  },
  {
    "id": 7,
    "code": "Bài 7",
    "title": "Thực hành biến tần MM440 điều chỉnh tốc độ KĐB",
    "pdf": "Bài 7.pdf",
    "tag": "Thực hành"
  },
  {
    "id": 8,
    "code": "Bài 8",
    "title": "Thực hành hệ truyền động Thyristor – động cơ",
    "pdf": "Bài 8.pdf",
    "tag": "Thực hành"
  },
  {
    "id": 9,
    "code": "Bài 9",
    "title": "Thực hành hệ F-Đ và xung áp – động cơ DC",
    "pdf": "Bài 9.pdf",
    "tag": "Thực hành"
  }
];

window.THEORY_BANK = [
  {
    "id": "b1_core_1",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đặc tính cơ điện của động cơ điện là gì?",
    "answers": [
      {
        "text": "Mối quan hệ giữa tốc độ quay trên trục động cơ và mômen quay",
        "correct": false
      },
      {
        "text": "Mối quan hệ giữa tốc độ quay trên trục động cơ và dòng điện trong mạch động lực",
        "correct": true
      },
      {
        "text": "Mối quan hệ giữa từ thông và điện trở",
        "correct": false
      },
      {
        "text": "Mối quan hệ giữa điện áp và dòng điện",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_2",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Để xác định điều kiện đầu của quá trình quá độ cần sử dụng đặc tính nào?",
    "answers": [
      {
        "text": "Đặc tính cơ tự nhiên",
        "correct": false
      },
      {
        "text": "Đặc tính cơ tĩnh",
        "correct": true
      },
      {
        "text": "Đặc tính cơ động",
        "correct": false
      },
      {
        "text": "Đặc tính cơ nhân tạo",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_3",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu là phương trình chuyển động tịnh tiến trong hệ truyền động?",
    "answers": [
      {
        "text": "A=(mv^2)/2",
        "correct": false
      },
      {
        "text": "W=J ω^2/2",
        "correct": false
      },
      {
        "text": "P_đ-P_C=m.v.dv/dt",
        "correct": true
      },
      {
        "text": "P_đ-P_C=Jω dω/dt",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_4",
    "lesson": 1,
    "source": "core",
    "type": "multi",
    "text": "Khi biểu diễn trên hệ tọa độ Mow thì trạng thái máy phát ở góc phần tư số mấy (chọn 2 đáp án đúng)?\nHãy chọn 2 đáp án đúng nhất !",
    "answers": [
      {
        "text": "Góc II",
        "correct": true
      },
      {
        "text": "Góc III",
        "correct": false
      },
      {
        "text": "Góc IV",
        "correct": true
      },
      {
        "text": "Góc I",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_5",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là điều kiện để tạo lên đặc tính cơ tự nhiên?",
    "answers": [
      {
        "text": "Thêm hoặc bớt đi điện trở, điện kháng",
        "correct": true
      },
      {
        "text": "Sơ đồ đấu dây bình thường",
        "correct": false
      },
      {
        "text": "Điểm làm việc định mức",
        "correct": false
      },
      {
        "text": "Điện áp lưới, tần số định mức",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_6",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Quá trình nào quyết định trạng thái làm việc của hệ truyền động điện?",
    "answers": [
      {
        "text": "Quá trình điện hóa",
        "correct": false
      },
      {
        "text": "Quá trình truyền nhiệt",
        "correct": false
      },
      {
        "text": "Quá trình trao đổi chất",
        "correct": false
      },
      {
        "text": "Quá trình biến đổi năng lượng điện- cơ",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_7",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; nđm = 1500v/p ; KΦ = 0,68T; Tốc độ không tải lý tưởng của động cơ có giá trị bao nhiêu?",
    "answers": [
      {
        "text": "158,3 (rad/s)",
        "correct": false
      },
      {
        "text": "161,7 (rad/s)",
        "correct": true
      },
      {
        "text": "180,5 (rad/s)",
        "correct": false
      },
      {
        "text": "195,6 (rad/s)",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_8",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A ; Pđm = 2,65Kw ; Wđm = 157,06rad/s. Đặc tính cơ điện tự nhiên đi qua 2 điểm có tọa độ nào?",
    "answers": [
      {
        "text": "Điểm A (0; 195,6) và điểm B (25,6; 134,5)",
        "correct": false
      },
      {
        "text": "Điểm A (0; 158) và điểm B (25,6; 200)",
        "correct": false
      },
      {
        "text": "Điểm A (0; 180,5) và điểm B (25,6; 305)",
        "correct": false
      },
      {
        "text": "Điểm A (0; 161,7) và điểm B (25,6; 157,06)",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_9",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A; Pđm = 2,65Kw ; nđm = 1500v/p. hãy xác định giá trị của KΦđm?",
    "answers": [
      {
        "text": "1,25 (T)",
        "correct": false
      },
      {
        "text": "0,32 (T)",
        "correct": false
      },
      {
        "text": "0,68 (T)",
        "correct": true
      },
      {
        "text": "0,94 (T)",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_10",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A ; Pđm = 2,65Kw ; nđm = 1500v/p ; KΦ = 0,68T ; Rư = 0,128Ω . Khi thêm điện trở phụ có giá trị bằng 0,52Ω vào mạch phần ứng thì đường đặc tính biến trở đi qua 2 điểm có tọa độ?",
    "answers": [
      {
        "text": "Điểm A (0; 195,6) và điểm C (25,6; 123,5)",
        "correct": false
      },
      {
        "text": "Điểm A (0; 180,5) và điểm C (25,6; 140,6)",
        "correct": false
      },
      {
        "text": "Điểm A (0; 158) và điểm C (25,6; 152,7)",
        "correct": false
      },
      {
        "text": "Điểm A (0; 161,7) và điểm C (25,6; 137,4)",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_11",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; lđm = 25,6A; Pđm = 2,65Kw ; nđm = 1500v/p ; KΦ = 0,68T. Khi thay đổi điện áp U = 1/3Uđm thì tốc độ không tải lý tưởng Wox có giá trị bằng?",
    "answers": [
      {
        "text": "60,4 (rad/s)",
        "correct": false
      },
      {
        "text": "83,7(rad/s)",
        "correct": false
      },
      {
        "text": "53,9(rad/s)",
        "correct": true
      },
      {
        "text": "48,6(rad/s)",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_12",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A; Pđm = 2,65Kw ; nđm = 1500v/p; KΦ = 0,68T. Khi thay đổi điện áp U = 1/3Uđm thì đường đặc tính cơ điện nhân tạo khi giảm áp có đặc điểm?",
    "answers": [
      {
        "text": "Đi qua điểm D (0; 60,4) và điểm B (25,6; 200)",
        "correct": false
      },
      {
        "text": "Đi qua điểm D (0; 83,7) và điểm B (25,6; 157,06)",
        "correct": false
      },
      {
        "text": "Đi qua điểm D (0; 48,6) và song song với đường đặc tính tự nhiên",
        "correct": false
      },
      {
        "text": "Đi qua điểm D (0; 53,9) và song song với đường đặc tính tự nhiên",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_13",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ như hình vẽ?\nĐộ cứng đặc tính cơ ở hình trên",
    "img": "img/1794290050227-b5cbab98-0d58-4555-bdc3-1f0804a7b0c8.png",
    "answers": [
      {
        "text": "β = 1",
        "img": null,
        "correct": false
      },
      {
        "text": "β < 0",
        "img": null,
        "correct": true
      },
      {
        "text": "β = - 1",
        "img": null,
        "correct": false
      },
      {
        "text": "β > 0",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_14",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về đặc tính cơ điện khi thay đổi từ thông của động cơ điện một chiều kích từ độc lập",
    "img": "img/1794290060272-b18a5226-2e1e-43bb-9a1e-401051ae2f08.png",
    "answers": [
      {
        "text": "Họ đường đặc tính song song với đặc tính tự nhiên",
        "img": null,
        "correct": false
      },
      {
        "text": "Tốc độ không tải lý tưởng tăng",
        "img": null,
        "correct": true
      },
      {
        "text": "Dòng điện ngần mạch giảm",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ cứng đặc tính cơ không thay đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_15",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đây là dạng đồ thị đặc tính nào?",
    "img": "img/1794290067829-56c6a096-5888-4962-b7c7-bfcfd9744dfe.png",
    "answers": [
      {
        "text": "Các đặc tính cơ của động cơ điện 1 chiều kích từ độc lập khi thay đổi điện áp",
        "img": null,
        "correct": false
      },
      {
        "text": "Các đặc tính cơ của động cơ điện 1 chiều kích từ độc lập khi thay đổi điện trở",
        "img": null,
        "correct": true
      },
      {
        "text": "Các đặc tính cơ của động cơ điện 1 chiều kích từ độc lập khi thay đổi từ thông",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_16",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu là phần tử trung tâm không thể thiếu trong hệ truyền động điện?",
    "answers": [
      {
        "text": "Bộ điều khiển",
        "correct": false
      },
      {
        "text": "Bộ truyền và biến lực",
        "correct": false
      },
      {
        "text": "Bộ biến đổi",
        "correct": false
      },
      {
        "text": "Động cơ điện",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_17",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng cho hệ truyền động không điều chỉnh?",
    "answers": [
      {
        "text": "Động cơ làm việc ở một cấp tốc độ",
        "correct": true
      },
      {
        "text": "Động cơ làm việc ở nhiều cấp tốc độ khác nhau",
        "correct": false
      },
      {
        "text": "Động cơ chỉ quay được một chiều",
        "correct": false
      },
      {
        "text": "Động cơ lam viec ở ca 2 chiều quay",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_18",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đặc tính cơ của động cơ điện là gì?",
    "answers": [
      {
        "text": "Mối quan hệ giữa điện áp và dòng điện",
        "correct": false
      },
      {
        "text": "Mối quan hệ giữa từ thông và điện trở",
        "correct": false
      },
      {
        "text": "Mối quan hệ giữa điện áp và từ thông",
        "correct": false
      },
      {
        "text": "Mối quan hệ giữa tốc độ quay trên trục động cơ và mômen quay",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_19",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A ; Pđm = 2,65Kw ; nđm = 1500v/p. Tốc độ định mức của động cơ có giá trị bằng?",
    "answers": [
      {
        "text": "305,41 (rad/s)",
        "correct": false
      },
      {
        "text": "157,06 (rad/s)",
        "correct": true
      },
      {
        "text": "134,15 (rad/s)",
        "correct": false
      },
      {
        "text": "200,12 (rad/s)",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_20",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A ; Pđm = 2,65Kw ; nđm = 1500v/p ; KΦ = 0,68T; Rư= 0,128 Ω. Khi thêm điện trở phụ có giá trị bằng 0,52 Ω vào mạch phần ứng thì tốc độ động cơ có giá trị là?",
    "answers": [
      {
        "text": "137,4 (rad/s)",
        "correct": true
      },
      {
        "text": "140,6 (rad/s)",
        "correct": false
      },
      {
        "text": "123,5(rad/s)",
        "correct": false
      },
      {
        "text": "152,7(rad/s)",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_21",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; lđm = 25,6A; KΦ = 0,68T. Khi thay đổi từ thông Φ = 1/2Φđm thì tốc độ không tải lý tưởng có giá trị?",
    "answers": [
      {
        "text": "568,3 (rad/s)",
        "correct": false
      },
      {
        "text": "323,5 (rad/s)",
        "correct": true
      },
      {
        "text": "410,6 (rad/s)",
        "correct": false
      },
      {
        "text": "161,7 (rad/s)",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_22",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Khi thêm điện trở phụ vào mạch phần ứng động cơ thì đặc tính cơ xây dựng được thuộc loại nào sau đây?",
    "answers": [
      {
        "text": "Đặc tính cơ nhân tạo",
        "correct": true
      },
      {
        "text": "Đặc tính cơ tĩnh",
        "correct": false
      },
      {
        "text": "Đặc tính cơ tự nhiên",
        "correct": false
      },
      {
        "text": "Đặc tính cơ động",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_23",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là đặc điểm đường đặc tính khi giảm điện áp phần ứng của động cơ điện một chiều kích từ độc lập?",
    "answers": [
      {
        "text": "Tốc độ không tải lý tưởng không thay đổi",
        "correct": true
      },
      {
        "text": "Đo cứng đac tính co khong thay đổi",
        "correct": false
      },
      {
        "text": "Mômen ngắn mạch giảm",
        "correct": false
      },
      {
        "text": "Họ đường đặc tính song song với đặc tính tự nhiên",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_24",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm = 110V ; Iđm = 25,6A ; Pđm = 2,65Kw ; nđm = 1500v/p. Điện trở phần ứng của động cơ có giá trị bằng?",
    "answers": [
      {
        "text": "0,5Ω",
        "correct": false
      },
      {
        "text": "0,76Ω",
        "correct": false
      },
      {
        "text": "0,127Ω",
        "correct": true
      },
      {
        "text": "0,04Ω",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_25",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ của động cơ điện một chiều kích từ độc lập ?\nKhi M=0 thì tốc độ động cơ bằng bao nhiêu ?",
    "img": "img/1794290094632-24a159b0-8333-4b03-a89b-d461d8ea0bb4.png",
    "answers": [
      {
        "text": "U / (Rư + Rf)",
        "img": null,
        "correct": false
      },
      {
        "text": "pN / 60a",
        "img": null,
        "correct": false
      },
      {
        "text": "KΦInm",
        "img": null,
        "correct": false
      },
      {
        "text": "Uư / KΦ",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_26",
    "lesson": 1,
    "source": "core",
    "type": "multi",
    "text": "Khi biểu diễn trên hệ tọa độ Mow thì trạng thái động cơ ở góc phần tư số mấy (chọn 2 đáp án đúng)?\nHãy chọn 2 đáp án đúng nhất !",
    "answers": [
      {
        "text": "Góc II",
        "correct": false
      },
      {
        "text": "Góc IV",
        "correct": false
      },
      {
        "text": "Góc I",
        "correct": true
      },
      {
        "text": "Góc III",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_27",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có Uđm=110V ; Iđm=25,6A ; Pđm=2,65Kw ; nđm=1500v/p. Khi thay đổi từ thông Φ=1/2Φđm thì độ suy giảm từ thông bằng?",
    "answers": [
      {
        "text": "2",
        "correct": true
      },
      {
        "text": "1",
        "correct": false
      },
      {
        "text": "3",
        "correct": false
      },
      {
        "text": "4",
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_28",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đâu là phần tử trung tâm không thể thiếu trong hệ truyền động điện ?",
    "answers": [
      {
        "text": "Bộ biến đổi",
        "correct": false
      },
      {
        "text": "Bộ truyền và biến lực",
        "correct": false
      },
      {
        "text": "Bộ điều khiển",
        "correct": false
      },
      {
        "text": "Động cơ điện",
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_29",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "K=pN/2πa là hệ số kết cấu của động cơ.\nChọn đáp án đúng hoặc sai cho phát biểu trên",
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
    "id": "b1_core_30",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "βTN có giá trị lớn nhất nên đặc tính cơ tự nhiên có đặc tính cơ cứng hơn tất cả các đặc tính cơ có điện trở phụ.\nChọn đúng hoặc sai cho phát biểu trên",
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
    "id": "b1_core_31",
    "lesson": 1,
    "source": "core",
    "type": "drag",
    "text": "Ghép đặc điểm của từng hệ truyền động điện cho phù hợp",
    "img": null,
    "groups": [
      {
        "zone": "1.Hệ truyền động không điều chỉnh",
        "items": [
          "Động cơ chỉ làm việc ở một cấp tốc độ đặt"
        ]
      },
      {
        "zone": "2.Hệ truyền động điều chỉnh",
        "items": [
          "Động cơ làm việc ở nhiều cấp tốc độ khác nhau"
        ]
      },
      {
        "zone": "3.Hệ truyền động bán tự động",
        "items": [
          "Ứng dụng nguyên tắc điều khiển vòng hở"
        ]
      },
      {
        "zone": "4.Hệ truyền động tự động",
        "items": [
          "Ứng dụng nguyên tắc điều khiển vòng kín"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "b1_core_32",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu dưới\nĐể đánh giá và so sánh các đặc tính cơ người ta đưa ra khái niệm độ cứng đặc tính cơ",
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
    "id": "b1_core_33",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Để xây dựng phương trình đặc tính cơ của động cơ một chiều kích từ độc lập cần dựa vào định luật nào?",
    "img": null,
    "answers": [
      {
        "text": "Định luật Kirchhoff 1",
        "img": null,
        "correct": false
      },
      {
        "text": "Định luật Kirchhoff 2",
        "img": null,
        "correct": true
      },
      {
        "text": "Định luật Ohm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_34",
    "lesson": 1,
    "source": "core",
    "type": "fill",
    "text": "Cho sơ đồ cấu trúc chung của hệ truyền động điện.\n1.Thành phần BBĐ trong sơ đồ được gọi là......",
    "img": "img/1794368896392-0b85a42e-35a5-4857-877a-e589248fa773.png",
    "fillAnswers": [
      "Bộ biến đổi",
      "Bộ Biến Đổi"
    ]
  },
  {
    "id": "b1_core_35",
    "lesson": 1,
    "source": "core",
    "type": "drag",
    "text": "Ghép các giải thích phù hợp cho các đại lượng của động cơ điện một chiều kích từ độc lập",
    "img": null,
    "groups": [
      {
        "zone": "Iư",
        "items": [
          "Dòng điện phần ứng động cơ"
        ]
      },
      {
        "zone": "Uư",
        "items": [
          "Điện áp phần ứng động cơ"
        ]
      },
      {
        "zone": "Rư",
        "items": [
          "Điện trở cuộn dây phần ứng"
        ]
      },
      {
        "zone": "Eư",
        "items": [
          "Sức điện động phần ứng"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "b1_core_36",
    "lesson": 1,
    "source": "core",
    "type": "multi",
    "text": "Cho đồ thị đặc tính cơ của động cơ một chiều kích từ độc lập khi thay đổi từ thông như hìnhư\nĐâu là phát biểu đúng (Chọn 2 đáp án)",
    "img": "img/1794369382054-6a1cf717-a849-44ef-8a73-1d6a84c620d8.png",
    "answers": [
      {
        "text": "Dòng điện ngấn mạch tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Mô men ngắn mạch tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Mô men ngắn mạch giảm",
        "img": null,
        "correct": true
      },
      {
        "text": "Tốc độ không tải lý tưởng tăng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_37",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đây là sơ đồ nguyên lý của động cơ điện loại nào?",
    "img": "img/1794371205994-5886bb4e-1c67-4307-a87a-4a02f2b3f1f6.png",
    "answers": [
      {
        "text": "Động cơ điện một chiều kích từ song song",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ điện một chiều kích từ hỗn hợp",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ điện một chiều kích từ độc lập",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ điện kích từ nối tiếp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_38",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Đây là sơ đồ nguyên lý của động cơ điện loại nào?",
    "img": "img/1794371349412-9c3767fb-5137-429c-9a44-c04dff8218bd.png",
    "answers": [
      {
        "text": "Động cơ điện một chiều kích từ song song",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ điện một chiều kích từ hỗn hợp",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ điện một chiều kích từ độc lập",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ điện một chiều kích từ nối tiếp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b1_core_39",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho biểu thức:\nĐây là đặc điểm ở trạng thái động cơ của động cơ điện",
    "img": "img/1794371690095-a902c0c9-cb3d-4b27-9074-3b95343248ae.png",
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
    "id": "b1_core_40",
    "lesson": 1,
    "source": "core",
    "type": "drag",
    "text": "Ghép các bộ phận của hệ truyền động điện cho phù hợp",
    "img": null,
    "groups": [
      {
        "zone": "Bộ điều khiển",
        "items": [
          "Bộ chỉnh định tham số"
        ]
      },
      {
        "zone": "Cơ cấu truyền biến lực",
        "items": [
          "Đai truyền"
        ]
      },
      {
        "zone": "Động cơ điện",
        "items": [
          "Động cơ điện xoay chiều"
        ]
      },
      {
        "zone": "Bộ biến đổi",
        "items": [
          "Bộ chỉnh lưu thyristor"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "b1_core_41",
    "lesson": 1,
    "source": "core",
    "type": "multi",
    "text": "Đâu là đặc điểm đường đặc tính khi thay đổi điện trở phần ứng của động cơ điện một chiều kích từ độc lập (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Mô men ngắn mạch giảm",
        "img": null,
        "correct": true
      },
      {
        "text": "Dòng điện ngắn mạch tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Điện trở phụ càng lớn thì độ cứng đặc tính cơ càng lớn",
        "img": null,
        "correct": false
      },
      {
        "text": "Tốc độ không tải lý tưởng không thay đổi",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b1_core_42",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Cho biểu thức:\nĐây là đặc điểm ở trạng thái máy phát của động cơ điện",
    "img": "img/1794379051510-04c65615-e732-440b-bddf-a6cd952d9523.png",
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
    "id": "b1_core_43",
    "lesson": 1,
    "source": "core",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu sau:\nĐặc tính cơ động là những trạng thái không xác lập của hệ thống truyền động điện\"",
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
    "id": "b2_core_1",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Pđm=13,5Kw; Rư= 0,058Ω ; Uđm=110V ; Iđm=145A ; nđm=1050v/p. Biết rằng I1=2Iđm, mở máy qua 3 cấp điện trở phụ. Xác định bội số dòng điện λ ?",
    "img": null,
    "answers": [
      {
        "text": "1,87",
        "img": null,
        "correct": true
      },
      {
        "text": "2,5",
        "img": null,
        "correct": false
      },
      {
        "text": "2,02",
        "img": null,
        "correct": false
      },
      {
        "text": "1,5",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_2",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=105A ; Uđm=220V, nđm =1000vong/phut ; Rư=0,056Ω ; Kϕ=2,04T ; Kết thúc quá trình khởi động động cơ làm việc xác lập trên đường đặc tính cơ tự nhiên với Mc=0,6Mđm. Tính tốc độ làm việc xác lập của động cơ?",
    "img": null,
    "answers": [
      {
        "text": "96,5 (rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "106,1 (rad/s)",
        "img": null,
        "correct": true
      },
      {
        "text": "134,2 (rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "128,2 (rad/s)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_3",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=105A ; Uđm=220V, nđm =1000vong/phut ; Rư=0,056Ω ; Kϕ=2,04T; Kết thúc quá trình khởi động động cơ làm việc xác lập trên đường đặc tính cơ tự nhiên với Mc=0,6Mđm. Tính điện trở phụ đưa vào để xảy ra hãm ngược khi hạ tải trọng với tốc độ -250vong/phut ?",
    "img": null,
    "answers": [
      {
        "text": "3,2Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "4,28Ω",
        "img": null,
        "correct": true
      },
      {
        "text": "6,7Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "5,28Ω",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_4",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=29A ; Uđm=220V, nđm =1200vong/phut ; Rư=0,45Ω ; Mc=0,6Mđm ; Kϕ=1,64T; Khi động cơ đang làm việc xác lập trên đường đặc tính tự nhiên với ωA=129,37 rad/s thì tiến hành hãm động năng kích từ độc lập với điện trở hãm đưa vào Rh=2,5Ω ; Tính dòng điện hãm ?",
    "img": null,
    "answers": [
      {
        "text": "82,5A",
        "img": null,
        "correct": false
      },
      {
        "text": "-60,5A",
        "img": null,
        "correct": false
      },
      {
        "text": "72,8A",
        "img": null,
        "correct": false
      },
      {
        "text": "-71,9A",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_5",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=60A; Uđm=220V, nđm =1200vong/phut; Xác định tốc độ của động cơ khi Rư=0,3Ω; Mc=0,7Mđm; Rf=0,62 Ω ; Kϕ=1,6T",
    "img": null,
    "answers": [
      {
        "text": "94,35 (rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "161,6(rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "113,35(rad/s)",
        "img": null,
        "correct": true
      },
      {
        "text": "145,6(rad/s)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_6",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=60A; Uđm=110V, nđm =500vong/phut; Xác định độ cứng đặc tính cơ β của đường đặc tính tự nhiên biết Rư =0,05Ω;Kϕ=2T",
    "img": null,
    "answers": [
      {
        "text": "-80",
        "img": null,
        "correct": true
      },
      {
        "text": "40",
        "img": null,
        "correct": false
      },
      {
        "text": "80",
        "img": null,
        "correct": false
      },
      {
        "text": "-40",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_7",
    "lesson": 2,
    "source": "core",
    "type": "multi",
    "text": "Đâu là đặc điểm của động cơ điện một chiều kích từ nối tiếp ? (chọn 3 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Momen động cơ không phụ thuộc vào sụt áp trên đường dây tải điện",
        "img": null,
        "correct": true
      },
      {
        "text": "Cuộn dây kích từ có tiết diện nhỏ, số vòng dây lớn",
        "img": null,
        "correct": false
      },
      {
        "text": "Mạch phần ứng và mạch kích từ mắc vào 2 nguồn một chiều khác nhau",
        "img": null,
        "correct": false
      },
      {
        "text": "Cuộn dây kích từ có tiết diện to, số vòng dây ít, chế tạo dễ dàng",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ có khả năng quá tải lớn về mô men",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_8",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nối dây động cơ kích từ độc lập khởi động qua 3 cấp điện trở phụ. Dựa vào sơ đồ trên hãy cho biết các tiếp điểm 1K, 2K, 3K dùng để làm gì ?",
    "img": "img/1794475026022-f2db4b1b-600c-4b45-95c2-69589a934e6f.png",
    "answers": [
      {
        "text": "Để cắt dần các điện trở phụ",
        "img": null,
        "correct": true
      },
      {
        "text": "Để hãm dừng động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Để tăng mômen mở máy",
        "img": null,
        "correct": false
      },
      {
        "text": "Để đảo chiều động cơ điện",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_9",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính khởi động của động cơ điện một chiều kích từ độc lập như hình vẽ. Đâu là biểu thức tính dòng điện I1 tại điểm f ?",
    "img": "img/1794475053757-adb699f7-5d03-4521-a51c-79843ecb74f1.png",
    "answers": [
      {
        "text": "I1 = (Uđm - Eđm) / R4",
        "img": null,
        "correct": false
      },
      {
        "text": "I1 = (Uđm - Eđm) / R2",
        "img": null,
        "correct": true
      },
      {
        "text": "I1 = (Uđm - Eđm) / R3",
        "img": null,
        "correct": false
      },
      {
        "text": "I1 = (Uđm - Eđm) / R1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_10",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính khởi động của động cơ điện một chiều kích từ độc lập như hình vẽ. Xác định điện trở phụ Rf3 bằng phương pháp đồ thị?",
    "img": "img/1794475081749-988b6f1f-670a-4900-b9d5-d88a95bfaadc.png",
    "answers": [
      {
        "text": "Rf3 = ((ih - bh) / ib) . Rư",
        "img": null,
        "correct": false
      },
      {
        "text": "Rf3 = (dh / ib) . Rư",
        "img": null,
        "correct": false
      },
      {
        "text": "Rf3 = ((if - id) / ib) . Rư",
        "img": null,
        "correct": false
      },
      {
        "text": "Rf3 = (fh / ib) . Rư",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_11",
    "lesson": 2,
    "source": "core",
    "type": "multi",
    "text": "Cho đồ thị đặc tính cơ như hình vẽ. Đặc tính cơ này có những đường tiệm cận nào ? ( chọn 2 đáp án)",
    "img": "img/1794475112252-3d514c1e-76d5-47c5-bac0-c79d1e6a8dca.png",
    "answers": [
      {
        "text": "Tiệm cận đường - U/KC",
        "img": null,
        "correct": false
      },
      {
        "text": "Tiệm cận trục hoành",
        "img": null,
        "correct": false
      },
      {
        "text": "Tiệm cận trục tung",
        "img": null,
        "correct": true
      },
      {
        "text": "Tiệm cận đường - (Rư+Rf)/K.C",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_12",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Pđm=13,5Kw; Rư= 0,058Ω ; Uđm=110V ; Iđm=145A ; nđm=1050v/p. Biết rằng I1=2Iđmvà động cơ mở máy qua 3 cấp ddienj trở phụ. Xác định giá trị điện trở phụ Rf3 đưa vào ?",
    "img": null,
    "answers": [
      {
        "text": "0,06 Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "0,263 Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "0,175 Ω",
        "img": null,
        "correct": true
      },
      {
        "text": "0,342 Ω",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_13",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=29A; Uđm=220V,nđm=1200vong/phut ; Rư=0,45Ω; Mc=0,6Mđm; Kϕ=1,64T; Tính tốc độ làm việc xác lập của động cơ ?",
    "img": null,
    "answers": [
      {
        "text": "135,6(rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "142,7(rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "110,2(rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "129,37(rad/s)",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_14",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=31A; Uđm=220V, nđm=1500vong/phut; Rư=0,52 Ω; Mc=0,8Mđm; Kϕ=1,29T; Khi động cơ đang làm việc xác lập trên đường đặc tính tự nhiên với WA=160,54rad/s thì tiến hành hãm động năng kích từ độc lập biết Ih =- 2Iđm; Xác định điện trở hãm đưa vào phần ứng động cơ?",
    "img": null,
    "answers": [
      {
        "text": "4,5 Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "3,9 Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "2,82 Ω",
        "img": null,
        "correct": true
      },
      {
        "text": "1,5 Ω",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_15",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính khởi động của động cơ điện một chiều kích từ độc lập như hình vẽ. Dựa vào đồ thị hãy cho biết động cơ này khởi động qua bao nhiêu cấp điện trở phụ ?",
    "img": "img/1794894914631-d570dfcc-e2e6-4daf-a2b2-e332677e4dd0.png",
    "answers": [
      {
        "text": "3",
        "img": null,
        "correct": true
      },
      {
        "text": "4",
        "img": null,
        "correct": false
      },
      {
        "text": "2",
        "img": null,
        "correct": false
      },
      {
        "text": "5",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_16",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính khởi động của động cơ điện một chiều kích từ độc lập như hình vẽ. Đâu là biểu thức tính dòng điện I2 tại điểm g?",
    "img": "img/1794894934132-ebec841d-e558-4297-89f7-caf7f3b5833d.png",
    "answers": [
      {
        "text": "I2 = (Uđm - Eđm) / R1",
        "img": null,
        "correct": false
      },
      {
        "text": "I2 = (Uđm - Eđm) / R3",
        "img": null,
        "correct": true
      },
      {
        "text": "I2 = (Uđm - Eđm) / R2",
        "img": null,
        "correct": false
      },
      {
        "text": "I2 = (Uđm - Eđm) / R4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_17",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý. Hãy cho biết đây là sơ đồ nguyên lý trạng thái hãm nào của động cơ một chiều kích từ nối tiếp?",
    "img": "img/1794894946652-66186b24-b8ec-45d1-b427-3de01d1e22ad.png",
    "answers": [
      {
        "text": "Hãm tái sinh của động cơ một chiều kích từ nối tiếp",
        "img": null,
        "correct": false
      },
      {
        "text": "Hãm động năng tự kích của động cơ một chiều kích từ nối tiếp",
        "img": null,
        "correct": true
      },
      {
        "text": "Hãm động năng kích từ độc lập của động cơ một chiều kích từ nối tiếp",
        "img": null,
        "correct": false
      },
      {
        "text": "Hãm ngược của động cơ một chiều kích từ nối tiếp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_18",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Pdm=13,5Kw; Rư= 0,058Ω; Uđm=110V; Iđm=145A; nđm=1050v/p. Biết rằng I1=2Iđm và động cơ mở máy qua 3 cấp điện trở phụ. Xác định giá trị điện trở phụ Rf1 đưa vào?",
    "img": null,
    "answers": [
      {
        "text": "0,01Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "0,05 Ω",
        "img": null,
        "correct": true
      },
      {
        "text": "1,05 Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "1,6 Ω",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_19",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Để đảm bảo an toàn cho động cơ khỏi nguy hiểm dòng điện khởi động thường chọn nằm trong khoảng nào?",
    "img": null,
    "answers": [
      {
        "text": "(1,1-1,5) Iđm",
        "img": null,
        "correct": false
      },
      {
        "text": "(2-2,5) Iđm",
        "img": null,
        "correct": true
      },
      {
        "text": "(1-1,3) Iđm",
        "img": null,
        "correct": false
      },
      {
        "text": "(2,5-3) Iđm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_20",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Tại sao ta thường đưa điện trở phụ vào mạch phần ứng ngay khi bắt đầu khởi động động cơ điện một chiều kích từ độc lập?",
    "img": null,
    "answers": [
      {
        "text": "Để tăng tốc độ động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Để giảm dòng khởi động",
        "img": null,
        "correct": true
      },
      {
        "text": "Để tăng từ thông",
        "img": null,
        "correct": false
      },
      {
        "text": "Để giảm điện áp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_21",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=19,7A; Uđm=220V, nđm=970vong/phut ; Rư=0,6Ω; Kϕđm=0,97T. Xác định điện trở phụ đưa vào để khi hãm động năng kích từ độc lập w=0,5wđm; Iư=Iđm",
    "img": null,
    "answers": [
      {
        "text": "0,5Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "1,9Ω",
        "img": null,
        "correct": true
      },
      {
        "text": "2,9Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "2,5Ω",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_22",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Động cơ một chiều kích từ nối tiếp có những trạng thái hãm nào?",
    "img": null,
    "answers": [
      {
        "text": "Hãm ngược; Hãm động năng",
        "img": null,
        "correct": true
      },
      {
        "text": "Hãm động năng",
        "img": null,
        "correct": false
      },
      {
        "text": "Hãm tái sinh, Ham động năng, Ham ngược",
        "img": null,
        "correct": false
      },
      {
        "text": "Hãm tái sinh; Hãm động năng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_23",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Iđm=31A; Uđm=220V, nđm=1500vong/phut; Rư=0,52Ω; Mc=0,8Mđm; Kϕ=1,29T; Khi động cơ đang làm việc xác lập trên đường đặc tính tự nhiên thì tiến hành hãm động năng kích từ độc lập biết điện trở hãm đưa vào bằng 2,82Ω; Xác định tốc độ làm việc xác lập mới của động cơ?",
    "img": null,
    "answers": [
      {
        "text": "-64,21(rad/s)",
        "img": null,
        "correct": true
      },
      {
        "text": "102,35(rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "-45,35 (rad/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "64,21(rad/s)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_24",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều kích từ độc lập có các thông số Pđm=13,5Kw; Rư=0,058Ω; Uđm=110V ; Iđm=145A ; nđm=1050v/p. Biết rằng I1=2Iđm và mở máy qua 3 cấp điện trở phụ. Xác định giá trị điện trở phụ Rf2 đưa vào ?",
    "img": null,
    "answers": [
      {
        "text": "0,094 Ω",
        "img": null,
        "correct": true
      },
      {
        "text": "0,05 Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "0,21Ω",
        "img": null,
        "correct": false
      },
      {
        "text": "0,3Ω",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_25",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính. Đâu là đoạn đặc tính hãm ngược của động cơ một chiều kích từ nối tiếp?",
    "img": "img/1794894967940-c42c15af-8025-4f46-9942-9d5f923b093e.png",
    "answers": [
      {
        "text": "Đoạn ad",
        "img": null,
        "correct": false
      },
      {
        "text": "Đoạn bc",
        "img": null,
        "correct": false
      },
      {
        "text": "Đoạn cd",
        "img": null,
        "correct": true
      },
      {
        "text": "Đoạn ab",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_26",
    "lesson": 2,
    "source": "core",
    "type": "multi",
    "text": "Khi hãm động năng kích từ độc lập đường đặc tính cơ có đặc điểm nào ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Không đi qua gốc tọa độ",
        "img": null,
        "correct": false
      },
      {
        "text": "Dạng đường thẳng",
        "img": null,
        "correct": true
      },
      {
        "text": "Dạng đường hypebol",
        "img": null,
        "correct": false
      },
      {
        "text": "Đi qua gốc tọa độ",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_27",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ như hình vẽ. Hãy chọn đáp án đúng hoặc sai cho phát biểu dưới: 1) Đường đặc tính số 2 là đường đặc tính hãm động năng của động cơ điện một chiều kích từ nối tiếp",
    "img": "img/1795240063941-e67c3d66-c56a-42a7-b0d3-e8847b0722d8.png",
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
    "id": "b2_core_28",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ như hình vẽ. Hãy chọn đáp án đúng hoặc sai cho phát biểu dưới: 1) Đường đặc tính số 2 là đường đặc tính hãm ngược của động cơ điện một chiều kích từ nối tiếp",
    "img": "img/1795240192126-426baa5b-165e-4e0b-b43e-814425ad01a0.png",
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
    "id": "b2_core_29",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ như hình vẽ. Hãy chọn đáp án đúng hoặc sai cho phát biểu dưới: 1) Đường đặc tính số 2 là đường đặc tính hãm tái sinh của động cơ điện một chiều kích từ nối tiếp",
    "img": "img/1795240226779-165acd15-60c4-4dfb-922e-9ae4678edb79.png",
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
    "id": "b2_core_30",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu dưới: 1) Để xây dựng đặc tính cơ tự nhiên của động cơ một chiều kích từ nối tiếp cần dựa vào đặc tính vạn năng",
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
    "id": "b2_core_31",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý khởi động động cơ một chiều kích từ nối tiếp. Hãy điền số còn thiếu vào chỗ trống: 1) Động cơ ở hình trên được khởi động qua......cấp điện trở phụ",
    "img": "img/1795240267096-2434ee24-fc0d-44aa-81fd-e2fb34440da0.png",
    "answers": [
      {
        "text": "3",
        "img": null,
        "correct": true
      },
      {
        "text": "2",
        "img": null,
        "correct": false
      },
      {
        "text": "4",
        "img": null,
        "correct": false
      },
      {
        "text": "1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_32",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị khởi động động cơ một chiều kích từ nối tiếp như hình. Giá trị điện trở phụ Rf2 = (df / bh).Rf \n1) Chọn đáp án đúng hoặc sai cho giá trị điện trở phụ ở trên",
    "img": "img/1795240474684-a2f7ae20-97de-460e-a21c-a3f90233122b.png",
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
    "id": "b2_core_33",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ như hình. Hãy chọn phương án đúng hoặc sai cho phát biểu dưới: 1) bc là đường đặc tính hãm động năng kích từ độc lập động cơ một chiều kích từ nối tiếp",
    "img": "img/1795240643728-f23463a3-64ec-48d3-97ab-06f5b5ee9a98.png",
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
    "id": "b2_core_34",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ như hình. Hãy chọn phương án đúng hoặc sai cho phát biểu dưới: 1) bc là đường đặc tính hãm ngược động cơ một chiều kích từ nối tiếp",
    "img": "img/1795240609911-717180ab-9b95-4b72-9295-99fe5813375d.png",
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
    "id": "b2_core_35",
    "lesson": 2,
    "source": "core",
    "type": "multi",
    "text": "Phát biểu nào sau đây không đúng về đặc điểm của động cơ một chiều kích từ nối tiếp ? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Khả năng quá tải về mô men nhỏ",
        "img": null,
        "correct": true
      },
      {
        "text": "Cuộn dây kích từ có số vòng dây ít",
        "img": null,
        "correct": false
      },
      {
        "text": "Cuộn dây kích từ có tiết diện nhỏ",
        "img": null,
        "correct": true
      },
      {
        "text": "Đặc tính cơ của động cơ một chiều kích từ nối tiếp mềm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_36",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Động cơ một chiều kích từ nối tiếp không có trạng thái.........?",
    "img": null,
    "answers": [
      {
        "text": "hãm tái sinh",
        "img": null,
        "correct": true
      },
      {
        "text": "hãm động năng",
        "img": null,
        "correct": false
      },
      {
        "text": "hãm ngược",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_37",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Chọn đáp án đúng hoặc sai cho phát biểu dưới: \n1) Các giá trị I1*, I2*, ...In* được gọi là dòng điện tuyệt đối",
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
    "id": "b2_core_38",
    "lesson": 2,
    "source": "core",
    "type": "drag",
    "text": "Hãy xếp trình tự các bước tính toán điện trở khởi động động cơ một chiều kích từ nối tiếp bằng phương pháp đồ thị",
    "img": null,
    "groups": [
      {
        "zone": "Bước 1",
        "items": [
          "Dựa vào thông số động cơ vẽ đặc tính cơ tự nhiên"
        ]
      },
      {
        "zone": "Bước 2",
        "items": [
          "Chọn cực X để kẻ các tia sáng"
        ]
      },
      {
        "zone": "Bước 3",
        "items": [
          "Vẽ các đường đặc tính khởi động"
        ]
      },
      {
        "zone": "Bước 4",
        "items": [
          "Xác định trị số các cấp điện trở khởi động"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "b2_core_39",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Điền số thích hợp vào chỗ trống: 1) Có...... cách để xác định độ cứng đặc tính cơ của động cơ",
    "img": null,
    "answers": [
      {
        "text": "2",
        "img": null,
        "correct": true
      },
      {
        "text": "3",
        "img": null,
        "correct": false
      },
      {
        "text": "1",
        "img": null,
        "correct": false
      },
      {
        "text": "4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_40",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "K = (pN)/(2πa) là hệ số kết cấu của động cơ. 1) Chọn đáp án đúng hoặc sai cho phát biểu trên",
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
    "id": "b2_core_41",
    "lesson": 2,
    "source": "core",
    "type": "drag",
    "text": "Trong biểu thức tính sức điện động phần ứng của động cơ: Eư = (pN / 2πa) * Φ * ω = K * Φ * ω. Hãy ghép giải thích các thông số của biểu thức cho phù hợp",
    "img": null,
    "groups": [
      {
        "zone": "a",
        "items": [
          "Số đôi mạch nhánh song song"
        ]
      },
      {
        "zone": "Φ",
        "items": [
          "Từ thông qua mỗi cực từ"
        ]
      },
      {
        "zone": "p",
        "items": [
          "Số đôi cực từ chính"
        ]
      },
      {
        "zone": "N",
        "items": [
          "Số thanh dẫn tác dụng của cuộn ứng"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "b2_core_42",
    "lesson": 2,
    "source": "core",
    "type": "multi",
    "text": "Để vẽ được đặc tính giảm áp của động cơ điện một chiều kích từ độc lập cần yêu cầu gì ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Vẽ đặc tính tự nhiên",
        "img": null,
        "correct": true
      },
      {
        "text": "Xác định điểm làm việc định mức",
        "img": null,
        "correct": false
      },
      {
        "text": "Xác định từ thông định mức",
        "img": null,
        "correct": false
      },
      {
        "text": "Xác định tốc độ không tải lý tưởng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b2_core_43",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Đâu là đặc điểm của trạng thái hãm động năng kích từ độc lập ?",
    "img": null,
    "answers": [
      {
        "text": "Cắt phần ứng động cơ ra khỏi lưới điện một chiều và đóng vào điện trở hãm, còn mạch kích từ vẫn nối với nguồn",
        "img": null,
        "correct": true
      },
      {
        "text": "Đảo chiều điện áp phần ứng và thêm vào điện trở phụ",
        "img": null,
        "correct": false
      },
      {
        "text": "Cắt cả phần ứng lẫn cuộn kích từ khỏi lưới điện để đóng vào điện trở hãm",
        "img": null,
        "correct": false
      },
      {
        "text": "Thêm điện trở phụ đủ lớn vào mạch phần ứng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b2_core_44",
    "lesson": 2,
    "source": "core",
    "type": "single",
    "text": "Đâu là phương trình đặc tính cơ của động cơ một chiều kích từ độc lập ?",
    "img": null,
    "answers": [
      {
        "text": "ω = Uư/(Kϕ) - (Rư+Rf)/(Kϕ)^2 * M",
        "img": null,
        "correct": true
      },
      {
        "text": "ω = Uư/(Kϕ) - Rư/(Kϕ) * Iư",
        "img": null,
        "correct": false
      },
      {
        "text": "K = (pN)/(2πa)",
        "img": null,
        "correct": false
      },
      {
        "text": "Iư = Mđt/(Kϕ)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_1",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Độ chênh lệch giữa tốc độ góc của rôto so với tốc độ của từ trường được gọi là ?",
    "img": null,
    "answers": [
      {
        "text": "Điện kháng mạch từ hóa",
        "img": null,
        "correct": false
      },
      {
        "text": "Hệ số trượt s",
        "img": null,
        "correct": true
      },
      {
        "text": "Tần số điện áp nguồn",
        "img": null,
        "correct": false
      },
      {
        "text": "Số đôi cực của động cơ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_2",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Đâu là phát biểu đúng khi giảm điện áp lưới đối với đặc tính cơ của động cơ không đồng bộ ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Tốc độ của từ trường tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Số đôi cực tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ trượt tới hạn không đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Mômen tới hạn sẽ giảm bằng bình phương lần độ suy giảm của điện áp",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_3",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Đâu là phát biểu đúng khi thay đổi số đôi cực p đối với đặc tính cơ của động cơ không đồng bộ ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Điện áp lưới tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Momen tới hạn không đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Tốc độ của từ trường thay đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Độ trượt tới hạn không đổi",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_4",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Khi thay đổi tần số của động cơ điện không đồng bộ thì mô men tới hạn biến đổi theo quy luật nào ?",
    "img": null,
    "answers": [
      {
        "text": "p/f",
        "img": null,
        "correct": false
      },
      {
        "text": "R2'/R1",
        "img": null,
        "correct": false
      },
      {
        "text": "U_f / f",
        "img": null,
        "correct": true
      },
      {
        "text": "R2'/Xnm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_5",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đối với động cơ không đồng bộ 3 pha rôto dây quấn khi mắc thêm điện trở phụ vào mạch rô to thì dòng điện khởi động như thế nào ?",
    "img": null,
    "answers": [
      {
        "text": "Càng giảm",
        "img": null,
        "correct": true
      },
      {
        "text": "Càng tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Không thay đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Có giá trị bằng không",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_6",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Để xây dựng đặc tính tự nhiên của động cơ điện không đồng bộ 3 pha cần cho độ trượt s biến thiên trong khoảng nào ?",
    "img": null,
    "answers": [
      {
        "text": "Từ 0 đến 0,5",
        "img": null,
        "correct": false
      },
      {
        "text": "Từ 0 đến 2",
        "img": null,
        "correct": false
      },
      {
        "text": "Từ 0 đến 1",
        "img": null,
        "correct": true
      },
      {
        "text": "Từ 0 đến 3",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_7",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Những thông số nào không ảnh hưởng đến đặc tính cơ của động cơ không đồng bộ ?",
    "img": null,
    "answers": [
      {
        "text": "Tần số",
        "img": null,
        "correct": false
      },
      {
        "text": "Số đôi cực",
        "img": null,
        "correct": false
      },
      {
        "text": "Điện áp",
        "img": null,
        "correct": false
      },
      {
        "text": "Từ thông",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_8",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Khi hãm ngược động cơ không đồng bộ có độ trượt s như thế nào ?",
    "img": null,
    "answers": [
      {
        "text": "s>3",
        "img": null,
        "correct": false
      },
      {
        "text": "s>2",
        "img": null,
        "correct": false
      },
      {
        "text": "s>1",
        "img": null,
        "correct": true
      },
      {
        "text": "s>0",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_9",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đâu là đặc điểm khi hãm động năng kích từ độc lập động cơ điện không đồng bộ 3 pha ?",
    "img": null,
    "answers": [
      {
        "text": "Thêm điện trở đủ lớn vào mạch stato",
        "img": null,
        "correct": false
      },
      {
        "text": "Đổi thứ tự 2 trong 3 pha điện áp đặt vào stato",
        "img": null,
        "correct": false
      },
      {
        "text": "Khi tốc độ rôto lớn hơn tốc độ của từ trường quay",
        "img": null,
        "correct": false
      },
      {
        "text": "Khi rôto đang quay ta cắt stato khỏi nguồn xoay chiều và đóng nguồn một chiều",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_10",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Phát biểu đúng về khái niệm hãm tái sinh động cơ không đồng bộ 3 pha?",
    "img": null,
    "answers": [
      {
        "text": "Là trạng thái máy phát mà động cơ biến cơ năng thành điện năng trả công suất tác dụng về lưới điện",
        "img": null,
        "correct": true
      },
      {
        "text": "Là trạng thái máy phát của động cơ mà động năng do động cơ đã tích lũy trước đó biến thành điện năng tạo ra mômen hãm",
        "img": null,
        "correct": false
      },
      {
        "text": "Là trạng thái máy phát của động cơ mà tốc độ quay của rôto quay ngược với chiều quay của từ trường",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_11",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ rôto dây quấn với điện trở phụ mỗi pha Rf=0,175Ω biết số liệu của động cơ như sau: Pđm=850Kw ; Iđm=450A ; Uđm=6000V, nđm=588vong/phut ; n1=600vong/phut. Xác định độ trượt s ?",
    "img": null,
    "answers": [
      {
        "text": "0,01",
        "img": null,
        "correct": false
      },
      {
        "text": "0,03",
        "img": null,
        "correct": false
      },
      {
        "text": "0,04",
        "img": null,
        "correct": false
      },
      {
        "text": "0,02",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_12",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ rôto dây quấn với điện trở phụ mỗi pha Rf=0,175Ω biết số liệu của động cơ như sau: Pđm=850Kw ; Iđm=450A ; Uđm=6000V, nđm=588vong/phut ; n1=600vong/phut ; λ= 2,15 ; Mđm=13805N.m. Xác định giá trị của Mth?",
    "img": null,
    "answers": [
      {
        "text": "32561(Nm)",
        "img": null,
        "correct": false
      },
      {
        "text": "29681(Nm)",
        "img": null,
        "correct": true
      },
      {
        "text": "41277(Nm)",
        "img": null,
        "correct": false
      },
      {
        "text": "15169(Nm)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_13",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ rôto dây quấn đang làm việc trên đường đặc tính tự nhiên có Mđm=23,7Nm ; R1=2Ω ; R'2 = 6,1Ω ; Xnm=3,5Ω ; U=380V ; 2p=4 ; tần số f=50Hz. Xác định tốc độ của từ trường ?",
    "img": null,
    "answers": [
      {
        "text": "157 rad/s",
        "img": null,
        "correct": true
      },
      {
        "text": "118 rad/s",
        "img": null,
        "correct": false
      },
      {
        "text": "164 rad/s",
        "img": null,
        "correct": false
      },
      {
        "text": "182 rad/s",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_14",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ rôto dây quấn đang làm việc trên đường đặc tính tự nhiên có Mđm=795Nm; R1=3,2Ω ; R'2=3,1Ω; Xnm=4,2Ω ; 2p=8 ; tần số f=50Hz, λ=2,2. Xác định độ trượt s tới hạn ?",
    "img": null,
    "answers": [
      {
        "text": "0,58",
        "img": null,
        "correct": true
      },
      {
        "text": "1,24",
        "img": null,
        "correct": false
      },
      {
        "text": "1,56",
        "img": null,
        "correct": false
      },
      {
        "text": "0,25",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_15",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính như hình vẽ\nHãy cho biết đặc tính cơ nhân tạo tương ứng với thay đổi thông số nào của động cơ không đồng bộ ?",
    "img": "img/1795269496451-c302863c-b681-4d77-9ef7-59b2380e3b59.png",
    "answers": [
      {
        "text": "Thay đổi điện trở và điện kháng phụ stato",
        "img": null,
        "correct": true
      },
      {
        "text": "Thay đổi tần số",
        "img": null,
        "correct": false
      },
      {
        "text": "Thay đổi số đôi cực",
        "img": null,
        "correct": false
      },
      {
        "text": "Thay đổi điện áp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_16",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đâu là biểu thức xác định dòng điện rôto quy đổi về phía stato ?",
    "img": null,
    "answers": [
      {
        "text": "I'2 = U_f / sqrt((R1 + R'2/s)^2 + Xnm^2)",
        "img": null,
        "correct": true
      },
      {
        "text": "I'2 = U_f / sqrt((R'2/s)^2 + Xnm^2)",
        "img": null,
        "correct": false
      },
      {
        "text": "I'2 = U_f / sqrt((R1 + R'2/s)^2)",
        "img": null,
        "correct": false
      },
      {
        "text": "I'2 = U_f / sqrt(R1^2 + Xnm^2)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_17",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Đâu gọi là phương trình đặc tính cơ của động cơ không đồng bộ ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "M = (3*U_f^2*R'2) / (s*[(R1 + R'2/s)^2 + Xnm^2])",
        "img": null,
        "correct": false
      },
      {
        "text": "M = (3*U_f^2*R'2) / (ω1*s*[(R1 + R'2/s)^2 + Xnm^2])",
        "img": null,
        "correct": true
      },
      {
        "text": "M = (3*U_f^2) / [(R1 + R'2/s)^2 + Xnm^2]",
        "img": null,
        "correct": false
      },
      {
        "text": "M = (2*Mth*(1 + αth)) / (s/sth + sth/s + 2*αth)",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_18",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đối với động cơ công suất lớn thì phương trình đặc tính cơ của động cơ không đồng bộ có dạng ?",
    "img": null,
    "answers": [
      {
        "text": "M = (2*Mth) / (s/sth + sth/s)",
        "img": null,
        "correct": true
      },
      {
        "text": "M = (αth) / (sth/s)",
        "img": null,
        "correct": false
      },
      {
        "text": "M = (1 + αth) / (s/sth)",
        "img": null,
        "correct": false
      },
      {
        "text": "M = (1 + αth) / s",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_19",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về độ cứng đặc tính cơ β của động cơ điện không đồng bộ ?",
    "img": null,
    "answers": [
      {
        "text": "Độ cứng đặc tính cơ thay đổi về dấu",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ cứng đặc tính cơ thay đổi cả về trị số và dấu",
        "img": null,
        "correct": true
      },
      {
        "text": "Độ cứng đặc tính cơ luôn dương",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ cứng đặc tính cơ luôn âm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_20",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Tại sao khi hãm tái sinh động cơ không đồng bộ thì độ trượt s < 0 ?",
    "img": null,
    "answers": [
      {
        "text": "ω < 2",
        "img": null,
        "correct": false
      },
      {
        "text": "ω > ω1",
        "img": null,
        "correct": true
      },
      {
        "text": "ω1 < 1",
        "img": null,
        "correct": false
      },
      {
        "text": "ω < ω1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_21",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho đặc tính dòng rôto của động cơ không đồng bộ như hình vẽ\nKhi tốc độ của động cơ bằng tốc độ của từ trường thì dòng điện rôto đã quy đổi về phía stato có giá trị bằng ?",
    "img": "img/1795340717437-a9c51095-9b51-46bf-ab52-a78cfd43a809.png",
    "answers": [
      {
        "text": "2 (A)",
        "img": null,
        "correct": false
      },
      {
        "text": "-0,5 (A)",
        "img": null,
        "correct": false
      },
      {
        "text": "1 (A)",
        "img": null,
        "correct": false
      },
      {
        "text": "0 (A)",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_22",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ có Mđm=23,7Nm ; R1=2Ω ; R'2 = 6,1Ω ; Xnm=3,5Ω ; U=380V ; 2p=4 ; ω1 = 157rad/s. Xác định độ trượt s biết động cơ làm việc với tốc độ n= -300 vong/phut.",
    "img": null,
    "answers": [
      {
        "text": "1,4",
        "img": null,
        "correct": false
      },
      {
        "text": "1,2",
        "img": null,
        "correct": true
      },
      {
        "text": "1,6",
        "img": null,
        "correct": false
      },
      {
        "text": "1,1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_23",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Ở vùng có độ trượt s >> sth thì độ cứng đặc tính cơ β của động cơ không đồng bộ 3 pha có giá trị?",
    "img": null,
    "answers": [
      {
        "text": "s = - (2*Mth*sth) / s^2",
        "img": null,
        "correct": false
      },
      {
        "text": "β = (2*Mth*sth) / (ω1*s^2)",
        "img": null,
        "correct": true
      },
      {
        "text": "s = (2*Mth) / ω1",
        "img": null,
        "correct": false
      },
      {
        "text": "s = - Mth / (sth*s^2)",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_24",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ rôto dây quấn đang làm việc trên đường đặc tính tự nhiên có Mđm=795Nm; R1=3,2Ω ; R'2=3,1Ω; Xnm=4,2Ω ; 2p=8 ; tần số f=50Hz, λ=2,2. Xác định mô men tới hạn ?",
    "img": null,
    "answers": [
      {
        "text": "1856 (Nm)",
        "img": null,
        "correct": false
      },
      {
        "text": "1937 (Nm)",
        "img": null,
        "correct": false
      },
      {
        "text": "1439 (Nm)",
        "img": null,
        "correct": false
      },
      {
        "text": "1749 (Nm)",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_25",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ rôto dây quấn có các thông số như sau: Pđm=850Kw ; Iđm=450A ; Uđm=6000V ; nđm=588vong/phut ; λ= 2,15; Sđm=0,02. Xác định giá trị của Sth?",
    "img": null,
    "answers": [
      {
        "text": "0,09",
        "img": null,
        "correct": false
      },
      {
        "text": "0,07",
        "img": null,
        "correct": false
      },
      {
        "text": "0,08",
        "img": null,
        "correct": true
      },
      {
        "text": "0,12",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_26",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ không đồng bộ có các thông số Pđm=22,5Kw ; nđm=1460v/p.; R1=0,2Ω ; R2=0,24Ω; X1=0,39Ω ; X2=0,46Ω ; U=380V ; p=2 ; tần số f=50Hz, thêm điện kháng phụ X'f2 = 0,75Ω . Xác định giá trị điện kháng ngắn mạch ?",
    "img": null,
    "answers": [
      {
        "text": "4,5",
        "img": null,
        "correct": false
      },
      {
        "text": "0,7",
        "img": null,
        "correct": false
      },
      {
        "text": "1,6",
        "img": null,
        "correct": true
      },
      {
        "text": "3,5",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_27",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Để xây dựng phương trình đặc tính cơ của động cơ điện không đồng bộ 3 pha cần coi động cơ là lý tưởng thỏa mãn điều kiện nào sau đây",
    "img": null,
    "answers": [
      {
        "text": "Tất cả các đáp án trên",
        "img": null,
        "correct": true
      },
      {
        "text": "Điện trở dây quấn rôto và stato coi như không đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Mạch từ chưa bão hòa",
        "img": null,
        "correct": false
      },
      {
        "text": "Ba pha động cơ là đối xứng",
        "img": null,
        "correct": false
      },
      {
        "text": "Bỏ qua tổn thất ma sát và tổn thất trong lõi thép",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_28",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Ở vùng có độ trượt s << sth thì độ cứng đặc tính cơ β của động cơ không đồng bộ 3 pha có giá trị ?",
    "img": null,
    "answers": [
      {
        "text": "β = - Mth / sth",
        "img": null,
        "correct": false
      },
      {
        "text": "β = - 2 / (ω1 * sth)",
        "img": null,
        "correct": false
      },
      {
        "text": "β = - (2 * Mth) / (ω1 * sth)",
        "img": null,
        "correct": true
      },
      {
        "text": "β = - (2 * Mth) / ω1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_29",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ thay thế 1 pha của động cơ điện không đồng bộ 3 pha\nHỏi I'2 được gọi là gì",
    "img": "img/1795330470894-e3a8de9c-1c95-4faa-aa92-95d00c089932.png",
    "answers": [
      {
        "text": "Dòng Rôto",
        "img": null,
        "correct": false
      },
      {
        "text": "Dòng Stato",
        "img": null,
        "correct": false
      },
      {
        "text": "Dòng điện từ hóa",
        "img": null,
        "correct": false
      },
      {
        "text": "Dòng rôto quy đổi về stato",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_30",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Đâu là phát biểu sai về đặc tính cơ khi thêm điện trở phụ mạch rôto của động cơ không đồng bộ ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Tốc độ của từ trường ω1 thay đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Tốc độ của từ trường ω1 không đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Mômen tới hạn giảm",
        "img": null,
        "correct": true
      },
      {
        "text": "Độ trượt Sth tăng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_31",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Chọn phương án đúng hoặc sai cho phát biểu dưới đây về động cơ điện không đồng bộ ba pha: 1. Khi thay đổi số đôi cực của động cơ điện thì độ trượt sth thay đổi",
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
    "id": "b3_core_32",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đối với động cơ điện không đồng bộ ba pha khi tốc độ động cơ bằng tốc độ từ trường thì độ trượt s bằng......",
    "img": null,
    "answers": [
      {
        "text": "0",
        "img": null,
        "correct": true
      },
      {
        "text": "1",
        "img": null,
        "correct": false
      },
      {
        "text": "0,5",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_33",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Đối với động cơ điện không đồng bộ ba pha khi tốc độ động cơ bằng không thì độ trượt s bằng......",
    "img": null,
    "answers": [
      {
        "text": "1",
        "img": null,
        "correct": true
      },
      {
        "text": "0",
        "img": null,
        "correct": false
      },
      {
        "text": "2",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_34",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Khi xảy ra hãm ngược động cơ không đồng bộ ba pha thì độ trượt s lớn hơn.... ....",
    "img": null,
    "answers": [
      {
        "text": "1",
        "img": null,
        "correct": true
      },
      {
        "text": "2",
        "img": null,
        "correct": false
      },
      {
        "text": "3",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_35",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ thay thế một pha của động cơ không đồng bộ ba pha như hình. Hãy chọn phương án đúng hoặc sai cho phát biểu dưới: 1) R1 là điện trở bên phía rôto đã quy đổi về phía stator",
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
    "id": "b3_core_36",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ thay thế một pha của động cơ không đồng bộ ba pha như hình. Hãy chọn phương án đúng hoặc sai cho phát biểu dưới: 1) R'2/s là điện trở mạch rôto quy đổi về stato",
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
    "id": "b3_core_37",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ thay thế một pha của động cơ không đồng bộ ba pha như hình. Hãy chọn phương án đúng hoặc sai cho phát biểu dưới: 1) R'2 là điện trở bên phía rôto đã quy đổi về phía stator",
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
    "id": "b3_core_38",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Chọn phương án đúng hoặc sai về biểu thức sth = ± R'2 / sqrt(R1^2 + Xnm^2): 1) Trong biểu thức trên dấu (+) ứng với trạng thái máy phát còn dấu (-) ứng với trạng thái động cơ",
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
    "id": "b3_core_39",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Chọn phương án đúng hoặc sai cho phát biểu dưới đây về động cơ điện không đồng bộ ba pha: 1) Khi thay đổi điện áp theo hướng giảm thì tốc độ của từ trường ω1 không đổi",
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
    "id": "b3_core_40",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Giải thích các kí hiệu thông số của động cơ điện không đồng bộ ba pha cho phù hợp: ω1 được gọi là gì ?",
    "img": null,
    "answers": [
      {
        "text": "Tốc độ của từ trường quay",
        "img": null,
        "correct": true
      },
      {
        "text": "Độ trượt của động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Tần số điện áp nguồn đặt vào stator",
        "img": null,
        "correct": false
      },
      {
        "text": "Trị số hiệu dụng của điện áp pha",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_41",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Giải thích các kí hiệu thông số của động cơ điện không đồng bộ ba pha cho phù hợp: s được gọi là gì ?",
    "img": null,
    "answers": [
      {
        "text": "Độ trượt của động cơ",
        "img": null,
        "correct": true
      },
      {
        "text": "Tốc độ của từ trường quay",
        "img": null,
        "correct": false
      },
      {
        "text": "Tần số điện áp nguồn đặt vào stator",
        "img": null,
        "correct": false
      },
      {
        "text": "Trị số hiệu dụng của điện áp pha",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_42",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Giải thích các kí hiệu thông số của động cơ điện không đồng bộ ba pha cho phù hợp: f được gọi là gì ?",
    "img": null,
    "answers": [
      {
        "text": "Tần số điện áp nguồn đặt vào stator",
        "img": null,
        "correct": true
      },
      {
        "text": "Tốc độ của từ trường quay",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ trượt của động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Trị số hiệu dụng của điện áp pha",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_43",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Giải thích các kí hiệu thông số của động cơ điện không đồng bộ ba pha cho phù hợp: Uf được gọi là gì ?",
    "img": null,
    "answers": [
      {
        "text": "Trị số hiệu dụng của điện áp pha",
        "img": null,
        "correct": true
      },
      {
        "text": "Tốc độ của từ trường quay",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ trượt của động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Tần số điện áp nguồn đặt vào stator",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b3_core_44",
    "lesson": 3,
    "source": "core",
    "type": "single",
    "text": "Cho đặc tính cơ của một số động cơ như hình vẽ\nDựa vào đồ thị xác định đâu là dạng đặc tính cơ của động cơ điện không đồng bộ?",
    "img": "img/1795340783793-e6af55ef-0675-4608-82cf-c633574d6757.png",
    "answers": [
      {
        "text": "Đường số 3",
        "img": null,
        "correct": false
      },
      {
        "text": "Đường số 1",
        "img": null,
        "correct": false
      },
      {
        "text": "Đường số 2",
        "img": null,
        "correct": false
      },
      {
        "text": "Đường số 4",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_45",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Đâu là phát biểu đúng về đặc tính cơ khi thêm điện trở phụ mạch stator của động cơ không đồng bộ ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Tốc độ của từ trường ω1 thay đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Tốc độ của từ trường ω1 không đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Độ trượt Sth tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Mômen tới hạn giảm",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_46",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Mục đích chính của các giả thiết nêu trên trong việc xây dựng sơ đồ thay thế động cơ không đồng bộ là gì? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Để cho phép áp dụng các phương pháp phân tích mạch điện tuyến tính",
        "img": null,
        "correct": true
      },
      {
        "text": "Để mô hình có thể tính toán chính xác tất cả các hiện tượng phi tuyến",
        "img": null,
        "correct": false
      },
      {
        "text": "Để phức tạp hóa mô hình toán học của động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Để đơn giản hóa quá trình phân tích và tính toán các đặc tính làm việc của động cơ",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b3_core_47",
    "lesson": 3,
    "source": "core",
    "type": "multi",
    "text": "Phát biểu nào sau đây là đúng về điện áp lưới được đề cập trong giả thiết khi xây dựng sơ đồ thay thế động cơ không đồng bộ ba pha? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Sự mất cân bằng pha của điện áp lưới được đưa vào tính toán",
        "img": null,
        "correct": false
      },
      {
        "text": "Điện áp lưới có chứa các thành phần sóng hài bậc cao",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ đang hoạt động trong điều kiện đối xứng pha hoàn toàn",
        "img": null,
        "correct": true
      },
      {
        "text": "Điện áp cung cấp cho động cơ là dạng hình sin lý tưởng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_1",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Đâu là bộ biến đổi của hệ truyền động máy phát động cơ (F-Đ)",
    "img": null,
    "answers": [
      {
        "text": "Bộ chỉnh lưu",
        "img": null,
        "correct": false
      },
      {
        "text": "Bộ nghịch lưu",
        "img": null,
        "correct": false
      },
      {
        "text": "Máy phát điện một chiều kích từ độc lập",
        "img": null,
        "correct": true
      },
      {
        "text": "Máy biến áp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_2",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cần tối thiểu bao nhiêu động cơ để tạo thành hệ truyền động máy phát - động cơ điện một chiều (F-Đ)",
    "img": null,
    "answers": [
      {
        "text": "3",
        "img": null,
        "correct": true
      },
      {
        "text": "4",
        "img": null,
        "correct": false
      },
      {
        "text": "2",
        "img": null,
        "correct": false
      },
      {
        "text": "5",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_3",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ của hệ truyền động F-Đ như hình vẽ. Dựa vào đồ thị hãy cho biết đây là chế độ làm việc nào ?",
    "img": "img/1796012208461-4cce31f7-e35d-4d07-a99c-af3985bd317d.png",
    "answers": [
      {
        "text": "Chế độ động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ hãm tái sinh",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ hãm động năng",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ hãm ngược",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_4",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ của hệ truyền động F-Đ như hình vẽ. Dựa vào đồ thị hãy cho biết đây là chế độ làm việc nào ?",
    "img": "img/1796012223726-f00ece3b-e407-469a-842c-f3fc878e4893.png",
    "answers": [
      {
        "text": "Chế độ hãm ngược",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ hãm động năng",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ hãm tái sinh",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_5",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị đặc tính cơ của hệ truyền động F-Đ như hình vẽ. Dựa vào đồ thị hãy cho biết đây là chế độ làm việc nào ?",
    "img": "img/1796012237973-fc67eb20-fcf6-4598-9ec3-89ef6ce9240c.png",
    "answers": [
      {
        "text": "Chế độ hãm ngược",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ máy phát",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ động cơ",
        "img": null,
        "correct": true
      },
      {
        "text": "Chế độ hãm tái sinh",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_6",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Vùng hãm ngược của động cơ trong hệ truyền động F-Đ được giới hạn bởi đặc tính nào ?",
    "img": null,
    "answers": [
      {
        "text": "Đặc tính hãm tái sinh và trục tung",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặc tính hãm tái sinh và trục hoành",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặc tính hãm động năng và trục hoành",
        "img": null,
        "correct": true
      },
      {
        "text": "Đặc tính hãm tái sinh và đặc tính hãm động năng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_7",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị làm việc hệ F-Đ. Đâu là đoạn đặc tính hãm ngược của hệ F-Đ ?",
    "img": "img/1796012254839-2a7fde25-b4fc-4541-b0ca-eb0da915cd67.png",
    "answers": [
      {
        "text": "CD",
        "img": null,
        "correct": true
      },
      {
        "text": "DE",
        "img": null,
        "correct": false
      },
      {
        "text": "BC",
        "img": null,
        "correct": false
      },
      {
        "text": "EA'",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_8",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Hệ truyền động F-Đ làm việc dựa trên nguyên lý nào để điều chỉnh tốc độ động cơ ?",
    "img": null,
    "answers": [
      {
        "text": "Điều chỉnh điện áp kích từ cho máy phát",
        "img": null,
        "correct": true
      },
      {
        "text": "Điều chỉnh từ thông cho máy phát",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh từ thông cho động cơ điện xoay chiều",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh điện trở cho động cơ một chiều",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_9",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải phương trình đặc tính của hệ truyền động F-Đ ?",
    "img": null,
    "answers": [
      {
        "text": "ω = ω0(UKF, UKĐ) - M / β(UKĐ)",
        "img": null,
        "correct": false
      },
      {
        "text": "ω = (Udo.cosβ)/(Kϕđm) + [RΣ/(Kϕđm)²].M",
        "img": null,
        "correct": true
      },
      {
        "text": "ω = (KF/KΦ).UKF - [R/(KΦ)²].M",
        "img": null,
        "correct": false
      },
      {
        "text": "ω = (KF/KΦ).UKF - (R.I)/KΦ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_10",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Đâu là nhược điểm quan trọng nhất của hệ F-Đ ?",
    "img": null,
    "answers": [
      {
        "text": "Chuyển đổi trạng thái linh hoạt",
        "img": null,
        "correct": false
      },
      {
        "text": "Sử dụng nhiều máy điện quay",
        "img": null,
        "correct": true
      },
      {
        "text": "Khả năng quá tải lớn",
        "img": null,
        "correct": false
      },
      {
        "text": "Công suất lắp đặt nhỏ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_11",
    "lesson": 4,
    "source": "core",
    "type": "multi",
    "text": "Đâu là đặc điểm của chế độ động cơ trong hệ truyền động F-Đ (chọn 2 đáp án đúng)",
    "img": null,
    "answers": [
      {
        "text": "PĐ = E.I = 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Pcơ = M.ω = 0",
        "img": null,
        "correct": false
      },
      {
        "text": "PĐ = E.I < 0",
        "img": null,
        "correct": true
      },
      {
        "text": "PF = EF.I > 0",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_12",
    "lesson": 4,
    "source": "core",
    "type": "multi",
    "text": "Đâu là đặc điểm của chế độ hãm tái sinh trong hệ truyền động F-Đ (chọn 2 đáp án đúng)",
    "img": null,
    "answers": [
      {
        "text": "PF = EF.I = 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Pcơ = M.ω = 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Pcơ = M.ω < 0",
        "img": null,
        "correct": true
      },
      {
        "text": "PĐ = E.I > 0",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_13",
    "lesson": 4,
    "source": "core",
    "type": "multi",
    "text": "Đâu là các phương pháp điều chỉnh tốc độ động cơ điện một chiều ? (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Điều chỉnh tần số",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh điện trở mạch phần ứng",
        "img": null,
        "correct": true
      },
      {
        "text": "Điều chỉnh số đôi cực",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh điện áp cấp cho phần ứng động cơ",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_14",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Đâu là đặc điểm của phương pháp điều chỉnh tốc độ bằng cách thay đổi điện trở mạch phần ứng ?",
    "img": null,
    "answers": [
      {
        "text": "Điện trở mạch phần ứng càng tăng, độ dốc đặc tính cơ càng lớn, đặc tính cơ càng mềm và độ ổn định tốc độ càng kém",
        "img": null,
        "correct": true
      },
      {
        "text": "Phương pháp này chỉ cho phép điều chỉnh thay đổi tốc độ về phía tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Tổn hao công suất dưới dạng nhiệt nhỏ",
        "img": null,
        "correct": false
      },
      {
        "text": "Phương pháp này chỉ cho phép điều chỉnh thay đổi tốc độ về phía tăng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_15",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là cách phân loại bộ biến đổi trong hệ truyền động T-Đ ?",
    "img": null,
    "answers": [
      {
        "text": "Sơ đồ mắc",
        "img": null,
        "correct": false
      },
      {
        "text": "Loại van mắc trong mạch",
        "img": null,
        "correct": false
      },
      {
        "text": "Số pha",
        "img": null,
        "correct": false
      },
      {
        "text": "Chế độ dòng tải",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_16",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Hệ truyền động T-Đ làm việc dựa trên nguyên lý nào để điều chỉnh tốc độ động cơ ?",
    "img": null,
    "answers": [
      {
        "text": "Điều chỉnh từ thông động cơ điện một chiều",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh điện trở động cơ điện một chiều",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh tần số nguồn cấp",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh góc điều khiển α",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_17",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Tại sao trong hệ truyền động T-Đ đảo chiều quay sử dụng bộ biến đổi kép thì giữa 2 bộ biến đổi cần sử dụng cuộn kháng cân bằng ?",
    "img": null,
    "answers": [
      {
        "text": "Tăng quá trình chuyển mạch giữa hai bộ biến đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Giảm điện áp cấp cho bộ biến đổi 2",
        "img": null,
        "correct": false
      },
      {
        "text": "Giảm dòng cân bằng chuyển dịch giữa hai bộ biến đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Tăng tổn thất phụ giữa 2 bộ biến đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_18",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Phát biểu nào đúng với góc điều khiển α đối với sơ đồ hình tia 1 pha, hình cầu 1 pha ?",
    "img": null,
    "answers": [
      {
        "text": "Góc điều khiển tính từ thời điểm giao nhau dòng điện giữa các pha",
        "img": null,
        "correct": false
      },
      {
        "text": "Góc điều khiển tính từ thời điểm giao nhau điện áp giữa các pha",
        "img": null,
        "correct": false
      },
      {
        "text": "Góc điều khiển tính từ thời điểm Ung = 0 tới thời điểm phát xung",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_19",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Đâu là phương trình đặc tính cơ của hệ truyền động thyristor động cơ ?",
    "img": null,
    "answers": [
      {
        "text": "I = M / (Kϕđm)",
        "img": null,
        "correct": false
      },
      {
        "text": "ω'0 = (Udo.cosα)/(Kϕđm)",
        "img": null,
        "correct": false
      },
      {
        "text": "ω = (Udo.cosα)/(Kϕđm) - [RΣ/(Kϕđm)²].M",
        "img": null,
        "correct": true
      },
      {
        "text": "ω = (Udo.cosα)/(Kϕđm) - (RΣ/(Kϕđm)).I",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_20",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Tại sao đặc tính cơ trong hệ truyền động T-Đ không đảo chiều lại chỉ tồn tại ở 1 nửa mặt phẳng ?",
    "img": null,
    "answers": [
      {
        "text": "Vì hệ truyền động T-Đ không có hãm ngược",
        "img": null,
        "correct": false
      },
      {
        "text": "Vì các van không cho dòng chạy theo chiều ngược",
        "img": null,
        "correct": true
      },
      {
        "text": "Vì hệ truyền động T-Đ không có hãm tái sinh",
        "img": null,
        "correct": false
      },
      {
        "text": "Vì góc điều khiển luôn nhỏ hơn",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_21",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Trong hệ truyền động T-Đ khi hãm động năng thì góc điều khiển có giá trị ?",
    "img": null,
    "answers": [
      {
        "text": "Nhỏ hơn π/2",
        "img": null,
        "correct": false
      },
      {
        "text": "Lớn hơn π/2",
        "img": null,
        "correct": false
      },
      {
        "text": "Bằng 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Bằng π/2",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_22",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Trong hệ truyền động T-Đ khi hãm tái sinh thì góc điều khiển có giá trị ?",
    "img": null,
    "answers": [
      {
        "text": "Bằng 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Bằng π/2",
        "img": null,
        "correct": false
      },
      {
        "text": "Lớn hơn π/2",
        "img": null,
        "correct": true
      },
      {
        "text": "Nhỏ hơn π/2",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_23",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Hệ số phụ thuộc sơ đồ chỉnh lưu Ku = (m/π).sin(π/m).√2 với m là số pha chỉnh lưu. Hỏi với sơ đồ chỉnh lưu cầu 3 pha thì Ku bằng bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "1,17",
        "img": null,
        "correct": false
      },
      {
        "text": "3,2",
        "img": null,
        "correct": false
      },
      {
        "text": "2,34",
        "img": null,
        "correct": true
      },
      {
        "text": "2,6",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_24",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Hệ số phụ thuộc sơ đồ chỉnh lưu Ku = (m/π).sin(π/m).√2 với m là số pha chỉnh lưu. Hỏi với sơ đồ chỉnh lưu tia 3 pha thì Ku bằng bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "0,8",
        "img": null,
        "correct": false
      },
      {
        "text": "2,4",
        "img": null,
        "correct": false
      },
      {
        "text": "1,17",
        "img": null,
        "correct": true
      },
      {
        "text": "1,5",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_25",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Hệ số phụ thuộc sơ đồ chỉnh lưu Ku = (m/π).sin(π/m).√2 với m là số pha chỉnh lưu. Hỏi với sơ đồ chỉnh lưu cầu 1 pha thì Ku bằng bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "2,34",
        "img": null,
        "correct": false
      },
      {
        "text": "1,6",
        "img": null,
        "correct": false
      },
      {
        "text": "0,9",
        "img": null,
        "correct": true
      },
      {
        "text": "0,7",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_26",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều có các thông số: Uđm=220V ; Iđm=73A, nđm=1050v/p ; Rư=0,12Ω, bộ chỉnh lưu cầu 3 pha có Udo=297V, điện trở bộ chỉnh lưu RCL=0,38Ω, tốc độ lớn nhất là 110 rad/s, phạm vi điều chỉnh D=10:1. Góc điều khiển nhỏ nhất là bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "40,5°",
        "img": null,
        "correct": false
      },
      {
        "text": "33,5°",
        "img": null,
        "correct": true
      },
      {
        "text": "26,4°",
        "img": null,
        "correct": false
      },
      {
        "text": "35,7°",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_27",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều có các thông số: Uđm=220V ; Iđm=73A, nđm=1050v/p ; Rư=0,12Ω, bộ chỉnh lưu cầu 3 pha có Udo=297V, điện trở bộ chỉnh lưu RCL=0,38Ω, tốc độ nhỏ nhất là 11 rad/s, phạm vi điều chỉnh D=10:1. Góc điều khiển lớn nhất là bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "65,7°",
        "img": null,
        "correct": false
      },
      {
        "text": "95,5°",
        "img": null,
        "correct": false
      },
      {
        "text": "80,5°",
        "img": null,
        "correct": false
      },
      {
        "text": "78,8°",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_28",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Cho động cơ điện một chiều có các thông số: Uđm=220V ; Iđm=73A, nđm=1050v/p ; Rư=0,12Ω, bộ chỉnh lưu cầu 3 pha có Udo=297V, điện trở bộ chỉnh lưu RCL=0,38Ω, phạm vi điều chỉnh D=10:1. Tốc độ nhỏ nhất trong dải điều chỉnh ?",
    "img": null,
    "answers": [
      {
        "text": "13 rad/s",
        "img": null,
        "correct": false
      },
      {
        "text": "11 rad/s",
        "img": null,
        "correct": true
      },
      {
        "text": "9 rad/s",
        "img": null,
        "correct": false
      },
      {
        "text": "17 rad/s",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_29",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Trong hệ truyền động F-Đ năng lượng được vận chuyển theo chiều từ tải → động cơ → máy phát → nguồn là ở chế độ ...........?",
    "img": null,
    "answers": [
      {
        "text": "động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "hãm tái sinh",
        "img": null,
        "correct": true
      },
      {
        "text": "hãm động năng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b4_core_30",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Hệ truyền động F-Đ làm việc theo nguyên lý .........?",
    "img": null,
    "answers": [
      {
        "text": "điều chỉnh điện trở",
        "img": null,
        "correct": false
      },
      {
        "text": "điều chỉnh số đôi cực",
        "img": null,
        "correct": false
      },
      {
        "text": "điều chỉnh điện áp",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_31",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Trong hệ truyền động F-Đ ở vùng hãm tái sinh E và EF mắc xung đối nhau.",
    "img": null,
    "answers": [
      {
        "text": "Sai",
        "img": null,
        "correct": false
      },
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_32",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Với tải có đặc tính mômen không đổi thì giá trị phạm vi điều chỉnh tốc độ không vượt quá 10.",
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
    "id": "b4_core_33",
    "lesson": 4,
    "source": "core",
    "type": "multi",
    "text": "Phát biểu nào sau đây đúng (chọn 2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Tốc độ nhỏ nhất của dải điều chỉnh bị giới hạn bởi dòng điện lớn nhất",
        "img": null,
        "correct": false
      },
      {
        "text": "Tốc độ lớn nhất của hệ thống bị chặn bởi đặc tính cơ tự nhiên là đặc tính có điện từ thông và điện áp phần ứng nhỏ nhất",
        "img": null,
        "correct": false
      },
      {
        "text": "Tốc độ nhỏ nhất của dải điều chỉnh bị giới hạn bởi yêu cầu về sai số tốc độ và về mômen khởi động",
        "img": null,
        "correct": true
      },
      {
        "text": "Tốc độ lớn nhất của hệ thống bị chặn bởi đặc tính cơ tự nhiên là đặc tính có điện từ thông và điện áp phần ứng định mức",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b4_core_34",
    "lesson": 4,
    "source": "core",
    "type": "single",
    "text": "Trong hệ truyền động F-Đ cần sử dụng máy điện không đồng bộ ba pha là động cơ sơ cấp để kéo máy phát điện.",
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
    "id": "b5_core_1",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đặc tính cơ của hệ truyền động xung áp - động cơ là những đường thẳng chỉ đúng với chế độ dòng liên tục đúng hay sai ?",
    "img": null,
    "answers": [
      {
        "text": "Sai",
        "img": null,
        "correct": false
      },
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b5_core_2",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu là phương trình đặc tính cơ của hệ truyền động xung áp - động cơ?",
    "img": null,
    "answers": [
      {
        "text": "ω0 = γU / (Kϕđm)",
        "img": null,
        "correct": false
      },
      {
        "text": "ω = γU / (Kϕđm) - [RΣ / (Kϕđm)²].M",
        "img": null,
        "correct": true
      },
      {
        "text": "M = KϕđmI",
        "img": null,
        "correct": false
      },
      {
        "text": "ω = γU / (Kϕđm) - (RΣ / Kϕđm).I",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_3",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Trong biểu thức tốc độ không tải lý tưởng ω0 = γU / (Kϕđm) của hệ truyền động xung áp - động cơ, trong đó γ được gọi là gì?",
    "img": null,
    "answers": [
      {
        "text": "Độ rộng xung điện áp",
        "img": null,
        "correct": true
      },
      {
        "text": "Điện áp trung bình của nguồn đặt vào động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Mô men",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ cứng đặc tính cơ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_4",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Độ rộng xung điện áp nằm trong khoảng nào ?",
    "img": null,
    "answers": [
      {
        "text": "0÷1",
        "img": null,
        "correct": true
      },
      {
        "text": "0÷2",
        "img": null,
        "correct": false
      },
      {
        "text": "0÷3",
        "img": null,
        "correct": false
      },
      {
        "text": "0÷4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_5",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý hệ truyền động xung áp động cơ. Giá trị trung bình điện áp nhận được trên tải sẽ là ?",
    "img": "img/1796696406193-8163a526-9c55-4f74-ba68-45473309c903.png",
    "answers": [
      {
        "text": "Utb = γU",
        "img": null,
        "correct": true
      },
      {
        "text": "Utb = U",
        "img": null,
        "correct": false
      },
      {
        "text": "Utb = 1/2 E",
        "img": null,
        "correct": false
      },
      {
        "text": "Utb = E",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_6",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho đặc tính cơ hệ truyền động xung áp động cơ một chiều như hình vẽ",
    "img": "img/1796696422989-e2c7a603-cd0b-48bd-b396-89e86fb1b519.png",
    "answers": [
      {
        "text": "Độ cứng đặc tính cơ tăng",
        "img": null,
        "correct": false
      },
      {
        "text": "Độ cứng đặc tính cơ giảm",
        "img": null,
        "correct": true
      },
      {
        "text": "Độ cứng đặc tính cơ không thay đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_7",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị dòng, áp hệ truyền động xung áp động cơ một chiều như hình vẽ. Dựa vào đồ thị hãy cho biết hình nào là trường hợp dòng liên tục?",
    "img": "img/1796696439043-b36a5b0b-1d8e-4b52-8240-68b5ea3ea4b1.png",
    "answers": [
      {
        "text": "Hình 3",
        "img": null,
        "correct": false
      },
      {
        "text": "Hình 1",
        "img": null,
        "correct": true
      },
      {
        "text": "Hình 2",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_8",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Để điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi điện áp ta dùng bộ biến đổi điện áp xoay chiều đúng hay sai ?",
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
    "id": "b5_core_9",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là biểu thức tính điện trở tương đương trong mạch một chiều khi điều chỉnh điện trở mạch rôto động cơ không đồng bộ 3 pha ?",
    "img": null,
    "answers": [
      {
        "text": "(tđ/tn)R0",
        "img": null,
        "correct": true
      },
      {
        "text": "γR0",
        "img": null,
        "correct": false
      },
      {
        "text": "(tđ/(tđ+tn))R0",
        "img": null,
        "correct": false
      },
      {
        "text": "(tđ/T)R0",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_10",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý điều khiển điện trở mạch rôto cho động cơ điện không đồng bộ 3 pha như hình vẽ. Khi khóa T1 dẫn thì điện trở tương đương trong mạch rôto bằng bao nhiêu?",
    "img": "img/1796696451355-b25e78f8-ab6b-403e-9d27-e081e98109c0.png",
    "answers": [
      {
        "text": "1/2 R0",
        "img": null,
        "correct": false
      },
      {
        "text": "R0",
        "img": null,
        "correct": false
      },
      {
        "text": "0",
        "img": null,
        "correct": true
      },
      {
        "text": "1/4 R0",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_11",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nối tầng van điện như hình vẽ. Trong sơ đồ bộ nghịch lưu dùng để làm gì ?",
    "img": "img/1796696462422-e5e32f2d-e27a-43c6-9554-8659991b4964.png",
    "answers": [
      {
        "text": "Chuyển đổi nguồn năng lượng xoay chiều thành một chiều",
        "img": null,
        "correct": false
      },
      {
        "text": "Lọc tín hiệu",
        "img": null,
        "correct": false
      },
      {
        "text": "Tăng điện áp trả về lưới điện",
        "img": null,
        "correct": false
      },
      {
        "text": "Chuyển đổi nguồn năng lượng một chiều thành xoay chiều có tần số của điện áp lưới",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b5_core_12",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Khi điều chỉnh tăng số đôi cực từ cho động cơ điện không đồng bộ tốc độ của từ trường quay thay đổi như thế nào?",
    "img": null,
    "answers": [
      {
        "text": "Không đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Giảm",
        "img": null,
        "correct": true
      },
      {
        "text": "Bằng không",
        "img": null,
        "correct": false
      },
      {
        "text": "Tăng",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_13",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Để thay đổi được số đôi cực người ta phải chế tạo những động cơ đặc biệt gọi là động cơ đa cấp tốc độ. Phổ biến nhất là loại động cơ bao nhiêu cấp ?",
    "img": null,
    "answers": [
      {
        "text": "3 cấp tốc độ",
        "img": null,
        "correct": false
      },
      {
        "text": "2 cấp tốc độ",
        "img": null,
        "correct": true
      },
      {
        "text": "1 cấp tốc độ",
        "img": null,
        "correct": false
      },
      {
        "text": "4 cấp tốc độ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_14",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý biến tần nguồn áp như hình. Trong đó bộ nghịch lưu gồm các van bán dẫn S1, S2, S3, S4, S5, S6, điện áp ra của bộ nghịch lưu lệch nhau về thời gian là bao nhiêu?",
    "img": "img/1796696471566-16d0d2bc-102d-45ed-a619-1c65ddb995ea.png",
    "answers": [
      {
        "text": "360",
        "img": null,
        "correct": false
      },
      {
        "text": "180",
        "img": null,
        "correct": false
      },
      {
        "text": "120",
        "img": null,
        "correct": true
      },
      {
        "text": "90",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_15",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Tại sao khi thay đổi số đôi cực từ thì tốc độ động cơ không đồng bộ ba pha lại thay đổi ?",
    "img": null,
    "answers": [
      {
        "text": "Do tần số thay đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Do tốc độ từ trường ω1 thay đổi",
        "img": null,
        "correct": true
      },
      {
        "text": "Do điện áp thay đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Do độ trượt thay đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_16",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu là van điều khiển không dùng trong hệ truyền động xung áp động cơ ?",
    "img": null,
    "answers": [
      {
        "text": "GTO",
        "img": null,
        "correct": false
      },
      {
        "text": "Thyristor",
        "img": null,
        "correct": false
      },
      {
        "text": "Diode",
        "img": null,
        "correct": true
      },
      {
        "text": "IGBT",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_17",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý và đồ thị dòng điện phần ứng của hệ truyền động xung áp - động cơ như hình. Dòng điện phần ứng i2 có được khi khóa K ngắt, dòng điện được duy trì nhờ năng lượng tích lũy trong điện cảm mạch phần ứng đúng hay sai ?",
    "img": "img/1796696480700-16e7fa0a-fe96-40bf-a7f9-2041d4a65e62.png",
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
    "id": "b5_core_18",
    "lesson": 5,
    "source": "core",
    "type": "multi",
    "text": "Để thực hiện phương pháp điều khiển cho hệ xung áp - động cơ ta phải sử dụng khóa điều khiển có đặc điểm nào (chọn 2 đáp án)?",
    "img": null,
    "answers": [
      {
        "text": "Đóng cắt bằng tín hiệu điện",
        "img": null,
        "correct": true
      },
      {
        "text": "Không tiếp điểm",
        "img": null,
        "correct": true
      },
      {
        "text": "Đóng cắt bằng cơ học",
        "img": null,
        "correct": false
      },
      {
        "text": "Có tiếp điểm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_19",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là phương pháp điều khiển hệ xung áp - động cơ?",
    "img": null,
    "answers": [
      {
        "text": "Thay đổi thời gian chu kỳ xung, giữ tđ không đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Thay đổi số đôi cực từ",
        "img": null,
        "correct": true
      },
      {
        "text": "Phương pháp hỗn hợp, vừa thay đổi tần số xung, vừa thay đổi khoảng đóng của khóa tđ",
        "img": null,
        "correct": false
      },
      {
        "text": "Thay đổi thời gian đóng khóa tđ và giữ Tck không đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_20",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là bộ phận cấu tạo nên hệ truyền động xung áp - động cơ một chiều?",
    "img": null,
    "answers": [
      {
        "text": "Van diode đệm",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ điện một chiều",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ điện xoay chiều",
        "img": null,
        "correct": true
      },
      {
        "text": "Khóa điều khiển",
        "img": null,
        "correct": false
      },
      {
        "text": "Nguồn 1 chiều",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_21",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Với bộ điều chỉnh điện áp dùng thyristor, mỗi pha các thyristor sẽ mắc như thế nào ?",
    "img": null,
    "answers": [
      {
        "text": "Mắc song song và ngược chiều nhau",
        "img": null,
        "correct": true
      },
      {
        "text": "Mắc song song và cùng chiều nhau",
        "img": null,
        "correct": false
      },
      {
        "text": "Mắc nối tiếp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_22",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Vì sao phương pháp điều chỉnh điện áp lại thường không áp dụng với động cơ không đồng bộ rôto lồng sóc ?",
    "img": null,
    "answers": [
      {
        "text": "Vì độ trượt tới hạn của đặc tính cơ tự nhiên nhỏ",
        "img": null,
        "correct": true
      },
      {
        "text": "Vì tần số phải giữ nguyên không đổi",
        "img": null,
        "correct": false
      },
      {
        "text": "Vì mô men động cơ không đổi",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_23",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý và đồ thị dòng điện phần ứng của hệ truyền động xung áp - động cơ như hình. Dòng điện phần ứng i1 có được khi nào ?",
    "img": "img/1796696491902-b2ce1ab5-a0db-4cf8-af1b-77258c35d3eb.png",
    "answers": [
      {
        "text": "Khi Khóa K mở",
        "img": null,
        "correct": false
      },
      {
        "text": "Khi điện áp Uư = 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Khi khóa K đóng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b5_core_24",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là phương pháp điều chỉnh tốc độ động cơ điện không đồng bộ 3 pha?",
    "img": null,
    "answers": [
      {
        "text": "Điều chỉnh số đôi cực",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh công suất trượt",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh từ thông",
        "img": null,
        "correct": true
      },
      {
        "text": "Điều chỉnh điện trở mạch rô to",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh tần số nguồn",
        "img": null,
        "correct": false
      },
      {
        "text": "Điều chỉnh điện áp",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b5_core_25",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Cho sơ đồ nguyên lý và phương pháp điều chỉnh điện trở mạch rôto cho động cơ điện không đồng bộ 3 pha như hình vẽ. Nếu thời gian đóng van T1 trên chu kì bằng 1/4 thì điện trở tương đương trong mạch rô to là hình nào?",
    "img": "img/1796696508189-eaf7b03d-9159-437e-96b1-42873a9cf9bd.png",
    "answers": [
      {
        "text": "Hình 3",
        "img": null,
        "correct": false
      },
      {
        "text": "Hình 2",
        "img": null,
        "correct": false
      },
      {
        "text": "Hình 1",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b5_core_26",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu là đặc điểm của công suất trượt chuyển vào mạch rô to của động cơ không đồng bộ ?",
    "img": null,
    "answers": [
      {
        "text": "Công suất này tỉ lệ với độ trượt s",
        "img": null,
        "correct": false
      },
      {
        "text": "Công suất này còn được coi như công suất tổn thất",
        "img": null,
        "correct": false
      },
      {
        "text": "Công suất này tiêu tán vô ích trên điện trở mạch rôto dưới dạng nhiệt",
        "img": null,
        "correct": false
      },
      {
        "text": "Tất cả các phương án đều đúng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b5_core_27",
    "lesson": 5,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là phương pháp có thể thay đổi số đôi cực của động cơ không đồng bộ ?",
    "img": null,
    "answers": [
      {
        "text": "Đặt ở mạch stato của động cơ các tổ dây quấn khác nhau, mỗi tổ dây quấn có số đôi cực riêng",
        "img": null,
        "correct": false
      },
      {
        "text": "Sử dụng phương pháp điều khiển theo sơ đồ tầng",
        "img": null,
        "correct": true
      },
      {
        "text": "Dùng 1 tổ dây quấn stato được chia làm nhiều phân đoạn, thay đổi các đấu dây giữa các phân đoạn sẽ thay đổi được số đôi cực p",
        "img": null,
        "correct": false
      },
      {
        "text": "Sử dụng động cơ đa cấp tốc độ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_1",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Tại sao phải chọn công suất động cơ trong hệ truyền động điện?",
    "img": null,
    "answers": [
      {
        "text": "Để hệ truyền động làm việc an toàn, kinh tế",
        "img": null,
        "correct": false
      },
      {
        "text": "Để máy sản xuất phát huy hết năng suất",
        "img": null,
        "correct": false
      },
      {
        "text": "Tất cả đáp án đều đúng",
        "img": null,
        "correct": true
      },
      {
        "text": "Để động cơ sẽ làm việc đúng với tuổi thọ thiết kế của nó",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_2",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Phát biểu nào không đúng về hệ truyền động khi chọn công suất động cơ lớn hơn so với yêu cầu ?",
    "img": null,
    "answers": [
      {
        "text": "Tăng vốn đầu tư ban đầu",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ sẽ làm việc phát nóng quá nhiệt độ cho phép",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ thường xuyên làm việc non tải",
        "img": null,
        "correct": false
      },
      {
        "text": "Giảm hệ số công suất cosφ",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_3",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Đâu là đặc điểm của chế độ làm việc dài hạn ?",
    "img": null,
    "answers": [
      {
        "text": "Chế độ làm việc khi phụ tải duy trì trong khoảng thời gian đủ dài để nhiệt sai của động cơ đạt gần đến giá trị ổn định",
        "img": null,
        "correct": true
      },
      {
        "text": "Chế độ làm việc khi thời gian làm việc ngắn chưa đủ để nhiệt độ động cơ đạt đến giá trị nhiệt sai ổn định thì động cơ lại nghỉ. Thời gian nghỉ của động cơ đủ dài để nhiệt độ động cơ đạt đến nhiệt độ môi trường",
        "img": null,
        "correct": false
      },
      {
        "text": "Phụ tải có tính chu kì, thời gian nghỉ và thời gian làm việc đan xen nhau. Nhiệt độ động cơ chưa đạt đến giá trị ổn định thì được giảm do mất tải, nhiệt độ động cơ chưa giảm về giá trị ban đầu thì lại tăng do có tải.",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_4",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Yêu cầu khi chọn công suất động cơ làm việc dài hạn với phụ tải dài hạn biến đổi ?",
    "img": null,
    "answers": [
      {
        "text": "Dựa vào đồ thị phụ tải tính giá trị trung bình của công suất và chọn Pđm = (1÷1,3) Ptb",
        "img": null,
        "correct": true
      },
      {
        "text": "Dựa vào đồ thị phụ tải tính giá trị trung bình của công suất và chọn Pđm = (0,5÷0,9) Ptb",
        "img": null,
        "correct": false
      },
      {
        "text": "Dựa vào đồ thị phụ tải tính giá trị trung bình của công suất và chọn Pđm = (1,5÷3) Ptb",
        "img": null,
        "correct": false
      },
      {
        "text": "Dựa vào đồ thị phụ tải tính giá trị trung bình của công suất và chọn Pđm = (2÷2,3) Ptb",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_5",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là thời gian làm việc tiêu chuẩn của động cơ ngắn hạn ?",
    "img": null,
    "answers": [
      {
        "text": "90 phút",
        "img": null,
        "correct": false
      },
      {
        "text": "60 phút",
        "img": null,
        "correct": false
      },
      {
        "text": "130 phút",
        "img": null,
        "correct": true
      },
      {
        "text": "30 phút",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_6",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Khi tính chọn công suất động cơ dài hạn làm việc với phụ tải ngắn hạn lặp lại thì hệ số xét đến điều kiện làm mát bị xấu đi trong thời gian nghỉ β có giá trị bằng bao nhiêu đối với động cơ điện không đồng bộ ?",
    "img": null,
    "answers": [
      {
        "text": "0,15",
        "img": null,
        "correct": false
      },
      {
        "text": "0,35",
        "img": null,
        "correct": false
      },
      {
        "text": "0,45",
        "img": null,
        "correct": false
      },
      {
        "text": "0,25",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_7",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải dài hạn biến đổi như bảng. Hãy chọn công suất động cơ phù hợp.",
    "img": null,
    "answers": [
      {
        "text": "3 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "12 Kw",
        "img": null,
        "correct": true
      },
      {
        "text": "8 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "4 Kw",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_8",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải ngắn hạn lặp lại như bảng. Chọn động cơ có hệ số đóng điện tiêu chuẩn ε% bằng bao nhiêu cho phù hợp ?",
    "img": null,
    "answers": [
      {
        "text": "10 %",
        "img": null,
        "correct": false
      },
      {
        "text": "5 %",
        "img": null,
        "correct": false
      },
      {
        "text": "25 %",
        "img": null,
        "correct": true
      },
      {
        "text": "15 %",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_9",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải của truyền động xe con trên cầu trục như hình. Với phụ tải có thời gian đóng điện ε1 = 30%. Dự kiến chọn động cơ ngắn hạn lặp lại có thời gian đóng điện tương đối quy chuẩn εđm chọn = 25%. Hãy chọn công suất định mức của động cơ phù hợp ?",
    "img": null,
    "answers": [
      {
        "text": "7,5 Kw",
        "img": null,
        "correct": true
      },
      {
        "text": "0,75 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "0.37 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "1,5 Kw",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_10",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Biểu thức nào đúng với phương pháp mômen đẳng trị ?",
    "img": null,
    "answers": [
      {
        "text": "Mđt = √[(1 / Tck) × ∑(Mi² · ti)] (với i chạy từ 0 đến n)",
        "img": null,
        "correct": true
      },
      {
        "text": "Mđt = √(1 / TCK)",
        "img": null,
        "correct": false
      },
      {
        "text": "Mđt = (1/2) · √(1 / TCK) · Mi",
        "img": null,
        "correct": false
      },
      {
        "text": "Mđt = √(1 / TCK) · ti",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_11",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Phương pháp nào không phải là phương pháp kiểm nghiệm công suất động cơ trong hệ truyền động điện?",
    "img": null,
    "answers": [
      {
        "text": "Phương pháp điện áp đẳng trị",
        "img": null,
        "correct": true
      },
      {
        "text": "Phương pháp mômen đẳng trị",
        "img": null,
        "correct": false
      },
      {
        "text": "Phương pháp công suất đẳng trị",
        "img": null,
        "correct": false
      },
      {
        "text": "Phương pháp dòng điện đẳng trị",
        "img": null,
        "correct": false
      },
      {
        "text": "Phương pháp tổn thất trung bình",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_12",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải của máy sản xuất có các tham số như bảng dưới. Dựa vào đồ thị xác định mô men đẳng trị ?",
    "img": null,
    "answers": [
      {
        "text": "45,3 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "64,8 Nm",
        "img": null,
        "correct": true
      },
      {
        "text": "75,6 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "84,7 Nm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_13",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải của máy sản xuất có các tham số như bảng dưới. Động cơ để kéo hệ thống trên có Pđm = 15KW, nđm = 1000vong/phut; hệ số quá tải λm = 1,5. Xác định mômen quá tải của động cơ kéo ?",
    "img": null,
    "answers": [
      {
        "text": "312,9 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "178,4 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "250,5 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "214,9 Nm",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_14",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải của máy sản xuất có các tham số như bảng dưới. Động cơ để kéo hệ thống trên có Pđm = 11KW, nđm = 620vong/phut. Xác định mô men đẳng trị của hệ thống ?",
    "img": null,
    "answers": [
      {
        "text": "149,6 Nm",
        "img": null,
        "correct": true
      },
      {
        "text": "165 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "177,8 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "130 Nm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_15",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho phụ tải máy sản xuất có Mđt = 149,6Nm, tốc độ yêu cầu nyc = 620vong/phut. Xác định công suất đẳng trị của phụ tải ?",
    "img": null,
    "answers": [
      {
        "text": "9,7 Kw",
        "img": null,
        "correct": true
      },
      {
        "text": "14 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "8,3 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "12 Kw",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_16",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Đâu không phải là yêu cầu chọn động cơ trong hệ truyền động điện dựa vào chỉ tiêu kỹ thuật ?",
    "img": null,
    "answers": [
      {
        "text": "Động cơ được chọn phải đảm bảo khởi động, hãm, đảo chiều tốt",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ được chọn phải đảm bảo vốn đầu tư nhỏ, chi phí bảo quản, sửa chữa thấp",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ được chọn phải thỏa mãn điều kiện phát nóng khi làm việc bình thường cũng như khi quá tải",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ được chọn phải đảm bảo tốc độ yêu cầu",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_17",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Yêu cầu khi chọn công suất động cơ làm việc dài hạn với phụ tải dài hạn không đổi ?",
    "img": null,
    "answers": [
      {
        "text": "Pđm = (1,5÷3) Pc",
        "img": null,
        "correct": false
      },
      {
        "text": "Pđm = (2÷2,3) Pc",
        "img": null,
        "correct": false
      },
      {
        "text": "Pđm = (1÷1,3) Pc",
        "img": null,
        "correct": true
      },
      {
        "text": "Pđm = (0,5÷0,9) Pc",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_18",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Khi tính chọn công suất động cơ dài hạn làm việc với phụ tải ngắn hạn lặp lại thì hệ số xét đến điều kiện làm mát bị xấu đi trong thời gian nghỉ β có giá trị bằng bao nhiêu đối với động cơ điện một chiều?",
    "img": null,
    "answers": [
      {
        "text": "0,6",
        "img": null,
        "correct": false
      },
      {
        "text": "0,4",
        "img": null,
        "correct": false
      },
      {
        "text": "0,7",
        "img": null,
        "correct": false
      },
      {
        "text": "0,5",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_19",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải dài hạn biến đổi như bảng. Hãy chọn công suất động cơ phù hợp.",
    "img": null,
    "answers": [
      {
        "text": "8 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "10 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "11 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "15 Kw",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_20",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải của cầu trục như bảng. Bỏ qua tổn hao trong khâu truyền lực. Chọn động cơ có hệ số đóng điện tiêu chuẩn ε% bằng bao nhiêu cho phù hợp ?",
    "img": null,
    "answers": [
      {
        "text": "12%",
        "img": null,
        "correct": false
      },
      {
        "text": "30%",
        "img": null,
        "correct": false
      },
      {
        "text": "60%",
        "img": null,
        "correct": true
      },
      {
        "text": "25%",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_21",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Điều kiện để kiểm nghiệm phát nóng động cơ theo đại lượng dòng điện đẳng trị là gì ?",
    "img": null,
    "answers": [
      {
        "text": "Iđt > 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Iđt = 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Iđt ≤ IđmĐC",
        "img": null,
        "correct": true
      },
      {
        "text": "Iđt > IđmĐC",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_22",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải sau. Hãy xác định mômen đẳng trị của phụ tải yêu cầu ?",
    "img": null,
    "answers": [
      {
        "text": "153,4 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "131,5 Nm",
        "img": null,
        "correct": true
      },
      {
        "text": "100,7 Nm",
        "img": null,
        "correct": false
      },
      {
        "text": "161,9 Nm",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_23",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho đồ thị phụ tải của máy sản xuất. Động cơ kéo hệ thống trên có Pđm = 13kw, nđm = 1000vong/phut, hệ số quá tải λ = 2,2. Hãy kiểm tra điều kiện quá tải của động cơ ?",
    "img": null,
    "answers": [
      {
        "text": "Mqt < Mmax không thỏa mãn điều kiện quá tải",
        "img": null,
        "correct": false
      },
      {
        "text": "Mqt = Mmax không thỏa mãn điều kiện quá tải",
        "img": null,
        "correct": false
      },
      {
        "text": "Mqt < Mmax thỏa mãn điều kiện quá tải",
        "img": null,
        "correct": true
      },
      {
        "text": "Mqt > Mmax thỏa mãn điều kiện quá tải",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_24",
    "lesson": 6,
    "source": "core",
    "type": "multi",
    "text": "Đối với phụ tải dài hạn biến đổi, điều gì sau đây là đúng ? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Động cơ được chọn phải có mômen định mức nhỏ hơn nhiều so với mômen trung bình",
        "img": null,
        "correct": false
      },
      {
        "text": "Cần kiểm nghiệm động cơ về phát nóng, quá tải mômen và khởi động",
        "img": null,
        "correct": true
      },
      {
        "text": "Không cần quan tâm đến đồ thị phụ tải khi chọn động cơ",
        "img": null,
        "correct": false
      },
      {
        "text": "Giá trị trung bình của mômen hoặc công suất cần được tính toán từ đồ thị phụ tải",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_25",
    "lesson": 6,
    "source": "core",
    "type": "multi",
    "text": "Đâu là khẳng định sai về việc chọn động cơ điện cho hệ thống truyền động điện ? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Nếu chọn động cơ có công suất quá nhỏ, động cơ có thể bị quá tải, phát nóng và giảm tuổi thọ",
        "img": null,
        "correct": false
      },
      {
        "text": "Nên chọn động cơ có công suất lớn hơn nhiều so với yêu cầu để đảm bảo không bị quá tải",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ phải thích ứng với môi trường làm việc ví dụ như chọn loại chống nổ cho môi trường dễ cháy nổ",
        "img": null,
        "correct": false
      },
      {
        "text": "Việc chọn động cơ không ảnh hưởng đến hệ số công suất cosφ của hệ thống truyền động",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_26",
    "lesson": 6,
    "source": "core",
    "type": "multi",
    "text": "Đâu là thời gian đóng điện tiêu chuẩn của động cơ ngắn hạn lặp lại ? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "40%",
        "img": null,
        "correct": true
      },
      {
        "text": "70%",
        "img": null,
        "correct": false
      },
      {
        "text": "60%",
        "img": null,
        "correct": true
      },
      {
        "text": "50%",
        "img": null,
        "correct": false
      },
      {
        "text": "90%",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b6_core_27",
    "lesson": 6,
    "source": "core",
    "type": "single",
    "text": "Cho biểu thức xác định công suất đẳng trị Pđt = √[(1 / Tck) × ∑(Pi² · ti)]. Chọn đáp án đúng hoặc sai cho phát biểu dưới:\nDùng phương pháp công suất đẳng trị để kiểm nghiệm công suất động cơ",
    "img": null,
    "answers": [
      {
        "text": "Sai",
        "img": null,
        "correct": false
      },
      {
        "text": "Đúng",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b6_core_28",
    "lesson": 6,
    "source": "core",
    "type": "multi",
    "text": "Đâu là phương pháp dùng để kiểm nghiệm công suất động cơ điện ? (2 đáp án)",
    "img": null,
    "answers": [
      {
        "text": "Phương pháp mômen đẳng trị",
        "img": null,
        "correct": true
      },
      {
        "text": "Phương pháp điện áp đẳng trị",
        "img": null,
        "correct": false
      },
      {
        "text": "Phương pháp từ thông đẳng trị",
        "img": null,
        "correct": false
      },
      {
        "text": "Phương pháp dòng điện đẳng trị",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_1",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi tần số, biến tần MM 440 có bao nhiêu chân đầu vào số ?",
    "img": null,
    "answers": [
      {
        "text": "6",
        "img": null,
        "correct": true
      },
      {
        "text": "5",
        "img": null,
        "correct": false
      },
      {
        "text": "3",
        "img": null,
        "correct": false
      },
      {
        "text": "4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_2",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi tần số, rơle nhiệt dùng để làm gì ?",
    "img": null,
    "answers": [
      {
        "text": "Đóng ngắt điện cho biến tần",
        "img": null,
        "correct": false
      },
      {
        "text": "Bảo vệ động cơ khi dòng điện quá tải",
        "img": null,
        "correct": true
      },
      {
        "text": "Để điều chỉnh tần số",
        "img": null,
        "correct": false
      },
      {
        "text": "Đóng ngắt điện cho động cơ theo thời gian đã cài đặt",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_3",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Bộ phận nào không phải thành phần cấu tạo nên biến tần gián tiếp ?",
    "img": null,
    "answers": [
      {
        "text": "Bộ chỉnh lưu",
        "img": null,
        "correct": false
      },
      {
        "text": "Bộ lọc",
        "img": null,
        "correct": false
      },
      {
        "text": "Bộ nghịch lưu",
        "img": null,
        "correct": false
      },
      {
        "text": "Bộ máy phát điện một chiều",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_4",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Động cơ nào cần điều chỉnh tốc độ trong module thực hành dưới ?",
    "img": null,
    "answers": [
      {
        "text": "Động cơ G1",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ M1",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_5",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi tần số, Biến tần MM 440 có nguồn cấp là bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "400 V",
        "img": null,
        "correct": false
      },
      {
        "text": "380 V",
        "img": null,
        "correct": true
      },
      {
        "text": "240 V",
        "img": null,
        "correct": false
      },
      {
        "text": "110 V",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_6",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi tần số, đồng hồ đo A2 dùng để làm gì ?",
    "img": null,
    "answers": [
      {
        "text": "Đo dòng phần ứng động cơ G1",
        "img": null,
        "correct": true
      },
      {
        "text": "Đo dòng phần kích từ động cơ G1",
        "img": null,
        "correct": false
      },
      {
        "text": "Đo áp phần kích từ động cơ G1",
        "img": null,
        "correct": false
      },
      {
        "text": "Đo áp phần ứng động cơ G1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_7",
    "lesson": 7,
    "source": "core",
    "type": "drag",
    "text": "Sắp xếp trình tự các bước để truy nhập và xác lập cho thông số P0004 ?",
    "img": null,
    "groups": [
      {
        "zone": "Bước 1",
        "items": [
          "Nhấn nút P để truy cập thông số"
        ]
      },
      {
        "zone": "Bước 2",
        "items": [
          "Nhấn mũi tên lên cho đến khi P0004 hiển thị"
        ]
      },
      {
        "zone": "Bước 3",
        "items": [
          "Nhấn nút P để đạt tới mức giá trị thông số"
        ]
      },
      {
        "zone": "Bước 4",
        "items": [
          "Nhấn mũi tên lên, xuống để xác lập giá trị cần cho P0004"
        ]
      },
      {
        "zone": "Bước 5",
        "items": [
          "Nhấn nút P để xác nhận và giữ giá trị"
        ]
      }
    ],
    "decoys": []
  },
  {
    "id": "b7_core_8",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Để cho phép hiệu chỉnh các giá trị của thông số cho phù hợp với động cơ đang vận hành ta cần đặt thông số nào sau đây lên mức 1 ?",
    "img": null,
    "answers": [
      {
        "text": "P0003",
        "img": null,
        "correct": false
      },
      {
        "text": "P0100",
        "img": null,
        "correct": false
      },
      {
        "text": "P0304",
        "img": null,
        "correct": false
      },
      {
        "text": "P0010",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_9",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Để khai báo điện áp cho động cơ điện ta sử dụng thông số nào trong biến tần MM 440?",
    "img": null,
    "answers": [
      {
        "text": "P0305",
        "img": null,
        "correct": false
      },
      {
        "text": "P0100",
        "img": null,
        "correct": false
      },
      {
        "text": "P0307",
        "img": null,
        "correct": false
      },
      {
        "text": "P0304",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_10",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khai báo dòng điện cho động cơ điện trong module thực hành thì thông số P0305 đặt giá trị bằng bao nhiêu",
    "img": null,
    "answers": [
      {
        "text": "2,4 A",
        "img": null,
        "correct": false
      },
      {
        "text": "1,7 A",
        "img": null,
        "correct": true
      },
      {
        "text": "3,6 A",
        "img": null,
        "correct": false
      },
      {
        "text": "1,5 A",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_11",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng khi chọn phương pháp điều khiển bằng biến trở ngoài ?",
    "img": null,
    "answers": [
      {
        "text": "Đặt thông số P0700=2 ; P1000=3",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=2 ; P1000=2",
        "img": null,
        "correct": true
      },
      {
        "text": "Đặt thông số P0700=1 ; P1000=2",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=1 ; P1000=1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_12",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khi điều chỉnh tốc độ động cơ không đồng bộ bằng phương pháp số, để sử dụng chân DIN 1 là chân on/off thì thông số P0701 đặt giá trị bằng bao nhiêu?",
    "img": null,
    "answers": [
      {
        "text": "0",
        "img": null,
        "correct": false
      },
      {
        "text": "2",
        "img": null,
        "correct": false
      },
      {
        "text": "1",
        "img": null,
        "correct": true
      },
      {
        "text": "3",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_13",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khi điều chỉnh tốc độ động cơ không đồng bộ bằng phương pháp số, để sử dụng chân DIN 3 là chân báo lỗi động cơ thì thông số P0703 đặt giá trị bằng bao nhiêu?",
    "img": null,
    "answers": [
      {
        "text": "1",
        "img": null,
        "correct": false
      },
      {
        "text": "12",
        "img": null,
        "correct": false
      },
      {
        "text": "16",
        "img": null,
        "correct": false
      },
      {
        "text": "9",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_14",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Đâu là lưu ý quan trọng khi thao tác vận hành điều khiển tốc độ động cơ không đồng bộ bằng phương pháp số ?",
    "img": null,
    "answers": [
      {
        "text": "Không sử dụng chân DIN 3",
        "img": null,
        "correct": false
      },
      {
        "text": "Không bật 3 công tắc DIN4, 5, 6 cùng một lúc",
        "img": null,
        "correct": true
      },
      {
        "text": "Không sử dụng chân DIN 2",
        "img": null,
        "correct": false
      },
      {
        "text": "Không sử dụng chân DIN 1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_15",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khi điều chỉnh tần số bằng phương pháp tương tự ta tác động vào thiết bị nào?",
    "img": null,
    "answers": [
      {
        "text": "Contactor",
        "img": null,
        "correct": false
      },
      {
        "text": "Chân DIN 5",
        "img": null,
        "correct": false
      },
      {
        "text": "Biến trở",
        "img": null,
        "correct": true
      },
      {
        "text": "Chân DIN 4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_16",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi tần số, đồng hồ đo V2 dùng để làm gì ?",
    "img": null,
    "answers": [
      {
        "text": "Đo áp phần kích từ động cơ G1",
        "img": null,
        "correct": false
      },
      {
        "text": "Đo dòng phần kích từ động cơ G1",
        "img": null,
        "correct": false
      },
      {
        "text": "Đo áp phần ứng động cơ G1",
        "img": null,
        "correct": true
      },
      {
        "text": "Đo dòng phần ứng động cơ G1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_17",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Động cơ G1 trong module thực hành dưới thuộc loại động cơ nào ?",
    "img": null,
    "answers": [
      {
        "text": "Động cơ một chiều kích từ nối tiếp",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ một chiều kích từ song song",
        "img": null,
        "correct": false
      },
      {
        "text": "Động cơ một chiều kích từ độc lập",
        "img": null,
        "correct": true
      },
      {
        "text": "Động cơ điện không đồng bộ 3 pha",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_18",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Cho giao diện màn hình biến tần MM 440 sử dụng trong module thực hành, hãy cho biết đâu là phím chạy thử máy.",
    "img": null,
    "answers": [
      {
        "text": "Phím jog",
        "img": null,
        "correct": true
      },
      {
        "text": "Phím mũi tên hai chiều",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím 0",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím Fn",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_19",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Để chọn kiểu động cơ muốn vận hành là động cơ không đồng bộ ta cần đặt thông số nào sau đây lên mức 1 ?",
    "img": null,
    "answers": [
      {
        "text": "P0100",
        "img": null,
        "correct": false
      },
      {
        "text": "P0304",
        "img": null,
        "correct": false
      },
      {
        "text": "P0307",
        "img": null,
        "correct": false
      },
      {
        "text": "P0300",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_20",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khai báo hệ số công suất cosφ cho động cơ điện thì thông số P0308 đặt giá trị bằng bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "1,5",
        "img": null,
        "correct": false
      },
      {
        "text": "1,3",
        "img": null,
        "correct": false
      },
      {
        "text": "0,85",
        "img": null,
        "correct": true
      },
      {
        "text": "1,1",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_21",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Công suất động cơ không đồng bộ 3 pha cần điều chỉnh tốc độ trong module thực hành là bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "4,5 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "0,75 Kw",
        "img": null,
        "correct": true
      },
      {
        "text": "1,5 Kw",
        "img": null,
        "correct": false
      },
      {
        "text": "0,37 Kw",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_22",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khi điều chỉnh tốc độ động cơ không đồng bộ, để theo dõi tần số trên màn hình cần ấn phím nào ?",
    "img": null,
    "answers": [
      {
        "text": "Phím Fn",
        "img": null,
        "correct": true
      },
      {
        "text": "Phím jog + P",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím Fn + P",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím 0",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_23",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ như hình. Hãy cho biết K1 là thiết bị gì?",
    "img": null,
    "answers": [
      {
        "text": "Contactor",
        "img": null,
        "correct": true
      },
      {
        "text": "Rơ le thời gian",
        "img": null,
        "correct": false
      },
      {
        "text": "Rơ le nhiệt",
        "img": null,
        "correct": false
      },
      {
        "text": "Nút nhấn",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_24",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Nguồn điện áp một chiều cấp cho biến trở ngoài điều chỉnh tần số biến tần là bao nhiêu?",
    "img": null,
    "answers": [
      {
        "text": "24 V",
        "img": null,
        "correct": false
      },
      {
        "text": "5 V",
        "img": null,
        "correct": false
      },
      {
        "text": "12 V",
        "img": null,
        "correct": false
      },
      {
        "text": "10 V",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_25",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Để mở rộng các thông số cần truy nhập cho người sử dụng thì thông số P0003 đặt ở mức nào?",
    "img": null,
    "answers": [
      {
        "text": "Mức 1",
        "img": null,
        "correct": false
      },
      {
        "text": "Mức 3",
        "img": null,
        "correct": false
      },
      {
        "text": "Mức 2",
        "img": null,
        "correct": true
      },
      {
        "text": "Mức 4",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_26",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng khi chọn phương pháp điều khiển số?",
    "img": null,
    "answers": [
      {
        "text": "Đặt thông số P0700=2 ; P1000=3",
        "img": null,
        "correct": true
      },
      {
        "text": "Đặt thông số P0700=1 ; P1000=1",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=2 ; P1000=2",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=1 ; P1000=2",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_27",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Khi điều chỉnh tốc độ động cơ không đồng bộ bằng phương pháp số, để sử dụng chân DIN 2 là chân đảo chiều động cơ thì thông số P0702 đặt giá trị bằng bao nhiêu?",
    "img": null,
    "answers": [
      {
        "text": "15",
        "img": null,
        "correct": false
      },
      {
        "text": "9",
        "img": null,
        "correct": false
      },
      {
        "text": "16",
        "img": null,
        "correct": false
      },
      {
        "text": "12",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_28",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Cho giao diện màn hình biến tần MM 440 sử dụng trong module thực hành, hãy cho biết đâu là phím truy cập thông số",
    "img": null,
    "answers": [
      {
        "text": "Phím P",
        "img": null,
        "correct": true
      },
      {
        "text": "Phím I",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím jog",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím Fn",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_29",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành điều chỉnh tốc độ động cơ điện không đồng bộ bằng cách thay đổi tần số, biến trở ngoài sử dụng chân nguồn bao nhiêu ?",
    "img": null,
    "answers": [
      {
        "text": "12 V",
        "img": null,
        "correct": false
      },
      {
        "text": "5 V",
        "img": null,
        "correct": false
      },
      {
        "text": "24 V",
        "img": null,
        "correct": false
      },
      {
        "text": "10 V",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b7_core_30",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Cho giao diện màn hình biến tần MM 440 sử dụng trong module thực hành, hãy cho biết khi muốn thay đổi giá trị của thông số ta sử dụng phím nào ?",
    "img": null,
    "answers": [
      {
        "text": "Phím 1",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím mũi tên hai chiều",
        "img": null,
        "correct": true
      },
      {
        "text": "Phím 4",
        "img": null,
        "correct": false
      },
      {
        "text": "Phím 8",
        "img": null,
        "correct": false
      }
    ]
  },
  {
    "id": "b7_core_31",
    "lesson": 7,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng khi chọn phương pháp điều khiển trên màn hình BOP ?",
    "img": null,
    "answers": [
      {
        "text": "Đặt thông số P0700=2; P1000=2",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=2; P1000=3",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=1; P1000=2",
        "img": null,
        "correct": false
      },
      {
        "text": "Đặt thông số P0700=1; P1000=1",
        "img": null,
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_1",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành hệ truyền động thyristor động cơ như hình dưới. Hãy cho biết van bán dẫn sử dụng trong mô hình trên thuộc loại nào?",
    "img": "img/bai8_image1.png",
    "answers": [
      {
        "text": "Điều khiển hoàn toàn",
        "correct": false
      },
      {
        "text": "Bán điều khiển",
        "correct": true
      },
      {
        "text": "Không điều khiển",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_2",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Mạch chỉnh lưu cầu 1 pha điều khiển hoàn toàn sử dụng các van bán dẫn thế nào?",
    "answers": [
      {
        "text": "6 Van thyristor",
        "correct": false
      },
      {
        "text": "3 Van thyristor",
        "correct": false
      },
      {
        "text": "4 Van thyristor",
        "correct": true
      },
      {
        "text": "2 Van thyristor ; 2 van diode",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_3",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Mạch chỉnh lưu cầu 1 pha bán điều khiển sử dụng các van bán dẫn thế nào?",
    "answers": [
      {
        "text": "3 Van thyristor",
        "correct": false
      },
      {
        "text": "6 Van thyristor",
        "correct": false
      },
      {
        "text": "4 Van thyristor",
        "correct": false
      },
      {
        "text": "2 Van thyristor ; 2 van diode",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_4",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Điện áp đầu ra sau máy biến áp TF5 của module thực hành hệ truyền động thyristor động cơ là bao nhiêu?",
    "img": "img/bai8_image2.png",
    "answers": [
      {
        "text": "12 VAC",
        "correct": false
      },
      {
        "text": "36 VAC",
        "correct": true
      },
      {
        "text": "12 VDC",
        "correct": false
      },
      {
        "text": "36 VDC",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_5",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho mạch kích trong module thực hành hệ truyền động thyristor động cơ như hình. Hãy cho biết P3 là kí hiệu của thiết bị gì?",
    "img": "img/bai8_image3.png",
    "answers": [
      {
        "text": "Triac",
        "correct": false
      },
      {
        "text": "Biến trở",
        "correct": true
      },
      {
        "text": "Công tắc",
        "correct": false
      },
      {
        "text": "Điện trở",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_6",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về bộ chỉnh lưu?",
    "answers": [
      {
        "text": "Bộ chỉnh lưu dùng để biến đổi dòng điện xoay chiều thành dòng điện một chiều cấp cho tải",
        "correct": true
      },
      {
        "text": "Bộ chỉnh lưu dùng để biến đổi dòng điện một chiều thành dòng điện xoay chiều cấp cho tải",
        "correct": false
      },
      {
        "text": "Bộ chỉnh lưu dùng để tăng điện áp từ máy phát điện lên đường dây tải điện để truyền đi xa",
        "correct": false
      },
      {
        "text": "Bộ chỉnh lưu dùng để giảm điện áp ở cuối đường dây để cung cấp nguồn điện áp phù hợp cho tải",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_7",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành hệ truyền động thyristor động cơ điện một chiều, nguồn 12VDC cấp cho hệ thống để làm gì?",
    "answers": [
      {
        "text": "Để cấp nguồn vào mạch chỉnh lưu",
        "correct": false
      },
      {
        "text": "Để làm nguồn nuôi cho linh kiện điện tử trong hệ thống",
        "correct": true
      },
      {
        "text": "Để cấp nguồn cho máy biến áp đầu vào mạch điều khiển",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_8",
    "lesson": 8,
    "source": "core",
    "type": "multi",
    "text": "Đâu là các chỉ tiêu quan trọng khi chọn van thyristor trong hệ truyền động điện? (chọn 2 đáp án)",
    "answers": [
      {
        "text": "Chỉ tiêu dòng điện",
        "correct": true
      },
      {
        "text": "Chỉ tiêu điện áp",
        "correct": true
      },
      {
        "text": "Chỉ tiêu về điều kiện làm việc",
        "correct": false
      },
      {
        "text": "Chỉ tiêu tần số hoạt động",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_9",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cách đấu nối mạch lực sơ đồ chỉnh lưu cầu 1 pha điều khiển hoàn toàn?",
    "img": "img/bai8_image4.png",
    "answers": [
      {
        "text": "K1 nối K3 ; A3 nối với K6",
        "correct": false
      },
      {
        "text": "A1 nối với A3 ; K4 nối K6",
        "correct": false
      },
      {
        "text": "A1 nối K4 ; A4 nối A6",
        "correct": false
      },
      {
        "text": "K1 nối K3 ; A3 nối với K6 ; A1 nối K4 ; A4 nối A6",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_10",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cách đấu nối nguồn cấp cho mạch lực sơ đồ chỉnh lưu cầu 1 pha điều khiển hoàn toàn?",
    "img": "img/bai8_image5.png",
    "answers": [
      {
        "text": "Dương nguồn nối chân K1; âm nguồn nối chân K3",
        "correct": false
      },
      {
        "text": "Dương nguồn nối chân G1; âm nguồn nối chân G3",
        "correct": false
      },
      {
        "text": "Dương nguồn nối chân G4; âm nguồn nối chân G6",
        "correct": false
      },
      {
        "text": "Dương nguồn nối chân K4; âm nguồn nối chân A3",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_11",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành hệ truyền động thyristor động cơ biết U2 = 36V, xác định trị số trung bình của điện áp điều khiển Ud0 khi sử dụng sơ đồ chỉnh lưu cầu 3 pha điều khiển hoàn toàn?",
    "answers": [
      {
        "text": "73,45V",
        "correct": false
      },
      {
        "text": "91,2V",
        "correct": false
      },
      {
        "text": "89,3V",
        "correct": false
      },
      {
        "text": "84,24 V",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_12",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành hệ truyền động thyristor động cơ biết U2 = 36V, xác định trị số trung bình của điện áp điều khiển Ud0 khi sử dụng sơ đồ chỉnh lưu tia 3 pha điều khiển hoàn toàn?",
    "answers": [
      {
        "text": "42,12 V",
        "correct": true
      },
      {
        "text": "51,6 V",
        "correct": false
      },
      {
        "text": "34,6V",
        "correct": false
      },
      {
        "text": "65,12V",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_13",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Hệ truyền động thyristor động cơ là hệ truyền động làm việc theo nguyên tắc nào để điều chỉnh tốc độ động cơ điện?",
    "answers": [
      {
        "text": "Điều chỉnh điện áp",
        "correct": true
      },
      {
        "text": "Điều chỉnh từ thông",
        "correct": false
      },
      {
        "text": "Điều chỉnh số đôi cực",
        "correct": false
      },
      {
        "text": "Điều chỉnh điện trở",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_14",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành hệ truyền động thyristor động cơ biết Ud0 = 32,4V điện áp đo được trên tải động cơ là 8V, xác định góc điều khiển α?",
    "answers": [
      {
        "text": "54,6°",
        "correct": false
      },
      {
        "text": "75,7°",
        "correct": true
      },
      {
        "text": "87,2°",
        "correct": false
      },
      {
        "text": "80,9°",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_15",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cách đo điện áp trên tải động cơ trong module hệ truyền động thyristor - động cơ?",
    "answers": [
      {
        "text": "Chọn thang đo điện áp DC, que đo màu đỏ nối vào chân dương nguồn động cơ, que đo màu đen nối vào chân âm nguồn động cơ",
        "correct": true
      },
      {
        "text": "Chọn thang đo điện áp AC, que đo màu đỏ nối vào chân âm nguồn động cơ, que đo màu đen nối vào chân dương nguồn động cơ",
        "correct": false
      },
      {
        "text": "Chọn thang đo điện áp AC, que đo màu đỏ nối vào chân dương nguồn động cơ, que đo màu đen nối vào chân âm nguồn động cơ",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_16",
    "lesson": 8,
    "source": "core",
    "type": "multi",
    "text": "Hãy cho biết điều kiện để mở van bán dẫn trên? (chọn 2 đáp án)",
    "img": "img/bai8_image6.png",
    "answers": [
      {
        "text": "Điện áp UA1K1 = 0",
        "correct": false
      },
      {
        "text": "Điện áp UA1K1 > 0",
        "correct": true
      },
      {
        "text": "Có xung điều khiển cấp cho cực G1",
        "correct": true
      },
      {
        "text": "Điện áp UA1K1 < 0",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_17",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Hãy cho biết điều kiện để khóa van bán dẫn trên?",
    "img": "img/bai8_image6.png",
    "answers": [
      {
        "text": "Điện áp UA1K1 > 0",
        "correct": false
      },
      {
        "text": "Có xung điều khiển cấp cho cực G1",
        "correct": false
      },
      {
        "text": "Điện áp UA1K1 < 0",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_18",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho mạch kích trong module thực hành hệ truyền động thyristor động cơ như hình. Hãy cho biết nguồn cấp vào chân X, Y là bao nhiêu?",
    "img": "img/bai8_image7.png",
    "answers": [
      {
        "text": "24 VDC",
        "correct": false
      },
      {
        "text": "12 VAC",
        "correct": false
      },
      {
        "text": "12 VDC",
        "correct": false
      },
      {
        "text": "24 VAC",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_19",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module điều khiển hệ truyền động thyristor như hình. Để điều chỉnh tốc độ động cơ điện một chiều ta tác động vào đâu?",
    "img": "img/bai8_image3.png",
    "answers": [
      {
        "text": "TF1",
        "correct": false
      },
      {
        "text": "TF5",
        "correct": false
      },
      {
        "text": "P3",
        "correct": true
      },
      {
        "text": "D4",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_20",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cấu tạo hệ truyền động thyristor – động cơ điện một chiều?",
    "answers": [
      {
        "text": "Nguồn điện, mạch lực chỉnh lưu, tải động cơ",
        "correct": false
      },
      {
        "text": "Nguồn điện, bộ điều khiển, mạch lực nghịch lưu, tải động cơ",
        "correct": false
      },
      {
        "text": "Nguồn điện, bộ điều khiển, mạch lực chỉnh lưu, tải động cơ",
        "correct": true
      },
      {
        "text": "Bộ điều khiển, mạch lực nghịch lưu, tải động cơ",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_21",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cách đo dòng điện trên tải động cơ trong module hệ truyền động thyristor động cơ?",
    "img": "img/bai8_image8.png",
    "answers": [
      {
        "text": "Chọn thang đo dòng điện DC, que đo màu đỏ nối vào chân Anot của T3, que đo màu đen nối vào chân anot của T1",
        "correct": false
      },
      {
        "text": "Chọn thang đo dòng điện AC, que đo màu đỏ nối vào chân Anot của T2, que đo màu đen nối vào chân anot của T3",
        "correct": false
      },
      {
        "text": "Chọn thang đo dòng điện AC, que đo màu đỏ nối vào chân Anot của T1, que đo màu đen nối vào chân katot của T2",
        "correct": false
      },
      {
        "text": "Chọn thang đo dòng điện DC, que đo màu đỏ của đồng hồ đo nối vào chân anot của T4, que đo màu đen nối vào chân âm nguồn động cơ",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_22",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cấu tạo của van thyristor?",
    "answers": [
      {
        "text": "Có 2 chân gồm Anot (A), Cathode (K)",
        "correct": false
      },
      {
        "text": "Có 3 chân gồm Bazơ (B), Colectơ (C), Emite (E)",
        "correct": false
      },
      {
        "text": "Có 3 chân gồm Anot (A), Cathode (K), Gate (G)",
        "correct": true
      },
      {
        "text": "Có 3 chân gồm Drain (D), Source (S), Gate (G)",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_23",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Tác dụng của máy biến áp xung dùng trong hệ truyền động thyristor – động cơ điện một chiều?",
    "answers": [
      {
        "text": "Chuyển đổi tín hiệu điện từ xoay chiều sang một chiều",
        "correct": false
      },
      {
        "text": "Chuyển đổi tín hiệu điện từ một chiều sang xoay chiều",
        "correct": false
      },
      {
        "text": "Dùng để cách ly mạch động lực và mạch điều khiển và biến đổi xung điện áp giúp chuyển đổi năng lượng với hiệu suất cao",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_24",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành hệ truyền động thyristor động cơ biết U2 = 36V, xác định trị số trung bình của điện áp điều khiển Ud0 khi sử dụng sơ đồ chỉnh lưu cầu 1 pha điều khiển hoàn toàn?",
    "answers": [
      {
        "text": "38,2V",
        "correct": false
      },
      {
        "text": "41,6V",
        "correct": false
      },
      {
        "text": "23,5V",
        "correct": false
      },
      {
        "text": "32,4V",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_25",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Trong module thực hành hệ truyền động điện thyristor động cơ mối quan hệ giữa điện áp và tốc độ động cơ như thế nào?",
    "answers": [
      {
        "text": "Điện áp giảm thì tốc độ động cơ tăng",
        "correct": false
      },
      {
        "text": "Điện áp tăng thì tốc độ động cơ giảm",
        "correct": false
      },
      {
        "text": "Điện áp giảm thì tốc độ động cơ bằng 0",
        "correct": false
      },
      {
        "text": "Điện áp tăng thì tốc độ động cơ tăng",
        "correct": true
      }
    ]
  },
  {
    "id": "b8_core_26",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Hãy cho biết cực G1 của van bán dẫn sử dụng trong hình là cực gì?",
    "img": "img/bai8_image6.png",
    "answers": [
      {
        "text": "Cực điều khiển",
        "correct": true
      },
      {
        "text": "Cực nguồn",
        "correct": false
      },
      {
        "text": "Cực anode",
        "correct": false
      },
      {
        "text": "Cực cathode",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_27",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho mạch kích trong module thực hành hệ truyền động thyristor động cơ như hình. Đầu ra của mạch điều khiển, chân A và B đấu nối điều khiển thyristor như thế nào?",
    "img": "img/bai8_image3.png",
    "answers": [
      {
        "text": "Chân A nối với cực cathode của thyristor; chân B nối với cathode của thyristor",
        "correct": false
      },
      {
        "text": "Chân A nối với cực anode của thyristor; chân B nối với cathode của thyristor",
        "correct": false
      },
      {
        "text": "Chân A nối với cực G của thyristor; chân B nối với cathode của thyristor",
        "correct": true
      },
      {
        "text": "Chân A nối với cực G của thyristor; chân B nối với anode của thyristor",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_28",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Đâu là phát biểu đúng về cách mắc tải động cơ trong hệ truyền động thyristor động cơ sử dụng sơ đồ chỉnh lưu cầu 1 pha điều khiển hoàn toàn?",
    "img": "img/bai8_image4.png",
    "answers": [
      {
        "text": "Dương nguồn động cơ nối K4, âm nguồn động cơ nối K6",
        "correct": false
      },
      {
        "text": "Dương nguồn động cơ nối A6, âm nguồn động cơ nối K3",
        "correct": true
      },
      {
        "text": "Dương nguồn động cơ nối A1, âm nguồn động cơ nối A3",
        "correct": false
      },
      {
        "text": "Dương nguồn động cơ nối G1, âm nguồn động cơ nối G3",
        "correct": false
      }
    ]
  },
  {
    "id": "b8_core_29",
    "lesson": 8,
    "source": "core",
    "type": "single",
    "text": "Cho module thực hành hệ truyền động thyristor động cơ biết Ud0 = 32,4V điện áp đo được trên tải động cơ là 10V, xác định giá trị cosα?",
    "answers": [
      {
        "text": "0,524",
        "correct": false
      },
      {
        "text": "0,308",
        "correct": true
      },
      {
        "text": "0,216",
        "correct": false
      },
      {
        "text": "0,461",
        "correct": false
      }
    ]
  },
  {
    "id": "b9_pdf_1",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Trong hệ thí nghiệm F-Đ ở mục 9.1.4.a, công tắc chống giật MAIN POWER thực hiện chức năng gì?",
    "img": null,
    "answers": [
      {
        "text": "Đóng cắt nguồn kích từ DC cho động cơ M2",
        "correct": false
      },
      {
        "text": "Đóng cắt điện 3 pha (R – S – T) cho hệ thống",
        "correct": true
      },
      {
        "text": "Cấp nguồn 1 pha 220VAC cho khối DC-801",
        "correct": false
      },
      {
        "text": "Đảo chiều quay của động cơ M1",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 1, mục 9.1.4.a): Công tắc 3 pha loại chống giật MAIN POWER đóng cắt điện 3 pha (R – S – T)."
  },
  {
    "id": "b9_pdf_2",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Theo mục 9.1.4.a, công tắc POWER ON (AUX POWER) 1 pha cấp nguồn nào và dùng cho thiết bị nào?",
    "img": null,
    "answers": [
      {
        "text": "Cấp nguồn 24VAC cho cảm biến tốc độ TG",
        "correct": false
      },
      {
        "text": "Cấp nguồn 3 pha cho motor M1",
        "correct": false
      },
      {
        "text": "Cấp nguồn 1 pha 220VAC cho các thiết bị phụ trợ thí nghiệm và khối DC-801",
        "correct": true
      },
      {
        "text": "Cấp nguồn ±12VDC cho mạch xung áp",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 1, mục 9.1.4.a): Cấp nguồn 1 pha 220VAC dùng cho thiết bị phụ trợ và khối DC-801."
  },
  {
    "id": "b9_pdf_3",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Trong phần máy điện của hệ F-Đ (mục 9.1.4.b), vai trò của từng máy điện M1, G1, M2, G2 là gì?",
    "img": null,
    "answers": [
      {
        "text": "M1 (KĐB 3 pha) kéo G1 (máy phát DC) cấp điện cho M2 (DC khảo sát); G2 gắn trục cơ với M2 cấp điện cho tải trở R1",
        "correct": true
      },
      {
        "text": "M2 (KĐB 3 pha) kéo G2 cấp điện cho M1",
        "correct": false
      },
      {
        "text": "G1 và G2 đều là động cơ 3 pha KĐB dẫn động M1 và M2",
        "correct": false
      },
      {
        "text": "M1 là máy phát DC còn G1 là điện trở tải",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 2–3): M1 dẫn động G1 cấp áp cho M2; G2 làm tải gắn trục cơ với M2, đầu ra nối trở công suất R1."
  },
  {
    "id": "b9_pdf_4",
    "lesson": 9,
    "source": "pdf",
    "type": "multi",
    "text": "Bộ điều khiển DC CONTROL trong hệ F-Đ có thể hình thành thế kích từ kết hợp với các chế độ phản hồi âm nào?",
    "img": null,
    "answers": [
      {
        "text": "Phản hồi dòng (CURRENT FEEDBACK)",
        "correct": true
      },
      {
        "text": "Phản hồi điện thế (VOLTAGE FEEDBACK)",
        "correct": true
      },
      {
        "text": "Phản hồi tốc độ (SPEED FEEDBACK)",
        "correct": true
      },
      {
        "text": "Phản hồi công suất (POWER FEEDBACK)",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 3): Liệt kê đúng 3 chế độ phản hồi âm: dòng, điện thế và tốc độ."
  },
  {
    "id": "b9_pdf_5",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Trên bộ đo và giao diện MI – 605, các đồng hồ A1, V1 và A2, V2 đo đại lượng nào?",
    "img": null,
    "answers": [
      {
        "text": "A1, V1 đo phần ứng máy phát – tải (INPUT 3 & 4); A2, V2 đo phần ứng máy phát – động cơ (INPUT 1 & 2)",
        "correct": false
      },
      {
        "text": "A1, V1 đo dòng và thế phần ứng máy phát – động cơ (INPUT 1 & 2); A2, V2 đo dòng và thế phần ứng máy phát – tải (INPUT 3 & 4)",
        "correct": true
      },
      {
        "text": "A1, A2 chỉ đo dòng kích từ; V1, V2 đo điện áp lưới 3 pha",
        "correct": false
      },
      {
        "text": "Cả A1, V1, A2, V2 đều nối vào INPUT 1",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 3): A1, V1 qua INPUT 1 & 2 đo máy phát – động cơ; A2, V2 qua INPUT 3 & 4 đo máy phát – tải."
  },
  {
    "id": "b9_pdf_6",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Công tắc K3 trong hệ thí nghiệm F-Đ dùng để làm gì?",
    "img": null,
    "answers": [
      {
        "text": "Đóng cắt nguồn 3 pha cho motor M1",
        "correct": false
      },
      {
        "text": "Đảo chiều thế kích từ hoặc ngắt thế kích từ để phục vụ thí nghiệm",
        "correct": true
      },
      {
        "text": "Chọn thang đo trên đồng hồ MI – 605",
        "correct": false
      },
      {
        "text": "Thay đổi giá trị điện trở tải R1",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 3): Công tắc K3 cho phép đảo chiều hoặc ngắt thế kích từ."
  },
  {
    "id": "b9_pdf_7",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Khi thiết lập thí nghiệm xác định đặc tính hệ F-Đ chạy không tải (Bước 1–2, trang 5), vị trí đặt các phần tử nào là ĐÚNG?",
    "img": null,
    "answers": [
      {
        "text": "DC CONTROL ở DC3, K3 ở 1, SET VALUE ở MIN, DC1 cực đại (rìa phải), DC2 về 0 (rìa trái)",
        "correct": true
      },
      {
        "text": "DC CONTROL ở DC3, K3 ở 0, SET VALUE ở MAX, DC1 về 0, DC2 cực đại",
        "correct": false
      },
      {
        "text": "SET VALUE ở cực đại, DC1 về 0 (rìa trái), DC2 cực đại (rìa phải)",
        "correct": false
      },
      {
        "text": "DC CONTROL ở SPEED FEEDBACK, DC1 và DC2 đều ở cực đại",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 5): Đặt phản hồi ở DC3, K3 ở 1, SET VALUE ở MIN, DC1 ở rìa phải, DC2 về 0 (rìa trái)."
  },
  {
    "id": "b9_pdf_8",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Thứ tự đóng nguồn đúng khi khởi động hệ thí nghiệm F-Đ (Bước 3–4, trang 5) là gì?",
    "img": null,
    "answers": [
      {
        "text": "Nhấn START/ON → bật MAIN POWER (PS-300) → bật AUX POWER (PS-100)",
        "correct": false
      },
      {
        "text": "Bật MAIN POWER (PS-300) → nhấn START/ON → bật AUX POWER (PS-100)",
        "correct": false
      },
      {
        "text": "Bật AUX POWER (PS-100) → bật MAIN POWER (PS-300) → nhấn START/ON để Contactor K1 cấp điện",
        "correct": true
      },
      {
        "text": "Bật DC2 lên cực đại → nhấn STOP → bật MAIN POWER",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 5): Bật AUX POWER cấp điều khiển → bật MAIN POWER cấp công suất → nhấn START/ON đóng K1."
  },
  {
    "id": "b9_pdf_9",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Trong bảng số liệu Bài 1 (hệ F-Đ, trang 5), công thức tính tốc độ góc ω từ tốc độ quay n (v/p) là gì?",
    "img": null,
    "answers": [
      {
        "text": "ω = 60n / (2π) = 9,55n",
        "correct": false
      },
      {
        "text": "ω = 2πn / 60 = 0,105n",
        "correct": true
      },
      {
        "text": "ω = πn / 30 = 0,314n",
        "correct": false
      },
      {
        "text": "ω = 2πn = 6,28n",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 5, bảng kết quả): Ghi nguyên văn ω = 2πn/60 = 0,105n."
  },
  {
    "id": "b9_pdf_10",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Sau khi ghi bảng số liệu ở Bài 1 hệ F-Đ, đồ thị đặc tính tổn hao cần biểu diễn là gì và cần thao tác gì khi kết thúc?",
    "img": null,
    "answers": [
      {
        "text": "ω_th = f(I_A1) = f(M/K); kết thúc vặn SET VALUE về 0 (rìa trái), muốn tắt điện nhấn STOP",
        "correct": true
      },
      {
        "text": "V2 = f(I_A2); kết thúc vặn SET VALUE về cực đại",
        "correct": false
      },
      {
        "text": "n = f(U_DC2); kết thúc tắt ngay DC1 trước khi giảm SET VALUE",
        "correct": false
      },
      {
        "text": "I_A1 = f(R1); kết thúc ngắt cầu chì",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 5): Vẽ đồ thị ω_th = f(I_A1) = f(M/K); kết thúc vặn SET VALUE về 0, tắt điện nhấn STOP."
  },
  {
    "id": "b9_pdf_11",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Trong Bài 2 (hệ xung áp – động cơ một chiều), cách đấu nối nguồn và tín hiệu PWM ở Bước 1 nào là ĐÚNG?",
    "img": null,
    "answers": [
      {
        "text": "+12VDC input nối -Uin; -12VDC input nối +Uin",
        "correct": false
      },
      {
        "text": "+12VDC input nối +Uin; -12VDC input nối -Uin; +Upwm output nối chân đỏ Upwm input; -Upwm output nối chân đen Upwm input; động cơ nối + và - của LOAD",
        "correct": true
      },
      {
        "text": "+Upwm output nối trực tiếp vào hai đầu LOAD",
        "correct": false
      },
      {
        "text": "Không cần cấp nguồn ±12VDC cho +Uin, -Uin, chỉ cần nối Upwm input",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 5, Bước 1): Đấu đúng cực tính nguồn ±12VDC, ngõ ra PWM và tải động cơ vào LOAD."
  },
  {
    "id": "b9_pdf_12",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Trên module FOUR-QUADRANTS DC CHOPPER (Bài 2), gạt công tắc ở Q1-Q2 để quay một chiều và vặn biến trở điều chỉnh tốc độ; muốn đảo chiều thì gạt xuống Q3-Q4. Đúng hay sai?",
    "img": null,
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
    "explanation": "Bài 9.pdf (trang 6, Bước 2–3): Q1-Q2 chạy chiều thuận, Q3-Q4 để đảo chiều quay động cơ."
  },
  {
    "id": "b9_pdf_13",
    "lesson": 9,
    "source": "pdf",
    "type": "single",
    "text": "Theo Bước 4 của Bài 2 (Bài 9, trang 6), sinh viên đo đại lượng nào ở đầu vào động cơ để xác định thông số gì?",
    "img": null,
    "answers": [
      {
        "text": "Đo dòng điện kích từ để xác định mô-men tải",
        "correct": false
      },
      {
        "text": "Đo điện áp đầu vào của động cơ điện để xác định độ rộng xung",
        "correct": true
      },
      {
        "text": "Đo tốc độ góc ω để vẽ đặc tính tổn hao",
        "correct": false
      },
      {
        "text": "Đo điện trở phần ứng để tính hệ số K",
        "correct": false
      }
    ],
    "explanation": "Bài 9.pdf (trang 6, Bước 4): Đo điện áp đầu vào của động cơ điện để xác định độ rộng xung."
  }
];
