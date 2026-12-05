import type { Lesson } from '../types';

export const sqlLessons: Lesson[] = [
  {
    id: 'sql-full-course-masterclass',
    trackId: 'sql',
    moduleId: 'sql-indexing',
    title:
      'SQL Toàn tập (4h): Từ Thiết kế Bảng, Truy vấn, JOIN, CTE, Window Functions đến Production',
    sidebarTitle: 'SQL Toàn tập (4h)',
    subtitle:
      'Tổng hợp trọn vẹn 14 học phần từ khóa học SQL Full Course in 4 Hours (Cloud X Berry): nắm vững bản chất kiểu dữ liệu tài chính, thứ tự thực thi câu lệnh SQL, JOINs & Anti-Join, bẫy NULL trong NOT IN, Window Functions, chuẩn hóa Schema và vận hành SQL an toàn trên Production.',
    durationMinutes: 45,
    level: 'Trung cấp',
    keyTakeaway:
      'Một bảng cơ sở dữ liệu là một bản cam kết dữ liệu ("A table is a promise"): luôn dùng NUMERIC cho tiền tệ, nắm rõ thứ tự chạy thực tế (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT), tránh bẫy NULL với NOT EXISTS, và dùng Window Functions (OVER / PARTITION BY) khi cần xếp hạng hoặc tính lũy kế mà không làm gộp mất dòng.',
    videoSource: {
      youtubeId: 'LdrFyNqmsZo',
      url: 'https://www.youtube.com/watch?v=LdrFyNqmsZo&t=8s',
      title: 'SQL Full Course in 4 Hours [FREE]',
      author: 'Cloud X Berry',
      durationLabel: '3 giờ 52 phút · 14 Modules',
      chapters: [
        {
          timeLabel: '02:59',
          startSeconds: 179,
          title: 'Module 1 & 2: SQL Landscape & Building Tables',
          summary: 'DBMS, Dialects, tại sao tiền tệ không dùng FLOAT, NULL & Constraints',
        },
        {
          timeLabel: '48:26',
          startSeconds: 2906,
          title: 'Module 3 & 4: SELECT, Thứ tự chạy & DML (UPSERT)',
          summary: 'Written order vs Run order, INSERT/UPDATE/DELETE, UPSERT & RETURNING',
        },
        {
          timeLabel: '1:23:55',
          startSeconds: 5035,
          title: 'Module 5 & 6: Functions, CASE WHEN & GROUP BY',
          summary: 'COALESCE, COUNT(*) vs COUNT(col), WHERE vs HAVING & Conditional Totals',
        },
        {
          timeLabel: '1:47:58',
          startSeconds: 6478,
          title: 'Module 7 & 8: Joins, Anti-Joins, Subqueries & CTEs',
          summary: 'INNER/LEFT/ANTI JOIN, ON vs WHERE, bẫy NULL trong NOT IN & Recursive CTE',
        },
        {
          timeLabel: '2:21:01',
          startSeconds: 8461,
          title: 'Module 9 & 10: Window Functions & Table Design',
          summary: 'OVER, PARTITION BY, ROW_NUMBER/DENSE_RANK, LAG/LEAD & Normalization',
        },
        {
          timeLabel: '2:55:00',
          startSeconds: 10500,
          title: 'Module 11–14: Indexes, Views, Security & Production SQL',
          summary: 'B-Tree, Keyset Pagination, SQL Injection, Connection Pool & Migrations',
        },
      ],
    },
    sections: [
      {
        id: 'sql-mod1-2-table-promise',
        title:
          'Module 1 & 2: "A Table Is a Promise" — Kiểu dữ liệu chuẩn xác, NULL & Ràng buộc toàn vẹn',
        paragraphs: [
          'Trong Module 1 & 2 (02:59 – 46:56), thông điệp quan trọng nhất của một kiến trúc sư dữ liệu là: "Một bảng dữ liệu là một lời cam kết" (A table is a promise). Nếu bạn chỉ validate dữ liệu ở tầng giao diện React hay API Spring Boot mà thả lỏng schema SQL, sớm muộn dữ liệu rác cũng sẽ lọt vào DB qua batch script, migration lỗi hoặc service khác.',
          'Quy tắc số 1 về kiểu dữ liệu số (28:44 — Why money is not a float): Tuyệt đối KHÔNG dùng kiểu dấu phẩy động (`FLOAT`, `REAL`, `DOUBLE PRECISION`) để lưu tiền tệ, giá sản phẩm hay số dư ví. Do biểu diễn nhị phân IEEE 754, phép tính `0.1 + 0.2` trong kiểu `FLOAT` cho ra `0.30000000000000004`. Hãy luôn dùng kiểu thập phân chính xác `NUMERIC(precision, scale)` (ví dụ `NUMERIC(12, 2)`) hoặc lưu số nguyên `BIGINT` theo đơn vị tiền nhỏ nhất (xu / đồng).',
          'Quy tắc về thời gian và giá trị rỗng (33:10 & 36:59): Luôn ưu tiên `TIMESTAMPTZ` (Timestamp with time zone — tự động quy chuẩn về UTC khi lưu) thay vì `TIMESTAMP` không múi giờ. Và hãy khắc cốt ghi tâm: `NULL` không phải số `0` hay chuỗi rỗng `""`, mà `NULL` có nghĩa là "Chưa biết / Không xác định" (Unknown). Mọi phép so sánh `= NULL` hay `<> NULL` đều trả về `UNKNOWN` chứ không phải `TRUE` hay `FALSE` — bắt buộc phải dùng `IS NULL` hoặc `IS NOT NULL`.',
        ],
        table: {
          headers: [
            'Bài toán lưu trữ',
            'Kiểu dữ liệu / Ràng buộc NÊN DÙNG (PostgreSQL)',
            'Bẫy thiết kế cần tránh trên Production',
          ],
          rows: [
            [
              'Tiền tệ, giá bán, số dư ví',
              'NUMERIC(12, 2) NOT NULL CHECK (price >= 0)',
              'Dùng FLOAT / DOUBLE gây lệch số lẻ khi đối soát tài chính',
            ],
            [
              'Thời điểm phát sinh giao dịch',
              'TIMESTAMPTZ NOT NULL DEFAULT NOW()',
              'Dùng TIMESTAMP không múi giờ hoặc lưu chuỗi VARCHAR làm sai lệch khi server đổi múi giờ',
            ],
            [
              'Khóa chính (Primary Key)',
              'BIGINT GENERATED ALWAYS AS IDENTITY hoặc UUIDv7',
              'Dùng INT 32-bit dễ tràn ngưỡng 2,1 tỷ dòng; hoặc UUIDv4 ngẫu nhiên gây phân mảnh trang lá B+Tree',
            ],
            [
              'Ràng buộc toàn vẹn nghiệp vụ',
              'NOT NULL, UNIQUE, CHECK, FOREIGN KEY',
              'Bỏ trống hoàn toàn Constraints trong DB và phó mặc 100% cho code ứng dụng',
            ],
          ],
        },
      },
      {
        id: 'sql-mod3-4-execution-order-dml',
        title:
          'Module 3 & 4: Thứ tự Viết vs Thứ tự Thực thi SQL & Thao tác Dữ liệu An toàn (UPSERT / RETURNING)',
        paragraphs: [
          'Tại sao bạn không thể dùng bí danh (alias) vừa đặt trong mệnh đề `SELECT` ở ngay trong mệnh đề `WHERE` của cùng câu truy vấn? Câu trả lời nằm ở mục 1:03:55 (Written order vs Run order): Thứ tự chúng ta gõ câu lệnh SQL khác hoàn toàn với thứ tự bộ máy cơ sở dữ liệu thực sự chạy câu lệnh đó!',
          'Khi sửa đổi dữ liệu trong Module 4 (1:08:54): luôn viết và chạy thử mệnh đề `SELECT ... WHERE` trước khi thay bằng `UPDATE` hoặc `DELETE` để tránh thảm họa "The missing WHERE" (1:13:45) xóa trắng toàn bộ bảng. Khi cần "thêm mới nếu chưa có, cập nhật nếu đã tồn tại", hãy dùng câu lệnh nguyên tử `INSERT ... ON CONFLICT DO UPDATE` (Upsert) kèm `RETURNING *` để lấy ngay dữ liệu vừa thay đổi trong 1 vòng mạng duy nhất.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Thứ tự Thực thi Thực tế (Logical Query Processing Order) của một câu lệnh SQL',
          caption: 'Bấm Next để xem 6 bước Engine xử lý dữ liệu bên dưới — giải thích vì sao WHERE chạy trước SELECT còn HAVING chạy sau GROUP BY.',
          steps: [
            {
              id: 'sql-ord-1-from',
              label: '1. FROM & JOIN',
              token: 'FROM orders JOIN customers',
              detail:
                'Database xác định các bảng nguồn, kết hợp chúng qua điều kiện ON của JOIN để tạo thành tập dữ liệu làm việc ban đầu.',
              metric: 'Chạy đầu tiên',
            },
            {
              id: 'sql-ord-2-where',
              label: '2. WHERE (Lọc từng dòng)',
              token: 'WHERE status = \'PAID\'',
              detail:
                'Loại bỏ ngay các dòng không thỏa mãn điều kiện trước khi gom nhóm. Tại bước này, hàm tổng hợp (SUM/COUNT) và Alias của SELECT chưa hề tồn tại!',
              metric: 'Trước GROUP BY',
            },
            {
              id: 'sql-ord-3-group',
              label: '3. GROUP BY (Gom nhóm)',
              token: 'GROUP BY customer_id',
              detail:
                'Gộp các dòng có cùng giá trị khóa phân nhóm lại thành từng cụm duy nhất để tính toán các hàm tổng hợp (COUNT, SUM, AVG).',
              metric: 'Gộp dòng',
            },
            {
              id: 'sql-ord-4-having',
              label: '4. HAVING (Lọc sau gom nhóm)',
              token: 'HAVING SUM(total) > 1000',
              detail:
                'Lọc trên kết quả của các nhóm đã gộp. Chỉ những nhóm thỏa điều kiện tổng hợp mới được giữ lại.',
              metric: 'Sau GROUP BY',
            },
            {
              id: 'sql-ord-5-select',
              label: '5. SELECT & DISTINCT',
              token: 'SELECT name, SUM(total) AS rev',
              detail:
                'Mãi tới bước thứ 5, các biểu thức cột và tên bí danh (Alias như `rev`) mới được tính toán và gắn nhãn, sau đó khử trùng lặp nếu có DISTINCT.',
              metric: 'Tạo Alias tại đây',
            },
            {
              id: 'sql-ord-6-order-limit',
              label: '6. ORDER BY & LIMIT/OFFSET',
              token: 'ORDER BY rev DESC LIMIT 10',
              detail:
                'Vì chạy sau SELECT nên ORDER BY được phép sử dụng Alias `rev`, sau cùng cắt đúng số lượng dòng yêu cầu trả về cho ứng dụng.',
              metric: 'Chạy cuối cùng',
            },
          ],
        },
        codeBlock: {
          title: 'upsert-and-returning-bookstore.sql',
          language: 'sql',
          code: `-- Module 4 (1:19:19 & 1:20:50): Upsert nguyên tử + RETURNING tránh phải SELECT lại
INSERT INTO book_inventory (isbn, title, stock_count, updated_at)
VALUES ('978-0134494166', 'Clean Architecture', 15, NOW())
ON CONFLICT (isbn)
DO UPDATE SET
  stock_count = book_inventory.stock_count + EXCLUDED.stock_count,
  updated_at  = NOW()
RETURNING id, isbn, stock_count, updated_at;`,
        },
      },
      {
        id: 'sql-mod5-8-joins-subqueries-ctes',
        title:
          'Module 5–8: Tổng hợp dữ liệu, Bản chất JOINs (ON vs WHERE), Bẫy NULL trong NOT IN & CTEs',
        paragraphs: [
          'Trong Module 6 (1:36:01 — Summarizing data), hãy phân biệt rõ `COUNT(*)` (đếm toàn bộ số dòng trong nhóm, bất kể có cột nào NULL) với `COUNT(column_name)` (chỉ đếm những dòng mà cột đó KHÁC NULL). Đồng thời, tận dụng kỹ thuật Conditional Aggregation `SUM(CASE WHEN status = \'PAID\' THEN amount ELSE 0 END)` để tính nhiều chỉ số báo cáo trong một lần quét bảng duy nhất.',
          'Trong Module 7 & 8 (1:47:58 – 2:20:00), hai lỗi logic khiến nhiều lập trình viên mất hàng giờ debug nhất là: (1) Đặt điều kiện lọc của bảng bên phải vào mệnh đề `WHERE` trong câu lệnh `LEFT JOIN` (làm mất toàn bộ các dòng không khớp và biến `LEFT JOIN` thành `INNER JOIN`), và (2) Dùng `WHERE id NOT IN (SELECT ...)` khi tập kết quả con có chứa dù chỉ một giá trị `NULL` (khiến toàn bộ truy vấn trả về 0 dòng!). Hãy tự tay kiểm nghiệm 4 tình huống thực tế ngay trong phòng Lab bên dưới.',
        ],
        lab: {
          type: 'sql-query-engine-lab',
          title: 'Phòng Lab Thực nghiệm: LEFT JOIN (ON vs WHERE), Bẫy NULL, Window Functions & NUMERIC',
          description:
            'Chuyển đổi giữa 4 bài toán trọng tâm từ khóa học SQL Full Course và so sánh kết quả trả về giữa Bẫy SQL thường gặp với Chuẩn Senior Production.',
        },
      },
      {
        id: 'sql-mod9-10-window-functions-design',
        title:
          'Module 9 & 10: Window Functions (OVER, PARTITION BY, LAG/LEAD) & Chuẩn hóa Thiết kế Bảng',
        paragraphs: [
          'Tại sao Window Functions (Module 9 @ 2:21:01) lại là vũ khí phân tích mạnh mẽ nhất của SQL hiện đại? Khi dùng `GROUP BY`, các dòng chi tiết bị ép gộp lại thành 1 dòng tổng hợp duy nhất. Ngược lại, Window Functions (`OVER (PARTITION BY ... ORDER BY ...)`) cho phép bạn giữ nguyên từng dòng chi tiết nhưng vẫn đính kèm thêm cột xếp hạng (`ROW_NUMBER`, `RANK`, `DENSE_RANK`), tổng lũy kế (Running Total) hoặc so sánh với dòng liền trước/liền sau (`LAG` / `LEAD`).',
          'Trong Module 10 (2:33:40 — Designing tables well), khi chuyển yêu cầu nghiệp vụ thành mô hình bảng: quan hệ 1-Nhiều (One-to-Many) luôn đặt khóa ngoại (Foreign Key) ở bảng bên "Nhiều"; quan hệ Nhiều-Nhiều (Many-to-Many, ví dụ Sách ↔ Tác giả hoặc Đơn hàng ↔ Sản phẩm) bắt buộc phải tách thành Bảng trung gian (Junction Table / Associative Table) chứa cặp khóa ngoại kết hợp thêm thuộc tính nghiệp vụ như `quantity` và `unit_price_at_purchase`.',
        ],
        codeBlock: {
          title: 'window-functions-analytics.sql',
          language: 'sql',
          code: `-- Module 9 (2:21:01): Kết hợp CTE, DENSE_RANK (Top-N), SUM() OVER (Running Total) & LAG (Tăng trưởng)
WITH monthly_category_sales AS (
  SELECT
    category,
    DATE_TRUNC('month', created_at) AS sale_month,
    SUM(total_amount) AS monthly_revenue
  FROM bookstore_orders
  WHERE status = 'PAID'
  GROUP BY category, DATE_TRUNC('month', created_at)
)
SELECT
  category,
  sale_month,
  monthly_revenue,
  -- 1. Tổng doanh thu lũy kế từ đầu năm theo từng danh mục (Running Total)
  SUM(monthly_revenue) OVER (
    PARTITION BY category
    ORDER BY sale_month
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total_revenue,
  -- 2. Doanh thu tháng liền trước để tính chênh lệch tăng trưởng (MoM Growth)
  LAG(monthly_revenue, 1, 0) OVER (
    PARTITION BY category
    ORDER BY sale_month
  ) AS prev_month_revenue,
  -- 3. Xếp hạng tháng có doanh thu cao nhất trong từng danh mục
  DENSE_RANK() OVER (
    PARTITION BY category
    ORDER BY monthly_revenue DESC
  ) AS revenue_rank
FROM monthly_category_sales;`,
        },
      },
      {
        id: 'sql-mod11-14-production-sql',
        title:
          'Module 11–14: SQL trong Thế giới Thực — Phân trang Keyset, Chống SQL Injection, Connection Pool & Migrations',
        paragraphs: [
          'Ở 4 học phần cuối (Module 11–14 @ 2:55:00 – 3:52:00), khóa học đưa bạn từ người viết câu lệnh đơn lẻ sang góc nhìn vận hành hệ thống Production:',
          '1. Phân trang tập dữ liệu lớn (Module 11): Khi người dùng lướt tới trang sâu (`LIMIT 20 OFFSET 100000`), Database vẫn phải đọc và vứt bỏ 100.000 dòng đầu tiên gây nghẽn CPU/I-O. Trên Production, hãy thay `OFFSET` bằng Keyset Pagination (Seek Method): `WHERE (created_at, id) < (:lastSeenCreatedAt, :lastSeenId) ORDER BY created_at DESC, id DESC LIMIT 20` để nhảy thẳng vào vị trí lá B+Tree trong < 1ms.',
          '2. Views vs Materialized Views & Bảo mật SQL Injection (Module 13): `VIEW` chỉ là câu truy vấn được đặt tên (chạy lại mỗi lần gọi), còn `MATERIALIZED VIEW` lưu kết quả đã tính toán ra đĩa và có thể đánh Index để phục vụ Dashboard báo cáo nặng. Về bảo mật: không bao giờ nối chuỗi trực tiếp input của người dùng vào câu SQL (`"SELECT * FROM users WHERE email = \'" + input + "\'"`), mà bắt buộc 100% phải dùng Parameterized Queries / Prepared Statements (`?` hoặc `:email`).',
          '3. Connection Pooling & Schema Migrations (Module 14): Mở một kết nối TCP + SSL + xác thực mới vào PostgreSQL rất tốn kém (~15–30ms và ~5–10MB RAM cho mỗi backend process). Ứng dụng thực tế luôn tái sử dụng kết nối qua Connection Pool (HikariCP trong Spring Boot hoặc PgBouncer cho Serverless Next.js) và quản lý mọi thay đổi cấu trúc bảng qua công cụ Migration có phiên bản (Flyway / Liquibase / Prisma Migrate) thay vì sửa tay trên DB Production.',
        ],
        codePair: {
          language: 'sql',
          leftTitle: 'Bẫy Phân trang OFFSET sâu (Chậm dần theo số trang)',
          leftCode: `-- Phải quét qua 100.020 dòng rồi vứt bỏ 100.000 dòng đầu!
SELECT id, customer_id, total_amount, created_at
FROM orders
WHERE branch_id = 10
ORDER BY created_at DESC, id DESC
LIMIT 20 OFFSET 100000;`,
          leftNote:
            'Độ phức tạp O(OFFSET + LIMIT): Càng lướt về các trang sau, câu truy vấn càng chậm và dễ gây lệch dòng khi có đơn hàng mới chèn vào.',
          rightTitle: 'Chuẩn Production: Keyset / Cursor Pagination (O(log N))',
          rightCode: `-- Nhảy thẳng tới con trỏ (created_at, id) cuối cùng của trang trước qua B+Tree Index
SELECT id, customer_id, total_amount, created_at
FROM orders
WHERE branch_id = 10
  AND (created_at, id) < ('2026-11-30T14:20:00Z', 984120)
ORDER BY created_at DESC, id DESC
LIMIT 20;`,
          rightNote:
            'Kết hợp Composite Index (branch_id, created_at DESC, id DESC) giúp trang thứ 1 hay trang thứ 5.000 đều phản hồi ổn định dưới 1.5ms.',
        },
      },
    ],
    finalQuiz: {
      title: 'Bài kiểm tra tổng kết SQL Full Course (14 Modules)',
      intro:
        'Kiểm chứng tư duy toàn diện từ kiểu dữ liệu, thứ tự thực thi, JOINs, bẫy NULL, Window Functions đến tối ưu Production.',
      questions: [
        {
          id: 'sql-fc-q1',
          question:
            'Tại sao trong Module 2 ("A table is a promise"), chúng ta tuyệt đối không dùng kiểu FLOAT hoặc DOUBLE PRECISION để lưu số tiền giao dịch?',
          options: [
            {
              key: 'A',
              text: 'Vì FLOAT không cho phép thực hiện phép cộng và phép nhân trong SQL',
            },
            {
              key: 'B',
              text: 'Vì FLOAT biểu diễn số theo hệ nhị phân dấu phẩy động (IEEE 754) nên không thể lưu chính xác nhiều phân số thập phân như 0.1 hay 0.2, gây sai số làm tròn tích lũy; cần dùng NUMERIC(p, s) hoặc BIGINT',
            },
            {
              key: 'C',
              text: 'Vì FLOAT chiếm gấp 100 lần dung lượng ổ cứng so với VARCHAR',
            },
            {
              key: 'D',
              text: 'Vì FLOAT không thể đặt trong mệnh đề SELECT',
            },
          ],
          correctKey: 'B',
          explanation:
            'Kiểu FLOAT/DOUBLE lưu giá trị xấp xỉ nhị phân nên dẫn đến lỗi sai số (ví dụ 0.1 + 0.2 = 0.30000000000000004). Trong hệ thống tài chính và thương mại điện tử, bắt buộc dùng NUMERIC(precision, scale) hoặc số nguyên BIGINT.',
        },
        {
          id: 'sql-fc-q2',
          question:
            'Bạn muốn lấy danh sách TẤT CẢ khách hàng (kể cả người có 0 đơn hàng) kèm số lượng đơn hàng có trạng thái PAID của họ. Câu truy vấn nào dưới đây là ĐÚNG?',
          options: [
            {
              key: 'A',
              text: 'SELECT c.id, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.status = \'PAID\' GROUP BY c.id',
            },
            {
              key: 'B',
              text: 'SELECT c.id, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status = \'PAID\' GROUP BY c.id',
            },
            {
              key: 'C',
              text: 'SELECT c.id, COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status = \'PAID\' GROUP BY c.id',
            },
            {
              key: 'D',
              text: 'SELECT c.id, COUNT(o.id) FROM customers c INNER JOIN orders o ON o.customer_id = c.id WHERE o.status = \'PAID\' GROUP BY c.id',
            },
          ],
          correctKey: 'B',
          explanation:
            'Đặt điều kiện `AND o.status = \'PAID\'` ngay trong mệnh đề `ON` của `LEFT JOIN` giúp giữ lại những khách hàng chưa có đơn hàng nào, và dùng `COUNT(o.id)` (thay vì `COUNT(*)`) để trả về đúng số `0` khi `o.id` là `NULL`.',
        },
        {
          id: 'sql-fc-q3',
          question:
            'Sự khác biệt cốt lõi giữa việc dùng Window Function `SUM(amount) OVER (PARTITION BY customer_id)` và dùng `GROUP BY customer_id` là gì?',
          options: [
            {
              key: 'A',
              text: 'Window Function giữ nguyên tất cả các dòng chi tiết ban đầu và gắn thêm cột tính toán trên khung cửa sổ, trong khi GROUP BY gộp nhiều dòng lại thành một dòng duy nhất cho mỗi nhóm',
            },
            {
              key: 'B',
              text: 'Window Function chỉ dùng được trên bảng có dưới 100 dòng',
            },
            {
              key: 'C',
              text: 'Window Function xóa toàn bộ dữ liệu gốc trong bảng sau khi chạy',
            },
            {
              key: 'D',
              text: 'GROUP BY chạy sau ORDER BY còn Window Function chạy trước FROM',
            },
          ],
          correctKey: 'A',
          explanation:
            'Window Functions tính toán trên một tập hợp các dòng liên quan ("window") thông qua mệnh đề OVER(...) mà không làm mất đi chi tiết của từng dòng như GROUP BY.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sql-full-1',
        front: 'Thứ tự thực thi thực tế (Logical Execution Order) của một câu truy vấn SQL SELECT là gì?',
        back: '1. FROM & JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT (tạo Alias) & DISTINCT → 6. ORDER BY → 7. LIMIT / OFFSET.',
      },
      {
        id: 'fc-sql-full-2',
        front: 'Tại sao `WHERE id NOT IN (SELECT user_id FROM ...)` lại cực kỳ nguy hiểm nếu cột trong subquery có thể mang giá trị NULL?',
        back: 'Vì trong logic 3 giá trị của SQL, khi subquery trả về dù chỉ 1 giá trị NULL, phép kiểm tra `id <> NULL` trả về UNKNOWN khiến toàn bộ mệnh đề WHERE NOT IN trả về 0 dòng. Hãy luôn thay bằng `NOT EXISTS` hoặc Anti-Join.',
      },
      {
        id: 'fc-sql-full-3',
        front: 'Sự khác nhau giữa ROW_NUMBER(), RANK() và DENSE_RANK() khi có 2 dòng đồng hạng 1?',
        back: 'ROW_NUMBER() đánh số 1, 2, 3 (không quan tâm đồng hạng); RANK() đánh số 1, 1, 3 (nhảy cóc qua hạng 2); DENSE_RANK() đánh số 1, 1, 2 (liền mạch, không nhảy bậc).',
      },
      {
        id: 'fc-sql-full-4',
        front: 'Sự khác biệt giữa COUNT(*) và COUNT(column_name) trong SQL là gì?',
        back: 'COUNT(*) đếm tổng số dòng trong nhóm bất kể giá trị các cột là gì. COUNT(column_name) chỉ đếm những dòng mà cột đó có giá trị KHÁC NULL.',
      },
    ],
    nextSteps: [
      'Đi sâu vào cấu trúc cây B+Tree và thực hành đọc EXPLAIN ANALYZE trong bài học tiếp theo.',
      'Nắm vững Transaction ACID, Isolation Levels và các chiến lược khóa chống Race Condition trên Production.',
    ],
  },
  {
    id: 'sql-btree-explain',
    trackId: 'sql',
    moduleId: 'sql-indexing',
    title: 'B+Tree Index & Đọc Execution Plan (EXPLAIN ANALYZE)',
    sidebarTitle: 'B+Tree & Execution Plan',
    subtitle:
      'Tại sao thêm một Index sai thứ tự cột lại khiến PostgreSQL phớt lờ hoàn toàn và quét toàn bộ 5 triệu dòng? Tự tay thử nghiệm Index và đọc Execution Plan ngay bên dưới.',
    durationMinutes: 25,
    level: 'Trung cấp',
    keyTakeaway:
      'B+Tree lưu khóa theo thứ tự tăng dần; Composite Index (a, b) tuân theo nguyên tắc Leftmost Prefix và chỉ hiệu quả khi cột có độ chọn lọc (cardinality) cao nằm trước.',
    sections: [
      {
        id: 'seq-vs-index',
        title: 'Seq Scan vs Index Scan: Tại sao Index không phải lúc nào cũng nhanh hơn?',
        paragraphs: [
          'Đọc tuần tự trên đĩa (Sequential Scan) rất nhanh nếu truy vấn lấy trên ~15–20% tổng số dòng của bảng. Khi số dòng khớp nhỏ (ví dụ tìm đơn hàng của 1 user trong 5 triệu dòng), B+Tree chỉ mất 3–4 bước nhảy trang (O(log N)) thay vì đọc cả triệu trang dữ liệu.',
        ],
        lab: {
          type: 'sql-explain-lab',
          title: 'Trình phân tích EXPLAIN ANALYZE tương tác',
          description:
            'Chọn kiểu truy vấn và bật/tắt Composite Index để xem PostgreSQL Query Planner đổi chiến lược và giảm thời gian thực thi từ hàng trăm ms xuống dưới 2ms.',
        },
        codePair: {
          leftTitle: 'Bẫy làm vô hiệu hóa Index',
          leftCode: `-- Hàm bọc lên cột làm Postgres không tra được B+Tree!
SELECT * FROM orders
WHERE YEAR(created_at) = 2026;`,
          leftNote:
            'Vì giá trị trong B+Tree là timestamp gốc, áp dụng hàm lên cột buộc DB phải tính lại trên từng dòng (Full Table Scan).',
          rightTitle: 'Viết SARGable tận dụng Index Range Scan',
          rightCode: `SELECT id, total_amount, status FROM orders
WHERE created_at >= '2026-01-01'
  AND created_at <  '2027-01-01';`,
          rightNote:
            'Truy vấn khoảng trực tiếp trên cột gốc cho phép PostgreSQL dùng Index Range Scan siêu nhanh.',
          language: 'sql',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức SQL Indexing',
      intro: 'Áp dụng quy tắc Leftmost Prefix và Covering Index vào các tình huống thực tế.',
      questions: [
        {
          id: 'sql-q1',
          question:
            'Bạn tạo Composite Index `idx_orders_user_status ON orders (user_id, status, created_at)`. Truy vấn nào KHÔNG tận dụng tốt B+Tree của index này?',
          options: [
            { key: 'A', text: 'WHERE user_id = 42' },
            { key: 'B', text: 'WHERE user_id = 42 AND status = \'PAID\'' },
            { key: 'C', text: 'WHERE status = \'PAID\' AND created_at > \'2026-01-01\'' },
            {
              key: 'D',
              text: 'WHERE user_id = 42 AND status = \'PAID\' ORDER BY created_at DESC',
            },
          ],
          correctKey: 'C',
          explanation:
            'Quy tắc Leftmost Prefix yêu cầu truy vấn phải có cột dẫn đầu (`user_id`). Thiếu `user_id`, các giá trị `status` nằm rải rác khắp cây B+Tree nên không thể tìm kiếm nhị phân trực tiếp.',
        },
        {
          id: 'sql-q2',
          question: 'Index-Only Scan (Covering Index) nhanh hơn Index Scan thông thường ở điểm nào?',
          options: [
            { key: 'A', text: 'Nó bỏ qua kiểm tra quyền user' },
            {
              key: 'B',
              text: 'Mọi cột trong SELECT đã nằm sẵn trong Index nên không cần quay về bảng chính (Heap Fetch)',
            },
            { key: 'C', text: 'Nó lưu dữ liệu trên trình duyệt người dùng' },
            { key: 'D', text: 'Nó chỉ dùng được cho câu lệnh DELETE' },
          ],
          correctKey: 'B',
          explanation:
            'Khi tất cả các cột cần trả về đều có trong khóa Index (hoặc mệnh đề INCLUDE), PostgreSQL đọc xong ngay tại lá B+Tree mà không tốn thêm random I/O vào Heap table.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sql-1',
        front: 'Mặt trái của việc tạo quá nhiều Index trên một bảng là gì?',
        back: 'Mỗi lệnh INSERT, UPDATE hoặc DELETE đều phải cập nhật lại toàn bộ các cây B+Tree liên quan, làm chậm hiệu năng ghi và tăng dung lượng lưu trữ/RAM đệm.',
      },
      {
        id: 'fc-sql-2',
        front: 'Truy vấn SARGable là gì?',
        back: 'Search ARGument-able: điều kiện WHERE giữ nguyên cột gốc (không bọc hàm hay phép toán lên cột) để Query Planner sử dụng được Index.',
      },
    ],
    nextSteps: [
      'Chuyển sang bài ACID, Isolation Levels & Locking để tránh lỗi trừ tiền hai lần (Double Spending) trong hệ thống thanh toán.',
    ],
  },
  {
    id: 'sql-acid-locking',
    trackId: 'sql',
    moduleId: 'sql-transactions',
    title: 'ACID, Isolation Levels & Xử lý Race Condition',
    sidebarTitle: 'ACID & Isolation Levels',
    subtitle:
      'Hai người dùng cùng bấm mua chiếc điện thoại cuối cùng trong kho ở cùng 1 millisecond. Làm sao SQL ngăn số tồn kho rơi xuống -1 mà không làm treo toàn bộ hệ thống?',
    durationMinutes: 20,
    level: 'Nâng cao',
    keyTakeaway:
      'Mức Read Committed mặc định của PostgreSQL không ngăn được Lost Update. Hãy dùng Atomic Update (`WHERE stock >= 1`), Pessimistic Lock (`SELECT ... FOR UPDATE`) hoặc Optimistic Lock (`@Version`).',
    sections: [
      {
        id: 'isolation-comparison',
        title: 'So sánh 4 mức Isolation & Chiến lược khóa',
        paragraphs: [
          'Hiểu rõ khác biệt giữa Read Committed, Repeatable Read và Serializable giúp bạn chọn đúng điểm cân bằng giữa tính nhất quán dữ liệu và thông lượng đồng thời.',
        ],
        table: {
          headers: ['Chiến lược chống Race Condition', 'Cơ chế', 'Khi nào nên dùng'],
          rows: [
            [
              'Atomic Conditional Update',
              'UPDATE inventory SET stock = stock - 1 WHERE id = ? AND stock > 0',
              'Nhanh nhất, không giữ lock lâu — ưu tiên số 1 cho trừ kho / ví tiền.',
            ],
            [
              'Pessimistic Lock',
              'SELECT * FROM wallet WHERE id = ? FOR UPDATE',
              'Khi tranh chấp ghi rất cao và nghiệp vụ cần đọc nhiều bảng trước khi quyết định.',
            ],
            [
              'Optimistic Lock',
              'Cột version + WHERE id = ? AND version = ?',
              'Khi đọc nhiều, xung đột ít (chỉnh sửa hồ sơ, bài viết).',
            ],
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra Transaction & Concurrency',
      intro: 'Chọn giải pháp đúng cho bài toán tranh chấp ghi đồng thời.',
      questions: [
        {
          id: 'acid-q1',
          question:
            'Trong Java Spring Boot + PostgreSQL, cách nào gọn nhẹ và hiệu năng cao nhất để trừ số lượng tồn kho an toàn khi 500 request đến cùng lúc?',
          options: [
            { key: 'A', text: 'Đọc stock ra Java, kiểm tra `if (stock > 0)` rồi gọi `save()`' },
            {
              key: 'B',
              text: 'Chạy câu SQL nguyên tử `UPDATE products SET stock = stock - 1 WHERE id = :id AND stock >= 1` và kiểm tra số dòng bị ảnh hưởng',
            },
            { key: 'C', text: 'Dùng từ khóa `synchronized` trên Controller trong cụm 4 server' },
            { key: 'D', text: 'Tắt Transaction để query chạy nhanh hơn' },
          ],
          correctKey: 'B',
          explanation:
            'PostgreSQL tự khóa mức dòng (row-level lock) ngay trong câu lệnh UPDATE nguyên tử. Từ khóa `synchronized` trong Java vô tác dụng khi chạy nhiều instance server.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-acid-1',
        front: 'Tại sao `synchronized` trong Java không giải quyết được Race Condition ở hệ thống chạy nhiều instance?',
        back: '`synchronized` chỉ khóa giữa các thread trong cùng một JVM. Khi deploy 3 container Spring Boot sau Load Balancer, mỗi JVM có khóa riêng và vẫn ghi đè dữ liệu trên cùng một Database.',
      },
    ],
    nextSteps: [
      'Chuyển sang trụ cột 4: CI/CD Cơ bản để đóng gói Docker tối ưu và tự động hoá kiểm thử/triển khai.',
    ],
  },
];

