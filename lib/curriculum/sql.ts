import type { Lesson } from '../types';

export const sqlLessons: Lesson[] = [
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
