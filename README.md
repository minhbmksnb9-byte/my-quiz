### 3. Bộ Prompt chuyển dữ liệu thô

Sử dụng các prompt dưới đây để chuyển dữ liệu từ vựng hoặc đề trắc nghiệm thô thành JSON chuẩn, phục vụ cho việc nạp dữ liệu vào hệ thống.

#### Prompt 1: Chuyển kho dữ liệu thô thành JSON

**Mục đích:** Chuyển dữ liệu từ vựng/câu hỏi thô thành JSON chuẩn để nạp vào Bước 1.

**Prompt:**

```text
Hãy chuyển toàn bộ dữ liệu từ vựng/câu hỏi thô dưới đây thành một mảng JSON hợp lệ.

Yêu cầu đầu ra:
- Chỉ xuất ra JSON thuần.
- Không giải thích.
- Không bọc trong Markdown.
- Tuân thủ chính xác cấu trúc sau:

[
  {
    "term": "cụm từ / thuật ngữ tiếng Anh",
    "detail": "định nghĩa | nghĩa tiếng Việt | câu ví dụ có chỗ trống | câu dịch tiếng Việt"
  }
]

Các yêu cầu bắt buộc:
1. Giữ nguyên chính xác từng ký tự, dấu câu và nội dung gốc.
2. Không tự ý sửa lỗi chính tả.
3. Không tự ý dịch lại hoặc diễn giải nội dung.
4. Giữ nguyên các dấu gạch dưới (______) trong câu ví dụ.
5. Đảm bảo JSON hợp lệ, đúng cú pháp và có thể sử dụng trực tiếp.

Dữ liệu thô:

[DÁN DỮ LIỆU KHO CỦA BẠN VÀO ĐÂY]
```

#### Prompt 2: Chuyển đề trắc nghiệm thô thành JSON

**Mục đích:** Chuyển đề trắc nghiệm thành JSON chuẩn để nạp vào Bước 2.

**Prompt:**

```text
Hãy chuyển toàn bộ đề trắc nghiệm dưới đây thành một mảng JSON hợp lệ.

Yêu cầu đầu ra:
- Chỉ xuất ra JSON thuần.
- Không giải thích.
- Không bọc trong Markdown.
- Tuân thủ chính xác cấu trúc sau:

[
  {
    "stem": "nội dung câu hỏi",
    "options": [
      "lựa chọn A",
      "lựa chọn B",
      "lựa chọn C",
      "lựa chọn D"
    ]
  }
]

Các yêu cầu bắt buộc:
1. Giữ nguyên thứ tự các câu hỏi.
2. Giữ đúng thứ tự 4 đáp án A, B, C, D.
3. Loại bỏ các phần chữ thừa ở đầu câu hỏi hoặc đáp án, ví dụ:
   - "Chọn đáp án đúng"
   - "Câu 1:"
   - "A."
   - "B."
   - "C."
   - "D."
4. Giữ nguyên toàn bộ nội dung, dấu câu và dấu "|" của câu hỏi/đáp án.
5. Không tự ý sửa đổi, rút gọn hoặc diễn giải nội dung.
6. Đảm bảo mỗi câu hỏi có đủ 4 đáp án.
7. Đảm bảo JSON hợp lệ, đúng cú pháp và có thể sử dụng trực tiếp.

Dữ liệu đề thi:

[DÁN ĐỀ TRẮC NGHIỆM CỦA BẠN VÀO ĐÂY]
```
