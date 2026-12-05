import type { Lesson } from '../types';

export const systemDesignLessons: Lesson[] = [
  {
    id: 'sd-arch-hexagonal-monolith-microservices',
    trackId: 'system-design',
    moduleId: 'sd-mod1-architecture',
    title:
      'Phần 1: Kiến trúc Ứng dụng — Hexagonal (Ports & Adapters), Modular Monolith & Microservices',
    sidebarTitle: '1. Hexagonal & Modular Monolith',
    subtitle:
      'Học phần 1 (04:27 – 21:25) từ khóa học System Design Architecture Patterns (Cloud X Berry): cách bảo vệ Domain Core bằng Ports & Adapters, xây dựng Modular Monolith kỷ luật và thời điểm thực sự cần tách Microservices.',
    durationMinutes: 18,
    level: 'Trung cấp',
    keyTakeaway:
      'Đừng bắt đầu dự án mới bằng hàng chục Microservices khi miền nghiệp vụ chưa ổn định. Hãy thiết kế từng module theo kiến trúc Hexagonal (Ports & Adapters) bên trong một Modular Monolith để vừa triển khai đơn giản vừa sẵn sàng tách thành dịch vụ độc lập khi cần.',
    videoSource: {
      youtubeId: 'TnoW2ZrzUWI',
      url: 'https://www.youtube.com/watch?v=TnoW2ZrzUWI&t=267s',
      title:
        'System Design Architecture Patterns Full Course in 2 Hours [FREE] — Module 1',
      author: 'Cloud X Berry',
      durationLabel: 'Module 1 (04:27 – 21:25)',
      defaultStartSeconds: 267,
      chapters: [
        {
          timeLabel: '04:27',
          startSeconds: 267,
          title: 'Module 1: How the application is built',
          summary: 'Tổng quan 3 mô hình cấu trúc ứng dụng hiện đại',
        },
        {
          timeLabel: '05:22',
          startSeconds: 322,
          title: 'Hexagonal Architecture',
          summary: 'Đặt Domain Logic ở tâm và đảo ngược chiều phụ thuộc',
        },
        {
          timeLabel: '09:01',
          startSeconds: 541,
          title: 'Ports and Adapters',
          summary: 'Driving Ports (Input) vs Driven Adapters (DB, Stripe, Queue)',
        },
        {
          timeLabel: '13:04',
          startSeconds: 784,
          title: 'The Modular Monolith',
          summary: 'Ranh giới module nghiêm ngặt trong cùng 1 đơn vị triển khai',
        },
        {
          timeLabel: '16:34',
          startSeconds: 994,
          title: 'Microservices & When they are worth it',
          summary: 'Đánh đổi độ phức tạp mạng phân tán lấy khả năng mở rộng độc lập',
        },
        {
          timeLabel: '19:48',
          startSeconds: 1188,
          title: 'Module 1 Recap',
          summary: 'Bảng quyết định kiến trúc theo quy mô đội ngũ và tải hệ thống',
        },
      ],
    },
    sections: [
      {
        id: 'hexagonal-ports-adapters',
        title: '1. Hexagonal Architecture (Ports & Adapters — 05:22 & 09:01)',
        paragraphs: [
          'Trong kiến trúc phân tầng truyền thống (Layered Architecture), tầng nghiệp vụ (Business Logic) thường phụ thuộc trực tiếp vào tầng cơ sở dữ liệu (JPA Entities, SQL queries) hoặc SDK bên thứ ba (Stripe, AWS S3). Khi bạn muốn đổi cổng thanh toán hoặc viết Unit Test không cần bật Database, toàn bộ lõi nghiệp vụ bị dính chặt không thể tách rời.',
          'Kiến trúc Lục giác (Hexagonal Architecture / Ports and Adapters) giải quyết triệt để bằng nguyên lý Đảo ngược Phụ thuộc (Dependency Inversion): Lõi nghiệp vụ (Domain Core) nằm ở chính giữa và hoàn toàn không biết gì về thế giới bên ngoài. Nó chỉ định nghĩa các cổng giao tiếp (Ports — là các Interface). Các thành phần hạ tầng bên ngoài (REST Controller, PostgreSQL Repository, Stripe SDK, Kafka Producer) phải viết các bộ chuyển đổi (Adapters) để cắm vào các Port đó.',
        ],
        codePair: {
          language: 'typescript',
          leftTitle: 'Bẫy phụ thuộc cứng: Nghiệp vụ gọi thẳng SDK & SQL',
          leftCode: `// BẪY: OrderService dính chặt vào StripeSDK và PostgresPool
export class OrderService {
  async checkout(userId: string, amount: number) {
    // Khó viết unit test, đổi sang PayPal/VNPay phải sửa trực tiếp lõi
    const charge = await stripeSdk.charges.create({ amount, currency: 'usd' });
    await pgPool.query(
      'INSERT INTO orders (user_id, charge_id) VALUES ($1, $2)',
      [userId, charge.id]
    );
  }
}`,
          leftNote:
            'Mọi thay đổi ở tầng hạ tầng (Database, API bên thứ 3) đều làm vỡ trực tiếp lớp xử lý nghiệp vụ cốt lõi.',
          rightTitle: 'Chuẩn Hexagonal: Domain định nghĩa Port, Hạ tầng viết Adapter',
          rightCode: `// 1. DRIVEN PORT (Interface nằm trong Domain Core)
export interface PaymentGatewayPort {
  chargeCustomer(userId: string, amountCents: number): Promise<{ txId: string }>;
}

// 2. DOMAIN CORE (Chỉ phụ thuộc vào Port Interface, test trong 1ms)
export class CheckoutUseCase {
  constructor(private readonly paymentPort: PaymentGatewayPort) {}
  async execute(userId: string, amountCents: number) {
    return this.paymentPort.chargeCustomer(userId, amountCents);
  }
}

// 3. DRIVEN ADAPTER (Nằm ở tầng Infrastructure bên ngoài)
export class StripePaymentAdapter implements PaymentGatewayPort {
  async chargeCustomer(userId: string, amountCents: number) {
    const res = await stripeSdk.charges.create({ amount: amountCents });
    return { txId: res.id };
  }
}`,
          rightNote:
            'Domain Core hoàn toàn thuần khiết: có thể cắm FakePaymentAdapter khi chạy Unit Test và đổi sang VnPayAdapter mà không sửa 1 dòng logic nào.',
        },
      },
      {
        id: 'modular-monolith-vs-microservices',
        title: '2. Modular Monolith vs Microservices (13:04 – 21:25)',
        paragraphs: [
          'Một hiểu lầm phổ biến là Monolith đồng nghĩa với mớ bòng bong ("Big Ball of Mud"). Ở phút 13:04, khóa học chỉ rõ: Modular Monolith vẫn được đóng gói và triển khai như một tiến trình duy nhất (1 deployment unit), nhưng bên trong được chia thành các module nghiệp vụ độc lập (Catalog, Ordering, Billing, Shipping). Các module KHÔNG ĐƯỢC PHÉP đọc chung bảng DB của nhau mà chỉ giao tiếp qua Public Interface/Facade nội bộ.',
          'Ở phút 16:34 (Microservices and when they are worth it): Bạn chỉ nên tách một module ra thành Microservice độc lập khi cần mở rộng phần cứng không đồng đều (ví dụ dịch vụ tìm kiếm chịu tải gấp 50 lần dịch vụ thanh toán), hoặc khi tổ chức có nhiều đội ngũ lớn (50+ kỹ sư) cần chu kỳ deploy độc lập hoàn toàn.',
        ],
        table: {
          headers: [
            'Tiêu chí kiến trúc',
            'Big Ball of Mud (Monolith rối)',
            'Modular Monolith (Khuyên dùng khởi đầu)',
            'Microservices (Hệ thống phân tán)',
          ],
          rows: [
            [
              'Đơn vị triển khai (Deployment)',
              '1 khối duy nhất',
              '1 khối duy nhất (đơn giản, ít tốn vận hành)',
              'Nhiều dịch vụ độc lập qua mạng (Kubernetes/ECS)',
            ],
            [
              'Ranh giới dữ liệu (Database)',
              'Các bảng JOIN chéo tùy tiện khắp nơi',
              'Mỗi module sở hữu bảng/schema riêng, cấm JOIN xuyên module',
              'Database-per-Service tách biệt hoàn toàn',
            ],
            [
              'Độ trễ giao tiếp giữa các miền',
              'Gọi hàm trong bộ nhớ (~nanoseconds)',
              'Gọi hàm qua Module Interface (~nanoseconds)',
              'Gọi qua mạng HTTP/gRPC/Queue (~2ms – 50ms, có thể rớt mạng)',
            ],
            [
              'Giao dịch toàn vẹn (Transactions)',
              'ACID Transaction đơn giản',
              'ACID Transaction hoặc In-memory Domain Events',
              'Phức tạp: bắt buộc dùng Saga Pattern & Eventual Consistency',
            ],
          ],
        },
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Lộ trình Tiến hóa Kiến trúc An toàn (Evolutionary Architecture)',
          caption:
            'Bấm Next để xem cách kiến trúc hệ thống phát triển từ ngày đầu khởi nghiệp tới quy mô hàng triệu người dùng.',
          steps: [
            {
              id: 'mod1-step1',
              label: '1. Thiết kế Hexagonal bên trong từng Module',
              token: 'Domain + Ports',
              detail:
                'Ngay từ đầu, tách biệt rõ Domain Logic khỏi tầng Web Controller và Database thông qua các Port interfaces.',
              metric: '100% Unit-testable',
            },
            {
              id: 'mod1-step2',
              label: '2. Vận hành Modular Monolith',
              token: 'Single Deployment',
              detail:
                'Các module (Order, Inventory, Billing) chạy chung 1 tiến trình nhưng cô lập bảng dữ liệu, giúp đội ngũ nhỏ ship tính năng cực nhanh.',
              metric: 'Zero network tax',
            },
            {
              id: 'mod1-step3',
              label: '3. Tách riêng Bottleneck thành Microservice',
              token: 'Adapter Swap',
              detail:
                'Khi riêng module Tìm kiếm hoặc Xử lý ảnh cần tăng tải gấp 20 lần, chỉ cần thay In-Process Adapter bằng HTTP/Queue Adapter để tách nó ra.',
              metric: 'Selective scaling',
            },
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra Phần 1: Hexagonal, Modular Monolith & Microservices',
      intro: 'Kiểm chứng tư duy phân tách ranh giới kiến trúc từ Module 1 (04:27 – 21:25).',
      questions: [
        {
          id: 'sd-m1-q1',
          question:
            'Trong kiến trúc Hexagonal (Ports and Adapters), chiều phụ thuộc (Dependency Direction) luôn tuân theo quy tắc nào?',
          options: [
            {
              key: 'A',
              text: 'Domain Core phụ thuộc trực tiếp vào thư viện ORM (Hibernate/Prisma) và SDK bên thứ ba',
            },
            {
              key: 'B',
              text: 'Mọi thành phần bên ngoài (Web Adapter, Database Adapter, Messaging Adapter) đều phụ thuộc hướng vào trong về phía các Port do Domain Core định nghĩa',
            },
            {
              key: 'C',
              text: 'Database gọi trực tiếp tới tầng giao diện React qua WebSockets',
            },
            {
              key: 'D',
              text: 'Không được phép sử dụng Interface trong toàn bộ dự án',
            },
          ],
          correctKey: 'B',
          explanation:
            'Domain Core định nghĩa các Port (interfaces) theo ngôn ngữ nghiệp vụ của nó; các Adapter hạ tầng bên ngoài phải implement hoặc gọi qua các Port đó.',
        },
        {
          id: 'sd-m1-q2',
          question:
            'Điểm khác biệt cốt lõi nhất giữa một "Modular Monolith" và một "Monolith truyền thống rối rắm (Big Ball of Mud)" là gì?',
          options: [
            {
              key: 'A',
              text: 'Modular Monolith bắt buộc phải triển khai trên 50 cụm Kubernetes khác nhau',
            },
            {
              key: 'B',
              text: 'Modular Monolith áp đặt ranh giới module nghiêm ngặt: các module không được truy cập trực tiếp class nội bộ hay JOIN chéo vào bảng dữ liệu riêng của module khác',
            },
            {
              key: 'C',
              text: 'Modular Monolith không sử dụng cơ sở dữ liệu quan hệ',
            },
            {
              key: 'D',
              text: 'Modular Monolith chỉ viết bằng ngôn ngữ C++',
            },
          ],
          correctKey: 'B',
          explanation:
            'Modular Monolith giữ sự đơn giản của một đơn vị triển khai duy nhất nhưng bắt buộc cô lập ranh giới code và dữ liệu giữa các module.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-m1-1',
        front: 'Sự khác nhau giữa Driving Port (Inbound) và Driven Port (Outbound) trong Hexagonal Architecture?',
        back: 'Driving Port định nghĩa cách thế giới bên ngoài kích hoạt ứng dụng (ví dụ UseCase interface do REST Controller gọi); Driven Port định nghĩa những gì Domain cần từ bên ngoài (ví dụ OrderRepositoryPort được PostgreSQL Adapter hiện thực).',
      },
      {
        id: 'fc-sd-m1-2',
        front: 'Khi nào nên chọn Modular Monolith thay vì Microservices?',
        back: 'Khi bắt đầu sản phẩm mới, khi ranh giới miền nghiệp vụ (Domain Boundaries) còn đang thay đổi, hoặc khi quy mô đội ngũ chưa lớn — giúp tránh thuế vận hành mạng phân tán (Distributed Network Tax) quá sớm.',
      },
    ],
    nextSteps: [
      'Chuyển sang Phần 2 (Module 2 @ 21:26): API Gateway, BFF, Token Bucket Rate Limiting & Pub/Sub.',
    ],
  },
  {
    id: 'sd-gateway-bff-ratelimit-pubsub',
    trackId: 'system-design',
    moduleId: 'sd-mod2-communication',
    title:
      'Phần 2: Giao tiếp Dịch vụ — API Gateway, BFF, Token Bucket Rate Limiting & Pub/Sub',
    sidebarTitle: '2. API Gateway, BFF & Pub/Sub',
    subtitle:
      'Học phần 2 (21:26 – 47:33) từ khóa học System Design Architecture Patterns: thiết kế điểm vào API Gateway, mẫu Backend for Frontend (BFF), thuật toán giới hạn lưu lượng Token Bucket và khi nào dùng lệnh gọi đồng bộ vs sự kiện Pub/Sub.',
    durationMinutes: 22,
    level: 'Trung cấp',
    keyTakeaway:
      'Dùng API Gateway để xử lý tập trung các tác vụ cắt ngang (Xác thực, Rate Limiting với Token Bucket, TLS), dùng BFF để tùy biến dữ liệu theo từng thiết bị (Mobile vs Desktop), và dùng Pub/Sub khi bên gửi chỉ cần thông báo một sự kiện đã xảy ra mà không cần chờ phản hồi ngay.',
    videoSource: {
      youtubeId: 'TnoW2ZrzUWI',
      url: 'https://www.youtube.com/watch?v=TnoW2ZrzUWI&t=1286s',
      title:
        'System Design Architecture Patterns Full Course in 2 Hours [FREE] — Module 2',
      author: 'Cloud X Berry',
      durationLabel: 'Module 2 (21:26 – 47:33)',
      defaultStartSeconds: 1286,
      chapters: [
        {
          timeLabel: '21:26',
          startSeconds: 1286,
          title: 'Module 2: How services are reached and how they talk',
          summary: 'Tổng quan giao tiếp Bắc–Nam (Client→Server) và Đông–Tây (Service↔Service)',
        },
        {
          timeLabel: '22:33',
          startSeconds: 1353,
          title: 'API Gateway',
          summary: 'Cổng đón nhận tập trung: Routing, Auth, SSL Termination & Observability',
        },
        {
          timeLabel: '26:32',
          startSeconds: 1592,
          title: 'API Aggregation & Backend for Frontend (BFF)',
          summary: 'Gom nhiều lệnh gọi microservice và tối ưu payload riêng cho Mobile vs Web',
        },
        {
          timeLabel: '30:18',
          startSeconds: 1818,
          title: 'Rate Limiting & The Token Bucket',
          summary: 'Cơ chế xô chứa token cho phép burst ngắn hạn nhưng giữ tốc độ trung bình',
        },
        {
          timeLabel: '34:06',
          startSeconds: 2046,
          title: 'Synchronous Calls vs Event-Driven Communication',
          summary: 'Temporal Coupling (dính chặt thời gian) khi gọi chuỗi HTTP đồng bộ',
        },
        {
          timeLabel: '37:53',
          startSeconds: 2273,
          title: 'Publish and Subscribe (Pub/Sub)',
          summary: 'Một Publisher phát sự kiện ra Topic, nhiều Subscriber độc lập cùng nhận',
        },
        {
          timeLabel: '41:38',
          startSeconds: 2498,
          title: 'Choosing between a Call and an Event',
          summary: 'Quy tắc quyết định: Cần câu trả lời ngay (Call) hay báo tin đã xong (Event)',
        },
      ],
    },
    sections: [
      {
        id: 'api-gateway-and-bff',
        title: '1. API Gateway, API Aggregation & Backend for Frontend (22:33 – 30:17)',
        paragraphs: [
          'Nếu ứng dụng Mobile hay trình duyệt Web phải biết địa chỉ của 15 Microservices khác nhau và tự gửi 6 request liên tiếp chỉ để vẽ màn hình Trang chủ, trải nghiệm trên mạng di động 4G sẽ cực kỳ chậm chạp và khó bảo mật. Đó là lý do chúng ta đặt API Gateway (22:33) ở cửa ngõ: đảm nhận xác thực JWT/OAuth, chấm dứt TLS, điều hướng (Routing) và giới hạn tốc độ truy cập.',
          'Khi ứng dụng có nhiều nền tảng giao diện với nhu cầu dữ liệu rất khác nhau (ví dụ: Đồng hồ thông minh cần 3 trường dữ liệu gọn nhẹ, Mobile App cần gộp thông tin Đơn hàng + Vận chuyển, còn Web Admin Dashboard cần bảng báo cáo chi tiết), việc nhồi tất cả logic gộp dữ liệu vào một API Gateway chung sẽ tạo ra nút cổ chai. Mẫu Backend for Frontend (BFF — 26:32) tạo ra lớp backend mỏng chuyên biệt cho từng trải nghiệm người dùng (Mobile BFF, Web BFF).',
        ],
        table: {
          headers: [
            'Thành phần kiến trúc',
            'Trách nhiệm chính',
            'Dấu hiệu nhận biết khi nào cần áp dụng',
          ],
          rows: [
            [
              'API Gateway',
              'Xác thực tập trung, TLS Termination, Rate Limiting, định tuyến L7',
              'Mọi hệ thống cung cấp API ra Internet cần một cửa kiểm soát bảo mật và lưu lượng thống nhất',
            ],
            [
              'API Aggregation',
              'Gom 3–5 lời gọi nội bộ (User + Order + Loyalty) thành 1 phản hồi HTTP duy nhất',
              'Client phải thực hiện quá nhiều vòng mạng (chatty network calls) để hiển thị 1 màn hình',
            ],
            [
              'Backend for Frontend (BFF)',
              'Tách cổng API riêng cho Mobile App, Web Desktop hoặc đối tác bên thứ ba',
              'Giao diện Mobile và Web cần cấu trúc payload khác hẳn nhau và do các đội Frontend khác nhau phát triển',
            ],
          ],
        },
      },
      {
        id: 'token-bucket-and-pubsub',
        title: '2. Token Bucket Rate Limiting & Synchronous vs Pub/Sub (30:18 – 47:33)',
        paragraphs: [
          'Ở phút 30:18 (Rate limiting and the token bucket): Để bảo vệ hệ thống khỏi bot cào dữ liệu hoặc một khách hàng gửi quá nhiều request làm ảnh hưởng người khác (Noisy Neighbor), thuật toán Token Bucket cấp cho mỗi người dùng một "xô" có sức chứa tối đa B token và tự động nạp thêm R token mỗi giây. Mỗi request tiêu tốn 1 token; khi xô cạn, API lập tức trả về `HTTP 429 Too Many Requests` kèm header `Retry-After`. Điểm ưu việt của Token Bucket là cho phép người dùng thực hiện các đợt truy cập nhanh ngắn hạn (short bursts) miễn là vẫn còn token trong xô.',
          'Ở phút 34:06 – 45:19 (Synchronous calls vs Pub/Sub): Gọi HTTP/gRPC đồng bộ tạo ra sự phụ thuộc về mặt thời gian (Temporal Coupling) — nếu Order Service gọi đồng bộ lần lượt sang Billing, Loyalty, Email và Analytics, chỉ cần Email Service chậm hoặc sập là toàn bộ giao dịch đặt hàng thất bại. Với mô hình Publish/Subscribe (Pub/Sub @ 37:53), Order Service chỉ cần phát một sự kiện `OrderPlaced` vào Topic; các dịch vụ Loyalty, Email, Analytics tự đăng ký (Subscribe) và xử lý độc lập mà Order Service không hề phải biết hay chờ đợi chúng.',
        ],
        codePair: {
          language: 'typescript',
          leftTitle: 'Bẫy Chuỗi Gọi Đồng Bộ (Temporal Coupling — Dễ chết chùm)',
          leftCode: `// BẪY: OrderService bị khóa cứng vào 4 dịch vụ khác trong cùng 1 request HTTP
export async function placeOrderSync(order: OrderInput) {
  const saved = await db.orders.insert(order);
  // Nếu Email hoặc Analytics đang bảo trì -> khách hàng không thể đặt hàng!
  await loyaltyService.addPointsHttp(order.userId, order.total);
  await emailService.sendReceiptHttp(order.userEmail, saved.id);
  await analyticsService.trackConversionHttp(saved.id);
  return saved; // Độ trễ = Tổng độ trễ của cả 4 dịch vụ cộng lại
}`,
          leftNote:
            'Độ sẵn sàng chung bị nhân lùi (ví dụ 4 dịch vụ 99% nối tiếp nhau làm tỷ lệ thành công giảm còn 96%).',
          rightTitle: 'Chuẩn Pub/Sub: Phát sự kiện (Fan-out) & Tách rời bên gửi khỏi bên nhận',
          rightCode: `// CHUẨN MODULE 2 (37:53 & 41:38): Dùng Call cho tác vụ cần câu trả lời ngay,
// dùng Pub/Sub Event để thông báo sự kiện đã hoàn tất cho nhiều bên quan tâm
export async function placeOrderEventDriven(order: OrderInput) {
  // 1. Tác vụ bắt buộc cần câu trả lời ngay (Synchronous Call): Kiểm tra thanh toán
  const payment = await paymentGateway.authorizeCard(order.cardToken, order.total);
  if (!payment.approved) throw new Error('Payment declined');

  // 2. Lưu đơn hàng & phát sự kiện Pub/Sub (Loyalty, Email, Analytics tự nhận)
  const saved = await db.orders.insert({ ...order, txId: payment.txId });
  await eventBus.publish('orders.events', {
    eventType: 'OrderPlaced',
    orderId: saved.id,
    userId: order.userId,
    total: order.total,
  });
  return saved; // Phản hồi cực nhanh, thêm Subscriber mới không cần sửa OrderService!
}`,
          rightNote:
            'Quy tắc 41:38: Dùng Call (Query/Command) khi bạn cần câu trả lời ngay để quyết định bước tiếp theo; dùng Event (Pub/Sub) khi bạn thông báo một sự việc đã xảy ra.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra Phần 2: API Gateway, BFF, Token Bucket & Pub/Sub',
      intro: 'Ôn tập các mẫu giao tiếp dịch vụ cốt lõi từ Module 2 (21:26 – 47:33).',
      questions: [
        {
          id: 'sd-m2-q1',
          question:
            'Tại sao thuật toán Token Bucket lại được ưa chuộng hơn bộ đếm cố định đơn thuần khi làm Rate Limiting trên API Gateway?',
          options: [
            {
              key: 'A',
              text: 'Vì Token Bucket không cần lưu bất kỳ trạng thái nào trong bộ nhớ',
            },
            {
              key: 'B',
              text: 'Vì Token Bucket vừa kiểm soát được tốc độ trung bình dài hạn (nhờ tốc độ nạp token R/giây), vừa cho phép người dùng thực hiện các đợt truy cập nhanh ngắn hạn hợp lệ (burst) bằng số token tích sẵn trong xô',
            },
            {
              key: 'C',
              text: 'Vì Token Bucket tự động mã hóa toàn bộ cơ sở dữ liệu SQL',
            },
            {
              key: 'D',
              text: 'Vì Token Bucket không bao giờ trả về mã lỗi HTTP 429',
            },
          ],
          correctKey: 'B',
          explanation:
            'Người dùng thật thường mở trang web và tải 8–10 tài nguyên cùng lúc (burst) rồi đọc trang một lúc. Token Bucket phục vụ mượt các burst ngắn này nhưng vẫn chặn đứng lưu lượng vượt ngưỡng liên tục.',
        },
        {
          id: 'sd-m2-q2',
          question:
            'Theo quy tắc ở phút 41:38 ("Choosing between a call and an event"), trường hợp nào dưới đây NÊN dùng giao tiếp đồng bộ (Synchronous Call) thay vì phát sự kiện Pub/Sub?',
          options: [
            {
              key: 'A',
              text: 'Gửi email thông báo cảm ơn sau khi đơn hàng đã hoàn tất',
            },
            {
              key: 'B',
              text: 'Cập nhật bảng thống kê doanh thu theo ngày cho bộ phận Marketing',
            },
            {
              key: 'C',
              text: 'Kiểm tra xem mật khẩu người dùng vừa nhập có hợp lệ không trước khi cấp phiên đăng nhập',
            },
            {
              key: 'D',
              text: 'Cộng điểm thưởng thành viên sau khi thanh toán thành công',
            },
          ],
          correctKey: 'C',
          explanation:
            'Khi luồng xử lý bắt buộc phải có câu trả lời ngay lập tức (Đúng/Sai hoặc dữ liệu trả về) để quyết định bước kế tiếp cho người dùng, hãy dùng Synchronous Call.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-m2-1',
        front: 'Mẫu Backend for Frontend (BFF) giải quyết vấn đề gì mà một API Gateway chung thường gặp phải?',
        back: 'BFF tách riêng tầng tổng hợp và định dạng API theo từng loại client (Mobile BFF, Web BFF, TV BFF), giúp mỗi đội Frontend tự chủ tối ưu payload mà không làm phình to một API Gateway duy nhất.',
      },
      {
        id: 'fc-sd-m2-2',
        front: 'Temporal Coupling (Phụ thuộc thời gian) trong giao tiếp giữa các Microservices là gì?',
        back: 'Là tình trạng dịch vụ A gọi đồng bộ dịch vụ B nên B bắt buộc phải đang thức và phản hồi ngay tại thời điểm A gọi; nếu B sập, A cũng thất bại theo.',
      },
    ],
    nextSteps: [
      'Chuyển sang Phần 3 (Module 3 @ 47:34): Giải quyết bài toán Dual-Write với Transactional Outbox, Idempotency Keys & Dead Letter Queue.',
    ],
  },
  {
    id: 'sd-lb-sharding-queue',
    trackId: 'system-design',
    moduleId: 'sd-mod3-messaging',
    title:
      'Phần 3: Tin nhắn Tin cậy — Dual-Write, Transactional Outbox, Idempotency & Dead Letter Queue',
    sidebarTitle: '3. Outbox, Idempotency & DLQ',
    subtitle:
      'Học phần 3 (47:34 – 1:13:13) từ khóa học System Design Architecture Patterns: cách đảm bảo tin nhắn không bao giờ bị mất hay xử lý trùng lặp bằng Transactional Outbox, Queue-Based Load Leveling, Competing Consumers, Idempotency Keys và Dead Letter Queue.',
    durationMinutes: 25,
    level: 'Nâng cao',
    keyTakeaway:
      'Không bao giờ vừa lưu Database vừa bắn sự kiện thẳng lên Message Broker trong 2 lệnh rời rạc (Dual-Write Problem). Hãy ghi cả hai vào cùng một ACID Transaction bằng mẫu Transactional Outbox, và luôn thiết kế Consumer có kiểm tra Idempotency Key kèm Dead Letter Queue cho các Poison Messages.',
    videoSource: {
      youtubeId: 'TnoW2ZrzUWI',
      url: 'https://www.youtube.com/watch?v=TnoW2ZrzUWI&t=2854s',
      title:
        'System Design Architecture Patterns Full Course in 2 Hours [FREE] — Module 3',
      author: 'Cloud X Berry',
      durationLabel: 'Module 3 (47:34 – 1:13:13)',
      defaultStartSeconds: 2854,
      chapters: [
        {
          timeLabel: '47:34',
          startSeconds: 2854,
          title: 'Module 3: Making messages arrive safely',
          summary: 'Những cạm bẫy khi truyền thông điệp giữa Database và Message Broker',
        },
        {
          timeLabel: '48:31',
          startSeconds: 2911,
          title: 'The Dual-Write Problem',
          summary: 'Tại sao lưu DB xong rồi gọi Kafka/RabbitMQ lại làm mất hoặc lệch dữ liệu?',
        },
        {
          timeLabel: '52:03',
          startSeconds: 3123,
          title: 'Transactional Outbox',
          summary: 'Ghi bảng nghiệp vụ và bảng outbox_events trong cùng 1 ACID Transaction',
        },
        {
          timeLabel: '55:47',
          startSeconds: 3347,
          title: 'Queue-Based Load Leveling',
          summary: 'Dùng hàng đợi làm bộ đệm san phẳng đỉnh sóng lưu lượng (Peak Shaving)',
        },
        {
          timeLabel: '59:12',
          startSeconds: 3552,
          title: 'Competing Consumers',
          summary: 'Nhiều worker cùng đọc 1 hàng đợi để mở rộng tốc độ xử lý theo chiều ngang',
        },
        {
          timeLabel: '1:03:09',
          startSeconds: 3789,
          title: 'Idempotency and Idempotency Keys',
          summary: 'Đảm bảo nhận cùng 1 tin nhắn 3 lần cũng chỉ trừ tiền đúng 1 lần',
        },
        {
          timeLabel: '1:07:15',
          startSeconds: 4035,
          title: 'Poison Messages and Dead Letter Queues (DLQ)',
          summary: 'Cô lập tin nhắn lỗi định dạng để không làm tắc nghẽn toàn bộ hàng đợi',
        },
      ],
    },
    sections: [
      {
        id: 'dual-write-and-transactional-outbox',
        title: '1. Bài toán Dual-Write & Mẫu Transactional Outbox (48:31 – 55:46)',
        paragraphs: [
          'Ở phút 48:31 (The dual-write problem), giả sử code của bạn thực hiện 2 bước: (1) `COMMIT` đơn hàng vào PostgreSQL, rồi (2) Gửi sự kiện `OrderCreated` lên Kafka/SQS. Điều gì xảy ra nếu ngay sau bước 1, tiến trình server bị sập nguồn hoặc mạng kết nối tới Kafka bị đứt 2 giây? Đơn hàng đã nằm trong DB nhưng không có sự kiện nào được phát ra — kho hàng không trừ tồn kho và khách hàng không nhận được hàng! Ngược lại, nếu bạn phát sự kiện lên Kafka trước rồi bước `COMMIT` DB bị lỗi Rollback, hệ thống sẽ giao hàng cho một đơn hàng không hề tồn tại ("Ghost Event").',
          'Giải pháp chuẩn Production (52:03 — Transactional Outbox): Thay vì bắn thẳng lên Message Broker trong luồng HTTP, hãy chèn dòng đơn hàng vào bảng `orders` VÀ chèn dòng sự kiện vào bảng `outbox_events` trong CÙNG MỘT ACID Transaction của PostgreSQL. Sau đó, một tiến trình Relay / CDC (Debezium hoặc Outbox Poller) sẽ đọc các dòng chưa gửi từ bảng `outbox_events`, đẩy lên Message Broker và đánh dấu `published_at`.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Chu trình Tin nhắn An toàn từ Outbox đến Idempotent Consumer & DLQ',
          caption:
            'Bấm Next để theo dõi toàn bộ 4 bước bảo vệ tin nhắn từ lúc ghi DB cho tới khi Consumer xử lý hoàn tất.',
          steps: [
            {
              id: 'm3-outbox',
              label: '1. Transactional Outbox (52:03)',
              token: 'Single ACID Commit',
              detail:
                'Lưu bản ghi vào bảng orders và bảng outbox_events trong cùng một local database transaction — hoặc cả hai cùng thành công, hoặc cả hai cùng rollback.',
              metric: 'Zero Dual-Write drift',
            },
            {
              id: 'm3-load-leveling',
              label: '2. Queue-Based Load Leveling (55:47)',
              token: 'Peak Shaving Buffer',
              detail:
                'Outbox Relay đẩy sự kiện vào Queue. Khi Flash Sale bắn lên 15.000 đơn/giây, Queue hấp thụ toàn bộ đỉnh tải để Database phía sau không bị quá tải.',
              metric: 'Smooth worker throughput',
            },
            {
              id: 'm3-competing-idempotent',
              label: '3. Competing Consumers + Idempotency (59:12 & 1:03:09)',
              token: 'Idempotency-Key',
              detail:
                'Nhiều worker song song lấy việc từ Queue. Trước khi trừ tiền hoặc xuất kho, worker kiểm tra message_id / idempotency_key trong bảng processed_events để chống xử lý trùng.',
              metric: 'Effectively-once outcome',
            },
            {
              id: 'm3-dlq',
              label: '4. Poison Message → Dead Letter Queue (1:07:15)',
              token: 'MaxReceiveCount = 3',
              detail:
                'Nếu một tin nhắn bị lỗi cấu trúc hoặc dữ liệu hỏng làm worker crash 3 lần liên tiếp, Queue tự động chuyển nó sang Dead Letter Queue (DLQ) để cảnh báo kỹ sư và giải phóng luồng cho tin nhắn kế tiếp.',
              metric: 'No head-of-line blocking',
            },
          ],
        },
      },
      {
        id: 'idempotency-and-dlq-code',
        title: '2. Triển khai Idempotency Key & Phòng chống Poison Messages (1:03:09 – 1:11:00)',
        paragraphs: [
          'Hầu hết các hệ thống hàng đợi hiện đại (AWS SQS, Kafka, RabbitMQ) đảm bảo cơ chế "Giao ít nhất một lần" (At-Least-Once Delivery). Nghĩa là nếu Worker vừa xử lý xong nhưng bị rớt mạng ngay trước khi kịp gửi tín hiệu xác nhận (`ACK`) về cho Queue, Queue sẽ giao lại chính tin nhắn đó lần thứ 2 cho một Worker khác.',
          'Vì vậy ở phút 1:03:09, mọi Consumer và mọi API thanh toán/đặt hàng bắt buộc phải có tính Lũy đẳng (Idempotent): thực thi cùng một yêu cầu 1 lần hay 5 lần đều chỉ tạo ra đúng 1 tác dụng phụ duy nhất trên hệ thống.',
        ],
        codeBlock: {
          title: 'transactional-outbox-and-idempotent-consumer.sql',
          language: 'sql',
          code: `-- 1. BÊN PHÁT (PRODUCER - 52:03): Ghi nghiệp vụ + Outbox trong 1 ACID Transaction
BEGIN;
  INSERT INTO orders (id, customer_id, amount_cents, status)
  VALUES ('ord_901', 'cus_42', 450000, 'CONFIRMED');

  INSERT INTO outbox_events (event_id, aggregate_id, event_type, payload)
  VALUES (
    'evt_778899',
    'ord_901',
    'OrderConfirmed',
    '{"orderId":"ord_901","amountCents":450000}'::jsonb
  );
COMMIT;

-- 2. BÊN NHẬN (IDEMPOTENT CONSUMER - 1:03:09): Chống xử lý trùng bằng Unique Constraint
BEGIN;
  -- Nếu evt_778899 đã từng được xử lý, lệnh INSERT này sẽ báo trùng (0 rows) -> bỏ qua an toàn!
  INSERT INTO processed_messages (event_id, processed_at)
  VALUES ('evt_778899', NOW())
  ON CONFLICT (event_id) DO NOTHING;

  -- Chỉ thực hiện trừ tồn kho nếu INSERT phía trên thực sự thêm được dòng mới
  UPDATE inventory SET stock = stock - 1 WHERE sku = 'BOOK-CLEAN-ARCH';
COMMIT;`,
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra Phần 3: Outbox, Load Leveling, Idempotency & DLQ',
      intro: 'Kiểm tra tư duy thiết kế thông điệp bất đồng bộ an toàn từ Module 3 (47:34 – 1:13:13).',
      questions: [
        {
          id: 'sd-m3-q1',
          question:
            'Mẫu Transactional Outbox (52:03) giải quyết trực tiếp sự cố kiến trúc nào?',
          options: [
            {
              key: 'A',
              text: 'Bài toán Dual-Write: tình trạng lưu vào Database thành công nhưng gửi sự kiện lên Message Broker bị thất bại (hoặc ngược lại) gây lệch trạng thái giữa các dịch vụ',
            },
            {
              key: 'B',
              text: 'Tăng tốc độ render CSS trên trình duyệt di động',
            },
            {
              key: 'C',
              text: 'Thay thế hoàn toàn nhu cầu sử dụng khóa chính trong bảng SQL',
            },
            {
              key: 'D',
              text: 'Giúp nén file hình ảnh PNG xuống còn 1KB',
            },
          ],
          correctKey: 'A',
          explanation:
            'Bằng cách ghi bản ghi sự kiện vào bảng `outbox_events` trong cùng một ACID transaction với dữ liệu nghiệp vụ, hệ thống đảm bảo không bao giờ mất sự kiện ngay cả khi Message Broker tạm thời mất kết nối.',
        },
        {
          id: 'sd-m3-q2',
          question:
            'Điều gì sẽ xảy ra nếu hàng đợi của bạn KHÔNG cấu hình giới hạn số lần thử lại (`maxReceiveCount`) và KHÔNG có Dead Letter Queue (DLQ) khi gặp một "Poison Message" (1:07:15)?',
          options: [
            {
              key: 'A',
              text: 'Tin nhắn lỗi sẽ tự động sửa lại code của hệ thống',
            },
            {
              key: 'B',
              text: 'Các Consumer sẽ lấy tin nhắn đó ra, bị lỗi crash, trả lại vào hàng đợi và lặp lại vòng lặp thất bại vô tận — gây tắc nghẽn và đốt cháy tài nguyên CPU/Worker',
            },
            {
              key: 'C',
              text: 'Database sẽ tự động nâng cấp dung lượng ổ cứng',
            },
            {
              key: 'D',
              text: 'Không có bất kỳ ảnh hưởng nào',
            },
          ],
          correctKey: 'B',
          explanation:
            'Poison Message là tin nhắn không bao giờ có thể xử lý thành công (ví dụ JSON sai schema hoặc lỗi chia cho 0). Sau N lần thử thất bại, bắt buộc phải tách nó sang DLQ để bảo vệ luồng xử lý chung.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-m3-1',
        front: 'Queue-Based Load Leveling (55:47) bảo vệ dịch vụ đích như thế nào trong giờ cao điểm?',
        back: 'Hàng đợi đóng vai trò như một hồ chứa điều tiết lũ: dù lưu lượng đầu vào tăng vọt lên 20.000 request/giây, các Consumer phía sau vẫn rút tin nhắn ra xử lý ở tốc độ ổn định mà Database chịu được.',
      },
      {
        id: 'fc-sd-m3-2',
        front: 'Tại sao trong hệ thống At-Least-Once Delivery, mọi Consumer bắt buộc phải Idempotent?',
        back: 'Vì một tin nhắn có thể được giao lặp lại 2–3 lần khi mạng chập chờn hoặc worker timeout trước khi gửi ACK. Kiểm tra Idempotency Key giúp đảm bảo kết quả nghiệp vụ chỉ xảy ra đúng 1 lần.',
      },
    ],
    nextSteps: [
      'Chuyển sang Phần 4 (Module 4 @ 1:13:14): Xử lý khi dịch vụ ngừng phản hồi với Timeouts, Retry + Jitter, Circuit Breaker & Bulkhead.',
    ],
  },
  {
    id: 'sd-resilience-circuit-breaker-bulkhead',
    trackId: 'system-design',
    moduleId: 'sd-mod4-resilience',
    title:
      'Phần 4: Khi Dịch vụ Ngừng Phản hồi — Timeouts, Retry + Jitter, Circuit Breaker, Bulkhead & Tracing',
    sidebarTitle: '4. Circuit Breaker & Bulkhead',
    subtitle:
      'Học phần 4 (1:13:14 – 1:38:06) từ khóa học System Design Architecture Patterns: cách ngăn chặn một dịch vụ chậm kéo sập toàn bộ hệ thống (Cascading Failure) bằng bộ tứ Timeout, Exponential Backoff + Jitter, Circuit Breaker và Bulkhead Isolation.',
    durationMinutes: 24,
    level: 'Nâng cao',
    keyTakeaway:
      'Một dịch vụ phản hồi cực chậm còn nguy hiểm hơn một dịch vụ chết hẳn vì nó giữ chặt các luồng (threads) của bên gọi. Luôn đặt Timeout rõ ràng, Retry kèm Exponential Backoff + Random Jitter, dùng Circuit Breaker để ngắt mạch Fast-Fail và dùng Bulkhead để cô lập tài nguyên theo từng khoang.',
    videoSource: {
      youtubeId: 'TnoW2ZrzUWI',
      url: 'https://www.youtube.com/watch?v=TnoW2ZrzUWI&t=4394s',
      title:
        'System Design Architecture Patterns Full Course in 2 Hours [FREE] — Module 4',
      author: 'Cloud X Berry',
      durationLabel: 'Module 4 (1:13:14 – 1:38:06)',
      defaultStartSeconds: 4394,
      chapters: [
        {
          timeLabel: '1:13:14',
          startSeconds: 4394,
          title: 'Module 4: When a service stops answering',
          summary: 'Tại sao một dịch vụ treo lại gây sập dây chuyền (Cascading Failure)?',
        },
        {
          timeLabel: '1:14:10',
          startSeconds: 4450,
          title: 'Timeouts',
          summary: 'Không bao giờ thực hiện lời gọi mạng mà để Timeout mặc định vô hạn',
        },
        {
          timeLabel: '1:17:44',
          startSeconds: 4664,
          title: 'Retries, Backoff and Jitter',
          summary: 'Tránh bão Retry (Retry Storm) bằng giãn cách lũy thừa + độ lệch ngẫu nhiên',
        },
        {
          timeLabel: '1:21:45',
          startSeconds: 4905,
          title: 'Circuit Breaker',
          summary: '3 trạng thái CLOSED → OPEN → HALF-OPEN giúp ngắt mạch tức thì',
        },
        {
          timeLabel: '1:25:13',
          startSeconds: 5113,
          title: 'Bulkheads',
          summary: 'Vách ngăn tàu thủy: chia khoang Thread Pool để lỗi không lan sang tính năng khác',
        },
        {
          timeLabel: '1:28:38',
          startSeconds: 5318,
          title: 'Graceful Degradation and Fallbacks',
          summary: 'Hạ cấp tính năng êm ái khi dịch vụ phụ trợ gặp sự cố',
        },
        {
          timeLabel: '1:32:06',
          startSeconds: 5526,
          title: 'Observability, Correlation IDs and Tracing',
          summary: 'Gắn mã vết X-Correlation-ID xuyên suốt mọi dịch vụ để tìm lỗi trong vài giây',
        },
      ],
    },
    sections: [
      {
        id: 'timeouts-retries-jitter-circuit-breaker',
        title: '1. Timeouts, Bão Retry (Backoff + Jitter) & Circuit Breaker (1:14:10 – 1:25:12)',
        paragraphs: [
          'Ở phút 1:14:10 (Timeouts): Mỗi request đi vào server đều chiếm giữ 1 luồng thực thi (Worker Thread) hoặc kết nối. Nếu dịch vụ hạ nguồn bị treo mà bạn không cấu hình Connection Timeout và Read Timeout (ví dụ 800ms), toàn bộ 200 luồng của server sẽ bị treo cứng chỉ sau vài giây và khiến toàn bộ ứng dụng ngừng hoạt động.',
          'Ở phút 1:17:44 (Retries, backoff and jitter): Khi gặp lỗi mạng thoáng qua, thử lại (Retry) là hợp lý. Nhưng nếu 1.000 client cùng bị lỗi ở giây thứ 0 rồi cùng Retry đúng sau 1s, 2s, 4s, chúng sẽ tạo thành những đợt sóng thần đồng pha ("Thundering Herd / Retry Storm") đập sập dịch vụ vừa mới khởi động lại. Bạn bắt buộc phải cộng thêm một khoảng lệch ngẫu nhiên (Random Jitter) vào thời gian chờ Exponential Backoff.',
          'Ở phút 1:21:45 (Circuit Breaker): Giống như cầu dao điện trong nhà, khi tỉ lệ lỗi vượt ngưỡng (ví dụ > 50% trong 10 giây), Circuit Breaker tự động nhảy từ trạng thái `CLOSED` (đóng mạch bình thường) sang `OPEN` (ngắt mạch) để trả về lỗi hoặc Fallback ngay lập tức trong < 1ms mà không gửi thêm bất kỳ request nào sang dịch vụ đang hấp hối. Sau thời gian nghỉ, nó chuyển sang `HALF_OPEN` để cho thử một vài request thăm dò; nếu thành công mới đóng mạch trở lại.',
        ],
        lab: {
          type: 'sd-resilience-lab',
          title: 'Phòng Lab Mô phỏng Chịu lỗi: Timeout, Retry Jitter, Circuit Breaker & Bulkhead',
          description:
            'Tăng tỉ lệ lỗi của dịch vụ hạ nguồn (Payment Service) và bật/tắt 4 lớp phòng vệ từ Module 4 để xem cách hệ thống ngăn chặn sập dây chuyền (Cascading Failure).',
        },
      },
      {
        id: 'bulkheads-graceful-degradation-tracing',
        title: '2. Bulkheads, Graceful Degradation & Distributed Tracing (1:25:13 – 1:35:53)',
        paragraphs: [
          'Ở phút 1:25:13 (Bulkheads): Thân tàu thủy được chia thành nhiều khoang kín nước độc lập (Bulkheads) để nếu một khoang bị thủng, cả con tàu vẫn không chìm. Trong phần mềm, nếu bạn dùng chung 1 Thread Pool duy nhất cho cả việc gọi Dịch vụ Gợi ý (Recommendation), Dịch vụ Thanh toán (Payment) và Dịch vụ Danh mục (Catalog), chỉ cần Dịch vụ Gợi ý bị chậm là nó hút cạn 100% luồng và làm chết luôn cả tính năng Xem sản phẩm. Mẫu Bulkhead cấp cho mỗi phụ thuộc một bể luồng/kết nối riêng biệt có trần tối đa.',
          'Khi một dịch vụ phụ trợ bị ngắt mạch (`OPEN`), thay vì trả màn hình trắng báo lỗi `500 Internal Server Error`, hãy áp dụng Graceful Degradation & Fallbacks (1:28:38): ví dụ nếu dịch vụ "Gợi ý cá nhân hóa bằng AI" bị sập, trang chủ tự động hạ cấp về danh sách "Top 10 sản phẩm bán chạy tuần này" đã lưu sẵn trong bộ nhớ đệm. Đồng thời luôn đính kèm `X-Correlation-ID` / Trace ID (1:32:06) vào mọi log và header HTTP/Message để truy vết hành trình của 1 request xuyên qua hàng chục dịch vụ.',
        ],
        table: {
          headers: [
            'Lớp phòng vệ (Module 4)',
            'Rủi ro nếu thiếu trên Production',
            'Cách cấu hình chuẩn Senior',
          ],
          rows: [
            [
              'Timeout (1:14:10)',
              'Các luồng bị giữ treo vô thời hạn dẫn tới cạn kiệt Thread Pool và RAM',
              'Luôn đặt cả Connect Timeout (~300ms) và Read/Response Timeout (~800ms–2s)',
            ],
            [
              'Retry + Backoff + Jitter (1:17:44)',
              'Hàng ngàn client retry đồng loạt cùng một tích tắc (Retry Storm) đánh sập dịch vụ đang hồi phục',
              'Giới hạn tối đa 2–3 lần retry (chỉ cho lỗi tạm thời 502/503/504) với công thức `base * 2^attempt + randomJitter`',
            ],
            [
              'Circuit Breaker (1:21:45)',
              'Tiếp tục bơm hàng vạn request vô ích vào một dịch vụ đã chết hẳn',
              'Ngắt mạch sang OPEN khi lỗi vượt ngưỡng (ví dụ 50%), trả ngay Fallback rồi thăm dò qua HALF_OPEN',
            ],
            [
              'Bulkhead Isolation (1:25:13)',
              'Một dịch vụ phụ không quan trọng bị chậm nhưng chiếm hết 100% luồng của toàn server',
              'Tách riêng Thread Pool / Connection Pool / Semaphore cho từng downstream dependency',
            ],
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra Phần 4: Timeouts, Retry Jitter, Circuit Breaker & Bulkhead',
      intro: 'Kiểm chứng khả năng thiết kế hệ thống chống sập dây chuyền từ Module 4 (1:13:14 – 1:38:06).',
      questions: [
        {
          id: 'sd-m4-q1',
          question:
            'Tại sao khi thực hiện Retry với Exponential Backoff, chúng ta bắt buộc phải cộng thêm yếu tố "Jitter" (độ lệch ngẫu nhiên — 1:17:44)?',
          options: [
            {
              key: 'A',
              text: 'Để mã hóa nội dung JSON trong gói tin HTTP',
            },
            {
              key: 'B',
              text: 'Để trải đều thời điểm thử lại của hàng ngàn client ra các mili-giây khác nhau, phá vỡ hiện tượng cộng hưởng đồng loạt (Thundering Herd / Retry Storm) đập vào server lúc vừa hồi phục',
            },
            {
              key: 'C',
              text: 'Để làm cho câu truy vấn SQL chạy không cần Index',
            },
            {
              key: 'D',
              text: 'Để xóa sạch dữ liệu trong Dead Letter Queue',
            },
          ],
          correctKey: 'B',
          explanation:
            'Nếu không có Jitter, tất cả các client gặp lỗi cùng một thời điểm sẽ thức dậy và gửi lại request ở đúng cùng mốc 1s, 2s, 4s — tạo ra các đợt xung kích lặp đi lặp lại.',
        },
        {
          id: 'sd-m4-q2',
          question:
            'Mẫu thiết kế nào (1:25:13) lấy cảm hứng từ các vách ngăn kín nước trên tàu thủy để ngăn một dịch vụ phụ bị treo chiếm hết toàn bộ luồng xử lý của ứng dụng?',
          options: [
            { key: 'A', text: 'Singleton Pattern' },
            { key: 'B', text: 'Bulkhead Pattern (Cô lập khoang tài nguyên)' },
            { key: 'C', text: 'Active Record Pattern' },
            { key: 'D', text: 'Two-Phase Commit (2PC)' },
          ],
          correctKey: 'B',
          explanation:
            'Bulkhead giới hạn số lượng luồng/kết nối tối đa mà mỗi phụ thuộc bên ngoài được phép sử dụng, đảm bảo sự cố ở một khoang không bao giờ làm chìm toàn bộ ứng dụng.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-m4-1',
        front: 'Ba trạng thái của một Circuit Breaker (1:21:45) hoạt động như thế nào?',
        back: 'CLOSED (mạch đóng, cho request đi qua bình thường) → khi tỷ lệ lỗi vượt ngưỡng sẽ bật sang OPEN (ngắt mạch, từ chối nhanh Fast-Fail) → sau thời gian chờ chuyển sang HALF_OPEN (cho thử vài request thăm dò: nếu tốt thì về CLOSED, nếu lỗi thì quay lại OPEN).',
      },
      {
        id: 'fc-sd-m4-2',
        front: 'Vai trò của Correlation ID (1:32:06) trong kiến trúc Microservices là gì?',
        back: 'Là một mã định danh duy nhất (ví dụ UUID gắn ở API Gateway) được truyền xuyên suốt qua mọi lời gọi HTTP và sự kiện Message Queue, cho phép gom toàn bộ log và trace của 1 giao dịch phân tán lại cùng một nơi.',
      },
    ],
    nextSteps: [
      'Hoàn tất Phần 5 (Module 5 @ 1:38:07): Dữ liệu xuyên suốt nhiều dịch vụ với Cache-Aside, TTL/Stampede, Saga Pattern & CQRS.',
    ],
  },
  {
    id: 'sd-caching-ratelimit',
    trackId: 'system-design',
    moduleId: 'sd-mod5-distributed-data',
    title:
      'Phần 5: Dữ liệu Phân tán — Cache-Aside, Cache Stampede, Saga Pattern & CQRS',
    sidebarTitle: '5. Cache-Aside, Saga & CQRS',
    subtitle:
      'Học phần 5 (1:38:07 – 2:00:00) từ khóa học System Design Architecture Patterns: cách tăng tốc đọc bằng Cache-Aside, chống sập DB vì Cache Stampede, và cách xử lý giao dịch & truy vấn xuyên qua nhiều Microservices bằng Saga Pattern và CQRS.',
    durationMinutes: 26,
    level: 'Nâng cao',
    keyTakeaway:
      'Dùng Cache-Aside kèm TTL + Jitter và khóa chống Cache Stampede cho luồng đọc tải cao. Khi dữ liệu nằm rải rác trên nhiều dịch vụ riêng biệt, đừng dùng khóa phân tán 2PC dễ gây nghẽn — hãy dùng Saga Pattern (với các bước bù trừ Compensating Actions) để ghi và CQRS để tách riêng mô hình Đọc đã tối ưu.',
    videoSource: {
      youtubeId: 'TnoW2ZrzUWI',
      url: 'https://www.youtube.com/watch?v=TnoW2ZrzUWI&t=5887s',
      title:
        'System Design Architecture Patterns Full Course in 2 Hours [FREE] — Module 5',
      author: 'Cloud X Berry',
      durationLabel: 'Module 5 (1:38:07 – 2:00:00)',
      defaultStartSeconds: 5887,
      chapters: [
        {
          timeLabel: '1:38:07',
          startSeconds: 5887,
          title: 'Module 5: Data across many services',
          summary: 'Những thách thức khi mỗi dịch vụ sở hữu một cơ sở dữ liệu riêng',
        },
        {
          timeLabel: '1:39:10',
          startSeconds: 5950,
          title: 'Caching and Cache-Aside',
          summary: 'Luồng đọc Cache Hit / Cache Miss và tại sao xóa cache an toàn hơn ghi đè',
        },
        {
          timeLabel: '1:42:39',
          startSeconds: 6159,
          title: 'Cache Invalidation, TTL and Stampedes',
          summary: 'Chống hiện tượng hàng ngàn request cùng lao vào DB khi 1 hot key hết hạn',
        },
        {
          timeLabel: '1:46:42',
          startSeconds: 6402,
          title: 'Distributed Transactions: Saga Pattern & CQRS',
          summary: 'Chuỗi giao dịch cục bộ kèm bước bù trừ (Compensating Actions) & tách mô hình Đọc/Ghi',
        },
      ],
    },
    sections: [
      {
        id: 'cache-aside-flow',
        title: '1. Chiến lược Cache-Aside, TTL & Phòng chống Cache Stampede (1:39:10 – 1:46:41)',
        paragraphs: [
          'Trong hầu hết ứng dụng web, tỉ lệ Đọc/Ghi là 80:20 hoặc 95:5. Đặt một lớp Redis theo mẫu Cache-Aside (1:39:10) trước PostgreSQL giúp giảm độ trễ đọc từ ~20ms xuống < 1ms: ứng dụng kiểm tra Redis trước; nếu có (Cache Hit) thì trả về ngay, nếu không có (Cache Miss) mới đọc từ Database rồi nạp ngược vào Redis kèm thời gian sống `TTL`.',
          'Ở phút 1:42:39 (Cache invalidation, TTL and stampedes): Khi một khóa siêu nóng (ví dụ thông tin sản phẩm Flash Sale trên trang chủ) vừa hết hạn TTL đúng lúc có 5.000 người dùng truy cập đồng thời, cả 5.000 request sẽ cùng bị Cache Miss và lao thẳng vào Database tính toán lại cùng một câu truy vấn nặng — gây sập DB tức khắc (Cache Stampede). Hãy phòng chống bằng Request Coalescing / Singleflight (chỉ cho 1 luồng vào DB lấy dữ liệu mới, 4.999 luồng còn lại chờ nhận chung kết quả) hoặc làm mới nền trước khi hết hạn (Refresh-Ahead) kết hợp TTL + Random Jitter.',
        ],
        table: {
          headers: ['Sự cố Cache', 'Nguyên nhân cốt lõi', 'Cách phòng chống chuẩn Production'],
          rows: [
            [
              'Cache Stampede (Hot Key hết hạn)',
              'Một key siêu nóng vừa hết hạn TTL, hàng ngàn request đồng thời cùng miss cache và đập thẳng vào DB',
              'Singleflight / Mutex Lock (chỉ 1 worker tính lại cache) hoặc làm mới chủ động trước khi hết hạn (Refresh-Ahead)',
            ],
            [
              'Cache Avalanche (Tuyết lở)',
              'Hàng vạn key được nạp cùng lúc với cùng một mốc TTL cố định nên hết hạn đồng loạt ở cùng 1 giây',
              'Luôn cộng thêm độ lệch ngẫu nhiên vào thời gian sống: `TTL = baseTtl + randomJitter`',
            ],
            [
              'Cache Penetration (Đâm xuyên)',
              'Request liên tục hỏi các ID không hề tồn tại trong DB nên luôn miss cache và xuyên thẳng xuống DB',
              'Cache cả giá trị rỗng (`NULL` sentinel với TTL ngắn 30–60s) hoặc chặn sớm bằng Bloom Filter',
            ],
          ],
        },
        lab: {
          type: 'system-design-lab',
          title: 'Máy tính Ước lượng Tải & Hiệu quả Redis Cache (Capacity Planning)',
          description:
            'Kéo các thanh trượt DAU, tỉ lệ Đọc/Ghi và tỉ lệ Redis Cache Hit Rate để thấy ngay Peak QPS, tải thực tế đổ xuống Database và ngưỡng cần Read Replicas.',
        },
      },
      {
        id: 'saga-pattern-and-cqrs',
        title: '2. Giao dịch Phân tán với Saga Pattern & Tách Đọc/Ghi với CQRS (1:46:42 – 2:00:00)',
        paragraphs: [
          'Khi bạn tách hệ thống thành các Microservices có cơ sở dữ liệu riêng (Order DB, Payment DB, Inventory DB), bạn không còn có thể dùng một lệnh `BEGIN ... COMMIT` duy nhất của SQL để bọc cả 3 dịch vụ. Giao thức khóa hai pha (Two-Phase Commit / 2PC) giữ khóa đồng bộ xuyên mạng nên rất chậm và tạo điểm nghẽn đơn lẻ.',
          'Ở phút 1:46:42, giải pháp chuẩn cho giao dịch phân tán là Saga Pattern: chia giao dịch lớn thành một chuỗi các giao dịch cục bộ (Local Transactions) nối tiếp nhau. Nếu bước thứ 3 (Trừ kho Inventory) thất bại vì hết hàng, Saga không thể "rollback" theo kiểu SQL mà sẽ kích hoạt các Giao dịch Bù trừ (Compensating Transactions) theo chiều ngược lại: gọi `RefundPayment` để hoàn tiền cho khách và gọi `CancelOrder` để đổi trạng thái đơn hàng.',
          'Cũng trong Module 5, khi bạn cần hiển thị một trang Dashboard kết hợp dữ liệu từ 4 dịch vụ (Đơn hàng + Tên khách + Lịch sử vận chuyển + Trạng thái hoàn tiền) nhưng không thể viết câu lệnh `SQL JOIN` xuyên qua 4 Database khác nhau, hãy áp dụng CQRS (Command Query Responsibility Segregation): tách riêng luồng Ghi (Commands) và luồng Đọc (Queries). Mỗi khi các dịch vụ phát sự kiện (`OrderPlaced`, `ShipmentUpdated`), một dịch vụ Read Model sẽ lắng nghe và cập nhật sẵn vào một bảng hoặc chỉ mục tìm kiếm đã phi chuẩn hóa (Denormalized View / Elasticsearch) để phục vụ truy vấn trong vài mili-giây.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Luồng Saga Pattern kèm Giao dịch Bù trừ (Compensating Transactions)',
          caption:
            'Bấm Next để xem cách Saga xử lý thành công từng bước và cách tự động hoàn tác (Compensate) khi bước cuối gặp lỗi.',
          steps: [
            {
              id: 'saga-step1',
              label: '1. Order Service: Tạo đơn PENDING',
              token: 'T1 Local Commit',
              detail:
                'Order Service lưu đơn hàng với trạng thái PENDING vào Order DB cục bộ và phát sự kiện yêu cầu giữ hàng.',
              metric: 'Compensate: CancelOrder',
            },
            {
              id: 'saga-step2',
              label: '2. Payment Service: Trừ tiền thẻ',
              token: 'T2 Local Commit',
              detail:
                'Payment Service trừ tiền thành công trong Payment DB và phát sự kiện PaymentSucceeded.',
              metric: 'Compensate: RefundPayment',
            },
            {
              id: 'saga-step3',
              label: '3. Inventory Service: Báo hết hàng!',
              token: 'T3 Failed!',
              detail:
                'Kho hàng phát hiện món hàng cuối cùng vừa bị hỏng nên không thể xuất kho và phát sự kiện InventoryReservationFailed.',
              metric: 'Trigger Rollback Saga',
            },
            {
              id: 'saga-step4',
              label: '4. Thực thi Chuỗi Bù trừ (Compensation)',
              token: 'C2 → C1 Undo',
              detail:
                'Saga kích hoạt lệnh bù trừ ngược: Payment Service thực hiện RefundPayment (hoàn tiền) và Order Service chuyển đơn sang CANCELLED — đảm bảo tính nhất quán cuối cùng (Eventual Consistency).',
              metric: 'Consistent final state',
            },
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra Phần 5: Cache-Aside, Stampede, Saga Pattern & CQRS',
      intro: 'Vận dụng tư duy thiết kế dữ liệu phân tán từ Module 5 (1:38:07 – 2:00:00).',
      questions: [
        {
          id: 'sd-q1',
          question:
            'Khi một hệ thống cập nhật dữ liệu trong chiến lược Cache-Aside (1:39:10), tại sao thường chọn Xóa (Invalidate) Cache sau khi cập nhật DB thay vì ghi đè giá trị mới trực tiếp vào Cache?',
          options: [
            { key: 'A', text: 'Redis không hỗ trợ lệnh ghi đè SET' },
            {
              key: 'B',
              text: 'Tránh ghi dữ liệu cũ đè lên dữ liệu mới khi hai request ghi xảy ra song song (Race Condition) và tránh tốn bộ nhớ cache cho những bản ghi ít khi được đọc lại',
            },
            { key: 'C', text: 'Lệnh DEL chạy nhanh hơn lệnh GET 100 lần' },
            { key: 'D', text: 'PostgreSQL bắt buộc phải xoá cache mới cho commit' },
          ],
          correctKey: 'B',
          explanation:
            'Update DB xong rồi xóa cache (Delete-on-Write) giúp giảm thiểu nguy cơ dữ liệu cũ ghi đè cache và tuân thủ mô hình lazy-loading — chỉ nạp lại khi thực sự có người đọc.',
        },
        {
          id: 'sd-q2',
          question:
            'Trong mẫu Saga Pattern (1:46:42), khi bước thứ 3 của một quy trình phân tán bị thất bại còn bước 1 và bước 2 đã commit vào Database riêng của chúng, hệ thống khôi phục tính nhất quán bằng cách nào?',
          options: [
            {
              key: 'A',
              text: 'Gửi lệnh SQL ROLLBACK trực tiếp tới các giao dịch đã commit từ trước',
            },
            {
              key: 'B',
              text: 'Thực thi các Giao dịch Bù trừ (Compensating Transactions) theo chiều ngược lại (ví dụ gọi API Hoàn tiền và Hủy đơn) để hoàn tác tác dụng nghiệp vụ của các bước đã chạy',
            },
            {
              key: 'C',
              text: 'Xóa toàn bộ bảng dữ liệu của bước 1 và bước 2',
            },
            {
              key: 'D',
              text: 'Khởi động lại toàn bộ cụm máy chủ',
            },
          ],
          correctKey: 'B',
          explanation:
            'Vì các giao dịch cục bộ ở bước 1 và 2 đã commit xong, bạn không thể rollback mức DB mà phải chạy các hành động nghiệp vụ ngược lại (Compensating Actions) có tính Idempotent.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sd-m5-1',
        front: 'Cache Stampede (1:42:39) xảy ra khi nào và cách chặn hiệu quả nhất?',
        back: 'Xảy ra khi một key có lưu lượng đọc cực lớn vừa hết hạn TTL khiến hàng ngàn request đồng loạt miss cache và đánh thẳng vào DB. Chặn bằng Singleflight/Mutex Lock (chỉ 1 luồng tính lại) hoặc làm mới nền (Refresh-Ahead).',
      },
      {
        id: 'fc-sd-m5-2',
        front: 'Khi nào nên áp dụng mẫu CQRS (Command Query Responsibility Segregation)?',
        back: 'Khi mô hình Ghi (cần chuẩn hóa và kiểm tra toàn vẹn) khác biệt lớn với mô hình Đọc (cần gộp dữ liệu từ nhiều Microservices khác nhau hoặc tìm kiếm phức tạp với độ trễ cực thấp).',
      },
    ],
    nextSteps: [
      'Chúc mừng bạn đã hoàn thành trọn bộ 5 bài học System Design Architecture Patterns! Hãy mở trang Dự án Thực chiến A→Z để áp dụng trực tiếp vào kiến trúc hệ thống NexOrder.',
    ],
  },
];
