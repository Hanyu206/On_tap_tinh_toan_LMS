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
    },
    extraNote: "4 góc phần tư [M, ω]: Góc I (M>0, ω>0) & III (M<0, ω<0) là trạng thái ĐỘNG CƠ (M·ω > 0); Góc II (M<0, ω>0) & IV (M>0, ω<0) là trạng thái MÁY PHÁT (M·ω < 0). (Giáo trình tr.10 chữ gõ nhầm IV/V, đúng theo hình vẽ)."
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
    summary: "Tổng hợp từ bộ câu hỏi ôn tập Bài 5 (json/bai5.json) do file bài 5.pdf hiện đang trùng nội dung với Bài 6.pdf.",
    cards: [
      {
        id: "f5_1",
        name: "Hệ truyền động xung áp – động cơ một chiều",
        eq: `U<sub>tb</sub> = γ · U &nbsp;&nbsp;|&nbsp;&nbsp; γ = <span class="frac"><span class="num">t<sub>đ</sub></span><span class="den">T<sub>ck</sub></span></span> ∈ [0; 1] &nbsp;&nbsp;|&nbsp;&nbsp; ω = <span class="frac"><span class="num">γU</span><span class="den">KΦ<sub>đm</sub></span></span> − <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">(KΦ<sub>đm</sub>)<sup>2</sup></span></span> M`,
        desc: "Đặc tính cơ là các đường thẳng song song chỉ đúng ở chế độ dòng liên tục. Van điều khiển không tiếp điểm (GTO, IGBT, Thyristor — không dùng Diode làm khóa điều khiển).",
        vars: [
          "γ: độ rộng xung điện áp (tđ / Tck = tđ / (tđ + tn))",
          "ω0 = γU / (KΦđm): tốc độ không tải lý tưởng"
        ],
        note: "File bài 5.pdf hiện trùng SHA-256 với Bài 6.pdf; phần công thức này được đối chiếu từ bộ câu hỏi json/bai5.json.",
        tags: ["xung áp", "gamma", "PWM", "chopper"]
      },
      {
        id: "f5_2",
        name: "Điều chỉnh điện trở mạch rôto bằng xung áp",
        eq: `R<sub>tđ</sub> = γ · R<sub>0</sub> = <span class="frac"><span class="num">t<sub>đ</sub></span><span class="den">t<sub>đ</sub> + t<sub>n</sub></span></span> R<sub>0</sub> = <span class="frac"><span class="num">t<sub>đ</sub></span><span class="den">T</span></span> R<sub>0</sub>`,
        desc: "Khi khóa T1 dẫn (đóng tắt điện trở R0), điện trở tương đương mạch rôto bằng 0; thay đổi thời gian đóng tđ và ngắt tn giúp điều chỉnh trơn giá trị điện trở rôto.",
        vars: ["R0: điện trở phụ mạch một chiều sau chỉnh lưu rôto"],
        tags: ["rôto", "điều chỉnh trơn", "xung áp"]
      },
      {
        id: "f5_3",
        name: "Các phương pháp điều chỉnh tốc độ ĐC KĐB 3 pha",
        eq: `ω<sub>1</sub> = <span class="frac"><span class="num">2πf</span><span class="den">p</span></span>`,
        desc: "5 phương pháp chính: (1) Đổi điện áp (dùng 2 thyristor mắc song song ngược hoặc triac mỗi pha), (2) Đổi điện trở mạch rôto, (3) Đổi công suất trượt (nối tầng van), (4) Đổi số đôi cực p (phổ biến 2 cấp tốc độ), (5) Đổi tần số f (biến tần, lệch pha 120°).",
        vars: ["KHÔNG có phương pháp điều chỉnh từ thông riêng cho ĐC KĐB 3 pha"],
        tags: ["KĐB", "biến tần", "triac", "số đôi cực"]
      }
    ]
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
