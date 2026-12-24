const PROBLEMS = [
  {
    id: 'c1-bieu-thuc',
    order: 1,
    level: 1,
    levelName: 'Cơ bản',
    points: 2.0,
    fileName: 'bai01_bieuthuc.py',
    title: 'Tính tổng biểu thức S',
    source: 'Đề thi thử giữa kì · Bài 01 (2.0 điểm)',
    ioType: 'stdio',
    uxNote: 'Yêu cầu giao tiếp: Dùng <code>input("Nhập n: ")</code>, <code>input("Nhập x: ")</code> và in kết quả có nhãn rõ ràng như <code>Kết quả là: 1.005556</code>.',
    description: `
      <p>Viết chương trình nhập vào số nguyên dương <code>n</code> (1 ≤ n ≤ 12) và số thực <code>x</code> (-1000 ≤ x ≤ 1000).</p>
      <p>Tính giá trị biểu thức sau, làm tròn đến <strong>6 chữ số thập phân</strong>:</p>
      <p><code>S = x / (1*2)! + x² / (2*3)! + ... + xⁿ / (n*(n+1))!</code></p>
      <h4>Lưu ý</h4>
      <ul>
        <li><code>k! = 1 * 2 * ... * k</code> (có thể dùng <code>math.factorial(k)</code>).</li>
        <li>Mỗi số hạng thứ <code>i</code> chạy từ <code>1</code> đến <code>n</code>: <code>(x ** i) / math.factorial(i * (i + 1))</code>.</li>
        <li>Khi in dùng <code>f"Kết quả là: {s:.6f}"</code>.</li>
      </ul>
    `,
    hint: 'Dùng vòng lặp <code>for i in range(1, n + 1):</code> cộng dồn <code>(x ** i) / math.factorial(i * (i + 1))</code>. Chú ý đặt tên biến rõ ràng và dùng <code>input("Nhập n: ")</code>.',
    starter: `# Ho ten: ...
# MSV: ...
import math

n = int(input("Nhập số nguyên dương n (1-12): "))
x = float(input("Nhập số thực x: "))

s = 0.0
# TODO: Tính tổng biểu thức S

print(f"Kết quả là: {s:.6f}")
`,
    solution: `import math

n = int(input("Nhập số nguyên dương n (1-12): "))
x = float(input("Nhập số thực x: "))

s = 0.0
for i in range(1, n + 1):
    s += (x ** i) / math.factorial(i * (i + 1))

print(f"Kết quả là: {s:.6f}")
`,
    requireInputPrompt: true,
    matchMode: 'contains_numbers',
    tests: [
      {
        name: 'Test mẫu 1 (n=3, x=2.0)',
        stdin: '3\n2.0\n',
        expected: '1.005556'
      },
      {
        name: 'Test mẫu 2 (n=5, x=2.5)',
        stdin: '5\n2.5\n',
        expected: '1.258681'
      },
      {
        name: 'Test biên (n=12, x=6.6)',
        stdin: '12\n6.6\n',
        expected: '3.360501'
      }
    ]
  },
  {
    id: 'c1-heron-tam-giac',
    order: 2,
    level: 1,
    levelName: 'Cơ bản',
    points: 1.5,
    fileName: 'bai2_7_heron.py',
    title: 'Tam giác Heron & bán kính R, r',
    source: 'Chương 2 (Lecture02) · Bài 2-7',
    ioType: 'stdio',
    uxNote: 'Yêu cầu giao tiếp: Dùng <code>input("Nhập cạnh a: ")</code>, <code>b</code>, <code>c</code> rõ ràng và in 3 dòng kết quả làm tròn 4 chữ số thập phân.',
    description: `
      <p>Nhập vào 3 số thực dương <code>a, b, c</code> là độ dài 3 cạnh của một tam giác (giả sử luôn tạo thành tam giác hợp lệ).</p>
      <p>Tính và in ra kết quả làm tròn đến <strong>4 chữ số thập phân</strong>:</p>
      <ol>
        <li>Diện tích tam giác <code>S</code> theo công thức Heron: <code>p = (a+b+c)/2</code>, <code>S = √(p(p-a)(p-b)(p-c))</code></li>
        <li>Bán kính đường tròn ngoại tiếp <code>R = (a*b*c) / (4*S)</code></li>
        <li>Bán kính đường tròn nội tiếp <code>r = S / p</code></li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Nhập liệu):</strong> Dùng <code>float(input("Nhập cạnh ...: "))</code> cho 3 cạnh <code>a, b, c</code>.',
      '<strong>Bước 2 (Công thức):</strong> Tính nửa chu vi <code>p</code> trước, sau đó dùng <code>math.sqrt(...)</code> để tính <code>S</code>, rồi suy ra <code>R</code> và <code>r</code>.',
      '<strong>Bước 3 (Xuất kết quả):</strong> Dùng f-string định dạng <code>:.4f</code> kèm nhãn rõ nghĩa cho từng đại lượng.'
    ],
    hint: 'Nhớ <code>import math</code> và dùng <code>math.sqrt(p * (p - a) * (p - b) * (p - c))</code>.',
    starter: `import math

a = float(input("Nhập cạnh a: "))
b = float(input("Nhập cạnh b: "))
c = float(input("Nhập cạnh c: "))

# TODO: Tính p, S, R, r và in 3 dòng làm tròn 4 chữ số thập phân
`,
    solution: `import math

a = float(input("Nhập cạnh a: "))
b = float(input("Nhập cạnh b: "))
c = float(input("Nhập cạnh c: "))

p = (a + b + c) / 2
s = math.sqrt(p * (p - a) * (p - b) * (p - c))
R = (a * b * c) / (4 * s)
r = s / p

print(f"Dien tich S = {s:.4f}")
print(f"Ban kinh ngoai tiep R = {R:.4f}")
print(f"Ban kinh noi tiep r = {r:.4f}")
`,
    requireInputPrompt: true,
    matchMode: 'contains_numbers',
    tests: [
      {
        name: 'Tam giác vuông 3-4-5',
        stdin: '3\n4\n5\n',
        expected: '6.0000\n2.5000\n1.0000'
      },
      {
        name: 'Tam giác 5-6-7',
        stdin: '5\n6\n7\n',
        expected: '14.6969\n3.5722\n1.6330'
      }
    ]
  },
  {
    id: 'c1-tinh-tong-2-8',
    order: 3,
    level: 1,
    levelName: 'Cơ bản',
    points: 1.5,
    fileName: 'vd2_8_tong.py',
    title: 'Tính tổng chuỗi phân số s1, s2',
    source: 'Chương 2 (Lecture02) · Ví dụ 2-8',
    ioType: 'stdio',
    uxNote: 'Yêu cầu giao tiếp: Dùng <code>input("Nhập số nguyên dương n: ")</code> và in 2 kết quả làm tròn 3 chữ số thập phân.',
    description: `
      <p>Nhập vào số nguyên dương <code>n</code>. Tính và in ra 2 tổng sau (làm tròn <strong>3 chữ số thập phân</strong>):</p>
      <ul>
        <li><code>s1 = 1/(1*2) + 1/(2*3) + ... + 1/(n*(n+1))</code></li>
        <li><code>s2 = 1 + 1/(1+2) + 1/(1+2+3) + ... + 1/(1+2+...+n)</code></li>
      </ul>
    `,
    walkthrough: [
      '<strong>Bước 1 (Biến tích lũy):</strong> Khởi tạo <code>s1 = 0.0</code>, <code>s2 = 0.0</code> và biến phụ <code>mau = 0</code> để cộng dồn mẫu số <code>1+2+...+i</code> (tránh phải viết 2 vòng lặp lồng nhau).',
      '<strong>Bước 2 (Vòng lặp):</strong> Với <code>i</code> từ <code>1</code> đến <code>n</code>: cộng <code>1 / (i * (i + 1))</code> vào <code>s1</code>; cộng <code>i</code> vào <code>mau</code> rồi cộng <code>1 / mau</code> vào <code>s2</code>.',
      '<strong>Bước 3 (Xuất):</strong> In <code>s1</code> và <code>s2</code> với định dạng <code>:.3f</code>.'
    ],
    hint: 'Mẹo hay: tổng <code>1+2+...+i</code> chính là biến <code>mau += i</code> sau mỗi bước lặp (hoặc <code>i*(i+1)//2</code>).',
    starter: `n = int(input("Nhập số nguyên dương n: "))

s1 = 0.0
s2 = 0.0
# TODO: Tính s1 và s2 bằng vòng lặp for

print(f"s1 = {s1:.3f}")
print(f"s2 = {s2:.3f}")
`,
    solution: `n = int(input("Nhập số nguyên dương n: "))

s1 = 0.0
s2 = 0.0
mau = 0
for i in range(1, n + 1):
    s1 += 1 / (i * (i + 1))
    mau += i
    s2 += 1 / mau

print(f"s1 = {s1:.3f}")
print(f"s2 = {s2:.3f}")
`,
    requireInputPrompt: true,
    matchMode: 'contains_numbers',
    tests: [
      {
        name: 'Test n = 4',
        stdin: '4\n',
        expected: '0.800\n1.600'
      },
      {
        name: 'Test n = 10',
        stdin: '10\n',
        expected: '0.909\n1.818'
      }
    ]
  },
  {
    id: 'c1-tong-4-1',
    order: 4,
    level: 1,
    levelName: 'Cơ bản',
    points: 2.0,
    fileName: 'bai4_1_tong.py',
    title: 'Tính 4 biểu thức s1, s2, s3, s4 bằng hàm',
    source: 'Tuần 4 · Ôn tập lần 1 · Bài 4-1',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập n: ")</code> và <code>input("Nhập x: ")</code> rõ ràng, in 4 dòng kết quả làm tròn 4 chữ số thập phân.',
    description: `
      <p>Nhập số nguyên dương <code>n</code> và số thực <code>x</code>. Tính và in ra 4 dòng (làm tròn <strong>4 chữ số thập phân</strong>):</p>
      <ul>
        <li><code>s1 = sum(x^i / (i*(i+1)))</code> với <code>i = 1..n</code></li>
        <li><code>s2 = 1 + sum(1 / i!)</code> với <code>i = 1..n</code></li>
        <li><code>s3 = x + x^3 + x^5 + ... + x^(2n+1)</code></li>
        <li><code>s4 = s1 + 2*s2 + 3*s3</code></li>
      </ul>
    `,
    walkthrough: [
      '<strong>Bước 1 (Tách hàm):</strong> Viết 3 hàm riêng <code>tinh_s1(n, x)</code>, <code>tinh_s2(n)</code>, <code>tinh_s3(n, x)</code> giúp code dễ đọc và dễ kiểm tra từng ý khi thi.',
      '<strong>Bước 2 (Công thức):</strong> Dùng <code>math.factorial(i)</code> cho <code>s2</code> và <code>range(n + 1)</code> với <code>x ** (2*i + 1)</code> cho <code>s3</code>.',
      '<strong>Bước 3 (Kết hợp):</strong> Tính <code>s4 = s1 + 2*s2 + 3*s3</code> rồi in định dạng <code>:.4f</code>.'
    ],
    hint: 'Trong <code>s3</code>, số hạng chạy từ <code>i = 0</code> (<code>x^1</code>) đến <code>i = n</code> (<code>x^(2n+1)</code>).',
    starter: `import math

def tinh_s1(n, x):
    return sum((x ** i) / (i * (i + 1)) for i in range(1, n + 1))

def tinh_s2(n):
    # TODO
    return 1.0

def tinh_s3(n, x):
    # TODO
    return 0.0

n = int(input("Nhập số nguyên dương n: "))
x = float(input("Nhập số thực x: "))
# TODO: Tính và in s1, s2, s3, s4
`,
    solution: `import math

def tinh_s1(n, x):
    return sum((x ** i) / (i * (i + 1)) for i in range(1, n + 1))

def tinh_s2(n):
    return 1.0 + sum(1.0 / math.factorial(i) for i in range(1, n + 1))

def tinh_s3(n, x):
    return sum(x ** (2 * i + 1) for i in range(n + 1))

n = int(input("Nhập số nguyên dương n: "))
x = float(input("Nhập số thực x: "))
s1 = tinh_s1(n, x)
s2 = tinh_s2(n)
s3 = tinh_s3(n, x)
s4 = s1 + 2 * s2 + 3 * s3

print(f"s1 = {s1:.4f}")
print(f"s2 = {s2:.4f}")
print(f"s3 = {s3:.4f}")
print(f"s4 = {s4:.4f}")
`,
    requireInputPrompt: true,
    matchMode: 'contains_numbers',
    tests: [
      {
        name: 'Test n=2, x=1.0',
        stdin: '2\n1.0\n',
        expected: '0.6667\n2.5000\n3.0000\n14.6667'
      },
      {
        name: 'Test n=3, x=2.0',
        stdin: '3\n2.0\n',
        expected: '2.3333\n2.6667\n170.0000\n517.6667'
      }
    ]
  },
  {
    id: 'c1-armstrong-5',
    order: 5,
    level: 1,
    levelName: 'Cơ bản',
    points: 1.5,
    fileName: 'bai4_3_armstrong.py',
    title: 'Tìm số đặc biệt lũy thừa 5 (abcde)',
    source: 'Tuần 4 · Ôn tập lần 1 · Bài 4-3',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập giới hạn trái L: ")</code> và <code>input("Nhập giới hạn phải R: ")</code> rõ ràng.',
    description: `
      <p>Một số nguyên dương 5 chữ số <code>abcde</code> gọi là đặc biệt nếu tổng lũy thừa 5 của các chữ số bằng chính nó (VD: <code>92727 = 9⁵ + 2⁵ + 7⁵ + 2⁵ + 7⁵</code>).</p>
      <p>Nhập 2 số nguyên <code>L, R</code> (10000 ≤ L ≤ R ≤ 99999). In ra tất cả các số đặc biệt trong đoạn <code>[L, R]</code> cách nhau 1 dấu cách; nếu không có in <code>Khong co</code>.</p>
    `,
    walkthrough: [
      '<strong>Bước 1 (Tách chữ số):</strong> Chuyển số <code>x</code> sang chuỗi <code>str(x)</code> rồi tính <code>sum(int(c) ** 5 for c in str(x))</code>.',
      '<strong>Bước 2 (Duyệt đoạn):</strong> Duyệt <code>for x in range(L, R + 1):</code> và gom các số thỏa mãn vào list <code>kq</code>.',
      '<strong>Bước 3 (In kết quả):</strong> Nếu <code>kq</code> rỗng in <code>Khong co</code>, ngược lại in <code>" ".join(map(str, kq))</code>.'
    ],
    hint: 'Trong Python, <code>sum(int(c) ** 5 for c in str(x)) == x</code> kiểm tra cực gọn và chính xác.',
    starter: `L = int(input("Nhập giới hạn trái L: "))
R = int(input("Nhập giới hạn phải R: "))

kq = []
# TODO: Tìm các số đặc biệt trong đoạn [L, R]
`,
    solution: `L = int(input("Nhập giới hạn trái L: "))
R = int(input("Nhập giới hạn phải R: "))

kq = [str(x) for x in range(L, R + 1) if sum(int(c) ** 5 for c in str(x)) == x]
print(" ".join(kq) if kq else "Khong co")
`,
    requireInputPrompt: true,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test toàn bộ 5 chữ số',
        stdin: '10000\n99999\n',
        expected: '54748 92727 93084'
      },
      {
        name: 'Test không có kết quả',
        stdin: '10000\n20000\n',
        expected: 'Khong co'
      }
    ]
  },
  {
    id: 'c1-kim-cuong',
    order: 6,
    level: 1,
    levelName: 'Cơ bản',
    points: 2.5,
    fileName: 'bai1_kimcuong.py',
    title: 'In hình kim cương số',
    source: 'Đề thi thử cuối kì · Bài 1 (2.5 điểm)',
    ioType: 'stdio',
    uxNote: 'Yêu cầu giao tiếp: Dùng <code>input("Nhập số lẻ dương N: ")</code>. Các dòng của hình kim cương in đúng khoảng trắng và thứ tự số.',
    description: `
      <p>Cho số nguyên dương <strong>lẻ</strong> <code>N</code> nhập từ bàn phím. Hãy in ra màn hình hình kim cương số đối xứng cao <code>N</code> dòng.</p>
      <h4>Ví dụ với N = 7</h4>
      <ul>
        <li>Dòng giữa (dòng 4) có đỉnh ở <code>4</code> rồi giảm về <code>1</code> rồi tăng lên <code>4</code>: <code>4 3 2 1 2 3 4</code></li>
        <li>Các dòng trên/dưới thu hẹp dần, căn giữa đều nhau bằng dấu cách.</li>
      </ul>
      <p><em>Mẹo:</em> Với <code>mid = (N + 1) // 2</code> và chỉ số <code>k</code> đi từ <code>1 → mid → 1</code>, mỗi dòng in <code>(mid - k)</code> khoảng trắng đôi, sau đó in dãy <code>k, k-1, ..., 1, 2, ..., k</code>.</p>
    `,
    hint: 'Xây dựng hàm <code>in_dong(k, mid)</code>: <code>pad = "  " * (mid - k)</code>, dãy trái <code>range(k, 0, -1)</code>, dãy phải <code>range(2, k + 1)</code>.',
    starter: `# Ho ten: ...
# MSV: ...
n = int(input("Nhập số nguyên dương lẻ N: "))

mid = (n + 1) // 2
# TODO: In nửa trên (1 -> mid) và nửa dưới (mid - 1 -> 1)
`,
    solution: `n = int(input("Nhập số nguyên dương lẻ N: "))

mid = (n + 1) // 2
for k in list(range(1, mid + 1)) + list(range(mid - 1, 0, -1)):
    nums = list(range(k, 0, -1)) + list(range(2, k + 1))
    print(" ".join(map(str, nums)))
`,
    requireInputPrompt: true,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu 1 (N = 7)',
        stdin: '7\n',
        expected: '1\n2 1 2\n3 2 1 2 3\n4 3 2 1 2 3 4\n3 2 1 2 3\n2 1 2\n1'
      },
      {
        name: 'Test mẫu 2 (N = 9)',
        stdin: '9\n',
        expected: '1\n2 1 2\n3 2 1 2 3\n4 3 2 1 2 3 4\n5 4 3 2 1 2 3 4 5\n4 3 2 1 2 3 4\n3 2 1 2 3\n2 1 2\n1'
      },
      {
        name: 'Test nhỏ (N = 3)',
        stdin: '3\n',
        expected: '1\n2 1 2\n1'
      }
    ]
  },
  {
    id: 'c1-tam-giac-file',
    order: 7,
    level: 1,
    levelName: 'Cơ bản',
    points: 1.5,
    fileName: 'tamgiac.py',
    title: 'Tam giác sao từ file',
    source: 'Tuần 7 · Luyện tập File · Bài 1',
    ioType: 'file',
    inputFile: 'tamgiac.inp',
    outputFile: 'tamgiac.out',
    uxNote: 'Bài làm việc với file <code>tamgiac.inp</code> → <code>tamgiac.out</code>. In thông báo hoàn thành ra màn hình để thân thiện người dùng (VD: <code>Đã ghi kết quả vào tamgiac.out</code>).',
    description: `
      <p>Đọc số nguyên dương <code>n</code> từ file <code>tamgiac.inp</code>.</p>
      <p>Ghi ra file <code>tamgiac.out</code> tam giác vuông cân bằng kí tự <code>*</code> có chiều cao <code>n</code> (dòng <code>i</code> có <code>i</code> dấu <code>*</code>).</p>
    `,
    hint: 'Dùng <code>with open("tamgiac.inp", "r") as f:</code> đọc <code>n = int(f.read().strip())</code> rồi ghi <code>"*" * i + "\\n"</code> vào <code>tamgiac.out</code>.',
    starter: `# Ho ten: ...
# MSV: ...
with open("tamgiac.inp", "r", encoding="utf-8") as f:
    n = int(f.read().strip())

# TODO: Ghi tam giác sao cao n vào tamgiac.out
with open("tamgiac.out", "w", encoding="utf-8") as f:
    pass

print("Đã xử lý xong và ghi file tamgiac.out!")
`,
    solution: `with open("tamgiac.inp", "r", encoding="utf-8") as f:
    n = int(f.read().strip())

with open("tamgiac.out", "w", encoding="utf-8") as f:
    for i in range(1, n + 1):
        f.write("*" * i + "\\n")

print(f"Đã ghi tam giác cao {n} dòng vào tamgiac.out!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test mẫu (n = 5)',
        files: { 'tamgiac.inp': '5\n' },
        expected: '*\n**\n***\n****\n*****'
      },
      {
        name: 'Test (n = 3)',
        files: { 'tamgiac.inp': '3\n' },
        expected: '*\n**\n***'
      }
    ]
  },
  {
    id: 'c1-ham-kiem-tra-so',
    order: 8,
    level: 1,
    levelName: 'Cơ bản',
    points: 2.0,
    fileName: 'bai4_2.py',
    title: 'Bộ hàm kiểm tra số nguyên',
    source: 'Tuần 4 · Ôn tập lần 1 · Bài 4.2',
    ioType: 'stdio',
    uxNote: 'Yêu cầu giao tiếp: Dùng <code>input("Nhập số nguyên dương M: ")</code> và in kết quả rõ ràng cho cả 4 ý (số chữ số, chính phương, nguyên tố, đối xứng).',
    description: `
      <p>Nhập số nguyên dương <code>M</code> (0 &lt; M &lt; 2×10⁹). Hãy viết các hàm riêng biệt để kiểm tra và in ra 4 dòng kết quả:</p>
      <ol>
        <li>Số lượng chữ số của <code>M</code></li>
        <li><code>M</code> có phải số chính phương không (<code>CO</code> / <code>KHONG</code>)</li>
        <li><code>M</code> có phải số nguyên tố không (<code>CO</code> / <code>KHONG</code>)</li>
        <li><code>M</code> có phải số đối xứng (palindrome) không (<code>CO</code> / <code>KHONG</code>)</li>
      </ol>
      <p>Đây là 4 hàm nền tảng dùng lại trực tiếp trong đề thi giữa kì và cuối kì!</p>
    `,
    hint: 'Nguyên tố: duyệt <code>i</code> từ 2 đến <code>math.isqrt(m)</code>. Chính phương: <code>r = math.isqrt(m); return r * r == m</code>. Đối xứng: <code>s = str(m); return s == s[::-1]</code>.',
    starter: `import math

def dem_chu_so(m):
    return len(str(m))

def la_chinh_phuong(m):
    # TODO
    return False

def la_nguyen_to(m):
    # TODO
    return False

def la_doi_xung(m):
    # TODO
    return False

m = int(input("Nhập số nguyên dương M: "))
print(f"So chu so: {dem_chu_so(m)}")
print(f"Chinh phuong: {'CO' if la_chinh_phuong(m) else 'KHONG'}")
print(f"Nguyen to: {'CO' if la_nguyen_to(m) else 'KHONG'}")
print(f"Doi xung: {'CO' if la_doi_xung(m) else 'KHONG'}")
`,
    solution: `import math

def dem_chu_so(m):
    return len(str(m))

def la_chinh_phuong(m):
    if m < 0:
        return False
    r = math.isqrt(m)
    return r * r == m

def la_nguyen_to(m):
    if m < 2:
        return False
    for i in range(2, math.isqrt(m) + 1):
        if m % i == 0:
            return False
    return True

def la_doi_xung(m):
    s = str(m)
    return s == s[::-1]

m = int(input("Nhập số nguyên dương M: "))
print(f"So chu so: {dem_chu_so(m)}")
print(f"Chinh phuong: {'CO' if la_chinh_phuong(m) else 'KHONG'}")
print(f"Nguyen to: {'CO' if la_nguyen_to(m) else 'KHONG'}")
print(f"Doi xung: {'CO' if la_doi_xung(m) else 'KHONG'}")
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test số nguyên tố đối xứng (131)',
        stdin: '131\n',
        expected: 'So chu so: 3\nChinh phuong: KHONG\nNguyen to: CO\nDoi xung: CO'
      },
      {
        name: 'Test số chính phương đối xứng (121)',
        stdin: '121\n',
        expected: 'So chu so: 3\nChinh phuong: CO\nNguyen to: KHONG\nDoi xung: CO'
      },
      {
        name: 'Test số 1 (biên)',
        stdin: '1\n',
        expected: 'So chu so: 1\nChinh phuong: CO\nNguyen to: KHONG\nDoi xung: CO'
      }
    ]
  },
  {
    id: 'c2-hon-dao-kho-bau',
    order: 9,
    level: 2,
    levelName: 'List & File',
    points: 2.5,
    fileName: 'bai02_khobau.py',
    title: 'Hòn đảo kho báu',
    source: 'Đề thi thử giữa kì · Bài 02 (2.5 điểm)',
    ioType: 'stdio',
    uxNote: 'Yêu cầu giao tiếp: Dùng <code>input("Nhập dãy số ô trên đảo: ")</code> và in đủ 5 dòng kết quả rõ ràng.',
    description: `
      <p>Cho một dòng gồm các số nguyên cách nhau bởi dấu cách biểu diễn các ô trên hòn đảo (đánh số từ <code>0</code>):</p>
      <ul>
        <li><code>a[i] &gt; 0</code>: số vàng nhặt được</li>
        <li><code>a[i] &lt; 0</code>: bẫy làm mất <code>|a[i]|</code> vàng</li>
        <li><code>a[i] == 0</code>: ô trống</li>
      </ul>
      <h4>In ra 5 dòng:</h4>
      <ol>
        <li>Dãy số vừa nhập (cách nhau 1 dấu cách)</li>
        <li>Số vàng lớn nhất ở một ô</li>
        <li>Chỉ số (tính từ 0) của (các) ô bẫy làm mất nhiều vàng nhất (cách nhau 1 dấu cách)</li>
        <li>Tổng số vàng thu được sau khi đi hết đảo (<code>sum(a)</code>)</li>
        <li>Tổng vàng liên tiếp lớn nhất nhặt được trước khi gặp bẫy (gặp số âm thì reset về 0)</li>
      </ol>
    `,
    hint: 'Để tìm tổng vàng liên tiếp lớn nhất trước khi gặp bẫy: duyệt <code>x in a</code>, nếu <code>x &gt;= 0</code> thì <code>cur += x</code> và cập nhật <code>best = max(best, cur)</code>; nếu <code>x &lt; 0</code> thì <code>cur = 0</code>.',
    starter: `raw = input("Nhập dãy số nguyên cách nhau bởi dấu cách: ")
a = [int(x) for x in raw.split()]

# TODO: Tính và in đủ 5 dòng kết quả
`,
    solution: `raw = input("Nhập dãy số nguyên cách nhau bởi dấu cách: ")
a = [int(x) for x in raw.split()]

print(" ".join(map(str, a)))
print(max(a))

min_val = min(x for x in a if x < 0)
trap_idx = [str(i) for i, x in enumerate(a) if x == min_val]
print(" ".join(trap_idx))

print(sum(a))

cur = 0
best = 0
for x in a:
    if x >= 0:
        cur += x
        if cur > best:
            best = cur
    else:
        cur = 0
print(best)
`,
    requireInputPrompt: true,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu đề thi giữa kì',
        stdin: '5 3 -1 3 0 6 -5 0 8 -5\n',
        expected: '5 3 -1 3 0 6 -5 0 8 -5\n8\n6 9\n14\n9'
      },
      {
        name: 'Test khác',
        stdin: '4 2 1 -3 5 0 2 -1 10\n',
        expected: '4 2 1 -3 5 0 2 -1 10\n10\n3\n20\n10'
      }
    ]
  },
  {
    id: 'c2-magic-file',
    order: 10,
    level: 2,
    levelName: 'List & File',
    points: 2.0,
    fileName: 'magic.py',
    title: 'Đếm số chính phương & nguyên tố (file)',
    source: 'Tuần 7 · Luyện tập File · Bài 2',
    ioType: 'file',
    inputFile: 'magic.inp',
    outputFile: 'magic.out',
    uxNote: 'Đọc nhiều dòng số từ <code>magic.inp</code> bằng <code>f.read().split()</code>, ghi 2 dòng ra <code>magic.out</code> và in thông báo ra màn hình.',
    description: `
      <p>File <code>magic.inp</code> chứa nhiều dòng gồm các số nguyên cách nhau bởi dấu cách.</p>
      <p>Hãy đếm số lượng <strong>số chính phương</strong> và số lượng <strong>số nguyên tố</strong> trong file, ghi ra <code>magic.out</code> gồm 2 dòng:</p>
      <ul>
        <li>Dòng 1: số lượng số chính phương</li>
        <li>Dòng 2: số lượng số nguyên tố</li>
      </ul>
    `,
    hint: 'Chuyển toàn bộ file thành list số nguyên: <code>nums = [int(x) for x in f.read().split()]</code>. Đếm bằng <code>sum(1 for x in nums if la_chinh_phuong(x))</code>.',
    starter: `import math

def la_chinh_phuong(x):
    if x < 0:
        return False
    r = math.isqrt(x)
    return r * r == x

def la_nguyen_to(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

with open("magic.inp", "r", encoding="utf-8") as f:
    nums = [int(x) for x in f.read().split()]

# TODO: Ghi 2 dòng kết quả vào magic.out
print("Đã ghi kết quả vào magic.out!")
`,
    solution: `import math

def la_chinh_phuong(x):
    if x < 0:
        return False
    r = math.isqrt(x)
    return r * r == x

def la_nguyen_to(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

with open("magic.inp", "r", encoding="utf-8") as f:
    nums = [int(x) for x in f.read().split()]

cp = sum(1 for x in nums if la_chinh_phuong(x))
nt = sum(1 for x in nums if la_nguyen_to(x))

with open("magic.out", "w", encoding="utf-8") as f:
    f.write(f"{cp}\\n{nt}\\n")

print(f"Đã ghi kết quả ({cp} số chính phương, {nt} số nguyên tố) vào magic.out!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test 1',
        files: { 'magic.inp': '1 2 3 4 5\n6 7 8 9 16 25 0\n' },
        expected: '6\n4'
      },
      {
        name: 'Test 2 (có số âm)',
        files: { 'magic.inp': '-4 11 13 49 100\n-9 2 17 20\n' },
        expected: '2\n4'
      }
    ]
  },
  {
    id: 'c2-xoa-0-sap-xep',
    order: 11,
    level: 2,
    levelName: 'List & File',
    points: 2.0,
    fileName: 'bai5_4_list.py',
    title: 'Xóa số 0, sắp xếp dương tăng / âm giảm',
    source: 'Chương 5 (Lecture_05) · Bài 5-4',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập N: ")</code> và <code>input(f"Nhập phần tử thứ {i+1}: ")</code> thân thiện với người dùng.',
    description: `
      <p>Nhập số nguyên dương <code>N</code> (N &lt; 100) và <code>N</code> số nguyên từ bàn phím (mỗi số trên 1 dòng).</p>
      <p>In ra 3 dòng kết quả:</p>
      <ol>
        <li>Danh sách vừa nhập (cách nhau 1 dấu cách)</li>
        <li>Các số <strong>nguyên dương</strong> theo chiều không giảm (tăng dần)</li>
        <li>Các số <strong>nguyên âm</strong> theo chiều không tăng (giảm dần)</li>
      </ol>
      <p><em>Lưu ý:</em> Các số <code>0</code> bị loại bỏ khỏi dòng 2 và dòng 3.</p>
    `,
    walkthrough: [
      '<strong>Bước 1 (Nhập mảng):</strong> Đọc <code>n</code>, dùng vòng lặp <code>for i in range(n):</code> để append từng phần tử vào list <code>a</code>.',
      '<strong>Bước 2 (Lọc & sắp xếp):</strong> Tách <code>duong = sorted(x for x in a if x &gt; 0)</code> và <code>am = sorted((x for x in a if x &lt; 0), reverse=True)</code>.',
      '<strong>Bước 3 (In 3 dòng):</strong> Dùng <code>" ".join(map(str, ...))</code> để in gọn, không dư dấu ngoặc vuông <code>[...]</code>.'
    ],
    hint: 'List comprehension + <code>sorted(..., reverse=True)</code> giúp giải bài này cực ngắn và sạch.',
    starter: `n = int(input("Nhập số lượng phần tử N: "))
a = []
for i in range(n):
    a.append(int(input(f"Nhập phần tử thứ {i + 1}: ")))

# TODO: In 3 dòng: dãy gốc, dương tăng dần, âm giảm dần
`,
    solution: `n = int(input("Nhập số lượng phần tử N: "))
a = []
for i in range(n):
    a.append(int(input(f"Nhập phần tử thứ {i + 1}: ")))

duong = sorted(x for x in a if x > 0)
am = sorted((x for x in a if x < 0), reverse=True)

print(" ".join(map(str, a)))
print(" ".join(map(str, duong)))
print(" ".join(map(str, am)))
`,
    requireInputPrompt: true,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu slide Lecture_05',
        stdin: '7\n-2\n9\n0\n6\n-1\n-5\n12\n',
        expected: '-2 9 0 6 -1 -5 12\n6 9 12\n-1 -2 -5'
      },
      {
        name: 'Test khác',
        stdin: '5\n0\n-3\n4\n-10\n1\n',
        expected: '0 -3 4 -10 1\n1 4\n-3 -10'
      }
    ]
  },
  {
    id: 'c2-hai-nam-rung',
    order: 12,
    level: 2,
    levelName: 'List & File',
    points: 2.0,
    fileName: 'bai5_6_nam.py',
    title: 'Hái nấm trong rừng (List cặp giá trị)',
    source: 'Chương 5 (Lecture_05) · Bài 5-6',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("...")</code> rõ ràng khi nhập <code>n</code>, dãy dinh dưỡng và dãy độc tố.',
    description: `
      <p>Có <code>n</code> loại nấm, mỗi loại có mức dinh dưỡng <code>a[i]</code> và lượng độc tố <code>b[i]</code>. Dữ liệu vào gồm 3 dòng: <code>n</code>, dãy <code>a</code> và dãy <code>b</code>.</p>
      <p>In ra 3 dòng kết quả dạng cặp <code>(a, b)</code> cách nhau 1 dấu cách:</p>
      <ol>
        <li>Các loại nấm ăn được (<code>a[i] &gt;= 2 * b[i]</code>)</li>
        <li>Các loại nấm có lượng độc tố <code>b[i]</code> cao nhất</li>
        <li>Tất cả các loại nấm sắp xếp theo chiều không giảm của mức dinh dưỡng <code>a[i]</code></li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Ghép cặp):</strong> Dùng <code>zip(a, b)</code> để tạo danh sách các tuple <code>nam = list(zip(a, b))</code>.',
      '<strong>Bước 2 (Lọc điều kiện):</strong> Ăn được: <code>[p for p in nam if p[0] &gt;= 2 * p[1]]</code>. Độc tố max: tìm <code>max_doc = max(p[1] for p in nam)</code> rồi lọc.',
      '<strong>Bước 3 (Sắp xếp):</strong> <code>sorted(nam, key=lambda p: p[0])</code> sẽ sắp xếp theo mức dinh dưỡng tăng dần mà không mất cặp <code>(a, b)</code>.'
    ],
    hint: 'Hàm định dạng nhanh 1 cặp: <code>f"({x}, {y})"</code> rồi nối bằng <code>" ".join(...)</code>.',
    starter: `n = int(input("Nhập số loại nấm n: "))
a = [int(x) for x in input("Nhập dãy mức dinh dưỡng: ").split()]
b = [int(x) for x in input("Nhập dãy lượng độc tố: ").split()]

nam = list(zip(a, b))
# TODO: In 3 dòng theo định dạng (a, b)
`,
    solution: `n = int(input("Nhập số loại nấm n: "))
a = [int(x) for x in input("Nhập dãy mức dinh dưỡng: ").split()]
b = [int(x) for x in input("Nhập dãy lượng độc tố: ").split()]

nam = list(zip(a, b))
fmt = lambda lst: " ".join(f"({x}, {y})" for x, y in lst)

an_duoc = [(x, y) for x, y in nam if x >= 2 * y]
max_doc = max(y for _, y in nam)
doc_nhat = [(x, y) for x, y in nam if y == max_doc]
sap_xep = sorted(nam, key=lambda p: p[0])

print(fmt(an_duoc))
print(fmt(doc_nhat))
print(fmt(sap_xep))
`,
    requireInputPrompt: true,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu slide Lecture_05',
        stdin: '6\n6 4 12 42 5 10\n3 9 5 24 14 2\n',
        expected: '(6, 3) (12, 5) (10, 2)\n(42, 24)\n(4, 9) (5, 14) (6, 3) (10, 2) (12, 5) (42, 24)'
      }
    ]
  },
  {
    id: 'c2-so-nguyen-ki-bi',
    order: 13,
    level: 2,
    levelName: 'List & File',
    points: 2.5,
    fileName: 'songuyen.py',
    title: 'Số nguyên kì bí',
    source: 'Đề thi thử giữa kì · Bài 03 (2.5 điểm)',
    ioType: 'file',
    inputFile: 'SONGUYEN.INP',
    outputFile: 'SONGUYEN.OUT',
    uxNote: 'Đọc file <code>SONGUYEN.INP</code>, ghi 5 dòng kết quả vào <code>SONGUYEN.OUT</code>. Lưu ý: số <code>0</code> được xem là số chẵn.',
    description: `
      <p>File <code>SONGUYEN.INP</code> chứa nhiều dòng các số nguyên không âm. Hãy xử lý và ghi ra <code>SONGUYEN.OUT</code> gồm <strong>5 dòng</strong>:</p>
      <ol>
        <li>Số lượng các số nguyên <strong>khác nhau</strong></li>
        <li>Số lượng các <strong>số nguyên tố khác nhau</strong></li>
        <li>Các số khác nhau xếp theo quy tắc: <strong>số chẵn trước, số lẻ sau</strong> (giữ nguyên thứ tự xuất hiện đầu tiên)</li>
        <li>Các số chẵn khác nhau sắp xếp <strong>tăng dần</strong></li>
        <li>Các số lẻ khác nhau sắp xếp <strong>giảm dần</strong></li>
      </ol>
    `,
    hint: 'Trong Python 3.7+, <code>list(dict.fromkeys(nums))</code> giúp lọc trùng nhưng vẫn giữ nguyên thứ tự xuất hiện đầu tiên!',
    starter: `import math

def la_nguyen_to(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

with open("SONGUYEN.INP", "r", encoding="utf-8") as f:
    nums = [int(x) for x in f.read().split()]

# TODO: Lọc trùng giữ thứ tự, tách chẵn/lẻ, ghi 5 dòng ra SONGUYEN.OUT
print("Đã ghi kết quả vào SONGUYEN.OUT!")
`,
    solution: `import math

def la_nguyen_to(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

with open("SONGUYEN.INP", "r", encoding="utf-8") as f:
    nums = [int(x) for x in f.read().split()]

unique = list(dict.fromkeys(nums))
evens = [x for x in unique if x % 2 == 0]
odds = [x for x in unique if x % 2 != 0]
primes = [x for x in unique if la_nguyen_to(x)]

with open("SONGUYEN.OUT", "w", encoding="utf-8") as f:
    f.write(f"{len(unique)}\\n")
    f.write(f"{len(primes)}\\n")
    f.write(" ".join(map(str, evens + odds)) + "\\n")
    f.write(" ".join(map(str, sorted(evens))) + "\\n")
    f.write(" ".join(map(str, sorted(odds, reverse=True))) + "\\n")

print("Đã ghi xong SONGUYEN.OUT!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu đề thi giữa kì',
        files: {
          'SONGUYEN.INP': '345 12 54 23\n12 1 68 345 54 29\n63 23 11 58 12 0\n6 7 0 0 9 200\n'
        },
        expected: '15\n4\n12 54 68 58 0 6 200 345 23 1 29 63 11 7 9\n0 6 12 54 58 68 200\n345 63 29 23 11 9 7 1'
      },
      {
        name: 'Test nhỏ',
        files: {
          'SONGUYEN.INP': '5 2 8 5 0 3 2\n'
        },
        expected: '5\n3\n2 8 0 5 3\n0 2 8\n5 3'
      }
    ]
  },
  {
    id: 'c2-billiard-file',
    order: 14,
    level: 2,
    levelName: 'List & File',
    points: 2.5,
    fileName: 'billiard.py',
    title: 'Chênh lệch Elo cơ thủ (file)',
    source: 'Tuần 7 · Luyện tập File · Bài 4',
    ioType: 'file',
    inputFile: 'billiard.inp',
    outputFile: 'billiard.out',
    uxNote: 'Đọc file <code>billiard.inp</code>, ghi kết quả vào <code>billiard.out</code> và in thông báo hoàn tất ra màn hình.',
    description: `
      <p>File <code>billiard.inp</code> gồm dòng 1 là số cơ thủ <code>n</code>. Tiếp theo là <code>2*n</code> dòng, mỗi cơ thủ gồm: dòng tên và dòng gồm <code>elo_2023 elo_2024</code>.</p>
      <p>Tính độ chênh lệch <code>diff = |elo_2023 - elo_2024|</code>. Ghi ra <code>billiard.out</code>:</p>
      <ol>
        <li>Tên các cơ thủ có độ chênh lệch <strong>lớn nhất</strong> (mỗi người 1 dòng)</li>
        <li>Các cặp cơ thủ có cùng độ chênh lệch: <code>&lt;Tên1&gt; - &lt;Tên2&gt;</code> (nếu không có ghi <code>Khong co cap nao</code>)</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Đọc dữ liệu):</strong> Đọc toàn bộ dòng không rỗng từ <code>billiard.inp</code>. Lấy <code>n = int(lines[0])</code> rồi lặp <code>i in range(n)</code> đọc cặp dòng <code>lines[1+2*i]</code> và <code>lines[2+2*i]</code>.',
      '<strong>Bước 2 (Tìm max):</strong> Tìm <code>max_diff = max(p[1] for p in ds)</code> rồi xuất tên các cơ thủ đạt <code>max_diff</code>.',
      '<strong>Bước 3 (Tìm cặp bằng nhau):</strong> Hai vòng lặp <code>for i in range(n): for j in range(i + 1, n):</code> để tránh trùng cặp và tự ghép chính mình.'
    ],
    hint: 'Đây chính là dạng tiền thân trực tiếp của bài <strong>Tổng kết Marathon</strong> trong đề thi giữa kì!',
    starter: `with open("billiard.inp", "r", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip()]

n = int(lines[0])
ds = []
# TODO: Đọc n cơ thủ, tính diff và ghi billiard.out

print("Đã ghi kết quả vào billiard.out!")
`,
    solution: `with open("billiard.inp", "r", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip()]

n = int(lines[0])
ds = []
for i in range(n):
    ten = lines[1 + 2 * i]
    e23, e24 = map(int, lines[2 + 2 * i].split())
    ds.append((ten, abs(e23 - e24)))

max_d = max(d for _, d in ds)
out = [ten for ten, d in ds if d == max_d]

pairs = []
for i in range(n):
    for j in range(i + 1, n):
        if ds[i][1] == ds[j][1]:
            pairs.append(f"{ds[i][0]} - {ds[j][0]}")

out.extend(pairs if pairs else ["Khong co cap nao"])
with open("billiard.out", "w", encoding="utf-8") as f:
    f.write("\\n".join(out) + "\\n")

print("Đã ghi xong billiard.out!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test 4 cơ thủ',
        files: {
          'billiard.inp': '4\nTran Quyet Chien\n350 380\nBao Phuong Vinh\n300 320\nDick Jaspers\n400 370\nMarco Zanetti\n340 355\n'
        },
        expected: 'Tran Quyet Chien\nDick Jaspers\nTran Quyet Chien - Dick Jaspers'
      },
      {
        name: 'Test không có cặp bằng nhau',
        files: {
          'billiard.inp': '3\nAn\n100 110\nBinh\n200 225\nCuong\n150 155\n'
        },
        expected: 'Binh\nKhong co cap nao'
      }
    ]
  },
  {
    id: 'c2-quan-ly-may-tinh',
    order: 15,
    level: 2,
    levelName: 'List & File',
    points: 2.5,
    fileName: 'bai5_7_maytinh.py',
    title: 'Nhân viên bán máy tính (Lọc & Cặp NT)',
    source: 'Chương 5 (Lecture_05) · Bài 5-7',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập...")</code> rõ ràng khi nhập số nhân viên, họ tên và số máy tính bán được.',
    description: `
      <p>Nhập <code>N</code> nhân viên, mỗi nhân viên gồm 2 dòng: Họ tên và Số máy tính bán được.</p>
      <p>In ra kết quả:</p>
      <ol>
        <li>Những nhân viên bán được <strong>nhiều hơn</strong> mức trung bình (<code>&lt;Họ tên&gt; - &lt;SL&gt;</code>)</li>
        <li>Trong số những người ở câu 1, liệt kê người có tên (từ cuối) là <code>Trung</code> hoặc <code>Hanh</code> (<code>&lt;Họ tên&gt; - &lt;SL&gt;</code>; nếu không có in <code>Khong co</code>)</li>
        <li>Tổng lớn nhất là <strong>số nguyên tố</strong> của một cặp 2 nhân viên khác nhau (nếu không có cặp nào in <code>-1</code>)</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Tính trung bình):</strong> Lưu mỗi nhân viên là tuple <code>(ten, sl)</code>. Tính <code>tb = sum(sl for _, sl in ds) / n</code>.',
      '<strong>Bước 2 (Lọc từ cuối):</strong> Kiểm tra <code>ten.split()[-1].lower() in ("trung", "hanh")</code>.',
      '<strong>Bước 3 (Cặp tổng NT lớn nhất):</strong> Duyệt 2 vòng <code>i &lt; j</code>, nếu <code>la_nguyen_to(ds[i][1] + ds[j][1])</code> thì cập nhật <code>max_nt</code>.'
    ],
    hint: 'Gom thành 1 bài tổng hợp List + String + Số học cực sát dạng đề thi giữa kì và cuối kì!',
    starter: `import math

def la_nt(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

n = int(input("Nhập số lượng nhân viên N: "))
ds = []
for i in range(n):
    ten = input(f"Nhập họ tên nhân viên {i + 1}: ").strip()
    sl = int(input(f"Nhập số máy tính bán được: "))
    ds.append((ten, sl))

# TODO: Xử lý 3 yêu cầu của đề bài
`,
    solution: `import math

def la_nt(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

n = int(input("Nhập số lượng nhân viên N: "))
ds = []
for i in range(n):
    ten = input(f"Nhập họ tên nhân viên {i + 1}: ").strip()
    sl = int(input(f"Nhập số máy tính bán được: "))
    ds.append((ten, sl))

tb = sum(sl for _, sl in ds) / n
tren_tb = [(t, s) for t, s in ds if s > tb]
for t, s in tren_tb:
    print(f"{t} - {s}")

thuong = [(t, s) for t, s in tren_tb if t.split()[-1].lower() in ("trung", "hanh")]
if thuong:
    for t, s in thuong:
        print(f"{t} - {s}")
else:
    print("Khong co")

max_nt = -1
for i in range(n):
    for j in range(i + 1, n):
        tong = ds[i][1] + ds[j][1]
        if la_nt(tong) and tong > max_nt:
            max_nt = tong
print(max_nt)
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test 4 nhân viên',
        stdin: '4\nNguyen Van Trung\n10\nLe Thi Hanh\n8\nPham An\n3\nDo Binh\n5\n',
        expected: 'Nguyen Van Trung - 10\nLe Thi Hanh - 8\nNguyen Van Trung - 10\nLe Thi Hanh - 8\n13'
      }
    ]
  },
  {
    id: 'c2-numbers-coprime',
    order: 16,
    level: 2,
    levelName: 'List & File',
    points: 2.5,
    fileName: 'bai2_numbers.py',
    title: 'Dãy số dương, đối xứng & nguyên tố cùng nhau',
    source: 'Đề thi thử cuối kì · Bài 2 (2.5 điểm)',
    ioType: 'file',
    inputFile: 'numbers.inp',
    outputFile: 'numbers.out',
    uxNote: 'Đọc từ <code>numbers.inp</code>, ghi kết quả vào <code>numbers.out</code>. Đây là bài ăn điểm cực tốt trong đề cuối kì!',
    description: `
      <p>Cho file <code>numbers.inp</code> gồm nhiều dòng số nguyên. Tạo danh sách <code>B</code> gồm các số <strong>nguyên dương khác nhau</strong> theo thứ tự xuất hiện.</p>
      <p>Ghi ra <code>numbers.out</code> theo đúng định dạng sau:</p>
      <ol>
        <li>Số lượng phần tử của <code>B</code></li>
        <li>Các phần tử của <code>B</code> (cách nhau dấu cách)</li>
        <li>Số lượng số nguyên tố trong <code>B</code></li>
        <li>Các số nguyên tố trong <code>B</code> (cách nhau dấu cách)</li>
        <li>Số lượng số đối xứng trong <code>B</code></li>
        <li>Các số đối xứng trong <code>B</code> (cách nhau dấu cách)</li>
        <li>Số lượng cặp <code>(B[i], B[j])</code> với <code>i &lt; j</code> nguyên tố cùng nhau (<code>math.gcd == 1</code>), theo sau là từng cặp trên 1 dòng.</li>
      </ol>
    `,
    hint: 'Dùng hai vòng lặp <code>for i in range(len(b)): for j in range(i + 1, len(b)):</code> kiểm tra <code>math.gcd(b[i], b[j]) == 1</code>.',
    starter: `import math

def la_nt(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

def la_dx(x):
    s = str(x)
    return s == s[::-1]

with open("numbers.inp", "r", encoding="utf-8") as f:
    a = [int(x) for x in f.read().split()]

# TODO: Tạo danh sách B và ghi ra numbers.out
print("Đã ghi kết quả vào numbers.out!")
`,
    solution: `import math

def la_nt(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

def la_dx(x):
    s = str(x)
    return s == s[::-1]

with open("numbers.inp", "r", encoding="utf-8") as f:
    a = [int(x) for x in f.read().split()]

b = list(dict.fromkeys(x for x in a if x > 0))
primes = [x for x in b if la_nt(x)]
pals = [x for x in b if la_dx(x)]
pairs = []
for i in range(len(b)):
    for j in range(i + 1, len(b)):
        if math.gcd(b[i], b[j]) == 1:
            pairs.append(f"{b[i]} {b[j]}")

with open("numbers.out", "w", encoding="utf-8") as f:
    f.write(f"{len(b)}\\n")
    f.write(" ".join(map(str, b)) + "\\n")
    f.write(f"{len(primes)}\\n")
    f.write(" ".join(map(str, primes)) + "\\n")
    f.write(f"{len(pals)}\\n")
    f.write(" ".join(map(str, pals)) + "\\n")
    f.write(f"{len(pairs)}\\n")
    for p in pairs:
        f.write(p + "\\n")

print("Đã ghi xong numbers.out!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu đề thi thử cuối kì',
        files: {
          'numbers.inp': '7 -19 0 -1 0\n13 515 -34 26\n202 0 -12 -9\n-33 13\n0 -9 202\n'
        },
        expected: '5\n7 13 515 26 202\n2\n7 13\n3\n7 515 202\n8\n7 13\n7 515\n7 26\n7 202\n13 515\n13 202\n515 26\n515 202'
      }
    ]
  },
  {
    id: 'c3-ma-hoa-ky-tu',
    order: 17,
    level: 3,
    levelName: 'Dict & Xâu',
    points: 2.0,
    fileName: 'mahoa.py',
    title: 'Thống kê phân loại kí tự (file)',
    source: 'Tuần 7 · Luyện tập File · Bài 3',
    ioType: 'file',
    inputFile: 'mahoa.inp',
    outputFile: 'mahoa.out',
    uxNote: 'Đọc file <code>mahoa.inp</code>, bỏ qua kí tự xuống dòng <code>\\n</code>, <code>\\r</code> và khoảng trắng. Ghi 4 dòng kết quả vào <code>mahoa.out</code>.',
    description: `
      <p>File <code>mahoa.inp</code> chứa một hoặc nhiều dòng văn bản. Hãy đếm (không tính khoảng trắng và xuống dòng):</p>
      <ol>
        <li>Số lượng chữ cái viết thường (<code>islower()</code>)</li>
        <li>Số lượng chữ cái viết hoa (<code>isupper()</code>)</li>
        <li>Số lượng chữ số (<code>isdigit()</code>)</li>
        <li>Số lượng kí tự đặc biệt còn lại</li>
      </ol>
      <p>Ghi 4 số nguyên trên 4 dòng vào file <code>mahoa.out</code>.</p>
    `,
    hint: 'Duyệt <code>for ch in text:</code> bỏ qua <code>if ch.isspace(): continue</code>, sau đó dùng chuỗi <code>if / elif / elif / else</code>.',
    starter: `with open("mahoa.inp", "r", encoding="utf-8") as f:
    text = f.read()

thuong = hoa = so = dac_biet = 0
# TODO: Duyệt kí tự và phân loại

with open("mahoa.out", "w", encoding="utf-8") as f:
    f.write(f"{thuong}\\n{hoa}\\n{so}\\n{dac_biet}\\n")

print("Đã ghi thống kê vào mahoa.out!")
`,
    solution: `with open("mahoa.inp", "r", encoding="utf-8") as f:
    text = f.read()

thuong = hoa = so = dac_biet = 0
for ch in text:
    if ch.isspace():
        continue
    if ch.islower():
        thuong += 1
    elif ch.isupper():
        hoa += 1
    elif ch.isdigit():
        so += 1
    else:
        dac_biet += 1

with open("mahoa.out", "w", encoding="utf-8") as f:
    f.write(f"{thuong}\\n{hoa}\\n{so}\\n{dac_biet}\\n")

print(f"Xong! Thường={thuong}, Hoa={hoa}, Số={so}, Đặc biệt={dac_biet}")
`,
    requireInputPrompt: false,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test 1',
        files: { 'mahoa.inp': 'Hello@2026!\nPYthon #3_4?\n' },
        expected: '8\n3\n6\n5'
      },
      {
        name: 'Test 2',
        files: { 'mahoa.inp': 'ABC abc 123 !@#$\n' },
        expected: '3\n3\n3\n4'
      }
    ]
  },
  {
    id: 'c3-seagames-dict',
    order: 18,
    level: 3,
    levelName: 'Dict & Xâu',
    points: 2.5,
    fileName: 'bai3_seagames.py',
    title: 'Seagames 32 (Dictionary)',
    source: 'Đề thi thử cuối kì · Bài 3 (2.5 điểm)',
    ioType: 'file',
    inputFile: 'seagames.inp',
    outputFile: 'seagames.out',
    uxNote: 'Sử dụng <strong>Dictionary</strong> lưu thông tin vận động viên. Ghi kết quả ra <code>seagames.out</code>.',
    description: `
      <p>File <code>seagames.inp</code> có dòng 1 là số nguyên <code>N</code>. Tiếp theo là <code>2*N</code> dòng, mỗi VĐV gồm 2 dòng: Họ tên (không dấu) và chuỗi huy chương (<code>G</code>=3đ, <code>S</code>=2đ, <code>B</code>=1đ, có thể rỗng).</p>
      <p>Ghi ra <code>seagames.out</code>:</p>
      <ol>
        <li><strong>Top 3</strong> VĐV điểm cao nhất (giảm dần): <code>&lt;Tên&gt; &lt;Điểm&gt;</code></li>
        <li>(Các) VĐV có nhiều HCV (<code>G</code>) nhất: <code>&lt;Tên&gt; &lt;Chuỗi huy chương&gt;</code></li>
        <li>Số VĐV có tên (từ cuối) là <code>Oanh</code></li>
        <li>Số VĐV đạt ít nhất 1 HCV</li>
      </ol>
    `,
    hint: 'Lưu <code>ds[ten] = hc</code>, tính điểm <code>hc.count("G")*3 + hc.count("S")*2 + hc.count("B")</code>. Sắp xếp bằng <code>sorted(diem.items(), key=lambda x: -x[1])[:3]</code>.',
    starter: `with open("seagames.inp", "r", encoding="utf-8") as f:
    lines = [line.rstrip("\\r\\n") for line in f.readlines()]

n = int(lines[0].strip())
vdv = {}
# TODO: Đọc từng cặp (tên, huy chương), tính điểm và ghi seagames.out

print("Đã ghi kết quả vào seagames.out!")
`,
    solution: `with open("seagames.inp", "r", encoding="utf-8") as f:
    lines = [line.rstrip("\\r\\n") for line in f.readlines()]

n = int(lines[0].strip())
vdv = {}
diem = {}
idx = 1
for _ in range(n):
    ten = lines[idx].strip()
    hc = lines[idx + 1].strip() if idx + 1 < len(lines) else ""
    idx += 2
    vdv[ten] = hc
    diem[ten] = hc.count("G") * 3 + hc.count("S") * 2 + hc.count("B")

top3 = sorted(diem.items(), key=lambda x: -x[1])[:3]
max_g = max(hc.count("G") for hc in vdv.values())
best_gold = [(t, hc) for t, hc in vdv.items() if hc.count("G") == max_g]
cnt_oanh = sum(1 for t in vdv if t.split()[-1].lower() == "oanh")
cnt_has_gold = sum(1 for hc in vdv.values() if hc.count("G") >= 1)

with open("seagames.out", "w", encoding="utf-8") as f:
    for ten, d in top3:
        f.write(f"{ten} {d}\\n")
    for ten, hc in best_gold:
        f.write(f"{ten} {hc}\\n")
    f.write(f"{cnt_oanh}\\n")
    f.write(f"{cnt_has_gold}\\n")

print("Đã ghi xong seagames.out!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu đề thi thử cuối kì',
        files: {
          'seagames.inp': '6\nTran Hoang Dieu Anh\nGGGBBB\nNguyen Thi Oanh\nGGGSS\nNguyen Van Tung\nGGSS\nLe Thi Oanh\nG\nPham Minh\nSSB\nTran Van B\n\n'
        },
        expected: 'Nguyen Thi Oanh 13\nTran Hoang Dieu Anh 12\nNguyen Van Tung 10\nTran Hoang Dieu Anh GGGBBB\nNguyen Thi Oanh GGGSS\n2\n4'
      }
    ]
  },
  {
    id: 'c3-cua-hang-sach',
    order: 19,
    level: 3,
    levelName: 'Dict & Xâu',
    points: 2.0,
    fileName: 'bai6_5_sach.py',
    title: 'Thống kê bán sách 2 cửa hàng (Dictionary)',
    source: 'Chương 6 (Lecture_06) · Bài 6-5',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập...")</code> rõ ràng khi nhập số đầu sách, tên sách, số lượng bán tại A và B, và tên sách cần tra cứu.',
    description: `
      <p>Công ty có 2 cửa hàng sách <strong>A</strong> và <strong>B</strong>. Nhập số đầu sách <code>n</code>, mỗi sách gồm 3 dòng: tên sách, số lượng bán ở A, số lượng bán ở B. Cuối cùng nhập tên 1 quyển sách cần tra cứu.</p>
      <p>In ra kết quả:</p>
      <ol>
        <li>Các dòng <code>&lt;Tên sách&gt;: &lt;Tổng A+B&gt;</code> sắp xếp <strong>tăng dần</strong> theo tổng số lượng bán</li>
        <li>Một dòng liệt kê tên các sách mà A bán <strong>nhiều hơn</strong> B (cách nhau dấu phẩy <code>, </code>; nếu không có in <code>Khong co</code>)</li>
        <li>Tổng số quyển bán được của quyển sách cần tra cứu (nếu không tìm thấy in <code>0</code>)</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Tổ chức Dictionary):</strong> Dùng 2 dict <code>store_a[ten] = sl_a</code> và <code>store_b[ten] = sl_b</code> (hoặc 1 dict tổng <code>tong[ten] = sl_a + sl_b</code>).',
      '<strong>Bước 2 (Sắp xếp Dict):</strong> <code>sorted(tong.items(), key=lambda x: x[1])</code> sắp xếp theo tổng bán tăng dần.',
      '<strong>Bước 3 (Tra cứu an toàn):</strong> Dùng <code>tong.get(ten_tim, 0)</code> để tránh lỗi <code>KeyError</code> khi tên sách không tồn tại.'
    ],
    hint: 'Khi tra cứu khóa trong dictionary, luôn ưu tiên <code>d.get(key, 0)</code> thay vì <code>d[key]</code> để không bị văng lỗi!',
    starter: `n = int(input("Nhập số lượng đầu sách: "))
store_a = {}
store_b = {}
tong = {}

for i in range(n):
    ten = input(f"Nhập tên sách thứ {i + 1}: ").strip()
    sl_a = int(input(f"Nhập số lượng bán tại A: "))
    sl_b = int(input(f"Nhập số lượng bán tại B: "))
    store_a[ten] = sl_a
    store_b[ten] = sl_b
    tong[ten] = sl_a + sl_b

ten_tim = input("Nhập tên sách cần tra cứu: ").strip()
# TODO: Sắp xếp, lọc A > B và in kết quả tra cứu
`,
    solution: `n = int(input("Nhập số lượng đầu sách: "))
store_a = {}
store_b = {}
tong = {}

for i in range(n):
    ten = input(f"Nhập tên sách thứ {i + 1}: ").strip()
    sl_a = int(input(f"Nhập số lượng bán tại A: "))
    sl_b = int(input(f"Nhập số lượng bán tại B: "))
    store_a[ten] = sl_a
    store_b[ten] = sl_b
    tong[ten] = sl_a + sl_b

ten_tim = input("Nhập tên sách cần tra cứu: ").strip()

for ten, sl in sorted(tong.items(), key=lambda x: x[1]):
    print(f"{ten}: {sl}")

a_hon_b = [ten for ten in store_a if store_a[ten] > store_b[ten]]
print(", ".join(a_hon_b) if a_hon_b else "Khong co")
print(tong.get(ten_tim, 0))
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test 3 đầu sách',
        stdin: '3\nPython\n10\n5\nDSA\n4\n8\nOOP\n6\n2\nPython\n',
        expected: 'OOP: 8\nDSA: 12\nPython: 15\nPython, OOP\n15'
      },
      {
        name: 'Test sách không tồn tại',
        stdin: '2\nToan\n3\n5\nTin\n2\n4\nVatLy\n',
        expected: 'Tin: 6\nToan: 8\nKhong co\n0'
      }
    ]
  },
  {
    id: 'c3-kiem-tra-mat-khau',
    order: 20,
    level: 3,
    levelName: 'Dict & Xâu',
    points: 2.0,
    fileName: 'bai6_6_matkhau.py',
    title: 'Kiểm tra mật khẩu mạnh & số nguyên tố lớn nhất',
    source: 'Chương 6 (Lecture_06) · Bài 6-6',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập mật khẩu cần kiểm tra: ")</code> rõ ràng và in 2 dòng kết quả dễ đọc.',
    description: `
      <p>Nhập một chuỗi mật khẩu từ bàn phím. Hãy kiểm tra và in ra <strong>2 dòng</strong>:</p>
      <ol>
        <li><code>HOP LE</code> nếu mật khẩu dài ≥ 8 kí tự và có đủ 4 loại: chữ hoa, chữ thường, chữ số, kí tự đặc biệt (không phải chữ/số/khoảng trắng); ngược lại in <code>KHONG HOP LE</code>.</li>
        <li>Tìm <strong>số nguyên tố lớn nhất</strong> xuất hiện trong các cụm chữ số liên tiếp của mật khẩu (VD: <code>"Pass17@word101"</code> có các số <code>17</code> và <code>101</code> → max NT là <code>101</code>). Nếu không có số nguyên tố nào in <code>-1</code>.</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Kiểm tra độ mạnh):</strong> Dùng hàm <code>any(...)</code> với <code>islower()</code>, <code>isupper()</code>, <code>isdigit()</code> và kí tự đặc biệt <code>not c.isalnum() and not c.isspace()</code>.',
      '<strong>Bước 2 (Tách cụm số):</strong> Dùng regex <code>re.findall(r"\\d+", mk)</code> để lấy toàn bộ các số liên tiếp trong mật khẩu.',
      '<strong>Bước 3 (Lọc số nguyên tố):</strong> Chuyển sang <code>int</code>, lọc qua <code>la_nguyen_to(x)</code> và in <code>max(...)</code> (hoặc <code>-1</code> nếu rỗng).'
    ],
    hint: '<code>re.findall(r"\\d+", mk)</code> là cách nhanh nhất và ít lỗi nhất để tách các số nguyên nằm lẫn trong chuỗi!',
    starter: `import math, re

def la_nguyen_to(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

mk = input("Nhập mật khẩu cần kiểm tra: ")
# TODO: Kiểm tra tính hợp lệ và tìm số nguyên tố lớn nhất
`,
    solution: `import math, re

def la_nguyen_to(x):
    if x < 2:
        return False
    for i in range(2, math.isqrt(x) + 1):
        if x % i == 0:
            return False
    return True

mk = input("Nhập mật khẩu cần kiểm tra: ")
hop_le = (
    len(mk) >= 8
    and any(c.islower() for c in mk)
    and any(c.isupper() for c in mk)
    and any(c.isdigit() for c in mk)
    and any(not c.isalnum() and not c.isspace() for c in mk)
)
print("HOP LE" if hop_le else "KHONG HOP LE")

nums = [int(x) for x in re.findall(r"\\d+", mk)]
primes = [x for x in nums if la_nguyen_to(x)]
print(max(primes) if primes else -1)
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test mật khẩu mạnh có NT',
        stdin: 'Pass17@word101\n',
        expected: 'HOP LE\n101'
      },
      {
        name: 'Test mật khẩu yếu không có NT',
        stdin: 'abc124\n',
        expected: 'KHONG HOP LE\n-1'
      }
    ]
  },
  {
    id: 'c3-thiet-bi-dien-tu',
    order: 21,
    level: 3,
    levelName: 'Dict & Xâu',
    points: 2.0,
    fileName: 'bai7_2_thietbi.py',
    title: 'Quản lý cửa hàng thiết bị điện tử',
    source: 'Tuần 7 · Bài tập tổng hợp · Bài 7-2',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập...")</code> rõ ràng khi nhập số thiết bị, tên, giá và số thiết bị bổ sung <code>k</code>.',
    description: `
      <p>Quản lý thiết bị gồm Tên và Giá bán. Nhập <code>n</code> thiết bị (mỗi thiết bị 2 dòng: tên, giá), sau đó nhập <code>k</code> thiết bị bổ sung (mỗi thiết bị 2 dòng: tên, giá).</p>
      <p>Sau khi bổ sung đầy đủ <code>n + k</code> thiết bị, hãy in ra:</p>
      <ol>
        <li>Số lượng thiết bị có giá bán <strong>&gt; 50</strong></li>
        <li>Tên các thiết bị trong danh sách có chứa cụm <code>"thong minh"</code> (không phân biệt hoa/thường), mỗi tên 1 dòng. Nếu không có in <code>Khong co</code>.</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Lưu trữ):</strong> Dùng list các dict hoặc tuple <code>(ten, gia)</code> (cũng có thể dùng dict <code>tb[ten] = gia</code>).',
      '<strong>Bước 2 (Đếm điều kiện giá):</strong> <code>sum(1 for _, gia in ds if gia &gt; 50)</code>.',
      '<strong>Bước 3 (Tìm kiếm chuỗi không phân biệt hoa thường):</strong> Kiểm tra <code>"thong minh" in ten.lower()</code>.'
    ],
    hint: 'Luôn dùng <code>.lower()</code> ở cả 2 vế khi tìm kiếm từ khóa con trong xâu.',
    starter: `ds = []
n = int(input("Nhập số lượng thiết bị ban đầu n: "))
for i in range(n):
    ten = input(f"Nhập tên thiết bị {i + 1}: ").strip()
    gia = float(input("Nhập giá bán: "))
    ds.append((ten, gia))

k = int(input("Nhập số lượng thiết bị bổ sung k: "))
for i in range(k):
    ten = input(f"Nhập tên thiết bị bổ sung {i + 1}: ").strip()
    gia = float(input("Nhập giá bán: "))
    ds.append((ten, gia))

# TODO: In số lượng giá > 50 và các thiết bị chứa "thong minh"
`,
    solution: `ds = []
n = int(input("Nhập số lượng thiết bị ban đầu n: "))
for i in range(n):
    ten = input(f"Nhập tên thiết bị {i + 1}: ").strip()
    gia = float(input("Nhập giá bán: "))
    ds.append((ten, gia))

k = int(input("Nhập số lượng thiết bị bổ sung k: "))
for i in range(k):
    ten = input(f"Nhập tên thiết bị bổ sung {i + 1}: ").strip()
    gia = float(input("Nhập giá bán: "))
    ds.append((ten, gia))

cnt = sum(1 for _, gia in ds if gia > 50)
print(cnt)
tm = [ten for ten, _ in ds if "thong minh" in ten.lower()]
if tm:
    for ten in tm:
        print(ten)
else:
    print("Khong co")
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test có thiết bị thông minh',
        stdin: '2\nDong ho thong minh\n60\nChuot khong day\n20\n2\nDen Thong Minh\n55\nBan phim\n40\n',
        expected: '2\nDong ho thong minh\nDen Thong Minh'
      },
      {
        name: 'Test không có thiết bị thông minh',
        stdin: '2\nTai nghe\n30\nMan hinh\n100\n0\n',
        expected: '1\nKhong co'
      }
    ]
  },
  {
    id: 'c3-tong-ket-marathon',
    order: 22,
    level: 3,
    levelName: 'Dict & Xâu',
    points: 3.0,
    fileName: 'marathon.py',
    title: 'Tổng kết Marathon',
    source: 'Đề thi thử giữa kì · Bài 04 (3.0 điểm)',
    ioType: 'file',
    inputFile: 'MARATHON.INP',
    outputFile: 'MARATHON.OUT',
    uxNote: 'Đọc từ <code>MARATHON.INP</code>, chuẩn hóa tên theo Title Case (<code>" ".join(ten.split()).title()</code>), ghi ra <code>MARATHON.OUT</code>.',
    description: `
      <p>File <code>MARATHON.INP</code> gồm dòng 1 là <code>N</code> (N ≥ 2). Tiếp theo mỗi VĐV có 2 dòng: <code>&lt;BIB&gt; &lt;Họ tên lộn xộn hoa thường&gt;</code> và <code>&lt;time_2025&gt; &lt;time_2026&gt;</code>.</p>
      <p>Ghi ra <code>MARATHON.OUT</code>:</p>
      <ol>
        <li>Các VĐV có độ chênh lệch <code>|t2025 - t2026|</code> lớn nhất: <code>&lt;BIB&gt; &lt;Tên chuẩn&gt;</code></li>
        <li>Các cặp BIB có cùng độ chênh lệch: <code>&lt;BIB1&gt; - &lt;BIB2&gt;</code> (nếu không có ghi <code>Không có VĐV nào có thành tích ngang nhau</code>)</li>
        <li>Những VĐV <strong>cải thiện</strong> (<code>t2026 &lt; t2025</code>) có mức cải thiện <code>&gt;= TB</code> (TB = trung bình mức cải thiện của các VĐV có cải thiện): <code>&lt;BIB&gt; &lt;Tên chuẩn&gt; &lt;mức cải thiện&gt;</code></li>
      </ol>
    `,
    hint: 'Lưu mỗi VĐV là dict/tuple gồm <code>(bib, ten_chuan, diff, cai_thien)</code>. Nhớ dùng <code>ten.split(maxsplit=1)</code> để tách BIB và phần họ tên.',
    starter: `with open("MARATHON.INP", "r", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip()]

n = int(lines[0])
ds = []
# TODO: Đọc dữ liệu, chuẩn hóa tên và ghi MARATHON.OUT

print("Đã ghi kết quả vào MARATHON.OUT!")
`,
    solution: `with open("MARATHON.INP", "r", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip()]

n = int(lines[0])
ds = []
for i in range(n):
    parts = lines[1 + 2 * i].split(maxsplit=1)
    bib = parts[0]
    ten = " ".join(parts[1].split()).title()
    t25, t26 = map(int, lines[2 + 2 * i].split())
    ds.append({
        "bib": bib,
        "ten": ten,
        "diff": abs(t25 - t26),
        "imp": t25 - t26
    })

out = []
max_diff = max(x["diff"] for x in ds)
for x in ds:
    if x["diff"] == max_diff:
        out.append(f"{x['bib']} {x['ten']}")

pairs = []
for i in range(n):
    for j in range(i + 1, n):
        if ds[i]["diff"] == ds[j]["diff"]:
            pairs.append(f"{ds[i]['bib']} - {ds[j]['bib']}")
if pairs:
    out.extend(pairs)
else:
    out.append("Không có VĐV nào có thành tích ngang nhau")

imps = [x for x in ds if x["imp"] > 0]
if imps:
    tb = sum(x["imp"] for x in imps) / len(imps)
    for x in imps:
        if x["imp"] >= tb:
            out.append(f"{x['bib']} {x['ten']} {x['imp']}")
else:
    out.append("Không có VĐV nào cải thiện thành tích")

with open("MARATHON.OUT", "w", encoding="utf-8") as f:
    f.write("\\n".join(out) + "\\n")

print("Đã ghi xong MARATHON.OUT!")
`,
    requireInputPrompt: false,
    matchMode: 'lines_tokens',
    tests: [
      {
        name: 'Test mẫu đề thi giữa kì',
        files: {
          'MARATHON.INP': '6\n1001 HuỲNh aNh KHÔi\n145 151\n1002 PhẠm thị hồnG LỆ\n173 167\n1003 đoÀN Thị OANH\n175 173\n1004 ĐẶNG ANH QUYẾT\n154 162\n1005 nguyễn văn lai\n150 158\n1006 hOÀNG tHỊ nGỌC hOA\n180 176\n'
        },
        expected: '1004 Đặng Anh Quyết\n1005 Nguyễn Văn Lai\n1001 - 1002\n1004 - 1005\n1002 Phạm Thị Hồng Lệ 6\n1006 Hoàng Thị Ngọc Hoa 4'
      }
    ]
  },
  {
    id: 'c4-tai-khoan-ngan-hang',
    order: 23,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'bai1_taikhoan.py',
    title: 'OOP: Quản lý tài khoản ngân hàng',
    source: 'Tuần 12 · Ôn tập OOP · Bài 1',
    ioType: 'stdio',
    uxNote: 'Theo BTVN Tuần 12 của thầy: Bổ sung Text Input rõ ràng cho <code>input("Nhập...")</code> (ví dụ <code>input("Nhập số tài khoản: ")</code>).',
    description: `
      <p>Xây dựng lớp <code>TaiKhoan</code> gồm thuộc tính: <code>ma</code>, <code>ten</code>, <code>so_du</code> và các phương thức:</p>
      <ul>
        <li><code>nap_tien(so_tien)</code>: cộng <code>so_tien</code> vào số dư.</li>
        <li><code>rut_tien(so_tien)</code>: nếu đủ tiền thì trừ và trả về <code>True</code>, ngược lại trả về <code>False</code>.</li>
        <li><code>thong_tin()</code>: trả về <code>f"{self.ma} | {self.ten} | {self.so_du}"</code>.</li>
      </ul>
      <p>Nhập <code>n</code> tài khoản (mỗi tài khoản 3 dòng: mã, tên, số dư), sau đó nhập <code>m</code> giao dịch (<code>MA NAP/RUT SO_TIEN</code>). In ra các giao dịch rút thất bại (<code>Rut tien that bai: &lt;Ma&gt; &lt;Tien&gt;</code>), danh sách tất cả tài khoản sau giao dịch, và tài khoản số dư lớn nhất (<code>So du lon nhat: &lt;Ten&gt; | &lt;So du&gt;</code>).</p>
    `,
    hint: 'Dùng thêm dict <code>tra_cuu = {}</code> ánh xạ <code>ma -> đối tượng TaiKhoan</code> để tìm tài khoản cực nhanh khi xử lý giao dịch.',
    starter: `class TaiKhoan:
    def __init__(self, ma, ten, so_du):
        self.ma = ma
        self.ten = ten
        self.so_du = so_du

    def nap_tien(self, so_tien):
        # TODO
        pass

    def rut_tien(self, so_tien):
        # TODO
        return False

    def thong_tin(self):
        return f"{self.ma} | {self.ten} | {self.so_du}"

n = int(input("Nhập số lượng tài khoản: "))
ds = []
tra_cuu = {}
# TODO: Nhập n tài khoản và m giao dịch
`,
    solution: `class TaiKhoan:
    def __init__(self, ma, ten, so_du):
        self.ma = ma
        self.ten = ten
        self.so_du = so_du

    def nap_tien(self, so_tien):
        self.so_du += so_tien

    def rut_tien(self, so_tien):
        if so_tien <= self.so_du:
            self.so_du -= so_tien
            return True
        return False

    def thong_tin(self):
        return f"{self.ma} | {self.ten} | {self.so_du}"

n = int(input("Nhập số lượng tài khoản: "))
ds = []
tra_cuu = {}
for i in range(n):
    ma = input(f"Nhập mã TK {i + 1}: ").strip()
    ten = " ".join(input(f"Nhập tên chủ TK {i + 1}: ").split())
    so_du = int(input(f"Nhập số dư ban đầu TK {i + 1}: "))
    tk = TaiKhoan(ma, ten, so_du)
    ds.append(tk)
    tra_cuu[ma] = tk

m = int(input("Nhập số lượng giao dịch: "))
for i in range(m):
    ma_gd, loai, tien_str = input(f"Nhập giao dịch {i + 1}: ").split()
    tien = int(tien_str)
    tk = tra_cuu[ma_gd]
    if loai == "NAP":
        tk.nap_tien(tien)
    elif loai == "RUT":
        if not tk.rut_tien(tien):
            print(f"Rut tien that bai: {ma_gd} {tien}")

for tk in ds:
    print(tk.thong_tin())

tk_max = max(ds, key=lambda x: x.so_du)
print(f"So du lon nhat: {tk_max.ten} | {tk_max.so_du}")
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test mẫu Ôn tập OOP',
        stdin: '3\nTK01\nNguyen Van An\n1000000\nTK02\nTran Thi Binh\n500000\nTK03\nLe Minh Chau\n2000000\n4\nTK01 NAP 500000\nTK02 RUT 800000\nTK03 RUT 300000\nTK02 NAP 200000\n',
        expected: 'Rut tien that bai: TK02 800000\nTK01 | Nguyen Van An | 1500000\nTK02 | Tran Thi Binh | 700000\nTK03 | Le Minh Chau | 1700000\nSo du lon nhat: Le Minh Chau | 1700000'
      }
    ]
  },
  {
    id: 'c4-lop-time',
    order: 24,
    level: 4,
    levelName: 'OOP',
    points: 2.0,
    fileName: 'bai9_6_time.py',
    title: 'OOP: Lớp Time và nextSecond()',
    source: 'Chương 9 (Lecture09) · Bài 9.6',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập giờ: ")</code>, <code>phút</code>, <code>giây</code> rõ ràng và in định dạng <code>hh:mm:ss</code>.',
    description: `
      <p>Xây dựng lớp <code>Time</code> có 3 thuộc tính <code>gio</code>, <code>phut</code>, <code>giay</code> cùng 2 phương thức:</p>
      <ul>
        <li><code>nextSecond()</code>: cộng thêm <strong>1 giây</strong> vào thời gian hiện tại theo đúng quy luật đồng hồ (60 giây → 1 phút, 60 phút → 1 giờ, 24 giờ → 0 giờ).</li>
        <li><code>inThoiGian()</code>: trả về chuỗi định dạng <code>hh:mm:ss</code> (có số 0 ở đầu nếu nhỏ hơn 10).</li>
      </ul>
      <p>Nhập giờ, phút, giây và số bước <code>k</code> (số lần gọi <code>nextSecond()</code>). In ra thời gian sau <code>k</code> giây.</p>
    `,
    walkthrough: [
      '<strong>Bước 1 (Khởi tạo lớp):</strong> Viết <code>__init__(self, gio, phut, giay)</code> gán 3 thuộc tính.',
      '<strong>Bước 2 (Xử lý tràn số):</strong> Trong <code>nextSecond()</code>, tăng <code>giay += 1</code>; nếu <code>giay == 60</code> thì đặt <code>0</code> và tăng <code>phut</code>; tương tự cho <code>phut</code> và <code>gio == 24</code>.',
      '<strong>Bước 3 (Định dạng 2 chữ số):</strong> Dùng <code>f"{self.gio:02d}:{self.phut:02d}:{self.giay:02d}"</code>.'
    ],
    hint: 'Nhớ kiểm tra test biên kinh điển: <code>23:59:59</code> cộng 1 giây phải quay về <code>00:00:00</code>!',
    starter: `class Time:
    def __init__(self, gio=0, phut=0, giay=0):
        self.gio = gio
        self.phut = phut
        self.giay = giay

    def nextSecond(self):
        # TODO
        pass

    def inThoiGian(self):
        return f"{self.gio:02d}:{self.phut:02d}:{self.giay:02d}"

g = int(input("Nhập giờ (0-23): "))
p = int(input("Nhập phút (0-59): "))
s = int(input("Nhập giây (0-59): "))
k = int(input("Nhập số giây cộng thêm k: "))

t = Time(g, p, s)
for _ in range(k):
    t.nextSecond()
print(t.inThoiGian())
`,
    solution: `class Time:
    def __init__(self, gio=0, phut=0, giay=0):
        self.gio = gio
        self.phut = phut
        self.giay = giay

    def nextSecond(self):
        self.giay += 1
        if self.giay == 60:
            self.giay = 0
            self.phut += 1
            if self.phut == 60:
                self.phut = 0
                self.gio = (self.gio + 1) % 24

    def inThoiGian(self):
        return f"{self.gio:02d}:{self.phut:02d}:{self.giay:02d}"

g = int(input("Nhập giờ (0-23): "))
p = int(input("Nhập phút (0-59): "))
s = int(input("Nhập giây (0-59): "))
k = int(input("Nhập số giây cộng thêm k: "))

t = Time(g, p, s)
for _ in range(k):
    t.nextSecond()
print(t.inThoiGian())
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test qua nửa đêm (23:59:59 + 1s)',
        stdin: '23\n59\n59\n1\n',
        expected: '00:00:00'
      },
      {
        name: 'Test cộng 65 giây',
        stdin: '10\n59\n5\n65\n',
        expected: '11:00:10'
      }
    ]
  },
  {
    id: 'c4-dau-truong-huyen-thoai',
    order: 25,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'oop_bai2_dautruong.py',
    title: 'OOP: Đấu trường huyền thoại',
    source: 'Tuần 12 · Ôn tập OOP · Bài 2',
    ioType: 'stdio',
    uxNote: 'Thêm Text Input rõ ràng cho tên và chỉ số máu/công/thủ của 2 nhân vật.',
    description: `
      <p>Xây dựng lớp <code>NhanVat(ten, mau, cong, thu)</code> với các phương thức:</p>
      <ul>
        <li><code>con_song()</code>: trả về <code>True</code> nếu <code>mau &gt; 0</code>.</li>
        <li><code>nhan_sat_thuong(st)</code>: trừ máu, nếu âm đặt về <code>0</code>.</li>
        <li><code>tan_cong(doi_thu)</code>: gây sát thương <code>max(1, self.cong - doi_thu.thu)</code> và trả về sát thương đã gây.</li>
      </ul>
      <p>Hai nhân vật thay phiên đánh (nhân vật 1 đánh trước). Mỗi lượt in:<br/><code>&lt;Tên_đánh&gt; tan cong &lt;Tên_bị_đánh&gt;: -&lt;ST&gt; HP, con &lt;Máu&gt; HP</code>.<br/>Dòng cuối: <code>Nguoi chien thang: &lt;Tên&gt; (con &lt;Máu&gt; HP)</code>.</p>
    `,
    walkthrough: [
      '<strong>Bước 1 (Thiết kế lớp):</strong> Viết đủ 3 phương thức theo đúng yêu cầu đề bài; nhớ chặn máu không âm bằng <code>max(0, self.mau - st)</code>.',
      '<strong>Bước 2 (Vòng lặp trận đấu):</strong> Dùng <code>attacker, defender = nv1, nv2</code>. Sau mỗi lượt gọi <code>st = attacker.tan_cong(defender)</code> và in kết quả.',
      '<strong>Bước 3 (Đổi lượt):</strong> Nếu đối thủ còn sống thì hoán đổi <code>attacker, defender = defender, attacker</code>; hết máu thì dừng và in người thắng.'
    ],
    hint: 'Hoán đổi 2 biến trong Python cực gọn: <code>a, b = b, a</code>.',
    starter: `class NhanVat:
    def __init__(self, ten, mau, cong, thu):
        self.ten = ten
        self.mau = mau
        self.cong = cong
        self.thu = thu

    def con_song(self):
        return self.mau > 0

    def nhan_sat_thuong(self, st):
        # TODO
        pass

    def tan_cong(self, doi_thu):
        # TODO
        return 0

t1 = input("Nhập tên nhân vật 1: ").strip()
m1, c1, th1 = map(int, input("Nhập máu, công, thủ NV1: ").split())
t2 = input("Nhập tên nhân vật 2: ").strip()
m2, c2, th2 = map(int, input("Nhập máu, công, thủ NV2: ").split())

nv1 = NhanVat(t1, m1, c1, th1)
nv2 = NhanVat(t2, m2, c2, th2)
# TODO: Mô phỏng trận đấu theo lượt
`,
    solution: `class NhanVat:
    def __init__(self, ten, mau, cong, thu):
        self.ten = ten
        self.mau = mau
        self.cong = cong
        self.thu = thu

    def con_song(self):
        return self.mau > 0

    def nhan_sat_thuong(self, st):
        self.mau = max(0, self.mau - st)

    def tan_cong(self, doi_thu):
        st = max(1, self.cong - doi_thu.thu)
        doi_thu.nhan_sat_thuong(st)
        return st

t1 = input("Nhập tên nhân vật 1: ").strip()
m1, c1, th1 = map(int, input("Nhập máu, công, thủ NV1: ").split())
t2 = input("Nhập tên nhân vật 2: ").strip()
m2, c2, th2 = map(int, input("Nhập máu, công, thủ NV2: ").split())

nv1 = NhanVat(t1, m1, c1, th1)
nv2 = NhanVat(t2, m2, c2, th2)

a, b = nv1, nv2
while nv1.con_song() and nv2.con_song():
    st = a.tan_cong(b)
    print(f"{a.ten} tan cong {b.ten}: -{st} HP, con {b.mau} HP")
    if b.con_song():
        a, b = b, a

thang = nv1 if nv1.con_song() else nv2
print(f"Nguoi chien thang: {thang.ten} (con {thang.mau} HP)")
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test mẫu Ôn tập OOP',
        stdin: 'Hiep Si Rong\n100 30 10\nPhu Thuy Bong Dem\n80 25 5\n',
        expected: 'Hiep Si Rong tan cong Phu Thuy Bong Dem: -25 HP, con 55 HP\nPhu Thuy Bong Dem tan cong Hiep Si Rong: -15 HP, con 85 HP\nHiep Si Rong tan cong Phu Thuy Bong Dem: -25 HP, con 30 HP\nPhu Thuy Bong Dem tan cong Hiep Si Rong: -15 HP, con 70 HP\nHiep Si Rong tan cong Phu Thuy Bong Dem: -25 HP, con 5 HP\nPhu Thuy Bong Dem tan cong Hiep Si Rong: -15 HP, con 55 HP\nHiep Si Rong tan cong Phu Thuy Bong Dem: -25 HP, con 0 HP\nNguoi chien thang: Hiep Si Rong (con 55 HP)'
      }
    ]
  },
  {
    id: 'c4-point-circle',
    order: 26,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'bt10_5_circle.py',
    title: 'OOP Kế thừa: Point → Circle',
    source: 'Chương 10 (Lecture10) · BT 10-5',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập tâm x, y và bán kính r hình tròn ...")</code> rõ ràng cho từng hình tròn.',
    description: `
      <p>Xây dựng lớp <code>Point(x, y)</code> có phương thức tính khoảng cách <code>khoang_cach(other)</code>, và lớp <code>Circle(Point)</code> thêm bán kính <code>r</code> cùng các phương thức <code>chu_vi()</code>, <code>dien_tich()</code>, <code>vi_tri(other)</code> (<code>TRUNG NHAU</code> / <code>NAM NGOAI</code> / <code>TIEP XUC NGOAI</code> / <code>GIAO NHAU</code> / <code>CHUA NHAU</code>).</p>
      <p>Nhập <strong>3 hình tròn</strong> (mỗi hình 1 dòng gồm <code>x y r</code>). In ra:</p>
      <ol>
        <li>Vị trí tương đối giữa hình tròn 1 và hình tròn 2</li>
        <li>3 hình tròn sắp xếp tăng dần theo diện tích: <code>Circle(x, y, r) - S=...</code> (làm tròn 2 chữ số)</li>
        <li>Tổng chu vi của 3 hình tròn (làm tròn 2 chữ số)</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Kế thừa):</strong> Trong <code>Circle.__init__(self, x, y, r)</code> gọi <code>super().__init__(x, y)</code>.',
      '<strong>Bước 2 (Vị trí tương đối):</strong> So sánh khoảng cách tâm <code>d = self.khoang_cach(other)</code> với <code>r1 + r2</code> và <code>|r1 - r2|</code>.',
      '<strong>Bước 3 (Sắp xếp & tổng):</strong> Dùng <code>sorted(ds, key=lambda c: c.dien_tich())</code> và <code>sum(c.chu_vi() for c in ds)</code>.'
    ],
    hint: 'Ghi đè <code>__str__</code> trong <code>Circle</code> để in đẹp dạng <code>f"Circle({self.x:g}, {self.y:g}, {self.r:g}) - S={self.dien_tich():.2f}"</code>.',
    starter: `import math

class Point:
    def __init__(self, x=0.0, y=0.0):
        self.x = x
        self.y = y

    def khoang_cach(self, other):
        return math.hypot(self.x - other.x, self.y - other.y)

class Circle(Point):
    def __init__(self, x=0.0, y=0.0, r=1.0):
        super().__init__(x, y)
        self.r = r

    def chu_vi(self):
        return 2 * math.pi * self.r

    def dien_tich(self):
        return math.pi * self.r * self.r

    def vi_tri(self, other):
        # TODO
        return "GIAO NHAU"

ds = []
for i in range(3):
    x, y, r = map(float, input(f"Nhập x y r hình tròn {i + 1}: ").split())
    ds.append(Circle(x, y, r))

# TODO: In vị trí tương đối (1, 2), sắp xếp theo diện tích và tổng chu vi
`,
    solution: `import math

class Point:
    def __init__(self, x=0.0, y=0.0):
        self.x = x
        self.y = y

    def khoang_cach(self, other):
        return math.hypot(self.x - other.x, self.y - other.y)

class Circle(Point):
    def __init__(self, x=0.0, y=0.0, r=1.0):
        super().__init__(x, y)
        self.r = r

    def chu_vi(self):
        return 2 * math.pi * self.r

    def dien_tich(self):
        return math.pi * self.r * self.r

    def vi_tri(self, other):
        d = self.khoang_cach(other)
        if abs(d) < 1e-9 and abs(self.r - other.r) < 1e-9:
            return "TRUNG NHAU"
        if d > self.r + other.r + 1e-9:
            return "NAM NGOAI"
        if abs(d - (self.r + other.r)) <= 1e-9:
            return "TIEP XUC NGOAI"
        if d < abs(self.r - other.r) - 1e-9:
            return "CHUA NHAU"
        return "GIAO NHAU"

    def __str__(self):
        return f"Circle({self.x:g}, {self.y:g}, {self.r:g}) - S={self.dien_tich():.2f}"

ds = []
for i in range(3):
    x, y, r = map(float, input(f"Nhập x y r hình tròn {i + 1}: ").split())
    ds.append(Circle(x, y, r))

print(ds[0].vi_tri(ds[1]))
for c in sorted(ds, key=lambda c: c.dien_tich()):
    print(c)
print(f"Tong chu vi: {sum(c.chu_vi() for c in ds):.2f}")
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test 2 hình tròn nằm ngoài nhau',
        stdin: '0 0 2\n10 0 3\n1 1 1\n',
        expected: 'NAM NGOAI\nCircle(1, 1, 1) - S=3.14\nCircle(0, 0, 2) - S=12.57\nCircle(10, 0, 3) - S=28.27\nTong chu vi: 37.70'
      },
      {
        name: 'Test 2 hình tròn tiếp xúc ngoài',
        stdin: '0 0 2\n5 0 3\n0 0 1\n',
        expected: 'TIEP XUC NGOAI\nCircle(0, 0, 1) - S=3.14\nCircle(0, 0, 2) - S=12.57\nCircle(5, 0, 3) - S=28.27\nTong chu vi: 37.70'
      }
    ]
  },
  {
    id: 'c4-student-ke-thua',
    order: 27,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'bt10_2_student.py',
    title: 'OOP Kế thừa: Person → Student',
    source: 'Chương 10 (Lecture10) · BT 10-2',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập...")</code> rõ ràng cho thông tin sinh viên và điểm giữa kì / cuối kì.',
    description: `
      <p>Xây dựng lớp <code>Person(cccd, ho_ten)</code> và lớp <code>Student(Person)</code> thêm thuộc tính <code>ma_sv</code>, <code>diem_gk</code>, <code>diem_ck</code>.</p>
      <p>Phương thức <code>diem_tb()</code> tính theo công thức cuối kì hệ số 2: <code>(diem_gk + 2 * diem_ck) / 3</code>.</p>
      <p>Nhập <strong>3 sinh viên</strong> (mỗi SV 5 dòng: CCCD, họ tên, mã SV, điểm GK, điểm CK). In danh sách sắp xếp <strong>giảm dần</strong> theo điểm TB dạng: <code>&lt;Mã SV&gt; | &lt;Họ tên&gt; | &lt;ĐTB làm tròn 2 chữ số&gt;</code>.</p>
    `,
    walkthrough: [
      '<strong>Bước 1 (Kế thừa):</strong> Trong <code>Student.__init__</code> gọi <code>super().__init__(cccd, ho_ten)</code>.',
      '<strong>Bước 2 (Tính ĐTB):</strong> Viết phương thức <code>diem_tb(self)</code> trả về <code>(self.diem_gk + 2 * self.diem_ck) / 3</code>.',
      '<strong>Bước 3 (Sắp xếp):</strong> <code>sorted(ds, key=lambda s: -s.diem_tb())</code> để xếp từ cao xuống thấp.'
    ],
    hint: 'Khi thi gặp bài kế thừa, luôn viết <code>__str__</code> để vòng lặp in kết quả sạch sẽ chỉ với <code>print(sv)</code>.',
    starter: `class Person:
    def __init__(self, cccd, ho_ten):
        self.cccd = cccd
        self.ho_ten = ho_ten

class Student(Person):
    def __init__(self, cccd, ho_ten, ma_sv, diem_gk, diem_ck):
        super().__init__(cccd, ho_ten)
        self.ma_sv = ma_sv
        self.diem_gk = diem_gk
        self.diem_ck = diem_ck

    def diem_tb(self):
        # TODO
        return 0.0

ds = []
for i in range(3):
    cccd = input(f"Nhập CCCD SV {i + 1}: ").strip()
    ho_ten = input("Nhập họ tên: ").strip()
    ma_sv = input("Nhập mã SV: ").strip()
    gk = float(input("Nhập điểm giữa kì: "))
    ck = float(input("Nhập điểm cuối kì: "))
    ds.append(Student(cccd, ho_ten, ma_sv, gk, ck))

# TODO: Sắp xếp giảm dần theo điểm TB và in ra màn hình
`,
    solution: `class Person:
    def __init__(self, cccd, ho_ten):
        self.cccd = cccd
        self.ho_ten = ho_ten

class Student(Person):
    def __init__(self, cccd, ho_ten, ma_sv, diem_gk, diem_ck):
        super().__init__(cccd, ho_ten)
        self.ma_sv = ma_sv
        self.diem_gk = diem_gk
        self.diem_ck = diem_ck

    def diem_tb(self):
        return (self.diem_gk + 2 * self.diem_ck) / 3

    def __str__(self):
        return f"{self.ma_sv} | {self.ho_ten} | {self.diem_tb():.2f}"

ds = []
for i in range(3):
    cccd = input(f"Nhập CCCD SV {i + 1}: ").strip()
    ho_ten = input("Nhập họ tên: ").strip()
    ma_sv = input("Nhập mã SV: ").strip()
    gk = float(input("Nhập điểm giữa kì: "))
    ck = float(input("Nhập điểm cuối kì: "))
    ds.append(Student(cccd, ho_ten, ma_sv, gk, ck))

for sv in sorted(ds, key=lambda s: -s.diem_tb()):
    print(sv)
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test 3 sinh viên',
        stdin: '001\nAn\nSV01\n7\n8\n002\nBinh\nSV02\n9\n9\n003\nChi\nSV03\n6\n7.5\n',
        expected: 'SV02 | Binh | 9.00\nSV01 | An | 7.67\nSV03 | Chi | 7.00'
      }
    ]
  },
  {
    id: 'c4-phan-so-oop',
    order: 28,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'bt10_3_phanso.py',
    title: 'OOP Nạp chồng toán tử: Phân số',
    source: 'Chương 10 (Lecture10) · BT 10-3',
    ioType: 'stdio',
    uxNote: 'Dùng <code>input("Nhập tử và mẫu phân số ...")</code> rõ ràng cho 3 phân số <code>p1, p2, p3</code>.',
    description: `
      <p>Xây dựng lớp <code>PhanSo(tu, mau)</code> tự động rút gọn bằng <code>math.gcd</code> (mẫu luôn dương) và nạp chồng các toán tử <code>+</code>, <code>-</code>, <code>*</code>, <code>&lt;</code>, <code>__str__</code> (dạng <code>tu/mau</code>).</p>
      <p>Nhập 3 phân số <code>p1, p2, p3</code> (mỗi dòng <code>tu mau</code>). In ra 3 dòng:</p>
      <ol>
        <li><code>p1 + p2</code></li>
        <li><code>p1 - p3</code></li>
        <li>3 phân số sắp xếp <strong>tăng dần</strong> cách nhau 1 dấu cách</li>
      </ol>
    `,
    walkthrough: [
      '<strong>Bước 1 (Rút gọn):</strong> Trong <code>__init__</code>, nếu <code>mau &lt; 0</code> đổi dấu cả tử và mẫu, rồi chia cả hai cho <code>math.gcd(abs(tu), mau)</code>.',
      '<strong>Bước 2 (Nạp chồng toán tử):</strong> <code>__add__</code> trả về <code>PhanSo(self.tu * o.mau + o.tu * self.mau, self.mau * o.mau)</code>.',
      '<strong>Bước 3 (So sánh để sắp xếp):</strong> <code>__lt__</code> dùng nhân chéo <code>self.tu * o.mau &lt; o.tu * self.mau</code> — chính xác tuyệt đối, không sai số số thực!'
    ],
    hint: 'Nhờ nạp chồng <code>__lt__</code>, bạn có thể gọi trực tiếp <code>sorted([p1, p2, p3])</code> cực gọn!',
    starter: `import math

class PhanSo:
    def __init__(self, tu, mau):
        if mau < 0:
            tu, mau = -tu, -mau
        g = math.gcd(abs(tu), mau)
        self.tu = tu // g
        self.mau = mau // g

    def __add__(self, o):
        # TODO
        return PhanSo(0, 1)

    def __sub__(self, o):
        # TODO
        return PhanSo(0, 1)

    def __lt__(self, o):
        return self.tu * o.mau < o.tu * self.mau

    def __str__(self):
        return f"{self.tu}/{self.mau}"

p1 = PhanSo(*map(int, input("Nhập tử mẫu p1: ").split()))
p2 = PhanSo(*map(int, input("Nhập tử mẫu p2: ").split()))
p3 = PhanSo(*map(int, input("Nhập tử mẫu p3: ").split()))

print(p1 + p2)
print(p1 - p3)
print(" ".join(map(str, sorted([p1, p2, p3]))))
`,
    solution: `import math

class PhanSo:
    def __init__(self, tu, mau):
        if mau < 0:
            tu, mau = -tu, -mau
        g = math.gcd(abs(tu), mau)
        self.tu = tu // g
        self.mau = mau // g

    def __add__(self, o):
        return PhanSo(self.tu * o.mau + o.tu * self.mau, self.mau * o.mau)

    def __sub__(self, o):
        return PhanSo(self.tu * o.mau - o.tu * self.mau, self.mau * o.mau)

    def __lt__(self, o):
        return self.tu * o.mau < o.tu * self.mau

    def __str__(self):
        return f"{self.tu}/{self.mau}"

p1 = PhanSo(*map(int, input("Nhập tử mẫu p1: ").split()))
p2 = PhanSo(*map(int, input("Nhập tử mẫu p2: ").split()))
p3 = PhanSo(*map(int, input("Nhập tử mẫu p3: ").split()))

print(p1 + p2)
print(p1 - p3)
print(" ".join(map(str, sorted([p1, p2, p3]))))
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test cộng trừ và sắp xếp 3 phân số',
        stdin: '1 2\n1 3\n3 4\n',
        expected: '5/6\n-1/4\n1/3 1/2 3/4'
      },
      {
        name: 'Test phân số âm & rút gọn',
        stdin: '2 4\n-1 2\n1 4\n',
        expected: '0/1\n1/4\n-1/2 1/4 1/2'
      }
    ]
  },
  {
    id: 'c4-nguoi-xuat-sac',
    order: 29,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'bai3_xuatsac.py',
    title: 'OOP Kế thừa & Đa hình: Người xuất sắc',
    source: 'Tuần 12 · Ôn tập OOP · Bài 3 (2.5 điểm)',
    ioType: 'stdio',
    uxNote: 'Mỗi lệnh <code>input(...)</code> đều cần chuỗi hướng dẫn rõ ràng (theo yêu cầu BTVN Tuần 12 của giảng viên).',
    description: `
      <p>Thiết kế các lớp kế thừa và đa hình:</p>
      <ul>
        <li><code>Person(ten, tuoi)</code></li>
        <li><code>Student(Person)</code>: thêm <code>diem_tb</code>, phương thức <code>la_xuat_sac()</code> trả về <code>True</code> nếu <code>diem_tb &gt; 9.5</code>.</li>
        <li><code>Professor(Person)</code>: thêm <code>so_bai_bao</code>, phương thức <code>la_xuat_sac()</code> trả về <code>True</code> nếu <code>so_bai_bao &gt;= 100</code>.</li>
      </ul>
      <p>Lưu cả sinh viên và giáo sư trong cùng 1 danh sách <code>n</code> người. Duyệt danh sách và gọi <code>la_xuat_sac()</code> không dùng <code>isinstance</code>.</p>
      <p>In số lượng người xuất sắc <code>k</code> và từng dòng <code>SV | Tên | Tuổi | Điểm</code> hoặc <code>GS | Tên | Tuổi | Số bài</code>. Nếu <code>k == 0</code> in <code>Khong co nguoi xuat sac</code>.</p>
    `,
    hint: 'Ghi đè <code>__str__</code> hoặc <code>thong_tin()</code> ở từng lớp con để vòng lặp in ra cực gọn và đúng tinh thần đa hình!',
    starter: `class Person:
    def __init__(self, ten="", tuoi=0):
        self.ten = ten
        self.tuoi = tuoi

class Student(Person):
    def __init__(self, ten="", tuoi=0, diem_tb=0.0):
        super().__init__(ten, tuoi)
        self.diem_tb = diem_tb

    def la_xuat_sac(self):
        return self.diem_tb > 9.5

class Professor(Person):
    def __init__(self, ten="", tuoi=0, so_bai_bao=0):
        super().__init__(ten, tuoi)
        self.so_bai_bao = so_bai_bao

    def la_xuat_sac(self):
        return self.so_bai_bao >= 100

n = int(input("Nhập số lượng người: "))
ds = []
# TODO: Nhập n đối tượng, lọc bằng la_xuat_sac() và in kết quả
`,
    solution: `class Person:
    def __init__(self, ten="", tuoi=0):
        self.ten = ten
        self.tuoi = tuoi

class Student(Person):
    def __init__(self, ten="", tuoi=0, diem_tb=0.0):
        super().__init__(ten, tuoi)
        self.diem_tb = diem_tb

    def la_xuat_sac(self):
        return self.diem_tb > 9.5

    def __str__(self):
        return f"SV | {self.ten} | {self.tuoi} | {self.diem_tb}"

class Professor(Person):
    def __init__(self, ten="", tuoi=0, so_bai_bao=0):
        super().__init__(ten, tuoi)
        self.so_bai_bao = so_bai_bao

    def la_xuat_sac(self):
        return self.so_bai_bao >= 100

    def __str__(self):
        return f"GS | {self.ten} | {self.tuoi} | {self.so_bai_bao}"

n = int(input("Nhập số lượng người: "))
ds = []
for i in range(n):
    loai = input(f"Nhập loại người {i + 1} (SV/GS): ").strip().upper()
    ten = " ".join(input("Nhập họ tên: ").split())
    tuoi = int(input("Nhập tuổi: "))
    if loai == "SV":
        diem = float(input("Nhập điểm trung bình: "))
        ds.append(Student(ten, tuoi, diem))
    else:
        bb = int(input("Nhập số bài báo: "))
        ds.append(Professor(ten, tuoi, bb))

xs = [p for p in ds if p.la_xuat_sac()]
if not xs:
    print("Khong co nguoi xuat sac")
else:
    print(len(xs))
    for p in xs:
        print(p)
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test mẫu 1 (có 3 người xuất sắc)',
        stdin: '5\nSV\nNguyen Van An\n20\n9.7\nGS\nTran Thi Binh\n52\n120\nSV\nLe Minh Chau\n21\n9.5\nGS\nPham Quoc Dung\n45\n99\nGS\nHoang Van Em\n60\n100\n',
        expected: '3\nSV | Nguyen Van An | 20 | 9.7\nGS | Tran Thi Binh | 52 | 120\nGS | Hoang Van Em | 60 | 100'
      },
      {
        name: 'Test mẫu 2 (không ai xuất sắc)',
        stdin: '2\nSV\nDo Thi Hoa\n19\n8.4\nGS\nVu Van Nam\n38\n57\n',
        expected: 'Khong co nguoi xuat sac'
      }
    ]
  },
  {
    id: 'c4-vehicle-sieu-xe',
    order: 30,
    level: 4,
    levelName: 'OOP',
    points: 2.5,
    fileName: 'bai4_vehicle.py',
    title: 'OOP Kế thừa: Siêu xe VEHICLE / MOTOR / CAR',
    source: 'Đề thi thử cuối kì · Bài 4 (2.5 điểm)',
    ioType: 'stdio',
    uxNote: 'Mọi lệnh <code>input(...)</code> đều có mô tả rõ ràng. Dùng đúng tính kế thừa từ lớp <code>VEHICLE</code>.',
    description: `
      <p>Thiết kế chương trình quản lý phương tiện giao thông theo mẫu <strong>Đề thi thử cuối kì</strong>:</p>
      <ul>
        <li>Lớp cha <code>VEHICLE</code>: <code>nhan_hieu</code>, <code>gia_thanh</code>.</li>
        <li>Lớp <code>MOTOR(VEHICLE)</code>: thêm <code>xilanh</code> (dung tích xi-lanh). Là siêu xe nếu <code>xilanh &gt;= 250</code> <strong>và</strong> <code>gia_thanh &gt;= 20000</code>.</li>
        <li>Lớp <code>CAR(VEHICLE)</code>: thêm <code>tang_toc</code> (giây tăng tốc lên 100km/h). Là siêu xe nếu <code>tang_toc &lt;= 5</code> <strong>và</strong> <code>gia_thanh &gt;= 200000</code>.</li>
      </ul>
      <p>Nhập <code>n</code> phương tiện (mỗi xe 4 dòng: loại <code>MOTOR</code>/<code>CAR</code>, nhãn hiệu, giá thành, thông số riêng). In ra số lượng siêu xe và thông tin từng siêu xe theo định dạng <code>&lt;LOAI&gt; | &lt;Nhãn hiệu&gt; | &lt;Giá&gt; | &lt;Thông số&gt;</code>. Nếu không có, in <code>Khong co sieu xe</code>.</p>
    `,
    hint: 'Khung code giống hệt Bài 3 Tuần 12! Đổi tên lớp sang <code>VEHICLE</code>, <code>MOTOR</code>, <code>CAR</code> và hàm kiểm tra sang <code>la_sieu_xe()</code> là ăn trọn 2.5 điểm cuối kì.',
    starter: `class VEHICLE:
    def __init__(self, nhan_hieu="", gia_thanh=0.0):
        self.nhan_hieu = nhan_hieu
        self.gia_thanh = gia_thanh

class MOTOR(VEHICLE):
    def __init__(self, nhan_hieu="", gia_thanh=0.0, xilanh=0):
        super().__init__(nhan_hieu, gia_thanh)
        self.xilanh = xilanh

    def la_sieu_xe(self):
        # TODO
        return False

class CAR(VEHICLE):
    def __init__(self, nhan_hieu="", gia_thanh=0.0, tang_toc=0.0):
        super().__init__(nhan_hieu, gia_thanh)
        self.tang_toc = tang_toc

    def la_sieu_xe(self):
        # TODO
        return False

n = int(input("Nhập số lượng phương tiện: "))
# TODO: Nhập danh sách phương tiện và in các siêu xe
`,
    solution: `class VEHICLE:
    def __init__(self, nhan_hieu="", gia_thanh=0.0):
        self.nhan_hieu = nhan_hieu
        self.gia_thanh = gia_thanh

class MOTOR(VEHICLE):
    def __init__(self, nhan_hieu="", gia_thanh=0.0, xilanh=0):
        super().__init__(nhan_hieu, gia_thanh)
        self.xilanh = xilanh

    def la_sieu_xe(self):
        return self.xilanh >= 250 and self.gia_thanh >= 20000

    def __str__(self):
        return f"MOTOR | {self.nhan_hieu} | {self.gia_thanh:g} | {self.xilanh}"

class CAR(VEHICLE):
    def __init__(self, nhan_hieu="", gia_thanh=0.0, tang_toc=0.0):
        super().__init__(nhan_hieu, gia_thanh)
        self.tang_toc = tang_toc

    def la_sieu_xe(self):
        return self.tang_toc <= 5 and self.gia_thanh >= 200000

    def __str__(self):
        return f"CAR | {self.nhan_hieu} | {self.gia_thanh:g} | {self.tang_toc:g}"

n = int(input("Nhập số lượng phương tiện: "))
ds = []
for i in range(n):
    loai = input(f"Nhập loại xe {i + 1} (MOTOR/CAR): ").strip().upper()
    nhan = input("Nhập nhãn hiệu: ").strip()
    gia = float(input("Nhập giá thành: "))
    if loai == "MOTOR":
        xl = int(input("Nhập dung tích xilanh: "))
        ds.append(MOTOR(nhan, gia, xl))
    else:
        tt = float(input("Nhập thời gian tăng tốc lên 100km/h: "))
        ds.append(CAR(nhan, gia, tt))

sieu_xe = [v for v in ds if v.la_sieu_xe()]
if not sieu_xe:
    print("Khong co sieu xe")
else:
    print(len(sieu_xe))
    for v in sieu_xe:
        print(v)
`,
    requireInputPrompt: true,
    matchMode: 'lines_strip',
    tests: [
      {
        name: 'Test hỗn hợp MOTOR & CAR',
        stdin: '4\nMOTOR\nDucati Panigale\n25000\n1103\nMOTOR\nWave Alpha\n18000\n110\nCAR\nFerrari F8\n300000\n2.9\nCAR\nToyota Vios\n25000\n11\n',
        expected: '2\nMOTOR | Ducati Panigale | 25000 | 1103\nCAR | Ferrari F8 | 300000 | 2.9'
      },
      {
        name: 'Test không có siêu xe',
        stdin: '2\nMOTOR\nSH 150\n30000\n150\nCAR\nMazda 3\n210000\n8.5\n',
        expected: 'Khong co sieu xe'
      }
    ]
  }
];
