// Đề cương ôn tập cuối học kỳ I — Lớp 11 (9 môn)
// Đã kiểm chứng đáp án từng câu & tích hợp đồ thị minh họa.
window.OUTLINE_11_SUBJECTS = [
  {
    "id": "ck1-toan-11",
    "subject": "Toán học",
    "shortName": "Toán 11",
    "icon": "sigma",
    "color": "violet",
    "status": "ready",
    "school": "THPT Số 2 Trần Cao Vân · 2026–2027",
    "title": "Đề cương Ôn tập Cuối HK I — Toán 11 (Chính thức)",
    "summary": "60 câu Phần I · 10 câu Phần II Đ/S · 20 câu Phần III Trả lời ngắn (+ 15 câu Phần IV Tự luận riêng)",
    "duration": 90,
    "questions": [
      {
        "id": "dc-toan11-q1",
        "origNum": 1,
        "part": 1,
        "chapter": "Chương I - Bài 1. Giá trị lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đổi số đo góc $108^\\circ$ sang đơn vị radian ta được kết quả là:",
        "hints": [
          "Áp dụng công thức đổi độ sang radian: $\\alpha_{\\text{rad}} = \\alpha^\\circ \\cdot \\frac{\\pi}{180^\\circ}$."
        ],
        "options": [
          {
            "id": "dc-toan11-q1-o1",
            "origLetter": "A",
            "text": "$\\frac{5\\pi}{3}$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\frac{5\\pi}{3} = 300^\\circ$."
          },
          {
            "id": "dc-toan11-q1-o2",
            "origLetter": "B",
            "text": "$\\frac{3\\pi}{5}$.",
            "isCorrect": true,
            "rationale": "Đúng vì $108 \\cdot \\frac{\\pi}{180} = \\frac{3\\pi}{5}$."
          },
          {
            "id": "dc-toan11-q1-o3",
            "origLetter": "C",
            "text": "$\\frac{2\\pi}{5}$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\frac{2\\pi}{5} = 72^\\circ$."
          },
          {
            "id": "dc-toan11-q1-o4",
            "origLetter": "D",
            "text": "$\\frac{3\\pi}{10}$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\frac{3\\pi}{10} = 54^\\circ$."
          }
        ],
        "steps": [
          "Bước 1: Ta có $108^\\circ = 108 \\cdot \\frac{\\pi}{180} = \\frac{3\\pi}{5}$ (rút gọn cả tử và mẫu cho $36$)."
        ]
      },
      {
        "id": "dc-toan11-q2",
        "origNum": 2,
        "part": 1,
        "chapter": "Chương I - Bài 1. Giá trị lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đổi số đo của góc lượng giác $\\alpha = \\frac{5\\pi}{6}$ sang đơn vị độ ta được:",
        "hints": [
          "Thay $\\pi = 180^\\circ$ vào biểu thức $\\frac{5\\pi}{6}$."
        ],
        "options": [
          {
            "id": "dc-toan11-q2-o1",
            "origLetter": "A",
            "text": "$120^\\circ$.",
            "isCorrect": false,
            "rationale": "Sai vì $120^\\circ = \\frac{2\\pi}{3}$."
          },
          {
            "id": "dc-toan11-q2-o2",
            "origLetter": "B",
            "text": "$210^\\circ$.",
            "isCorrect": false,
            "rationale": "Sai vì $210^\\circ = \\frac{7\\pi}{6}$."
          },
          {
            "id": "dc-toan11-q2-o3",
            "origLetter": "C",
            "text": "$150^\\circ$.",
            "isCorrect": true,
            "rationale": "Đúng vì $\\frac{5 \\cdot 180^\\circ}{6} = 150^\\circ$."
          },
          {
            "id": "dc-toan11-q2-o4",
            "origLetter": "D",
            "text": "$135^\\circ$.",
            "isCorrect": false,
            "rationale": "Sai vì $135^\\circ = \\frac{3\\pi}{4}$."
          }
        ],
        "steps": [
          "Bước 1: $\\frac{5\\pi}{6} = \\frac{5 \\cdot 180^\\circ}{6} = 5 \\cdot 30^\\circ = 150^\\circ$."
        ]
      },
      {
        "id": "dc-toan11-q3",
        "origNum": 3,
        "part": 1,
        "chapter": "Chương I - Bài 1. Giá trị lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho góc lượng giác $\\alpha$ có số đo bằng $\\frac{3\\pi}{4}$. Điểm biểu diễn của góc $\\alpha$ trên đường tròn lượng giác thuộc góc phần tư thứ mấy?",
        "hints": [
          "So sánh $\\frac{3\\pi}{4}$ với các mốc $\\frac{\\pi}{2}$ và $\\pi$ (hoặc đổi ra độ: $135^\\circ$)."
        ],
        "options": [
          {
            "id": "dc-toan11-q3-o1",
            "origLetter": "A",
            "text": "Thứ II.",
            "isCorrect": true,
            "rationale": "Đúng vì $\\frac{\\pi}{2} < \\frac{3\\pi}{4} < \\pi$."
          },
          {
            "id": "dc-toan11-q3-o2",
            "origLetter": "B",
            "text": "Thứ I.",
            "isCorrect": false,
            "rationale": "Sai vì góc phần tư I là $(0; \\frac{\\pi}{2})$."
          },
          {
            "id": "dc-toan11-q3-o3",
            "origLetter": "C",
            "text": "Thứ III.",
            "isCorrect": false,
            "rationale": "Sai vì góc phần tư III là $(\\pi; \\frac{3\\pi}{2})$."
          },
          {
            "id": "dc-toan11-q3-o4",
            "origLetter": "D",
            "text": "Thứ IV.",
            "isCorrect": false,
            "rationale": "Sai vì góc phần tư IV là $(\\frac{3\\pi}{2}; 2\\pi)$."
          }
        ],
        "steps": [
          "Bước 1: Vì $\\frac{\\pi}{2} < \\frac{3\\pi}{4} < \\pi$ (tức $90^\\circ < 135^\\circ < 180^\\circ$) nên điểm biểu diễn thuộc góc phần tư thứ II."
        ]
      },
      {
        "id": "dc-toan11-q4",
        "origNum": 4,
        "part": 1,
        "chapter": "Chương I - Bài 1. Giá trị lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho ba tia chung gốc $Ou, Ov, Ow$. Khẳng định nào sau đây diễn tả đúng hệ thức Chasles cho các góc lượng giác?",
        "hints": [
          "Nhớ quy tắc nối đuôi tia $Ov$ và bắt buộc phải có số hạng $+ k2\\pi\\ (k \\in \\mathbb{Z})$."
        ],
        "options": [
          {
            "id": "dc-toan11-q4-o1",
            "origLetter": "A",
            "text": "$(Ou, Ov) + (Ov, Ow) = (Ou, Ow)$.",
            "isCorrect": false,
            "rationale": "Sai vì thiếu $+ k2\\pi\\ (k \\in \\mathbb{Z})$."
          },
          {
            "id": "dc-toan11-q4-o2",
            "origLetter": "B",
            "text": "$(Ou, Ov) - (Ov, Ow) = (Ou, Ow) + k2\\pi\\ (k \\in \\mathbb{Z})$.",
            "isCorrect": false,
            "rationale": "Sai dấu trừ giữa hai góc."
          },
          {
            "id": "dc-toan11-q4-o3",
            "origLetter": "C",
            "text": "$(Ou, Ow) + (Ov, Ow) = (Ou, Ov) + k2\\pi\\ (k \\in \\mathbb{Z})$.",
            "isCorrect": false,
            "rationale": "Sai thứ tự nối tia."
          },
          {
            "id": "dc-toan11-q4-o4",
            "origLetter": "D",
            "text": "$(Ou, Ov) + (Ov, Ow) = (Ou, Ow) + k2\\pi\\ (k \\in \\mathbb{Z})$.",
            "isCorrect": true,
            "rationale": "Đúng chuẩn hệ thức Chasles."
          }
        ],
        "steps": [
          "Bước 1: Theo hệ thức Chasles: với ba tia $Ou, Ov, Ow$ bất kì, ta luôn có $(Ou, Ov) + (Ov, Ow) = (Ou, Ow) + k2\\pi\\ (k \\in \\mathbb{Z})$."
        ]
      },
      {
        "id": "dc-toan11-q5",
        "origNum": 5,
        "part": 1,
        "chapter": "Chương I - Bài 1. Giá trị lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho góc lượng giác $\\alpha$ thỏa mãn $\\frac{\\pi}{2} < \\alpha < \\pi$. Khẳng định nào sau đây là khẳng định đúng?",
        "hints": [
          "Ở góc phần tư thứ II ($\\frac{\\pi}{2} < \\alpha < \\pi$), tung độ dương ($\\sin\\alpha > 0$) và hoành độ âm ($\\cos\\alpha < 0$)."
        ],
        "options": [
          {
            "id": "dc-toan11-q5-o1",
            "origLetter": "A",
            "text": "$\\cos\\alpha > 0$.",
            "isCorrect": false,
            "rationale": "Sai vì ở góc phần tư II thì $\\cos\\alpha < 0$."
          },
          {
            "id": "dc-toan11-q5-o2",
            "origLetter": "B",
            "text": "$\\sin\\alpha > 0$.",
            "isCorrect": true,
            "rationale": "Đúng vì ở góc phần tư II thì $\\sin\\alpha > 0$."
          },
          {
            "id": "dc-toan11-q5-o3",
            "origLetter": "C",
            "text": "$\\tan\\alpha > 0$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} < 0$."
          },
          {
            "id": "dc-toan11-q5-o4",
            "origLetter": "D",
            "text": "$\\cot\\alpha > 0$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\cot\\alpha < 0$."
          }
        ],
        "steps": [
          "Bước 1: Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên điểm biểu diễn thuộc góc phần tư thứ II.",
          "Bước 2: Do đó $\\sin\\alpha > 0$, $\\cos\\alpha < 0$, $\\tan\\alpha < 0$, $\\cot\\alpha < 0$."
        ]
      },
      {
        "id": "dc-toan11-q6",
        "origNum": 6,
        "part": 1,
        "chapter": "Chương I - Bài 2. Công thức lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khẳng định nào sau đây là khẳng định đúng về công thức cộng của hàm cosin?",
        "hints": [
          "Mẹo nhớ: \"Cos thì cos cos sin sin, dấu trừ đổi thành dấu cộng\"."
        ],
        "options": [
          {
            "id": "dc-toan11-q6-o1",
            "origLetter": "A",
            "text": "$\\cos(a - b) = \\cos a\\cos b - \\sin a\\sin b$.",
            "isCorrect": false,
            "rationale": "Sai dấu (đây là công thức của $\\cos(a + b)$)."
          },
          {
            "id": "dc-toan11-q6-o2",
            "origLetter": "B",
            "text": "$\\cos(a - b) = \\sin a\\cos b + \\cos a\\sin b$.",
            "isCorrect": false,
            "rationale": "Sai (đây là công thức của $\\sin(a + b)$)."
          },
          {
            "id": "dc-toan11-q6-o3",
            "origLetter": "C",
            "text": "$\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$.",
            "isCorrect": true,
            "rationale": "Đúng chuẩn công thức cộng cosin."
          },
          {
            "id": "dc-toan11-q6-o4",
            "origLetter": "D",
            "text": "$\\cos(a - b) = \\sin a\\cos b - \\cos a\\sin b$.",
            "isCorrect": false,
            "rationale": "Sai (đây là công thức của $\\sin(a - b)$)."
          }
        ],
        "steps": [
          "Bước 1: Công thức cộng của hàm cosin là $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$."
        ]
      },
      {
        "id": "dc-toan11-q7",
        "origNum": 7,
        "part": 1,
        "chapter": "Chương I - Bài 2. Công thức lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Với mọi góc lượng giác $a$ và $b$, khẳng định nào sau đây là đúng?",
        "hints": [
          "Mẹo nhớ: \"Sin thì sin cos cos sin, giữ nguyên dấu\"."
        ],
        "options": [
          {
            "id": "dc-toan11-q7-o1",
            "origLetter": "A",
            "text": "$\\sin(a + b) = \\sin a\\sin b + \\cos a\\cos b$.",
            "isCorrect": false,
            "rationale": "Sai (đây là $\\cos(a - b)$)."
          },
          {
            "id": "dc-toan11-q7-o2",
            "origLetter": "B",
            "text": "$\\sin(a + b) = \\sin a\\cos b - \\cos a\\sin b$.",
            "isCorrect": false,
            "rationale": "Sai dấu (đây là $\\sin(a - b)$)."
          },
          {
            "id": "dc-toan11-q7-o3",
            "origLetter": "C",
            "text": "$\\sin(a + b) = \\cos a\\cos b - \\sin a\\sin b$.",
            "isCorrect": false,
            "rationale": "Sai (đây là $\\cos(a + b)$)."
          },
          {
            "id": "dc-toan11-q7-o4",
            "origLetter": "D",
            "text": "$\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$.",
            "isCorrect": true,
            "rationale": "Đúng chuẩn công thức $\\sin(a + b)$."
          }
        ],
        "steps": [
          "Bước 1: Công thức cộng của hàm sin: $\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$."
        ]
      },
      {
        "id": "dc-toan11-q8",
        "origNum": 8,
        "part": 1,
        "chapter": "Chương I - Bài 2. Công thức lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khẳng định nào sau đây là đúng về công thức nhân đôi của hàm cosin?",
        "hints": [
          "Nhớ 3 dạng của $\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$."
        ],
        "options": [
          {
            "id": "dc-toan11-q8-o1",
            "origLetter": "A",
            "text": "$\\cos 2a = 2\\sin^2 a - 1$.",
            "isCorrect": false,
            "rationale": "Sai dấu (bằng $-\\cos 2a$)."
          },
          {
            "id": "dc-toan11-q8-o2",
            "origLetter": "B",
            "text": "$\\cos 2a = 1 - 2\\sin^2 a$.",
            "isCorrect": true,
            "rationale": "Đúng chuẩn công thức nhân đôi cosin."
          },
          {
            "id": "dc-toan11-q8-o3",
            "origLetter": "C",
            "text": "$\\cos 2a = \\cos^2 a + \\sin^2 a$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\cos^2 a + \\sin^2 a = 1$."
          },
          {
            "id": "dc-toan11-q8-o4",
            "origLetter": "D",
            "text": "$\\cos 2a = 2\\cos a$.",
            "isCorrect": false,
            "rationale": "Sai vì không thể đưa hệ số $2$ ra ngoài hàm $\\cos$."
          }
        ],
        "steps": [
          "Bước 1: $\\cos 2a = \\cos^2 a - \\sin^2 a = (1 - \\sin^2 a) - \\sin^2 a = 1 - 2\\sin^2 a$."
        ]
      },
      {
        "id": "dc-toan11-q9",
        "origNum": 9,
        "part": 1,
        "chapter": "Chương I - Bài 2. Công thức lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Với mọi góc lượng giác $a$, khẳng định nào sau đây là đúng về công thức nhân đôi của hàm sin?",
        "hints": [
          "Áp dụng $\\sin(a + a) = \\sin a\\cos a + \\cos a\\sin a$."
        ],
        "options": [
          {
            "id": "dc-toan11-q9-o1",
            "origLetter": "A",
            "text": "$\\sin 2a = 2\\sin a\\cos a$.",
            "isCorrect": true,
            "rationale": "Đúng chuẩn công thức nhân đôi hàm sin."
          },
          {
            "id": "dc-toan11-q9-o2",
            "origLetter": "B",
            "text": "$\\sin 2a = \\sin a\\cos a$.",
            "isCorrect": false,
            "rationale": "Sai vì thiếu hệ số $2$."
          },
          {
            "id": "dc-toan11-q9-o3",
            "origLetter": "C",
            "text": "$\\sin 2a = 2\\sin a$.",
            "isCorrect": false,
            "rationale": "Sai vì thiếu thừa số $\\cos a$."
          },
          {
            "id": "dc-toan11-q9-o4",
            "origLetter": "D",
            "text": "$\\sin 2a = \\cos^2 a - \\sin^2 a$.",
            "isCorrect": false,
            "rationale": "Sai vì đây là công thức của $\\cos 2a$."
          }
        ],
        "steps": [
          "Bước 1: Ta có $\\sin 2a = 2\\sin a\\cos a$."
        ]
      },
      {
        "id": "dc-toan11-q10",
        "origNum": 10,
        "part": 1,
        "chapter": "Chương I - Bài 2. Công thức lượng giác",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khẳng định nào sau đây là đúng về công thức biến đổi tích thành tổng?",
        "hints": [
          "Cộng hai vế công thức $\\cos(a - b)$ và $\\cos(a + b)$ rồi chia cho $2$."
        ],
        "options": [
          {
            "id": "dc-toan11-q10-o1",
            "origLetter": "A",
            "text": "$\\cos a\\cos b = \\frac{1}{2}[\\cos(a - b) - \\cos(a + b)]$.",
            "isCorrect": false,
            "rationale": "Sai vì vế phải bằng $\\sin a\\sin b$."
          },
          {
            "id": "dc-toan11-q10-o2",
            "origLetter": "B",
            "text": "$\\sin a\\sin b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)]$.",
            "isCorrect": false,
            "rationale": "Sai vì vế phải bằng $\\cos a\\cos b$."
          },
          {
            "id": "dc-toan11-q10-o3",
            "origLetter": "C",
            "text": "$\\cos a\\cos b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)]$.",
            "isCorrect": true,
            "rationale": "Đúng chuẩn công thức tích thành tổng."
          },
          {
            "id": "dc-toan11-q10-o4",
            "origLetter": "D",
            "text": "$\\sin a\\cos b = \\frac{1}{2}[\\cos(a + b) + \\cos(a - b)]$.",
            "isCorrect": false,
            "rationale": "Sai vì $\\sin a\\cos b = \\frac{1}{2}[\\sin(a + b) + \\sin(a - b)]$."
          }
        ],
        "steps": [
          "Bước 1: $\\cos(a - b) + \\cos(a + b) = 2\\cos a\\cos b \\Rightarrow \\cos a\\cos b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)]$."
        ]
      },
      {
        "id": "dc-toan11-q11",
        "origNum": 11,
        "part": 1,
        "chapter": "Chương I - Bài 3. Hàm số lượng giác và đồ thị",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong các hàm số lượng giác sau đây, hàm số nào là một hàm số chẵn?",
        "hints": [
          "Trong 4 hàm số lượng giác cơ bản, chỉ duy nhất hàm $y = \\cos x$ là hàm số chẵn ($\\cos(-x) = \\cos x$)."
        ],
        "options": [
          {
            "id": "dc-toan11-q11-o1",
            "origLetter": "A",
            "text": "$y = \\sin x$.",
            "isCorrect": false,
            "rationale": "Sai vì $y = \\sin x$ là hàm lẻ."
          },
          {
            "id": "dc-toan11-q11-o2",
            "origLetter": "B",
            "text": "$y = \\tan x$.",
            "isCorrect": false,
            "rationale": "Sai vì $y = \\tan x$ là hàm lẻ."
          },
          {
            "id": "dc-toan11-q11-o3",
            "origLetter": "C",
            "text": "$y = \\cot x$.",
            "isCorrect": false,
            "rationale": "Sai vì $y = \\cot x$ là hàm lẻ."
          },
          {
            "id": "dc-toan11-q11-o4",
            "origLetter": "D",
            "text": "$y = \\cos x$.",
            "isCorrect": true,
            "rationale": "Đúng vì $\\cos(-x) = \\cos x$."
          }
        ],
        "steps": [
          "Bước 1: Kiểm tra $\\cos(-x) = \\cos x$ với mọi $x \\in \\mathbb{R}$, nên $y = \\cos x$ là hàm số chẵn.",
          "Bước 2: Ba hàm $\\sin x, \\tan x, \\cot x$ đều là hàm số lẻ."
        ]
      },
      {
        "id": "dc-toan11-q12",
        "origNum": 12,
        "part": 1,
        "chapter": "Chương I - Bài 3. Hàm số lượng giác và đồ thị",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong các hàm số sau đây, hàm số nào là một hàm số lẻ?",
        "hints": [
          "Hàm số lẻ thỏa mãn $f(-x) = -f(x)$ với mọi $x$ thuộc tập xác định."
        ],
        "options": [
          {
            "id": "dc-toan11-q12-o1",
            "origLetter": "A",
            "text": "$y = \\sin x$.",
            "isCorrect": true,
            "rationale": "Đúng vì $\\sin(-x) = -\\sin x$."
          },
          {
            "id": "dc-toan11-q12-o2",
            "origLetter": "B",
            "text": "$y = \\cos x$.",
            "isCorrect": false,
            "rationale": "Sai vì là hàm chẵn."
          },
          {
            "id": "dc-toan11-q12-o3",
            "origLetter": "C",
            "text": "$y = \\cos 2x$.",
            "isCorrect": false,
            "rationale": "Sai vì là hàm chẵn."
          },
          {
            "id": "dc-toan11-q12-o4",
            "origLetter": "D",
            "text": "$y = \\cos^2 x$.",
            "isCorrect": false,
            "rationale": "Sai vì là hàm chẵn."
          }
        ],
        "steps": [
          "Bước 1: Với $f(x) = \\sin x$, ta có $f(-x) = \\sin(-x) = -\\sin x = -f(x)$ nên đây là hàm số lẻ.",
          "Bước 2: Các hàm $\\cos x, \\cos 2x, \\cos^2 x$ đều là hàm số chẵn."
        ]
      },
      {
        "id": "dc-toan11-q13",
        "origNum": 13,
        "part": 1,
        "chapter": "Chương I - Bài 3. Hàm số lượng giác và đồ thị",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Chu kỳ tuần hoàn cơ bản của hàm số $y = \\sin x$ là:",
        "hints": [
          "Hai hàm $y = \\sin x$ và $y = \\cos x$ tuần hoàn với chu kì $2\\pi$."
        ],
        "options": [
          {
            "id": "dc-toan11-q13-o1",
            "origLetter": "A",
            "text": "$\\pi$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q13-o2",
            "origLetter": "B",
            "text": "$\\frac{\\pi}{2}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q13-o3",
            "origLetter": "C",
            "text": "$2\\pi$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q13-o4",
            "origLetter": "D",
            "text": "$4\\pi$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Hàm số $y = \\sin x$ tuần hoàn với chu kì cơ bản $T = 2\\pi$."
        ]
      },
      {
        "id": "dc-toan11-q14",
        "origNum": 14,
        "part": 1,
        "chapter": "Chương I - Bài 3. Hàm số lượng giác và đồ thị",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Chu kỳ tuần hoàn của hàm số $y = \\tan x$ là:",
        "hints": [
          "Hai hàm $y = \\tan x$ và $y = \\cot x$ tuần hoàn với chu kì $\\pi$."
        ],
        "options": [
          {
            "id": "dc-toan11-q14-o1",
            "origLetter": "A",
            "text": "$2\\pi$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q14-o2",
            "origLetter": "B",
            "text": "$\\pi$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q14-o3",
            "origLetter": "C",
            "text": "$\\frac{\\pi}{2}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q14-o4",
            "origLetter": "D",
            "text": "$3\\pi$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Hàm số $y = \\tan x$ tuần hoàn với chu kì $T = \\pi$."
        ]
      },
      {
        "id": "dc-toan11-q15",
        "origNum": 15,
        "part": 1,
        "chapter": "Chương I - Bài 3. Hàm số lượng giác và đồ thị",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tập xác định của hàm số $y = \\tan x$ là:",
        "hints": [
          "Hàm số $y = \\tan x = \\frac{\\sin x}{\\cos x}$ xác định khi $\\cos x \\neq 0$."
        ],
        "options": [
          {
            "id": "dc-toan11-q15-o1",
            "origLetter": "A",
            "text": "$D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q15-o2",
            "origLetter": "B",
            "text": "$D = \\mathbb{R}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q15-o3",
            "origLetter": "C",
            "text": "$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k2\\pi, k \\in \\mathbb{Z}\\right\\}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q15-o4",
            "origLetter": "D",
            "text": "$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: Điều kiện xác định: $\\cos x \\neq 0 \\Leftrightarrow x \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.",
          "Bước 2: Vậy $D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$."
        ]
      },
      {
        "id": "dc-toan11-q16",
        "origNum": 16,
        "part": 1,
        "chapter": "Chương II - Bài 5, 6. Dãy số & Cấp số cộng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và công sai $d = 4$. Giá trị của số hạng thứ hai $u_2$ bằng:",
        "hints": [
          "Áp dụng $u_2 = u_1 + d$."
        ],
        "options": [
          {
            "id": "dc-toan11-q16-o1",
            "origLetter": "A",
            "text": "$7$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q16-o2",
            "origLetter": "B",
            "text": "$12$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q16-o3",
            "origLetter": "C",
            "text": "$-1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q16-o4",
            "origLetter": "D",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $u_2 = u_1 + d = 3 + 4 = 7$."
        ]
      },
      {
        "id": "dc-toan11-q17",
        "origNum": 17,
        "part": 1,
        "chapter": "Chương II - Bài 5, 6. Dãy số & Cấp số cộng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong các dãy số sau đây, dãy số nào là một dãy số tăng?",
        "hints": [
          "Dãy số tăng thỏa mãn $u_{n+1} - u_n > 0$ với mọi $n \\in \\mathbb{N}^*$."
        ],
        "options": [
          {
            "id": "dc-toan11-q17-o1",
            "origLetter": "A",
            "text": "$u_n = \\frac{1}{n}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q17-o2",
            "origLetter": "B",
            "text": "$u_n = 2n + 1$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q17-o3",
            "origLetter": "C",
            "text": "$u_n = (-1)^n$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q17-o4",
            "origLetter": "D",
            "text": "$u_n = 5 - 3n$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Xét $u_n = 2n + 1$: $u_{n+1} - u_n = [2(n+1) + 1] - (2n + 1) = 2 > 0$, nên đây là dãy số tăng.",
          "Bước 2: $\\frac{1}{n}$ và $5 - 3n$ là dãy giảm; $(-1)^n$ là dãy đan dấu (không tăng không giảm)."
        ]
      },
      {
        "id": "dc-toan11-q18",
        "origNum": 18,
        "part": 1,
        "chapter": "Chương II - Bài 5, 6. Dãy số & Cấp số cộng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$. Khẳng định nào sau đây là khẳng định đúng về số hạng tổng quát $u_n\\ (n \\ge 2)$?",
        "hints": [
          "Số hạng tổng quát của cấp số cộng có hệ số của $d$ là $(n - 1)$."
        ],
        "options": [
          {
            "id": "dc-toan11-q18-o1",
            "origLetter": "A",
            "text": "$u_n = u_1 + nd$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q18-o2",
            "origLetter": "B",
            "text": "$u_n = u_1 \\cdot d^{n-1}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q18-o3",
            "origLetter": "C",
            "text": "$u_n = u_1 - (n - 1)d$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q18-o4",
            "origLetter": "D",
            "text": "$u_n = u_1 + (n - 1)d$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: Theo định lí về số hạng tổng quát của cấp số cộng: $u_n = u_1 + (n - 1)d$."
        ]
      },
      {
        "id": "dc-toan11-q19",
        "origNum": 19,
        "part": 1,
        "chapter": "Chương II - Bài 5, 6. Dãy số & Cấp số cộng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số cộng $(u_n)$ có số hạng tổng quát $u_n = 5 - 2n$. Công sai $d$ của cấp số cộng bằng:",
        "hints": [
          "Tính $d = u_{n+1} - u_n$ (hoặc lấy hệ số đứng trước $n$)."
        ],
        "options": [
          {
            "id": "dc-toan11-q19-o1",
            "origLetter": "A",
            "text": "$2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q19-o2",
            "origLetter": "B",
            "text": "$5$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q19-o3",
            "origLetter": "C",
            "text": "$-2$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q19-o4",
            "origLetter": "D",
            "text": "$3$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $d = u_{n+1} - u_n = [5 - 2(n+1)] - (5 - 2n) = -2$."
        ]
      },
      {
        "id": "dc-toan11-q20",
        "origNum": 20,
        "part": 1,
        "chapter": "Chương II - Bài 5, 6. Dãy số & Cấp số cộng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số cộng $(u_n)$ thỏa mãn $u_1 = -2$ và $u_2 = 4$. Công sai $d$ của cấp số cộng bằng:",
        "hints": [
          "Áp dụng $d = u_2 - u_1$."
        ],
        "options": [
          {
            "id": "dc-toan11-q20-o1",
            "origLetter": "A",
            "text": "$6$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q20-o2",
            "origLetter": "B",
            "text": "$2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q20-o3",
            "origLetter": "C",
            "text": "$-6$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q20-o4",
            "origLetter": "D",
            "text": "$-2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $d = u_2 - u_1 = 4 - (-2) = 6$."
        ]
      },
      {
        "id": "dc-toan11-q21",
        "origNum": 21,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M$ là trung điểm của đoạn thẳng $SA$. Khẳng định nào sau đây là đúng?",
        "hints": [
          "Xét $\\Delta SAC$: $O$ là trung điểm $AC$ và $M$ là trung điểm $SA$, suy ra $OM$ là đường trung bình của $\\Delta SAC$."
        ],
        "options": [
          {
            "id": "dc-toan11-q21-o1",
            "origLetter": "A",
            "text": "$OM \\parallel (SAB)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q21-o2",
            "origLetter": "B",
            "text": "$OM \\parallel (SAD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q21-o3",
            "origLetter": "C",
            "text": "$OM \\parallel (SCD)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q21-o4",
            "origLetter": "D",
            "text": "$OM \\parallel (ABCD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Vì $O$ là trung điểm $AC$ và $M$ là trung điểm $SA$ nên $OM$ là đường trung bình của $\\Delta SAC \\Rightarrow OM \\parallel SC$.",
          "Bước 2: Ta có $SC \\subset (SCD)$ và $OM \\not\\subset (SCD) \\Rightarrow OM \\parallel (SCD)$."
        ]
      },
      {
        "id": "dc-toan11-q22",
        "origNum": 22,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $AC$. Khẳng định nào sau đây là đúng?",
        "hints": [
          "$MN$ là đường trung bình của $\\Delta ABC$ nên $MN \\parallel BC$."
        ],
        "options": [
          {
            "id": "dc-toan11-q22-o1",
            "origLetter": "A",
            "text": "$MN \\parallel (ABC)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q22-o2",
            "origLetter": "B",
            "text": "$MN \\parallel (ACD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q22-o3",
            "origLetter": "C",
            "text": "$MN \\parallel (ABD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q22-o4",
            "origLetter": "D",
            "text": "$MN \\parallel (BCD)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: Trong $\\Delta ABC$, $M, N$ là trung điểm $AB, AC \\Rightarrow MN \\parallel BC$.",
          "Bước 2: Vì $BC \\subset (BCD)$ và $MN \\not\\subset (BCD)$ nên $MN \\parallel (BCD)$."
        ]
      },
      {
        "id": "dc-toan11-q23",
        "origNum": 23,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Khẳng định nào sau đây là đúng?",
        "hints": [
          "Trong hình bình hành $ABCD$, ta có $AB \\parallel CD$."
        ],
        "options": [
          {
            "id": "dc-toan11-q23-o1",
            "origLetter": "A",
            "text": "$AB \\parallel (SCD)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q23-o2",
            "origLetter": "B",
            "text": "$AB \\parallel (SAD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q23-o3",
            "origLetter": "C",
            "text": "$AB \\parallel (SBC)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q23-o4",
            "origLetter": "D",
            "text": "$AB \\parallel (SAB)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Vì $ABCD$ là hình bình hành nên $AB \\parallel CD$.",
          "Bước 2: Mà $CD \\subset (SCD)$ và $AB \\not\\subset (SCD)$ nên $AB \\parallel (SCD)$."
        ]
      },
      {
        "id": "dc-toan11-q24",
        "origNum": 24,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Đường thẳng $A'B'$ song song với mặt phẳng nào sau đây?",
        "hints": [
          "Mặt bên $ABB'A'$ là hình bình hành nên $A'B' \\parallel AB$."
        ],
        "options": [
          {
            "id": "dc-toan11-q24-o1",
            "origLetter": "A",
            "text": "$(ACC'A')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q24-o2",
            "origLetter": "B",
            "text": "$(BCC'B')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q24-o3",
            "origLetter": "C",
            "text": "$(ABC)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q24-o4",
            "origLetter": "D",
            "text": "$(ABB'A')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Ta có $A'B' \\parallel AB$, mà $AB \\subset (ABC)$ và $A'B' \\not\\subset (ABC)$.",
          "Bước 2: Suy ra $A'B' \\parallel (ABC)$."
        ]
      },
      {
        "id": "dc-toan11-q25",
        "origNum": 25,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \\parallel CD$). Gọi $d$ là đường thẳng qua $S$ và song song với $AB$. Khẳng định nào sau đây là đúng?",
        "hints": [
          "Đỉnh $S$ không nằm trong mặt phẳng đáy $(ABCD)$, và $d \\parallel AB \\subset (ABCD)$."
        ],
        "options": [
          {
            "id": "dc-toan11-q25-o1",
            "origLetter": "A",
            "text": "$d \\subset (ABCD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q25-o2",
            "origLetter": "B",
            "text": "$d \\parallel (ABCD)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q25-o3",
            "origLetter": "C",
            "text": "$d$ cắt $(ABCD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q25-o4",
            "origLetter": "D",
            "text": "$d \\perp (ABCD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Vì $S \\notin (ABCD)$ nên $d \\not\\subset (ABCD)$.",
          "Bước 2: Mặt khác $d \\parallel AB$ và $AB \\subset (ABCD) \\Rightarrow d \\parallel (ABCD)$."
        ]
      },
      {
        "id": "dc-toan11-q26",
        "origNum": 26,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho đường thẳng $d$ song song với mặt phẳng $(\\alpha)$. Nếu mặt phẳng $(\\beta)$ chứa $d$ và cắt $(\\alpha)$ theo giao tuyến $d'$ thì khẳng định nào sau đây luôn đúng?",
        "hints": [
          "Định lí 2 về tính chất đường thẳng song song với mặt phẳng."
        ],
        "options": [
          {
            "id": "dc-toan11-q26-o1",
            "origLetter": "A",
            "text": "$d'$ cắt $d$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q26-o2",
            "origLetter": "B",
            "text": "$d'$ chéo $d$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q26-o3",
            "origLetter": "C",
            "text": "$d' \\parallel d$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q26-o4",
            "origLetter": "D",
            "text": "$d' \\equiv d$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Vì $d \\parallel (\\alpha)$, $(\\beta) \\supset d$ và $(\\alpha) \\cap (\\beta) = d'$ nên $d' \\parallel d$."
        ]
      },
      {
        "id": "dc-toan11-q27",
        "origNum": 27,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khẳng định nào sau đây nêu đúng điều kiện để đường thẳng $d$ song song với mặt phẳng $(\\alpha)$?",
        "hints": [
          "Bắt buộc phải có điều kiện $d \\not\\subset (\\alpha)$ để loại trừ trường hợp $d$ nằm ngay trong $(\\alpha)$."
        ],
        "options": [
          {
            "id": "dc-toan11-q27-o1",
            "origLetter": "A",
            "text": "$d \\not\\subset (\\alpha)$ và $d \\parallel a$ với $a \\subset (\\alpha)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q27-o2",
            "origLetter": "B",
            "text": "$d \\parallel a$ với $a \\subset (\\alpha)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q27-o3",
            "origLetter": "C",
            "text": "$d$ không có điểm chung với đường thẳng $a \\subset (\\alpha)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q27-o4",
            "origLetter": "D",
            "text": "$d$ vuông góc với mặt phẳng $(\\alpha)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Theo dấu hiệu nhận biết đường thẳng song song với mặt phẳng: nếu $d \\not\\subset (\\alpha)$ và $d \\parallel a$ với $a \\subset (\\alpha)$ thì $d \\parallel (\\alpha)$."
        ]
      },
      {
        "id": "dc-toan11-q28",
        "origNum": 28,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hai đường thẳng phân biệt $a$ và $b$ cùng song song với mặt phẳng $(\\alpha)$. Khẳng định nào sau đây là khẳng định đúng?",
        "hints": [
          "Hãy tưởng tượng hai đường thẳng cùng nằm trên trần nhà song song với mặt sàn $(\\alpha)$ — chúng có thể song song, cắt nhau, hoặc ở hai độ cao khác nhau thì chéo nhau!"
        ],
        "options": [
          {
            "id": "dc-toan11-q28-o1",
            "origLetter": "A",
            "text": "$a$ và $b$ luôn luôn song song với nhau.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q28-o2",
            "origLetter": "B",
            "text": "$a$ và $b$ có thể song song, cắt nhau hoặc chéo nhau.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q28-o3",
            "origLetter": "C",
            "text": "$a$ và $b$ luôn luôn cắt nhau.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q28-o4",
            "origLetter": "D",
            "text": "$a$ và $b$ luôn luôn chéo nhau.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Hai đường thẳng phân biệt cùng song song với một mặt phẳng $(\\alpha)$ có thể xảy ra cả 3 vị trí tương đối: song song, cắt nhau hoặc chéo nhau."
        ]
      },
      {
        "id": "dc-toan11-q29",
        "origNum": 29,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho đường thẳng $a$ song song với đường thẳng $b$, đường thẳng $b$ nằm trong mặt phẳng $(P)$ và $a$ không nằm trong $(P)$. Khẳng định nào sau đây đúng?",
        "hints": [
          "Đây chính là định lí dấu hiệu nhận biết đường thẳng song song với mặt phẳng."
        ],
        "options": [
          {
            "id": "dc-toan11-q29-o1",
            "origLetter": "A",
            "text": "$a$ cắt $(P)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q29-o2",
            "origLetter": "B",
            "text": "$a \\subset (P)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q29-o3",
            "origLetter": "C",
            "text": "$a$ chéo $(P)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q29-o4",
            "origLetter": "D",
            "text": "$a \\parallel (P)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: Vì $a \\not\\subset (P)$, $b \\subset (P)$ và $a \\parallel b$ nên $a \\parallel (P)$."
        ]
      },
      {
        "id": "dc-toan11-q30",
        "origNum": 30,
        "part": 1,
        "chapter": "Chương IV - Bài 12. Đường thẳng & MP song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) sẽ:",
        "hints": [
          "Hệ quả quen thuộc dùng để tìm giao tuyến của hai mặt phẳng chứa hai đường thẳng song song."
        ],
        "options": [
          {
            "id": "dc-toan11-q30-o1",
            "origLetter": "A",
            "text": "Vuông góc với hai đường thẳng đó.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q30-o2",
            "origLetter": "B",
            "text": "Cắt hai đường thẳng đó.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q30-o3",
            "origLetter": "C",
            "text": "Song song với hai đường thẳng đó (hoặc trùng với một trong hai).",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q30-o4",
            "origLetter": "D",
            "text": "Chéo nhau với hai đường thẳng đó.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Theo định lí về giao tuyến của hai mặt phẳng chứa hai đường thẳng song song: giao tuyến (nếu có) sẽ song song với hai đường thẳng đó hoặc trùng với một trong hai đường thẳng đó."
        ]
      },
      {
        "id": "dc-toan11-q31",
        "origNum": 31,
        "part": 1,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Giá trị của số hạng $u_3$ bằng:",
        "hints": [
          "Áp dụng $u_3 = u_1 \\cdot q^2$."
        ],
        "options": [
          {
            "id": "dc-toan11-q31-o1",
            "origLetter": "A",
            "text": "$54$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q31-o2",
            "origLetter": "B",
            "text": "$12$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q31-o3",
            "origLetter": "C",
            "text": "$8$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q31-o4",
            "origLetter": "D",
            "text": "$18$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: $u_3 = u_1 \\cdot q^2 = 2 \\cdot 3^2 = 2 \\cdot 9 = 18$."
        ]
      },
      {
        "id": "dc-toan11-q32",
        "origNum": 32,
        "part": 1,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong các dãy số cho bởi công thức số hạng tổng quát sau đây, dãy số nào là một cấp số nhân?",
        "hints": [
          "Cấp số nhân có tỉ số $\\frac{u_{n+1}}{u_n} = q$ không đổi với mọi $n \\in \\mathbb{N}^*$."
        ],
        "options": [
          {
            "id": "dc-toan11-q32-o1",
            "origLetter": "A",
            "text": "$u_n = 3n + 2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q32-o2",
            "origLetter": "B",
            "text": "$u_n = 3 \\cdot 2^n$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q32-o3",
            "origLetter": "C",
            "text": "$u_n = n^2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q32-o4",
            "origLetter": "D",
            "text": "$u_n = \\frac{1}{n}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Với $u_n = 3 \\cdot 2^n$, ta có $\\frac{u_{n+1}}{u_n} = \\frac{3 \\cdot 2^{n+1}}{3 \\cdot 2^n} = 2$ (không đổi), nên là cấp số nhân với $q = 2$."
        ]
      },
      {
        "id": "dc-toan11-q33",
        "origNum": 33,
        "part": 1,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1$ và công bội $q$. Công thức số hạng tổng quát $u_n\\ (n \\ge 2)$ là:",
        "hints": [
          "Số mũ của công bội $q$ là $n - 1$."
        ],
        "options": [
          {
            "id": "dc-toan11-q33-o1",
            "origLetter": "A",
            "text": "$u_n = u_1 \\cdot q^n$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q33-o2",
            "origLetter": "B",
            "text": "$u_n = u_1 + (n - 1)q$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q33-o3",
            "origLetter": "C",
            "text": "$u_n = u_1 \\cdot q^{n-1}$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q33-o4",
            "origLetter": "D",
            "text": "$u_n = u_1 \\cdot n \\cdot q$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Số hạng tổng quát của cấp số nhân là $u_n = u_1 \\cdot q^{n-1}$ với $n \\ge 2$."
        ]
      },
      {
        "id": "dc-toan11-q34",
        "origNum": 34,
        "part": 1,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số nhân $(u_n)$ có $u_1 = -3$ và $u_2 = 6$. Công bội $q$ của cấp số nhân bằng:",
        "hints": [
          "Tính $q = \\frac{u_2}{u_1}$."
        ],
        "options": [
          {
            "id": "dc-toan11-q34-o1",
            "origLetter": "A",
            "text": "$-2$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q34-o2",
            "origLetter": "B",
            "text": "$2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q34-o3",
            "origLetter": "C",
            "text": "$9$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q34-o4",
            "origLetter": "D",
            "text": "$-18$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $q = \\frac{u_2}{u_1} = \\frac{6}{-3} = -2$."
        ]
      },
      {
        "id": "dc-toan11-q35",
        "origNum": 35,
        "part": 1,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho cấp số nhân $(u_n)$ có $u_1 = 4$ và công bội $q = \\frac{1}{2}$. Giá trị của số hạng $u_4$ bằng:",
        "hints": [
          "Áp dụng $u_4 = u_1 \\cdot q^3$."
        ],
        "options": [
          {
            "id": "dc-toan11-q35-o1",
            "origLetter": "A",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q35-o2",
            "origLetter": "B",
            "text": "$2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q35-o3",
            "origLetter": "C",
            "text": "$\\frac{1}{4}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q35-o4",
            "origLetter": "D",
            "text": "$\\frac{1}{2}$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: $u_4 = u_1 \\cdot q^3 = 4 \\cdot \\left(\\frac{1}{2}\\right)^3 = 4 \\cdot \\frac{1}{8} = \\frac{1}{2}$."
        ]
      },
      {
        "id": "dc-toan11-q36",
        "origNum": 36,
        "part": 1,
        "chapter": "Chương III - Bài 8. Mẫu số liệu ghép nhóm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một mẫu số liệu ghép nhóm có một nhóm là $[3; 5)$. Giá trị đại diện của nhóm này là:",
        "hints": [
          "Giá trị đại diện của nhóm $[a; b)$ là trung bình cộng $\\frac{a + b}{2}$."
        ],
        "options": [
          {
            "id": "dc-toan11-q36-o1",
            "origLetter": "A",
            "text": "$4$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q36-o2",
            "origLetter": "B",
            "text": "$3$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q36-o3",
            "origLetter": "C",
            "text": "$5$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q36-o4",
            "origLetter": "D",
            "text": "$8$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Giá trị đại diện là $\\frac{3 + 5}{2} = 4$."
        ]
      },
      {
        "id": "dc-toan11-q37",
        "origNum": 37,
        "part": 1,
        "chapter": "Chương III - Bài 8. Mẫu số liệu ghép nhóm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Độ dài của nhóm $[20; 30)$ trong mẫu số liệu ghép nhóm bằng:",
        "hints": [
          "Độ dài của nhóm $[a; b)$ là $b - a$."
        ],
        "options": [
          {
            "id": "dc-toan11-q37-o1",
            "origLetter": "A",
            "text": "$20$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q37-o2",
            "origLetter": "B",
            "text": "$30$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q37-o3",
            "origLetter": "C",
            "text": "$10$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q37-o4",
            "origLetter": "D",
            "text": "$25$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Độ dài nhóm $[20; 30)$ bằng $30 - 20 = 10$."
        ]
      },
      {
        "id": "dc-toan11-q38",
        "origNum": 38,
        "part": 1,
        "chapter": "Chương III - Bài 8. Mẫu số liệu ghép nhóm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong mẫu số liệu ghép nhóm, cỡ mẫu $n$ được xác định bằng:",
        "hints": [
          "Cỡ mẫu $n = m_1 + m_2 + \\dots + m_k$."
        ],
        "options": [
          {
            "id": "dc-toan11-q38-o1",
            "origLetter": "A",
            "text": "Số lượng các nhóm số liệu.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q38-o2",
            "origLetter": "B",
            "text": "Hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q38-o3",
            "origLetter": "C",
            "text": "Trung bình cộng của các giá trị đại diện.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q38-o4",
            "origLetter": "D",
            "text": "Tổng các tần số của tất cả các nhóm.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: Cỡ mẫu $n$ của mẫu số liệu ghép nhóm bằng tổng các tần số của tất cả các nhóm."
        ]
      },
      {
        "id": "dc-toan11-q39",
        "origNum": 39,
        "part": 1,
        "chapter": "Chương III - Bài 8. Mẫu số liệu ghép nhóm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong mẫu số liệu ghép nhóm, nhóm chứa mốt là:",
        "hints": [
          "Mốt gắn với tần số xuất hiện nhiều nhất."
        ],
        "options": [
          {
            "id": "dc-toan11-q39-o1",
            "origLetter": "A",
            "text": "Nhóm có giá trị đại diện lớn nhất.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q39-o2",
            "origLetter": "B",
            "text": "Nhóm có tần số lớn nhất.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q39-o3",
            "origLetter": "C",
            "text": "Nhóm nằm ở chính giữa mẫu số liệu.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q39-o4",
            "origLetter": "D",
            "text": "Nhóm có độ dài lớn nhất.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Nhóm chứa mốt là nhóm có tần số lớn nhất."
        ]
      },
      {
        "id": "dc-toan11-q40",
        "origNum": 40,
        "part": 1,
        "chapter": "Chương III - Bài 8. Mẫu số liệu ghép nhóm",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho bảng tần số ghép nhóm sau: [[TABLE: Nhóm | [0; 10) | [10; 20) | [20; 30) ;; Tần số | 3 | 7 | 10]] Cỡ mẫu $n$ của mẫu số liệu ghép nhóm trên bằng:",
        "hints": [
          "Cộng tất cả các tần số trong bảng."
        ],
        "options": [
          {
            "id": "dc-toan11-q40-o1",
            "origLetter": "A",
            "text": "$20$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q40-o2",
            "origLetter": "B",
            "text": "$30$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q40-o3",
            "origLetter": "C",
            "text": "$3$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q40-o4",
            "origLetter": "D",
            "text": "$10$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Cỡ mẫu $n = 3 + 7 + 10 = 20$."
        ]
      },
      {
        "id": "dc-toan11-q41",
        "origNum": 41,
        "part": 1,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$. Cặp mặt phẳng nào sau đây là hai mặt phẳng song song với nhau?",
        "hints": [
          "Hai mặt đáy đối diện của hình hộp chữ nhật song song với nhau."
        ],
        "options": [
          {
            "id": "dc-toan11-q41-o1",
            "origLetter": "A",
            "text": "$(ABB'A') \\parallel (A'B'C'D')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q41-o2",
            "origLetter": "B",
            "text": "$(ABCD) \\parallel (A'B'C'D')$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q41-o3",
            "origLetter": "C",
            "text": "$(ABCD) \\parallel (ADD'A')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q41-o4",
            "origLetter": "D",
            "text": "$(BCC'B') \\parallel (ABCD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Trong hình hộp chữ nhật $ABCD.A'B'C'D'$, hai mặt đáy $(ABCD)$ và $(A'B'C'D')$ song song với nhau."
        ]
      },
      {
        "id": "dc-toan11-q42",
        "origNum": 42,
        "part": 1,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khẳng định nào sau đây là khẳng định đúng về điều kiện để hai mặt phẳng song song?",
        "hints": [
          "Chú ý từ khóa quan trọng: hai đường thẳng trong $(P)$ phải **cắt nhau**!"
        ],
        "options": [
          {
            "id": "dc-toan11-q42-o1",
            "origLetter": "A",
            "text": "Nếu mặt phẳng $(P)$ chứa hai đường thẳng cắt nhau cùng song song với mặt phẳng $(Q)$ thì $(P) \\parallel (Q)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q42-o2",
            "origLetter": "B",
            "text": "Nếu mặt phẳng $(P)$ chứa hai đường thẳng song song với $(Q)$ thì $(P) \\parallel (Q)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q42-o3",
            "origLetter": "C",
            "text": "Nếu mặt phẳng $(P)$ chứa một đường thẳng song song với $(Q)$ thì $(P) \\parallel (Q)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q42-o4",
            "origLetter": "D",
            "text": "Nếu $(P)$ và $(Q)$ cùng song song với một đường thẳng thì $(P) \\parallel (Q)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Theo dấu hiệu nhận biết hai mặt phẳng song song: nếu $(P)$ chứa hai đường thẳng cắt nhau $a, b$ cùng song song với $(Q)$ thì $(P) \\parallel (Q)$."
        ]
      },
      {
        "id": "dc-toan11-q43",
        "origNum": 43,
        "part": 1,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Cặp mặt phẳng nào sau đây song song với nhau?",
        "hints": [
          "Hai mặt đáy của hình lăng trụ luôn song song với nhau."
        ],
        "options": [
          {
            "id": "dc-toan11-q43-o1",
            "origLetter": "A",
            "text": "$(ABB'A') \\parallel (ACC'A')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q43-o2",
            "origLetter": "B",
            "text": "$(ABC) \\parallel (BCC'B')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q43-o3",
            "origLetter": "C",
            "text": "$(ABC) \\parallel (A'B'C')$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q43-o4",
            "origLetter": "D",
            "text": "$(A'B'C') \\parallel (ABB'A')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Theo định nghĩa hình lăng trụ, hai đáy $(ABC)$ và $(A'B'C')$ nằm trên hai mặt phẳng song song."
        ]
      },
      {
        "id": "dc-toan11-q44",
        "origNum": 44,
        "part": 1,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hai mặt phẳng song song $(P)$ và $(Q)$. Nếu mặt phẳng $(R)$ cắt $(P)$ theo giao tuyến $a$ và cắt $(Q)$ theo giao tuyến $b$ thì:",
        "hints": [
          "Định lí tính chất hai mặt phẳng song song bị cắt bởi mặt phẳng thứ ba."
        ],
        "options": [
          {
            "id": "dc-toan11-q44-o1",
            "origLetter": "A",
            "text": "$a$ cắt $b$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q44-o2",
            "origLetter": "B",
            "text": "$a$ chéo $b$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q44-o3",
            "origLetter": "C",
            "text": "$a \\equiv b$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q44-o4",
            "origLetter": "D",
            "text": "$a \\parallel b$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: Hai mặt phẳng song song $(P) \\parallel (Q)$ bị mặt phẳng $(R)$ cắt theo hai giao tuyến $a, b$ thì $a \\parallel b$."
        ]
      },
      {
        "id": "dc-toan11-q45",
        "origNum": 45,
        "part": 1,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(AA'D'D)$ song song với mặt phẳng nào sau đây?",
        "hints": [
          "Tìm mặt bên đối diện với mặt $(AA'D'D)$ trong hình hộp."
        ],
        "options": [
          {
            "id": "dc-toan11-q45-o1",
            "origLetter": "A",
            "text": "$(ABCD)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q45-o2",
            "origLetter": "B",
            "text": "$(A'B'C'D')$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q45-o3",
            "origLetter": "C",
            "text": "$(BB'C'C)$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q45-o4",
            "origLetter": "D",
            "text": "$(AA'B'B)$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Trong hình hộp $ABCD.A'B'C'D'$, hai mặt bên đối diện $(AA'D'D)$ và $(BB'C'C)$ song song với nhau."
        ]
      },
      {
        "id": "dc-toan11-q46",
        "origNum": 46,
        "part": 1,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khẳng định nào sau đây là khẳng định đúng về giới hạn của dãy số?",
        "hints": [
          "Nhớ $\\lim \\frac{1}{n^k} = 0$ với $k > 0$ và $\\lim q^n = 0$ chỉ khi $|q| < 1$."
        ],
        "options": [
          {
            "id": "dc-toan11-q46-o1",
            "origLetter": "A",
            "text": "$\\lim n = 0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q46-o2",
            "origLetter": "B",
            "text": "$\\lim 2^n = 0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q46-o3",
            "origLetter": "C",
            "text": "$\\lim \\frac{1}{n^2} = 0$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q46-o4",
            "origLetter": "D",
            "text": "$\\lim \\left(-\\frac{4}{3}\\right)^n = 0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Ta có $\\lim \\frac{1}{n^2} = 0$ là khẳng định đúng.",
          "Bước 2: $\\lim n = +\\infty$, $\\lim 2^n = +\\infty$, và $\\left|-\\frac{4}{3}\\right| > 1$ nên không tiến tới $0$."
        ]
      },
      {
        "id": "dc-toan11-q47",
        "origNum": 47,
        "part": 1,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho số thực $q$ thỏa mãn $|q| < 1$. Giới hạn $\\lim q^n$ bằng:",
        "hints": [
          "Giới hạn cơ bản của dãy số hình học khi $|q| < 1$."
        ],
        "options": [
          {
            "id": "dc-toan11-q47-o1",
            "origLetter": "A",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q47-o2",
            "origLetter": "B",
            "text": "$0$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q47-o3",
            "origLetter": "C",
            "text": "$+\\infty$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q47-o4",
            "origLetter": "D",
            "text": "Không tồn tại.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Nếu $|q| < 1$ thì $\\lim q^n = 0$."
        ]
      },
      {
        "id": "dc-toan11-q48",
        "origNum": 48,
        "part": 1,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Với $c$ là một hằng số thực, giá trị của $\\lim c$ bằng:",
        "hints": [
          "Giới hạn của dãy hằng luôn bằng chính hằng số đó."
        ],
        "options": [
          {
            "id": "dc-toan11-q48-o1",
            "origLetter": "A",
            "text": "$0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q48-o2",
            "origLetter": "B",
            "text": "$+\\infty$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q48-o3",
            "origLetter": "C",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q48-o4",
            "origLetter": "D",
            "text": "$c$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: $\\lim c = c$ với mọi hằng số thực $c$."
        ]
      },
      {
        "id": "dc-toan11-q49",
        "origNum": 49,
        "part": 1,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim \\frac{5}{n}$ bằng:",
        "hints": [
          "Áp dụng $\\lim \\frac{c}{n} = 0$."
        ],
        "options": [
          {
            "id": "dc-toan11-q49-o1",
            "origLetter": "A",
            "text": "$0$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q49-o2",
            "origLetter": "B",
            "text": "$5$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q49-o3",
            "origLetter": "C",
            "text": "$+\\infty$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q49-o4",
            "origLetter": "D",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim \\frac{5}{n} = 5 \\cdot \\lim \\frac{1}{n} = 5 \\cdot 0 = 0$."
        ]
      },
      {
        "id": "dc-toan11-q50",
        "origNum": 50,
        "part": 1,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong các dãy số sau đây, dãy số nào có giới hạn bằng $0$?",
        "hints": [
          "Tìm dãy $q^n$ có $|q| < 1$."
        ],
        "options": [
          {
            "id": "dc-toan11-q50-o1",
            "origLetter": "A",
            "text": "$u_n = (1,2)^n$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q50-o2",
            "origLetter": "B",
            "text": "$u_n = (0,8)^n$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q50-o3",
            "origLetter": "C",
            "text": "$u_n = (-2)^n$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q50-o4",
            "origLetter": "D",
            "text": "$u_n = 3^n$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Vì $|0,8| < 1$ nên $\\lim (0,8)^n = 0$. Ba dãy còn lại đều có $|q| > 1$."
        ]
      },
      {
        "id": "dc-toan11-q51",
        "origNum": 51,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim_{x \\to 2} (3x^2 - 4x + 1)$ bằng:",
        "hints": [
          "Thay trực tiếp $x = 2$ vào đa thức $3x^2 - 4x + 1$."
        ],
        "options": [
          {
            "id": "dc-toan11-q51-o1",
            "origLetter": "A",
            "text": "$21$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q51-o2",
            "origLetter": "B",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q51-o3",
            "origLetter": "C",
            "text": "$9$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q51-o4",
            "origLetter": "D",
            "text": "$5$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 2} (3x^2 - 4x + 1) = 3 \\cdot 2^2 - 4 \\cdot 2 + 1 = 12 - 8 + 1 = 5$."
        ]
      },
      {
        "id": "dc-toan11-q52",
        "origNum": 52,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim_{x \\to -1} (x^3 - 2x + 3)$ bằng:",
        "hints": [
          "Thay $x = -1$, cẩn thận dấu $(-1)^3 = -1$ và $-2(-1) = +2$."
        ],
        "options": [
          {
            "id": "dc-toan11-q52-o1",
            "origLetter": "A",
            "text": "$2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q52-o2",
            "origLetter": "B",
            "text": "$0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q52-o3",
            "origLetter": "C",
            "text": "$4$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q52-o4",
            "origLetter": "D",
            "text": "$6$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to -1} (x^3 - 2x + 3) = (-1)^3 - 2(-1) + 3 = -1 + 2 + 3 = 4$."
        ]
      },
      {
        "id": "dc-toan11-q53",
        "origNum": 53,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim_{x \\to 3} \\frac{2x + 1}{x - 1}$ bằng:",
        "hints": [
          "Mẫu số tại $x = 3$ khác $0$, thay trực tiếp $x = 3$ vào phân thức."
        ],
        "options": [
          {
            "id": "dc-toan11-q53-o1",
            "origLetter": "A",
            "text": "$\\frac{7}{2}$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q53-o2",
            "origLetter": "B",
            "text": "$2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q53-o3",
            "origLetter": "C",
            "text": "$7$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q53-o4",
            "origLetter": "D",
            "text": "$3$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 3} \\frac{2x + 1}{x - 1} = \\frac{2 \\cdot 3 + 1}{3 - 1} = \\frac{7}{2}$."
        ]
      },
      {
        "id": "dc-toan11-q54",
        "origNum": 54,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim_{x \\to 0} (5x + 7)$ bằng:",
        "hints": [
          "Thay trực tiếp $x = 0$ vào $5x + 7$."
        ],
        "options": [
          {
            "id": "dc-toan11-q54-o1",
            "origLetter": "A",
            "text": "$0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q54-o2",
            "origLetter": "B",
            "text": "$7$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q54-o3",
            "origLetter": "C",
            "text": "$12$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q54-o4",
            "origLetter": "D",
            "text": "$5$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 0} (5x + 7) = 5 \\cdot 0 + 7 = 7$."
        ]
      },
      {
        "id": "dc-toan11-q55",
        "origNum": 55,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim_{x \\to 1} \\sqrt{3x + 1}$ bằng:",
        "hints": [
          "Thay trực tiếp $x = 1$ vào biểu thức dưới dấu căn."
        ],
        "options": [
          {
            "id": "dc-toan11-q55-o1",
            "origLetter": "A",
            "text": "$2$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q55-o2",
            "origLetter": "B",
            "text": "$4$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q55-o3",
            "origLetter": "C",
            "text": "$\\sqrt{3}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q55-o4",
            "origLetter": "D",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 1} \\sqrt{3x + 1} = \\sqrt{3 \\cdot 1 + 1} = \\sqrt{4} = 2$."
        ]
      },
      {
        "id": "dc-toan11-q56",
        "origNum": 56,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho $\\lim_{x \\to x_0} f(x) = 6$ và $\\lim_{x \\to x_0} g(x) = 2$. Giá trị của $\\lim_{x \\to x_0} [f(x) - g(x)]$ bằng:",
        "hints": [
          "Giới hạn của hiệu bằng hiệu các giới hạn."
        ],
        "options": [
          {
            "id": "dc-toan11-q56-o1",
            "origLetter": "A",
            "text": "$4$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q56-o2",
            "origLetter": "B",
            "text": "$8$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q56-o3",
            "origLetter": "C",
            "text": "$12$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q56-o4",
            "origLetter": "D",
            "text": "$3$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to x_0} [f(x) - g(x)] = 6 - 2 = 4$."
        ]
      },
      {
        "id": "dc-toan11-q57",
        "origNum": 57,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho $\\lim_{x \\to x_0} f(x) = 3$ và $\\lim_{x \\to x_0} g(x) = 5$. Giá trị của $\\lim_{x \\to x_0} [f(x) \\cdot g(x)]$ bằng:",
        "hints": [
          "Giới hạn của tích bằng tích các giới hạn."
        ],
        "options": [
          {
            "id": "dc-toan11-q57-o1",
            "origLetter": "A",
            "text": "$8$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q57-o2",
            "origLetter": "B",
            "text": "$-2$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q57-o3",
            "origLetter": "C",
            "text": "$\\frac{3}{5}$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q57-o4",
            "origLetter": "D",
            "text": "$15$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to x_0} [f(x) \\cdot g(x)] = 3 \\cdot 5 = 15$."
        ]
      },
      {
        "id": "dc-toan11-q58",
        "origNum": 58,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Cho hàm số $y = f(x)$. Điều kiện cần và đủ để $\\lim_{x \\to x_0} f(x) = L$ là:",
        "hints": [
          "Giới hạn trái và giới hạn phải phải cùng tồn tại VÀ bằng nhau (cùng bằng $L$)."
        ],
        "options": [
          {
            "id": "dc-toan11-q58-o1",
            "origLetter": "A",
            "text": "$\\lim_{x \\to x_0^+} f(x) = L$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q58-o2",
            "origLetter": "B",
            "text": "$\\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = L$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q58-o3",
            "origLetter": "C",
            "text": "$\\lim_{x \\to x_0^-} f(x) = L$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q58-o4",
            "origLetter": "D",
            "text": "$\\lim_{x \\to x_0^+} f(x)$ và $\\lim_{x \\to x_0^-} f(x)$ cùng tồn tại.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to x_0} f(x) = L \\Leftrightarrow \\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = L$."
        ]
      },
      {
        "id": "dc-toan11-q59",
        "origNum": 59,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Giá trị của giới hạn $\\lim_{x \\to 2^+} \\frac{1}{x - 2}$ bằng:",
        "hints": [
          "Khi $x \\to 2^+$ thì $x > 2$, suy ra mẫu số $x - 2 > 0$ và tiến về $0$."
        ],
        "options": [
          {
            "id": "dc-toan11-q59-o1",
            "origLetter": "A",
            "text": "$-\\infty$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q59-o2",
            "origLetter": "B",
            "text": "$0$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q59-o3",
            "origLetter": "C",
            "text": "$+\\infty$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          },
          {
            "id": "dc-toan11-q59-o4",
            "origLetter": "D",
            "text": "$1$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          }
        ],
        "steps": [
          "Bước 1: Khi $x \\to 2^+$ ta có tử số $1 > 0$, mẫu số $x - 2 \\to 0$ và $x - 2 > 0$.",
          "Bước 2: Suy ra $\\lim_{x \\to 2^+} \\frac{1}{x - 2} = +\\infty$."
        ]
      },
      {
        "id": "dc-toan11-q60",
        "origNum": 60,
        "part": 1,
        "chapter": "Chương V - Bài 16. Giới hạn của hàm số",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho $\\lim_{x \\to x_0} f(x) = 8$ và $\\lim_{x \\to x_0} g(x) = 2$. Giá trị của $\\lim_{x \\to x_0} \\frac{f(x)}{g(x)}$ bằng:",
        "hints": [
          "Giới hạn của thương bằng thương các giới hạn (vì mẫu $\\lim g(x) = 2 \\neq 0$)."
        ],
        "options": [
          {
            "id": "dc-toan11-q60-o1",
            "origLetter": "A",
            "text": "$6$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q60-o2",
            "origLetter": "B",
            "text": "$16$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q60-o3",
            "origLetter": "C",
            "text": "$10$.",
            "isCorrect": false,
            "rationale": "Không khớp kết quả hoặc sai công thức chuẩn."
          },
          {
            "id": "dc-toan11-q60-o4",
            "origLetter": "D",
            "text": "$4$.",
            "isCorrect": true,
            "rationale": "Đúng theo định nghĩa/công thức chuẩn Toán 11 (GDPT 2018)."
          }
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\frac{8}{2} = 4$."
        ]
      },
      {
        "id": "dc-toan11-q61",
        "origNum": 61,
        "part": 2,
        "chapter": "Chương III - Bài 8, 9. Mẫu số liệu ghép nhóm & Số đặc trưng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một trạm quan trắc ghi nhận thời gian sử dụng điện thoại mỗi ngày (phút) của $40$ học sinh thu được bảng ghép nhóm sau: [[TABLE: Thời gian (phút) | [0; 30) | [30; 60) | [60; 90) | [90; 120) | [120; 150) ;; Số học sinh | 4 | 8 | 14 | 10 | 4]] Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Tính tần số tích lũy ($4; 12; 26; 36; 40$) và giá trị đại diện ($15; 45; 75; 105; 135$) để kiểm tra từng ý."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Cỡ mẫu của số liệu điều tra là $n = 40$ và giá trị đại diện của nhóm $[60; 90)$ là $75$ phút.",
            "answer": true,
            "explanation": "Đúng. $n = 4 + 8 + 14 + 10 + 4 = 40$ và giá trị đại diện nhóm $[60; 90)$ là $\\frac{60 + 90}{2} = 75$ phút."
          },
          {
            "label": "b",
            "text": "Nhóm chứa trung vị của mẫu số liệu là nhóm $[60; 90)$.",
            "answer": true,
            "explanation": "Đúng. Ta có $\\frac{n}{2} = 20$. Tần số tích lũy lần lượt là $4; 12; 26$, do $12 < 20 \\le 26$ nên nhóm chứa trung vị là $[60; 90)$."
          },
          {
            "label": "c",
            "text": "Thời gian sử dụng điện thoại trung bình mỗi ngày bằng $76,5$ phút.",
            "answer": true,
            "explanation": "Đúng. $\\bar{x} = \\frac{15 \\cdot 4 + 45 \\cdot 8 + 75 \\cdot 14 + 105 \\cdot 10 + 135 \\cdot 4}{40} = \\frac{3060}{40} = 76,5$ phút."
          },
          {
            "label": "d",
            "text": "Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu có giá trị bằng $45,0$ phút.",
            "answer": false,
            "explanation": "Sai. Ta có $\\frac{n}{4} = 10$ thuộc nhóm $[30; 60)$ (tích lũy trước đó là $4$, tần số nhóm là $8$), nên $Q_1 = 30 + \\frac{10 - 4}{8} \\cdot 30 = 52,5$ phút $\\neq 45,0$ phút."
          }
        ],
        "steps": [
          "Bước 1: $n = 40$, giá trị đại diện lần lượt là $15; 45; 75; 105; 135$.",
          "Bước 2: $\\bar{x} = \\frac{3060}{40} = 76,5$ phút. Nhóm chứa trung vị ($\\frac{n}{2}=20$) là $[60; 90)$.",
          "Bước 3: Tứ phân vị $Q_1$ ứng với $\\frac{n}{4}=10 \\in [30; 60)$: $Q_1 = 30 + \\frac{10-4}{8}\\cdot 30 = 52,5$ phút."
        ]
      },
      {
        "id": "dc-toan11-q62",
        "origNum": 62,
        "part": 2,
        "chapter": "Chương III - Bài 8, 9. Mẫu số liệu ghép nhóm & Số đặc trưng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Đo thời gian tự học buổi tối (phút) của $50$ học sinh khối $11$ thu được bảng số liệu ghép nhóm sau: [[TABLE: Thời gian (phút) | [30; 60) | [60; 90) | [90; 120) | [120; 150) | [150; 180) ;; Số học sinh | 5 | 15 | 18 | 8 | 4]] Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Giá trị đại diện các nhóm là $45; 75; 105; 135; 165$. Tần số tích lũy: $5; 20; 38; 46; 50$."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Cỡ mẫu là $n = 50$ và giá trị đại diện của nhóm $[90; 120)$ là $105$ phút.",
            "answer": true,
            "explanation": "Đúng. $n = 5 + 15 + 18 + 8 + 4 = 50$ và $\\frac{90 + 120}{2} = 105$ phút."
          },
          {
            "label": "b",
            "text": "Nhóm chứa trung vị là nhóm $[90; 120)$.",
            "answer": true,
            "explanation": "Đúng. $\\frac{n}{2} = 25$; tần số tích lũy là $5; 20; 38$, vì $20 < 25 \\le 38$ nên nhóm chứa trung vị là $[90; 120)$."
          },
          {
            "label": "c",
            "text": "Thời gian tự học trung bình buổi tối của $50$ học sinh trên bằng $105$ phút.",
            "answer": false,
            "explanation": "Sai. $\\bar{x} = \\frac{45 \\cdot 5 + 75 \\cdot 15 + 105 \\cdot 18 + 135 \\cdot 8 + 165 \\cdot 4}{50} = \\frac{4980}{50} = 99,6$ phút $\\neq 105$ phút."
          },
          {
            "label": "d",
            "text": "Trung vị $M_e$ của mẫu số liệu xấp xỉ bằng $98,3$ phút.",
            "answer": true,
            "explanation": "Đúng. $M_e = 90 + \\frac{25 - 20}{18} \\cdot 30 = 90 + \\frac{25}{3} \\approx 98,33 \\approx 98,3$ phút."
          }
        ],
        "steps": [
          "Bước 1: $n = 50$, $\\bar{x} = \\frac{4980}{50} = 99,6$ phút (ý c sai).",
          "Bước 2: $\\frac{n}{2} = 25 \\in [90; 120) \\Rightarrow M_e = 90 + \\frac{25 - 20}{18} \\cdot 30 \\approx 98,3$ phút (ý b, d đúng)."
        ]
      },
      {
        "id": "dc-toan11-q63",
        "origNum": 63,
        "part": 2,
        "chapter": "Chương III - Bài 8, 9. Mẫu số liệu ghép nhóm & Số đặc trưng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Ghi nhận cự ly tập chạy (km) trong tuần của $60$ vận động viên thu được bảng ghép nhóm sau: [[TABLE: Cự ly (km) | [0; 5) | [5; 10) | [10; 15) | [15; 20) | [20; 25) ;; Số VĐV | 6 | 14 | 22 | 12 | 6]] Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Tần số tích lũy là $6; 20; 42; 54; 60$. Kiểm tra mốc $\\frac{3n}{4} = 45$ cẩn thận!"
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Nhóm chứa mốt của mẫu số liệu là nhóm $[10; 15)$.",
            "answer": true,
            "explanation": "Đúng. Nhóm $[10; 15)$ có tần số lớn nhất là $22$."
          },
          {
            "label": "b",
            "text": "Nhóm chứa trung vị là nhóm $[10; 15)$.",
            "answer": true,
            "explanation": "Đúng. $\\frac{n}{2} = 30$; tần số tích lũy là $6; 20; 42$, do $20 < 30 \\le 42$ nên nhóm chứa trung vị là $[10; 15)$."
          },
          {
            "label": "c",
            "text": "Số trung bình cự ly chạy của các vận động viên vượt quá $13\\text{ km}$.",
            "answer": false,
            "explanation": "Sai. $\\bar{x} = \\frac{2,5 \\cdot 6 + 7,5 \\cdot 14 + 12,5 \\cdot 22 + 17,5 \\cdot 12 + 22,5 \\cdot 6}{60} = \\frac{740}{60} \\approx 12,33\\text{ km} < 13\\text{ km}$."
          },
          {
            "label": "d",
            "text": "Tứ phân vị thứ ba $Q_3$ của mẫu số liệu thuộc nhóm $[10; 15)$.",
            "answer": false,
            "explanation": "Sai. $\\frac{3n}{4} = 45$. Tích lũy hết nhóm $[10; 15)$ mới là $6 + 14 + 22 = 42 < 45$, nên $Q_3$ thuộc nhóm $[15; 20)$."
          }
        ],
        "steps": [
          "Bước 1: Nhóm có tần số cao nhất ($22$) và chứa $\\frac{n}{2} = 30$ đều là $[10; 15)$.",
          "Bước 2: $\\bar{x} = \\frac{740}{60} \\approx 12,33 < 13$ (ý c sai). $\\frac{3n}{4} = 45 > 42 \\Rightarrow Q_3 \\in [15; 20)$ (ý d sai)."
        ]
      },
      {
        "id": "dc-toan11-q64",
        "origNum": 64,
        "part": 2,
        "chapter": "Chương III - Bài 8, 9. Mẫu số liệu ghép nhóm & Số đặc trưng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Điểm kiểm tra khảo sát chất lượng của $80$ học sinh được ghép nhóm theo bảng sau: [[TABLE: Điểm số | [2; 4) | [4; 6) | [6; 8) | [8; 10] ;; Số học sinh | 4 | 12 | 36 | 28]] Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Tính tích lũy $4; 16; 52; 80$ và so với $\\frac{n}{4} = 20$ và $\\frac{n}{2} = 40$."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Số học sinh đạt điểm từ $6$ trở lên chiếm tỉ lệ $80\\%$.",
            "answer": true,
            "explanation": "Đúng. Số học sinh đạt từ $6$ điểm trở lên là $36 + 28 = 64$, chiếm $\\frac{64}{80} = 80\\%$."
          },
          {
            "label": "b",
            "text": "Nhóm chứa trung vị của mẫu số liệu là nhóm $[4; 6)$.",
            "answer": false,
            "explanation": "Sai. $\\frac{n}{2} = 40$; tích lũy là $4; 16; 52$, nên nhóm chứa trung vị là $[6; 8)$."
          },
          {
            "label": "c",
            "text": "Điểm kiểm tra trung bình của $80$ học sinh bằng $7,2$ điểm.",
            "answer": true,
            "explanation": "Đúng. $\\bar{x} = \\frac{3 \\cdot 4 + 5 \\cdot 12 + 7 \\cdot 36 + 9 \\cdot 28}{80} = \\frac{576}{80} = 7,2$ điểm."
          },
          {
            "label": "d",
            "text": "Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu thuộc nhóm $[4; 6)$.",
            "answer": false,
            "explanation": "Sai. $\\frac{n}{4} = 20$. Tích lũy hết nhóm $[4; 6)$ mới là $4 + 12 = 16 < 20$, nên $Q_1$ thuộc nhóm $[6; 8)$."
          }
        ],
        "steps": [
          "Bước 1: Điểm $\\ge 6$ gồm $36 + 28 = 64$ HS ($\\frac{64}{80} = 80\\%$).",
          "Bước 2: $\\bar{x} = \\frac{12 + 60 + 252 + 252}{80} = \\frac{576}{80} = 7,2$.",
          "Bước 3: Cả $\\frac{n}{4} = 20$ và $\\frac{n}{2} = 40$ đều nằm giữa $16$ và $52$, nên đều thuộc nhóm $[6; 8)$."
        ]
      },
      {
        "id": "dc-toan11-q65",
        "origNum": 65,
        "part": 2,
        "chapter": "Chương III - Bài 8, 9. Mẫu số liệu ghép nhóm & Số đặc trưng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Thống kê số tiền tiết kiệm hàng tháng (triệu đồng) của $50$ hộ gia đình thu được bảng ghép nhóm sau: [[TABLE: Số tiền (triệu đồng) | [0; 3) | [3; 6) | [6; 9) | [9; 12) | [12; 15) ;; Số hộ gia đình | 6 | 12 | 20 | 8 | 4]] Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Tích lũy là $6; 18; 38; 46; 50$. Tính chính xác công thức $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m}\\cdot d$."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Cỡ mẫu số liệu là $50$ và độ dài mỗi nhóm là $3$ triệu đồng.",
            "answer": true,
            "explanation": "Đúng. $n = 6 + 12 + 20 + 8 + 4 = 50$ và độ dài mỗi nhóm bằng $3 - 0 = 3$ triệu đồng."
          },
          {
            "label": "b",
            "text": "Tần số của nhóm chứa mốt bằng $12$.",
            "answer": false,
            "explanation": "Sai. Nhóm chứa mốt là nhóm $[6; 9)$ có tần số lớn nhất bằng $20$ (không phải $12$)."
          },
          {
            "label": "c",
            "text": "Nhóm chứa trung vị của mẫu số liệu là nhóm $[6; 9)$.",
            "answer": true,
            "explanation": "Đúng. $\\frac{n}{2} = 25$; tần số tích lũy là $6; 18; 38$, do $18 < 25 \\le 38$ nên nhóm chứa trung vị là $[6; 9)$."
          },
          {
            "label": "d",
            "text": "Trung vị $M_e$ của mẫu số liệu bằng $7,5$ triệu đồng.",
            "answer": false,
            "explanation": "Sai. $M_e = 6 + \\frac{25 - 18}{20} \\cdot 3 = 6 + 1,05 = 7,05$ triệu đồng $\\neq 7,5$ triệu đồng."
          }
        ],
        "steps": [
          "Bước 1: $n = 50$, độ dài nhóm $d = 3$. Tần số lớn nhất (nhóm chứa mốt $[6; 9)$) là $20$.",
          "Bước 2: Nhóm chứa trung vị ($\\frac{n}{2}=25$) là $[6; 9)$, và $M_e = 6 + \\frac{25 - 18}{20}\\cdot 3 = 7,05$ triệu đồng."
        ]
      },
      {
        "id": "dc-toan11-q66",
        "origNum": 66,
        "part": 2,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song - Bài 14. Phép chiếu song song",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh bên $SA, SB, SC$. Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Chú ý bẫy ở ý d): khi phương chiếu $SA$ nằm ngay trong mặt phẳng $(SAB)$ thì hình chiếu của $\\Delta SAB$ suy biến thành đoạn thẳng!"
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Mặt phẳng $(MNP)$ song song với mặt phẳng đáy $(ABCD)$.",
            "answer": true,
            "explanation": "Đúng. Vì $MN \\parallel AB$, $NP \\parallel BC$ (đường trung bình $\\Delta SAB, \\Delta SBC$) và $MN \\cap NP = N$ nên $(MNP) \\parallel (ABCD)$."
          },
          {
            "label": "b",
            "text": "Giao tuyến của mặt phẳng $(SBD)$ và mặt phẳng $(MNP)$ là đường thẳng đi qua trung điểm của đoạn thẳng $SO$.",
            "answer": true,
            "explanation": "Đúng. Trong $\\Delta SAC$, $MP$ là đường trung bình nên cắt trung tuyến $SO$ tại trung điểm $I$ của $SO$. Do $I \\in SO \\subset (SBD)$ và $I \\in MP \\subset (MNP)$ nên giao tuyến $(SBD) \\cap (MNP)$ đi qua trung điểm $I$ của $SO$."
          },
          {
            "label": "c",
            "text": "Gọi $Q$ là giao điểm của đường thẳng $SD$ với mặt phẳng $(MNP)$. Khi đó, tứ giác $MNPQ$ là một hình bình hành.",
            "answer": true,
            "explanation": "Đúng. $(MNP) \\parallel (ABCD)$ cắt $SD$ tại trung điểm $Q$ của $SD$; ta có $MN \\parallel PQ \\parallel AB$ và $MN = PQ = \\frac{1}{2}AB$, nên $MNPQ$ là hình bình hành."
          },
          {
            "label": "d",
            "text": "Qua phép chiếu song song lên mặt phẳng đáy $(ABCD)$ theo phương chiếu là đường thẳng $SA$, hình chiếu của tam giác $SAB$ là một tam giác đồng dạng với tam giác $SAB$.",
            "answer": false,
            "explanation": "Sai. Vì phương chiếu là chính đường thẳng $SA \\subset (SAB)$, nên mọi điểm của $SA$ đều chiếu về $A$ và $B$ chiếu về $B$: hình chiếu của cả tam giác $SAB$ chỉ là **đoạn thẳng $AB$**, không phải tam giác!"
          }
        ],
        "steps": [
          "Bước 1: $MN \\parallel AB, NP \\parallel BC \\Rightarrow (MNP) \\parallel (ABCD)$ và $Q$ là trung điểm $SD \\Rightarrow MNPQ$ là hình bình hành.",
          "Bước 2: Trung điểm $I$ của $SO$ là giao điểm của $SO$ và $MP$, nên thuộc giao tuyến $(SBD) \\cap (MNP)$.",
          "Bước 3: Phương chiếu $SA$ song song/nằm trong $(SAB)$ nên hình chiếu của $\\Delta SAB$ lên $(ABCD)$ là đoạn thẳng $AB$ (ý d sai)."
        ]
      },
      {
        "id": "dc-toan11-q67",
        "origNum": 67,
        "part": 2,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song - Bài 14. Phép chiếu song song",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Gọi $M, N$ lần lượt là trung điểm của $AA'$ và $BB'$. Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Xác định ảnh của từng đỉnh $M, N, P$ dưới phép chiếu song song theo phương $AA'$."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Đường thẳng $MN$ song song với mặt phẳng $(A'B'C')$.",
            "answer": true,
            "explanation": "Đúng. Trong hình bình hành $ABB'A'$, $M, N$ là trung điểm $AA', BB'$ nên $MN \\parallel A'B' \\subset (A'B'C')$, suy ra $MN \\parallel (A'B'C')$."
          },
          {
            "label": "b",
            "text": "Mặt phẳng đi qua hai điểm $M, N$ và song song với $B'C'$ cắt cạnh $CC'$ tại trung điểm $P$ của $CC'$.",
            "answer": true,
            "explanation": "Đúng. Mặt phẳng qua $M, N$ song song $B'C'$ cắt $(BCC'B')$ theo giao tuyến qua $N$ song song $B'C'$, cắt $CC'$ tại trung điểm $P$."
          },
          {
            "label": "c",
            "text": "Mặt phẳng $(MNP)$ song song với mặt phẳng đáy $(ABC)$.",
            "answer": true,
            "explanation": "Đúng. Vì $MN \\parallel AB$, $NP \\parallel BC$ và $MN \\cap NP = N$ nên $(MNP) \\parallel (ABC)$."
          },
          {
            "label": "d",
            "text": "Hình chiếu song song của tam giác $MNP$ lên mặt phẳng $(ABC)$ theo phương chiếu $AA'$ có diện tích bằng một nửa diện tích tam giác $ABC$.",
            "answer": false,
            "explanation": "Sai. Vì $AA' \\parallel BB' \\parallel CC'$ nên phép chiếu theo phương $AA'$ biến $M \\to A, N \\to B, P \\to C$, do đó hình chiếu của $\\Delta MNP$ chính là $\\Delta ABC$ có diện tích **bằng** $S_{\\Delta ABC}$ (không phải một nửa)!"
          }
        ],
        "steps": [
          "Bước 1: $MN \\parallel A'B' \\parallel AB$ và $NP \\parallel B'C' \\parallel BC \\Rightarrow (MNP) \\parallel (ABC)$ (ý a, b, c đúng).",
          "Bước 2: Dưới phép chiếu theo phương $AA'$, $M \\to A, N \\to B, P \\to C$ nên hình chiếu của $\\Delta MNP$ trùng khít $\\Delta ABC$ (ý d sai)."
        ]
      },
      {
        "id": "dc-toan11-q68",
        "origNum": 68,
        "part": 2,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song - Bài 14. Phép chiếu song song",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Mặt phẳng $(\\alpha)$ song song với mặt phẳng đáy $(ABCD)$ cắt các cạnh bên $SA, SB, SC, SD$ lần lượt tại $A', B', C', D'$. Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Nhớ rằng 4 giao điểm $A', B', C', D'$ đồng phẳng trong $(\\alpha)$, và đường chiếu từ $S$ theo phương $SO$ cắt đáy tại $O$."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Tứ giác $A'B'C'D'$ là hình bình hành.",
            "answer": true,
            "explanation": "Đúng. Vì $(\\alpha) \\parallel (ABCD)$ nên $A'B' \\parallel AB \\parallel CD \\parallel C'D'$ và $A'D' \\parallel AD \\parallel BC \\parallel B'C'$, suy ra $A'B'C'D'$ là hình bình hành."
          },
          {
            "label": "b",
            "text": "Theo định lí Thalès trong không gian, ta có tỉ số $\\frac{SA'}{SA} = \\frac{SB'}{SB} = \\frac{SC'}{SC} = \\frac{SD'}{SD}$.",
            "answer": true,
            "explanation": "Đúng. Do $(\\alpha) \\parallel (ABCD)$ cắt các cạnh bên xuất phát từ $S$ nên các tỉ số tương ứng bằng nhau theo định lí Thalès."
          },
          {
            "label": "c",
            "text": "Đường thẳng $A'C'$ và đường thẳng $B'D'$ chéo nhau trong không gian.",
            "answer": false,
            "explanation": "Sai. Bốn điểm $A', B', C', D'$ cùng nằm trong mặt phẳng $(\\alpha)$ và lập thành hình bình hành, nên hai đường chéo $A'C'$ và $B'D'$ **cắt nhau**."
          },
          {
            "label": "d",
            "text": "Phép chiếu song song theo phương $SO$ lên mặt phẳng đáy $(ABCD)$ biến điểm $S$ thành đỉnh $A$.",
            "answer": false,
            "explanation": "Sai. Đường thẳng qua $S$ có phương $SO$ cắt $(ABCD)$ tại tâm $O$, nên hình chiếu của $S$ là **điểm $O$** (không phải $A$)."
          }
        ],
        "steps": [
          "Bước 1: $(\\alpha) \\parallel (ABCD) \\Rightarrow A'B'C'D'$ là hình bình hành và $\\frac{SA'}{SA} = \\frac{SB'}{SB} = \\frac{SC'}{SC} = \\frac{SD'}{SD}$.",
          "Bước 2: $A'C'$ và $B'D'$ cắt nhau (đồng phẳng trong $(\\alpha)$); hình chiếu của $S$ theo phương $SO$ lên $(ABCD)$ là $O$."
        ]
      },
      {
        "id": "dc-toan11-q69",
        "origNum": 69,
        "part": 2,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song - Bài 14. Phép chiếu song song",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Trong hình hộp, hai mặt chéo $(BDA')$ và $(B'D'C)$ luôn song song với nhau."
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Mặt phẳng $(BDA')$ song song với mặt phẳng $(B'D'C)$.",
            "answer": true,
            "explanation": "Đúng. Ta có $BD \\parallel B'D'$ và $A'B \\parallel D'C$ (vì $A'BCD'$ là hình bình hành), suy ra $(BDA') \\parallel (B'D'C)$."
          },
          {
            "label": "b",
            "text": "Mặt phẳng $(BDA')$ và mặt phẳng $(B'D'C)$ cắt nhau theo một giao tuyến đi qua tâm của hình hộp.",
            "answer": false,
            "explanation": "Sai. Vì $(BDA') \\parallel (B'D'C)$ là hai mặt phẳng song song phân biệt nên không có điểm chung."
          },
          {
            "label": "c",
            "text": "Đường thẳng $BD$ song song với mặt phẳng $(B'D'C)$.",
            "answer": true,
            "explanation": "Đúng. Vì $BD \\parallel B'D' \\subset (B'D'C)$ và $BD \\not\\subset (B'D'C)$."
          },
          {
            "label": "d",
            "text": "Phép chiếu song song lên mặt phẳng $(ABCD)$ theo phương chiếu là đường thẳng $CC'$ biến tam giác $A'B'C'$ thành tam giác $ABC$.",
            "answer": true,
            "explanation": "Đúng. Vì $AA' \\parallel BB' \\parallel CC'$ nên $A' \\to A, B' \\to B, C' \\to C$, suy ra $\\Delta A'B'C'$ chiếu thành $\\Delta ABC$."
          }
        ],
        "steps": [
          "Bước 1: $BD \\parallel B'D'$ và $A'B \\parallel D'C \\Rightarrow (BDA') \\parallel (B'D'C)$ và $BD \\parallel (B'D'C)$ (ý a, c đúng; ý b sai).",
          "Bước 2: Chiếu theo phương $CC'$ lên $(ABCD)$ biến $A', B', C'$ lần lượt thành $A, B, C$ (ý d đúng)."
        ]
      },
      {
        "id": "dc-toan11-q70",
        "origNum": 70,
        "part": 2,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song - Bài 14. Phép chiếu song song",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho tứ diện $ABCD$. Gọi $G_1, G_2$ lần lượt là trọng tâm của các tam giác $BCD$ và $ACD$. Xét tính Đúng hoặc Sai của các mệnh đề sau:",
        "hints": [
          "Chú ý bẫy kinh điển ở ý d): đường thẳng $G_1G_2$ song song với chính phương chiếu $AB$!"
        ],
        "subItems": [
          {
            "label": "a",
            "text": "Đường thẳng $G_1G_2$ song song với đường thẳng $AB$.",
            "answer": true,
            "explanation": "Đúng. Gọi $M$ là trung điểm $CD$. Trong $\\Delta MAB$ có $\\frac{MG_1}{MB} = \\frac{MG_2}{MA} = \\frac{1}{3} \\Rightarrow G_1G_2 \\parallel AB$."
          },
          {
            "label": "b",
            "text": "Đường thẳng $G_1G_2$ cắt mặt phẳng $(ABC)$ tại trọng tâm của tam giác $ABC$.",
            "answer": false,
            "explanation": "Sai. Vì $G_1G_2 \\parallel AB \\subset (ABC)$ và $G_1G_2 \\not\\subset (ABC)$ nên $G_1G_2 \\parallel (ABC)$, không cắt $(ABC)$."
          },
          {
            "label": "c",
            "text": "Tỉ số độ dài $\\frac{G_1G_2}{AB} = \\frac{1}{3}$.",
            "answer": true,
            "explanation": "Đúng. Theo định lí Thalès trong $\\Delta MAB$: $\\frac{G_1G_2}{AB} = \\frac{MG_1}{MB} = \\frac{1}{3}$."
          },
          {
            "label": "d",
            "text": "Hình chiếu song song của đoạn thẳng $G_1G_2$ lên mặt phẳng $(BCD)$ theo phương chiếu $AB$ là một đoạn thẳng có độ dài bằng $\\frac{1}{3}AB$.",
            "answer": false,
            "explanation": "Sai. Vì $G_1G_2 \\parallel AB$ trùng với chính phương chiếu $AB$ nên mọi điểm trên đoạn $G_1G_2$ đều chiếu về **duy nhất 1 điểm $G_1$** (độ dài bằng $0$, không phải $\\frac{1}{3}AB$)!"
          }
        ],
        "steps": [
          "Bước 1: Gọi $M$ là trung điểm $CD$. Do $\\frac{MG_1}{MB} = \\frac{MG_2}{MA} = \\frac{1}{3}$ nên $G_1G_2 \\parallel AB$ và $G_1G_2 = \\frac{1}{3}AB$ (ý a, c đúng).",
          "Bước 2: Vì $G_1G_2 \\parallel AB \\subset (ABC) \\Rightarrow G_1G_2 \\parallel (ABC)$ (ý b sai).",
          "Bước 3: Vì $G_1G_2 \\parallel AB$ (song song phương chiếu) nên hình chiếu của $G_1G_2$ lên $(BCD)$ chỉ là điểm $G_1$ (ý d sai)."
        ]
      },
      {
        "id": "dc-toan11-q71",
        "origNum": 71,
        "part": 3,
        "chapter": "Chương I - Bài 4. Phương trình lượng giác cơ bản",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Tìm số nghiệm của phương trình lượng giác $\\sin\\left(2x - \\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$ trên đoạn $[0; 2\\pi]$.",
        "hints": [
          "Giải $\\sin u = \\sin\\frac{\\pi}{4} \\Leftrightarrow u = \\frac{\\pi}{4} + k2\\pi$ hoặc $u = \\frac{3\\pi}{4} + k2\\pi$, rồi đếm số nguyên $k$ sao cho $x \\in [0; 2\\pi]$."
        ],
        "shortAnswer": "4",
        "acceptedAnswers": [
          "4"
        ],
        "steps": [
          "Bước 1: $\\sin\\left(2x - \\frac{\\pi}{4}\\right) = \\sin\\frac{\\pi}{4} \\Leftrightarrow 2x - \\frac{\\pi}{4} = \\frac{\\pi}{4} + k2\\pi$ hoặc $2x - \\frac{\\pi}{4} = \\frac{3\\pi}{4} + k2\\pi$.",
          "Bước 2: Suy ra $x = \\frac{\\pi}{4} + k\\pi$ hoặc $x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.",
          "Bước 3: Trên đoạn $[0; 2\\pi]$: họ 1 cho $k \\in \\{0; 1\\}$ ($x = \\frac{\\pi}{4}, \\frac{5\\pi}{4}$); họ 2 cho $k \\in \\{0; 1\\}$ ($x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$). Tổng cộng có $4$ nghiệm."
        ]
      },
      {
        "id": "dc-toan11-q72",
        "origNum": 72,
        "part": 3,
        "chapter": "Chương I - Bài 4. Phương trình lượng giác cơ bản",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Tìm số nghiệm của phương trình lượng giác $\\cos\\left(3x + \\frac{\\pi}{6}\\right) = -\\frac{1}{2}$ thuộc đoạn $[0; \\pi]$.",
        "hints": [
          "Áp dụng $\\cos u = \\cos\\frac{2\\pi}{3} \\Leftrightarrow u = \\pm\\frac{2\\pi}{3} + k2\\pi$, rồi giải bất phương trình $0 \\le x \\le \\pi$."
        ],
        "shortAnswer": "3",
        "acceptedAnswers": [
          "3"
        ],
        "steps": [
          "Bước 1: $\\cos\\left(3x + \\frac{\\pi}{6}\\right) = \\cos\\frac{2\\pi}{3} \\Leftrightarrow 3x + \\frac{\\pi}{6} = \\pm\\frac{2\\pi}{3} + k2\\pi$.",
          "Bước 2: Suy ra $x = \\frac{\\pi}{6} + k\\frac{2\\pi}{3}$ hoặc $x = -\\frac{5\\pi}{18} + k\\frac{2\\pi}{3}\\ (k \\in \\mathbb{Z})$.",
          "Bước 3: Trên $[0; \\pi]$: họ 1 nhận $k \\in \\{0; 1\\}$ ($x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$); họ 2 nhận $k = 1$ ($x = \\frac{7\\pi}{18}$). Vậy có $3$ nghiệm."
        ]
      },
      {
        "id": "dc-toan11-q73",
        "origNum": 73,
        "part": 3,
        "chapter": "Chương I - Bài 4. Phương trình lượng giác cơ bản",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Tìm số nghiệm của phương trình lượng giác $\\sin\\left(2x + \\frac{\\pi}{3}\\right) = -\\frac{1}{2}$ thuộc đoạn $[0; 2\\pi]$.",
        "hints": [
          "Viết $-\\frac{1}{2} = \\sin\\left(-\\frac{\\pi}{6}\\right)$, giải 2 họ nghiệm rồi đếm số giá trị $k \\in \\mathbb{Z}$ thỏa $0 \\le x \\le 2\\pi$."
        ],
        "shortAnswer": "4",
        "acceptedAnswers": [
          "4"
        ],
        "steps": [
          "Bước 1: $\\sin\\left(2x + \\frac{\\pi}{3}\\right) = \\sin\\left(-\\frac{\\pi}{6}\\right) \\Leftrightarrow 2x + \\frac{\\pi}{3} = -\\frac{\\pi}{6} + k2\\pi$ hoặc $2x + \\frac{\\pi}{3} = \\frac{7\\pi}{6} + k2\\pi$.",
          "Bước 2: Suy ra $x = -\\frac{\\pi}{4} + k\\pi$ hoặc $x = \\frac{5\\pi}{12} + k\\pi\\ (k \\in \\mathbb{Z})$.",
          "Bước 3: Trên $[0; 2\\pi]$: họ 1 cho $k \\in \\{1; 2\\}$ ($\\frac{3\\pi}{4}, \\frac{7\\pi}{4}$); họ 2 cho $k \\in \\{0; 1\\}$ ($\\frac{5\\pi}{12}, \\frac{17\\pi}{12}$). Vậy có $4$ nghiệm."
        ]
      },
      {
        "id": "dc-toan11-q74",
        "origNum": 74,
        "part": 3,
        "chapter": "Chương I - Bài 4. Phương trình lượng giác cơ bản",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Số nghiệm của phương trình $\\tan\\left(x + \\frac{\\pi}{3}\\right) = \\sqrt{3}$ thuộc khoảng $(0; 3\\pi)$ là bao nhiêu?",
        "hints": [
          "Chú ý khoảng mở $(0; 3\\pi)$ KHÔNG lấy hai đầu mút $0$ và $3\\pi$!"
        ],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2"
        ],
        "steps": [
          "Bước 1: $\\tan\\left(x + \\frac{\\pi}{3}\\right) = \\tan\\frac{\\pi}{3} \\Leftrightarrow x + \\frac{\\pi}{3} = \\frac{\\pi}{3} + k\\pi \\Leftrightarrow x = k\\pi\\ (k \\in \\mathbb{Z})$.",
          "Bước 2: Vì $x \\in (0; 3\\pi)$ nên $0 < k\\pi < 3\\pi \\Leftrightarrow 0 < k < 3 \\Rightarrow k \\in \\{1; 2\\}$ ($x = \\pi, 2\\pi$). Vậy có $2$ nghiệm."
        ]
      },
      {
        "id": "dc-toan11-q75",
        "origNum": 75,
        "part": 3,
        "chapter": "Chương I - Bài 4. Phương trình lượng giác cơ bản",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Tìm số nghiệm của phương trình lượng giác $\\cos\\left(2x - \\frac{\\pi}{4}\\right) = -\\frac{\\sqrt{2}}{2}$ trên đoạn $[0; \\pi]$.",
        "hints": [
          "Viết $-\\frac{\\sqrt{2}}{2} = \\cos\\frac{3\\pi}{4}$, suy ra $2x - \\frac{\\pi}{4} = \\pm\\frac{3\\pi}{4} + k2\\pi$."
        ],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2"
        ],
        "steps": [
          "Bước 1: $2x - \\frac{\\pi}{4} = \\pm\\frac{3\\pi}{4} + k2\\pi \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi$ hoặc $x = -\\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.",
          "Bước 2: Trên $[0; \\pi]$: họ 1 nhận $k = 0$ ($x = \\frac{\\pi}{2}$); họ 2 nhận $k = 1$ ($x = \\frac{3\\pi}{4}$). Vậy có $2$ nghiệm."
        ]
      },
      {
        "id": "dc-toan11-q76",
        "origNum": 76,
        "part": 3,
        "chapter": "Chương V - Bài 17. Hàm số liên tục",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{khi } x \\neq 3 \\\\ 2m + 1 & \\text{khi } x = 3 \\end{cases}$. Tìm giá trị của tham số $m$ để hàm số liên tục tại điểm $x_0 = 3$ (kết quả viết dưới dạng số thập phân).",
        "hints": [
          "Hàm số liên tục tại $x_0 = 3 \\Leftrightarrow \\lim_{x \\to 3} f(x) = f(3)$."
        ],
        "shortAnswer": "2,5",
        "acceptedAnswers": [
          "2,5",
          "2.5",
          "5/2"
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$.",
          "Bước 2: $f(3) = 2m + 1$. Để liên tục tại $x_0 = 3$: $2m + 1 = 6 \\Leftrightarrow m = \\frac{5}{2} = 2,5$."
        ]
      },
      {
        "id": "dc-toan11-q77",
        "origNum": 77,
        "part": 3,
        "chapter": "Chương V - Bài 17. Hàm số liên tục",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{khi } x \\neq 2 \\\\ 3m - 2 & \\text{khi } x = 2 \\end{cases}$. Tìm giá trị của tham số $m$ để hàm số liên tục tại điểm $x_0 = 2$.",
        "hints": [
          "Rút gọn $\\frac{x^2 - 4}{x - 2} = x + 2$ rồi cho giới hạn bằng $f(2) = 3m - 2$."
        ],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2"
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} (x + 2) = 4$.",
          "Bước 2: Để hàm số liên tục tại $x_0 = 2$: $3m - 2 = 4 \\Leftrightarrow 3m = 6 \\Leftrightarrow m = 2$."
        ]
      },
      {
        "id": "dc-toan11-q78",
        "origNum": 78,
        "part": 3,
        "chapter": "Chương V - Bài 17. Hàm số liên tục",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - x - 2}{x - 2} & \\text{khi } x \\neq 2 \\\\ m^2 - 1 & \\text{khi } x = 2 \\end{cases}$. Tìm giá trị dương của tham số $m$ để hàm số liên tục tại điểm $x_0 = 2$.",
        "hints": [
          "Phân tích tử thức $x^2 - x - 2 = (x - 2)(x + 1)$ và chú ý đề yêu cầu giá trị **dương** của $m$."
        ],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2"
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 2} \\frac{(x - 2)(x + 1)}{x - 2} = \\lim_{x \\to 2} (x + 1) = 3$.",
          "Bước 2: Liên tục tại $x_0 = 2 \\Leftrightarrow m^2 - 1 = 3 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$. Vì $m > 0$ nên chọn $m = 2$."
        ]
      },
      {
        "id": "dc-toan11-q79",
        "origNum": 79,
        "part": 3,
        "chapter": "Chương V - Bài 17. Hàm số liên tục",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hàm số $f(x) = \\begin{cases} \\frac{\\sqrt{x + 3} - 2}{x - 1} & \\text{khi } x \\neq 1 \\\\ m & \\text{khi } x = 1 \\end{cases}$. Tìm giá trị của tham số $m$ để hàm số liên tục tại điểm $x_0 = 1$ (kết quả viết dưới dạng số thập phân).",
        "hints": [
          "Nhân lượng liên hợp $(\\sqrt{x + 3} + 2)$ cho cả tử và mẫu để khử nhân tử $(x - 1)$."
        ],
        "shortAnswer": "0,25",
        "acceptedAnswers": [
          "0,25",
          "0.25",
          "1/4"
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 1} \\frac{(\\sqrt{x + 3} - 2)(\\sqrt{x + 3} + 2)}{(x - 1)(\\sqrt{x + 3} + 2)} = \\lim_{x \\to 1} \\frac{1}{\\sqrt{x + 3} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4} = 0,25$.",
          "Bước 2: Để liên tục tại $x_0 = 1$ thì $m = 0,25$."
        ]
      },
      {
        "id": "dc-toan11-q80",
        "origNum": 80,
        "part": 3,
        "chapter": "Chương V - Bài 17. Hàm số liên tục",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - 16}{x - 4} & \\text{khi } x \\neq 4 \\\\ 2m + 4 & \\text{khi } x = 4 \\end{cases}$. Tìm giá trị của tham số $m$ để hàm số liên tục tại điểm $x_0 = 4$.",
        "hints": [
          "Rút gọn $\\frac{x^2 - 16}{x - 4} = x + 4$ rồi cho giới hạn bằng $f(4) = 2m + 4$."
        ],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2"
        ],
        "steps": [
          "Bước 1: $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4} = \\lim_{x \\to 4} (x + 4) = 8$.",
          "Bước 2: Liên tục tại $x_0 = 4 \\Leftrightarrow 2m + 4 = 8 \\Leftrightarrow m = 2$."
        ]
      },
      {
        "id": "dc-toan11-q81",
        "origNum": 81,
        "part": 3,
        "chapter": "Chương III - Bài 9. Các số đặc trưng",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Một cửa hàng hoa quả đóng gói cam theo khối lượng (đơn vị: gam). Mẫu ghép nhóm của $50$ quả cam được ghi lại theo bảng tần số sau: [[TABLE: Khối lượng (gam) | [120; 130) | [130; 140) | [140; 150) | [150; 160) | [160; 170) ;; Số quả cam | 6 | 14 | 18 | 8 | 4]] Cửa hàng muốn chọn $25\\%$ số quả cam nặng nhất để đóng hộp quà biếu cao cấp. Hỏi ngưỡng khối lượng tối thiểu của một quả cam được chọn là bao nhiêu gam (làm tròn kết quả đến hàng đơn vị)?",
        "hints": [
          "Ngưỡng $25\\%$ nặng nhất chính là tứ phân vị thứ ba $Q_3$ (ứng với $\\frac{3n}{4} = 37,5$)."
        ],
        "shortAnswer": "150",
        "acceptedAnswers": [
          "150"
        ],
        "steps": [
          "Bước 1: Cỡ mẫu $n = 50 \\Rightarrow \\frac{3n}{4} = 37,5$. Tần số tích lũy là $6; 20; 38; 46; 50$.",
          "Bước 2: Nhóm chứa $Q_3$ là $[140; 150)$ (tích lũy trước đó là $20$, tần số nhóm là $18$, độ dài $10$).",
          "Bước 3: $Q_3 = 140 + \\frac{37,5 - 20}{18} \\cdot 10 = 140 + \\frac{175}{18} \\approx 149,72 \\approx 150$ (gam)."
        ]
      },
      {
        "id": "dc-toan11-q82",
        "origNum": 82,
        "part": 3,
        "chapter": "Chương III - Bài 9. Các số đặc trưng",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Một vườn ươm giống lâm nghiệp đo chiều cao của $40$ cây con (đơn vị: cm) thu được mẫu số liệu ghép nhóm theo bảng tần số sau: [[TABLE: Chiều cao (cm) | [20; 30) | [30; 40) | [40; 50) | [50; 60) | [60; 70) ;; Số cây con | 4 | 10 | 16 | 7 | 3]] Vườn ươm dự định loại bỏ $25\\%$ số cây thấp nhất để đảm bảo chất lượng xuất vườn. Hỏi những cây có chiều cao dưới bao nhiêu cm sẽ bị loại?",
        "hints": [
          "Ngưỡng $25\\%$ thấp nhất chính là tứ phân vị thứ nhất $Q_1$ (ứng với $\\frac{n}{4} = 10$)."
        ],
        "shortAnswer": "36",
        "acceptedAnswers": [
          "36"
        ],
        "steps": [
          "Bước 1: Cỡ mẫu $n = 40 \\Rightarrow \\frac{n}{4} = 10$. Tần số tích lũy là $4; 14; 30; 37; 40$.",
          "Bước 2: Nhóm chứa $Q_1$ là $[30; 40)$ (tích lũy trước đó là $4$, tần số nhóm là $10$, độ dài $10$).",
          "Bước 3: $Q_1 = 30 + \\frac{10 - 4}{10} \\cdot 10 = 30 + 6 = 36$ (cm)."
        ]
      },
      {
        "id": "dc-toan11-q83",
        "origNum": 83,
        "part": 3,
        "chapter": "Chương III - Bài 9. Các số đặc trưng",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Khảo sát thời gian tự học trong ngày (phút) của $60$ học sinh thu được bảng ghép nhóm sau: [[TABLE: Thời gian (phút) | [20; 40) | [40; 60) | [60; 80) | [80; 100) | [100; 120) ;; Số học sinh | 8 | 14 | 20 | 12 | 6]] Nhà trường muốn tuyên dương $25\\%$ học sinh có thời gian tự học mỗi ngày nhiều nhất. Hỏi học sinh cần tự học ít nhất bao nhiêu phút mỗi ngày để được tuyên dương?",
        "hints": [
          "Ngưỡng $25\\%$ nhiều nhất chính là tứ phân vị thứ ba $Q_3$ (ứng với $\\frac{3n}{4} = 45$)."
        ],
        "shortAnswer": "85",
        "acceptedAnswers": [
          "85"
        ],
        "steps": [
          "Bước 1: Cỡ mẫu $n = 60 \\Rightarrow \\frac{3n}{4} = 45$. Tần số tích lũy là $8; 22; 42; 54; 60$.",
          "Bước 2: Nhóm chứa $Q_3$ là $[80; 100)$ (tích lũy trước đó là $42$, tần số nhóm là $12$, độ dài $20$).",
          "Bước 3: $Q_3 = 80 + \\frac{45 - 42}{12} \\cdot 20 = 80 + 5 = 85$ (phút)."
        ]
      },
      {
        "id": "dc-toan11-q84",
        "origNum": 84,
        "part": 3,
        "chapter": "Chương III - Bài 9. Các số đặc trưng",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Thống kê năng suất lúa (tạ/ha) của $40$ thửa ruộng thu được bảng ghép nhóm sau: [[TABLE: Năng suất (tạ/ha) | [40; 50) | [50; 60) | [60; 70) | [70; 80) ;; Số thửa ruộng | 4 | 12 | 16 | 8]] Hợp tác xã đặt mục tiêu năng suất trung bình toàn vùng đạt $65$ tạ/ha. Hỏi năng suất trung bình thực tế của $40$ thửa ruộng trên còn thiếu bao nhiêu tạ/ha so với mục tiêu?",
        "hints": [
          "Tính năng suất trung bình $\\bar{x}$ rồi lấy $65 - \\bar{x}$."
        ],
        "shortAnswer": "3",
        "acceptedAnswers": [
          "3"
        ],
        "steps": [
          "Bước 1: Giá trị đại diện các nhóm là $45; 55; 65; 75$.",
          "Bước 2: Năng suất trung bình thực tế: $\\bar{x} = \\frac{45 \\cdot 4 + 55 \\cdot 12 + 65 \\cdot 16 + 75 \\cdot 8}{40} = \\frac{2480}{40} = 62$ (tạ/ha).",
          "Bước 3: Còn thiếu so với mục tiêu: $65 - 62 = 3$ (tạ/ha)."
        ]
      },
      {
        "id": "dc-toan11-q85",
        "origNum": 85,
        "part": 3,
        "chapter": "Chương III - Bài 9. Các số đặc trưng",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Khảo sát cự ly chạy (đơn vị: km) của $50$ người tham gia giải chạy bộ thu được bảng số liệu sau: [[TABLE: Cự ly (km) | [0; 5) | [5; 10) | [10; 15) | [15; 20) | [20; 25) ;; Số người | 5 | 12 | 20 | 10 | 3]] Ban tổ chức lấy cự ly phổ biến nhất làm cự ly tiêu chuẩn của giải chạy. So với cự ly mục tiêu $15\\text{ km}$, cự ly tiêu chuẩn này còn thấp hơn bao nhiêu km (làm tròn kết quả đến hàng phần mười)?",
        "hints": [
          "\"Cự ly phổ biến nhất\" chính là **mốt $M_o$** của mẫu số liệu ghép nhóm; tính $M_o$ rồi lấy $15 - M_o$."
        ],
        "shortAnswer": "2,8",
        "acceptedAnswers": [
          "2,8",
          "2.8"
        ],
        "steps": [
          "Bước 1: Nhóm chứa mốt là $[10; 15)$ với $u_m = 10, d = 5, n_m = 20, n_{m-1} = 12, n_{m+1} = 10$.",
          "Bước 2: $M_o = 10 + \\frac{20 - 12}{(20 - 12) + (20 - 10)} \\cdot 5 = 10 + \\frac{8}{18} \\cdot 5 = 10 + \\frac{20}{9} \\approx 12,222$ (km).",
          "Bước 3: Thấp hơn mục tiêu $15\\text{ km}$ là: $15 - 12,222 = 2,778 \\approx 2,8$ (km)."
        ]
      },
      {
        "id": "dc-toan11-q86",
        "origNum": 86,
        "part": 3,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số (Cấp số nhân lùi vô hạn)",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hình vuông $C_1$ có cạnh bằng $4\\text{ cm}$. Dựng hình vuông $C_2$ có các đỉnh là trung điểm các cạnh của hình vuông $C_1$. Tiếp tục dựng hình vuông $C_3$ có các đỉnh là trung điểm các cạnh của $C_2$, ... Quá trình tiếp diễn vô hạn lần. Gọi $S_n$ là diện tích hình vuông $C_n$. Tính tổng diện tích $S = S_1 + S_2 + S_3 + \\dots$ (kết quả tính theo đơn vị $\\text{cm}^2$ và làm tròn đến hàng đơn vị).",
        "hints": [
          "Diện tích mỗi hình vuông sau bằng $\\frac{1}{2}$ diện tích hình vuông trước ($q = \\frac{1}{2}$). Dùng tổng CSN lùi vô hạn $S = \\frac{S_1}{1 - q}$."
        ],
        "shortAnswer": "32",
        "acceptedAnswers": [
          "32"
        ],
        "steps": [
          "Bước 1: $S_1 = 4^2 = 16\\text{ (cm}^2)$. Hình vuông sau có cạnh bằng $\\frac{\\sqrt{2}}{2}$ cạnh trước nên diện tích giảm một nửa: $q = \\frac{1}{2}$.",
          "Bước 2: Tổng diện tích $S = \\frac{S_1}{1 - q} = \\frac{16}{1 - \\frac{1}{2}} = 32\\text{ (cm}^2)$."
        ]
      },
      {
        "id": "dc-toan11-q87",
        "origNum": 87,
        "part": 3,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số (Cấp số nhân lùi vô hạn)",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho tam giác đều $A_1B_1C_1$ có cạnh bằng $12\\text{ cm}$. Dựng tam giác đều $A_2B_2C_2$ có các đỉnh là trung điểm các cạnh của $A_1B_1C_1$. Quá trình dựng tam giác đều trung điểm cứ tiếp diễn vô hạn lần. Gọi $P_n$ là chu vi của tam giác $A_nB_nC_n$. Tính tổng chu vi $P = P_1 + P_2 + P_3 + \\dots$ (kết quả tính theo đơn vị $\\text{cm}$ và làm tròn đến hàng đơn vị).",
        "hints": [
          "Cạnh mỗi tam giác sau bằng $\\frac{1}{2}$ cạnh trước nên chu vi lập thành CSN lùi vô hạn với $P_1 = 3 \\cdot 12 = 36$, $q = \\frac{1}{2}$."
        ],
        "shortAnswer": "72",
        "acceptedAnswers": [
          "72"
        ],
        "steps": [
          "Bước 1: Chu vi tam giác đầu tiên $P_1 = 3 \\cdot 12 = 36\\text{ cm}$. Vì nối các trung điểm nên chu vi mỗi tam giác sau bằng $\\frac{1}{2}$ chu vi tam giác trước ($q = \\frac{1}{2}$).",
          "Bước 2: Tổng chu vi $P = \\frac{P_1}{1 - q} = \\frac{36}{1 - \\frac{1}{2}} = 72\\text{ (cm)}$."
        ]
      },
      {
        "id": "dc-toan11-q88",
        "origNum": 88,
        "part": 3,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số (Cấp số nhân lùi vô hạn)",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Một quả bóng rơi tự do từ độ cao $6\\text{ m}$ xuống sàn nhà. Mỗi lần chạm sàn, bóng nảy lên đạt độ cao bằng $\\frac{2}{3}$ độ cao lần rơi trước. Giả sử bóng chuyển động hoàn toàn theo phương thẳng đứng, tính tổng quãng đường (tính bằng mét) bóng di chuyển từ lúc thả đến khi dừng hẳn (làm tròn kết quả đến hàng đơn vị).",
        "hints": [
          "Lượt rơi đầu tiên đi 1 chiều ($h_0 = 6\\text{ m}$); từ lần nảy thứ nhất trở đi mỗi nhịp đi 2 chiều (lên + xuống): $S = h_0 + 2\\cdot \\frac{h_0 q}{1 - q}$."
        ],
        "shortAnswer": "30",
        "acceptedAnswers": [
          "30"
        ],
        "steps": [
          "Bước 1: Quãng đường rơi ban đầu $h_0 = 6\\text{ m}$. Các độ cao nảy lên lập thành CSN lùi vô hạn: $h_1 = 6 \\cdot \\frac{2}{3} = 4\\text{ m}$, công bội $q = \\frac{2}{3}$.",
          "Bước 2: Mỗi lần nảy lên độ cao $h_k$ bóng lại rơi xuống $h_k$, nên $S = h_0 + 2(h_1 + h_2 + \\dots) = 6 + 2 \\cdot \\frac{4}{1 - \\frac{2}{3}} = 6 + 2 \\cdot 12 = 30\\text{ (m)}$."
        ]
      },
      {
        "id": "dc-toan11-q89",
        "origNum": 89,
        "part": 3,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số (Cấp số nhân lùi vô hạn)",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Thả một quả bóng từ độ cao $9\\text{ m}$ xuống đất. Sau mỗi lần chạm đất, bóng nảy lên độ cao bằng $\\frac{1}{2}$ độ cao trước đó. Tính tổng quãng đường quả bóng di chuyển (tính bằng mét) cho đến khi nằm yên trên mặt đất (làm tròn kết quả đến hàng đơn vị).",
        "hints": [
          "Áp dụng $S = h_0 + 2 \\cdot \\frac{h_1}{1 - q}$ với $h_0 = 9$, $h_1 = 4,5$, $q = \\frac{1}{2}$."
        ],
        "shortAnswer": "27",
        "acceptedAnswers": [
          "27"
        ],
        "steps": [
          "Bước 1: Quãng đường rơi đầu tiên là $9\\text{ m}$. Lần nảy đầu đạt $h_1 = \\frac{9}{2} = 4,5\\text{ m}$, công bội $q = \\frac{1}{2}$.",
          "Bước 2: $S = 9 + 2 \\cdot \\frac{4,5}{1 - \\frac{1}{2}} = 9 + 2 \\cdot 9 = 27\\text{ (m)}$."
        ]
      },
      {
        "id": "dc-toan11-q90",
        "origNum": 90,
        "part": 3,
        "chapter": "Chương V - Bài 15. Giới hạn của dãy số (Cấp số nhân lùi vô hạn)",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Cho hình tròn $O_1$ có diện tích bằng $20\\pi\\text{ cm}^2$. Hình tròn $O_2$ có bán kính bằng $\\frac{1}{2}$ bán kính của $O_1$. Tiếp tục dựng hình tròn $O_3$ có bán kính bằng $\\frac{1}{2}$ bán kính $O_2$, ... Gọi $S$ là tổng diện tích của tất cả các hình tròn, tính $\\frac{S}{\\pi}$, kết quả làm tròn đến hàng phần mười.",
        "hints": [
          "Bán kính giảm $\\frac{1}{2}$ lần thì diện tích ($\\pi R^2$) giảm $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$ lần!"
        ],
        "shortAnswer": "26,7",
        "acceptedAnswers": [
          "26,7",
          "26.7",
          "80/3"
        ],
        "steps": [
          "Bước 1: Diện tích hình tròn đầu $S_1 = 20\\pi$. Do $R_{n+1} = \\frac{1}{2}R_n$ nên $S_{n+1} = \\frac{1}{4}S_n$ (công bội $q = \\frac{1}{4}$).",
          "Bước 2: Tổng diện tích $S = \\frac{20\\pi}{1 - \\frac{1}{4}} = \\frac{80\\pi}{3} \\Rightarrow \\frac{S}{\\pi} = \\frac{80}{3} \\approx 26,7$."
        ]
      }
    ],
    "essays": [
      {
        "id": "dc-toan11-e91",
        "origNum": 91,
        "chapter": "Chương V - Giới hạn dãy số (B15) & Giới hạn hàm số (B16)",
        "stem": "Thực hiện tính các giới hạn sau:\na) Tính $L = \\lim \\frac{4n^2 - 3n + 1}{2n^2 + 5n - 7}$.\nb) Tính $I = \\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x - 2}$.",
        "steps": [
          "a) Chia cả tử và mẫu cho $n^2$: $L = \\lim \\frac{4 - \\frac{3}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n} - \\frac{7}{n^2}} = \\frac{4}{2} = 2$.",
          "b) Phân tích tử thức $x^2 - 5x + 6 = (x - 2)(x - 3)$: $I = \\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{x - 2} = \\lim_{x \\to 2} (x - 3) = 2 - 3 = -1$."
        ],
        "finalAnswer": "a) $L = 2$; b) $I = -1$."
      },
      {
        "id": "dc-toan11-e92",
        "origNum": 92,
        "chapter": "Chương V - Giới hạn dãy số (B15) & Giới hạn hàm số (B16)",
        "stem": "Thực hiện tính các giới hạn sau:\na) Tính $L = \\lim \\frac{5n^2 - 2n + 3}{n^2 + 4n - 1}$.\nb) Tính $I = \\lim_{x \\to 3} \\frac{x^2 - 4x + 3}{x - 3}$.",
        "steps": [
          "a) Chia cả tử và mẫu cho $n^2$: $L = \\lim \\frac{5 - \\frac{2}{n} + \\frac{3}{n^2}}{1 + \\frac{4}{n} - \\frac{1}{n^2}} = \\frac{5}{1} = 5$.",
          "b) Phân tích tử thức $x^2 - 4x + 3 = (x - 3)(x - 1)$: $I = \\lim_{x \\to 3} (x - 1) = 3 - 1 = 2$."
        ],
        "finalAnswer": "a) $L = 5$; b) $I = 2$."
      },
      {
        "id": "dc-toan11-e93",
        "origNum": 93,
        "chapter": "Chương V - Giới hạn dãy số (B15) & Giới hạn hàm số (B16)",
        "stem": "Thực hiện tính các giới hạn sau:\na) Tính $L = \\lim \\frac{6n^2 + n - 2}{3n^2 - 2n + 5}$.\nb) Tính $I = \\lim_{x \\to 1} \\frac{x^2 - 3x + 2}{x - 1}$.",
        "steps": [
          "a) Chia cả tử và mẫu cho $n^2$: $L = \\lim \\frac{6 + \\frac{1}{n} - \\frac{2}{n^2}}{3 - \\frac{2}{n} + \\frac{5}{n^2}} = \\frac{6}{3} = 2$.",
          "b) Phân tích tử thức $x^2 - 3x + 2 = (x - 1)(x - 2)$: $I = \\lim_{x \\to 1} (x - 2) = 1 - 2 = -1$."
        ],
        "finalAnswer": "a) $L = 2$; b) $I = -1$."
      },
      {
        "id": "dc-toan11-e94",
        "origNum": 94,
        "chapter": "Chương V - Giới hạn dãy số (B15) & Giới hạn hàm số (B16)",
        "stem": "Thực hiện tính các giới hạn sau:\na) Tính $L = \\lim \\frac{2n^3 - n + 4}{n^3 + 3n^2 - 5}$.\nb) Tính $I = \\lim_{x \\to -2} \\frac{x^2 + 5x + 6}{x + 2}$.",
        "steps": [
          "a) Chia cả tử và mẫu cho $n^3$: $L = \\lim \\frac{2 - \\frac{1}{n^2} + \\frac{4}{n^3}}{1 + \\frac{3}{n} - \\frac{5}{n^3}} = \\frac{2}{1} = 2$.",
          "b) Phân tích tử thức $x^2 + 5x + 6 = (x + 2)(x + 3)$: $I = \\lim_{x \\to -2} (x + 3) = -2 + 3 = 1$."
        ],
        "finalAnswer": "a) $L = 2$; b) $I = 1$."
      },
      {
        "id": "dc-toan11-e95",
        "origNum": 95,
        "chapter": "Chương V - Giới hạn dãy số (B15) & Giới hạn hàm số (B16)",
        "stem": "Thực hiện tính các giới hạn sau:\na) Tính $L = \\lim \\frac{3n^2 - 5n + 2}{4n^2 + n - 3}$.\nb) Tính $I = \\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$.",
        "steps": [
          "a) Chia cả tử và mẫu cho $n^2$: $L = \\lim \\frac{3 - \\frac{5}{n} + \\frac{2}{n^2}}{4 + \\frac{1}{n} - \\frac{3}{n^2}} = \\frac{3}{4}$.",
          "b) Phân tích $x^2 - 16 = (x - 4)(x + 4)$: $I = \\lim_{x \\to 4} (x + 4) = 4 + 4 = 8$."
        ],
        "finalAnswer": "a) $L = \\frac{3}{4}$; b) $I = 8$."
      },
      {
        "id": "dc-toan11-e96",
        "origNum": 96,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "stem": "Trong một chiến dịch truyền thông bảo vệ môi trường của trường học, ở lượt thứ nhất có $10$ học sinh đăng bài chia sẻ. Cứ sau mỗi lượt tiếp theo, số học sinh mới tham gia chia sẻ lại tăng gấp đôi so với lượt ngay trước đó.\na) Gọi $u_n$ là số học sinh mới tham gia chia sẻ ở lượt thứ $n\\ (n \\in \\mathbb{N}^*)$. Lập công thức tính $u_n$ theo $n$ và tính số học sinh mới tham gia ở lượt thứ $6$.\nb) Tính tổng số học sinh đã tham gia chia sẻ sau $8$ lượt đầu tiên. Hỏi chiến dịch có đạt mục tiêu ít nhất $2500$ học sinh tham gia không?",
        "steps": [
          "a) Dãy $(u_n)$ là cấp số nhân có $u_1 = 10$ và công bội $q = 2$. Công thức tổng quát: $u_n = 10 \\cdot 2^{n-1}$. Số học sinh mới ở lượt thứ $6$: $u_6 = 10 \\cdot 2^5 = 320$ (học sinh).",
          "b) Tổng số học sinh tham gia sau $8$ lượt đầu tiên: $S_8 = u_1 \\cdot \\frac{q^8 - 1}{q - 1} = 10 \\cdot \\frac{2^8 - 1}{2 - 1} = 10 \\cdot 255 = 2550$ (học sinh).",
          "Kết luận: Vì $2550 \\ge 2500$ nên chiến dịch **ĐẠT** mục tiêu đề ra."
        ],
        "finalAnswer": "a) $u_n = 10 \\cdot 2^{n-1}$, $u_6 = 320$; b) $S_8 = 2550$ (Đạt mục tiêu)."
      },
      {
        "id": "dc-toan11-e97",
        "origNum": 97,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "stem": "Một công ty công nghệ sinh học sản xuất chế phẩm phục vụ nông nghiệp. Tháng đầu tiên, công ty sản xuất được $2000$ chai chế phẩm. Nhờ mở rộng quy mô, cứ mỗi tháng tiếp theo sản lượng lại tăng thêm $20\\%$ so với tháng trước đó.\na) Lập công thức xác định sản lượng $u_n$ (chai) công ty sản xuất được ở tháng thứ $n\\ (n \\in \\mathbb{N}^*)$.\nb) Tính tổng số chai chế phẩm công ty sản xuất được trong $6$ tháng đầu tiên (làm tròn kết quả đến hàng đơn vị). Hỏi với sản lượng đó, công ty có đủ cung cấp cho đơn hàng $20000$ chai không?",
        "steps": [
          "a) Dãy $(u_n)$ là cấp số nhân với $u_1 = 2000$ và công bội $q = 1 + 20\\% = 1,2$. Công thức: $u_n = 2000 \\cdot (1,2)^{n-1}$ (chai).",
          "b) Tổng sản lượng trong $6$ tháng đầu tiên: $S_6 = 2000 \\cdot \\frac{1,2^6 - 1}{1,2 - 1} = 10000 \\cdot (2,985984 - 1) = 19859,84 \\approx 19860$ (chai).",
          "Kết luận: Vì $19860 < 20000$ nên công ty **KHÔNG ĐỦ** cung cấp cho đơn hàng $20000$ chai."
        ],
        "finalAnswer": "a) $u_n = 2000 \\cdot (1,2)^{n-1}$; b) $S_6 \\approx 19860$ chai (Không đủ)."
      },
      {
        "id": "dc-toan11-e98",
        "origNum": 98,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "stem": "Một hợp tác xã nông sản có doanh thu trong năm đầu tiên hoạt động là $500$ triệu đồng. Nhờ mở rộng thị trường, dự báo doanh thu mỗi năm tiếp theo tăng $10\\%$ so với năm trước đó.\na) Viết công thức xác định doanh thu $u_n$ (triệu đồng) của hợp tác xã ở năm thứ $n\\ (n \\in \\mathbb{N}^*)$.\nb) Tính tổng doanh thu của hợp tác xã trong $5$ năm hoạt động đầu tiên (làm tròn kết quả đến hàng phần mười).",
        "steps": [
          "a) Dãy $(u_n)$ là cấp số nhân với $u_1 = 500$ và công bội $q = 1 + 10\\% = 1,1$. Công thức: $u_n = 500 \\cdot (1,1)^{n-1}$ (triệu đồng).",
          "b) Tổng doanh thu trong $5$ năm đầu tiên: $S_5 = 500 \\cdot \\frac{1,1^5 - 1}{1,1 - 1} = 5000 \\cdot (1,61051 - 1) = 3052,55 \\approx 3052,6$ (triệu đồng)."
        ],
        "finalAnswer": "a) $u_n = 500 \\cdot (1,1)^{n-1}$; b) $S_5 \\approx 3052,6$ triệu đồng."
      },
      {
        "id": "dc-toan11-e99",
        "origNum": 99,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "stem": "Một trang trại thu hoạch nông sản trên một vùng đất mới. Năm đầu tiên thu hoạch được $600$ tấn. Dự kiến sản lượng mỗi năm tiếp theo giảm $10\\%$ so với năm trước đó.\na) Viết công thức xác định sản lượng $u_n$ (tấn) thu hoạch được ở năm thứ $n\\ (n \\in \\mathbb{N}^*)$.\nb) Tính tổng sản lượng trang trại thu hoạch được trong $5$ năm đầu tiên (làm tròn kết quả đến hàng phần mười).",
        "steps": [
          "a) Dãy $(u_n)$ là cấp số nhân với $u_1 = 600$ và công bội $q = 1 - 10\\% = 0,9$. Công thức: $u_n = 600 \\cdot (0,9)^{n-1}$ (tấn).",
          "b) Tổng sản lượng trong $5$ năm đầu tiên: $S_5 = 600 \\cdot \\frac{1 - 0,9^5}{1 - 0,9} = 6000 \\cdot (1 - 0,59049) = 2457,06 \\approx 2457,1$ (tấn)."
        ],
        "finalAnswer": "a) $u_n = 600 \\cdot (0,9)^{n-1}$; b) $S_5 \\approx 2457,1$ tấn."
      },
      {
        "id": "dc-toan11-e100",
        "origNum": 100,
        "chapter": "Chương II - Bài 7. Cấp số nhân & Ứng dụng thực tiễn",
        "stem": "Một gia đình lập kế hoạch tích lũy tiền mua thiết bị. Năm đầu tiên, gia đình dành dụm được $20$ triệu đồng. Mỗi năm tiếp theo, số tiền dành dụm được tăng thêm $6\\%$ so với năm trước đó (không tính lãi suất).\na) Lập công thức xác định số tiền $u_n$ (triệu đồng) gia đình dành dụm được ở năm thứ $n\\ (n \\in \\mathbb{N}^*)$.\nb) Sau $6$ năm, gia đình muốn dùng toàn bộ số tiền tích lũy được để mua một thiết bị trị giá $140$ triệu đồng. Hỏi gia đình có đủ tiền mua không (làm tròn tổng số tiền tích lũy đến hàng phần mười)?",
        "steps": [
          "a) Dãy $(u_n)$ là cấp số nhân với $u_1 = 20$ và công bội $q = 1 + 6\\% = 1,06$. Công thức: $u_n = 20 \\cdot (1,06)^{n-1}$ (triệu đồng).",
          "b) Tổng số tiền tích lũy sau $6$ năm: $S_6 = 20 \\cdot \\frac{1,06^6 - 1}{1,06 - 1} \\approx 139,506 \\approx 139,5$ (triệu đồng).",
          "Kết luận: Vì $139,5 < 140$ nên gia đình **KHÔNG ĐỦ** tiền mua thiết bị (còn thiếu khoảng $0,5$ triệu đồng)."
        ],
        "finalAnswer": "a) $u_n = 20 \\cdot (1,06)^{n-1}$; b) $S_6 \\approx 139,5$ triệu đồng (Không đủ)."
      },
      {
        "id": "dc-toan11-e101",
        "origNum": 101,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \\parallel CD$ và $AB = 2CD$). Gọi $M, N$ lần lượt là trung điểm của các cạnh $SB, AB$. Chứng minh rằng mặt phẳng $(CMN)$ song song với mặt phẳng $(SAD)$.",
        "steps": [
          "Bước 1: Trong $\\Delta SAB$, $M, N$ lần lượt là trung điểm của $SB, AB$ nên $MN$ là đường trung bình $\\Rightarrow MN \\parallel SA$. Mà $SA \\subset (SAD)$ và $MN \\not\\subset (SAD)$ nên $MN \\parallel (SAD)$ (1).",
          "Bước 2: Vì $N$ là trung điểm $AB$ và $AB = 2CD$, $AB \\parallel CD$ nên $AN = CD$ và $AN \\parallel CD$. Suy ra tứ giác $ANCD$ là hình bình hành $\\Rightarrow NC \\parallel AD$. Mà $AD \\subset (SAD)$ và $NC \\not\\subset (SAD)$ nên $NC \\parallel (SAD)$ (2).",
          "Bước 3: Trong $(CMN)$ có hai đường thẳng cắt nhau $MN$ và $NC$ cùng song song với $(SAD)$. Suy ra $(CMN) \\parallel (SAD)$ (đpcm)."
        ],
        "finalAnswer": "Chứng minh $MN \\parallel SA$ và $NC \\parallel AD$ ($ANCD$ là hình bình hành) $\\Rightarrow (CMN) \\parallel (SAD)$."
      },
      {
        "id": "dc-toan11-e102",
        "origNum": 102,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm thuộc các cạnh bên $SC, SD$. Chứng minh rằng mặt phẳng $(OMN)$ song song với mặt phẳng $(SAB)$.",
        "steps": [
          "Bước 1: Trong $\\Delta SAC$, $O, M$ là trung điểm $AC, SC \\Rightarrow OM \\parallel SA$. Mà $SA \\subset (SAB)$, $OM \\not\\subset (SAB) \\Rightarrow OM \\parallel (SAB)$ (1).",
          "Bước 2: Trong $\\Delta SBD$, $O, N$ là trung điểm $BD, SD \\Rightarrow ON \\parallel SB$. Mà $SB \\subset (SAB)$, $ON \\not\\subset (SAB) \\Rightarrow ON \\parallel (SAB)$ (2).",
          "Bước 3: Hai đường thẳng cắt nhau $OM, ON \\subset (OMN)$ cùng song song với $(SAB) \\Rightarrow (OMN) \\parallel (SAB)$ (đpcm)."
        ],
        "finalAnswer": "Chứng minh $OM \\parallel SA$ và $ON \\parallel SB \\Rightarrow (OMN) \\parallel (SAB)$."
      },
      {
        "id": "dc-toan11-e103",
        "origNum": 103,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \\parallel CD$). Gọi $E, F, G$ lần lượt là trung điểm của các cạnh $SA, AD, BC$. Chứng minh rằng $(EFG)$ và $(SCD)$ song song với nhau.",
        "steps": [
          "Bước 1: Trong $\\Delta SAD$, $E, F$ là trung điểm $SA, AD \\Rightarrow EF \\parallel SD$. Mà $SD \\subset (SCD)$, $EF \\not\\subset (SCD) \\Rightarrow EF \\parallel (SCD)$ (1).",
          "Bước 2: Trong hình thang $ABCD$ ($AB \\parallel CD$), $F, G$ là trung điểm hai cạnh bên $AD, BC$ nên $FG$ là đường trung bình của hình thang $\\Rightarrow FG \\parallel CD$. Mà $CD \\subset (SCD)$, $FG \\not\\subset (SCD) \\Rightarrow FG \\parallel (SCD)$ (2).",
          "Bước 3: Hai đường thẳng cắt nhau $EF, FG \\subset (EFG)$ cùng song song với $(SCD) \\Rightarrow (EFG) \\parallel (SCD)$ (đpcm)."
        ],
        "finalAnswer": "Chứng minh $EF \\parallel SD$ và $FG \\parallel CD$ (đường trung bình hình thang) $\\Rightarrow (EFG) \\parallel (SCD)$."
      },
      {
        "id": "dc-toan11-e104",
        "origNum": 104,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "stem": "Cho hình tứ diện $ABCD$, gọi $E, F, G$ lần lượt là trọng tâm các tam giác $\\Delta ABC, \\Delta ACD, \\Delta ABD$. Chứng minh rằng $(EFG) \\parallel (BCD)$.",
        "steps": [
          "Bước 1: Gọi $M, N, P$ lần lượt là trung điểm của $BC, CD, BD$. Vì $E, F, G$ là trọng tâm các tam giác $ABC, ACD, ABD$ nên $\\frac{AE}{AM} = \\frac{AF}{AN} = \\frac{AG}{AP} = \\frac{2}{3}$.",
          "Bước 2: Trong $\\Delta AMN$ có $\\frac{AE}{AM} = \\frac{AF}{AN} = \\frac{2}{3} \\Rightarrow EF \\parallel MN$. Vì $MN \\subset (BCD)$, $EF \\not\\subset (BCD) \\Rightarrow EF \\parallel (BCD)$ (1).",
          "Bước 3: Tương tự trong $\\Delta AMP$ có $EG \\parallel MP \\subset (BCD) \\Rightarrow EG \\parallel (BCD)$ (2).",
          "Bước 4: Hai đường thẳng cắt nhau $EF, EG \\subset (EFG)$ cùng song song với $(BCD) \\Rightarrow (EFG) \\parallel (BCD)$ (đpcm)."
        ],
        "finalAnswer": "Dùng tỉ số trọng tâm $\\frac{2}{3}$ chứng minh $EF \\parallel MN$ và $EG \\parallel MP \\Rightarrow (EFG) \\parallel (BCD)$."
      },
      {
        "id": "dc-toan11-e105",
        "origNum": 105,
        "chapter": "Chương IV - Bài 13. Hai mặt phẳng song song",
        "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Trên các cạnh $AD, B'C'$ lần lượt lấy các trung điểm $I, J$. Chứng minh rằng $(IA'B') \\parallel (JCD)$.",
        "steps": [
          "Bước 1: Ta có $A'B' \\parallel CD$, mà $CD \\subset (JCD)$ và $A'B' \\not\\subset (JCD) \\Rightarrow A'B' \\parallel (JCD)$ (1).",
          "Bước 2: Vì $ABCD.A'B'C'D'$ là hình hộp nên $AD \\parallel B'C'$ và $AD = B'C'$. Do $I, J$ lần lượt là trung điểm $AD, B'C'$ nên $ID = B'J$ và $ID \\parallel B'J$. Suy ra tứ giác $IDJB'$ là hình bình hành $\\Rightarrow IB' \\parallel JD$.",
          "Bước 3: Mà $JD \\subset (JCD)$ và $IB' \\not\\subset (JCD) \\Rightarrow IB' \\parallel (JCD)$ (2).",
          "Bước 4: Hai đường thẳng cắt nhau $A'B', IB' \\subset (IA'B')$ cùng song song với $(JCD) \\Rightarrow (IA'B') \\parallel (JCD)$ (đpcm)."
        ],
        "finalAnswer": "Chứng minh $A'B' \\parallel CD$ và $IB' \\parallel JD$ ($IDJB'$ là hình bình hành) $\\Rightarrow (IA'B') \\parallel (JCD)$."
      }
    ]
  },
  {
    "id": "ck1-vatli-11",
    "subject": "Vật lí",
    "shortName": "Vật lí 11",
    "icon": "zap",
    "color": "sky",
    "status": "ready",
    "school": "THPT Số 2 Trần Cao Vân · 2026–2027",
    "title": "Đề cương Ôn tập Cuối HK I — Vật lí 11 (Chính thức)",
    "summary": "60 câu Phần I · 10 câu Phần II Đ/S (kèm đồ thị) · 20 câu Phần III Trả lời ngắn",
    "duration": 50,
    "questions": [
      {
        "id": "dc-vl11-q1",
        "origNum": 1,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Dao động nào sau đây là dao động tự do?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q1-o1",
            "origLetter": "A",
            "text": "Dao động của chiếc xích đu sau khi được đẩy nhẹ một lần rồi thả cho tự chuyển động (bỏ qua ma sát).",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q1-o2",
            "origLetter": "B",
            "text": "Dao động của màng loa khi đang phát ra một bản nhạc.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q1-o3",
            "origLetter": "C",
            "text": "Dao động của thân xe máy khi đang nổ máy đứng yên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q1-o4",
            "origLetter": "D",
            "text": "Dao động của con lắc đồng hồ đang chạy nhờ dây cót cung cấp năng lượng đều đặn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Giải thích: khi bỏ qua ma sát và thả tự do sau kích thích ban đầu, xích đu chỉ chịu tác dụng của nội lực (trọng lực và lực căng dây) nên dao động với tần số riêng. Loại B và C vì chịu ngoại lực biến thiên tuần hoàn (dao động cưỡng bức). Loại D vì được bù năng lượng đều đặn mỗi chu kì (dao động duy trì)."
        ]
      },
      {
        "id": "dc-vl11-q2",
        "origNum": 2,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một vật dao động điều hòa có đồ thị li độ – thời gian (x – t) dạng hình sin nằm trong khoảng từ −8 cm đến +8 cm. Biên độ dao động A của vật là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q2-o1",
            "origLetter": "A",
            "text": "16 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q2-o2",
            "origLetter": "B",
            "text": "8 cm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q2-o3",
            "origLetter": "C",
            "text": "4 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q2-o4",
            "origLetter": "D",
            "text": "32 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là 8 cm vì li độ dao động trong khoảng [−A; +A] = [−8; +8] cm nên biên độ A = 8 cm. Loại 16 cm vì đó là chiều dài quỹ đạo L = 2A. Loại 4 cm vì đó là A/2. Loại 32 cm vì đó là 4A (quãng đường trong 1 chu kì)."
        ]
      },
      {
        "id": "dc-vl11-q3",
        "origNum": 3,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Quan sát đồ thị (x – t) hình sin của một vật dao động điều hòa, khoảng thời gian ngắn nhất giữa hai lần liên tiếp vật đi qua vị trí biên dương là 0,5 s. Chu kì dao động T của vật bằng:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q3-o1",
            "origLetter": "A",
            "text": "0,25 s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q3-o2",
            "origLetter": "B",
            "text": "1,0 s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q3-o3",
            "origLetter": "C",
            "text": "0,5 s.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q3-o4",
            "origLetter": "D",
            "text": "2,0 s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là 0,5 s vì khoảng thời gian ngắn nhất giữa hai lần liên tiếp vật ở biên dương đúng bằng 1 chu kì T = 0,5 s. Loại 0,25 s (chỉ là T/2). Loại 1,0 s (là 2T). Loại 2,0 s (là giá trị nghịch đảo tần số f = 1/T = 2 Hz)."
        ]
      },
      {
        "id": "dc-vl11-q4",
        "origNum": 4,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một con lắc lò xo dao động điều hòa thực hiện 10 dao động toàn phần trong thời gian 5 s. Chu kì dao động của con lắc là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q4-o1",
            "origLetter": "A",
            "text": "2 s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q4-o2",
            "origLetter": "B",
            "text": "5 s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q4-o3",
            "origLetter": "C",
            "text": "0,2 s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q4-o4",
            "origLetter": "D",
            "text": "0,5 s.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là 0,5 s vì T = Δt / N = 5 / 10 = 0,5 s. Loại 2 s vì đó là tần số f = N / Δt = 2 Hz. Loại 5 s vì đó là tổng thời gian đo. Loại 0,2 s do nhầm công thức."
        ]
      },
      {
        "id": "dc-vl11-q5",
        "origNum": 5,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đồ thị li độ – thời gian (x – t) của một vật dao động điều hòa cho thấy vật đạt li độ cực đại tại t = 0 và lặp lại trạng thái này lần đầu tiên tại t = 0,2 s. Tần số dao động f của vật là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q5-o1",
            "origLetter": "A",
            "text": "0,2 Hz.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q5-o2",
            "origLetter": "B",
            "text": "5 Hz.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q5-o3",
            "origLetter": "C",
            "text": "10 Hz.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q5-o4",
            "origLetter": "D",
            "text": "2,5 Hz.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là 5 Hz vì từ biên dương lặp lại biên dương lần đầu là T = 0,2 s ⇒ f = 1/T = 1/0,2 = 5 Hz. Loại 0,2 Hz (nhầm chu kì thành tần số). Loại 10 Hz (nhầm T = 0,1 s). Loại 2,5 Hz (nhầm T = 0,4 s)."
        ]
      },
      {
        "id": "dc-vl11-q6",
        "origNum": 6,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong dao động điều hòa, đại lượng nào sau đây cho biết tại thời điểm ban đầu (t = 0) vật đang ở đâu và sẽ chuyển động về phía nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q6-o1",
            "origLetter": "A",
            "text": "Biên độ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q6-o2",
            "origLetter": "B",
            "text": "Chu kì.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q6-o3",
            "origLetter": "C",
            "text": "Pha ban đầu.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q6-o4",
            "origLetter": "D",
            "text": "Tần số góc.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là pha ban đầu (φ) vì tại t = 0 pha bằng φ xác định cả li độ x₀ = A·cos(φ) và dấu vận tốc v₀ = −ωA·sin(φ). Loại biên độ (chỉ cho biết li độ cực đại). Loại chu kì và tần số góc (đặc trưng cho tốc độ lặp lại của dao động)."
        ]
      },
      {
        "id": "dc-vl11-q7",
        "origNum": 7,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong chuyển động của pit-tông trong xi-lanh của một động cơ đốt trong, pit-tông dao động điều hòa trên đoạn thẳng dài 12 cm. Biên độ dao động của một điểm trên mặt pit-tông là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q7-o1",
            "origLetter": "A",
            "text": "24 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q7-o2",
            "origLetter": "B",
            "text": "12 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q7-o3",
            "origLetter": "C",
            "text": "3 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q7-o4",
            "origLetter": "D",
            "text": "6 cm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là 6 cm vì quỹ đạo dài L = 2A = 12 cm ⇒ A = 6 cm. Loại 12 cm (nhầm L = A). Loại 24 cm (nhân đôi sai). Loại 3 cm (chia 4 sai)."
        ]
      },
      {
        "id": "dc-vl11-q8",
        "origNum": 8,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hệ thức liên hệ giữa tần số góc ω, chu kì T và tần số f của một vật dao động điều hòa là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q8-o1",
            "origLetter": "A",
            "text": "ω = 2π / T = 2πf",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q8-o2",
            "origLetter": "B",
            "text": "ω = 2πT = 2π / f",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q8-o3",
            "origLetter": "C",
            "text": "ω = π / T = πf",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q8-o4",
            "origLetter": "D",
            "text": "ω = T / (2π) = 1 / (2πf)",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là ω = 2π/T = 2πf (vì f = 1/T). Loại B vì đảo ngược mối liên hệ T và f. Loại C vì thiếu hệ số 2 (một chu kì quét góc 2π). Loại D vì đảo ngược toàn bộ phân thức."
        ]
      },
      {
        "id": "dc-vl11-q9",
        "origNum": 9,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hai dao động điều hòa cùng chu kì có phương trình x1 = A1cos(ωt + φ1) và x2 = A2cos(ωt + φ2). Độ lệch pha giữa hai dao động này được xác định bởi:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q9-o1",
            "origLetter": "A",
            "text": "Δφ = ωt.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q9-o2",
            "origLetter": "B",
            "text": "Δφ = φ₁ + φ₂.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q9-o3",
            "origLetter": "C",
            "text": "Δφ = φ₁ − φ₂.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q9-o4",
            "origLetter": "D",
            "text": "Δφ = φ₁ / φ₂.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là Δφ = φ₁ − φ₂ vì (ωt + φ₁) − (ωt + φ₂) = φ₁ − φ₂ (không đổi theo thời gian). Loại A vì ωt chỉ là pha biến thiên theo thời gian. Loại B vì cộng pha không phải hiệu pha. Loại D vì độ lệch pha không phải thương số."
        ]
      },
      {
        "id": "dc-vl11-q10",
        "origNum": 10,
        "part": 1,
        "chapter": "CĐ1: Dao động điều hòa",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một vật dao động điều hòa theo phương trình x = 4cos(2πt + π/6) (cm). Tần số góc ω và pha ban đầu φ của dao động lần lượt là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q10-o1",
            "origLetter": "A",
            "text": "ω = 4 rad/s; φ = 2π rad.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q10-o2",
            "origLetter": "B",
            "text": "ω = π/6 rad/s; φ = 2π rad.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q10-o3",
            "origLetter": "C",
            "text": "ω = 2π rad/s; φ = 4 rad.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q10-o4",
            "origLetter": "D",
            "text": "ω = 2π rad/s; φ = π/6 rad.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là ω = 2π rad/s và φ = π/6 rad. Loại A vì nhầm biên độ A = 4 thành ω. Loại B vì đảo chỗ ω và φ. Loại C vì nhầm biên độ A = 4 thành φ."
        ]
      },
      {
        "id": "dc-vl11-q11",
        "origNum": 11,
        "part": 1,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khi một vật dao động điều hòa đi qua vị trí cân bằng thì:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q11-o1",
            "origLetter": "A",
            "text": "động năng đạt giá trị cực đại, thế năng bằng không.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q11-o2",
            "origLetter": "B",
            "text": "thế năng đạt giá trị cực đại, động năng bằng không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q11-o3",
            "origLetter": "C",
            "text": "động năng và thế năng đều đạt giá trị cực đại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q11-o4",
            "origLetter": "D",
            "text": "động năng và thế năng đều bằng không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là A vì tại VTCB x = 0 nên W_t = 0, đồng thời tốc độ đạt cực đại nên W_đ = W_đmax = W. Loại B vì đó là trạng thái ở hai vị trí biên. Loại C và D vì vi phạm định luật bảo toàn cơ năng W = W_đ + W_t = const."
        ]
      },
      {
        "id": "dc-vl11-q12",
        "origNum": 12,
        "part": 1,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khi vật dao động điều hòa chuyển động đến hai vị trí biên (x = ±A) thì:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q12-o1",
            "origLetter": "A",
            "text": "động năng đạt giá trị cực đại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q12-o2",
            "origLetter": "B",
            "text": "thế năng đạt giá trị cực đại.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q12-o3",
            "origLetter": "C",
            "text": "cơ năng bằng không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q12-o4",
            "origLetter": "D",
            "text": "thế năng bằng một nửa cơ năng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B vì tại x = ±A, vận tốc bằng 0 (W_đ = 0) nên toàn bộ cơ năng chuyển thành thế năng cực đại W_t = W. Loại A vì W_đmax ở VTCB. Loại C vì cơ năng luôn bảo toàn > 0. Loại D vì W_t = W/2 tại x = ±A/√2."
        ]
      },
      {
        "id": "dc-vl11-q13",
        "origNum": 13,
        "part": 1,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong dao động điều hòa (bỏ qua ma sát), đại lượng nào sau đây luôn được bảo toàn theo thời gian?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q13-o1",
            "origLetter": "A",
            "text": "Động năng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q13-o2",
            "origLetter": "B",
            "text": "Thế năng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q13-o3",
            "origLetter": "C",
            "text": "Vận tốc.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q13-o4",
            "origLetter": "D",
            "text": "Cơ năng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là cơ năng (W = ½kA² = const). Loại động năng và thế năng vì chúng biến thiên tuần hoàn ngược chiều nhau. Loại vận tốc vì biến thiên điều hòa theo thời gian."
        ]
      },
      {
        "id": "dc-vl11-q14",
        "origNum": 14,
        "part": 1,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một con lắc lò xo có độ cứng k dao động điều hòa theo phương ngang. Chọn mốc thế năng tại vị trí cân bằng, thế năng của con lắc ở li độ x là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q14-o1",
            "origLetter": "A",
            "text": "W_t = ½kx².",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q14-o2",
            "origLetter": "B",
            "text": "W_t = kx².",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q14-o3",
            "origLetter": "C",
            "text": "W_t = ½kx.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q14-o4",
            "origLetter": "D",
            "text": "W_t = ½mv².",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là W_t = ½kx². Loại B vì thiếu hệ số ½. Loại C vì thiếu bình phương ở x. Loại D vì ½mv² là công thức động năng."
        ]
      },
      {
        "id": "dc-vl11-q15",
        "origNum": 15,
        "part": 1,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đồ thị biểu diễn sự biến thiên của động năng Wđ và thế năng Wt theo li độ x trong dao động điều hòa là các đường cong đối xứng. Tại vị trí x = 0, đường biểu diễn thế năng có giá trị bằng:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q15-o1",
            "origLetter": "A",
            "text": "W.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q15-o2",
            "origLetter": "B",
            "text": "0.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q15-o3",
            "origLetter": "C",
            "text": "W / 2.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q15-o4",
            "origLetter": "D",
            "text": "W / 4.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là 0 vì W_t = ½k·0² = 0 tại VTCB x = 0. Loại W vì đó là giá trị động năng tại x = 0 (và thế năng tại biên). Loại W/2 (tại x = ±A/√2). Loại W/4 (tại x = ±A/2)."
        ]
      },
      {
        "id": "dc-vl11-q16",
        "origNum": 16,
        "part": 1,
        "chapter": "CĐ3: Tắt dần, cưỡng bức, cộng hưởng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Dao động của một chiếc võng đưa một lần rồi dừng lại dần sau một thời gian là ví dụ về:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q16-o1",
            "origLetter": "A",
            "text": "dao động điều hòa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q16-o2",
            "origLetter": "B",
            "text": "dao động cưỡng bức.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q16-o3",
            "origLetter": "C",
            "text": "dao động tắt dần.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q16-o4",
            "origLetter": "D",
            "text": "hiện tượng cộng hưởng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là dao động tắt dần vì biên độ giảm dần theo thời gian do ma sát và lực cản không khí. Loại dao động điều hòa (biên độ không đổi). Loại dao động cưỡng bức (có ngoại lực tuần hoàn). Loại cộng hưởng (tần số cưỡng bức bằng tần số riêng)."
        ]
      },
      {
        "id": "dc-vl11-q17",
        "origNum": 17,
        "part": 1,
        "chapter": "CĐ3: Tắt dần, cưỡng bức, cộng hưởng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bộ phận giảm xóc được lắp đặt ở xe máy, ô tô hoạt động dựa trên ứng dụng của:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q17-o1",
            "origLetter": "A",
            "text": "dao động tắt dần.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q17-o2",
            "origLetter": "B",
            "text": "hiện tượng cộng hưởng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q17-o3",
            "origLetter": "C",
            "text": "dao động điều hòa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q17-o4",
            "origLetter": "D",
            "text": "hiện tượng giao thoa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là dao động tắt dần (ứng dụng có lợi) nhờ lực cản dầu thủy lực giúp xe nhanh chóng ổn định. Loại cộng hưởng (gây rung lắc mạnh, có hại cho xe). Loại dao động điều hòa và giao thoa vì không mô tả cơ chế dập tắt dao động."
        ]
      },
      {
        "id": "dc-vl11-q18",
        "origNum": 18,
        "part": 1,
        "chapter": "CĐ3: Tắt dần, cưỡng bức, cộng hưởng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Màng loa của chiếc loa điện động rung liên tục theo tần số tín hiệu điện biến thiên tuần hoàn do mạch khuếch đại truyền tới. Dao động của màng loa lúc này là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q18-o1",
            "origLetter": "A",
            "text": "dao động tự do.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q18-o2",
            "origLetter": "B",
            "text": "dao động cưỡng bức.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q18-o3",
            "origLetter": "C",
            "text": "dao động tắt dần.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q18-o4",
            "origLetter": "D",
            "text": "dao động điều hòa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là dao động cưỡng bức vì màng loa chịu lực từ biến thiên tuần hoàn theo tín hiệu điện từ mạch khuếch đại. Loại tự do và tắt dần vì có lực ngoài duy trì. Loại điều hòa vì tín hiệu nhạc có nhiều tần số phức hợp."
        ]
      },
      {
        "id": "dc-vl11-q19",
        "origNum": 19,
        "part": 1,
        "chapter": "CĐ3: Tắt dần, cưỡng bức, cộng hưởng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hộp đàn của đàn ghi-ta, đàn vi-ô-lông được cấu tạo để không khí bên trong tăng cường âm phát ra từ dây đàn là ứng dụng thực tế của:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q19-o1",
            "origLetter": "A",
            "text": "dao động tắt dần.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q19-o2",
            "origLetter": "B",
            "text": "chuyển động tròn đều.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q19-o3",
            "origLetter": "C",
            "text": "hiện tượng cộng hưởng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q19-o4",
            "origLetter": "D",
            "text": "sự phản xạ ánh sáng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là hiện tượng cộng hưởng âm giúp khuếch đại biên độ âm phát ra từ dây đàn. Loại A, B, D vì không liên quan đến cơ chế tăng cường âm của hộp cộng hưởng."
        ]
      },
      {
        "id": "dc-vl11-q20",
        "origNum": 20,
        "part": 1,
        "chapter": "CĐ3: Tắt dần, cưỡng bức, cộng hưởng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Nguyên tắc hoạt động của lò vi sóng làm nóng thức ăn dựa vào hiện tượng nào tác dụng lên các phân tử nước trong thực phẩm?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q20-o1",
            "origLetter": "A",
            "text": "Dao động tắt dần.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q20-o2",
            "origLetter": "B",
            "text": "Giao thoa sóng cơ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q20-o3",
            "origLetter": "C",
            "text": "Sóng dừng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q20-o4",
            "origLetter": "D",
            "text": "Hiện tượng cộng hưởng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là hiện tượng cộng hưởng: phân tử nước hấp thụ mạnh năng lượng sóng vi ba khi có cộng hưởng, dao động mạnh và sinh nhiệt làm nóng thức ăn. Loại A, B, C vì không giải thích cơ chế hấp thụ năng lượng chọn lọc của phân tử nước."
        ]
      },
      {
        "id": "dc-vl11-q21",
        "origNum": 21,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hiện tượng nào sau đây chứng tỏ sóng cơ truyền năng lượng?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q21-o1",
            "origLetter": "A",
            "text": "Sóng nước lan truyền làm chiếc phao nổi trên mặt hồ nhấp nhô lên xuống tại chỗ.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q21-o2",
            "origLetter": "B",
            "text": "Dòng nước sông chảy xiết cuốn trôi cành cây trôi đi xa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q21-o3",
            "origLetter": "C",
            "text": "Gió thổi làm lá cây rụng bay dọc theo mặt đường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q21-o4",
            "origLetter": "D",
            "text": "Viên bi lăn trên mặt bàn nhẵn từ đầu này sang đầu kia.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là A vì sóng nước làm phao nhận năng lượng và nhấp nhô lên xuống tại chỗ mà không bị dịch chuyển xa. Loại B, C, D vì đó là sự chuyển động tịnh tiến của vật chất (dòng chảy, gió, vật rắn)."
        ]
      },
      {
        "id": "dc-vl11-q22",
        "origNum": 22,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khi sóng cơ truyền qua một môi trường đàn hồi, mối liên hệ giữa chu kì sóng T và chu kì dao động Tpt của mỗi phần tử môi trường là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q22-o1",
            "origLetter": "A",
            "text": "T > T_pt.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q22-o2",
            "origLetter": "B",
            "text": "T < T_pt.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q22-o3",
            "origLetter": "C",
            "text": "T = 2T_pt.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q22-o4",
            "origLetter": "D",
            "text": "T = T_pt.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là T = T_pt. Loại A, B, C vì mọi phần tử môi trường bị kích thích dao động cưỡng bức đúng bằng chu kì của sóng."
        ]
      },
      {
        "id": "dc-vl11-q23",
        "origNum": 23,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bước sóng λ là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q23-o1",
            "origLetter": "A",
            "text": "quãng đường sóng truyền được trong một giây.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q23-o2",
            "origLetter": "B",
            "text": "độ dịch chuyển lớn nhất của phần tử sóng khỏi vị trí cân bằng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q23-o3",
            "origLetter": "C",
            "text": "quãng đường sóng truyền được trong một chu kì.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q23-o4",
            "origLetter": "D",
            "text": "số dao động của phần tử sóng thực hiện trong một giây.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là C: quãng đường sóng truyền được trong một chu kì (hoặc khoảng cách giữa hai điểm gần nhất trên cùng phương truyền dao động cùng pha). Loại A (tốc độ sóng v). Loại B (biên độ A). Loại D (tần số f)."
        ]
      },
      {
        "id": "dc-vl11-q24",
        "origNum": 24,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Công thức liên hệ đúng giữa tốc độ truyền sóng v, bước sóng λ và tần số sóng f là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q24-o1",
            "origLetter": "A",
            "text": "v = λf.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q24-o2",
            "origLetter": "B",
            "text": "v = λ / f.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q24-o3",
            "origLetter": "C",
            "text": "v = f / λ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q24-o4",
            "origLetter": "D",
            "text": "v = λf².",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là v = λf (suy ra từ v = λ/T và f = 1/T). Loại B, C, D vì sai thứ nguyên (đơn vị tốc độ là m/s = m · s⁻¹)."
        ]
      },
      {
        "id": "dc-vl11-q25",
        "origNum": 25,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Năng lượng sóng truyền qua một đơn vị diện tích vuông góc với phương truyền sóng trong một đơn vị thời gian được gọi là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q25-o1",
            "origLetter": "A",
            "text": "biên độ sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q25-o2",
            "origLetter": "B",
            "text": "tần số sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q25-o3",
            "origLetter": "C",
            "text": "cường độ sóng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q25-o4",
            "origLetter": "D",
            "text": "bước sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là cường độ sóng (I = P/S). Loại biên độ (li độ cực đại). Loại tần số (số dao động/giây). Loại bước sóng (quãng đường truyền trong 1 chu kì)."
        ]
      },
      {
        "id": "dc-vl11-q26",
        "origNum": 26,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Quan sát đồ thị độ dịch chuyển – khoảng cách (u – x) của một sóng hình sin tại một thời điểm thấy độ cao đỉnh sóng so với vị trí cân bằng là 4 cm và khoảng cách giữa hai đỉnh sóng liên tiếp là 25 cm. Biên độ sóng A và bước sóng λ lần lượt là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q26-o1",
            "origLetter": "A",
            "text": "A = 8 cm; λ = 25 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q26-o2",
            "origLetter": "B",
            "text": "A = 4 cm; λ = 50 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q26-o3",
            "origLetter": "C",
            "text": "A = 25 cm; λ = 4 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q26-o4",
            "origLetter": "D",
            "text": "A = 4 cm; λ = 25 cm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là A = 4 cm; λ = 25 cm. Loại A (nhân đôi A sai). Loại B (nhân đôi λ sai). Loại C (đảo ngược A và λ)."
        ]
      },
      {
        "id": "dc-vl11-q27",
        "origNum": 27,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong hệ SI, đơn vị của cường độ sóng I là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q27-o1",
            "origLetter": "A",
            "text": "W/m².",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q27-o2",
            "origLetter": "B",
            "text": "J/m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q27-o3",
            "origLetter": "C",
            "text": "W·m².",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q27-o4",
            "origLetter": "D",
            "text": "J·s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là W/m² (công suất W chia diện tích m²). Loại B, C, D vì sai thứ nguyên của cường độ sóng."
        ]
      },
      {
        "id": "dc-vl11-q28",
        "origNum": 28,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sóng cơ có tần số f = 10 Hz và bước sóng λ = 0,5 m. Tốc độ truyền sóng v bằng:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q28-o1",
            "origLetter": "A",
            "text": "20 m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q28-o2",
            "origLetter": "B",
            "text": "5 m/s.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q28-o3",
            "origLetter": "C",
            "text": "0,05 m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q28-o4",
            "origLetter": "D",
            "text": "2 m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là v = λf = 0,5 × 10 = 5 m/s. Loại 20 m/s (lấy f/λ). Loại 0,05 m/s (lấy λ/f). Loại 2 m/s (tính nhầm)."
        ]
      },
      {
        "id": "dc-vl11-q29",
        "origNum": 29,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khi truyền một sóng cơ từ môi trường này sang môi trường khác, đại lượng nào sau đây của sóng luôn không thay đổi?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q29-o1",
            "origLetter": "A",
            "text": "Tốc độ truyền sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q29-o2",
            "origLetter": "B",
            "text": "Bước sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q29-o3",
            "origLetter": "C",
            "text": "Tần số sóng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q29-o4",
            "origLetter": "D",
            "text": "Biên độ sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là tần số sóng (f) luôn không đổi khi sóng truyền qua mặt phân cách hai môi trường. Loại tốc độ và bước sóng (đều thay đổi theo môi trường). Loại biên độ (có thể giảm dần do hấp thụ/mất mát năng lượng)."
        ]
      },
      {
        "id": "dc-vl11-q30",
        "origNum": 30,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một sóng nước lan truyền với tốc độ v = 40 cm/s và chu kì T = 0,2 s. Bước sóng λ của sóng nước này bằng:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q30-o1",
            "origLetter": "A",
            "text": "200 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q30-o2",
            "origLetter": "B",
            "text": "20 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q30-o3",
            "origLetter": "C",
            "text": "4 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q30-o4",
            "origLetter": "D",
            "text": "8 cm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là λ = v·T = 40 × 0,2 = 8 cm. Loại 200 cm (lấy v/T). Loại 20 cm và 4 cm (nhầm hệ số)."
        ]
      },
      {
        "id": "dc-vl11-q31",
        "origNum": 31,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sóng ngang là sóng trong đó các phần tử của môi trường dao động theo phương:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q31-o1",
            "origLetter": "A",
            "text": "trùng với phương truyền sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q31-o2",
            "origLetter": "B",
            "text": "vuông góc với phương truyền sóng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q31-o3",
            "origLetter": "C",
            "text": "tạo góc 45° với phương truyền sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q31-o4",
            "origLetter": "D",
            "text": "bất kì trong không gian.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B: vuông góc với phương truyền sóng. Loại A (định nghĩa sóng dọc). Loại C và D (sai định nghĩa)."
        ]
      },
      {
        "id": "dc-vl11-q32",
        "origNum": 32,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sóng âm truyền trong không khí là ví dụ điển hình về loại sóng nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q32-o1",
            "origLetter": "A",
            "text": "Sóng ngang.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q32-o2",
            "origLetter": "B",
            "text": "Sóng dừng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q32-o3",
            "origLetter": "C",
            "text": "Sóng điện từ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q32-o4",
            "origLetter": "D",
            "text": "Sóng dọc.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là sóng dọc vì các phân tử không khí dao động nén – dãn dọc theo phương truyền âm. Loại sóng ngang (chỉ truyền trong rắn và trên mặt thoáng chất lỏng). Loại sóng điện từ (sóng âm là sóng cơ). Loại sóng dừng (hiện tượng giao thoa riêng)."
        ]
      },
      {
        "id": "dc-vl11-q33",
        "origNum": 33,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Dụng cụ nào sau đây thường được sử dụng trực tiếp để quan sát đồ thị (u – t) và đo chu kì, tần số của sóng âm trong bài thực hành?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q33-o1",
            "origLetter": "A",
            "text": "Dao động kí điện tử (hoặc bộ thiết bị số hóa có cảm biến âm thanh).",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q33-o2",
            "origLetter": "B",
            "text": "Nhiệt kế thủy ngân.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q33-o3",
            "origLetter": "C",
            "text": "Cân đồng hồ lò xo.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q33-o4",
            "origLetter": "D",
            "text": "Lực kế ống.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là A (dao động kí điện tử / cảm biến âm thanh số hóa). Loại B (đo nhiệt độ), C (đo khối lượng), D (đo lực)."
        ]
      },
      {
        "id": "dc-vl11-q34",
        "origNum": 34,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trên màn hình dao động kí, một chu kì hoàn chỉnh của sóng âm chiếm 5 ô ngang, biết mỗi ô ngang ứng với khoảng thời gian 0,4 ms. Chu kì T của sóng âm là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q34-o1",
            "origLetter": "A",
            "text": "20 ms.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q34-o2",
            "origLetter": "B",
            "text": "12,5 ms.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q34-o3",
            "origLetter": "C",
            "text": "0,8 ms.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q34-o4",
            "origLetter": "D",
            "text": "2,0 ms.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là T = 5 × 0,4 = 2,0 ms. Loại 20 ms (quên dấu phẩy). Loại 12,5 ms (lấy 5/0,4). Loại 0,8 ms (tính sai)."
        ]
      },
      {
        "id": "dc-vl11-q35",
        "origNum": 35,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sóng âm nghe được đối với tai người bình thường có tần số nằm trong khoảng nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q35-o1",
            "origLetter": "A",
            "text": "Từ 20 Hz đến 20000 Hz.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q35-o2",
            "origLetter": "B",
            "text": "Từ 0 Hz đến 20 Hz.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q35-o3",
            "origLetter": "C",
            "text": "Lớn hơn 20000 Hz.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q35-o4",
            "origLetter": "D",
            "text": "Từ 2 Hz đến 200 Hz.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là 20 Hz đến 20000 Hz. Loại B (hạ âm). Loại C (siêu âm). Loại D (chỉ là một dải hẹp tần số thấp)."
        ]
      },
      {
        "id": "dc-vl11-q36",
        "origNum": 36,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Điểm khác nhau cơ bản nhất để phân biệt sóng dọc và sóng ngang là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q36-o1",
            "origLetter": "A",
            "text": "tần số dao động của nguồn phát.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q36-o2",
            "origLetter": "B",
            "text": "phương dao động của các phần tử môi trường so với phương truyền sóng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q36-o3",
            "origLetter": "C",
            "text": "bản chất năng lượng do sóng mang theo.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q36-o4",
            "origLetter": "D",
            "text": "hình dạng đồ thị (u – t) của từng phần tử.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B: phương dao động so với phương truyền sóng (trùng nhau là sóng dọc, vuông góc là sóng ngang). Loại A, C, D vì cả hai đều có thể có cùng tần số, cùng mang năng lượng dao động cơ, cùng đồ thị (u–t) hình sin."
        ]
      },
      {
        "id": "dc-vl11-q37",
        "origNum": 37,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Quan sát hình ảnh chuyển động của các vòng lò xo khi tay đẩy dọc theo trục lò xo, ta thấy xuất hiện các vùng lò xo bị nén và dãn xen kẽ lan truyền đi. Hiện tượng này mô tả:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q37-o1",
            "origLetter": "A",
            "text": "sóng dọc truyền trên lò xo.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q37-o2",
            "origLetter": "B",
            "text": "sóng ngang truyền trên dây.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q37-o3",
            "origLetter": "C",
            "text": "sóng điện từ truyền trong chân không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q37-o4",
            "origLetter": "D",
            "text": "sự giao thoa của hai sóng ánh sáng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là sóng dọc truyền trên lò xo (đặc trưng bởi các vùng nén – dãn xen kẽ). Loại B (sóng ngang không tạo vùng nén–dãn dọc trục). Loại C và D (là sóng điện từ/ánh sáng)."
        ]
      },
      {
        "id": "dc-vl11-q38",
        "origNum": 38,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một sóng âm có tần số không đổi, nhưng biên độ sóng âm tăng lên gấp đôi. Khi âm này truyền tới tai người nghe, cảm giác về âm sẽ thay đổi như thế nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q38-o1",
            "origLetter": "A",
            "text": "Âm nghe cao hơn (bổng hơn).",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q38-o2",
            "origLetter": "B",
            "text": "Âm nghe trầm hơn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q38-o3",
            "origLetter": "C",
            "text": "Âm nghe to hơn.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q38-o4",
            "origLetter": "D",
            "text": "Âm nghe nhỏ đi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là âm nghe to hơn vì biên độ tăng làm cường độ âm tăng (I ∝ A²). Loại A và B vì độ cao phụ thuộc tần số (mà tần số không đổi). Loại D vì biên độ tăng không làm âm nhỏ đi."
        ]
      },
      {
        "id": "dc-vl11-q39",
        "origNum": 39,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Hai nhạc cụ cùng phát ra âm thanh có cùng biên độ, nhưng nhạc cụ thứ nhất phát âm có tần số 440 Hz và nhạc cụ thứ hai phát âm có tần số 880 Hz. Phát biểu nào sau đây đúng?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q39-o1",
            "origLetter": "A",
            "text": "Âm do nhạc cụ thứ hai phát ra nghe to hơn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q39-o2",
            "origLetter": "B",
            "text": "Hai âm nghe có độ cao như nhau.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q39-o3",
            "origLetter": "C",
            "text": "Âm do nhạc cụ thứ nhất nghe cao hơn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q39-o4",
            "origLetter": "D",
            "text": "Âm do nhạc cụ thứ hai phát ra nghe cao hơn (bổng hơn).",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là D vì 880 Hz > 440 Hz nên âm thứ hai cao hơn (cao hơn đúng 1 quãng tám). Loại A vì cùng biên độ nên độ to tương đương. Loại B và C vì trái ngược với quy luật độ cao – tần số."
        ]
      },
      {
        "id": "dc-vl11-q40",
        "origNum": 40,
        "part": 1,
        "chapter": "CĐ4: Sóng cơ & Sóng âm",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "So sánh điểm giống nhau giữa sóng dọc trên lò xo và sóng ngang trên mặt nước:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q40-o1",
            "origLetter": "A",
            "text": "Cả hai đều chỉ truyền được trong chất khí.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q40-o2",
            "origLetter": "B",
            "text": "Cả hai đều truyền năng lượng đi xa mà không mang các phần tử môi trường đi cùng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q40-o3",
            "origLetter": "C",
            "text": "Cả hai đều làm phần tử môi trường dao động vuông góc với phương truyền sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q40-o4",
            "origLetter": "D",
            "text": "Cả hai đều truyền được trong chân không với tốc độ 3·10⁸ m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B vì mọi sóng cơ đều truyền năng lượng và pha dao động mà không vận chuyển vật chất đi theo sóng. Loại A (sai môi trường). Loại C (chỉ đúng với sóng ngang). Loại D (chỉ đúng với sóng điện từ)."
        ]
      },
      {
        "id": "dc-vl11-q41",
        "origNum": 41,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong chân không, tốc độ truyền của tất cả các sóng điện từ đều bằng:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q41-o1",
            "origLetter": "A",
            "text": "c = 3·10⁸ m/s.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q41-o2",
            "origLetter": "B",
            "text": "v = 340 m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q41-o3",
            "origLetter": "C",
            "text": "v = 1500 m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q41-o4",
            "origLetter": "D",
            "text": "c = 3·10⁵ m/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là c = 3·10⁸ m/s. Loại 340 m/s (tốc độ âm trong không khí). Loại 1500 m/s (tốc độ âm trong nước). Loại 3·10⁵ m/s (đúng phải là 3·10⁵ km/s = 3·10⁸ m/s)."
        ]
      },
      {
        "id": "dc-vl11-q42",
        "origNum": 42,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Phát biểu nào sau đây đúng khi nói về tốc độ truyền sóng điện từ trong chân không?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q42-o1",
            "origLetter": "A",
            "text": "Tia gamma truyền nhanh hơn sóng vô tuyến.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q42-o2",
            "origLetter": "B",
            "text": "Ánh sáng đỏ truyền nhanh hơn ánh sáng tím.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q42-o3",
            "origLetter": "C",
            "text": "Mọi bức xạ điện từ (từ sóng vô tuyến đến tia gamma) đều truyền với cùng tốc độ c.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q42-o4",
            "origLetter": "D",
            "text": "Sóng có tần số càng lớn thì truyền càng chậm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là C: mọi sóng điện từ đều truyền với tốc độ c = 3·10⁸ m/s trong chân không. Loại A, B, D vì trong chân không tốc độ không phụ thuộc vào bước sóng hay tần số."
        ]
      },
      {
        "id": "dc-vl11-q43",
        "origNum": 43,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sóng điện từ nào sau đây có bước sóng ngắn nhất trong thang sóng điện từ?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q43-o1",
            "origLetter": "A",
            "text": "Sóng vô tuyến.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q43-o2",
            "origLetter": "B",
            "text": "Tia hồng ngoại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q43-o3",
            "origLetter": "C",
            "text": "Tia tử ngoại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q43-o4",
            "origLetter": "D",
            "text": "Tia gamma (γ).",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là tia gamma (γ) có bước sóng ngắn nhất (< 10⁻¹² m, năng lượng và tần số lớn nhất). Loại A (dài nhất). Loại B và C (bước sóng dài hơn tia X và tia gamma)."
        ]
      },
      {
        "id": "dc-vl11-q44",
        "origNum": 44,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sóng điện từ nào sau đây có bước sóng dài nhất trong thang sóng điện từ?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q44-o1",
            "origLetter": "A",
            "text": "Tia X.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q44-o2",
            "origLetter": "B",
            "text": "Sóng vô tuyến.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q44-o3",
            "origLetter": "C",
            "text": "Ánh sáng nhìn thấy.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q44-o4",
            "origLetter": "D",
            "text": "Tia tử ngoại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là sóng vô tuyến (bước sóng từ cỡ mm đến hàng km). Loại A, C, D vì đều có bước sóng ngắn hơn sóng vô tuyến rất nhiều."
        ]
      },
      {
        "id": "dc-vl11-q45",
        "origNum": 45,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong thang sóng điện từ, ánh sáng nhìn thấy trong chân không có bước sóng nằm trong khoảng nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q45-o1",
            "origLetter": "A",
            "text": "Từ 0,38 μm đến 0,76 μm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q45-o2",
            "origLetter": "B",
            "text": "Từ 1 mm đến 100 km.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q45-o3",
            "origLetter": "C",
            "text": "Từ 30 pm đến 3 nm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q45-o4",
            "origLetter": "D",
            "text": "Từ 10⁻⁵ nm đến 0,1 nm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là 0,38 μm đến 0,76 μm (380 nm đến 760 nm). Loại B (sóng vô tuyến). Loại C (tia X). Loại D (tia gamma)."
        ]
      },
      {
        "id": "dc-vl11-q46",
        "origNum": 46,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Dãy bức xạ nào sau đây được sắp xếp đúng theo thứ tự bước sóng giảm dần?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q46-o1",
            "origLetter": "A",
            "text": "Tia X, tia tử ngoại, ánh sáng nhìn thấy, tia hồng ngoại, sóng vô tuyến.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q46-o2",
            "origLetter": "B",
            "text": "Sóng vô tuyến, tia hồng ngoại, ánh sáng nhìn thấy, tia tử ngoại, tia X.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q46-o3",
            "origLetter": "C",
            "text": "Ánh sáng nhìn thấy, tia hồng ngoại, sóng vô tuyến, tia tử ngoại, tia X.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q46-o4",
            "origLetter": "D",
            "text": "Tia tử ngoại, tia hồng ngoại, ánh sáng nhìn thấy, tia X, sóng vô tuyến.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B: Sóng vô tuyến > Hồng ngoại > Ánh sáng nhìn thấy > Tử ngoại > Tia X. Loại A (xếp tăng dần). Loại C và D (thứ tự lộn xộn)."
        ]
      },
      {
        "id": "dc-vl11-q47",
        "origNum": 47,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bức xạ điện từ có bước sóng nằm trong khoảng từ 1 nm đến 380 nm thuộc vùng nào trong thang sóng điện từ?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q47-o1",
            "origLetter": "A",
            "text": "Tia hồng ngoại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q47-o2",
            "origLetter": "B",
            "text": "Sóng vi ba.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q47-o3",
            "origLetter": "C",
            "text": "Tia tử ngoại.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q47-o4",
            "origLetter": "D",
            "text": "Sóng vô tuyến.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là tia tử ngoại (1 nm – 380 nm). Loại hồng ngoại (> 760 nm). Loại sóng vi ba (1 mm – 1 m). Loại sóng vô tuyến (> 1 mm)."
        ]
      },
      {
        "id": "dc-vl11-q48",
        "origNum": 48,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bức xạ nào dưới đây có bước sóng thuộc vùng tia X (tia Rơn-ghen)?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q48-o1",
            "origLetter": "A",
            "text": "500 nm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q48-o2",
            "origLetter": "B",
            "text": "5 μm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q48-o3",
            "origLetter": "C",
            "text": "3 cm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q48-o4",
            "origLetter": "D",
            "text": "0,5 nm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là 0,5 nm (nằm trong vùng tia X). Loại 500 nm (ánh sáng nhìn thấy). Loại 5 μm (tia hồng ngoại). Loại 3 cm (sóng vô tuyến / vi ba)."
        ]
      },
      {
        "id": "dc-vl11-q49",
        "origNum": 49,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hệ thức đúng để tính bước sóng λ của một sóng điện từ truyền trong chân không có tần số f là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q49-o1",
            "origLetter": "A",
            "text": "λ = c / f.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q49-o2",
            "origLetter": "B",
            "text": "λ = c·f.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q49-o3",
            "origLetter": "C",
            "text": "λ = f / c.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q49-o4",
            "origLetter": "D",
            "text": "λ = c + f.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là λ = c/f. Loại B, C, D vì sai phép toán và thứ nguyên."
        ]
      },
      {
        "id": "dc-vl11-q50",
        "origNum": 50,
        "part": 1,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong các loại sóng điện từ sau, sóng nào được sử dụng trong y học để chụp ảnh chẩn đoán xương và kiểm tra hành lí ở sân bay?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q50-o1",
            "origLetter": "A",
            "text": "Sóng vô tuyến.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q50-o2",
            "origLetter": "B",
            "text": "Tia X.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q50-o3",
            "origLetter": "C",
            "text": "Tia hồng ngoại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q50-o4",
            "origLetter": "D",
            "text": "Ánh sáng nhìn thấy.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là tia X nhờ khả năng đâm xuyên mạnh qua mô mềm và làm đen phim/cảm biến ảnh. Loại vô tuyến, hồng ngoại và ánh sáng nhìn thấy vì không đâm xuyên qua cơ thể để tạo ảnh xương."
        ]
      },
      {
        "id": "dc-vl11-q51",
        "origNum": 51,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hai nguồn sóng kết hợp là hai nguồn dao động:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q51-o1",
            "origLetter": "A",
            "text": "cùng biên độ và khác tần số.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q51-o2",
            "origLetter": "B",
            "text": "cùng phương, cùng tần số và có hiệu số pha không đổi theo thời gian.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q51-o3",
            "origLetter": "C",
            "text": "vuông phương và cùng tốc độ truyền sóng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q51-o4",
            "origLetter": "D",
            "text": "có tần số khác nhau và pha ban đầu bằng không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B: cùng phương, cùng tần số và hiệu số pha không đổi theo thời gian. Loại A và D (khác tần số thì không thể kết hợp). Loại C (vuông phương không giao thoa tạo vân như chuẩn SGK)."
        ]
      },
      {
        "id": "dc-vl11-q52",
        "origNum": 52,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hiện tượng hai sóng kết hợp gặp nhau tạo nên các gợn sóng ổn định (những điểm dao động cực đại và những điểm đứng yên xen kẽ) được gọi là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q52-o1",
            "origLetter": "A",
            "text": "hiện tượng cộng hưởng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q52-o2",
            "origLetter": "B",
            "text": "hiện tượng dao động tắt dần.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q52-o3",
            "origLetter": "C",
            "text": "hiện tượng giao thoa sóng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q52-o4",
            "origLetter": "D",
            "text": "hiện tượng siêu dẫn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là hiện tượng giao thoa sóng. Loại A, B, D vì đó là các hiện tượng vật lí hoàn toàn khác."
        ]
      },
      {
        "id": "dc-vl11-q53",
        "origNum": 53,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc qua hai khe hẹp, khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp trên màn quan sát gọi là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q53-o1",
            "origLetter": "A",
            "text": "bước sóng λ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q53-o2",
            "origLetter": "B",
            "text": "độ lệch pha Δφ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q53-o3",
            "origLetter": "C",
            "text": "biên độ sóng A.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q53-o4",
            "origLetter": "D",
            "text": "khoảng vân i.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là khoảng vân i. Loại λ (bước sóng). Loại Δφ (độ lệch pha). Loại A (biên độ)."
        ]
      },
      {
        "id": "dc-vl11-q54",
        "origNum": 54,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hiện tượng giao thoa ánh sáng trong thí nghiệm khe Young là bằng chứng thực nghiệm khẳng định:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q54-o1",
            "origLetter": "A",
            "text": "ánh sáng có tính chất sóng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q54-o2",
            "origLetter": "B",
            "text": "ánh sáng không truyền được trong chân không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q54-o3",
            "origLetter": "C",
            "text": "ánh sáng là sóng dọc.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q54-o4",
            "origLetter": "D",
            "text": "ánh sáng không mang năng lượng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là A: ánh sáng có tính chất sóng. Loại B (ánh sáng truyền tốt trong chân không). Loại C (ánh sáng là sóng ngang điện từ). Loại D (ánh sáng mang năng lượng)."
        ]
      },
      {
        "id": "dc-vl11-q55",
        "origNum": 55,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm giao thoa sóng trên mặt nước với hai nguồn kết hợp, điều kiện cần thiết để quan sát được hệ vân giao thoa ổn định là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q55-o1",
            "origLetter": "A",
            "text": "hai nguồn dao động mạnh với biên độ rất lớn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q55-o2",
            "origLetter": "B",
            "text": "hai nguồn phải đặt cách nhau một khoảng rất lớn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q55-o3",
            "origLetter": "C",
            "text": "hai sóng phát ra phải là hai sóng kết hợp (cùng tần số, độ lệch pha không đổi).",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q55-o4",
            "origLetter": "D",
            "text": "mặt nước phải có độ sâu thay đổi liên tục.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là C: hai sóng phát ra phải là hai sóng kết hợp (cùng tần số, hiệu số pha không đổi). Loại A, B, D vì không phải điều kiện cần để tạo vân ổn định (mặt nước sâu thay đổi còn làm biến dạng vân)."
        ]
      },
      {
        "id": "dc-vl11-q56",
        "origNum": 56,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, tại một điểm trên màn quan sát có vạch tối (vân tối) là do tại điểm đó:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q56-o1",
            "origLetter": "A",
            "text": "hai sóng ánh sáng gặp nhau dao động cùng pha và tăng cường lẫn nhau.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q56-o2",
            "origLetter": "B",
            "text": "ánh sáng bị phản xạ hoàn toàn trước khi tới màn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q56-o3",
            "origLetter": "C",
            "text": "chỉ có một sóng ánh sáng đi tới màn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q56-o4",
            "origLetter": "D",
            "text": "hai sóng ánh sáng gặp nhau dao động ngược pha và triệt tiêu lẫn nhau.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          }
        ],
        "steps": [
          "Đúng là D: hai sóng gặp nhau ngược pha và triệt tiêu nhau. Loại A (đó là điều kiện tạo vân sáng). Loại B và C (không giải thích được sự xuất hiện đều đặn xen kẽ các vân tối)."
        ]
      },
      {
        "id": "dc-vl11-q57",
        "origNum": 57,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm giao thoa sóng mặt nước bằng hai nguồn đồng bộ S1, S2, các đường cong nét liền là quỹ tích những điểm dao động với biên độ cực đại. Tại các điểm thuộc các đường này, hai sóng từ S1 và S2 truyền tới:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q57-o1",
            "origLetter": "A",
            "text": "luôn dao động vuông pha với nhau.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q57-o2",
            "origLetter": "B",
            "text": "luôn dao động ngược pha với nhau.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q57-o3",
            "origLetter": "C",
            "text": "luôn dao động cùng pha (đồng pha) với nhau.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q57-o4",
            "origLetter": "D",
            "text": "không truyền qua nhau được.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là C: hai sóng truyền tới luôn dao động cùng pha nên tăng cường lẫn nhau tạo biên độ cực đại. Loại A (vuông pha không cực đại). Loại B (ngược pha là cực tiểu đứng yên). Loại D (sóng chồng chất độc lập bình thường)."
        ]
      },
      {
        "id": "dc-vl11-q58",
        "origNum": 58,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm Young với ánh sáng đơn sắc màu đỏ có bước sóng λ, nếu ta thay nguồn sáng đơn sắc bằng nguồn sáng có bước sóng nhỏ hơn (ánh sáng màu lục) mà giữ nguyên khoảng cách hai khe a và khoảng cách màn D thì khoảng vân i trên màn sẽ:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q58-o1",
            "origLetter": "A",
            "text": "tăng lên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q58-o2",
            "origLetter": "B",
            "text": "không thay đổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q58-o3",
            "origLetter": "C",
            "text": "giảm xuống.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q58-o4",
            "origLetter": "D",
            "text": "bằng không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là giảm xuống vì i tỉ lệ thuận với λ (khi a, D không đổi). Loại tăng lên (ngược quy luật). Loại không thay đổi và bằng không (sai công thức i = λD/a)."
        ]
      },
      {
        "id": "dc-vl11-q59",
        "origNum": 59,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm giao thoa hai loa phát âm giống nhau đặt trước một micro di chuyển theo đường thẳng song song với hai loa, có những vị trí nghe âm rất nhỏ (hoặc không nghe thấy) nằm xen kẽ những vị trí nghe âm rất to. Nguyên nhân của hiện tượng này là:",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q59-o1",
            "origLetter": "A",
            "text": "âm thanh bị hấp thụ hoàn toàn tại một số vị trí cố định trong không khí.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q59-o2",
            "origLetter": "B",
            "text": "sự giao thoa của hai sóng âm kết hợp tạo ra các điểm cực đại (âm to) và cực tiểu (âm nhỏ).",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q59-o3",
            "origLetter": "C",
            "text": "sóng âm chỉ truyền theo một đường thẳng duy nhất.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q59-o4",
            "origLetter": "D",
            "text": "không khí giữa hai loa bị chân không hóa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là B: giao thoa hai sóng âm kết hợp tạo các vị trí cực đại (âm to) và cực tiểu (âm nhỏ) xen kẽ. Loại A, C, D vì đều sai bản chất vật lí."
        ]
      },
      {
        "id": "dc-vl11-q60",
        "origNum": 60,
        "part": 1,
        "chapter": "CĐ6: Giao thoa sóng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm Young về giao thoa ánh sáng, nếu sử dụng nguồn sáng là ánh sáng trắng thay cho ánh sáng đơn sắc thì vân sáng chính giữa tại tâm màn quan sát có màu gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-vl11-q60-o1",
            "origLetter": "A",
            "text": "Màu đỏ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q60-o2",
            "origLetter": "B",
            "text": "Màu trắng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác."
          },
          {
            "id": "dc-vl11-q60-o3",
            "origLetter": "C",
            "text": "Màu tím.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-vl11-q60-o4",
            "origLetter": "D",
            "text": "Không có vân sáng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đúng là màu trắng vì tại x = 0 (hiệu đường đi d₂ − d₁ = 0), vân sáng bậc 0 của tất cả các ánh sáng đơn sắc đều trùng nhau, tổng hợp lại cho vân sáng trắng. Loại A, C, D vì các ánh sáng đơn sắc chỉ tách màu từ bậc 1 trở đi."
        ]
      },
      {
        "id": "dc-vl11-q61",
        "origNum": 61,
        "part": 2,
        "chapter": "CĐ1: Đồ thị DĐĐH",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Đồ thị li độ – thời gian (x – t) của một vật dao động điều hòa là một đường hình sin có biên độ 6 cm. Quan sát đồ thị thấy tại t = 0 vật ở vị trí x = +6 cm, tại t = 0,25 s vật qua vị trí cân bằng lần đầu tiên và tại t = 1,0 s vật hoàn thành đúng một chu kì trở về x = +6 cm.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Biên độ dao động của vật là A = 6 cm và chu kì dao động là T = 1,0 s. (Biết)",
            "answer": true,
            "explanation": "Đúng: Giá trị cực đại của li độ là A = 6 cm và thời gian hoàn thành đúng 1 chu kì là T = 1,0 s."
          },
          {
            "label": "b",
            "text": "Tần số dao động của vật bằng f = 2 Hz. (Biết)",
            "answer": false,
            "explanation": "Sai: Tần số f = 1/T = 1/1,0 = 1 Hz (không phải 2 Hz)."
          },
          {
            "label": "c",
            "text": "Tần số góc ω = 2π rad/s và pha ban đầu φ = 0 rad, do đó phương trình dao động là x = 6cos(2πt) (cm). (Hiểu)",
            "answer": true,
            "explanation": "Đúng: ω = 2π/T = 2π rad/s. Tại t = 0, x = +A ⇒ cos(φ) = 1 ⇒ φ = 0 rad. Vậy x = 6cos(2πt) (cm)."
          },
          {
            "label": "d",
            "text": "Tại thời điểm t = 1/6 s, vận tốc tức thời của vật có giá trị bằng +6π√3 cm/s. (Vận dụng)",
            "answer": false,
            "explanation": "Sai: v(t) = x'(t) = −12π·sin(2πt). Tại t = 1/6 s: v = −12π·sin(π/3) = −6π√3 cm/s (vật đang đi theo chiều âm từ biên dương về VTCB, nên dấu phải âm)."
          }
        ],
        "steps": [
          "a) Đúng. Đúng: Giá trị cực đại của li độ là A = 6 cm và thời gian hoàn thành đúng 1 chu kì là T = 1,0 s.",
          "b) Sai. Sai: Tần số f = 1/T = 1/1,0 = 1 Hz (không phải 2 Hz).",
          "c) Đúng. Đúng: ω = 2π/T = 2π rad/s. Tại t = 0, x = +A ⇒ cos(φ) = 1 ⇒ φ = 0 rad. Vậy x = 6cos(2πt) (cm).",
          "d) Sai. Sai: v(t) = x'(t) = −12π·sin(2πt). Tại t = 1/6 s: v = −12π·sin(π/3) = −6π√3 cm/s (vật đang đi theo chiều âm từ biên dương về VTCB, nên dấu phải âm)."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q62",
        "origNum": 62,
        "part": 2,
        "chapter": "CĐ1: Đồ thị DĐĐH",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một con lắc đơn dao động điều hòa được khảo sát qua đồ thị (x – t) hình sin. Trên đồ thị đọc được li độ dao động cực đại là +10 cm, cực tiểu là −10 cm. Tại thời điểm t = 0, vật đi qua vị trí cân bằng theo chiều dương và thực hiện một dao động toàn phần mất 2,0 s.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Khi vật đi qua vị trí cân bằng, li độ của vật có độ lớn bằng 10 cm. (Biết)",
            "answer": false,
            "explanation": "Sai: Khi qua VTCB thì li độ x = 0 (còn 10 cm là biên độ dao động A)."
          },
          {
            "label": "b",
            "text": "Chu kì dao động của con lắc là T = 2,0 s và tần số là f = 0,5 Hz. (Biết)",
            "answer": true,
            "explanation": "Đúng: T = 2,0 s ⇒ f = 1/T = 1/2,0 = 0,5 Hz."
          },
          {
            "label": "c",
            "text": "Tốc độ của vật khi đi qua vị trí cân bằng đạt cực đại bằng 20π cm/s. (Hiểu)",
            "answer": false,
            "explanation": "Sai: ω = 2π/T = π rad/s ⇒ v_max = ωA = π·10 = 10π cm/s (không phải 20π cm/s)."
          },
          {
            "label": "d",
            "text": "Tại thời điểm t = 0,5 s, vật đang ở vị trí biên dương và có gia tốc a = −10π² cm/s². (Vận dụng)",
            "answer": true,
            "explanation": "Đúng: t = 0,5 s = T/4 ⇒ vật ở biên dương x = +10 cm ⇒ a = −ω²x = −π²·10 = −10π² cm/s²."
          }
        ],
        "steps": [
          "a) Sai. Sai: Khi qua VTCB thì li độ x = 0 (còn 10 cm là biên độ dao động A).",
          "b) Đúng. Đúng: T = 2,0 s ⇒ f = 1/T = 1/2,0 = 0,5 Hz.",
          "c) Sai. Sai: ω = 2π/T = π rad/s ⇒ v_max = ωA = π·10 = 10π cm/s (không phải 20π cm/s).",
          "d) Đúng. Đúng: t = 0,5 s = T/4 ⇒ vật ở biên dương x = +10 cm ⇒ a = −ω²x = −π²·10 = −10π² cm/s²."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q63",
        "origNum": 63,
        "part": 2,
        "chapter": "CĐ1: Đồ thị DĐĐH",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Đồ thị li độ – thời gian (x – t) của một vật dao động điều hòa là một đường hình sin có chu kì T = 0,4 s và biên độ A = 5 cm. Tại thời điểm ban đầu t = 0, vật đang ở vị trí biên âm (x = −5 cm).",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tại t = 0, vật có li độ x = −5 cm nên pha ban đầu của dao động là φ = π rad. (Biết)",
            "answer": true,
            "explanation": "Đúng: Ở biên âm x = −A ⇒ cos(φ) = −1 ⇒ φ = π rad."
          },
          {
            "label": "b",
            "text": "Tần số góc của dao động bằng ω = 5π rad/s. (Biết)",
            "answer": true,
            "explanation": "Đúng: ω = 2π/T = 2π/0,4 = 5π rad/s."
          },
          {
            "label": "c",
            "text": "Tại thời điểm t = 0,2 s, vật đang chuyển động qua vị trí cân bằng theo chiều dương. (Hiểu)",
            "answer": false,
            "explanation": "Sai: Tại t = 0,2 s = T/2, vật ở biên dương (x = +5 cm) và vận tốc bằng 0."
          },
          {
            "label": "d",
            "text": "Độ lớn gia tốc của vật tại thời điểm t = 0,1 s là 125π² cm/s². (Vận dụng)",
            "answer": false,
            "explanation": "Sai: Tại t = 0,1 s = T/4, vật đang đi qua VTCB (x = 0) nên |a| = ω²|x| = 0 (còn 125π² cm/s² là gia tốc cực đại ở hai biên)."
          }
        ],
        "steps": [
          "a) Đúng. Đúng: Ở biên âm x = −A ⇒ cos(φ) = −1 ⇒ φ = π rad.",
          "b) Đúng. Đúng: ω = 2π/T = 2π/0,4 = 5π rad/s.",
          "c) Sai. Sai: Tại t = 0,2 s = T/2, vật ở biên dương (x = +5 cm) và vận tốc bằng 0.",
          "d) Sai. Sai: Tại t = 0,1 s = T/4, vật đang đi qua VTCB (x = 0) nên |a| = ω²|x| = 0 (còn 125π² cm/s² là gia tốc cực đại ở hai biên)."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q64",
        "origNum": 64,
        "part": 2,
        "chapter": "CĐ1: Đồ thị DĐĐH",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một vật dao động điều hòa có đồ thị li độ – thời gian (x – t) đạt giá trị cực đại x = +4 cm lần đầu tiên ở thời điểm t = 0,2 s và lần thứ hai ở thời điểm t = 1,0 s.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Chu kì dao động của vật bằng 1,0 s. (Biết)",
            "answer": false,
            "explanation": "Sai: Khoảng thời gian giữa hai lần liên tiếp đạt cực đại là T = 1,0 − 0,2 = 0,8 s."
          },
          {
            "label": "b",
            "text": "Biên độ dao động của vật bằng 8 cm. (Biết)",
            "answer": false,
            "explanation": "Sai: Li độ cực đại là +4 cm nên biên độ A = 4 cm (không phải 8 cm)."
          },
          {
            "label": "c",
            "text": "Phương trình dao động của vật là x = 4cos(2,5πt − π/2) (cm). (Hiểu)",
            "answer": true,
            "explanation": "Đúng: ω = 2π/0,8 = 2,5π rad/s. Tại t = 0 vật qua VTCB theo chiều dương nên φ = −π/2 rad ⇒ x = 4cos(2,5πt − π/2) (cm)."
          },
          {
            "label": "d",
            "text": "Vận tốc của vật tại thời điểm t = 0,4 s là v = −10π cm/s. (Vận dụng)",
            "answer": true,
            "explanation": "Đúng: v(t) = −10π·sin(2,5πt − π/2) = 10π·cos(2,5πt). Tại t = 0,4 s: v = 10π·cos(π) = −10π cm/s."
          }
        ],
        "steps": [
          "a) Sai. Sai: Khoảng thời gian giữa hai lần liên tiếp đạt cực đại là T = 1,0 − 0,2 = 0,8 s.",
          "b) Sai. Sai: Li độ cực đại là +4 cm nên biên độ A = 4 cm (không phải 8 cm).",
          "c) Đúng. Đúng: ω = 2π/0,8 = 2,5π rad/s. Tại t = 0 vật qua VTCB theo chiều dương nên φ = −π/2 rad ⇒ x = 4cos(2,5πt − π/2) (cm).",
          "d) Đúng. Đúng: v(t) = −10π·sin(2,5πt − π/2) = 10π·cos(2,5πt). Tại t = 0,4 s: v = 10π·cos(π) = −10π cm/s."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q65",
        "origNum": 65,
        "part": 2,
        "chapter": "CĐ1: Đồ thị DĐĐH",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Đồ thị li độ – thời gian (x – t) của một con lắc lò xo cho biết tại t = 0, li độ của vật là x = +5 cm. Đến thời điểm t = 0,25 s, vật đi qua vị trí có li độ x = 0 lần thứ nhất và đến t = 0,5 s vật ở vị trí x = −5 cm.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Biên độ dao động của con lắc là A = 5 cm và chu kì T = 1,0 s. (Biết)",
            "answer": true,
            "explanation": "Đúng: A = 5 cm. Từ biên dương về biên âm mất T/2 = 0,5 s ⇒ T = 1,0 s."
          },
          {
            "label": "b",
            "text": "Tại thời điểm t = 0,5 s, vật đang có vận tốc cực đại. (Biết)",
            "answer": false,
            "explanation": "Sai: Tại t = 0,5 s vật đang ở biên âm (x = −5 cm) nên vận tốc v = 0."
          },
          {
            "label": "c",
            "text": "Tốc độ cực đại của vật là vmax = 5π cm/s. (Hiểu)",
            "answer": false,
            "explanation": "Sai: ω = 2π/T = 2π rad/s ⇒ v_max = ωA = 2π·5 = 10π cm/s."
          },
          {
            "label": "d",
            "text": "Tại thời điểm t = 1/3 s, gia tốc của vật là a = +10π² cm/s². (Vận dụng)",
            "answer": true,
            "explanation": "Đúng: x(t) = 5cos(2πt) ⇒ a(t) = −ω²x = −20π²·cos(2πt). Tại t = 1/3 s: cos(2π/3) = −½ ⇒ a = +10π² cm/s²."
          }
        ],
        "steps": [
          "a) Đúng. Đúng: A = 5 cm. Từ biên dương về biên âm mất T/2 = 0,5 s ⇒ T = 1,0 s.",
          "b) Sai. Sai: Tại t = 0,5 s vật đang ở biên âm (x = −5 cm) nên vận tốc v = 0.",
          "c) Sai. Sai: ω = 2π/T = 2π rad/s ⇒ v_max = ωA = 2π·5 = 10π cm/s.",
          "d) Đúng. Đúng: x(t) = 5cos(2πt) ⇒ a(t) = −ω²x = −20π²·cos(2πt). Tại t = 1/3 s: cos(2π/3) = −½ ⇒ a = +10π² cm/s²."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q66",
        "origNum": 66,
        "part": 2,
        "chapter": "CĐ7: Sóng dừng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm tạo sóng dừng trên sợi dây đàn hồi PQ dài L = 1,2 m, hai đầu P, Q cố định. Khi bộ rung hoạt động ở tần số f = 20 Hz, quan sát hình ảnh trên dây thấy có 3 bụng sóng và 4 nút sóng (kể cả hai đầu P, Q).",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Trên sợi dây lúc này có 4 bụng sóng và 3 nút sóng. (Biết)",
            "answer": false,
            "explanation": "Sai: Đề bài và hình vẽ cho thấy rõ có 3 bụng sóng và 4 nút sóng."
          },
          {
            "label": "b",
            "text": "Sóng dừng trên dây hình thành do sự giao thoa giữa sóng tới và sóng phản xạ truyền ngược chiều nhau trên dây. (Biết)",
            "answer": true,
            "explanation": "Đúng: Đây là bản chất hình thành sóng dừng."
          },
          {
            "label": "c",
            "text": "Bước sóng của sóng truyền trên dây là λ = 0,8 m. (Hiểu)",
            "answer": true,
            "explanation": "Đúng: Hai đầu cố định có 3 bó ⇒ L = 3·(λ/2) = 1,2 m ⇒ λ = 0,8 m."
          },
          {
            "label": "d",
            "text": "Tốc độ truyền sóng trên dây là v = 24 m/s. (Vận dụng)",
            "answer": false,
            "explanation": "Sai: v = λ·f = 0,8 × 20 = 16 m/s (không phải 24 m/s)."
          }
        ],
        "steps": [
          "a) Sai. Sai: Đề bài và hình vẽ cho thấy rõ có 3 bụng sóng và 4 nút sóng.",
          "b) Đúng. Đúng: Đây là bản chất hình thành sóng dừng.",
          "c) Đúng. Đúng: Hai đầu cố định có 3 bó ⇒ L = 3·(λ/2) = 1,2 m ⇒ λ = 0,8 m.",
          "d) Sai. Sai: v = λ·f = 0,8 × 20 = 16 m/s (không phải 24 m/s)."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q67",
        "origNum": 67,
        "part": 2,
        "chapter": "CĐ7: Sóng dừng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một sợi dây đàn hồi AB dài L = 90 cm có hai đầu cố định. Khi kích thích cho dây dao động với tần số f = 50 Hz, trên dây hình thành sóng dừng ổn định gồm 3 bó sóng giống nhau.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Trên dây có tất cả 4 nút sóng (tính cả hai đầu A và B). (Biết)",
            "answer": true,
            "explanation": "Đúng: Số nút = số bó + 1 = 3 + 1 = 4 nút sóng."
          },
          {
            "label": "b",
            "text": "Khoảng cách giữa hai nút sóng liên tiếp bằng một bước sóng λ. (Biết)",
            "answer": false,
            "explanation": "Sai: Hai nút sóng liên tiếp cách nhau nửa bước sóng (λ/2)."
          },
          {
            "label": "c",
            "text": "Bước sóng của sóng trên dây bằng λ = 60 cm. (Hiểu)",
            "answer": true,
            "explanation": "Đúng: L = 3·(λ/2) = 90 cm ⇒ λ = 60 cm."
          },
          {
            "label": "d",
            "text": "Giữ nguyên tốc độ truyền sóng trên dây, muốn trên dây xuất hiện 5 bó sóng thì phải giảm tần số xuống 30 Hz. (Vận dụng)",
            "answer": false,
            "explanation": "Sai: f tỉ lệ thuận với số bó k ⇒ f' = (5/3)·50 ≈ 83,3 Hz (phải tăng tần số, không phải giảm xuống 30 Hz)."
          }
        ],
        "steps": [
          "a) Đúng. Đúng: Số nút = số bó + 1 = 3 + 1 = 4 nút sóng.",
          "b) Sai. Sai: Hai nút sóng liên tiếp cách nhau nửa bước sóng (λ/2).",
          "c) Đúng. Đúng: L = 3·(λ/2) = 90 cm ⇒ λ = 60 cm.",
          "d) Sai. Sai: f tỉ lệ thuận với số bó k ⇒ f' = (5/3)·50 ≈ 83,3 Hz (phải tăng tần số, không phải giảm xuống 30 Hz)."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q68",
        "origNum": 68,
        "part": 2,
        "chapter": "CĐ7: Sóng dừng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một dây đàn hồi dài L = 1,0 m có hai đầu cố định. Hình vẽ sóng dừng trên dây cho thấy giữa hai đầu dây có 4 bụng sóng dao động với biên độ cực đại khi tần số nguồn rung là f = 40 Hz.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Các điểm luôn đứng yên trên dây được gọi là bụng sóng. (Biết)",
            "answer": false,
            "explanation": "Sai: Điểm luôn đứng yên gọi là nút sóng (điểm dao động biên độ cực đại mới là bụng sóng)."
          },
          {
            "label": "b",
            "text": "Tổng số nút sóng trên dây (kể cả hai đầu dây) là 5 nút sóng. (Biết)",
            "answer": true,
            "explanation": "Đúng: 4 bụng sóng ⇒ số nút = 4 + 1 = 5 nút sóng."
          },
          {
            "label": "c",
            "text": "Khoảng cách giữa hai bụng sóng liên tiếp trên dây là 50 cm. (Hiểu)",
            "answer": false,
            "explanation": "Sai: L = 4·(λ/2) = 2λ = 1,0 m ⇒ λ = 0,5 m = 50 cm. Khoảng cách giữa 2 bụng liên tiếp là λ/2 = 25 cm."
          },
          {
            "label": "d",
            "text": "Tốc độ truyền sóng trên dây bằng v = 20 m/s. (Vận dụng)",
            "answer": true,
            "explanation": "Đúng: v = λ·f = 0,5 × 40 = 20 m/s."
          }
        ],
        "steps": [
          "a) Sai. Sai: Điểm luôn đứng yên gọi là nút sóng (điểm dao động biên độ cực đại mới là bụng sóng).",
          "b) Đúng. Đúng: 4 bụng sóng ⇒ số nút = 4 + 1 = 5 nút sóng.",
          "c) Sai. Sai: L = 4·(λ/2) = 2λ = 1,0 m ⇒ λ = 0,5 m = 50 cm. Khoảng cách giữa 2 bụng liên tiếp là λ/2 = 25 cm.",
          "d) Đúng. Đúng: v = λ·f = 0,5 × 40 = 20 m/s."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q69",
        "origNum": 69,
        "part": 2,
        "chapter": "CĐ7: Sóng dừng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Quan sát hình ảnh sóng dừng trên một sợi dây dài L = 1,5 m có hai đầu cố định, người ta đếm được 6 nút sóng (kể cả hai đầu dây) khi máy phát tần số chỉ f = 50 Hz.",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Trên dây có 5 bụng sóng (bó sóng). (Biết)",
            "answer": true,
            "explanation": "Đúng: Có 6 nút sóng (kể cả hai đầu cố định) ⇒ số bó/bụng sóng là 6 − 1 = 5."
          },
          {
            "label": "b",
            "text": "Hai nút sóng liên tiếp cách nhau một khoảng bằng λ/2, xen giữa chúng là một bụng sóng. (Biết)",
            "answer": true,
            "explanation": "Đúng: Đặc điểm cấu tạo của mỗi bó sóng dừng."
          },
          {
            "label": "c",
            "text": "Bước sóng của sóng trên dây bằng λ = 0,3 m. (Hiểu)",
            "answer": false,
            "explanation": "Sai: L = 5·(λ/2) = 1,5 m ⇒ λ = 0,6 m (không phải 0,3 m)."
          },
          {
            "label": "d",
            "text": "Nếu tăng tần số lên f' = 60 Hz (tốc độ truyền sóng không đổi) thì trên dây có 7 bụng sóng. (Vận dụng)",
            "answer": false,
            "explanation": "Sai: k'/k = f'/f ⇒ k' = 5 × (60/50) = 6 bụng sóng (không phải 7 bụng)."
          }
        ],
        "steps": [
          "a) Đúng. Đúng: Có 6 nút sóng (kể cả hai đầu cố định) ⇒ số bó/bụng sóng là 6 − 1 = 5.",
          "b) Đúng. Đúng: Đặc điểm cấu tạo của mỗi bó sóng dừng.",
          "c) Sai. Sai: L = 5·(λ/2) = 1,5 m ⇒ λ = 0,6 m (không phải 0,3 m).",
          "d) Sai. Sai: k'/k = f'/f ⇒ k' = 5 × (60/50) = 6 bụng sóng (không phải 7 bụng)."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q70",
        "origNum": 70,
        "part": 2,
        "chapter": "CĐ7: Sóng dừng",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm sóng dừng trên một sợi dây đàn hồi MN dài L = 0,8 m có hai đầu cố định, máy rung hoạt động ở tần số f = 25 Hz. Hình ảnh quan sát được cho thấy có 2 bụng sóng và 3 nút sóng (kể cả M, N).",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Sóng dừng là sự tổng hợp của một sóng chạy và một sóng đứng yên không lan truyền. (Biết)",
            "answer": false,
            "explanation": "Sai: Sóng dừng là kết quả giao thoa giữa sóng tới và sóng phản xạ cùng tần số truyền ngược chiều nhau."
          },
          {
            "label": "b",
            "text": "Khoảng cách từ một nút sóng đến một bụng sóng liền kề bằng λ/2. (Biết)",
            "answer": false,
            "explanation": "Sai: Khoảng cách từ 1 nút đến 1 bụng liền kề bằng λ/4 (còn λ/2 là khoảng cách 2 nút hoặc 2 bụng liên tiếp)."
          },
          {
            "label": "c",
            "text": "Bước sóng của sóng trên dây là λ = 0,8 m. (Hiểu)",
            "answer": true,
            "explanation": "Đúng: 2 bó sóng ⇒ L = 2·(λ/2) = λ = 0,8 m."
          },
          {
            "label": "d",
            "text": "Tốc độ truyền sóng trên dây là v = 20 m/s và để trên dây chỉ còn 1 bụng sóng thì cần giảm tần số xuống 12,5 Hz. (Vận dụng)",
            "answer": true,
            "explanation": "Đúng: v = λ·f = 0,8 × 25 = 20 m/s. Khi k' = 1: f' = f/2 = 12,5 Hz."
          }
        ],
        "steps": [
          "a) Sai. Sai: Sóng dừng là kết quả giao thoa giữa sóng tới và sóng phản xạ cùng tần số truyền ngược chiều nhau.",
          "b) Sai. Sai: Khoảng cách từ 1 nút đến 1 bụng liền kề bằng λ/4 (còn λ/2 là khoảng cách 2 nút hoặc 2 bụng liên tiếp).",
          "c) Đúng. Đúng: 2 bó sóng ⇒ L = 2·(λ/2) = λ = 0,8 m.",
          "d) Đúng. Đúng: v = λ·f = 0,8 × 25 = 20 m/s. Khi k' = 1: f' = f/2 = 12,5 Hz."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q71",
        "origNum": 71,
        "part": 3,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một con lắc lò xo gồm lò xo có độ cứng k = 100 N/m và vật nhỏ dao động điều hòa với biên độ A = 4 cm. Cơ năng dao động của con lắc bằng bao nhiêu Jun (J)?",
        "hints": [],
        "shortAnswer": "0,08",
        "acceptedAnswers": [
          "0,08",
          "0.08",
          "0,08 J"
        ],
        "steps": [
          "Đáp số: 0,08 J. Đổi A = 4 cm = 0,04 m. Cơ năng: W = ½kA² = ½ × 100 × (0,04)² = 0,08 J."
        ]
      },
      {
        "id": "dc-vl11-q72",
        "origNum": 72,
        "part": 3,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một con lắc lò xo có độ cứng k = 50 N/m dao động điều hòa. Đồ thị động năng và thế năng theo li độ cho thấy hai đường đồ thị cắt nhau tại vị trí có li độ x = ±2 cm. Cơ năng của con lắc bằng bao nhiêu Jun (J)?",
        "hints": [],
        "shortAnswer": "0,02",
        "acceptedAnswers": [
          "0,02",
          "0.02",
          "0,02 J"
        ],
        "steps": [
          "Đáp số: 0,02 J. Tại x = ±2 cm = ±0,02 m, hai đường cắt nhau nên W_đ = W_t ⇒ W = 2W_t = 2·(½kx²) = kx² = 50 × (0,02)² = 0,02 J."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q73",
        "origNum": 73,
        "part": 3,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một vật có khối lượng m = 200 g dao động điều hòa với tần số góc ω = 10 rad/s và biên độ A = 5 cm. Động năng cực đại của vật bằng bao nhiêu Jun (J)?",
        "hints": [],
        "shortAnswer": "0,025",
        "acceptedAnswers": [
          "0,025",
          "0.025",
          "0,025 J"
        ],
        "steps": [
          "Đáp số: 0,025 J. Đổi m = 0,2 kg, A = 0,05 m. Động năng cực đại: W_đmax = ½mω²A² = ½ × 0,2 × 10² × (0,05)² = 0,025 J."
        ]
      },
      {
        "id": "dc-vl11-q74",
        "origNum": 74,
        "part": 3,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một con lắc lò xo có cơ năng W = 0,12 J. Tại thời điểm vật có li độ x mà thế năng bằng 1/3 cơ năng, động năng của con lắc lúc này bằng bao nhiêu Jun (J)?",
        "hints": [],
        "shortAnswer": "0,08",
        "acceptedAnswers": [
          "0,08",
          "0.08",
          "0,08 J"
        ],
        "steps": [
          "Đáp số: 0,08 J. W_t = (1/3)W = 0,04 J ⇒ W_đ = W − W_t = 0,12 − 0,04 = 0,08 J."
        ]
      },
      {
        "id": "dc-vl11-q75",
        "origNum": 75,
        "part": 3,
        "chapter": "CĐ2: Năng lượng dao động",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một con lắc lò xo có độ cứng k = 80 N/m dao động điều hòa với biên độ A = 10 cm. Khi vật ở li độ x = 5 cm, thế năng của con lắc bằng bao nhiêu Jun (J)?",
        "hints": [],
        "shortAnswer": "0,1",
        "acceptedAnswers": [
          "0,1",
          "0.1",
          "0,1 J"
        ],
        "steps": [
          "Đáp số: 0,1 J. Đổi x = 5 cm = 0,05 m. Thế năng: W_t = ½kx² = ½ × 80 × (0,05)² = 0,1 J."
        ]
      },
      {
        "id": "dc-vl11-q76",
        "origNum": 76,
        "part": 3,
        "chapter": "CĐ4: Thực hành dao động kí",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong bài thực hành đo tần số sóng âm, màn hình dao động kí hiển thị đồ thị (u – t) của một sóng âm. Biết mỗi cạnh ô vuông theo phương ngang ứng với 0,5 ms và một chu kì sóng hoàn chỉnh chiếm đúng 6 ô vuông ngang. Chu kì T của sóng âm bằng bao nhiêu ms?",
        "hints": [],
        "shortAnswer": "3",
        "acceptedAnswers": [
          "3",
          "3 ms"
        ],
        "steps": [
          "Đáp số: 3 ms. T = 6 × 0,5 = 3 ms."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q77",
        "origNum": 77,
        "part": 3,
        "chapter": "CĐ4: Thực hành dao động kí",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Quan sát màn hình dao động kí hiển thị sóng âm có tỉ lệ thời gian trên mỗi ô ngang là 2 ms/ô. Nếu độ dài của một chu kì sóng trên màn hình chiếm đúng 4,5 ô ngang thì chu kì T của sóng âm bằng bao nhiêu ms?",
        "hints": [],
        "shortAnswer": "9",
        "acceptedAnswers": [
          "9",
          "9 ms"
        ],
        "steps": [
          "Đáp số: 9 ms. T = 4,5 × 2 = 9 ms."
        ],
        "images": [
          "data:image/webp;base64,UklGRqg3AABXRUJQVlA4IJw3AABwAgGdASr4AmEBPmEwk0ekIqIhIxIp8IAMCWVu/mA1LMDfv8QF+x0gPdKJo/1fJFkH0QZGeMWQ0A2QDYQ/lX//3wDm/No2krp/5Lc4XvT81/rn/I/q/X1035kPiv55/l/7H+Wnzt9E/6P/0PuAfwL+U/9T+j/6nsd/zH0Aftp+1vvaf5L9APcR/YPUA/kP9x//vYAfut7AHlbftJ8Ef9T/z//m/1H7///T7Df2N/73sAf/b1AP/x1t/UP/Cf279bfBP+8f3D9gv3Y9efxb57/If1v9svWy/qvF50t/xvQr+SfbP8R/iP7h/q/7d+4n3w/g/9h+Qnmj8oP8f1Bfx/+Wf4f8vv8d+5nu17Lq2voBez3zz/P/3n91P7l8FXxH+09BPs9/uvcA/l/9T/039+/ez/AfP3/G/4/i3/iv+B7Af9B/uf/g/wPu0f0f/j/2P5ge1/9J/zX/e/0vwE/zX+1f8T/Hf6H/3f6r////b73///7fP3l///utftj//x2KPt1+EmsJYsUoGnCjkndEIvROsTe12xSgacKOSd3dCTIgM2lYHFNqlCkBnIQRcJWuWViORBCFpRlbtjk5tAqY84ALIymmSeI+sZQhRKBvrt0Nun0Ig3tVrgZHfUpGNkloGOVE+eCwJoraMJnXWrRYWWAVlfV9jkt0dLNK877ZCsO9DUeHxktfUdYQ9awJ88+/Uoohnt9GxTVaSXUW4LYMH8JVkQ+f/I3VUmyHS4gups3xnzNpfVaZA2P/OYFTWjPoH2UKzxT4yQ306VclloI2fr6H7rm16TCJwoUrELHCjrR0Tl1Ob6a7iuR5KXeNhZjzFAihxdNaSTootEBw8+Guy3QEovEowdleKVzLTOYAXKpqaa6E/gM8v4bOrByeInJOJsapGhpk7Lon8xXSmiR6spPXIDwym6mSFqGrWSN7xdF837vXjPOrxIQx01cNTPMf47jAbA6tmROlikzvXDNcR3v30iBLfDHSdl15nUCmEdz6p36JTpHXw/+w2l4KOE9NCi2LNh1v9SLdkGI0qT/r1Sf2JGookYYg1E+Wqkr3/eAXqFeE+p6/96dr7kmUfjA6rP3zCnX+EjdG9B0g2voFb3lPXncOn68zgZ+tgO1egWbLnFDY3FJi0DXgTgq1tJ7NQX6axnlfcJB9crcW1SS+pUP851hyydjeq+tsObWnh5A2Ouv+9MHn+jbVXLLA0mKQSCGXUl89Yiwo7YwNbg777xpB4paW4I3eM+RlHEW0xPrkk6Cqrb0Yuajf3QSTUM17TDbdMep5Wp7cIID/KbiiWXmbe2/9MIDwaSevoFz9gsNMHq6curMZEamHqg6OjX5lsBQK5AuoLrQZ7EdmtvWcbh8OtlM+wCX6ax1K2d6/N8+m0LpVIUOWAdq24vhjb1H/loRaOQPZiov1/50fJuEcFK2rNJ8G+yo3k3faRm5DIssq6jPVWtobwTWq0I8Q7SP9XVDr16swXrdEg5pBCTUD3iQ3QgPt5ooDQfFNQD0kl+G828oJI2nF+8Qb5gd8laUQyTxOaghj69vtm5WDAGVfZ3MmCekqNOU5Rgd9oRcUhjsVR/W2Nl40abWUCFGvPiL321cME1RHEeRm67HSTixsARWQSLkgE5aDKsr5h2eJ3Y+RDxA1XY7joFItaIbc+ilMZn8UnDWHfRDFEY7qGt1VhYdP153Dp+vKEWNL2HIRFyoTopSmSJFBy1QbgWUypAkmAITyku2/3qDcCy1QbgV8hYfF32eqyddmxq0tUFfA50KnG7a/0N+ZSYJKIOAsLe1lyA2XLr2jJJoe9jBEwfJNHyzkK6FrFotBqEh0gQsRwjICiFV81M5AoTBl9KvL5ErRXgupjBcHlv5Rnakt1vECeLU0M0KAvStnxLRRyBR8Oc6WiMKiWwkqnDLr8BlleA008uKvBcRIUV9jyW6bMmlT2d06dEwZG85W7IQkUdzTJAhCSopRXOdaYWaYAoHyUX2NcO1n+yGkrkGGK5wHGM1o992CxaoARANof8jTiIjFfD6n9NQtOBCxpW98iP/BeZ19NUoKv9rFqiOSMRjVsxHCY0icIa6iFAmSdTxIukVhd3InyzIq4XNawZqC/Gwo411YWkkQ/V/IRJp3BlgNMtT+EZPr6vzXD9Y54BadL1pwLwFBY6KQ5qU84vhDrOf8X+sshQVpPYDqLqAWLsq++KUI8JaCegCdwjUbzPJ0q0sZsObYkoE1BVOF7HcZR3cel7U9FS3CRSSpWb4HwePN80Ia3Si2M/tS2Kt3MnQkgb3VolgFv7RQl6iDEBqo9G/InM6WLTdpXbjaMzltrSu1V01cug6TB908rqb1IuLHiMOrGJvV5YvlNPHRSc+52mhX7KPgI5IusvqvjcAYJ5BFUeDBEX2ejUkW9kX4dJg/QYDgkHSHxxF5f66ryNRIUp0eA52/7uF5BcY+iSErHn6RxsdIF7hRogtJNkUCZA51tHTIxokk7LkXTAEDVf+mLe1hjNI3H60uCLWG9WQ/xpg5H7jraksOqyzpPnHl0pGgqz7nAo2mtJJ0UWryQBEe06t8VHLvkhMvL0nT1EyxTWpYoL6heVVPa1hCYr8/WiPY3smGsYoIOZ8pAMg4Dr6HCF2CV2cIeM3IQ8i+NembHwZBGA+wqk4EpyAJHn/N6dout/ggPkQE39RQclq9JJrCWLFKBpwo5J3d3eGzAjbVYEx+gk9zvERkoJwQfYrMRlPIAmtJJ0UWr0kmsJYsUoGnCjknd3i82mtJJ0UWr0kmsJYsGAAA/v6jTVZ0EnWelDn1agAAARwcF3i1d2iXaVyjnFHKDqk29AACq6qI46YSZNIcCjD0BPWITRrJS3FO0dzpSDhFuvMbLkLd5TbBNt/dt/Vs3TbfaRqNpWpckJGIrCKSDm0YleA2dEErwacVd2ieHLhzaSOvR6ia0JrPOWGALV9xX1K/P8F+XUXcvo6wV65/98eWnZ/apzAKfq0XYjD6N2YD/dmbA4TYj9o5U5+LsqU8Nl4zD9TjiavdGxIsf8sPSz4U7xvNdGZjDUUHx1iHxSODjtbyX7J09rT491slsBBL6CsSGKt5/4eNRo6oAqKJ2O8/Mp4dokcUqCD2wpl8U/UoLS/P/K0MoKmLUUe3YttFQYQos/sYAIis1Q14ipAln2/7+vtjuC6qQuh8colfwdkcrw+QREVGb1ZLA1DhbE8n8EFaCENotNlURhsQCc2XDI4Oam7R4yd5KkLLzVNslMav0pnFH9k+p6hTJYChmoRbz02oM2ZEgItZp83qr9RFfjVIkK8+uobVQou+9yMoM4J5eUugzpuSDG8ZjKOb4z8ZZyJ+CaYAOf1aGHWChTthUxBhIx97+x6KdipKZhyh4F3073kdmwbsCcscAq9MYpk74O4dvxAJ3w+1M0+0xWkG4dKXIq23MP8iFmGd07TRInEJH2pdC37eDCKzJ3rIa3cR8RDrKPRY5zFw81jN2XPVfHpbErOWCUGerC1pI0j1+zOxv1FCBR2LH5Fr5ZBmPxeIhpAv2wmkpRVgfBWGtMJ1b5EPHcpScqwELinHKE/LZSg76lr5CdGtwJ9dVkpgjiDXgLPd5aZlqNm+IbpAcTT7LEbL/ZG3MH+CuLtwylxk+dHLZvtARqZGFFLtVh4SahbEaqH1RodOPGMi5K0U9U9ZM3ygF0iWw5tfzvMEQ+El/pSJVRPQfvdTQB7xEvjJV/x5aeSHQahnYlgmsA68APsMGAj8dm2FvLImCnsEm2athGNu7qSHFCUx/X7gBrh2NHafr6HLGLb6QP3E18cgyvWv3VdTDThsA6+oj/n1X2OBhPwgg63x/E5EFdPF6D1Hy8BmGjfKT3jo/fIuryprtYH1TFBTf5ntdV38AO8e53p9r+hIxcd1qGL0eJ3Z0tCtm7r9pt5Hz0rFLWWZovUu0zsr5s7TGq8fTGpnHA+keQyet5iPd69J6Yw+HrDZ7ABKwVoe9+EwLTgKWdvB2KVOdjF3ataAM7vFcYHr3P+6hPDBSpHUZbr5eqTpCogJskHrT+G7W/HBCEZIVI2yyggmHdFekTV8wxljrLVnlVoZqMLiH47Of5ihWMgsrmRKW2vNrxWx0WXA6kjEgbHBxcogpaDwG2hP1IX8qCRJOuTDqPGeEIAIGRdVBJbLx0zUIRE1ORHmfTRQGQjrtxrFwogsSBgqD6LS6FRwN7CrPgBXHuE0DHKA3pwY5KC2MUZPCRdVY6bxrTzEMMduGz64w5qu3Z3/pDMOJEaQ08mA7B9K4E4p+2x6+1TnHoo1gdZ3BZkjy3111MZqYt03HXCraXOt3PySOdrk8qnWzXnovkne/YE5gRw1NH9NW+Q6KtfGBGGvFH6QFSZNIAa4EYv+4ollmvjmJJiiXdzPj26yEywglkYVb9hFCeWQxUT2mh7EAlbRWmB7qvAszkUFiJ+ZYb+qR5CB4eeQUJxE3fOQ+Uu68g1fSgTsw5RlhfPzztSj+dHB/tpgd16/gliBvETA0EwoEiWC6jtjB9pX23HnwlbuVgRILknKkXytJJN/uRoutzhAieCrqcWfezYW+N0VrXD7Q6TAbe/IH7HqsPITqW58SP2J9X7NraPcgtWmpfho2incx1vPOjJ4BJpZvzdcGbULxTGQ1pXpFeh5Z9Ww4c3J1jqQa3uckHsUtPwRhA0z0d9Qwiow3gYxQYSUnVBSbejzZ2jBngIn30IOoWAP5YhuaiXEmoe1Z3WOShugoPLLJc9VJ/4tSpYEEp5y6SWi0WNXC1xPXWKKBc2C10NPmMNIGYo5y6N0bFRY/axSMAUvbkYyUfgWhc83RLMgOZ++ld8Gyz1J4ElXjmWvkYW3UZsQ0HNaBLxBiQmXOQGAdqvUPKyRLep9mHxcqExFcLtHCM38Ytx1TG+7MdPBYlEhPBYCfvCTO4L3wqePOBmttsNYBUaCt68g5k6jAjBk4pB+0hCNZoCA27r7hCVXNTC5MoHZ7Zr7E9IL6Zz7sgbIxh2X/+LvPZasJxH0sQeushYwTnupQk6HoaLOuNyaUz2TGSW4N5yqwx4Uq+ZEEx9IsMO1aIAR/XtK4vKY7S/3N68juEUhQBJJgj3F9vBmf88lQNFXo6B7wA6e7InIyH8C0f4ilWvkWiXX5QQ6KUuvXUvBBGiaxZ73cHVesl039SrQaQB7emd7OaUHt5A0cPprimhHDVdGpRnm8xun8Ys+Vqanh3TlAzpLwEI1Dw4+bqCl7GDfIxQWD2jevSfqSOFf8MqQvYgR4PU2XcKNro1IY4dWEFMGI4t1ussjkS6KrYnh9OKqFDzhxeqHUt0btatBxAxrw0x2Z4OH40rIcxtNVG/nTZtrzbtV93o2Ebgp+gNNRdwjMq3xZhq+eAmiDr4Z/68nXFAD81h2FEdUx9kTdwnR1nWK1twFOJFa2XtIUJS+g6FMrhtChQHK7ixr7TuRi/IXj7dDwjLjtr9UKz6DtASHfQj59riG2YXssibzgZv8jYbfgP8YgmNWX6guZ37Sx+79H3CAZilip+ZSEFvqZjTSd23rZ6LSMTDW559VjP81Pgl8Ta/HHKLoT3DOm+OdomwYnUd1N0+UUr00TWVBb4FWf5hiF0F6xIkR2fW8g+aphE8rk5B840/axETpapKLFowt7xf7Hf33xr57SrLnrpxV23anI4YD5cLO3YaXI2AYeBW7MiGsC8PjaWQGl0gDs9P0/BH/vH/zF7pW0A3w7bAlJDQ67YCX/P8NJuDdQA3ks3MseS+++r1nGwIpF87jrWwHIj9pdjhLBQA/ibaW0rZdl48D9kyO9wtyA7GG6NbGvlf3yTMXTUS8bHl9K4/9pJzhh610d39qOl4fVZ1U5cZaaMZFXF++V/bWH8BKvOnmTq7W6eyhjMjDrwXa3xLkg8tZKz12VqfSG7sVo5fs9wBrEoKVK8TLC52NkP9WgQ0LyD4D5aQ5EL4b/7xV0MCkHqjOk9WHnmW8BikDnlb1/7CyHBNW+YqAZ1BAeZoL7PrLbL9Vp46Qy5YmSx7p0t8U0gGmLvXoOAFNtzQd54MdwZZaPoS2sl8Zc6+WRw47uToDWj8yWlBeDNUA+CJnsQU7in4veLnTlg/54C2k2HIlFufDh0WxLtwJOjiczw0aQHA+Gw9xOoGd7/+JjQcHN0lztzdLJSWbGB0c8EZxFgPuBWND0iiS3SXun0KMSZmhph1mHdFdk45Za0JqJmgWi9xEblU8+VBc9SUBU+MIWzCw1TQsFGinrWqaMn3vmu6L3+z805q5svFMJzXQD3VaojlZWPx7T4tl+ojp3GaSZrzjnJ9GIxCFrs80VqbUDkMY5w/x2rY3ih1IpDPiXKPBXaUCISXtg1SpuI69OxDvLVHH6zsGjHXch6oBILgp4Pa/QKKCePzq0Q+gtSSl1K8QpnGvnKuvzxjq+cEgO5J0QPeHIQ96wUKdmfVFwGHtB4TOGeUhOyGLbDu+KeqU73oB4mlxuLgs2sCBhirRaR77xUFYGmpStAsHFYo+lTaFJ4IeZiW8WnSBEeHTJAVKbGW0WTRq49WBoJipN5yeDZCc/9NW0gA9rX9kwj7GkioceuxDE34LrHFoI2EQ8241QbLZRD4DmsisRXZpM7P9dEziWjtGfjNku8bpnC3Vjse4R65qGTBMlXwo7tVKxag2hFKnsvcuQcOYGfvWXFOHUXtYcpYsE7Eo8wtj3nAIOpRe7GV2Bk2dYJg8Cj1h6dWEtvM5QIINaxnJRsCSUETwxb5m2Wj+RNgyORq3nHN+2OJ/xyWIZmA/15f3uBaTO0Cd73ULW2rFgNEHkEW0YADmRchayT90ZuQA2VLvzp4qB5CKWub02BbO9O0Vs6TkAFntPsj2cvsAWivZcL3kj0Nzj/7UcXf/C7RXlgUjByqTWXI/+X3deAIzcZe7W+Xfn3rcQapkywGLLnGC4cGjdY7U9zsgDgGcJOuFLOYf24V360F57Yhh8ZmK7jdYIEddxqFhiBFbw5o5mirkFLqTtlAixz6HNvWqDY0YCUBeRo5dFwIbFJzzvdU1zg+oYe2k4YxCbfo04RO7/vQZbhW0YcX1VHI8dut7CV24hoCXjSLucdDyTOuCg/gTCbMO+sMr3zBdpTD5W9l01H3FQqZd5oQ4EeL3vIx0GG6tY6Z4HXyTamaYzAtaOFMUvvbrXkEz52K6iLCYOo7xVFaN/iX2uA1k0aZax9SKDzDOuLzxS4DqTlT7V3FclW1+VOjbEjYSJIi7YoOh7kdemKqenJFvTIYHtvnEXMsok4mlvP1Cq+r2kCaba6vJvRJcvRmUXAoForWEC9FmDT42Ngem3/KYxqJLg4k15PDCvwfvxfH+/9G7zPO38h1EFt9G3LD0L/5bsc0/QogZfZLeDwWOnJTBL6vdH5+Xef32Z7L6qLa9NmqpMd0RV5jy1NYZ0Wh2bjChkgZrYgnp/nlM9f13tJvk0v5qZwGaT1nrjEQzzA6fUwarZRgw6ukP6GrGJ0PHrOS04LxWnpWbORXtMV1AnRxFKHWI8AruKVWNVxCWES36F9YEXjdqBjfUiVgyU0ZMrrC2ZhkypUMcPV/imdbVylsPQu2BQFfXftjIyebmBWCGFY+QyKytxpjMR4t9fpU8kSOSp7LkURxR/TFCcd1NQoSIVLeSRjRx1ohkCnh+uh913mxfdMQ3ujk1/pmU7RpFNW1NqR3EfRN/0e/pcBv3BIJU6cGExl7TAOXMllEHPU9GrGTiLawdEc9CUBJGSulkf9VUs8ypwuxyETGXhrqTFBDY3mMre2qc9TR+rDC2e4B+LKiW7r/r+R4OJaM87vhWN6n3yrtLB++NdSePF/LLPQR+5xXCJ7TTOLYChL4hxHUAvAMpnR1Bx4ISJPft6HtAMd/5yqFP2fcY1mLJkHlpuZDAyCTHY1PNBJsqsV+IsvoeYDu/ZdmiRj92oULAQcS21zsB9fxKHHnB7jc5z+locUEs2GfhrTWvT+6AG4lwepHI55ZTuVKWXEWf7n9QFEjTltH9ycmCbcwLwmLHR49HRdOWM9AnGnWM9ASRv7VTzRdB/Ys+Z8iqVuwZsXIXWs/xhgQeN7YFOAWz9aDIeeifQYgR6W/hpapsCB97/kubLbaMUNnEDcdEU81Nd8zJUJ9w+67v4S1HSHrIeJUO59w+67v4SuBdOVBPlcE5YAVad1TxzbLDAjgjY6GybcgLRoQp8KrrsvwlpoKc1tFedsFchiCN1p5w8tnqZnWUwtkBf1CwsyAAhgGTMdmTh1H6A7oO9VcfphT/UjCBWVdhWj16omKUslRrIo0MXSj5cnza1omfaoLShbQ31Qm9vaVHg3swmnSU9Cgl6MGLc3iFQKdXTmfRbqaNG7DN16cFcyAcVo/nO3lLqcCJmSJQDEqx8wGFFUtn3lKMQV5/7cpXByobaafYZ76pAZe31FbNj/Sdt/cvv/2AFsZmg+yN/mayQg9THt/seecND4ZbsIbGTJgWNdf3CIfDc/L8g1QXAFDxUcMOeAIOA+jAfl5o3Y9eVZ8NBfelGFLs8SHBDsLT44aru16OGtzlG6gtuhzBlrNQXIpZmq4od1K7nJEgtLEXy7vPOZILVsFziVDLYfwbw+DCmAJ+NsAuD7yNi1YWbr4GS67NLtA6x6Cnm6yp+IU2WdBZfXOIKDzCMlOoqntIRD/g6UCdfn1nu3C+POqBSvBy7X8rWLqouKqSYjh1T5QDVtebrfSAFmZnaws28RfYRaTCrZIoFefgf6BkkshTKITihFQ0FIXfx7Clnh/MpvWbwcPBmYLr7Jcm3NlNfAn/GPS7Z9d8TWRw/MjmnQF/RDs/EdjpK+9/FtnTyficbv/jgwznEan7AdtjtTtq4T8TeWkWg3SVhKkimF4Kzu2A2bfsVvmI+2pWGlO/dqW0GHyOKJwjlQcBwv0Yrc8CIPwbk5GsPhL8Y1T0wEjPmPuIvcXbb4zsjjjVh6P6/xEUbYLdEKeat5v4jXZVmm3b2cl85Hx+KD9Mqx/R5XHHUNVDCVNoy3nPfpngBiHBgFL63aKfvQXQR7eU3xBs7JKwppme0UeUiOR9NrU5tZHv9aZ4Ztnq0f06l98Qxh9XposObVZykVoXhszS5dfAdbJUHxbUTi6PDUU5uKDYMcM08VQgPKBBvVSEpZJ5IE16Sm0VbXa8EvOJPXER7ZXjmczy4zwtTho79JayGt6VkFng0FhS17+CMadkE/zldHrCkR1ZUjPlEm5UGCkDYboX1gTcIRWQf6PxW5HKj5rZrMRlqZWGlg3SWQwOzK2Y2HFhF2wPKcHffl3zAb6udqYOzQ8NxSvjVbT3ykgxgua2etLzw1tTvT2Uv1ZgWY9EDlGMuGjhOrrja2nYMngX+t9uRr8OvmQIlGGsadyJXaP9iz6PaxeXaECExR8+as69g4yaNVV9XRBUTWx5bXDOXsBpdZr68PJ2y2s0t3RFzJxO6XaY2gGPcDYC6A+62fWscMh5qBuoTxl+Cjx1E45qMWCgG9/wfaCddFFk0jpfEgGeeYwna0LjGKFBFIZXjaeDIi+KrfkpEkOD8eDut+p64ZqPFFB29PkGR0vctLCQF13OgLgajH07Xg8QBzJ6dPQreUUHZlg4abgx3EULG7lYn14L8dPq1lawhOODMYbX6i8LZH8IdWNX6PwMkOQ1lG4A8b09Y3NU6fdtgrGhJHQQs24rc5FH+Lu8ib4G0EikIS62phpoVWRNWkkkQC+44Dv8xaFITQReR1lodneUJeJgWLms91+sVuGmC94Xone5nmVSCyS6heiTnd6RVxVKmgJBsnEiDDW+2cqzOjKnuU1r5qOfhLi7rpE+OqdHLenKwyKcNliet1zq7PrO/k8oVUqJyZnZyTfh0xSEb9Na0OMiajOzK+T/89XHqlNRkE9eJH2Jw9Yj1BuRpbplz0Yn/2r0Tc/hK7bclzrpEMyIZeuAmJJAu5yJ4J5cdWl1MILQmn99W0SwE1uI6nPqfENluV8BuwY7+efM6QgNs2P+1xuNqjeafjWyvSls0KaSpM4U9Uzy1FPP8Bhcd5bIaLLkL6XW1ciQH36cjoQTXwrLikqPtWiTojZX1ypDXwwu+3ioSg4CRZwNAf/Iktf01Vi1C6Q5k9WZh5T6L3VEdnK85TZOVhiuJ+JZ+vEn8ojzE8Ol6PEB34tIu3euqHWrFyuxBGYoTi5ThiF8DfjK2uuPPGS0khIERhERdjyYzayKpsagZTw1WbdNwcxzBSrv6WLyfzd9kITPo/Rotw9Hi8e4PiW97xGGMwVqac+7jTEnhCKxpaRellD2fjXe0ZmQVwYIPqtoEsMBxSttZNVZ6BIagRVgMqH3PbHzldJjTBAPtFT24fflo+eDq1YFDLqDpE/py2tf4obPVp5ROfCPodBpiP3jcyA5mVUsg6nWiQdNTi01gxQjHq+eYSdtq/AI9mhdUY8540MG40Gn/ZCgLApJWhT1dI8yfcFf7jTTy90qwHQ1y/qwyfOEsialoNsG5ffNuVBlfmhuVlOwlRcuOmZPtqlrVJTYueiQeZfu04eGYV0+VlqzKN1uZVZRl105gsOZ2XDs+NAo/2usZwsn+Gllk7nyVnvNbdoiOiPUuWRchFH5beHksK8fsImF5BxMFBGR8+S8pMZm7m9op4iPNTWw0EVFrTO2zGJBG23w3WFJ+JOamcydSWX++vYWU7RnF3V5X8lbVLeanFrT0P4mzbRYH/JHhL0xdRmiAFrrLUaZ/AVkTQX7EAVjsYeM4/FTZpXiUzyzJwcl6D1X/YtiJOAy+3kUQsi1AGXGpdsb2yEW7NMzOJ/qRa7NRepMYiwAvDZzh8PU2+sCbvOQJ55aF8l2j7+j454GN1NoK09jP1kqW3aLNfJ3GYErW+hHyy+scC6E99KSp51hNCtWv75DxgSxax64yrfQgJrO1+e85tIWMBBWN8IQM23112PTY7juzOxAs8ei5wae4sCaE2tzTSN9MZxyD+MTJvWNNm/shD50bFY7CwrqSERldVOo3cOyYrk8Bty4ZrBJwyIjyxIdGJaywM4+SVh1hXxQTbzpQE4wCMD1v8P5VW2WyVfbtZ4h0rmni6cEBCyLoAA9Pht5D27+QJSwQtg7LHQmYaZVzzufKzr0XvZzZjUUTHJkhNibgVc5RWykY1NK9nytY3YukPaGw8HST+Ne4uzpS0UmePKnbRgp5bGj1cxwxIeElWp5H/NhANd2/vAqVahJylqEWgl+kCtiGZ4cKpv+Zd1neHWl3iV1WkzrT03wO9Uju+4unkRRB1bGCKqPMuacS12LMLSY1oQpgnROidgX+drmN9iY2m/mZK3LAvjrCfpU+2+IMvhKYiZKK3+JGmsnR8Shy/ggOFUlIqIo+1V5oChslAa5bomcZtJAI6oDaoNBzmanV6NCbTMtrcdogfDrqzF99ayxa/ZW7Joy5CubGbUWpdzB413b+nYMqGCLlDR58nGuAsGP12S2Tv7uJLxIT3Mm0miD//6WbitkIvFDsgvlJJWRZ7DcMFjPOsNS1u/g2U2oolLDiNEijisombZ7RSnw8SLWTKcPYblA/IHw1tsEaxw0U+DaXLRp+8+3Gg0mwBYO8fn1mSio081fyR0fCTuEERBa6YPFDkOjuJizyTWzVyR6vVMuh06a5iQilJTOjJpO7utAK2NEf2/261CCrZIiMNDXZewlVIF7QD0+MD3Grt6E+O2rzC3Atmdc8S3xJdM1VUgvU3516ltK/bLX1wB7YG1QZp3qg039z7boac0Irh5M+n6Rp3CKZYxTqLToN9ePo/I2Ha28OJCIS100kLPk5pU4nE8pwdRy6XR8+ksfSgdwHU6C35DWBqbhxDyAPu0w//Z6bRT+7plAVcuMFgxNkUk8RYJLK2IdPUFTwItZqgi4L5SNsMfuoWt84sdZ6M8Y4eMK6cp8F9UDVlgLOaGvmefA41ojFNR3Gxu+A9ymzN7trcW+wkdQFMFjsGIDsGeDsZ0YS9FmXftgzwwElgK2Pwkl+0oQB3Hls7NAu9rr8XxsJ2FczV+gfjV7tsBq1rtXh/7HD4Cf8fTG7vgJJvczatYoFoWGHOBWTSN9aT7Kf4qn3LYcZbvxiUMyDZvvVcJO2+tg13TAh/Pted6ypFAB1wvsQHaRuTsSqjWZ2GuSM7p1aTP9NWGh2kfCIKyixzrN1Ra1e3Rd0WRM7BEufhedh68maior8fVYPzebmOrUDsUXMOzsAnevI8pmqaYLu1AK1x//fQksR4Y1eY5cSpSuHEKKrCPibq+kGD9wXykbYY/ayWD7G32KaVk5n5ZPANHgU8TmioS7MrKkNH2Dge421nX0xNHz7crPSeAa6QtLcW0f//xArDSgn1+feHI24bNQHIR5PEth7f32p4TJs2Ar4S69XPW4ARFQZafl6BMQ6niBC93tJ/8dQIwIJVOZEylma8T8E97KEfxB621+cNpZ5DKWvpP1tkbEfSGeoqxNnpSu1FKXGU9xZhapLHHEU+6GDOMN8fdNgQO6df1eBwdHZkAT9TOQQkuzXoBE1wbNfOOxz6sSRuK2oZ/IuGfhejVfjy3/7Dz2FDAz/RLQIrx4gHWbsvTZjP2R++jOyNuf9/nCvKq7s9gsE2I/Q1XMXlykKVCIqeOl91DTRe/GFl7S/GXSJuQnA+IuyA/857+1zmDEKTmT1ShLNU+pj7uKn9Jfw5Y0FVlsc/ZT8NK3DS7EHoNItbtL8IquxwRMVj6ibQpc0T/LXJ564aqV/aZH52YBqZRw8o+TY4fZ6Kk8VtGqJd6pqkTOk+sn1ZQFLkazqYVJFRiSw40vtIv0fSpUUFblgVuEAWrU6DqYY5A/GAYFiJwbEt/mo3HtANWPtWBl9c0DIi/TFfkGx/SUM0zbZSWvzy6zapTgRX2WeBdgbzxXhqrkBnQksLn+RuLksIBtBUwYyPbCCUL+FapkYORQRsQWzMmJ+PgK/5mnmtDiDBUkSIBYMfrsurB4XpT2xlTkTYJWmINJKMlQ1Wsooe9pLH4PkVCxQvyzBlwR3BUs9IgWOwadrUH6XJnQ7zmM6rYPggm4vIL481O4YJWHHT8uTrnXmJIXdSw3GFKHJ8ZzJQjZ9RDjS+0Gv7ApVvCN9BrMpU611CLmsDy9YjYpIWIuOFkynxxFjjAYJ6KuXhJK7WisUrE1IfzF7bYqZZYVt61l7fZrvX53scMR5OrKxBN0GkBNlHCxkLF0j2XwgzoJeCeNUYqYERd0DqGAmHo+/qg+l5hbgWCSMmLPKzkgD9ddX67f1RTcvJ3e/gDxuqhWEVULqQgeaDhhmPBuej2NgLsQ80hP+35PyjgVEzwADiFzPZVrVA9n0hMl8h/aPKqUECpivjLivMOzi9dVn8uZq1HgNRJkZsU8XC1tYhkhNv2UA8KUk5sJ3WAwS9ht6X5VG4z9nLidSwgnnJcXbvHYfd9nai9txPDrC7BGwN7eRnmu31F+lnNo1CkflYU6U/ch2oKxNJmSIAXYl/QCuOfQoTQi6PvlqE3kRzA8dPIMWNUv+TIYN/5vtqilPWUYg6/I4Yho6FIly0xZAT6hZ/Y937HT+vV4cyODFkuALvWM2amcSMqh6zI+UHMCGgG4xA6csbWgXqoegF5zOZbgEbk8VQrLazc56e1vy9cLZpTV3m8lBSmLIXWCIWbe1hJXEAUai/ytlO9k0wdut8mIYnt8I4A9xsvbjY53Lzh16FzOdUV2ba7azmo8+iJa9KuQImE4BLFhj4fju6BJtpqe8gA1C4yPku9VONm0UQ88c1t5lxeJc7az2cHlMS1pEDl/vLyyp2xIwey2nzKDQylB+JQ6RibAuVrg9UzXef+u65zy5m36ijaW9/43BLRi2fvy2q+DNKhuEVeWPNoZoBYsb3S/ihImaE+XpboZS4QjMck3rhfC+9SNY6G9riirgxPeZSnJjPMBIIJa4JeE1W+m9Up2bWeIRLLEka0D9y2iadhkk1gKVx+zhM4vFZtOYyGNrVntWsFjvEOGD5ac6sZDpXGKcNoNnH91xk65g6uCJbg8YUzR7U8La+ZV8eKx3MVKsQdZU7Uz7RImF/jBlGDIHGX/PoiMyIoDWV7nk+6MoEwvsVF/NeqkiUdF7KdHdSdWiN0Wt0Y/9crcBRh/x1MTg3qWsLxoEKS7mHaA18E6pQ8zqRUDUPYTmDYOnhdffoxDkHhdEoBp+qExrZ8ldzxKOCXyCTTO1EsaXMESzeSdGn2yn4WuHP5lOFiPX9kwXV9uJ5FlpeHmRvmaWiD31Nw0INotmkUAcCFbYDp1dUnb9jfF7BBKwRhNwnVXl3coPxeFivtApaskYDyDClILJe7yyFZRQqOtKO9sJeKKwzEQzjANFRjvsGcaQmALgpOiEYycj3cTADEM0NsXBHmloECX/l3rAfpnjr00lMkg2HVyg/IuYfr2puc50o2XnaPaARi18bthrUKo0xWb0NFt6XQNZZXdE45STA+CruWC9CcNOjMEG+p/KqWGrcJ/mHIOxB6f73MvPycpsZXVJs1CxiKtkPuxmom5QgzLMlHAJO+m0IWAtRt67tcQJyIhP/QOYXwRThTshcAGUQg2CtYMxx2rgK/sXPuH726X+LxN0Kd33+XRT2VIHGfoWAX4eumaDcf6hbamgUA+H9Ykph10sxaZuzsUYguOfiMpcB4CZahrmnokdd+mYeCa7rlFTlrgj7piofvKKWsBcW4e+W7eUs5kK80NDJTsF9WHryuwAVRJs1hLummINmXvYClokmOIcQ+TJus4KsaRejXeerWDG4zTbPS+c65xPI0cvQReKcl4wciRHMf6Xdy1+bsbINf3cTj9XXH6rjReGKtr5xCP/JkaTEFckzaXW4eRm6ypxkscn3vbj2tkrD+ok6gMsDede40t6jRo9tJbl8JOVl/xkOsr+7e8me8FnJRNS4S2af16jvOhy1l6eUnoEel4QhqfZ5Wy917dmlx3BRwfbvPnW0hrmrQcGQTTrLGLoPExza1PTZx0ovHomYVC3QbF3Le1jE5SDI0+SIaqPOL8hshFVD6bjV1FpDAh5kRhmWIKssQh3gDMR3/WwYj1LDt/tIZ6zjFvMsRCrHGrWvNJLC84VSXCAESwqZOgLfbNo1LvF1Nf8qZiLke1rH4w7ynug0CuyH29rWXsC7ka8pFm320D6jGzrHjoJfGOmrI/Wgp5ynDhYzQ84c035C46fYREBawTzZ27zxpaufCN/HVhbLJp1af9TVes7KNizoQJ2YuED8bFiyZw6FDe2rxOaSP5NTJANP9k+g3/CrxeXl5iQeK3dN/BsxCiugvd63y6my3QFe7gH78CqAEDnb+t1UsIu6KQYAvClraqaqQMDgVyC6MpCQmoNq9eTFo9IRjzeDr5nGUSR9JemLPZhxGq7SinuuF0qh5xCkz679pvknrD40nXiWvJeuCsF5Gk9xmhir5maJywMLsqz2K8zWMfTRIAkLM0tt5d92uAMsXjV7yIWJqY+X+gdy1KTH1fbiCsRYwg0hGNtjlLjKA8BrZbyQBno7Qxy+wu73pzkFQ3e4W39V1u51lj4Ias1kSk5mJE7pvOoGOpwZzka0RPJxlw+jO4XRTcWP0k+wCr7tFKM0ufEI3Bnowd73ve9uWgq+Ngor0bxtkLF+dz2OcBlAEuJeBSCj/T5GlvUwTIv1PbczFj7RqSdhqTAMuNJSf7jqcJc72iav2RHrWPSZszpcKZCe90ip9kPkwp+IFsBZ3pj9ot/ZkdX1spyMeQ0cR4DlCIV1ibkWOIo1Caow64cbQleB7/2ScWItcwj+V7lBS8YexDtyU/ds1mfzW6W/7/SqLmaPVeUoqvyaeGNmpncEf1NmFChGcjqcc01xZSIcg8CO/GADau13+3LMWyUeBMOEt/o9swEYR+rLMY//2XwJBZfDWdz1CjYRWez6vNzfAsi4Kr8XFYGDr8I7wLP0C9sKm7AqqhneacD1deiJIQZf9gpehAv54W9M6O++/G2X6s9r0A1ZpnR8jPsjDp12wPRHHvrLDLcCnKA3f2gRmiZX4m9WkrsHBe7U2fqxFamubnUyhwnlhbxPeWjnHJVObyX1xZd4nuhnCA+O9jo3ovHwTAnRw7kiOmmtCmVs/pPY3SiOBNDjZ5DapqTeG4TNNkWpwjB+gtJhwdrVQ0Awht+AIzDo+zT5xQssT9izYxdZM8kltVg2L8zx9Iojkr5AU+ZBZ5x9ZuQ5rsp1QlPUW/K6s/sc20zSlqQfjJp7QFA8VDSx9oVGT5xW1dMpHU8I3uBTQmzslep/umOoiweBSq62oAkLUy1uSJjyQego4jga6cbNQkRjH2TnaIdyou+l6AzaW+Tofh2TGLgGePvHWjlrNKCb50O59Dh4E2SgST5u5gUOJcEwyJIk/oMLwtu3tmoFZSZONY0VZGHGj8sI61uZuFARLgZyiXKr42gcVLyV/7WbTjfzPdv8DPHiO6MsZAqDeoFIXelLC1ycXvgysEXgtDEaDccBHq/lWVfD1InixFbfREwk9lcrMzHxgvx6z1B2LBHBqQTIMs6TevKlyamNXoYa4yySSFBXUniibc/38nIqxSW3xJnMQBvf3tEE8n9qdm1KcgBD1EMUpyVDU4Quu0L++H9PAWdFhb97LdwwiqMaNy7jYcyImtq/OnbrUZjRxLLp0rA9z3XUcZS6RnHen60dsESOFd4PHinetJvp69WcrnZ0g2zvblFZS5i+Uz7ih3i8fXi9sElYzQI5xU6LYeSt8vd5/Xsf4v619wc5fhikdco/IQMF7/SSGeTpFxJwCv8Spm7cicKZ09Vpz0HuwCdhYXJovDuGbsg/SQoJjDwNkqCP0lqaad7hurz4rFEiMtiVai8KqI1D4WqpdRO8wOD8EeH3g7kaU6Kk0BagHAU2it2rgZyUpRCH8T0gby3zlGdvqS2h1xGqPRJG14g1J5vzehC4uLaqjsfIBiaznh/wHX6HVtTtFNlDHUQl5YK6rHGZ8+YoLPQr0aw5qCwPAdIM6wNjb3SZiB1WRAXXZWpuib6cqfJOHA3JAv/5MlYk082rGGvOu2en1SvmO+IfUKyZXI3Yhj0ujTlTcWZ/L5quTN+3vVo3Cvt6g7SetdDxLhdXxAA1Hfc/D7WRbWgICO+MvF4D40Kb7UgoVpDalD11vdu/TMXlLjGp3wGCq8Ajng+T51KW6FijxxNi55QOLI3uzSgPF2FVr9q2uKWV4n1l6Fvy1wqB56FPASnK/N1vb/CMEAABff2xuIldTnU/1quRgjeCnwjiH+PZ2w7/gxUNtj5ZTGTOE4BnrS1JqC8PwL7pnetF4GdWk3FIWo5mJ0S6gTxr7BmwLq42b0+bedY4sUbUMZGwv3ouIStorD7ID49/et/aUZBFd3ADnYWqauV3xN+zpobwAktfg9wiMlUzWYmNqbWpUG9OXXi/E0EsWPBh9Q30+aLbjsbUwfoqUZ0qajD9CPBSRTNtD+Aw2vEXVLt+J52Ho+/W+GPLZWilNGND+cjSlv79ifAFOC2hOBVRfGTkvQ5OwwLq+i/QjmTfcxe6mprjnLZdIkpKLUE1v3saqI6xsU3lhve7OhDfNIwecHH41ce/UHudshcf/QWGBXeGdK1owzQ/MoBGc+kpytfXyyt96Vkvped79KJUdL8WkEjqdAcEwZVbmUXlmrfDjU+T+X1CUGgENC0dn1iVWmgt7F+k94qgwIaHdH56W0ClCyWTgiL205E/UNf5KGzKQD3ycz+NlozTIDw1N528ubTAgzBDtogy0MFx65dm6fRJgVtMEPV19R1Ht1n3bM9TP8YZn9tLoEnIGZRujyY77QaZ1gzrX9CCsv/MCErEOf8x8BV1ZCdoerHh8ww2+aTr2usuT6cB8HXzv+XDFuRfZf6JjDPpm1H2qxMJyPTtZ3hSeHG1dv8MABT8TfYXPVJKdXmndxO++5l12nIsginFfDiehwkIynNKVgnHH+QSnD3exh8RttC8XkX4wlSO6ONwZ9EgPfWzmOMzeRdmSk7DD6u0SsKSl4dbyC4W8SJtBiJkGC8rqIF9NuFKufheczoKO+TacQUVk4xXaEMjdf5eZ7PLBTqvxmuZhHbe0ZJoRkmsWQ78C63zarGlLT0MmDw9Czz1nFiHySM5+mIGrkjjZYUcGr7rLCPxTHSy/ZUXWziHV1QDiwmIbXi5HU1i+/VbKalzDtSClHU+CUqtHQ6wVbWBL9b4QLUT6DlCp3XPtKDQcXXHPsjkVai+e7sT48XT1H8Y3hE2780+3TMXIzKDN4dt0zS8a+2pe+FDm3ThNDFBVwFYhA8GInn/96a0mIy8Rov4DvXhr24mkXCjY1rcrFfGIwbgy4XmfkQ4cYPwP4TjAgyAC5IGh/QW7VJ7L6bzgm+j+lsQ7uWD1LdL7NJUfuh5yI1sMb62RqNBiTwvLCEADtSQiv0FyIWj53S5XZwx12zIcapOxioDwXQpGme3Vopdz5BjJ4LWTpfeEd92jXDa6Zsw9Hk+DMmBj0cQsuJQGuURgA+bYWegzxgOw20afZO+borgES4iKPEpDV6+k/zWaACjgtG6gOSG75pMPcHzNkZ3FwALDMFZLsCUo6stZRDQJYABKPbXl78Ht3xeOkMtiZLCimUTrk2QEmuQaQGVOJ4dNbP9/coS11nV8GW/UUOdzHIH6wLtZ03QoXNcC6MFiwArwIpY7LvOlFi3TtguBky+Oz5TfbwfFTST4+9LZQNNpOOK/xOLl/WRS2kgj6/4nUUNrFGuZcxIZLVi3LFCfXzolcUM4GvqLS+YLVHUEC6qBiK69Ire+564Gn6Q+h50h1WL324kA+TulStfStAGi4LPXZxJLH8E6PZxx8T2dGJss66tM29O+4kPJSrH5aOgeKpyfFAF4DJCCR9xDFM6dPSSh5mebtaQZTkvq4ORxhlHQkEbsPyIdREczRnCicMAAAAAAIUnBzpKzQK6RPcaT7bxjzZ+9Tl90NRshzw32x/gIur4mpQTn8yLQbXaNt+NALAOFuPSjDcEiTvcuoKUb4KDRYqNfExvsfn4aRbI2ChBuewmlOMj5kBcBMCDghJSkMh5oSzJXAkbCE5gAAAAAAAAAAAAAA"
        ]
      },
      {
        "id": "dc-vl11-q78",
        "origNum": 78,
        "part": 3,
        "chapter": "CĐ4: Thực hành dao động kí",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trên màn hình dao động kí, một chu kì sóng âm chiếm đúng 5 ô ngang, biết mỗi ô ngang tương ứng với 1 ms. Chu kì T của sóng âm bằng bao nhiêu ms?",
        "hints": [],
        "shortAnswer": "5",
        "acceptedAnswers": [
          "5",
          "5 ms"
        ],
        "steps": [
          "Đáp số: 5 ms. T = 5 × 1 = 5 ms."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q79",
        "origNum": 79,
        "part": 3,
        "chapter": "CĐ4: Thực hành dao động kí",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm đo tần số âm thoa bằng dao động kí, khoảng cách ngang ứng với 2 chu kì liên tiếp của sóng âm chiếm 8 ô vuông, mỗi ô ngang ứng với 0,5 ms. Chu kì T của sóng âm bằng bao nhiêu ms?",
        "hints": [],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2",
          "2 ms"
        ],
        "steps": [
          "Đáp số: 2 ms. 2T = 8 × 0,5 = 4 ms ⇒ T = 2 ms (tương ứng 4 ô trên đồ thị)."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q80",
        "origNum": 80,
        "part": 3,
        "chapter": "CĐ4: Thực hành dao động kí",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Màn hình dao động kí có thang đo thời gian 0,25 ms/ô. Một chu kì của sóng âm hiển thị trọn vẹn trong 8 ô ngang. Chu kì T của sóng âm bằng bao nhiêu ms?",
        "hints": [],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2",
          "2 ms"
        ],
        "steps": [
          "Đáp số: 2 ms. T = 8 × 0,25 = 2 ms."
        ],
        "images": [
          "data:image/webp;base64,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"
        ]
      },
      {
        "id": "dc-vl11-q81",
        "origNum": 81,
        "part": 3,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một đài phát thanh phát sóng vô tuyến trong chân không với tần số f = 10 MHz (với 1 MHz = 10⁶ Hz). Biết tốc độ ánh sáng trong chân không c = 3·10⁸ m/s. Bước sóng của sóng vô tuyến này bằng bao nhiêu mét (m)?",
        "hints": [],
        "shortAnswer": "30",
        "acceptedAnswers": [
          "30",
          "30 m"
        ],
        "steps": [
          "Đáp số: 30 m. λ = c/f = (3·10⁸)/(10·10⁶) = 30 m."
        ]
      },
      {
        "id": "dc-vl11-q82",
        "origNum": 82,
        "part": 3,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một sóng vi ba dùng trong thông tin vệ tinh truyền trong chân không với tần số f = 15 GHz (với 1 GHz = 10⁹ Hz). Biết c = 3·10⁸ m/s. Bước sóng của sóng vi ba này bằng bao nhiêu cm?",
        "hints": [],
        "shortAnswer": "2",
        "acceptedAnswers": [
          "2",
          "2 cm"
        ],
        "steps": [
          "Đáp số: 2 cm. λ = c/f = (3·10⁸)/(15·10⁹) = 0,02 m = 2 cm."
        ]
      },
      {
        "id": "dc-vl11-q83",
        "origNum": 83,
        "part": 3,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một đài phát sóng phát ra sóng vô tuyến có bước sóng λ = 300 m trong chân không. Biết c = 3·10⁸ m/s. Tần số của sóng này bằng bao nhiêu MHz?",
        "hints": [],
        "shortAnswer": "1",
        "acceptedAnswers": [
          "1",
          "1 MHz"
        ],
        "steps": [
          "Đáp số: 1 MHz. f = c/λ = (3·10⁸)/300 = 10⁶ Hz = 1 MHz."
        ]
      },
      {
        "id": "dc-vl11-q84",
        "origNum": 84,
        "part": 3,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Ánh sáng nhìn thấy màu vàng truyền trong chân không có bước sóng λ = 0,6 μm (với 1 μm = 10⁻⁶ m). Biết c = 3·10⁸ m/s. Tần số của bức xạ này có dạng a·10¹⁴ Hz. Giá trị của a bằng bao nhiêu?",
        "hints": [],
        "shortAnswer": "5",
        "acceptedAnswers": [
          "5"
        ],
        "steps": [
          "Đáp số: 5. f = c/λ = (3·10⁸)/(0,6·10⁻⁶) = 5·10¹⁴ Hz ⇒ a = 5."
        ]
      },
      {
        "id": "dc-vl11-q85",
        "origNum": 85,
        "part": 3,
        "chapter": "CĐ5: Sóng điện từ",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Một bức xạ tia X truyền trong chân không có tần số f = 1,5·10¹⁸ Hz. Biết c = 3·10⁸ m/s. Bước sóng của tia X này bằng bao nhiêu nm (với 1 nm = 10⁻⁹ m)?",
        "hints": [],
        "shortAnswer": "0,2",
        "acceptedAnswers": [
          "0,2",
          "0.2",
          "0,2 nm"
        ],
        "steps": [
          "Đáp số: 0,2 nm. λ = c/f = (3·10⁸)/(1,5·10¹⁸) = 2·10⁻¹⁰ m = 0,2 nm."
        ]
      },
      {
        "id": "dc-vl11-q86",
        "origNum": 86,
        "part": 3,
        "chapter": "CĐ7: Sóng dừng & Đo tốc độ âm",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Trong bài thực hành đo tốc độ truyền âm trong không khí bằng ống cộng hưởng sóng dừng, học sinh sử dụng nguồn âm tần số f = 500 Hz. Kết quả đo trung bình chiều dài cột khí tại hai vị trí liên tiếp nghe âm to nhất lần lượt là l̄1 = 17,0 cm và l̄2 = 51,0 cm. Tốc độ truyền âm thu được bằng bao nhiêu m/s?",
        "hints": [],
        "shortAnswer": "340",
        "acceptedAnswers": [
          "340",
          "340 m/s"
        ],
        "steps": [
          "Đáp số: 340 m/s. λ/2 = l̄₂ − l̄₁ = 51,0 − 17,0 = 34,0 cm ⇒ λ = 68,0 cm = 0,68 m. Tốc độ truyền âm: v = λ·f = 0,68 × 500 = 340 m/s."
        ]
      },
      {
        "id": "dc-vl11-q87",
        "origNum": 87,
        "part": 3,
        "chapter": "CĐ7: Sóng dừng & Đo tốc độ âm",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Thực hành đo tốc độ truyền âm bằng ống cộng hưởng với âm thoa có tần số f = 440 Hz. Học sinh đo được hai vị trí cộng hưởng liên tiếp ứng với chiều dài cột khí trung bình là l̄1 = 19,0 cm và l̄2 = 58,0 cm. Tốc độ truyền âm trong thí nghiệm này bằng bao nhiêu m/s (làm tròn đến hàng đơn vị)?",
        "hints": [],
        "shortAnswer": "343",
        "acceptedAnswers": [
          "343",
          "343 m/s"
        ],
        "steps": [
          "Đáp số: 343 m/s. λ/2 = 58,0 − 19,0 = 39,0 cm ⇒ λ = 0,78 m ⇒ v = 0,78 × 440 = 343,2 m/s ≈ 343 m/s."
        ]
      },
      {
        "id": "dc-vl11-q88",
        "origNum": 88,
        "part": 3,
        "chapter": "CĐ7: Sóng dừng & Đo tốc độ âm",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Trong thí nghiệm đo tốc độ truyền âm trong không khí (Bài 15), nguồn phát âm đặt ở tần số f = 680 Hz. Qua 3 lần đo chiều dài cột khí khi âm to nhất lần thứ nhất thu được các giá trị l1: 12,4 cm; 12,5 cm; 12,6 cm; và lần thứ hai thu được l2: 37,4 cm; 37,5 cm; 37,6 cm. Tốc độ truyền âm tính từ giá trị trung bình bằng bao nhiêu m/s?",
        "hints": [],
        "shortAnswer": "340",
        "acceptedAnswers": [
          "340",
          "340 m/s"
        ],
        "steps": [
          "Đáp số: 340 m/s. l̄₁ = (12,4+12,5+12,6)/3 = 12,5 cm; l̄₂ = (37,4+37,5+37,6)/3 = 37,5 cm. λ/2 = 37,5 − 12,5 = 25 cm ⇒ λ = 0,5 m ⇒ v = 0,5 × 680 = 340 m/s."
        ]
      },
      {
        "id": "dc-vl11-q89",
        "origNum": 89,
        "part": 3,
        "chapter": "CĐ7: Sóng dừng & Đo tốc độ âm",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Một ống khí một đầu kín, một đầu hở dùng để đo tốc độ truyền âm với nguồn phát có tần số f = 850 Hz. Khoảng cách dịch chuyển pit-tông giữa vị trí nghe âm to nhất lần thứ nhất và lần thứ ba là 40 cm. Tốc độ truyền âm trong không khí bằng bao nhiêu m/s?",
        "hints": [],
        "shortAnswer": "340",
        "acceptedAnswers": [
          "340",
          "340 m/s"
        ],
        "steps": [
          "Đáp số: 340 m/s. l₃ − l₁ = 2·(λ/2) = λ = 40 cm = 0,4 m ⇒ v = λ·f = 0,4 × 850 = 340 m/s."
        ]
      },
      {
        "id": "dc-vl11-q90",
        "origNum": 90,
        "part": 3,
        "chapter": "CĐ7: Sóng dừng & Đo tốc độ âm",
        "level": "Vận dụng",
        "hasAnswerKey": true,
        "stem": "Một sợi dây đàn hồi dài L = 1,2 m có hai đầu cố định. Khi rung với tần số f = 40 Hz thì trên dây tạo thành sóng dừng với 4 bó sóng. Tốc độ truyền sóng trên dây bằng bao nhiêu m/s?",
        "hints": [],
        "shortAnswer": "24",
        "acceptedAnswers": [
          "24",
          "24 m/s"
        ],
        "steps": [
          "Đáp số: 24 m/s. L = 4·(λ/2) = 2λ = 1,2 m ⇒ λ = 0,6 m ⇒ v = λ·f = 0,6 × 40 = 24 m/s."
        ]
      }
    ],
    "essays": []
  },
  {
    "id": "ck1-hoa-11",
    "subject": "Hóa học",
    "shortName": "Hóa học 11",
    "icon": "flask-conical",
    "color": "emerald",
    "status": "pending",
    "title": "Đề cương Cuối HK I — Hóa học 11",
    "summary": "Chờ bạn gửi file/ảnh đề cương Hóa học 11"
  },
  {
    "id": "ck1-congnghe-11",
    "subject": "Công nghệ",
    "shortName": "Công nghệ 11",
    "icon": "wrench",
    "color": "orange",
    "status": "pending",
    "title": "Đề cương Cuối HK I — Công nghệ 11",
    "summary": "Chờ bạn gửi file/ảnh đề cương Công nghệ 11",
    "questions": [],
    "essays": []
  },
  {
    "id": "ck1-anh-11",
    "subject": "Tiếng Anh",
    "shortName": "Tiếng Anh 11",
    "icon": "languages",
    "color": "indigo",
    "status": "pending",
    "title": "Đề cương Cuối HK I — Tiếng Anh 11",
    "summary": "Chờ bạn gửi file/ảnh đề cương Tiếng Anh 11"
  },
  {
    "id": "ck1-van-11",
    "subject": "Ngữ văn",
    "shortName": "Ngữ văn 11",
    "icon": "book-open",
    "color": "rose",
    "status": "pending",
    "title": "Đề cương Cuối HK I — Ngữ văn 11",
    "summary": "Chờ bạn gửi file/ảnh đề cương Ngữ văn 11"
  },
  {
    "id": "ck1-su-11",
    "subject": "Lịch sử",
    "shortName": "Lịch sử 11",
    "icon": "landmark",
    "color": "amber",
    "status": "pending",
    "title": "Đề cương Cuối HK I — Lịch sử 11",
    "summary": "Chờ bạn gửi file/ảnh đề cương Lịch sử 11"
  },
  {
    "id": "ck1-gdqpan-11",
    "subject": "Giáo dục QP&AN",
    "shortName": "GDQP&AN 11",
    "icon": "shield-check",
    "color": "teal",
    "status": "ready",
    "school": "Đề cương Cuối HK I · Năm học 2026–2027",
    "title": "Đề cương Ôn tập Cuối HK I — Giáo dục QP&AN 11 (Chính thức)",
    "summary": "60 câu Phần I (4 chọn 1) · 20 câu Phần II Đúng/Sai (80 mệnh đề · Bài 1–6)",
    "duration": 45,
    "questions": [
      {
        "id": "dc-gdqp11-q1",
        "origNum": 1,
        "part": 1,
        "chapter": "Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Mục tiêu cơ bản của Chiến lược bảo vệ Tổ quốc trong tình hình mới là bảo vệ vững chắc",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q1-o1",
            "origLetter": "A",
            "text": "độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của Tổ quốc.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q1-o2",
            "origLetter": "B",
            "text": "độc lập, chủ quyền, toàn vẹn lãnh thổ và liên minh đa quốc gia.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q1-o3",
            "origLetter": "C",
            "text": "độc lập, chủ quyền, thống nhất và mở rộng hải phận quốc tế.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q1-o4",
            "origLetter": "D",
            "text": "độc lập, chủ quyền, toàn vẹn lãnh thổ và phát triển kinh tế tư nhân.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia: độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của Tổ quốc."
        ]
      },
      {
        "id": "dc-gdqp11-q2",
        "origNum": 2,
        "part": 1,
        "chapter": "Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Quan điểm chỉ đạo xuyên suốt của Đảng đối với sự nghiệp bảo vệ Tổ quốc là giữ vững sự lãnh đạo",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q2-o1",
            "origLetter": "A",
            "text": "gián tiếp thông qua các tổ chức hợp tác quân sự khu vực.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q2-o2",
            "origLetter": "B",
            "text": "trực tiếp, tuyệt đối về mọi mặt đối với lực lượng vũ trang.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q2-o3",
            "origLetter": "C",
            "text": "luân phiên theo từng nhiệm kỳ công tác của chính quyền địa phương.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q2-o4",
            "origLetter": "D",
            "text": "phối hợp song phương bình đẳng với các nước láng giềng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia: trực tiếp, tuyệt đối về mọi mặt đối với lực lượng vũ trang."
        ]
      },
      {
        "id": "dc-gdqp11-q3",
        "origNum": 3,
        "part": 1,
        "chapter": "Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Theo Chiến lược bảo vệ Tổ quốc, những ai tôn trọng độc lập, chủ quyền, thiết lập quan hệ hữu nghị với Việt Nam đều là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q3-o1",
            "origLetter": "A",
            "text": "đồng minh chiến lược.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q3-o2",
            "origLetter": "B",
            "text": "đối thủ tiềm tàng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q3-o3",
            "origLetter": "C",
            "text": "đối tác hợp tác.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q3-o4",
            "origLetter": "D",
            "text": "lực lượng trung lập.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia: đối tác hợp tác."
        ]
      },
      {
        "id": "dc-gdqp11-q4",
        "origNum": 4,
        "part": 1,
        "chapter": "Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Chủ quyền lãnh thổ quốc gia là quyền tối cao, tuyệt đối, hoàn toàn và riêng biệt của quốc gia đối với",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q4-o1",
            "origLetter": "A",
            "text": "các vùng hải phận quốc tế và khoảng không vũ trụ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q4-o2",
            "origLetter": "B",
            "text": "toàn bộ các quốc gia láng giềng trong cùng khu vực.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q4-o3",
            "origLetter": "C",
            "text": "các công trình xây dựng thuộc quyền sở hữu cá nhân.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q4-o4",
            "origLetter": "D",
            "text": "lãnh thổ và toàn bộ cộng đồng dân cư của quốc gia đó.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia: lãnh thổ và toàn bộ cộng đồng dân cư của quốc gia đó."
        ]
      },
      {
        "id": "dc-gdqp11-q5",
        "origNum": 5,
        "part": 1,
        "chapter": "Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Biên giới quốc gia nước Cộng hòa xã hội chủ nghĩa Việt Nam bao gồm các bộ phận cấu thành nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q5-o1",
            "origLetter": "A",
            "text": "Biên giới đất liền, trên biển, trong lòng đất và trên không.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q5-o2",
            "origLetter": "B",
            "text": "Biên giới đất liền, vùng nội thủy, vùng tiếp giáp và trên không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q5-o3",
            "origLetter": "C",
            "text": "Biên giới đất liền, vùng đặc quyền kinh tế, thềm lục địa và lòng đất.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q5-o4",
            "origLetter": "D",
            "text": "Biên giới trên biển, vùng trời quốc tế, thềm lục địa và đất liền.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 1: Bảo vệ chủ quyền lãnh thổ, biên giới quốc gia: Biên giới đất liền, trên biển, trong lòng đất và trên không."
        ]
      },
      {
        "id": "dc-gdqp11-q6",
        "origNum": 6,
        "part": 1,
        "chapter": "Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Theo Luật Nghĩa vụ quân sự, độ tuổi đăng ký nghĩa vụ quân sự lần đầu đối với công dân nam là từ đủ",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q6-o1",
            "origLetter": "A",
            "text": "16 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q6-o2",
            "origLetter": "B",
            "text": "17 tuổi.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q6-o3",
            "origLetter": "C",
            "text": "18 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q6-o4",
            "origLetter": "D",
            "text": "20 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh: 17 tuổi."
        ]
      },
      {
        "id": "dc-gdqp11-q7",
        "origNum": 7,
        "part": 1,
        "chapter": "Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Độ tuổi gọi nhập ngũ thông thường đối với công dân nam trong thời bình được quy định là từ đủ 18 tuổi đến hết",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q7-o1",
            "origLetter": "A",
            "text": "23 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q7-o2",
            "origLetter": "B",
            "text": "24 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q7-o3",
            "origLetter": "C",
            "text": "25 tuổi.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q7-o4",
            "origLetter": "D",
            "text": "27 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh: 25 tuổi."
        ]
      },
      {
        "id": "dc-gdqp11-q8",
        "origNum": 8,
        "part": 1,
        "chapter": "Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đối với công dân nam được tạm hoãn gọi nhập ngũ vì lý do đang học đại học, cao đẳng thì độ tuổi gọi nhập ngũ kéo dài đến hết",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q8-o1",
            "origLetter": "A",
            "text": "24 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q8-o2",
            "origLetter": "B",
            "text": "25 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q8-o3",
            "origLetter": "C",
            "text": "26 tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q8-o4",
            "origLetter": "D",
            "text": "27 tuổi.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh: 27 tuổi."
        ]
      },
      {
        "id": "dc-gdqp11-q9",
        "origNum": 9,
        "part": 1,
        "chapter": "Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thời hạn phục vụ tại ngũ trong thời bình của hạ sĩ quan, binh sĩ Quân đội nhân dân Việt Nam là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q9-o1",
            "origLetter": "A",
            "text": "24 tháng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q9-o2",
            "origLetter": "B",
            "text": "18 tháng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q9-o3",
            "origLetter": "C",
            "text": "12 tháng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q9-o4",
            "origLetter": "D",
            "text": "36 tháng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh: 24 tháng."
        ]
      },
      {
        "id": "dc-gdqp11-q10",
        "origNum": 10,
        "part": 1,
        "chapter": "Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trường hợp nào sau đây công dân được miễn gọi nhập ngũ trong thời bình theo quy định của Luật Nghĩa vụ quân sự?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q10-o1",
            "origLetter": "A",
            "text": "Đang là học sinh học tại các trường trung học phổ thông.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q10-o2",
            "origLetter": "B",
            "text": "Con của liệt sĩ, con của thương binh hạng một.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q10-o3",
            "origLetter": "C",
            "text": "Đang theo học hệ chính quy tại các trường đại học.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q10-o4",
            "origLetter": "D",
            "text": "Lao động duy nhất trực tiếp nuôi dưỡng bố mẹ yếu.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 2: Luật Nghĩa vụ quân sự và trách nhiệm của học sinh: Con của liệt sĩ, con của thương binh hạng một."
        ]
      },
      {
        "id": "dc-gdqp11-q11",
        "origNum": 11,
        "part": 1,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Theo Bộ luật Hình sự, tội phạm được xác định là hành vi nguy hiểm cho xã hội do ai thực hiện?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q11-o1",
            "origLetter": "A",
            "text": "Chỉ do các tổ chức phi chính phủ nước ngoài thực hiện.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q11-o2",
            "origLetter": "B",
            "text": "Chỉ do các cán bộ công chức nhà nước thực hiện.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q11-o3",
            "origLetter": "C",
            "text": "Do người có năng lực trách nhiệm hình sự hoặc pháp nhân thương mại thực hiện.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q11-o4",
            "origLetter": "D",
            "text": "Do các doanh nghiệp tư nhân hoạt động tại địa phương thực hiện.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập: Do người có năng lực trách nhiệm hình sự hoặc pháp nhân thương mại thực hiện."
        ]
      },
      {
        "id": "dc-gdqp11-q12",
        "origNum": 12,
        "part": 1,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một trong bốn hình thức, cách thức hoạt động phổ biến của tội phạm hiện nay là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q12-o1",
            "origLetter": "A",
            "text": "hoạt động hoàn toàn công khai tại đô thị.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q12-o2",
            "origLetter": "B",
            "text": "chỉ hoạt động ở khu vực biên giới hải đảo.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q12-o3",
            "origLetter": "C",
            "text": "không bao giờ sử dụng các phương tiện kỹ thuật.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q12-o4",
            "origLetter": "D",
            "text": "sử dụng công nghệ cao để thực hiện hành vi phạm tội.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập: sử dụng công nghệ cao để thực hiện hành vi phạm tội."
        ]
      },
      {
        "id": "dc-gdqp11-q13",
        "origNum": 13,
        "part": 1,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tội phạm sử dụng công nghệ cao có đặc điểm nổi bật nào sau đây trên môi trường số?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q13-o1",
            "origLetter": "A",
            "text": "Tính chất phi không gian, ẩn danh và lan truyền rất nhanh.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q13-o2",
            "origLetter": "B",
            "text": "Tính chất công khai, rõ danh tính và lan truyền rất chậm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q13-o3",
            "origLetter": "C",
            "text": "Chỉ tác động trực tiếp đến người gia nhập quân ngũ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q13-o4",
            "origLetter": "D",
            "text": "Chỉ gây thiệt hại nhỏ về tài sản cá nhân.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập: Tính chất phi không gian, ẩn danh và lan truyền rất nhanh."
        ]
      },
      {
        "id": "dc-gdqp11-q14",
        "origNum": 14,
        "part": 1,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tệ nạn xã hội nào sau đây được xác định là hiểm họa lớn tàn phá sức khỏe, nòi giống và làm phát sinh nhiều tội phạm khác?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q14-o1",
            "origLetter": "A",
            "text": "Tệ nạn mê tín dị đoan.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q14-o2",
            "origLetter": "B",
            "text": "Tệ nạn ma túy.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q14-o3",
            "origLetter": "C",
            "text": "Tệ nạn cờ bạc.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q14-o4",
            "origLetter": "D",
            "text": "Tệ nạn mại dâm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập: Tệ nạn ma túy."
        ]
      },
      {
        "id": "dc-gdqp11-q15",
        "origNum": 15,
        "part": 1,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hành vi nào sau đây bị Luật An ninh mạng nghiêm cấm thực hiện trên môi trường số?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q15-o1",
            "origLetter": "A",
            "text": "Tìm kiếm thông tin học tập trên cổng điện tử chính phủ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q15-o2",
            "origLetter": "B",
            "text": "Sử dụng hộp thư điện tử gửi bài tập cho giáo viên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q15-o3",
            "origLetter": "C",
            "text": "Chiếm đoạt tài sản, lừa đảo thông qua mạng xã hội.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q15-o4",
            "origLetter": "D",
            "text": "Tra cứu văn bản quy phạm pháp luật công khai.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập: Chiếm đoạt tài sản, lừa đảo thông qua mạng xã hội."
        ]
      },
      {
        "id": "dc-gdqp11-q16",
        "origNum": 16,
        "part": 1,
        "chapter": "Bài 4: Vi phạm pháp luật bảo vệ môi trường",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khái niệm môi trường theo Luật Bảo vệ môi trường bao gồm các yếu tố nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q16-o1",
            "origLetter": "A",
            "text": "Chỉ gồm các yếu tố sinh học tự nhiên bao quanh con người.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q16-o2",
            "origLetter": "B",
            "text": "Chỉ gồm các công trình hạ tầng do con người xây dựng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q16-o3",
            "origLetter": "C",
            "text": "Chỉ gồm các tài nguyên khoáng sản trong lòng đất.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q16-o4",
            "origLetter": "D",
            "text": "Các yếu tố vật chất tự nhiên và nhân tạo quan hệ thiết thực với nhau bao quanh con người.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 4: Vi phạm pháp luật bảo vệ môi trường: Các yếu tố vật chất tự nhiên và nhân tạo quan hệ thiết thực với nhau bao quanh con người."
        ]
      },
      {
        "id": "dc-gdqp11-q17",
        "origNum": 17,
        "part": 1,
        "chapter": "Bài 4: Vi phạm pháp luật bảo vệ môi trường",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trạng thái suy giảm về số lượng, chất lượng của thành phần môi trường gây ảnh hưởng xấu đến con người được gọi là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q17-o1",
            "origLetter": "A",
            "text": "suy thoái môi trường.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q17-o2",
            "origLetter": "B",
            "text": "sự cố môi trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q17-o3",
            "origLetter": "C",
            "text": "ô nhiễm môi trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q17-o4",
            "origLetter": "D",
            "text": "an ninh môi trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 4: Vi phạm pháp luật bảo vệ môi trường: suy thoái môi trường."
        ]
      },
      {
        "id": "dc-gdqp11-q18",
        "origNum": 18,
        "part": 1,
        "chapter": "Bài 4: Vi phạm pháp luật bảo vệ môi trường",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sự cố xảy ra trong quá trình hoạt động của con người hoặc biến đổi bất thường của tự nhiên gây ô nhiễm nghiêm trọng là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q18-o1",
            "origLetter": "A",
            "text": "suy thoái môi trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q18-o2",
            "origLetter": "B",
            "text": "sự cố môi trường.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q18-o3",
            "origLetter": "C",
            "text": "ô nhiễm môi trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q18-o4",
            "origLetter": "D",
            "text": "biến đổi khí hậu.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 4: Vi phạm pháp luật bảo vệ môi trường: sự cố môi trường."
        ]
      },
      {
        "id": "dc-gdqp11-q19",
        "origNum": 19,
        "part": 1,
        "chapter": "Bài 4: Vi phạm pháp luật bảo vệ môi trường",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hành vi nào sau đây bị nghiêm cấm trong hoạt động bảo vệ môi trường theo quy định của pháp luật?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q19-o1",
            "origLetter": "A",
            "text": "Gom rác thải sinh hoạt đúng nơi quy định của địa phương.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q19-o2",
            "origLetter": "B",
            "text": "Trồng cây gây rừng bảo vệ các khu di sản thiên nhiên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q19-o3",
            "origLetter": "C",
            "text": "Xả thải chưa qua xử lý đạt quy chuẩn kỹ thuật ra môi trường.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q19-o4",
            "origLetter": "D",
            "text": "Tái chế rác thải nhựa theo công nghệ hiện đại.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 4: Vi phạm pháp luật bảo vệ môi trường: Xả thải chưa qua xử lý đạt quy chuẩn kỹ thuật ra môi trường."
        ]
      },
      {
        "id": "dc-gdqp11-q20",
        "origNum": 20,
        "part": 1,
        "chapter": "Bài 4: Vi phạm pháp luật bảo vệ môi trường",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Việc truy cứu trách nhiệm hình sự đối với các tội phạm về môi trường được quy định cụ thể trong văn bản nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q20-o1",
            "origLetter": "A",
            "text": "Luật Bảo vệ môi trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q20-o2",
            "origLetter": "B",
            "text": "Luật Xử lý vi phạm hành chính.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q20-o3",
            "origLetter": "C",
            "text": "Bộ luật Dân sự.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q20-o4",
            "origLetter": "D",
            "text": "Bộ luật Hình sự.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 4: Vi phạm pháp luật bảo vệ môi trường: Bộ luật Hình sự."
        ]
      },
      {
        "id": "dc-gdqp11-q21",
        "origNum": 21,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Phòng không nhân dân là một nội dung quan trọng của công tác quốc phòng, quân sự, được tổ chức thực hiện trong",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q21-o1",
            "origLetter": "A",
            "text": "khu vực phòng thủ.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q21-o2",
            "origLetter": "B",
            "text": "vùng biển quốc tế.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q21-o3",
            "origLetter": "C",
            "text": "căn cứ nước ngoài.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q21-o4",
            "origLetter": "D",
            "text": "khu kinh tế mở.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: khu vực phòng thủ."
        ]
      },
      {
        "id": "dc-gdqp11-q22",
        "origNum": 22,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Lực lượng thực hiện nhiệm vụ phòng không nhân dân bao gồm các thành phần nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q22-o1",
            "origLetter": "A",
            "text": "Lực lượng bộ đội chủ lực và bộ đội biên phòng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q22-o2",
            "origLetter": "B",
            "text": "Lực lượng nòng cốt và lực lượng rộng rãi.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q22-o3",
            "origLetter": "C",
            "text": "Lực lượng công an xã và dân quân tự vệ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q22-o4",
            "origLetter": "D",
            "text": "Lực lượng sĩ quan dự bị và hạ sĩ quan.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Lực lượng nòng cốt và lực lượng rộng rãi."
        ]
      },
      {
        "id": "dc-gdqp11-q23",
        "origNum": 23,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Mục tiêu tiến công đường không chủ yếu của địch khi đánh phá lãnh thổ nước ta thường là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q23-o1",
            "origLetter": "A",
            "text": "các rừng nguyên sinh rậm rạp.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q23-o2",
            "origLetter": "B",
            "text": "các vùng biển khơi xa bờ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q23-o3",
            "origLetter": "C",
            "text": "trụ sở cơ quan lãnh đạo, trung tâm thông tin, khu công nghiệp quốc phòng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q23-o4",
            "origLetter": "D",
            "text": "các hải đảo hoang không có người sinh sống.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: trụ sở cơ quan lãnh đạo, trung tâm thông tin, khu công nghiệp quốc phòng."
        ]
      },
      {
        "id": "dc-gdqp11-q24",
        "origNum": 24,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thủ đoạn tiến công đường không bằng vũ khí công nghệ cao của địch có đặc điểm nổi bật nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q24-o1",
            "origLetter": "A",
            "text": "Công khai thời gian tiến công trên báo chí.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q24-o2",
            "origLetter": "B",
            "text": "Chỉ tiến công ban ngày, không tiến công ban đêm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q24-o3",
            "origLetter": "C",
            "text": "Di chuyển chậm và chỉ đánh theo một hướng duy nhất.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q24-o4",
            "origLetter": "D",
            "text": "Tăng cường trinh sát, bất ngờ, tiến công từ nhiều hướng, ồ ạt cả ngày đêm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Tăng cường trinh sát, bất ngờ, tiến công từ nhiều hướng, ồ ạt cả ngày đêm."
        ]
      },
      {
        "id": "dc-gdqp11-q25",
        "origNum": 25,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hoạt động phòng không nhân dân trong thời bình tập trung chủ yếu vào nhiệm vụ nào sau đây?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q25-o1",
            "origLetter": "A",
            "text": "Xây dựng kế hoạch, công trình phòng không và tuyên truyền giáo dục.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q25-o2",
            "origLetter": "B",
            "text": "Tiến hành đánh trả trực tiếp máy bay chiến đấu của địch.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q25-o3",
            "origLetter": "C",
            "text": "Sơ tán toàn bộ dân cư đô thị về vùng nông thôn sinh sống.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q25-o4",
            "origLetter": "D",
            "text": "Tháo gỡ bom đạn còn sót lại sau các đợt tiến công.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Xây dựng kế hoạch, công trình phòng không và tuyên truyền giáo dục."
        ]
      },
      {
        "id": "dc-gdqp11-q26",
        "origNum": 26,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khi nghe tín hiệu báo động phòng không, hành động nhanh chóng và an toàn nhất của người dân là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q26-o1",
            "origLetter": "A",
            "text": "đứng giữa sân xem máy bay chiến đấu.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q26-o2",
            "origLetter": "B",
            "text": "di chuyển ngay xuống hầm ẩn nấp hoặc nơi an toàn.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q26-o3",
            "origLetter": "C",
            "text": "chạy ra đường đông người để quan sát tình hình.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q26-o4",
            "origLetter": "D",
            "text": "quay video đăng tải lên mạng xã hội.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: di chuyển ngay xuống hầm ẩn nấp hoặc nơi an toàn."
        ]
      },
      {
        "id": "dc-gdqp11-q27",
        "origNum": 27,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đang học trong lớp nghe tín hiệu báo động tiến công đường không, học sinh cần xử lý như thế nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q27-o1",
            "origLetter": "A",
            "text": "Bỏ chạy tán loạn ra khỏi cổng trường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q27-o2",
            "origLetter": "B",
            "text": "Trèo lên mái nhà trường để quan sát.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q27-o3",
            "origLetter": "C",
            "text": "Giữ bình tĩnh, ẩn nấp dưới gầm bàn hoặc xuống hầm sơ tán theo hướng dẫn.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q27-o4",
            "origLetter": "D",
            "text": "Tập trung ra giữa sân trường đứng thành hàng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Giữ bình tĩnh, ẩn nấp dưới gầm bàn hoặc xuống hầm sơ tán theo hướng dẫn."
        ]
      },
      {
        "id": "dc-gdqp11-q28",
        "origNum": 28,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hành động nào dưới đây thể hiện đúng trách nhiệm của học sinh khi tham gia hoạt động phòng không nhân dân?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q28-o1",
            "origLetter": "A",
            "text": "Tự ý tháo gỡ các vật nổ nguy hiểm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q28-o2",
            "origLetter": "B",
            "text": "Lan truyền tin đồn thất thiệt về bom đạn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q28-o3",
            "origLetter": "C",
            "text": "Chống đối lệnh sơ tán của chính quyền địa phương.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q28-o4",
            "origLetter": "D",
            "text": "Chấp hành hướng dẫn sơ tán và học tập kỹ năng phòng tránh bom đạn.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Chấp hành hướng dẫn sơ tán và học tập kỹ năng phòng tránh bom đạn."
        ]
      },
      {
        "id": "dc-gdqp11-q29",
        "origNum": 29,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Lực lượng nòng cốt trong tổ chức phòng không nhân dân tại địa phương bao gồm",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q29-o1",
            "origLetter": "A",
            "text": "bộ đội địa phương, dân quân tự vệ và lực lượng chuyên trách.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q29-o2",
            "origLetter": "B",
            "text": "toàn thể học sinh, sinh viên trên địa bàn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q29-o3",
            "origLetter": "C",
            "text": "các tổ chức phi chính phủ và người nước ngoài.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q29-o4",
            "origLetter": "D",
            "text": "các doanh nghiệp tư nhân hoạt động tại địa phương.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: bộ đội địa phương, dân quân tự vệ và lực lượng chuyên trách."
        ]
      },
      {
        "id": "dc-gdqp11-q30",
        "origNum": 30,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Một trong những vị trí, chức năng quan trọng của phòng không nhân dân là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q30-o1",
            "origLetter": "A",
            "text": "thay thế hoàn toàn bộ đội chủ lực trong chiến đấu.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q30-o2",
            "origLetter": "B",
            "text": "bảo vệ an toàn tính mạng, tài sản của nhân dân và cơ quan.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q30-o3",
            "origLetter": "C",
            "text": "điều hành toàn bộ hoạt động kinh tế địa phương.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q30-o4",
            "origLetter": "D",
            "text": "xây dựng các hệ thống đường giao thông đường bộ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: bảo vệ an toàn tính mạng, tài sản của nhân dân và cơ quan."
        ]
      },
      {
        "id": "dc-gdqp11-q31",
        "origNum": 31,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Vũ khí công nghệ cao thường được địch sử dụng trong tiến công đường không gồm",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q31-o1",
            "origLetter": "A",
            "text": "súng trường, lựu đạn đạn dược thông thường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q31-o2",
            "origLetter": "B",
            "text": "pháo binh mặt đất và mìn chống tăng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q31-o3",
            "origLetter": "C",
            "text": "tên lửa hành trình, bom có điều khiển từ xa.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q31-o4",
            "origLetter": "D",
            "text": "các loại vũ khí thô sơ tự chế.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: tên lửa hành trình, bom có điều khiển từ xa."
        ]
      },
      {
        "id": "dc-gdqp11-q32",
        "origNum": 32,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Việc tổ chức quan sát, trinh sát phát hiện máy bay địch trong PKND nhằm mục đích gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q32-o1",
            "origLetter": "A",
            "text": "Để quay phim tư liệu cho báo chí.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q32-o2",
            "origLetter": "B",
            "text": "Để đếm số lượng máy bay địch.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q32-o3",
            "origLetter": "C",
            "text": "Để thu hút máy bay địch về phía mình.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q32-o4",
            "origLetter": "D",
            "text": "Để kịp thời phát tín hiệu báo động phòng tránh và đánh trả.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Để kịp thời phát tín hiệu báo động phòng tránh và đánh trả."
        ]
      },
      {
        "id": "dc-gdqp11-q33",
        "origNum": 33,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tín hiệu báo động phòng không thường được phát bằng phương tiện nào sau đây?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q33-o1",
            "origLetter": "A",
            "text": "Còi hú, kèn, chuông, loa phóng thanh.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q33-o2",
            "origLetter": "B",
            "text": "Đốt lửa phát khói đen trên đỉnh núi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q33-o3",
            "origLetter": "C",
            "text": "Bắn đạn pháo sáng lên không trung.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q33-o4",
            "origLetter": "D",
            "text": "Đánh trống hội tại các đình làng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Còi hú, kèn, chuông, loa phóng thanh."
        ]
      },
      {
        "id": "dc-gdqp11-q34",
        "origNum": 34,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Yêu cầu quan trọng nhất đối với hầm ẩn nấp phòng không nhân dân là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q34-o1",
            "origLetter": "A",
            "text": "phải có trang trí đẹp mắt và tiện nghi sang trọng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q34-o2",
            "origLetter": "B",
            "text": "phải có kết cấu chắc chắn, chịu được áp lực bom đạn và thông thoáng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q34-o3",
            "origLetter": "C",
            "text": "phải xây dựng rộng lớn cho hàng nghìn người ở.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q34-o4",
            "origLetter": "D",
            "text": "phải sơn màu đỏ rực rỡ để dễ nhận biết.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: phải có kết cấu chắc chắn, chịu được áp lực bom đạn và thông thoáng."
        ]
      },
      {
        "id": "dc-gdqp11-q35",
        "origNum": 35,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Sau đợt tiến công đường không của địch, lực lượng PKND cần tập trung thực hiện công tác gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q35-o1",
            "origLetter": "A",
            "text": "Tổ chức các lễ hội ăn mừng ngay tại chỗ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q35-o2",
            "origLetter": "B",
            "text": "Bỏ mặc hiện trường cho người dân tự xử lý.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q35-o3",
            "origLetter": "C",
            "text": "Cứu thương, dập tắt cháy, khắc phục hậu quả và ổn định đời sống.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q35-o4",
            "origLetter": "D",
            "text": "Giải tán toàn bộ các lực lượng phòng không.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Cứu thương, dập tắt cháy, khắc phục hậu quả và ổn định đời sống."
        ]
      },
      {
        "id": "dc-gdqp11-q36",
        "origNum": 36,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thế trận phòng không nhân dân được xây dựng gắn liền với thế trận nào sau đây?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q36-o1",
            "origLetter": "A",
            "text": "Thế trận an ninh mạng quốc tế.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q36-o2",
            "origLetter": "B",
            "text": "Thế trận thương mại tự do khu vực.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q36-o3",
            "origLetter": "C",
            "text": "Thế trận kinh tế tập trung bao cấp.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q36-o4",
            "origLetter": "D",
            "text": "Thế trận quốc phòng toàn dân và thế trận an ninh nhân dân.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Thế trận quốc phòng toàn dân và thế trận an ninh nhân dân."
        ]
      },
      {
        "id": "dc-gdqp11-q37",
        "origNum": 37,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Khi tiến hành sơ tán phòng không, đối tượng nào thường được ưu tiên sơ tán trước?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q37-o1",
            "origLetter": "A",
            "text": "Trẻ em, người già, người bệnh và phụ nữ mang thai.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q37-o2",
            "origLetter": "B",
            "text": "Các nam thanh niên khỏe mạnh trong độ tuổi lao động.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q37-o3",
            "origLetter": "C",
            "text": "Cán bộ lãnh đạo các doanh nghiệp tư nhân.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q37-o4",
            "origLetter": "D",
            "text": "Lực lượng trực tiếp chiến đấu tại mặt trận.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Trẻ em, người già, người bệnh và phụ nữ mang thai."
        ]
      },
      {
        "id": "dc-gdqp11-q38",
        "origNum": 38,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Việc ngụy trang, che giấu mục tiêu trong phòng không nhân dân nhằm mục đích gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q38-o1",
            "origLetter": "A",
            "text": "Làm đẹp cảnh quan môi trường xung quanh.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q38-o2",
            "origLetter": "B",
            "text": "Làm cho địch khó phát hiện và giảm thiệt hại do bom đạn gây ra.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q38-o3",
            "origLetter": "C",
            "text": "Để thu hút khách du lịch đến tham quan.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q38-o4",
            "origLetter": "D",
            "text": "Để tiết kiệm chi phí xây dựng công trình.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Làm cho địch khó phát hiện và giảm thiệt hại do bom đạn gây ra."
        ]
      },
      {
        "id": "dc-gdqp11-q39",
        "origNum": 39,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Công tác tuyên truyền giáo dục phòng không nhân dân trong nhà trường giúp học sinh",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q39-o1",
            "origLetter": "A",
            "text": "trở thành sĩ quan không quân ngay lập tức.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q39-o2",
            "origLetter": "B",
            "text": "miễn thực hiện nghĩa vụ quân sự khi đến tuổi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q39-o3",
            "origLetter": "C",
            "text": "nâng cao nhận thức, kỹ năng tự bảo vệ và trách nhiệm công dân.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q39-o4",
            "origLetter": "D",
            "text": "không cần tham gia các giờ học văn hóa.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: nâng cao nhận thức, kỹ năng tự bảo vệ và trách nhiệm công dân."
        ]
      },
      {
        "id": "dc-gdqp11-q40",
        "origNum": 40,
        "part": 1,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Điểm cốt lõi của hoạt động phòng không nhân dân là lấy lực lượng nào làm nòng cốt?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q40-o1",
            "origLetter": "A",
            "text": "Các công ty bảo vệ tư nhân.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q40-o2",
            "origLetter": "B",
            "text": "Lực lượng tình nguyện viên quốc tế.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q40-o3",
            "origLetter": "C",
            "text": "Học sinh trung học cơ sở.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q40-o4",
            "origLetter": "D",
            "text": "Lực lượng vũ trang nhân dân tại địa phương.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 5: Kiến thức phổ thông về phòng không nhân dân: Lực lượng vũ trang nhân dân tại địa phương."
        ]
      },
      {
        "id": "dc-gdqp11-q41",
        "origNum": 41,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Súng tiểu liên AK cỡ 7,62 mm là loại súng nòng dài, tự động nạp đạn, được trang bị cho",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q41-o1",
            "origLetter": "A",
            "text": "từng người để tiêu diệt sinh lực địch.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q41-o2",
            "origLetter": "B",
            "text": "cả tiểu đoàn dùng chung trong chiến đấu.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q41-o3",
            "origLetter": "C",
            "text": "riêng sĩ quan cấp tướng chỉ huy.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q41-o4",
            "origLetter": "D",
            "text": "kíp xe thiết giáp thay cho pháo.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: từng người để tiêu diệt sinh lực địch."
        ]
      },
      {
        "id": "dc-gdqp11-q42",
        "origNum": 42,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tầm bắn hiệu quả của súng tiểu liên AK đối với mục tiêu mặt đất, mặt nước là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q42-o1",
            "origLetter": "A",
            "text": "1000 m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q42-o2",
            "origLetter": "B",
            "text": "400 m.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q42-o3",
            "origLetter": "C",
            "text": "800 m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q42-o4",
            "origLetter": "D",
            "text": "500 m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: 400 m."
        ]
      },
      {
        "id": "dc-gdqp11-q43",
        "origNum": 43,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Hộp tiếp đạn của súng tiểu liên AK chứa được tối đa bao nhiêu viên đạn?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q43-o1",
            "origLetter": "A",
            "text": "20 viên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q43-o2",
            "origLetter": "B",
            "text": "40 viên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q43-o3",
            "origLetter": "C",
            "text": "30 viên.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q43-o4",
            "origLetter": "D",
            "text": "50 viên.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: 30 viên."
        ]
      },
      {
        "id": "dc-gdqp11-q44",
        "origNum": 44,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thuốc nổ Trinitrotoluen (TNT) có đặc điểm vật lý cơ bản nào dưới đây?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q44-o1",
            "origLetter": "A",
            "text": "Dạng chất lỏng không màu, dễ bay hơi.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q44-o2",
            "origLetter": "B",
            "text": "Dạng bột màu đỏ thẫm, tan nhanh trong nước.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q44-o3",
            "origLetter": "C",
            "text": "Dạng dẻo như đất nặn, có mùi thơm.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q44-o4",
            "origLetter": "D",
            "text": "Dạng tinh thể rắn, màu vàng nhạt, ít hút ẩm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Dạng tinh thể rắn, màu vàng nhạt, ít hút ẩm."
        ]
      },
      {
        "id": "dc-gdqp11-q45",
        "origNum": 45,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thuốc nổ dẻo C4 có đặc điểm vật lý nào dưới đây?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q45-o1",
            "origLetter": "A",
            "text": "Hỗn hợp dẻo màu trắng đục, hơi có vị ngọt, không tan trong nước.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q45-o2",
            "origLetter": "B",
            "text": "Dạng tinh thể rắn màu vàng nhạt, rất dễ tan trong nước.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q45-o3",
            "origLetter": "C",
            "text": "Dạng chất lỏng màu nâu sẫm, dễ bốc cháy ở nhiệt độ thường.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q45-o4",
            "origLetter": "D",
            "text": "Dạng hạt màu xanh lá cây, hút ẩm mạnh.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Hỗn hợp dẻo màu trắng đục, hơi có vị ngọt, không tan trong nước."
        ]
      },
      {
        "id": "dc-gdqp11-q46",
        "origNum": 46,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trước khi tiến hành tháo súng tiểu liên AK, thao tác an toàn bắt buộc phải thực hiện là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q46-o1",
            "origLetter": "A",
            "text": "tháo nắp hộp khóa nòng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q46-o2",
            "origLetter": "B",
            "text": "tháo hộp tiếp đạn và kiểm tra khám súng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q46-o3",
            "origLetter": "C",
            "text": "rút thông nòng ra ngoài.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q46-o4",
            "origLetter": "D",
            "text": "tháo bộ phận đẩy về.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: tháo hộp tiếp đạn và kiểm tra khám súng."
        ]
      },
      {
        "id": "dc-gdqp11-q47",
        "origNum": 47,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Quy trình tháo thông thường súng tiểu liên AK gồm có bao nhiêu bước?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q47-o1",
            "origLetter": "A",
            "text": "5 bước.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q47-o2",
            "origLetter": "B",
            "text": "6 bước.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q47-o3",
            "origLetter": "C",
            "text": "7 bước.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q47-o4",
            "origLetter": "D",
            "text": "8 bước.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: 7 bước."
        ]
      },
      {
        "id": "dc-gdqp11-q48",
        "origNum": 48,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Quy tắc chung khi tháo và lắp súng tiểu liên AK là gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q48-o1",
            "origLetter": "A",
            "text": "Bộ phận nào tháo trước thì lắp trước.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q48-o2",
            "origLetter": "B",
            "text": "Tháo lắp tùy ý không cần thứ tự.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q48-o3",
            "origLetter": "C",
            "text": "Chỉ tháo không cần thực hiện bước lắp.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q48-o4",
            "origLetter": "D",
            "text": "Bộ phận nào tháo sau thì lắp trước.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Bộ phận nào tháo sau thì lắp trước."
        ]
      },
      {
        "id": "dc-gdqp11-q49",
        "origNum": 49,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thao tác tháo bộ phận đẩy về súng AK được thực hiện ở bước thứ mấy?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q49-o1",
            "origLetter": "A",
            "text": "Bước thứ 4.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q49-o2",
            "origLetter": "B",
            "text": "Bước thứ 2.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q49-o3",
            "origLetter": "C",
            "text": "Bước thứ 6.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q49-o4",
            "origLetter": "D",
            "text": "Bước thứ 7.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Bước thứ 4."
        ]
      },
      {
        "id": "dc-gdqp11-q50",
        "origNum": 50,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Thao tác tháo nắp hộp khóa nòng súng AK được thực hiện ở bước thứ mấy?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q50-o1",
            "origLetter": "A",
            "text": "Bước thứ 1.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q50-o2",
            "origLetter": "B",
            "text": "Bước thứ 3.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q50-o3",
            "origLetter": "C",
            "text": "Bước thứ 5.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q50-o4",
            "origLetter": "D",
            "text": "Bước thứ 7.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Bước thứ 3."
        ]
      },
      {
        "id": "dc-gdqp11-q51",
        "origNum": 51,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Đồ dùng gây nổ nào sau đây được dùng để dẫn lửa kích nổ kíp nổ từ xa?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q51-o1",
            "origLetter": "A",
            "text": "Thuốc nổ TNT.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q51-o2",
            "origLetter": "B",
            "text": "Thuốc nổ C4.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q51-o3",
            "origLetter": "C",
            "text": "Dây cháy chậm.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q51-o4",
            "origLetter": "D",
            "text": "Nụ xùy.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Dây cháy chậm."
        ]
      },
      {
        "id": "dc-gdqp11-q52",
        "origNum": 52,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tốc độ cháy trung bình của dây cháy chậm trong không khí là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q52-o1",
            "origLetter": "A",
            "text": "5 cm/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q52-o2",
            "origLetter": "B",
            "text": "10 cm/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q52-o3",
            "origLetter": "C",
            "text": "2 cm/s.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q52-o4",
            "origLetter": "D",
            "text": "khoảng 1 cm/s.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: khoảng 1 cm/s."
        ]
      },
      {
        "id": "dc-gdqp11-q53",
        "origNum": 53,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Kíp nổ thường dùng trong quân sự chứa loại thuốc nổ nào nhạy nổ nhất ở đáy kíp?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q53-o1",
            "origLetter": "A",
            "text": "Thuốc nổ gõ.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q53-o2",
            "origLetter": "B",
            "text": "Thuốc nổ dẻo C4.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q53-o3",
            "origLetter": "C",
            "text": "Thuốc nổ TNT đúc.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q53-o4",
            "origLetter": "D",
            "text": "Thuốc nòng súng lục.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Thuốc nổ gõ."
        ]
      },
      {
        "id": "dc-gdqp11-q54",
        "origNum": 54,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Súng tiểu liên AK cải tiến (AKM) có điểm khác biệt nổi bật nào so với AK thường?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q54-o1",
            "origLetter": "A",
            "text": "Không có thước ngắm bắn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q54-o2",
            "origLetter": "B",
            "text": "Có bộ phận giảm nảy ở đầu nòng súng.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q54-o3",
            "origLetter": "C",
            "text": "Không sử dụng hộp tiếp đạn.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q54-o4",
            "origLetter": "D",
            "text": "Chỉ bắn được từng phát một.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Có bộ phận giảm nảy ở đầu nòng súng."
        ]
      },
      {
        "id": "dc-gdqp11-q55",
        "origNum": 55,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Tốc độ bắn lý thuyết của súng tiểu liên AK là bao nhiêu viên/phút?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q55-o1",
            "origLetter": "A",
            "text": "400 viên/phút.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q55-o2",
            "origLetter": "B",
            "text": "800 viên/phút.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q55-o3",
            "origLetter": "C",
            "text": "600 viên/phút.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q55-o4",
            "origLetter": "D",
            "text": "1000 viên/phút.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: 600 viên/phút."
        ]
      },
      {
        "id": "dc-gdqp11-q56",
        "origNum": 56,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Súng tiểu liên AK bắn đạt hiệu quả cao nhất ở cự ly nào?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q56-o1",
            "origLetter": "A",
            "text": "800 m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q56-o2",
            "origLetter": "B",
            "text": "600 m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q56-o3",
            "origLetter": "C",
            "text": "500 m.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q56-o4",
            "origLetter": "D",
            "text": "300 m.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: 300 m."
        ]
      },
      {
        "id": "dc-gdqp11-q57",
        "origNum": 57,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bước đầu tiên trong quy trình lắp súng tiểu liên AK là gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q57-o1",
            "origLetter": "A",
            "text": "Lắp ống dẫn thoi và ốp lót tay.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q57-o2",
            "origLetter": "B",
            "text": "Lắp hộp tiếp đạn vào súng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q57-o3",
            "origLetter": "C",
            "text": "Lắp nắp hộp khóa nòng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q57-o4",
            "origLetter": "D",
            "text": "Lắp thông nòng vào vị trí.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Lắp ống dẫn thoi và ốp lót tay."
        ]
      },
      {
        "id": "dc-gdqp11-q58",
        "origNum": 58,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bước cuối cùng trong quy trình tháo súng tiểu liên AK là gì?",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q58-o1",
            "origLetter": "A",
            "text": "Tháo nắp hộp khóa nòng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q58-o2",
            "origLetter": "B",
            "text": "Tháo ống dẫn thoi và ốp lót tay.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q58-o3",
            "origLetter": "C",
            "text": "Tháo bệ khóa nòng và khóa nòng.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q58-o4",
            "origLetter": "D",
            "text": "Tháo bộ phận đẩy về.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: Tháo ống dẫn thoi và ốp lót tay."
        ]
      },
      {
        "id": "dc-gdqp11-q59",
        "origNum": 59,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Nụ xùy là đồ dùng gây nổ được dùng để",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q59-o1",
            "origLetter": "A",
            "text": "làm nổ trực tiếp khối thuốc nổ TNT.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q59-o2",
            "origLetter": "B",
            "text": "thay thế hoàn toàn cho kíp nổ.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q59-o3",
            "origLetter": "C",
            "text": "phát lửa kích nổ dây cháy chậm hoặc kíp nổ.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          },
          {
            "id": "dc-gdqp11-q59-o4",
            "origLetter": "D",
            "text": "làm mát khối thuốc nổ C4.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: phát lửa kích nổ dây cháy chậm hoặc kíp nổ."
        ]
      },
      {
        "id": "dc-gdqp11-q60",
        "origNum": 60,
        "part": 1,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Bảo quản thuốc nổ, đồ dùng gây nổ đúng quy định an toàn kỹ thuật là",
        "hints": [],
        "options": [
          {
            "id": "dc-gdqp11-q60-o1",
            "origLetter": "A",
            "text": "để thuốc nổ và kíp nổ chung một hộp.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q60-o2",
            "origLetter": "B",
            "text": "để gần nguồn nhiệt và ánh nắng trực tiếp.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q60-o3",
            "origLetter": "C",
            "text": "đun nóng thuốc nổ để tạo hình tùy ý.",
            "isCorrect": false,
            "rationale": "Phương án nhiễu (không đúng)."
          },
          {
            "id": "dc-gdqp11-q60-o4",
            "origLetter": "D",
            "text": "để riêng thuốc nổ và kíp nổ, bảo quản nơi khô ráo thoáng mát.",
            "isCorrect": true,
            "rationale": "Phương án chính xác theo đề cương GDQP&AN 11."
          }
        ],
        "steps": [
          "Đáp án chuẩn theo Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản: để riêng thuốc nổ và kíp nổ, bảo quản nơi khô ráo thoáng mát."
        ]
      },
      {
        "id": "dc-gdqp11-q61",
        "origNum": 61,
        "part": 2,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Cho các nhận định về tội phạm và tội phạm sử dụng công nghệ cao:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tội phạm là hành vi nguy hiểm cho xã hội được quy định trong Bộ luật Hình sự.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Tội phạm công nghệ cao chỉ hoạt động trên không gian mạng và không gây thiệt hại thực tế.",
            "answer": false,
            "explanation": "Tội phạm công nghệ cao gây ra thiệt hại rất lớn về tài sản, tinh thần và an ninh trật tự trong thực tế."
          },
          {
            "label": "c",
            "text": "Sử dụng mạng máy tính để lừa đảo chiếm đoạt tài sản là hành vi phạm tội công nghệ cao.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Tội phạm hiện nay chỉ hoạt động đơn lẻ, không có tính chất băng nhóm.",
            "answer": false,
            "explanation": "Tội phạm hiện nay thường hoạt động có tổ chức, theo băng nhóm tinh vi, thậm chí xuyên quốc gia."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q62",
        "origNum": 62,
        "part": 2,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Về quy định pháp luật phòng chống tệ nạn xã hội và an ninh mạng:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tệ nạn ma túy là nguyên nhân hàng đầu phát sinh các loại tội phạm nguy hiểm khác.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Cá độ bóng đá qua mạng internet bị coi là vi phạm pháp luật về tệ nạn cờ bạc.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Mê tín dị đoan dụ dỗ lấy tiền của dân cư là hành vi được pháp luật khuyến khích.",
            "answer": false,
            "explanation": "Mê tín dị đoan là tệ nạn xã hội bị pháp luật nghiêm cấm và xử lý."
          },
          {
            "label": "d",
            "text": "Nghiêm cấm hành vi quay lén, phát tán clip đồi trụy lên các trang mạng xã hội.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q63",
        "origNum": 63,
        "part": 2,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Về trách nhiệm ứng xử của học sinh THPT trên môi trường số:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Bảo vệ mật khẩu tài khoản cá nhân và không cho người lạ mượn điện thoại.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Khi phát hiện đối tượng lôi kéo dùng 'cỏ Mỹ', học sinh cần báo ngay cho giáo viên/công an.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Tự ý tham gia các nhóm kín trao đổi đề thi giả để lấy tiền thưởng là đúng đắn.",
            "answer": false,
            "explanation": "Đây là hành vi sai trái, tiếp tay cho gian lận hoặc lừa đảo, vi phạm nội quy và pháp luật."
          },
          {
            "label": "d",
            "text": "Tích cực tuyên truyền thông điệp ứng xử văn minh và không chia sẻ tin giả trên mạng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q64",
        "origNum": 64,
        "part": 2,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Các hành vi bị Luật An ninh mạng nghiêm cấm thực hiện:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Đăng tải thông tin bịa đặt, sai sự thật gây hoang mang trong nhân dân.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Huấn luyện, lôi kéo người khác tham gia chống phá Nhà nước trên mạng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Đăng bài chia sẻ kiến thức lịch sử chính thống từ cổng thông tin Chính phủ.",
            "answer": false,
            "explanation": "Chia sẻ kiến thức chính thống từ cổng thông tin Chính phủ là hành vi tích cực, hợp pháp, không bị nghiêm cấm."
          },
          {
            "label": "d",
            "text": "Tấn công, làm gián đoạn hoạt động của cổng thông tin điện tử cơ quan nhà nước.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q65",
        "origNum": 65,
        "part": 2,
        "chapter": "Bài 3: Phòng, chống tệ nạn xã hội thời kỳ hội nhập",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Nhận diện thủ đoạn của tội phạm lừa đảo công nghệ cao:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Giả danh cán bộ Công an, Viện kiểm sát gọi điện đe dọa yêu cầu chuyển tiền.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Gửi đường link giả mạo ngân hàng để chiếm đoạt mã OTP và tài khoản.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Thông báo trúng thưởng lớn và yêu cầu nộp phí dịch vụ trước khi nhận thưởng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Công khai minh bạch mọi hợp đồng giao dịch tài chính trên cổng thông tin.",
            "answer": false,
            "explanation": "Việc công khai minh bạch giao dịch tài chính hợp pháp không phải là thủ đoạn lừa đảo."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q66",
        "origNum": 66,
        "part": 2,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Kiến thức chung về vị trí và lực lượng phòng không nhân dân:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Phòng không nhân dân là một bộ phận của thế trận quốc phòng toàn dân.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Lực lượng PKND bao gồm lực lượng nòng cốt và lực lượng rộng rãi trong toàn dân.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "PKND chỉ được tổ chức thực hiện trong thời chiến, thời bình không cần làm gì.",
            "answer": false,
            "explanation": "Phòng không nhân dân phải được chuẩn bị và tổ chức thực hiện thường xuyên ngay từ thời bình."
          },
          {
            "label": "d",
            "text": "Mục tiêu tiến công đường không của địch gồm các trung tâm chính trị, quân sự lớn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q67",
        "origNum": 67,
        "part": 2,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Về hoạt động phòng không nhân dân trong thời bình:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tuyên truyền, giáo dục cho nhân dân về công tác phòng không nhân dân.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Xây dựng kế hoạch, công trình phòng không và tổ chức luyện tập các phương án.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Tiến hành sơ tán toàn bộ dân cư khỏi địa phương để tránh bom đạn.",
            "answer": false,
            "explanation": "Việc sơ tán dân cư chỉ thực hiện khi có tình huống chiến tranh hoặc báo động tiến công đường không, không thực hiện trong thời bình."
          },
          {
            "label": "d",
            "text": "Tổ chức trinh sát, quan sát phát hiện các phương tiện tiến công đường không.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q68",
        "origNum": 68,
        "part": 2,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Về tín hiệu báo động phòng không và quy tắc ẩn nấp:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tín hiệu báo động phòng không được phát bằng còi hú, kèn, chuông, loa.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Khi có báo động, người dân nhanh chóng di chuyển xuống hầm hoặc nơi an toàn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Hầm ẩn nấp phòng không chuyên dùng được thiết kế để chịu được áp lực bom đạn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Người dân được phép đứng trên mái nhà để quan sát máy bay chiến đấu.",
            "answer": false,
            "explanation": "Hành động này cực kỳ nguy hiểm và vi phạm nghiêm trọng quy tắc ẩn nấp phòng không."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q69",
        "origNum": 69,
        "part": 2,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Trách nhiệm của học sinh trong công tác phòng không nhân dân:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Chấp hành nghiêm các quy định, hướng dẫn về sơ tán, ẩn nấp phòng không.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Học tập nâng cao nhận thức, kỹ năng tự phòng tránh và sơ cứu người bị thương.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Tham gia khắc phục hậu quả bom đạn tại trường học theo sức của mình.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Tự ý tháo gỡ các loại bom, mìn, đạn còn sót lại ngoài môi trường.",
            "answer": false,
            "explanation": "Tuyệt đối không được tự ý tháo gỡ bom mìn, vật nổ; phải giữ nguyên hiện trường và báo ngay cho cơ quan chức năng."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q70",
        "origNum": 70,
        "part": 2,
        "chapter": "Bài 5: Kiến thức phổ thông về phòng không nhân dân",
        "level": "Nhận biết",
        "hasAnswerKey": true,
        "stem": "Mục tiêu tiến công đường không của địch:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Đột nhập đánh phá các trung tâm chỉ huy, cơ quan lãnh đạo của Đảng và Nhà nước.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Tàn phá các khu công nghiệp quốc phòng, hạ tầng giao thông, năng lượng trọng điểm.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Đánh phá các khu vực đồng ruộng ngập nước không có giá trị quân sự.",
            "answer": false,
            "explanation": "Địch tập trung đánh phá các mục tiêu có giá trị chính trị, quân sự, kinh tế trọng điểm, không đánh phá vùng đồng ruộng không có giá trị quân sự."
          },
          {
            "label": "d",
            "text": "Gây hoang mang tâm lý, đè bẹp ý chí chiến đấu của nhân dân ta.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q71",
        "origNum": 71,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Tính năng kỹ chiến thuật súng tiểu liên AK:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Súng tiểu liên AK cỡ 7,62 mm là loại súng nòng dài, tự động nạp đạn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Tầm bắn hiệu quả của súng đối với mục tiêu mặt đất, mặt nước là 400 m.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Hộp tiếp đạn của súng AK chứa được tối đa 50 viên đạn.",
            "answer": false,
            "explanation": "Hộp tiếp đạn của súng tiểu liên AK chứa được tối đa 30 viên đạn."
          },
          {
            "label": "d",
            "text": "Súng AK bắn được cả phát một và liên thanh.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q72",
        "origNum": 72,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Nguyên tắc an toàn và tháo súng tiểu liên AK:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Thao tác đầu tiên trước khi tháo súng là tháo hộp tiếp đạn và kiểm tra khám súng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Quy trình tháo thông thường súng tiểu liên AK gồm có 7 bước.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Người tháo được dùng búa đập mạnh khi bộ phận súng bị vướng mắc.",
            "answer": false,
            "explanation": "Phải thao tác nhẹ nhàng, đúng kỹ thuật; tuyệt đối không dùng sức bẩy hay đập mạnh làm hư hỏng súng."
          },
          {
            "label": "d",
            "text": "Tháo bộ phận đẩy về được thực hiện ở bước thứ 4 của quy trình tháo.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q73",
        "origNum": 73,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Quy tắc lắp thông thường súng tiểu liên AK:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Quy tắc chung là bộ phận nào tháo sau thì được lắp vào trước.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Bước đầu tiên của quy trình lắp súng AK là lắp ống dẫn thoi và ốp lót tay.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Bước cuối cùng của quy trình lắp súng AK là lắp hộp tiếp đạn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Sau khi lắp xong không cần kiểm tra chuyển động của khóa nòng.",
            "answer": false,
            "explanation": "Sau khi lắp xong bắt buộc phải kiểm tra chuyển động của khóa nòng, cò súng và khóa an toàn."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q74",
        "origNum": 74,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Tính năng của thuốc nổ Trinitrotoluen (TNT):",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Thuốc nổ TNT có dạng tinh thể rắn, màu vàng nhạt, ít hút ẩm.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Nóng chảy ở 81°C, phát nổ khi có xung kích thích đủ mạnh từ kíp nổ.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Thuốc nổ TNT rất dễ tan trong nước lạnh ở nhiệt độ thường.",
            "answer": false,
            "explanation": "Thuốc nổ TNT hầu như không tan trong nước lạnh ở nhiệt độ thường."
          },
          {
            "label": "d",
            "text": "Được dùng rộng rãi trong sản xuất đạn dược và công nghiệp phá đá.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q75",
        "origNum": 75,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Tính năng của thuốc nổ dẻo C4:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Thuốc nổ C4 là hỗn hợp dẻo màu trắng đục, hơi có vị ngọt.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Có độ dẻo cao, dễ nặn thành các hình dạng theo yêu cầu sử dụng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Cháy ở nhiệt độ 201°C thì phát nổ mạnh.",
            "answer": false,
            "explanation": "Khi đốt cháy bình thường ở 201°C (không có xung kích thích từ kíp nổ), thuốc nổ C4 chỉ cháy mà không tự phát nổ."
          },
          {
            "label": "d",
            "text": "Thuốc nổ C4 có thể đun nấu tự do trên bếp lửa gia đình.",
            "answer": false,
            "explanation": "[Lưu ý: Ảnh gốc khoanh nhầm Đ] Giải thích: Thuốc nổ C4 là vật liệu nổ quân sự cực kỳ nguy hiểm, tuyệt đối nghiêm cấm đun nấu tự do trên bếp lửa."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q76",
        "origNum": 76,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Đồ dùng gây nổ và cơ chế hoạt động:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Kíp nổ được dùng để gây nổ trực tiếp các khối thuốc nổ.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Dây cháy chậm dùng để dẫn lửa kích nổ kíp nổ từ khoảng cách an toàn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Tốc độ cháy của dây cháy chậm trong không khí khoảng 1 cm/s.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Kíp nổ có thể đập va chạm mạnh mà không lo nguy cơ phát nổ.",
            "answer": false,
            "explanation": "Kíp nổ rất nhạy với nhiệt và va đập mạnh, có nguy cơ phát nổ gây sát thương cao nếu va chạm mạnh."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q77",
        "origNum": 77,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Quy tắc an toàn khi sử dụng thuốc nổ:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tuyệt đối không để thuốc nổ gần kíp nổ và nguồn nhiệt nóng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Chỉ những người được huấn luyện chuyên môn mới được sử dụng thuốc nổ.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Được phép cưa đục các quả bom, mìn chưa nổ để lấy thuốc nổ.",
            "answer": false,
            "explanation": "Tuyệt đối nghiêm cấm cưa, đục, tháo gỡ bom mìn chưa nổ vì cực kỳ nguy hiểm đến tính mạng."
          },
          {
            "label": "d",
            "text": "Bảo quản thuốc nổ ở nơi khô ráo, thoáng mát và theo đúng quy định.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q78",
        "origNum": 78,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Đặc điểm cấu tạo súng tiểu liên AK cải tiến (AKM):",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Có bộ phận giảm nảy ở đầu nòng súng giúp tăng độ chính xác khi bắn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Thước ngắm có các nấc ngắm ghi từ 1 đến 10 (tương ứng 100 m đến 1000 m).",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Súng sử dụng đạn kiểu 1943 cỡ 7,62 mm x 39 mm.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "AKM không thể gắn được lưỡi lê để chiến đấu cự ly gần.",
            "answer": false,
            "explanation": "Súng AKM vẫn có thể gắn lưỡi lê để chiến đấu ở cự ly gần (đánh giáp lá cà)."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q79",
        "origNum": 79,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Thao tác kiểm tra khám súng AK trước khi tháo:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Tháo hộp tiếp đạn ra khỏi súng và để vào vị trí quy định.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Kéo bệ khóa nòng về sau, nhìn vào buồng đạn kiểm tra không có đạn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Thả bệ khóa nòng về trước, bóp cò giải phóng búa về vị trí an toàn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Hướng nòng súng vào người đối diện trong suốt quá trình khám súng.",
            "answer": false,
            "explanation": "Tuyệt đối không hướng nòng súng vào người đối diện trong bất kỳ trường hợp nào; phải hướng nòng về hướng an toàn."
          }
        ],
        "steps": []
      },
      {
        "id": "dc-gdqp11-q80",
        "origNum": 80,
        "part": 2,
        "chapter": "Bài 6: Giới thiệu súng bộ binh, thuốc nổ và vật cản",
        "level": "Thông hiểu",
        "hasAnswerKey": true,
        "stem": "Quy tắc an toàn khi học tập tháo lắp súng:",
        "hints": [],
        "subItems": [
          {
            "label": "a",
            "text": "Chấp hành nghiêm khẩu lệnh và hướng dẫn của giáo viên.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "b",
            "text": "Tuyệt đối không chĩa nòng súng vào người khác dù súng không có đạn.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "c",
            "text": "Thao tác nhẹ nhàng, đúng kỹ thuật, không dùng sức bẩy làm hỏng súng.",
            "answer": true,
            "explanation": "Đúng theo kiến thức SGK GDQP&AN 11."
          },
          {
            "label": "d",
            "text": "Được phép tự ý tranh giành súng và thực hành khi chưa có lệnh.",
            "answer": false,
            "explanation": "Tuyệt đối không được tranh giành súng hay tự ý thực hành khi chưa có khẩu lệnh của giáo viên."
          }
        ],
        "steps": []
      }
    ],
    "essays": []
  },
  {
    "id": "ck1-tin-11",
    "subject": "Tin học / GDKT&PL",
    "shortName": "Môn 9 (Tin / KTPL)",
    "icon": "cpu",
    "color": "slate",
    "status": "pending",
    "title": "Đề cương Cuối HK I — Môn thứ 9",
    "summary": "Chờ bạn gửi file/ảnh đề cương môn thứ 9"
  }
];
