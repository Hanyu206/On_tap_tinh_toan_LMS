// Kho công thức & bảng tra nhanh cho 9 bài giảng Truyền động điện
// Sử dụng HTML toán học thuần (phân số, chỉ số trên/dưới, ký hiệu Unicode) để chạy mượt 100% offline.

window.FORMULA_SECTIONS = [
  {
    lesson: 1,
    title: "Bài 1: Khái niệm chung & ĐTC động cơ 1 chiều kích từ độc lập",
    summary: "Phương trình chuyển động cơ bản, độ cứng đặc tính cơ, phương trình ĐTCĐ/ĐTC của ĐC1C KTĐL và ảnh hưởng của U, R, Φ.",
    cards: [
      {
        id: "f1_1",
        name: "Độ cứng đặc tính cơ",
        eq: `β = <span class="frac"><span class="num">dM</span><span class="den">dω</span></span> = tan γ &nbsp;&nbsp;|&nbsp;&nbsp; β<sub>c</sub> = <span class="frac"><span class="num">dM<sub>c</sub></span><span class="den">dω<sub>c</sub></span></span>`,
        desc: "Đánh giá mức độ thay đổi tốc độ khi mômen tải thay đổi. |β| càng lớn → đặc tính càng cứng.",
        vars: [
          "β, βc: độ cứng ĐTC động cơ / máy sản xuất (N·m·s/rad)",
          "γ: góc hợp bởi tiếp tuyến kéo dài với trục tung ω"
        ],
        tags: ["độ cứng", "beta", "cơ bản"]
      },
      {
        id: "f1_2",
        name: "Đặc tính cơ tổng quát máy sản xuất",
        eq: `M<sub>c</sub> = M<sub>c0</sub> + (M<sub>cđm</sub> − M<sub>c0</sub>) · (<span class="frac"><span class="num">ω<sub>c</sub></span><span class="den">ω<sub>cđm</sub></span></span>)<sup>x</sup>`,
        desc: "x = 0: nâng hạ (Mc = const); x = 1: ma sát trượt / MF DC tải R; x = 2: bơm, quạt gió (Mc ~ ω²); x = −1: máy cắt gọt (Pc = const).",
        vars: [
          "Mc0: mômen cản khi ωc = 0 (N·m)",
          "Mcđm, ωcđm: mômen cản và tốc độ định mức"
        ],
        tags: ["máy sản xuất", "mômen cản", "x"]
      },
      {
        id: "f1_3",
        name: "Phương trình chuyển động quay & tịnh tiến",
        eq: `M<sub>đ</sub> − M<sub>c</sub> = J · <span class="frac"><span class="num">dω</span><span class="den">dt</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; F<sub>đ</sub> − F<sub>c</sub> = m · <span class="frac"><span class="num">dv</span><span class="den">dt</span></span>`,
        desc: "Áp dụng khi J = const (quay) hoặc m = const (tịnh tiến). Trạng thái xác lập khi Mđ = Mc ⇒ dω/dt = 0 ⇒ ω = const.",
        vars: [
          "J: mômen quán tính quy đổi (kg·m²); W = Jω²/2",
          "m: khối lượng (kg); A = mv²/2",
          "Pđg = Pđ − Pc: công suất động (W)"
        ],
        tags: ["chuyển động", "quán tính", "xác lập"]
      },
      {
        id: "f1_4",
        name: "Sức điện động, mômen & quy đổi ω ↔ n",
        eq: `E<sub>ư</sub> = KΦω = K<sub>e</sub>Φn &nbsp;&nbsp;|&nbsp;&nbsp; M<sub>đt</sub> = KΦI<sub>ư</sub> &nbsp;&nbsp;|&nbsp;&nbsp; ω = <span class="frac"><span class="num">2πn</span><span class="den">60</span></span> ≈ <span class="frac"><span class="num">n</span><span class="den">9,55</span></span>`,
        desc: "Hệ số kết cấu K = pN / (2πa), hệ số sức điện động Ke = pN / (60a) = K / 9,55 ≈ 0,1047K.",
        vars: [
          "Φ: từ thông 1 cực từ (Wb)",
          "ω: tốc độ góc (rad/s); n: tốc độ quay (vòng/phút)"
        ],
        note: "Lưu ý giáo trình tr.14 in nhầm Ke ≈ 0,155K; giá trị đúng là 1/9,55 ≈ 0,1047K.",
        tags: ["sức điện động", "mômen", "quy đổi", "9.55"]
      },
      {
        id: "f1_5",
        name: "Phương trình ĐTCĐ & ĐTC của ĐC1C KTĐL",
        eq: `ω = <span class="frac"><span class="num">U<sub>ư</sub></span><span class="den">KΦ</span></span> − <span class="frac"><span class="num">R<sub>ư</sub> + R<sub>f</sub></span><span class="den">KΦ</span></span> · I<sub>ư</sub> &nbsp;&nbsp;|&nbsp;&nbsp; ω = <span class="frac"><span class="num">U<sub>ư</sub></span><span class="den">KΦ</span></span> − <span class="frac"><span class="num">R<sub>ư</sub> + R<sub>f</sub></span><span class="den">(KΦ)<sup>2</sup></span></span> · M`,
        desc: "Cũng viết gọn ω = ω0 − Δω. Tốc độ không tải lý tưởng ω0 = Uư / (KΦ). Ngắn mạch (ω = 0): Inm = Uư / (Rư + Rf), Mnm = KΦ·Inm.",
        vars: [
          "Uư: điện áp phần ứng (V); Iư: dòng phần ứng (A)",
          "Rư = rư + rct + rcb + rcp (Ω); Rf: điện trở phụ (Ω)"
        ],
        tags: ["đặc tính cơ", "đặc tính cơ điện", "DC", "KTĐL", "ngắn mạch"]
      },
      {
        id: "f1_6",
        name: "Độ cứng ĐTC & công thức dựng đặc tính",
        eq: `β = −<span class="frac"><span class="num">(KΦ<sub>đm</sub>)<sup>2</sup></span><span class="den">R<sub>ư</sub> + R<sub>f</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; KΦ<sub>đm</sub> = <span class="frac"><span class="num">U<sub>đm</sub> − I<sub>đm</sub>R<sub>ư</sub></span><span class="den">ω<sub>đm</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>ư</sub> ≈ 0,5(1 − η<sub>đm</sub>)<span class="frac"><span class="num">U<sub>đm</sub></span><span class="den">I<sub>đm</sub></span></span>`,
        desc: "Công thức tính gần đúng Rư dùng khi đề chỉ cho Pđm, Uđm, Iđm (với ηđm = Pđm / (Uđm·Iđm)). Mômen định mức Mđm = Pđm / ωđm.",
        vars: [
          "βTN = −(KΦđm)² / Rư (đặc tính tự nhiên cứng nhất)",
          "ωđmnt = ωđmTN · [Uđm − Iđm(Rư + Rf)] / (Uđm − IđmRư)"
        ],
        tags: ["độ cứng", "KPhi", "Rư", "dựng đặc tính"]
      },
      {
        id: "f1_7",
        name: "Hệ đơn vị tương đối (khi Φ = Φđm)",
        eq: `ω* = 1 − R* · I* = 1 − R* · M* &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>cb</sub> = <span class="frac"><span class="num">U<sub>đm</sub></span><span class="den">I<sub>đm</sub></span></span>`,
        desc: "Quy đổi: I* = I/Iđm; M* = M/Mđm; Φ* = Φ/Φđm; R* = R/Rcb; ω* = ω/ω0.",
        vars: ["Rcb: điện trở cơ bản (Ω)"],
        tags: ["tương đối", "Rcb"]
      },
      {
        id: "f1_8",
        name: "Trạng thái động cơ & máy phát (4 góc phần tư)",
        eq: `<div class="eq-quad"><div><div><strong>Động cơ:</strong> M · ω &gt; 0</div><div class="eq-quad-sub">M &gt; 0; ω &gt; 0 &nbsp;|&nbsp; M &lt; 0; ω &lt; 0</div></div><div><div><strong>Máy phát:</strong> M · ω &lt; 0</div><div class="eq-quad-sub">M &lt; 0; ω &gt; 0 &nbsp;|&nbsp; M &gt; 0; ω &lt; 0</div></div></div>`,
        desc: "Xác định nhanh trên mặt phẳng [M, ω] dựa vào dấu của mômen M và tốc độ ω.",
        vars: [
          "Góc I (M > 0; ω > 0) & Góc III (M < 0; ω < 0): ĐỘNG CƠ (điện năng → cơ năng)",
          "Góc II (M < 0; ω > 0) & Góc IV (M > 0; ω < 0): MÁY PHÁT (cơ năng → điện năng)"
        ],
        note: "Giáo trình tr.10 chữ gõ nhầm IV/V; xác định đúng theo hình vẽ 4 góc phần tư.",
        tags: ["động cơ", "máy phát", "góc phần tư", "M", "omega", "hãm"]
      }
    ],
    table: {
      title: "Ảnh hưởng của thông số đến ĐTC động cơ 1 chiều KTĐL",
      headers: ["Thông số đổi", "ω₀", "Độ cứng |β|", "Iₙₘ", "Mₙₘ", "Ứng dụng"],
      rows: [
        ["Giảm Uư", "Giảm", "Không đổi (song song)", "Giảm", "Giảm", "Điều chỉnh dưới ωđm, khởi động"],
        ["Tăng Rf", "Không đổi", "Giảm (mềm dần)", "Giảm", "Giảm", "Hạn chế Ikđ, chỉnh dưới ωđm"],
        ["Giảm Φ (χ = Φđm/Φ)", "Tăng (χ lần)", "Giảm (1/χ²)", "Không đổi", "Giảm (1/χ)", "Điều chỉnh trên ωđm (P = const)"]
      ]
    }
  },
  {
    lesson: 2,
    title: "Bài 2: Khởi động, hãm ĐC 1 chiều KTĐL & Động cơ KTNT",
    summary: "Tính toán điện trở khởi động nhiều cấp (giải tích & đồ thị), 3 chế độ hãm KTĐL và đặc tính hypebol động cơ kích từ nối tiếp.",
    cards: [
      {
        id: "f2_1",
        name: "Khởi động giải tích m cấp (ĐC1C KTĐL)",
        eq: `λ = <span class="root"><sup>m</sup>√</span><span class="frac"><span class="num">R<sub>m</sub></span><span class="den">R<sub>ư</sub></span></span> = <span class="root"><sup>m</sup>√</span><span class="frac"><span class="num">U<sub>đm</sub></span><span class="den">R<sub>ư</sub> · I<sub>1</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>fi</sub> = λ<sup>i−1</sup>(λ − 1)R<sub>ư</sub>`,
        desc: "Giới hạn I1 ≤ (2 ÷ 2,5)Iđm; I2 ≥ (1,1 ÷ 1,3)Iđm; λ = I1 / I2 = Rm / Rm−1 = ... = R1 / Rư. Điện trở tổng cấp lớn nhất Rm = Uđm / I1.",
        vars: [
          "m: số cấp điện trở khởi động",
          "Nếu cho trước m và I2 (khởi động thường): λ = (Uđm / (Rư·I2))^(1/(m+1))",
          "Tìm số cấp: m = lg(Rm / Rư) / lg(λ)"
        ],
        tags: ["khởi động", "lambda", "m cấp", "Rf"]
      },
      {
        id: "f2_2",
        name: "Khởi động đồ thị (ĐC1C KTĐL)",
        eq: `R<sub>f1</sub> = <span class="frac"><span class="num">bd</span><span class="den">ib</span></span> · R<sub>ư</sub>; &nbsp; R<sub>f2</sub> = <span class="frac"><span class="num">df</span><span class="den">ib</span></span> · R<sub>ư</sub>; &nbsp; R<sub>f3</sub> = <span class="frac"><span class="num">fh</span><span class="den">ib</span></span> · R<sub>ư</sub>`,
        desc: "Tính theo tỉ lệ đoạn sụt tốc Δω trên đồ thị giữa hai đường chuyển dòng I1 và I2.",
        vars: ["ΔωNT / ΔωTN = (Rư + Rf) / Rư"],
        tags: ["đồ thị", "khởi động", "Rf1"]
      },
      {
        id: "f2_3",
        name: "Hãm tái sinh & Hãm ngược (ĐC1C KTĐL)",
        eq: `I<sub>ts</sub> = <span class="frac"><span class="num">U<sub>ư</sub> − E<sub>ư</sub></span><span class="den">R</span></span> &lt; 0 &nbsp;&nbsp;|&nbsp;&nbsp; I<sub>h(ngược)</sub> = −<span class="frac"><span class="num">U<sub>ư</sub> + E<sub>ư</sub></span><span class="den">R<sub>ư</sub> + R<sub>f</sub></span></span>`,
        desc: "Hãm tái sinh xảy ra khi ω > ω0 (Eư > Uư), trả công suất P = (E − U)·I về lưới. Hãm ngược đảo chiều Uư: ω = −Uư/(KΦ) − [(Rư+Rf)/(KΦ)²]·M.",
        vars: ["Giới hạn dòng hãm ngược: |Ihđ| ≤ (2 ÷ 2,5)Iđm"],
        tags: ["hãm tái sinh", "hãm ngược", "DC"]
      },
      {
        id: "f2_4",
        name: "Hãm động năng KTĐL (cắt nguồn Uư = 0)",
        eq: `I<sub>hđ</sub> = −<span class="frac"><span class="num">KΦω<sub>bđ</sub></span><span class="den">R<sub>ư</sub> + R<sub>h</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; ω = −<span class="frac"><span class="num">R<sub>ư</sub> + R<sub>h</sub></span><span class="den">(KΦ)<sup>2</sup></span></span> · M`,
        desc: "Cắt phần ứng đóng vào Rh, giữ nguyên mạch kích từ. Chọn Rh để |Ihđ| ≤ (2 ÷ 2,5)Iđm ⇒ Rh = |KΦωbđ / Ihđ| − Rư.",
        vars: [
          "Rh: điện trở hãm động năng (Ω)",
          "Pktđm ≈ (1 ÷ 5)% Pđm",
          "Cân bằng CS: Eư·Ih = (Rư + Rh)·Ih²"
        ],
        note: "Lưu ý PDF tr.11 in thừa ký tự √(a²+b²) ở công thức (2.16).",
        tags: ["hãm động năng", "Rh", "KTĐL"]
      },
      {
        id: "f2_5",
        name: "Hãm động năng tự kích (ĐC1C KTĐL)",
        eq: `I<sub>ư</sub> = <span class="frac"><span class="num">−KΦω</span><span class="den">R<sub>ư</sub> + R<sub>kt</sub>∥R<sub>h</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>kt</sub>∥R<sub>h</sub> = <span class="frac"><span class="num">R<sub>kt</sub>R<sub>h</sub></span><span class="den">R<sub>kt</sub> + R<sub>h</sub></span></span>`,
        desc: "Cắt cả phần ứng và kích từ khỏi lưới, đóng vào Rh (giữ nguyên chiều Ikt). Đặc tính phi tuyến vì Φ giảm theo ω; hãm được khi mất điện lưới.",
        vars: ["Iư = Ih + Ikt"],
        note: "PDF tr.13 thiếu dấu (−) ở vế phải phương trình (2.22)–(2.23).",
        tags: ["hãm động năng", "tự kích"]
      },
      {
        id: "f2_6",
        name: "ĐC1C kích từ nối tiếp (vùng chưa bão hòa Φ = C·Iư)",
        eq: `ω = <span class="frac"><span class="num">A<sub>1</sub></span><span class="den">I<sub>ư</sub></span></span> − B = <span class="frac"><span class="num">A<sub>2</sub></span><span class="den">√M</span></span> − B`,
        desc: "Với A1 = Uư/(K·C), B = R/(K·C), A2 = A1·√(K·C), M = K·C·Iư². Đặc tính mềm dạng hypebol; KHÔNG chạy không tải và KHÔNG có hãm tái sinh.",
        vars: [
          "Rư = rư + rctf + rct + rkt",
          "Đổi biến trở: ωNT = ωTN · [Uư − Iư(Rư + Rf)] / (Uư − IưRư)"
        ],
        tags: ["kích từ nối tiếp", "KTNT", "hypebol"]
      }
    ],
    table: {
      title: "So sánh nhanh ĐC1C KTNT vs KTĐL & 3 chế độ hãm",
      headers: ["Tiêu chí", "KTĐL", "KTNT"],
      rows: [
        ["Dạng đặc tính cơ", "Tuyến tính, cứng", "Hypebol (mềm), bão hòa gần tuyến tính"],
        ["Khả năng quá tải / KĐ", "M ~ I", "M ~ I² (tốt hơn khi cùng dòng)"],
        ["Làm việc không tải", "Được (ω0 hữu hạn)", "KHÔNG (tốc độ vọt rất cao)"],
        ["Hãm tái sinh", "Có (ω > ω0)", "Không có"]
      ]
    }
  },
  {
    lesson: 3,
    title: "Bài 3: Đặc tính cơ động cơ không đồng bộ 3 pha",
    summary: "Tốc độ đồng bộ, độ trượt, công thức Kloss, ảnh hưởng các thông số, hãm ĐCKĐB và phần tự học động cơ đồng bộ.",
    cards: [
      {
        id: "f3_1",
        name: "Tốc độ đồng bộ & Độ trượt",
        eq: `ω<sub>1</sub> = <span class="frac"><span class="num">2πf<sub>1</sub></span><span class="den">p</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; n<sub>1</sub> = <span class="frac"><span class="num">60f<sub>1</sub></span><span class="den">p</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; s = <span class="frac"><span class="num">ω<sub>1</sub> − ω</span><span class="den">ω<sub>1</sub></span></span>`,
        desc: "Chế độ động cơ: 0 < s ≤ 1; Hãm tái sinh: s < 0 (ω > ω1); Hãm ngược: s > 1 (quay ngược chiều từ trường).",
        vars: [
          "f1: tần số nguồn stato (Hz); p: số đôi cực",
          "ω = ω1(1 − s) (rad/s)"
        ],
        tags: ["đồng bộ", "độ trượt", "KĐB"]
      },
      {
        id: "f3_2",
        name: "Dòng rôto quy đổi & Tổn thất đồng rôto",
        eq: `I'<sub>2</sub> = <span class="frac"><span class="num">U<sub>f1</sub></span><span class="den">√[(R<sub>1</sub> + R'<sub>2</sub>/s)<sup>2</sup> + X<sub>nm</sub><sup>2</sup>]</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; ΔP<sub>2</sub> = s · P<sub>đt</sub> = Mω<sub>1</sub>s`,
        desc: "Với Xnm = X1 + X'2. Mômen điện từ M = 3·(I'2)²·R'2 / (ω1·s).",
        vars: [
          "Uf1: điện áp pha hiệu dụng stato (V)",
          "R'2, X'2: thông số rôto quy đổi về stato (Ω)"
        ],
        tags: ["rôto", "tổn thất đồng", "mômen"]
      },
      {
        id: "f3_3",
        name: "Độ trượt tới hạn & Mômen tới hạn",
        eq: `s<sub>th</sub> = ±<span class="frac"><span class="num">R'<sub>2</sub></span><span class="den">√(R<sub>1</sub><sup>2</sup> + X<sub>nm</sub><sup>2</sup>)</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; M<sub>th</sub> = <span class="frac"><span class="num">3U<sub>f1</sub><sup>2</sup></span><span class="den">2ω<sub>1</sub>(R<sub>1</sub> ± √(R<sub>1</sub><sup>2</sup> + X<sub>nm</sub><sup>2</sup>))</span></span>`,
        desc: "Dấu (+) ở mẫu ứng với động cơ (MthĐ > 0), dấu (−) ứng với máy phát (MthF < 0).",
        vars: [
          "Khi bỏ qua R1: sth ≈ ±R'2 / Xnm; Mth ≈ ±3Uf1² / (2ω1·Xnm)"
        ],
        note: "Lưu ý PDF tr.4 in dấu ± ở cả tử và mẫu (nếu chọn − cả 2 sẽ triệt tiêu sai dấu).",
        tags: ["tới hạn", "sth", "Mth"]
      },
      {
        id: "f3_4",
        name: "Công thức Kloss (đầy đủ & rút gọn)",
        eq: `M = <span class="frac"><span class="num">2M<sub>th</sub>(1 + αs<sub>th</sub>)</span><span class="den">s/s<sub>th</sub> + s<sub>th</sub>/s + 2αs<sub>th</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; (α=0): M = <span class="frac"><span class="num">2M<sub>th</sub></span><span class="den">s/s<sub>th</sub> + s<sub>th</sub>/s</span></span>`,
        desc: "Với α = R1 / R'2. Khi s ≪ sth (đoạn làm việc tuyến tính): M ≈ (2Mth / sth)·s và độ cứng β ≈ −2Mth / (ω1·sth).",
        vars: [
          "Thường gần đúng: Mth = λM·Mđm; Mkđ = λkđ·Mđm",
          "Tỉ số trượt biến trở (cùng Mc): sNT = sTN · (R'2 + R'2f) / R'2"
        ],
        tags: ["Kloss", "biến trở", "độ cứng"]
      },
      {
        id: "f3_5",
        name: "Điện trở khởi động rôto dây quấn (đồ thị hình tia)",
        eq: `R<sub>2f</sub> = (<span class="frac"><span class="num">s<sub>NT</sub></span><span class="den">s<sub>TN</sub></span></span> − 1) · R<sub>2</sub>`,
        desc: "Chọn M1 ≤ 0,85·Mth và M2 ≥ (1,1 ÷ 1,3)·Mđm. Chia từng cấp theo tỉ lệ đoạn thẳng bd, df, fh trên đường Mc = const.",
        vars: ["R2f1 = (bd/Kb)·R2; R2f2 = (df/Kb)·R2; R2f3 = (fh/Kb)·R2"],
        tags: ["khởi động", "rôto dây quấn", "R2f"]
      },
      {
        id: "f3_6",
        name: "Động cơ đồng bộ (tự học)",
        eq: `M<sub>cực ẩn</sub> = <span class="frac"><span class="num">3U<sub>1</sub>E</span><span class="den">ω<sub>1</sub>X<sub>s</sub></span></span> · sin θ &nbsp;&nbsp;|&nbsp;&nbsp; M<sub>cực lồi</sub> = M<sub>1</sub> + <span class="frac"><span class="num">3U<sub>1</sub><sup>2</sup></span><span class="den">2ω<sub>1</sub></span></span>(<span class="frac"><span class="num">1</span><span class="den">X<sub>q</sub></span></span> − <span class="frac"><span class="num">1</span><span class="den">X<sub>d</sub></span></span>) sin 2θ`,
        desc: "Tốc độ ω = ω1 = 2πf/p không đổi khi M ≤ Mmax (β = ∞). Cực đại tại θ = π/2; θđm ≈ 20°÷25°; λm ≈ 2÷2,5.",
        vars: ["Xs = Xμ + X1; θ: góc tải giữa U1 và E"],
        tags: ["đồng bộ", "cực ẩn", "cực lồi"]
      }
    ],
    table: {
      title: "Bảng ảnh hưởng của thông số lên ĐTC động cơ KĐB 3 pha",
      headers: ["Thông số thay đổi", "ω₁", "sₜₕ", "Mₜₕ", "Mₖđ"],
      rows: [
        ["Giảm áp Uf < Uđm", "Không đổi", "Không đổi", "Giảm (~ Uf²)", "Giảm"],
        ["Thêm R1f / X1f (stato)", "Không đổi", "Giảm", "Giảm", "Giảm"],
        ["Tăng số đôi cực p", "Giảm (~ 1/p)", "Không đổi", "Thay đổi", "Thay đổi"],
        ["Đổi f1 (giữ Uf/f1 = const)", "Tỉ lệ f1", "~ 1/f1", "Không đổi", "Thay đổi"],
        ["Thêm R'2f (rôto dây quấn)", "Không đổi", "Tăng", "Không đổi", "Tăng rồi giảm"]
      ]
    },
    extraNote: "Lưu ý PDF tr.9–10 có lỗi in khi biến đổi theo f1 (in Xnm² thay vì Xnm, và p² thay vì p). Biểu thức chuẩn khi R1 ≈ 0: sth = R'2 / (2πf1Lnm) và Mth = [3p / (8π²Lnm)] · (Uf / f1)²."
  },
  {
    lesson: 4,
    title: "Bài 4: Hệ truyền động F-Đ và T-Đ",
    summary: "Dải điều chỉnh D, hiệu suất biến đổi, phương trình hệ máy phát – động cơ (F-Đ) và chỉnh lưu thyristor – động cơ (T-Đ) dòng liên tục/gián đoạn/nghịch lưu.",
    cards: [
      {
        id: "f4_1",
        name: "Dải điều chỉnh tốc độ & Sai số tốc độ (đổi Uư)",
        eq: `D = <span class="frac"><span class="num">ω<sub>max</sub></span><span class="den">ω<sub>min</sub></span></span> = <span class="frac"><span class="num">ω<sub>0max</sub>|β|/M<sub>đm</sub> − 1</span><span class="den">K<sub>M</sub> − 1</span></span> &nbsp;&nbsp;|&nbsp;&nbsp; s = <span class="frac"><span class="num">Δω</span><span class="den">ω<sub>0min</sub></span></span> ≤ s<sub>cp</sub>`,
        desc: "Hệ hở (RΣ ≈ 2Rư) có D ≤ 10 với tải Mc = const. Hiệu suất mạch phần ứng: ηư = ω* / (ω* + M*·R*).",
        vars: ["KM = Mcmax / Mđm: hệ số quá tải mômen"],
        note: "PDF tr.4 in nhầm số mũ x−1 trong (4.3); thay M* = (ω*)^x phải là ηư = 1 / [1 + R*(ω*)^(x−1)].",
        tags: ["dải điều chỉnh", "sai số", "hiệu suất"]
      },
      {
        id: "f4_2",
        name: "Hệ máy phát – động cơ (F-Đ)",
        eq: `ω = <span class="frac"><span class="num">K<sub>F</sub></span><span class="den">KΦ</span></span> U<sub>KF</sub> − <span class="frac"><span class="num">R</span><span class="den">(KΦ)<sup>2</sup></span></span> M &nbsp;&nbsp;|&nbsp;&nbsp; R = R<sub>ưF</sub> + R<sub>ưĐ</sub>`,
        desc: "Với EF = KF·UKF. Làm việc linh hoạt cả 4 góc phần tư; quá tải lớn; nhưng cồng kềnh (≥3 máy điện), công suất lắp đặt lớn, có từ dư/trễ.",
        vars: [
          "Động cơ (I, III): PF > 0, PĐ < 0, Pcơ > 0",
          "Hãm tái sinh (II, IV): |ω|>|ω0|, PF < 0, PĐ > 0, Pcơ < 0",
          "Hãm ngược: PF > 0, PĐ > 0, Pcơ < 0"
        ],
        tags: ["F-Đ", "Ward-Leonard", "4 góc"]
      },
      {
        id: "f4_3",
        name: "Hệ T-Đ chế độ dòng liên tục",
        eq: `ω = <span class="frac"><span class="num">U<sub>d0</sub> cos α</span><span class="den">KΦ<sub>đm</sub></span></span> − <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">KΦ<sub>đm</sub></span></span> I = <span class="frac"><span class="num">U<sub>d0</sub> cos α</span><span class="den">KΦ<sub>đm</sub></span></span> − <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">(KΦ<sub>đm</sub>)<sup>2</sup></span></span> M`,
        desc: "Điện áp chỉnh lưu Ud = Ud0·cos α (bỏ qua sụt áp van ΔUv). RΣ = Rba + Rd + Rư + Rcm, với Rcm = mXa / (2π). Chỉ tồn tại nửa mặt phẳng I ≥ 0.",
        vars: [
          "Độ cứng |β|T-Đ = (KΦđm)² / RΣ = const",
          "Tia 3 pha (p = 3): Ud0 = 1,17·U2"
        ],
        note: "PDF tr.20 suy luận ngược: vì RΣ của T-Đ lớn hơn nên |β|T-Đ NHỎ hơn F-Đ (đặc tính T-Đ mềm hơn).",
        tags: ["T-Đ", "thyristor", "dòng liên tục", "alpha"]
      },
      {
        id: "f4_4",
        name: "Hệ T-Đ biên liên tục & tốc độ thực tế dòng gián đoạn",
        eq: `I<sub>blt</sub> = <span class="frac"><span class="num">U<sub>d0</sub> sin α</span><span class="den">ω<sub>lưới</sub>L<sub>Σ</sub></span></span>(1 − <span class="frac"><span class="num">p</span><span class="den">π</span></span> cot<span class="frac"><span class="num">π</span><span class="den">p</span></span>) &nbsp;&nbsp;|&nbsp;&nbsp; ω<sub>0</sub> = <span class="frac"><span class="num">U<sub>2m</sub> cos(α − π/p)</span><span class="den">KΦ<sub>đm</sub></span></span> (α &gt; π/p)`,
        desc: "Khi α ≤ π/p thì ω0 = U2m / (KΦđm). Luôn có ω0 thực tế > ω'0 giả tưởng (Udo·cos α / KΦđm). Đường biên liên tục tạo nửa elip.",
        vars: [
          "p: số đập mạch trong 1 chu kỳ (tia 3 pha: p = 3, π/p = 60°)",
          "U2m = √2·U2; LΣ = Lba + Ld + Lư"
        ],
        note: "PDF tr.21 ghi nhầm tên Iblt thành ωblt ở (4.10) và gõ sin α thay vì cos α ở (4.11).",
        tags: ["biên liên tục", "dòng gián đoạn", "p"]
      },
      {
        id: "f4_5",
        name: "Nghịch lưu phụ thuộc & Hệ T-Đ đảo chiều kép",
        eq: `β = π − α &nbsp;&nbsp;|&nbsp;&nbsp; β<sub>min</sub> ≥ γ + δ &nbsp;&nbsp;|&nbsp;&nbsp; α<sub>1</sub> + α<sub>2</sub> = 180°`,
        desc: "Chế độ nghịch lưu (α > 90°): E·Id > 0, Ud·Id < 0. Đảo chiều điều khiển chung phối hợp tuyến tính α1 + α2 = 180° để Icb = 0 (cần cuộn kháng cân bằng hạn chế icb ≤ 10%Iđm). Điều khiển riêng không có icb, phải chờ t ≥ td + toff.",
        vars: [
          "γ: góc chuyển mạch; δ: góc phục hồi khóa van",
          "Đảo từ thông ≈ 2,5 s; đảo bằng tiếp điểm T/N > 0,1 s"
        ],
        tags: ["nghịch lưu", "đảo chiều", "dòng cân bằng"]
      }
    ]
  },
  {
    lesson: 5,
    title: "Bài 5: Hệ xung áp – động cơ & Điều chỉnh tốc độ KĐB",
    summary: "Đầy đủ công thức từ Bài 5.pdf (33 trang): hệ xung áp – ĐC1C, dòng biên liên tục IBLT, điều chỉnh điện áp/R rôto/công suất trượt/số đôi cực, vectơ không gian, luật U/f và biến tần nguồn áp.",
    cards: [
      {
        id: "f5_1",
        name: "Hệ truyền động xung áp – ĐC1C (vùng dòng liên tục)",
        eq: `U<sub>tb</sub> = γ · U &nbsp;|&nbsp; γ = <span class="frac"><span class="num">t<sub>1</sub></span><span class="den">T<sub>ck</sub></span></span> ∈ [0; 1] &nbsp;|&nbsp; ω = <span class="frac"><span class="num">γU</span><span class="den">KΦ<sub>đm</sub></span></span> − <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">(KΦ<sub>đm</sub>)<sup>2</sup></span></span> M`,
        desc: "Đặc tính cơ là họ đường thẳng song song chỉ đúng ở chế độ dòng liên tục vì |β|XA = (KΦđm)² / RΣ = const. Nếu bỏ qua Rb thì |β|XA = |β|TN > |β|F-Đ > |β|T-Đ.",
        vars: [
          "γ: độ rộng xung điện áp (t1 / Tck = tđ / (tđ + tn))",
          "ω′0 = γU / (KΦđm): tốc độ không tải lý tưởng giả tưởng",
          "Van điều khiển hoàn toàn: IGBT (vài kW → chục kW), GTO (vài trăm kW), Tiristor (công suất rất lớn, bán điều khiển)"
        ],
        tags: ["xung áp", "gamma", "PWM", "chopper", "độ cứng"]
      },
      {
        id: "f5_4",
        name: "Phương trình dòng điện tức thời (hệ XA–Đ)",
        eq: `i<sub>1</sub> = I<sub>1</sub> + (I<sub>bđ1</sub> − I<sub>1</sub>)e<sup>−t/T<sub>ư</sub></sup> &nbsp;|&nbsp; i<sub>2</sub> = I<sub>2</sub> + (I<sub>bđ2</sub> − I<sub>2</sub>)e<sup>−t/T<sub>ư</sub></sup>`,
        desc: "Áp dụng với tần số đóng cắt f = 1/Tck = 200 ÷ 400 Hz rất lớn nên coi sức điện động E ≈ const trong 1 chu kỳ Tck. Có 3 chế độ dòng: liên tục, biên liên tục và gián đoạn.",
        vars: [
          "Khoảng t1 (GTO mở): U = E + Rư·i1 + Lư·di1/dt ⇒ I1 = (U − E) / Rư",
          "Khoảng t2 (GTO khóa): 0 = E + Rư·i2 + Lư·di2/dt ⇒ I2 = −U / Rư (lưu ý PDF tr.3 in thiếu E ở I2)",
          "Tư = Lư / Rư: hằng số thời gian điện từ mạch phần ứng"
        ],
        note: "Ở khoảng t2 khi khóa mở, dòng i2 chạy qua diode đệm D0 nhờ năng lượng tích lũy trong Lư nên thực tế giá trị xác lập là I2 = −E / Rư.",
        tags: ["i1", "i2", "hằng số thời gian", "Tư", "xung áp"]
      },
      {
        id: "f5_5",
        name: "Dòng biên liên tục IBLT & vùng dòng gián đoạn",
        eq: `I<sub>BLT</sub> = <span class="frac"><span class="num">I<sub>nm</sub> · γ(1 − γ)</span><span class="den">2T<sub>ư</sub></span></span> · T<sub>ck</sub> &nbsp;|&nbsp; ω<sub>BLT</sub> = <span class="frac"><span class="num">Uγ</span><span class="den">KΦ<sub>đm</sub></span></span> − <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">KΦ<sub>đm</sub></span></span> I<sub>BLT</sub>`,
        desc: "Xây dựng theo giả thiết i1, i2 tăng giảm tuyến tính (Tư ≫ Tck). Khi γ thay đổi từ 0 → 1, điểm biên B(ωBLT, IBLT) vạch thành cung elip.",
        vars: [
          "Inm = U / R; MBLT = KΦđm · IBLT",
          "3 điểm đặc biệt: γ = 0 ⇒ IBLT = 0; γ = 1 ⇒ IBLT = 0; γ = 0,5 ⇒ IBLT = IBLTmax",
          "Vùng dòng gián đoạn: tốc độ không tải lý tưởng ω0 = U / (KΦđm) (không phụ thuộc γ, trừ γ = 0)"
        ],
        tags: ["IBLT", "biên liên tục", "gián đoạn", "elip"]
      },
      {
        id: "f5_6",
        name: "Điều chỉnh điện áp ĐC KĐB & tổn thất rôto (CT 5.1–5.2)",
        eq: `<span class="frac"><span class="num">M<sub>th,u</sub></span><span class="den">M<sub>th</sub></span></span> = (<span class="frac"><span class="num">U<sub>b</sub></span><span class="den">U<sub>đm</sub></span></span>)<sup>2</sup> &nbsp;|&nbsp; ΔP<sub>r</sub>* = (ω*)<sup>x</sup> · (1 − ω*)`,
        desc: "Giữ nguyên tần số f1, dùng bộ biến đổi ĐAXC (thường là 2 thyristor song song ngược hoặc 1 triac mỗi pha). Không áp dụng cho rôto lồng sóc vì sth tự nhiên nhỏ; hợp với tải quạt gió, bơm li tâm.",
        vars: [
          "Khi ω = const: Mu* = ub*², với Mu* = Mu / Mgh",
          "Tổn thất rôto: ΔPr = Mc(ω1 − ω) = Pcơ · s / (1 − s)",
          "Phụ tải: Mc = Mcđm · (ω / ω1)^x (x = 0: tải hằng số; x = 1: tuyến tính; x = 2: quạt/bơm)"
        ],
        tags: ["ĐAXC", "Mth,u", "tổn thất rôto", "triac", "quạt gió"]
      },
      {
        id: "f5_2",
        name: "Điều chỉnh trơn điện trở mạch rôto bằng xung áp (CT 5.3)",
        eq: `R<sub>tđ</sub> = R<sub>0</sub> · <span class="frac"><span class="num">t<sub>đ</sub></span><span class="den">t<sub>đ</sub> + t<sub>n</sub></span></span> = R<sub>0</sub> · <span class="frac"><span class="num">t<sub>đ</sub></span><span class="den">T</span></span> = ρ · R<sub>0</sub>`,
        desc: "Cầu diode CL chỉnh lưu áp rôto qua cuộn kháng lọc L tới R0 nối song song khóa T1. Khi T1 dẫn điện trở tương đương bằng 0; thay đổi tỷ số tđ/tn để điều chỉnh trơn điện trở.",
        vars: [
          "tn = Tck − tđ: thời gian ngắt khóa T1",
          "ρ = γ = tđ / Tck: hệ số lấp đầy (từ 0 → 1)",
          "Quy đổi Rtđ về mạch xoay chiều 3 pha rôto theo bảo toàn công suất"
        ],
        tags: ["rôto", "điều chỉnh trơn", "xung áp", "Rtđ", "5.3"]
      },
      {
        id: "f5_7",
        name: "Điều chỉnh công suất trượt — Sơ đồ nối tầng van (CT 5.4–5.12)",
        eq: `ΔP<sub>s</sub> = M<sub>c</sub>(ω<sub>1</sub> − ω) = P<sub>đt</sub> · s &nbsp;|&nbsp; U<sub>d</sub> = <span class="frac"><span class="num">3√3</span><span class="den">π</span></span> U<sub>1m</sub> · <span class="frac"><span class="num">ω<sub>e</sub> − ω<sub>0</sub></span><span class="den">ω<sub>1</sub></span></span>`,
        desc: "Tận dụng công suất trượt ΔPs thay vì tiêu tán thành nhiệt: chỉnh lưu áp rôto → lọc L → nghịch lưu phụ thuộc NL trả năng lượng về lưới. Góc mở nghịch lưu α = 90° ÷ 140°.",
        vars: [
          "Khi có tải (CT 5.6): Ud = (3√3/π)U1m·(ωe−ω0)/ω1 − (3/π)ωsLrσId − 2RrId",
          "Độ trượt cơ bản không tải: s0 = (π / 3√3)·(Ud / U1m); độ trượt tải: s′ = (ω0 − ω) / ω1",
          "Mômen nối tầng (CT 5.12): M = (9/π)p′·(U1m/ωe)²·(1/Lrσ)·(1 − s′/sx)·(s′/sx)"
        ],
        tags: ["công suất trượt", "nối tầng", "nghịch lưu", "ΔPs", "α"]
      },
      {
        id: "f5_3",
        name: "5 phương pháp điều chỉnh tốc độ ĐC KĐB 3 pha",
        eq: `ω<sub>1</sub> = <span class="frac"><span class="num">2πf</span><span class="den">p</span></span> &nbsp;|&nbsp; ω = ω<sub>0</sub>(1 − s) = <span class="frac"><span class="num">2πf</span><span class="den">p</span></span>(1 − s)`,
        desc: "5 phương pháp: (1) Đổi điện áp, (2) Đổi điện trở mạch rôto, (3) Đổi công suất trượt (nối tầng van), (4) Đổi số đôi cực p (phổ biến 2 cấp tốc độ), (5) Đổi tần số f (biến tần, lệch pha 120°).",
        vars: ["KHÔNG có phương pháp điều chỉnh từ thông riêng cho ĐC KĐB 3 pha"],
        tags: ["KĐB", "biến tần", "triac", "số đôi cực"]
      },
      {
        id: "f5_8",
        name: "Đổi nối số đôi cực Δ → YY và Y → YY (CT 5.13–5.20)",
        eq: `Δ → YY: M<sub>th,YY</sub> = <span class="frac"><span class="num">2</span><span class="den">3</span></span> M<sub>th,Δ</sub> &nbsp;|&nbsp; Y → YY: M<sub>th,YY</sub> = 2 · M<sub>th,Y</sub>`,
        desc: "Chuyển từ nối tiếp thuận cực (p = 2, ω0) sang song song ngược cực (p = 1, 2ω0). Cả hai cách đều giữ nguyên độ trượt tới hạn sth và tăng gấp đôi tốc độ không tải lý tưởng.",
        vars: [
          "Động cơ 1 tổ dây quấn 2 cấp thường gặp: 1500/3000; 750/1500; 500/1000 v/p",
          "Nối Δ (2 đoạn nối tiếp): R1Δ = 2r1; X1Δ = 2x1; UfΔ = √3·U1",
          "Nối YY (2 đoạn song song): R1YY = r1/2; X1YY = x1/2; UfYY = U1"
        ],
        tags: ["đổi nối", "số đôi cực", "Δ-YY", "Y-YY", "đa tốc"]
      },
      {
        id: "f5_9",
        name: "Vectơ không gian & chuyển đổi hệ tọa độ (CT 5.32–5.45)",
        eq: `i<sub>s</sub> = <span class="frac"><span class="num">2</span><span class="den">3</span></span>(i<sub>a</sub> + a·i<sub>b</sub> + a<sup>2</sup>·i<sub>c</sub>) &nbsp;|&nbsp; a = e<sup>j2π/3</sup> &nbsp;|&nbsp; M = <span class="frac"><span class="num">2</span><span class="den">3</span></span> L<sub>m</sub> · Im{i<sub>sw</sub> · i*<sub>rw</sub>}`,
        desc: "Dùng để tuyến tính hóa mô hình ĐC KĐB khi điều chỉnh tần số. Ba hệ tọa độ quay (ωk = const) đặc biệt: (α, β, 0) đứng yên (ωk = 0); (d, q, 0) gắn rôto (ωk = ω); (x, y, 0) gắn từ trường quay (ωk = ω0).",
        vars: [
          "Thành phần 2 trục (CT 5.33): isα = (2ia − ib − ic)/3 (= ia nếu đối xứng); isβ = (√3/3)(ib − ic)",
          "Thành phần thứ tự không: is0 = (ia + ib + ic)/3",
          "Hệ số tản từ (CT 5.53): σ = 1 − Lm² / (Ls·Lr)"
        ],
        tags: ["vectơ không gian", "Park", "Clarke", "dq", "hệ tọa độ"]
      },
      {
        id: "f5_10",
        name: "Luật điều chỉnh tần số – điện áp U/f (CT 5.54–5.58)",
        eq: `<span class="frac"><span class="num">U<sub>s</sub></span><span class="den">U<sub>sđm</sub></span></span> = (<span class="frac"><span class="num">ω<sub>0</sub></span><span class="den">ω<sub>0đm</sub></span></span>)<sup>1 + x/2</sup> = (<span class="frac"><span class="num">f<sub>s</sub></span><span class="den">f<sub>sđm</sub></span></span>)<sup>1 + x/2</sup>`,
        desc: "Dạng tương đối: us* = fs*^(1 + x/2). Đảm bảo khả năng quá tải mômen λM = Mth / M = const trong suốt dải điều chỉnh tốc độ (khi bỏ qua Rs).",
        vars: [
          "Mômen tới hạn (CT 5.54): Mth = K · (Us / ω0)² với K = Lm² / (2Ls²·Lrσ)",
          "x = 0 (tải hằng số): Us / fs = const (U ~ f)",
          "x = 2 (quạt gió, bơm li tâm): Us ~ fs²"
        ],
        tags: ["U/f", "tần số", "5.58", "quá tải mômen", "quạt gió"]
      },
      {
        id: "f5_11",
        name: "Biến tần nguồn áp 3 pha — sóng cơ bản & sóng hài (CT 5.60–5.63)",
        eq: `U<sup>1</sup><sub>abm</sub> = <span class="frac"><span class="num">2√3</span><span class="den">π</span></span> u<sub>d</sub> ≈ 1,103·u<sub>d</sub> &nbsp;|&nbsp; U<sup>1</sup><sub>ab</sub> = <span class="frac"><span class="num">√6</span><span class="den">π</span></span> u<sub>d</sub> ≈ 0,78·u<sub>d</sub> &nbsp;|&nbsp; U<sub>ab</sub> = <span class="frac"><span class="num">√6</span><span class="den">3</span></span> u<sub>d</sub> ≈ 0,816·u<sub>d</sub>`,
        desc: "Gồm 4 khối: nguồn 1 chiều NMC, mạch lọc F, nghịch lưu nguồn áp NL (6 van S1–S6 + 6 diode D1–D6) và ĐC KĐB. Góc dẫn mỗi van là 180°, các pha lệch nhau 120°, điện áp dây dạng xung 120°.",
        vars: [
          "Biên độ sóng hài bậc k (CT 5.63): U^k_abm = (2√3 / kπ) · ud",
          "Điều chỉnh áp nghịch lưu: đổi biên độ ud, đổi độ rộng xung, PWM 1 cực tính hoặc 2 cực tính (vừa chỉnh áp vừa \"sin\" hóa dòng/áp)"
        ],
        tags: ["biến tần", "nghịch lưu", "PWM", "sóng hài", "5.60", "5.61", "5.62"]
      }
    ],
    table: {
      title: "So sánh đổi nối số đôi cực ĐC KĐB 3 pha (p = 2 → p = 1)",
      headers: ["Cách đổi nối", "Tốc độ không tải ω0", "Độ trượt tới hạn sth", "Mômen tới hạn Mth", "Ứng dụng điển hình"],
      rows: [
        ["Δ → YY", "Tăng 2 lần (ω0 → 2ω0)", "Không đổi (sth,YY = sth,Δ)", "Giảm còn 2/3 (Mth,YY = 2/3·Mth,Δ)", "Công suất gần không đổi"],
        ["Y → YY", "Tăng 2 lần (ω0 → 2ω0)", "Không đổi (sth,YY = sth,Y)", "Tăng 2 lần (Mth,YY = 2·Mth,Y)", "Tải mômen gần không đổi"]
      ]
    }
  },
  {
    lesson: 6,
    title: "Bài 6: Chọn công suất động cơ điện",
    summary: "Phát nóng – nguội lạnh máy điện, 3 chế độ làm việc, chọn công suất động cơ và 4 phương pháp kiểm nghiệm (tổn thất TB, Iđt, Mđt, Pđt).",
    cards: [
      {
        id: "f6_1",
        name: "Cân bằng nhiệt, phát nóng & nguội lạnh",
        eq: `ΔP·dt = C·dϑ + A·Δϑ·dt &nbsp;&nbsp;|&nbsp;&nbsp; Δϑ = Δϑ<sub>bđ</sub> + (Δϑ<sub>ôđ</sub> − Δϑ<sub>bđ</sub>)(1 − e<sup>−t/τ</sup>)`,
        desc: "Điều kiện phát nóng: Δϑ ≤ Δϑcp (t°đc ≤ t°cp). Hằng số thời gian phát nóng τ = C / A; nhiệt sai ổn định Δϑôđ = ΔP / A. Khi nguội lạnh (Δϑôđ = 0): Δϑ = Δϑbđ·e^(−t/τ).",
        vars: [
          "ΔP = P1 − P2: tổn thất công suất (W)",
          "C: nhiệt dung (J/độ); A: hệ số tỏa nhiệt (W/độ)"
        ],
        note: "PDF tr.3–4 in nhầm số mũ −t/C (thiếu A) và in nguội lạnh là (1−e^(−t/τ)) thay vì e^(−t/τ).",
        tags: ["phát nóng", "nguội lạnh", "nhiệt sai", "tau"]
      },
      {
        id: "f6_2",
        name: "Hệ số đóng điện tương đối (ngắn hạn lặp lại)",
        eq: `ε% = <span class="frac"><span class="num">t<sub>lv</sub></span><span class="den">T<sub>ck</sub></span></span> · 100% = <span class="frac"><span class="num">t<sub>lv</sub></span><span class="den">t<sub>lv</sub> + t<sub>n</sub></span></span> · 100%`,
        desc: "Các cấp tiêu chuẩn: ε% = 15%, 25%, 40%, 60%. Hiệu chỉnh công suất khi ε%lv ≠ ε%đm: Pđm chọn = Plv · √(ε%lv / ε%đm chọn).",
        vars: ["Với tải biến đổi: ε%đt = (Σti / (Σti + Σti0)) · 100%"],
        note: "PDF tr.11 in nhầm mẫu số (6.17) thành tích Σti·Σti0.",
        tags: ["ε%", "đóng điện", "ngắn hạn lặp lại"]
      },
      {
        id: "f6_3",
        name: "Chọn công suất tải dài hạn & ngắn hạn",
        eq: `P<sub>tb</sub> = <span class="frac"><span class="num">ΣP<sub>i</sub>t<sub>i</sub></span><span class="den">Σt<sub>i</sub></span></span> &nbsp;&nbsp;|&nbsp;&nbsp; M<sub>lv</sub> = M<sub>đm</sub>√[<span class="frac"><span class="num">γ + 1</span><span class="den">1 − e<sup>−t<sub>lv</sub>/T</sup></span></span> − γ]`,
        desc: "Tải dài hạn không đổi: Pđm = (1 ÷ 1,3)·Pc. Tải dài hạn biến đổi: Pđm = (1 ÷ 1,3)·Ptb. Với tải ngắn hạn dùng ĐC dài hạn, γ = Kđm / Vđm (tỉ lệ tổn thất bất biến / biến đổi).",
        vars: [
          "ĐC ngắn hạn chuyên dụng: tchuẩn ∈ {15, 30, 60, 90} phút",
          "Đổi chu kỳ: ΔPđm ≥ [(1 − e^(−tlv/T)) / (1 − e^(−tch/T))]·ΔPlv"
        ],
        tags: ["dài hạn", "ngắn hạn", "gamma"]
      },
      {
        id: "f6_4",
        name: "Phương pháp tổn thất trung bình",
        eq: `ΔP<sub>tb</sub> = <span class="frac"><span class="num">ΣΔP<sub>i</sub>t<sub>i</sub></span><span class="den">αΣt<sub>k</sub> + βΣt<sub>0</sub> + Σt<sub>lv</sub></span></span> ≤ ΔP<sub>đmĐC</sub> = P<sub>đm</sub><span class="frac"><span class="num">1 − η<sub>đm</sub></span><span class="den">η<sub>đm</sub></span></span>`,
        desc: "Hệ số suy giảm làm mát khi có quạt gió tự làm mát: khởi động/hãm α = 0,75 (DC), 0,5 (AC); nghỉ β = 0,5 (DC), 0,25 (AC).",
        vars: ["tk: thời gian KĐ/hãm; t0: thời gian nghỉ; tlv: thời gian làm việc"],
        tags: ["tổn thất trung bình", "alpha", "beta", "kiểm nghiệm"]
      },
      {
        id: "f6_5",
        name: "Phương pháp đẳng trị: Iđt, Mđt, Pđt",
        eq: `I<sub>đt</sub> = √(<span class="frac"><span class="num">ΣI<sub>i</sub><sup>2</sup>t<sub>i</sub></span><span class="den">αΣt<sub>k</sub> + βΣt<sub>0</sub> + Σt<sub>lv</sub></span></span>) &nbsp;|&nbsp; M<sub>đt</sub> = √(<span class="frac"><span class="num">ΣM<sub>i</sub><sup>2</sup>t<sub>i</sub></span><span class="den">T<sub>ck</sub></span></span>) &nbsp;|&nbsp; P<sub>đt</sub> = √(<span class="frac"><span class="num">ΣP<sub>i</sub><sup>2</sup>t<sub>i</sub></span><span class="den">T<sub>ck</sub></span></span>)`,
        desc: "Kiểm nghiệm phát nóng: Iđt ≤ Iđm; Mđt ≤ Mđm; Pđt ≤ Pđm. Kiểm nghiệm quá tải: λm·Mđm ≥ Mcmax. Kiểm nghiệm khởi động: Mkđ ≥ Mc mở máy.",
        vars: [
          "Mđt áp dụng khi Φ = const (DC) hoặc gần tốc độ định mức (AC)",
          "Pđt áp dụng khi tốc độ ít thay đổi (P ~ M)"
        ],
        tags: ["đẳng trị", "Mđt", "Iđt", "Pđt", "quá tải"]
      },
      {
        id: "f6_6",
        name: "Truyền động có điều chỉnh tốc độ (D = ωmax/ωmin)",
        eq: `P<sub>đm</sub> = M<sub>max</sub>·ω<sub>max</sub> = D · P<sub>yc</sub>`,
        desc: "Áp dụng khi tải đòi hỏi P = const nhưng dùng động cơ có đặc tính điều chỉnh M = const (ví dụ ĐC1C điều chỉnh điện áp phần ứng).",
        vars: ["Tải P = const: Mmax = Pđm / ωmin; Tải M = const: Pmax = Mđm·ωmax"],
        tags: ["điều chỉnh tốc độ", "D"]
      }
    ]
  },
  {
    lesson: 7,
    title: "Bài 7: Thực hành biến tần Siemens MM440",
    summary: "Các phím chức năng bàn phím BOP, bảng thông số cài đặt P0003/P0004/P0300–P0311/P0700–P0706/P1000 và 3 phương pháp điều khiển.",
    cards: [
      {
        id: "f7_1",
        name: "Quy đổi tốc độ & mômen trong bảng đo thực hành",
        eq: `ω = <span class="frac"><span class="num">2πn</span><span class="den">60</span></span> = 0,105·n &nbsp;&nbsp;|&nbsp;&nbsp; M = <span class="frac"><span class="num">A<sub>2</sub> · V<sub>2</sub></span><span class="den">ω</span></span>`,
        desc: "Bảng kết quả thực hành Bài 3 (điều chỉnh tương tự bằng biến trở DC SET). A2, V2 đo dòng và áp phần ứng máy phát tải G1.",
        vars: ["n: tốc độ đo (rpm); ω: tốc độ góc (rad/s)"],
        tags: ["MM440", "thực hành", "mômen"]
      },
      {
        id: "f7_2",
        name: "Cấu hình 3 phương pháp điều khiển MM440",
        eq: `BOP: P0700=1, P1000=1 &nbsp;|&nbsp; Số (DIN): P0700=2, P1000=3 &nbsp;|&nbsp; Tương tự (DC SET): P0700=2, P1000=2`,
        desc: "Bắt đầu cài đặt động cơ: P0010=1 → P0100=0 (50Hz) → P0300=1 (KĐB) → P0304=380V → P0305 (I), P0307 (P), P0308 (cosφ), P0310 (f), P0311 (n) → lưu P3900=1 → trả P0004=0, P0010=0.",
        vars: ["P0003: 0=NSD, 1=Chuẩn, 2=Mở rộng, 3=Chuyên gia, 4=Phục vụ"],
        tags: ["P0700", "P1000", "P0010", "P0304", "BOP"]
      }
    ],
    table: {
      title: "Gán chân đầu vào số (DIN1–DIN6) và phím BOP trên MM440",
      headers: ["Thông số / Phím", "Giá trị / Ký hiệu", "Chức năng"],
      rows: [
        ["P0701 (DIN1 - chân 5)", "1", "ON/OFF (1 = chạy, 0 = dừng)"],
        ["P0702 (DIN2 - chân 6)", "12", "Đảo chiều quay (0 = thuận, 1 = ngược)"],
        ["P0703 (DIN3)", "9", "Xác nhận lỗi / báo lỗi động cơ"],
        ["P0704–P0706 (DIN4–6)", "15", "Chọn tần số cố định (P1004–P1006, ≤ P1082)"],
        ["Phím Fn (số 8)", "Nhấn ~2s khi chạy", "Xem DC link, dòng A, tần số Hz, thế ra V"],
        ["Phím Jog (số 4)", "Giữ để chạy thử", "Chạy ở tần số jog; nhả ra thì dừng"]
      ]
    }
  },
  {
    lesson: 8,
    title: "Bài 8: Thực hành hệ truyền động Thyristor – động cơ",
    summary: "Đấu nối module PEC-502, cầu 1 pha điều khiển hoàn toàn và bán điều khiển; đo điện áp DC đầu vào động cơ.",
    cards: [
      {
        id: "f8_1",
        name: "Sơ đồ đấu nối điều khiển PEC-502 & mạch cầu",
        eq: `PEC-502: ±12VDC + GND (PE-500PS) &nbsp;|&nbsp; Đồng bộ: X–Y = ~24VAC &nbsp;|&nbsp; Vref<sub>o</sub> ↔ Vref<sub>i</sub>`,
        desc: "Bài 1 (Cầu hoàn toàn, 4 SCR): OUT1→SCR1, OUT3→SCR2, OUT2→SCR4, OUT4→SCR3. Bài 2 (Bán điều khiển): D1, D2 (PE-512) + SCR1, SCR2 (PE-513), chỉ nối OUT1→SCR1 và OUT3→SCR2.",
        vars: [
          "Cấp nguồn 24VAC cho cầu đúng thứ tự X–Y như PEC-502",
          "Đổi góc điều khiển α bằng biến trở P3; đo áp DC hai đầu động cơ"
        ],
        note: "Bài 8.pdf không ghi công thức tường minh tính α từ điện áp đo (chỉ yêu cầu lập bảng và tính α).",
        tags: ["PEC-502", "SCR", "thyristor", "thực hành"]
      }
    ],
    table: {
      title: "So sánh nhanh 2 bài thí nghiệm trong Bài 8",
      headers: ["Nội dung", "Bài 1: Cầu hoàn toàn", "Bài 2: Cầu bán điều khiển"],
      rows: [
        ["Van công suất", "SCR1–SCR2 (PE-513/1), SCR3–SCR4 (PE-513/2)", "D1, D2 (PE-512) + SCR1, SCR2 (PE-513)"],
        ["Ngõ ra PEC-502 dùng", "OUT1, OUT2, OUT3, OUT4", "OUT1 (SCR1), OUT3 (SCR2)"],
        ["Thay đổi điện áp", "Vặn biến trở P3", "Vặn biến trở P3"]
      ]
    }
  },
  {
    lesson: 9,
    title: "Bài 9: Thực hành hệ F-Đ và xung áp – động cơ DC",
    summary: "Quy trình vận hành bộ F-Đ (PS-300, PS-100, DC-801, MI-605) và bộ băm xung 4 góc phần tư FOUR-QUADRANTS DC CHOPPER.",
    cards: [
      {
        id: "f9_1",
        name: "Công thức đo & đặc tính tổn hao hệ F-Đ",
        eq: `ω = <span class="frac"><span class="num">2πn</span><span class="den">60</span></span> = 0,105·n &nbsp;&nbsp;|&nbsp;&nbsp; ω<sub>th</sub> = f(I<sub>A1</sub>) = f(M/K)`,
        desc: "Thứ tự đóng điện: AUX POWER (PS-100) → MAIN POWER (PS-300) → nhấn START/ON đóng K1. Thiết lập không tải: DC CONTROL ở DC3, K3 ở 1, SET VALUE ở MIN, DC1 cực đại (phải), DC2 về 0 (trái).",
        vars: [
          "A1, V1 (INPUT 1&2): phần ứng máy phát G1 – động cơ M2",
          "A2, V2 (INPUT 3&4): phần ứng máy phát tải G2 – trở R1"
        ],
        tags: ["F-Đ", "MI-605", "DC3", "thực hành"]
      },
      {
        id: "f9_2",
        name: "Xung áp 4 góc phần tư (DC CHOPPER)",
        eq: `Chạy thuận: Q1–Q2 ON &nbsp;&nbsp;|&nbsp;&nbsp; Đảo chiều: Q3–Q4 ON &nbsp;&nbsp;|&nbsp;&nbsp; Điều chỉnh tốc độ: PWM Adj.`,
        desc: "Đấu nối: ±12VDC input ↔ ±Uin (qua cầu chì FUSE 2A), ±Upwm output ↔ chân đỏ/đen Upwm input, động cơ DC ↔ +/− của LOAD. Đo áp đầu vào để xác định độ rộng xung.",
        vars: ["Bộ phản hồi DC CONTROL: CURRENT / VOLTAGE / SPEED FEEDBACK"],
        tags: ["chopper", "PWM", "Q1-Q2", "Q3-Q4"]
      }
    ]
  }
];
