import type { Lesson } from '../types';

export const systemDesignLessons: Lesson[] = [
  {
    id: 'sd-caching-ratelimit',
    trackId: 'system-design',
    moduleId: 'sd-scalability',
    title: 'Caching Strategies, Redis & Rate Limiting',
    sidebarTitle: 'Caching & Rate Limiting',
    subtitle:
      'Cách phục vụ 50.000 request mỗi giây mà Database chỉ phải gánh chưa đầy 5% lưu lượng, đồng thời xử lý triệt để Cache Stampede và bảo vệ API khỏi quá tải.',
    durationMinutes: 26,
    level: 'Nâng cao',
    keyTakeaway:
      'Cache-Aside là chiến lược phổ biến nhất cho hệ thống đọc nhiều. Luôn bổ sung TTL kèm jitter ngẫu nhiên (chống Cache Avalanche) và khóa/coalescing (chống Cache Stampede).',
    sections: [
      {
        id: 'cache-aside-flow',
        title: 'Chiến lược Cache-Aside & Các sự cố kinh điển',
        paragraphs: [
          'Trong hầu hết ứng dụng web, tỉ lệ Đọc/Ghi là 80:20 hoặc 95:5. Đặt một lớp Redis trước PostgreSQL giúp giảm độ trễ từ ~20ms xuống < 1ms, nhưng đi kèm bài toán đồng bộ và hết hạn cache.',
        ],
        table: {
          headers: ['Sự cố Cache', 'Nguyên nhân', 'Cách phòng chống chuẩn'],
          rows: [
            [
              'Cache Penetration',
              'Kẻ tấn công liên tục hỏi ID không tồn tại -> luôn miss cache và xuyên thẳng vào DB',
              'Cache cả kết quả rỗng (null với TTL ngắn) hoặc dùng Bloom Filter',
            ],
            [
              'Cache Stampede (Hotspot)',
              'Một key siêu nóng vừa hết hạn, 5.000 request đồng thời lao vào DB truy vấn lại cùng lúc',
              'Singleflight / Distributed Lock hoặc làm mới nền (Refresh-Ahead)',
            ],
            [
              'Cache Avalanche',
              'Hàng loạt key đặt chung 1 mốc TTL nên hết hạn đồng loạt cùng 1 giây',
              'Thêm độ lệch ngẫu nhiên (TTL + random jitter 10–20%)',
            ],
          ],
        },
        lab: {
          type: 'system-design-lab',
          title: 'Máy tính Ước lượng Tải & Capacity Planning (Back-of-the-Envelope)',
          description:
            'Kéo các thanh trượt DAU, tỉ lệ Đọc/Ghi và tỉ lệ Cache Hit Rate để thấy ngay Peak QPS, tải thực tế đổ vào Database, băng thông và ngưỡng cần Read Replica / Sharding.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra System Design: Caching & Rate Limit',
      intro: 'Vận dụng tư duy trade-off khi thiết kế hệ thống lưu lượng lớn.',
      questions: [
        {
          id: 'sd-q1',
          question:
            'Khi một hệ thống cập nhật dữ liệu trong chiến lược Cache-Aside, tại sao thường chọn Xóa (Invalidate) Cache sau khi cập nhật DB thay vì ghi đè giá trị mới trực tiếp vào Cache?',
          options: [
            { key: 'A', text: 'Redis không hỗ trợ lệnh ghi đè SET' },
            {
              key: 'B',
              text: 'Tránh ghi dữ liệu cũ đè lên dữ liệu mới khi hai request ghi xảy ra song song (Race Condition) và tránh cache dữ liệu ít khi được đọc lại',
            },
            { key: 'C', text: 'Lệnh DEL chạy nhanh hơn lệnh GET 100 lần' },
            { key: 'D', text: 'PostgreSQL bắt buộc phải xoá cache mới cho commit' },
          ],
          correctKey: 'B',
          explanation:
            'Update DB xong rồi xóa cache (Delete-on-Write) giúp giảm thiểu nguy cơ dữ liệu cũ ghi đè cache và tuân thủ mô hình lazy-loading — chỉ nạp lại khi thực sự có người đọc.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-1',
        front: 'Thuật toán Rate Limiting nào xử lý tốt lưu lượng đột biến ngắn (burst) nhưng vẫn giữ tốc độ trung bình ổn định?',
        back: 'Token Bucket: xô chứa tối đa N token được nạp đều theo thời gian. Khi có burst ngắn, hệ thống tiêu thụ lượng token tích sẵn; khi cạn xô, các request thừa trả về 429 Too Many Requests.',
      },
    ],
    nextSteps: [
      'Hoàn tất bài cuối về Load Balancing, Database Sharding & Message Queue bất đồng bộ.',
    ],
  },
  {
    id: 'sd-lb-sharding-queue',
    trackId: 'system-design',
    moduleId: 'sd-distributed',
    title: 'Load Balancing, Database Sharding & Message Queue',
    sidebarTitle: 'LB, Sharding & Queue',
    subtitle:
      'Khi một server và một database đã nâng cấp phần cứng tới trần (Scale Up), làm sao mở rộng theo chiều ngang (Scale Out) và tách rời các tác vụ chậm bằng hàng đợi tin nhắn?',
    durationMinutes: 25,
    level: 'Nâng cao',
    keyTakeaway:
      'Thứ tự mở rộng hợp lý luôn là: Tối ưu Query/Index -> Thêm Redis Cache -> Tách Read Replica -> Tách xử lý chậm sang Message Queue (SQS/Kafka) -> Cuối cùng mới cân nhắc Sharding.',
    sections: [
      {
        id: 'async-decoupling',
        title: 'Tách rời đồng bộ vs bất đồng bộ bằng Message Queue',
        paragraphs: [
          'Khi người dùng bấm Đặt hàng, việc gửi email xác nhận, tạo hoá đơn PDF và đồng bộ điểm thưởng KHÔNG cần chặn phản hồi HTTP. Đẩy sự kiện `OrderCreated` vào Queue (AWS SQS / Kafka) giúp API phản hồi trong 40ms và chịu được đột biến lưu lượng gấp 10 lần.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Kiến trúc Event-Driven tách tải đơn hàng',
          caption: 'Bấm Next để xem cách Message Queue bảo vệ hệ thống lúc Flash Sale.',
          steps: [
            {
              id: 'lb-route',
              label: '1. L7 Load Balancer',
              token: 'Least Connections',
              detail:
                'Phân phối đều lưu lượng sang các instance Spring Boot khỏe mạnh (Health Check `/actuator/health`) và chấm dứt TLS.',
              metric: 'Zero single point',
            },
            {
              id: 'fast-write',
              label: '2. Order API + Transactional Outbox',
              token: 'COMMIT + Outbox row',
              detail:
                'Lưu đơn hàng và bản ghi sự kiện trong cùng một ACID transaction trên Primary DB, trả ngay `202 Accepted` cho người dùng.',
              metric: '< 50ms latency',
            },
            {
              id: 'queue-buffer',
              label: '3. Message Queue (SQS / Kafka)',
              token: 'Peak Shaving Buffer',
              detail:
                'Hấp thụ cơn sóng Flash Sale 20.000 đơn/giây, đảm bảo không mất thông điệp ngay cả khi dịch vụ gửi email đang chậm.',
              metric: 'At-least-once delivery',
            },
            {
              id: 'idempotent-worker',
              label: '4. Idempotent Consumer Workers',
              token: 'Idempotency-Key check',
              detail:
                'Các worker đọc từ queue theo nhịp an toàn và kiểm tra khóa chống trùng lặp (Idempotency) để đảm bảo không gửi 2 email hay trừ tiền 2 lần.',
              metric: 'Safe retries',
            },
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra System Design phân tán',
      intro: 'Kiểm tra tư duy thiết kế chịu lỗi (Fault Tolerance) và Idempotency.',
      questions: [
        {
          id: 'sd-dist-q1',
          question:
            'Trong hệ thống dùng Message Queue có đảm bảo At-Least-Once Delivery (giao ít nhất 1 lần), thiết kế bắt buộc ở phía Consumer là gì?',
          options: [
            { key: 'A', text: 'Tắt hoàn toàn cơ chế retry khi lỗi mạng' },
            {
              key: 'B',
              text: 'Thiết kế Consumer có tính Idempotent (xử lý cùng một message 2 lần vẫn cho đúng 1 kết quả duy nhất)',
            },
            { key: 'C', text: 'Chỉ chạy đúng 1 thread xử lý tuần tự' },
            { key: 'D', text: 'Xoá message trước khi bắt đầu xử lý nghiệp vụ' },
          ],
          correctKey: 'B',
          explanation:
            'At-Least-Once có thể gửi lại cùng một tin nhắn nếu ACK bị mất giữa chừng. Consumer bắt buộc phải kiểm tra Idempotency Key (ví dụ unique constraint trên `event_id`) để tránh tác dụng phụ lặp lại.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-2',
        front: 'Vì sao không nên Shard Database quá sớm?',
        back: 'Sharding làm mất khả năng JOIN xuyên shard, mất ACID transaction đơn giản trên nhiều shard và tăng độ phức tạp vận hành/rebalance rất cao. Luôn tối ưu Index, Cache và Read Replicas trước.',
      },
    ],
    nextSteps: [
      'Mở tab Tổng quan Lộ trình để theo dõi tiến độ toàn bộ 6 trụ cột Fullstack và thêm dự án thực chiến cá nhân của bạn!',
    ],
  },
];
