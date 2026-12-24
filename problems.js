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
    id: 'c1-kim-cuong',
    order: 2,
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
    order: 3,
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
    order: 4,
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
    order: 5,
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
    order: 6,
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
    id: 'c2-so-nguyen-ki-bi',
    order: 7,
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
    id: 'c2-numbers-coprime',
    order: 8,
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
    order: 9,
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
    order: 10,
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
    id: 'c3-tong-ket-marathon',
    order: 11,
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
    order: 12,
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
    id: 'c4-nguoi-xuat-sac',
    order: 13,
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
    order: 14,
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
