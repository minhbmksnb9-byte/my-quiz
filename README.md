#### Prompt 1: Chuyển Kho dữ liệu thô 
```
→
```

 JSON chuẩn nạp vào Bước 1

> Hãy chuyển toàn bộ dữ liệu từ vựng/câu hỏi thô dưới đây thành một mảng JSON hợp lệ (chỉ xuất ra JSON thuần, không giải thích, không bọc markdown) theo đúng cấu trúc:
>
> JSON
> ```json
> [
>   {
>     "term": "cụm từ / thuật ngữ tiếng Anh",
>     "detail": "định nghĩa | nghĩa tiếng Việt | câu ví dụ có chỗ trống | câu dịch tiếng Việt"
>   }
> ]
> ```
>
> Yêu cầu: Giữ nguyên từng ký tự, dấu gạch dưới và câu chữ gốc, không tự ý sửa hay dịch lại.
> Dữ liệu thô:
> [DÁN DỮ LIỆU KHO CỦA BẠN VÀO ĐÂY]

#### Prompt 2: Chuyển Đề trắc nghiệm thô 
```
→
```

 JSON chuẩn nạp vào Bước 2

> Hãy chuyển toàn bộ đề trắc nghiệm dưới đây thành một mảng JSON hợp lệ (chỉ xuất ra JSON thuần, không giải thích, không bọc markdown) theo đúng cấu trúc:
>
> JSON
> ```json
> [
>   {
>     "stem": "nội dung câu hỏi",
>     "options": [
>       "lựa chọn A",
>       "lựa chọn B",
>       "lựa chọn C",
>       "lựa chọn D"
>     ]
>   }
> ]
> ```
>
> Yêu cầu:
>
> - Giữ nguyên thứ tự các câu và đúng thứ tự 4 đáp án A, B, C, D.
> - Bỏ các chữ thừa như "Chọn đáp án đúng", "Câu 1:", "A.", "B.", "C.", "D." ở đầu đáp án.
> - Giữ nguyên toàn bộ phần chữ và dấu | của câu hỏi/đáp án.
>   Dữ liệu đề thi:
>   [DÁN ĐỀ TRẮC NGHIỆM CỦA BẠN VÀO ĐÂY]
