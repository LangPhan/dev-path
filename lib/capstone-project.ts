import type { CapstoneStage } from './types';

export const CAPSTONE_PROJECT_META = {
  id: 'nexorder-enterprise-a-to-z',
  name: 'NexOrder Enterprise — Hệ thống Đặt hàng & Flash-Sale',
  subtitle:
    'Đứng ở góc nhìn Senior Software Engineer để thiết kế, giải quyết bài toán chịu tải, chống bán âm kho và vận hành Production từ con số 0.',
  stackBadges: [
    'Next.js 16 (App Router)',
    'Spring Boot 3.4',
    'PostgreSQL 16 & Redis',
    'CI/CD & Testcontainers',
    'AWS ECS Multi-AZ',
  ],
};

export const CAPSTONE_SPLIT_PILLARS = [
  {
    kicker: 'NEXT.JS 16 · BFF',
    number: '01',
    metric: '< 95 KB',
    metricLabel: 'FIRST LOAD CLIENT JS',
    title: 'Server Components, DAL & Streaming',
    description:
      'Gom API trong Private VPC, giữ HttpOnly Cookie an toàn tuyệt đối và dùng Donut Pattern + Suspense để giảm 73% dung lượng JS tải về trình duyệt.',
    location: 'Frontend & BFF Layer',
    bgColor: '#191138',
    textColor: '#F3EEFF',
  },
  {
    kicker: 'POSTGRES 16 · SPRING',
    number: '02',
    metric: '0% OVERSELL',
    metricLabel: 'ATOMIC LOCK & OUTBOX',
    title: 'Atomic SQL Update & Outbox Pattern',
    description:
      'Trừ kho nguyên tử trong < 2ms bằng Conditional UPDATE, chống trừ tiền đúp với Unique Idempotency-Key và giữ DB Transaction ngắn < 15ms.',
    location: 'Core Data & Domain',
    bgColor: '#0D2922',
    textColor: '#E6F7F1',
  },
  {
    kicker: 'CI/CD · AWS ECS',
    number: '03',
    metric: '0s DOWNTIME',
    metricLabel: 'ZERO-DOWNTIME DEPLOY',
    title: 'Testcontainers 50 Luồng & Graceful Shutdown',
    description:
      'Kiểm chứng Concurrency thật bằng PostgreSQL Testcontainer trước khi merge, tách Liveness/Readiness Probes và Rolling Deploy không rớt request.',
    location: 'Production Reliability',
    bgColor: '#0E2034',
    textColor: '#EBF5FF',
  },
];

export const CAPSTONE_MEMORIES = [
  {
    id: 'mem-cap-1',
    tag: 'Chặng 1 · Zero-Trust API',
    metaPrimary: 'Quy tắc vàng Bảo mật',
    metaSecondary: 'Chống IDOR & Thao túng giá',
    title: 'Không bao giờ tin userId hay unitPrice do trình duyệt gửi lên',
    description:
      'Trình duyệt là môi trường không đáng tin. Danh tính người dùng chỉ trích xuất từ Session hoặc JWT đã ký ở Server; giá bán và khuyến mãi luôn do Backend tự tra từ Database.',
    accent: 'violet' as const,
  },
  {
    id: 'mem-cap-2',
    tag: 'Chặng 2 · Next.js 16 BFF',
    metaPrimary: 'Chống XSS Đánh cắp phiên',
    metaSecondary: 'HttpOnly Cookie',
    title: 'Tuyệt đối không lưu JWT vào localStorage trên ứng dụng Enterprise',
    description:
      'Lưu session token trong HttpOnly + Secure + SameSite Cookie tại tầng Next.js 16 BFF giúp JavaScript trên trình duyệt không thể đọc trộm ngay cả khi dính lỗ hổng XSS.',
    accent: 'cyan' as const,
  },
  {
    id: 'mem-cap-3',
    tag: 'Chặng 3 · Concurrency DB',
    metaPrimary: 'PostgreSQL 16 Atomic SQL',
    metaSecondary: '0% Bán âm kho',
    title: 'Gộp Kiểm tra và Trừ kho vào đúng 1 câu lệnh UPDATE ... WHERE qty >= req',
    description:
      'Đọc tồn kho lên RAM rồi kiểm tra if (stock >= qty) chắc chắn gây Race Condition ở mức READ_COMMITTED. Atomic Conditional Update kết hợp ràng buộc CHECK (available_qty >= 0) khóa dòng dưới 1ms.',
    accent: 'emerald' as const,
  },
  {
    id: 'mem-cap-4',
    tag: 'Chặng 4 · Idempotency UI',
    metaPrimary: 'Chống Trừ tiền 2 lần',
    metaSecondary: 'Client Intent Key',
    title: 'Giữ nguyên Idempotency-Key suốt lượt bấm, chỉ đổi UUID mới khi thành công',
    description:
      'Nếu sinh crypto.randomUUID() ngay trong hàm onClick, mỗi lần khách bấm đúp sẽ tạo ra 2 khóa khác nhau và vô hiệu hóa hoàn toàn chốt chặn chống trùng lặp trên Backend.',
    accent: 'amber' as const,
  },
  {
    id: 'mem-cap-5',
    tag: 'Chặng 5 · Spring Boot 3',
    metaPrimary: 'Transactional Outbox',
    metaSecondary: 'HikariCP < 25ms',
    title: 'Không bao giờ gọi HTTP hoặc Email bên trong hàm @Transactional',
    description:
      'Một API đối tác lag 3 giây sẽ khóa chết toàn bộ 25 kết nối HikariCP. Hãy ghi bảng orders và outbox_events trong cùng 1 transaction ngắn < 15ms, rồi gửi bất đồng bộ ở tiến trình nền.',
    accent: 'rose' as const,
  },
  {
    id: 'mem-cap-6',
    tag: 'Chặng 6 · Production AWS',
    metaPrimary: 'Zero-Downtime Deploy',
    metaSecondary: 'Testcontainers CI',
    title: 'Bật Graceful Shutdown và tách Liveness khỏi dịch vụ bên thứ 3',
    description:
      'Graceful Shutdown kết hợp ALB Connection Draining đảm bảo không khách nào nhận lỗi 502 khi deploy giữa trưa; đồng thời dùng Testcontainers 50 luồng để kiểm chứng SQL thật trên CI.',
    accent: 'violet' as const,
  },
];

export const CAPSTONE_STAGES: CapstoneStage[] = [
  {
    id: 'stage-1-requirements',
    stageNumber: 1,
    shortTitle: '1. Phân tích Yêu cầu & PRD',
    title: 'Bước 1: Phân tích Yêu cầu Nghiệp vụ, Edge Cases & Thiết kế Hợp đồng API',
    roleBadge: 'Senior Tech Lead / System Analyst',
    durationEstimate: 'Chặng 1/6 · Khởi tạo dự án',
    scenarioContext:
      'Ban giám đốc yêu cầu xây dựng hệ thống "NexOrder" phục vụ 50.000 đại lý và khách hàng đặt mua sản phẩm, kèm khung giờ Flash-Sale lúc 12:00 trưa (lưu lượng tăng đột biến gấp 15 lần). Một lập trình viên Junior khi nhận ticket thường mở IDE tạo bảng DB và code giao diện ngay. Ngược lại, một Senior sẽ dừng lại 48 giờ đầu để chất vấn các kịch bản biên (Edge Cases), chốt chỉ số SLA/NFR và khoá chặt API Contract trước khi viết dòng code đầu tiên.',
    businessRequirements: [
      'Người dùng xem danh mục sản phẩm, tồn kho theo thời gian thực và đặt đơn hàng có áp mã giảm giá.',
      'Chống tuyệt đối tình trạng bán âm kho (Overselling) khi 2.000 người cùng bấm "Mua ngay" món hàng chỉ còn 10 chiếc.',
      'Chống trừ tiền 2 lần (Double Charge) khi mạng 4G chập chờn khiến người dùng bấm nút Thanh toán liên tiếp 3 lần.',
      'Quản lý trạng thái đơn hàng minh bạch (CREATED -> PAYMENT_PENDING -> PAID -> FULFILLED hoặc CANCELLED/REFUNDED).',
    ],
    nonFunctionalTargets: [
      {
        metric: 'Độ trễ trang danh sách (LCP / P95 Read)',
        target: '< 250ms (API) · LCP < 1.2s',
        reason: 'Mỗi 100ms trễ làm giảm ~1% tỉ lệ chuyển đổi đơn hàng.',
      },
      {
        metric: 'Tải đỉnh Flash-Sale (Peak Write QPS)',
        target: '1.500 orders/giây · 0% Oversell',
        reason: 'Bán âm kho gây phạt hợp đồng B2B và khủng hoảng CSKH.',
      },
      {
        metric: 'Độ sẵn sàng (Availability SLA)',
        target: '99.95% (Multi-AZ, Zero-Downtime Deploy)',
        reason: 'Downtime 1 giờ khung cao điểm thiệt hại hàng trăm triệu đồng.',
      },
    ],
    adrQuestion:
      'Quyết định Kiến trúc #1 (ADR-001): Làm thế nào để đội Frontend (Next.js) và đội Backend (Spring Boot) làm việc song song mà không phải chờ nhau, đồng thời ngăn chặn lỗi lệch kiểu dữ liệu (Type Mismatch) khi ghép API?',
    adrOptions: [
      {
        id: 'A',
        title: 'Backend code xong tới đâu nhắn tin gửi JSON mẫu qua chat cho Frontend',
        archetype: 'Cách Junior / Ngây thơ',
        isRecommended: false,
        summary:
          'Không có tài liệu chuẩn; Backend đổi tên trường `totalPrice` thành `total_amount` mà quên báo làm sập trang Checkout.',
        whyChooseOrReject:
          'Loại bỏ: Gây nghẽn tiến độ (Frontend phải ngồi chờ Backend code xong) và 80% lỗi tích hợp chỉ phát hiện ở phút chót.',
        productionImpact: {
          latency: 'Chậm tiến độ sprint 30–50%',
          reliability: 'Rất thấp (Runtime TypeError trên trình duyệt)',
          maintainability: 'Không thể mở rộng khi team trên 4 người',
        },
      },
      {
        id: 'B',
        title: 'Xây dựng hệ thống GraphQL Federation đa tầng phức tạp ngay từ ngày đầu',
        archetype: 'Over-engineered (Quá đà)',
        isRecommended: false,
        summary:
          'Dựng Apollo Router, tách Schema Registry riêng khi sản phẩm mới chỉ có 12 endpoints REST cơ bản.',
        whyChooseOrReject:
          'Loại bỏ: Tăng độ phức tạp vận hành, khó tối ưu HTTP caching và N+1 resolver khi đội ngũ chưa thực sự cần GraphQL.',
        productionImpact: {
          latency: 'Tăng thêm 15–30ms tại tầng Gateway',
          reliability: 'Trung bình (dễ dính lỗi N+1 query)',
          maintainability: 'Tốn chi phí duy trì hạ tầng phụ',
        },
      },
      {
        id: 'C',
        title: 'Thiết kế Contract-First (OpenAPI 3.1 + Zod Schema + State Machine rõ ràng)',
        archetype: 'Chuẩn Senior Thực chiến',
        isRecommended: true,
        summary:
          'Chốt file OpenAPI YAML & Zod Schema trong ngày đầu tiên; sinh tự động TypeScript types cho Next.js và DTO interface cho Spring Boot.',
        whyChooseOrReject:
          'Chọn phương án này: Frontend dùng Mock Server theo đúng Contract để làm UI ngay lập tức; CI tự động báo lỗi nếu Backend trả sai kiểu dữ liệu.',
        productionImpact: {
          latency: '0ms overhead runtime, 2 team chạy song song 100%',
          reliability: 'Cao — bắt toàn bộ lỗi lệch trường ngay lúc Compile',
          maintainability: 'Tài liệu sống luôn đồng bộ với source code',
        },
      },
    ],
    steps: [
      {
        id: 's1-step1',
        stepNumber: 'Bước 1.1',
        title: 'Thiết kế Máy trạng thái Đơn hàng (Order State Machine) chặt chẽ',
        whyThisWay:
          'Đơn hàng liên quan trực tiếp đến tiền và tồn kho. Khi định nghĩa rõ tập trạng thái hợp lệ và các phép chuyển tiếp (Transitions) được phép, hệ thống không bao giờ rơi vào cảnh một đơn đã `CANCELLED` lại bị webhook thanh toán muộn chuyển ngược thành `PAID` mà không hoàn kho.',
        whyNotThatWay:
          'Tuyệt đối KHÔNG dùng các cột boolean rời rạc như `isPaid: boolean`, `isCancelled: boolean`, `isShipped: boolean`. 3 cột boolean tạo ra 8 tổ hợp, trong đó có những tổ hợp vô lý như `isPaid = false` nhưng `isShipped = true` và `isCancelled = true`!',
        juniorPitfallCode: `// ❌ Cách Junior: Dùng nhiều cờ boolean rời rạc
// Hậu quả: Có thể vừa isCancelled = true vừa isShipped = true!
interface NaiveOrder {
  id: string;
  isPaid: boolean;
  isShipped: boolean;
  isCancelled: boolean;
  isRefunded: boolean;
}`,
        seniorProductionCode: `// ✅ Cách Senior: Dùng Explicit State Machine & kiểm tra chuyển trạng thái
export type OrderStatus =
  | 'PENDING_PAYMENT'
  | 'PAID'
  | 'FULFILLED'
  | 'CANCELLED'
  | 'REFUNDED';

const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  PENDING_PAYMENT: ['PAID', 'CANCELLED'],
  PAID: ['FULFILLED', 'REFUNDED'],
  FULFILLED: ['REFUNDED'],
  CANCELLED: [], // Trạng thái kết thúc (Terminal State)
  REFUNDED: [],  // Trạng thái kết thúc (Terminal State)
};

export function assertValidTransition(from: OrderStatus, to: OrderStatus) {
  if (!ALLOWED_TRANSITIONS[from].includes(to)) {
    throw new Error(\`Chuyển trạng thái bất hợp pháp: \${from} -> \${to}\`);
  }
}`,
        filePath: 'packages/domain/order-state-machine.ts',
        language: 'TypeScript',
        productionLesson:
          'Tại các công ty Fintech/E-commerce lớn, mọi bảng nghiệp vụ lõi đều bắt buộc có State Machine kiểm soát chặt các trạng thái đầu cuối (Terminal States).',
      },
      {
        id: 's1-step2',
        stepNumber: 'Bước 1.2',
        title: 'Khoá chặt Hợp đồng API (API Contract) với Zod & Idempotency Key',
        whyThisWay:
          'Yêu cầu bắt buộc mọi request tạo đơn phải đính kèm `idempotencyKey` (UUID v4 sinh từ client khi mở form hoặc bấm nút) và danh sách mặt hàng đã qua kiểm định số lượng nguyên dương, dùng tiền tệ kiểu số nguyên (đơn vị xu/VNĐ) thay vì số thực.',
        whyNotThatWay:
          'KHÔNG bao giờ nhận giá sản phẩm (`unitPrice`) từ phía trình duyệt gửi lên để tính tổng tiền! Hacker chỉ cần mở DevTools sửa `unitPrice: 1` là mua được iPhone với giá 1 đồng. Server chỉ nhận `productId` và `quantity`, rồi tự tra giá từ DB.',
        juniorPitfallCode: `// ❌ Cách Junior: Tin tưởng tổng tiền do Client tính sẵn gửi lên
// Lỗ hổng bảo mật nghiêm trọng: User sửa payload JSON để mua hàng giá 0đ
export interface BadCreateOrderPayload {
  userId: string;        // ❌ Lấy từ body thay vì từ Session/JWT!
  items: { productId: string; quantity: number; price: number }[];
  totalAmount: number;   // ❌ Server tin luôn số này!
}`,
        seniorProductionCode: `// ✅ Cách Senior: Chỉ nhận ID & số lượng, bắt buộc có Idempotency-Key
import { z } from 'zod';

export const CreateOrderRequestSchema = z.object({
  idempotencyKey: z.string().uuid('Idempotency-Key phải là UUID hợp lệ'),
  branchId: z.string().min(1),
  couponCode: z.string().trim().max(32).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1, 'Đơn hàng phải có ít nhất 1 sản phẩm')
    .max(50),
});

export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>;`,
        filePath: 'packages/contracts/order.contract.ts',
        language: 'TypeScript',
        productionLesson:
          'Nguyên tắc Zero-Trust ở biên API: Danh tính người dùng chỉ lấy từ Token đã xác thực, giá tiền chỉ lấy từ Database trên Server.',
      },
    ],
    prReviewChallenge: {
      id: 'cap-s1-q1',
      question:
        '[Senior PR Review #1] Một đồng nghiệp gửi Pull Request thiết kế payload API `POST /api/v1/orders` gồm `{ userId, items: [{ productId, qty, unitPrice }], totalDiscount }`. Bạn sẽ yêu cầu sửa điểm nào ngay lập tức trước khi cho phép code tiếp?',
      options: [
        {
          key: 'A',
          text: 'Đổi tên trường qty thành quantity cho đẹp, các trường khác giữ nguyên',
        },
        {
          key: 'B',
          text: 'Bỏ ngay userId, unitPrice và totalDiscount khỏi request body; userId phải trích xuất từ Auth Session/JWT trên server, còn giá và khuyến mãi phải do Backend tự tính từ Database kèm bắt buộc header/trường Idempotency-Key',
        },
        {
          key: 'C',
          text: 'Mã hóa base64 trường unitPrice ở trình duyệt trước khi gửi lên',
        },
        {
          key: 'D',
          text: 'Chuyển từ POST sang GET để tận dụng bộ nhớ đệm trình duyệt',
        },
      ],
      correctKey: 'B',
      explanation:
        'Chuẩn xác! Nhận `userId` từ body cho phép kẻ tấn công đặt hàng giả danh người khác (IDOR), còn nhận `unitPrice`/`totalDiscount` từ client cho phép thao túng giá. Mọi thông tin định danh và giá trị tài chính phải do Server quyết định.',
    },
    dodChecklist: [
      {
        id: 'dod-s1-1',
        label: 'Đã chốt bảng chỉ số phi chức năng (SLA 99.95%, P95 < 250ms, 0% Oversell)',
        artifact: 'docs/prd-nfr-sla.md',
      },
      {
        id: 'dod-s1-2',
        label: 'Đã thiết kế Order State Machine không dùng cờ boolean rời rạc',
        artifact: 'packages/domain/order-state-machine.ts',
      },
      {
        id: 'dod-s1-3',
        label: 'Đã định nghĩa API Contract loại bỏ giá tiền/userId khỏi Client Request và bắt buộc Idempotency-Key',
        artifact: 'packages/contracts/order.contract.ts',
      },
    ],
  },
  {
    id: 'stage-2-architecture',
    stageNumber: 2,
    shortTitle: '2. Kiến trúc Hệ thống & BFF',
    title: 'Bước 2: Thiết kế Kiến trúc Tổng thể — Next.js BFF + Spring Boot + Redis',
    roleBadge: 'Principal / Senior Solutions Architect',
    durationEstimate: 'Chặng 2/6 · System Design',
    scenarioContext:
      'Sau khi có PRD và API Contract, câu hỏi lớn tiếp theo là: Chọn kiến trúc nào để phục vụ 50.000 DAU và chịu được đỉnh Flash-Sale 1.500 đơn/giây mà một đội 5–8 kỹ sư vẫn dễ dàng bảo trì, debug và triển khai? Rất nhiều dự án thất bại vì chia nhỏ 20 Microservices quá sớm hoặc ngược lại đẩy toàn bộ logic gọi 5 API rời rạc xuống trình duyệt.',
    businessRequirements: [
      'Trang chủ và trang Chi tiết sản phẩm phải đạt điểm SEO tối đa và hiển thị nội dung đầu tiên dưới 1 giây trên mạng 4G.',
      'Thông tin nhạy cảm (Internal Service URLs, JWT Signing Keys, thông tin biên lợi nhuận đại lý) không được phép xuất hiện trên DevTools Network của trình duyệt.',
      'Khi hệ thống khuyến mãi hoặc gửi email gặp sự cố chậm, luồng đặt hàng chính vẫn phải hoạt động bình thường (Graceful Degradation).',
    ],
    nonFunctionalTargets: [
      {
        metric: 'Tỉ lệ giảm tải cho Database nhờ Redis Cache',
        target: '>= 90% luồng đọc (Read Hit Rate)',
        reason: '95% traffic vào giờ Flash-Sale là người dùng F5 xem sản phẩm và tồn kho.',
      },
      {
        metric: 'Số cuộc gọi mạng từ Trình duyệt khi mở trang',
        target: '1 HTTP Stream duy nhất (RSC)',
        reason: 'Loại bỏ hoàn toàn Client-side Waterfall trên thiết bị di động.',
      },
      {
        metric: 'Bảo mật Token xác thực',
        target: 'HttpOnly + Secure + SameSite Cookie',
        reason: 'Ngăn chặn hoàn toàn mã độc XSS đánh cắp token từ localStorage.',
      },
    ],
    adrQuestion:
      'Quyết định Kiến trúc #2 (ADR-002): Tổ chức kiến trúc giữa Frontend và Backend như thế nào để vừa tối ưu tốc độ tải trang, vừa bảo mật, vừa không làm đội ngũ kiệt sức vì vận hành?',
    adrOptions: [
      {
        id: 'A',
        title: 'React SPA thuần gọi trực tiếp 6 dịch vụ Backend qua CORS + lưu JWT trong localStorage',
        archetype: 'Cách Junior / Ngây thơ',
        isRecommended: false,
        summary:
          'Trình duyệt tải cục JS 2MB, sau đó bắn 6 request tuần tự (Auth -> Product -> Stock -> Promo -> Cart -> User) và lưu token vào localStorage.',
        whyChooseOrReject:
          'Loại bỏ: Dính lỗi Waterfall làm LCP > 4.5s, lộ toàn bộ cấu trúc API nội bộ và dễ bị XSS lấy cắp toàn bộ JWT trong localStorage.',
        productionImpact: {
          latency: 'Chậm (4–6 vòng lặp mạng nối tiếp từ điện thoại người dùng)',
          reliability: 'Kém khi mạng di động yếu hoặc rớt 1 trong 6 request',
          maintainability: 'Phải cấu hình CORS phức tạp trên mọi service',
        },
      },
      {
        id: 'B',
        title: 'Tách ngay 18 Microservices (Order, Cart, Auth, Stock, Price...) + Service Mesh Istio',
        archetype: 'Over-engineered (Quá đà)',
        isRecommended: false,
        summary:
          'Mỗi bảng DB tách thành 1 repo riêng, giao tiếp qua gRPC/Kafka với Distributed Saga ngay từ ngày đầu khi team chỉ có 6 người.',
        whyChooseOrReject:
          'Loại bỏ: Chi phí vận hành K8s, debug lỗi phân tán và độ trễ mạng liên service sẽ nghiền nát tốc độ phát triển tính năng của team.',
        productionImpact: {
          latency: 'Tăng độ trễ do serialization qua nhiều hop mạng',
          reliability: 'Rủi ro Cascading Failure cao nếu thiếu Circuit Breaker chuẩn',
          maintainability: 'Quá tải vận hành cho đội ngũ dưới 20 kỹ sư',
        },
      },
      {
        id: 'C',
        title: 'Next.js App Router làm tầng BFF + Spring Boot Modular Monolith + Redis Cache-Aside',
        archetype: 'Chuẩn Senior Thực chiến',
        isRecommended: true,
        summary:
          'Next.js Server Component gom dữ liệu trong mạng nội bộ AWS (< 2ms latency), quản lý phiên bằng HttpOnly Cookie; Spring Boot tách module sạch theo domain, dễ dàng tách riêng module nóng khi cần.',
        whyChooseOrReject:
          'Chọn phương án này: Đạt tốc độ phát triển nhanh của Monolith, cấu trúc code rõ ràng theo biên domain, bảo mật tuyệt đối ở tầng BFF và chịu tải lớn nhờ Redis + Stateless Containers.',
        productionImpact: {
          latency: 'TTFB < 95ms, gom API ngay trên mạng nội bộ tốc độ cao',
          reliability: 'Rất cao — Transaction ACID trong 1 DB + Outbox cho tác vụ nền',
          maintainability: '1 repo Frontend/BFF + 1 repo Backend Modular dễ onboard',
        },
      },
    ],
    steps: [
      {
        id: 's2-step1',
        stepNumber: 'Bước 2.1',
        title: 'Thiết kế luồng Xác thực an toàn: HttpOnly Cookie ở BFF -> Internal JWT xuống Spring Boot',
        whyThisWay:
          'Trình duyệt chỉ giữ `HttpOnly, Secure, SameSite=Lax` cookie nên JavaScript phía client (kể cả khi bị dính lỗ hổng XSS từ thư viện thứ 3) không bao giờ đọc được token. Khi trình duyệt gọi lên Next.js Server Component hoặc Server Action, tầng BFF của Next.js mới đính kèm Bearer Token nội bộ gọi sang Spring Boot trong mạng Private Subnet.',
        whyNotThatWay:
          'KHÔNG lưu `accessToken` hay `refreshToken` trong `window.localStorage` hoặc `sessionStorage`. Chỉ cần 1 đoạn script quảng cáo hoặc tiện ích mở rộng bị nhiễm mã độc thực thi `localStorage.getItem("token")`, toàn bộ tài khoản đại lý B2B sẽ bị chiếm quyền.',
        juniorPitfallCode: `// ❌ Cách Junior: Lưu JWT trực tiếp vào localStorage ở Client
'use client';
export async function loginAndSaveToken(email: string, pass: string) {
  const res = await fetch('https://api.company.com/login', {
    method: 'POST',
    body: JSON.stringify({ email, pass }),
  });
  const { token } = await res.json();
  // ❌ Bất kỳ script XSS nào trên trang cũng đọc được dòng này!
  localStorage.setItem('jwt_token', token);
}`,
        seniorProductionCode: `// ✅ Cách Senior: Next.js BFF thiết lập HttpOnly Cookie & gọi nội bộ
import { cookies } from 'next/headers';
import 'server-only';

export async function fetchFromSpringBackend<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('nexorder_session')?.value;

  const response = await fetch(\`\${process.env.INTERNAL_SPRING_API_URL}\${path}\`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(sessionToken ? { Authorization: \`Bearer \${sessionToken}\` } : {}),
      'X-Bff-Source': 'nextjs-web-app',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(\`Backend error \${response.status} on \${path}\`);
  }
  return response.json() as Promise<T>;
}`,
        filePath: 'apps/web/lib/bff/spring-client.ts',
        language: 'TypeScript',
        productionLesson:
          'Kiến trúc BFF biến toàn bộ hệ thống Spring Boot phía sau thành Private Services nằm trong Private Subnet của AWS VPC — không mở bất kỳ cổng public nào trực tiếp ra Internet.',
      },
      {
        id: 's2-step2',
        stepNumber: 'Bước 2.2',
        title: 'Phân tách cấu trúc Modular Monolith theo Domain (Feature-Sliced) thay vì gộp chung theo tầng kỹ thuật',
        whyThisWay:
          'Chia package theo từng miền nghiệp vụ (`catalog`, `inventory`, `ordering`, `payment`) giúp mỗi module chỉ giao tiếp với nhau qua Public Service Interface hoặc Domain Event. Sau này nếu module `inventory` cần tách thành microservice riêng, bạn chỉ cần nhấc đúng thư mục `inventory` ra mà không phải gỡ rối hàng trăm file đan chéo.',
        whyNotThatWay:
          'Tránh gom toàn bộ 80 class vào chung 3 thư mục khổng lồ `controllers/`, `services/`, `repositories/` (Package-by-Layer truyền thống) khiến `OrderService` gọi thẳng `InventoryRepository` và `UserRepository` tạo thành một khối "Big Ball of Mud" không thể tách rời.',
        juniorPitfallCode: `// ❌ Package-by-Layer truyền thống dễ dẫn tới phụ thuộc chéo hỗn loạn
src/main/java/com/nexorder/
  ├── controllers/   (40 controllers trộn lẫn)
  ├── services/      (OrderService chọc thẳng vào CartRepo, UserRepo, StockRepo)
  ├── repositories/  (50 repositories ai cũng gọi được)
  └── entities/      (Toàn bộ bảng liên kết @ManyToMany chằng chịt)`,
        seniorProductionCode: `// ✅ Package-by-Domain (Modular Monolith chuẩn doanh nghiệp)
src/main/java/com/nexorder/
  ├── catalog/       (Public API: CatalogQueryService | Internal: ProductRepo)
  ├── inventory/     (Public API: StockReservationService | Internal: StockRepo)
  ├── ordering/      (Public API: OrderCommandService | Outbox Publisher)
  ├── payment/       (Public API: PaymentGatewayAdapter | WebhookVerifier)
  └── shared/        (ProblemDetail ExceptionHandler, TraceIdFilter, OutboxPoller)`,
        filePath: 'services/core-api/ARCHITECTURE.txt',
        language: 'Architecture',
        productionLesson:
          'Dùng Spring Modulith hoặc ArchUnit trong CI để cấm tuyệt đối việc module `ordering` import trực tiếp `Repository` nội bộ của module `inventory`.',
      },
    ],
    prReviewChallenge: {
      id: 'cap-s2-q1',
      question:
        '[Senior Architecture Review #2] Khi thiết kế luồng tải trang Chi tiết Đơn hàng cần dữ liệu từ 3 nguồn (Thông tin Đơn, Trạng thái Vận chuyển, Lịch sử Thanh toán), cách tổ chức nào đạt độ trễ thấp nhất và an toàn nhất?',
      options: [
        {
          key: 'A',
          text: 'Để trình duyệt gọi 3 API nối tiếp nhau trong useEffect sau khi trang đã hydrate xong',
        },
        {
          key: 'B',
          text: 'Thực hiện Promise.all ngay trong Next.js Server Component (tầng BFF) gọi sang cụm Spring Boot qua mạng nội bộ AWS, kết hợp bọc <Suspense> cho phần Lịch sử Thanh toán nếu dịch vụ đối tác trả chậm',
        },
        {
          key: 'C',
          text: 'Mở kết nối trực tiếp từ trình duyệt tới PostgreSQL qua WebSocket',
        },
        {
          key: 'D',
          text: 'Nhúng toàn bộ dữ liệu tất cả đơn hàng của công ty vào file bundle JS lúc build',
        },
      ],
      correctKey: 'B',
      explanation:
        'Chính xác! Gọi song song `Promise.all` từ Server Component ở tầng BFF tận dụng băng thông nội bộ datacenter (< 2ms mỗi hop) và kết hợp `<Suspense>` Streaming giúp người dùng thấy ngay thông tin đơn hàng mà không bị block bởi dịch vụ bên thứ 3.',
    },
    dodChecklist: [
      {
        id: 'dod-s2-1',
        label: 'Đã thiết lập tầng BFF trên Next.js sử dụng HttpOnly Cookie và ẩn Spring Boot vào Private Subnet',
        artifact: 'apps/web/lib/bff/spring-client.ts',
      },
      {
        id: 'dod-s2-2',
        label: 'Đã phân chia cấu trúc dự án theo Domain/Feature-Sliced thay vì trộn lẫn toàn bộ Repository',
        artifact: 'services/core-api/src/main/java/com/nexorder',
      },
      {
        id: 'dod-s2-3',
        label: 'Đã thiết kế chiến lược Redis Cache-Aside cho danh mục sản phẩm (TTL 60s + Invalidate khi đổi giá)',
        artifact: 'docs/adr-002-caching-and-bff.md',
      },
    ],
  },
  {
    id: 'stage-3-database',
    stageNumber: 3,
    shortTitle: '3. Database & Chống Oversell',
    title: 'Bước 3: Thiết kế Database PostgreSQL, Indexing & Chống Race Condition',
    roleBadge: 'Senior Database & Backend Engineer',
    durationEstimate: 'Chặng 3/6 · Data Layer',
    scenarioContext:
      'Đây là nơi phân định rõ nhất giữa một lập trình viên mới ra trường và một Senior thực chiến. Trong khung giờ Flash-Sale 12:00, có 800 request cùng mua mã sản phẩm `SKU-99` hiện chỉ còn đúng 5 sản phẩm trong kho. Nếu bạn viết code theo kiểu đọc số lượng lên biến Java rồi kiểm tra `if (stock >= qty)` mới trừ, cả 800 request sẽ cùng đọc thấy `stock = 5` và bán lố 795 đơn hàng!',
    businessRequirements: [
      'Đảm bảo số lượng tồn kho khả dụng (`available_qty`) không bao giờ âm dưới mọi mức độ tải đồng thời (Concurrency).',
      'Mọi yêu cầu tạo đơn có cùng `idempotency_key` chỉ được tạo đúng 1 bản ghi đơn hàng duy nhất trong Database.',
      'Truy vấn lịch sử đơn hàng của một đại lý (trong bảng 50 triệu dòng) theo thứ tự mới nhất phải phản hồi dưới 5ms.',
    ],
    nonFunctionalTargets: [
      {
        metric: 'Thời gian giữ Lock trên dòng Inventory',
        target: '< 2ms (Single Atomic SQL Statement)',
        reason: 'Giữ lock lâu làm nghẽn toàn bộ HikariCP Connection Pool.',
      },
      {
        metric: 'Truy vấn phân trang danh sách đơn hàng',
        target: 'Index Scan < 3ms (Keyset Pagination)',
        reason: 'OFFSET 100000 sẽ bắt PostgreSQL quét và vứt bỏ 100.000 dòng.',
      },
      {
        metric: 'Kiểu dữ liệu tiền tệ',
        target: 'BIGINT (đơn vị nhỏ nhất) hoặc NUMERIC(18,2)',
        reason: 'Kiểu FLOAT/DOUBLE gây sai số dấu phẩy động (`0.1 + 0.2 != 0.3`).',
      },
    ],
    adrQuestion:
      'Quyết định Kiến trúc #3 (ADR-003): Chọn cơ chế nào để trừ tồn kho an toàn khi hàng nghìn người cùng đặt mua 1 sản phẩm hot trong khung giờ Flash-Sale?',
    adrOptions: [
      {
        id: 'A',
        title: 'Đọc `SELECT stock` lên bộ nhớ ứng dụng, kiểm tra `if (stock >= qty)` rồi gọi `save()`',
        archetype: 'Cách Junior / Ngây thơ',
        isRecommended: false,
        summary:
          'Hai hoặc hàng trăm luồng chạy song song cùng đọc thấy `stock = 5` trước khi luồng đầu tiên kịp ghi xuống DB (Lỗi Time-of-Check to Time-of-Use / Lost Update).',
        whyChooseOrReject:
          'Loại bỏ tuyệt đối: Chắc chắn 100% gây bán âm kho (Overselling) ngay khi có từ 2 người bấm mua cùng lúc.',
        productionImpact: {
          latency: 'Nhanh nhưng kết quả sai lệch hoàn toàn',
          reliability: 'Thảm họa dữ liệu — tồn kho âm hàng trăm đơn vị',
          maintainability: 'Phải viết script đối soát và xin lỗi khách hàng',
        },
      },
      {
        id: 'B',
        title: 'Bật mức cô lập `SERIALIZABLE` cho toàn bộ Database hoặc khóa cả bảng `LOCK TABLE`',
        archetype: 'Over-engineered (Quá đà)',
        isRecommended: false,
        summary:
          'Khóa toàn bộ bảng `inventory` mỗi khi có 1 người mua hàng để bắt mọi giao dịch khác kể cả mua sản phẩm khác phải xếp hàng.',
        whyChooseOrReject:
          'Loại bỏ: Biến hệ thống đa luồng thành đơn luồng; người mua sản phẩm B cũng bị treo vì người mua sản phẩm A đang giữ lock bảng.',
        productionImpact: {
          latency: 'Tăng vọt lên 5.000ms+, hàng loạt request bị Timeout',
          reliability: 'Sập dịch vụ vì cạn kiệt Connection Pool',
          maintainability: 'Liên tục phát sinh lỗi SerializationFailure',
        },
      },
      {
        id: 'C',
        title: 'Atomic Conditional UPDATE (`WHERE available_qty >= :qty`) + Unique Constraint trên `idempotency_key`',
        archetype: 'Chuẩn Senior Thực chiến',
        isRecommended: true,
        summary:
          'Gộp bước kiểm tra điều kiện và bước trừ kho vào cùng 1 câu lệnh `UPDATE` nguyên tử ở tầng PostgreSQL kèm ràng buộc `CHECK (available_qty >= 0)`.',
        whyChooseOrReject:
          'Chọn phương án này: PostgreSQL tự động khóa cấp dòng (Row-level Lock) chỉ trong ~0.3ms lúc thực thi câu lệnh UPDATE và đánh giá lại điều kiện `WHERE`; nếu trả về `0 rows affected` tức là vừa hết hàng.',
        productionImpact: {
          latency: '< 1.5ms mỗi lần trừ kho, không giữ lock qua mạng',
          reliability: 'Đảm bảo tuyệt đối 0% Oversell ngay cả ở mức tải cực đại',
          maintainability: 'Ngắn gọn, dễ hiểu, có thêm chốt chặn CHECK constraint ở DB',
        },
      },
    ],
    steps: [
      {
        id: 's3-step1',
        stepNumber: 'Bước 3.1',
        title: 'Trừ kho nguyên tử (Atomic Conditional Update) chống Race Condition 100%',
        whyThisWay:
          'Trong PostgreSQL, một câu lệnh `UPDATE ... SET available_qty = available_qty - :qty WHERE product_id = :productId AND available_qty >= :qty` là nguyên tử (Atomic). Nếu 100 luồng cùng chạy câu lệnh này cho 1 sản phẩm chỉ còn 5 cái, PostgreSQL sẽ tuần tự hóa việc cập nhật đúng trên dòng đó: 5 luồng đầu tiên nhận về `updatedRows = 1`, luồng thứ 6 thấy `available_qty = 0 < :qty` nên nhận về `updatedRows = 0` và báo hết hàng ngay lập tức.',
        whyNotThatWay:
          'Nếu bạn dùng `SELECT ... FOR UPDATE` ở đầu một hàm dài rồi sau đó mới tính toán khuyến mãi, gọi dịch vụ khác rồi mới `UPDATE`, dòng sản phẩm hot đó sẽ bị khóa cứng suốt 100–300ms, làm nghẽn toàn bộ các khách hàng khác.',
        juniorPitfallCode: `-- ❌ Cách Junior: Tách rời bước Đọc và bước Ghi trong code
-- Luồng A và Luồng B cùng đọc ở thời điểm t1 -> cùng thấy available_qty = 1
SELECT available_qty FROM inventory WHERE product_id = 'p-101';

-- Ở thời điểm t2, cả A và B đều chạy lệnh ghi đè hoặc trừ -> âm kho!
UPDATE inventory SET available_qty = available_qty - 1
WHERE product_id = 'p-101';`,
        seniorProductionCode: `-- ✅ Cách Senior: Atomic Conditional UPDATE + Ràng buộc CHECK tại bảng
CREATE TABLE inventory (
  product_id UUID PRIMARY KEY,
  available_qty INT NOT NULL CHECK (available_qty >= 0),
  version BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Câu lệnh duy nhất vừa kiểm tra vừa trừ kho an toàn tuyệt đối:
UPDATE inventory
SET available_qty = available_qty - :requestedQty,
    version = version + 1,
    updated_at = NOW()
WHERE product_id = :productId
  AND available_qty >= :requestedQty;
-- Nếu số dòng cập nhật (affected rows) == 0 -> Ném OutOfStockException!`,
        filePath: 'services/core-api/db/migrations/V1__inventory_atomic.sql',
        language: 'SQL',
        productionLesson:
          'Luôn đặt thêm `CHECK (available_qty >= 0)` trên bảng Database như chốt bảo vệ cuối cùng (Defense in Depth) để không một bug ứng dụng nào có thể ghi số âm xuống đĩa.',
      },
      {
        id: 's3-step2',
        stepNumber: 'Bước 3.2',
        title: 'Thiết kế bảng Đơn hàng có Unique Idempotency Key & Composite Index cho Keyset Pagination',
        whyThisWay:
          'Cột `idempotency_key UUID NOT NULL UNIQUE` đảm bảo ở cấp độ Engine cơ sở dữ liệu rằng dù client có retry 10 lần vì rớt mạng, không bao giờ có 2 đơn hàng trùng nhau được sinh ra. Đồng thời, Composite Index `(user_id, created_at DESC, id DESC)` phục vụ hoàn hảo cho truy vấn lấy danh sách đơn hàng của user theo kiểu Keyset Pagination (`WHERE user_id = $1 AND (created_at, id) < ($2, $3) ORDER BY created_at DESC, id DESC LIMIT 20`).',
        whyNotThatWay:
          'Đừng tạo 2 index đơn lẻ riêng biệt trên `(user_id)` và `(created_at)` rồi dùng `OFFSET 50000 LIMIT 20` — PostgreSQL sẽ phải đọc rồi gộp bitmap và sắp xếp lại trên RAM rất tốn kém khi bảng đạt hàng chục triệu bản ghi.',
        juniorPitfallCode: `-- ❌ Cách Junior: Thiếu Unique Idempotency & dùng OFFSET sâu
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255),
  total FLOAT, -- ❌ Sai số dấu phẩy động!
  status VARCHAR(50),
  created_at TIMESTAMP
);

-- ❌ Chậm dần đều khi khách hàng hoặc admin lật sang trang thứ 2.000:
SELECT * FROM orders WHERE user_id = 'u1'
ORDER BY created_at DESC LIMIT 20 OFFSET 40000;`,
        seniorProductionCode: `-- ✅ Cách Senior: Chuẩn kiểu tiền tệ, Idempotency UNIQUE & Keyset Index
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  idempotency_key UUID NOT NULL UNIQUE,
  status VARCHAR(32) NOT NULL,
  total_amount_vnd BIGINT NOT NULL CHECK (total_amount_vnd >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Composite Index tối ưu cho lọc theo user + sắp xếp thời gian giảm dần
CREATE INDEX idx_orders_user_created_id
  ON orders (user_id, created_at DESC, id DESC);

-- Truy vấn Keyset Pagination tốc độ O(log N) ổn định < 1.5ms ở mọi trang:
SELECT id, status, total_amount_vnd, created_at
FROM orders
WHERE user_id = :userId
  AND (created_at, id) < (:cursorCreatedAt, :cursorId)
ORDER BY created_at DESC, id DESC
LIMIT 20;`,
        filePath: 'services/core-api/db/migrations/V2__orders_and_indexes.sql',
        language: 'SQL',
        productionLesson:
          'Khi thiết kế Composite Index, luôn tuân thủ quy tắc ESR (Equality -> Sort -> Range): cột so sánh bằng (`user_id = ...`) đứng trước, cột sắp xếp/con trỏ (`created_at DESC, id DESC`) đứng sau.',
      },
    ],
    prReviewChallenge: {
      id: 'cap-s3-q1',
      question:
        '[Senior DB Review #3] Một lập trình viên viết code trừ tồn kho bằng cách gọi `int stock = repo.getStock(id); if (stock >= qty) repo.setStock(id, stock - qty);` bên trong hàm `@Transactional` với mức cô lập mặc định `READ_COMMITTED` của PostgreSQL. Chuyện gì xảy ra khi 50 request chạy đồng thời vào lúc còn 1 sản phẩm?',
      options: [
        {
          key: 'A',
          text: '@Transactional với READ_COMMITTED tự động chặn không cho 2 luồng đọc cùng lúc nên hoàn toàn an toàn',
        },
        {
          key: 'B',
          text: 'Xảy ra lỗi Lost Update / Race Condition: nhiều luồng cùng đọc thấy stock = 1 trước khi luồng đầu tiên commit, dẫn đến nhiều đơn hàng cùng được tạo thành công và tồn kho bị ghi đè sai lệch',
        },
        {
          key: 'C',
          text: 'PostgreSQL tự động chuyển hàm Java thành câu lệnh Atomic Update',
        },
        {
          key: 'D',
          text: 'Chỉ có luồng cuối cùng thành công, 49 luồng đầu tự động bị hủy',
        },
      ],
      correctKey: 'B',
      explanation:
        'Chính xác! Mức cô lập mặc định `READ_COMMITTED` trong PostgreSQL KHÔNG khóa dòng khi thực hiện lệnh `SELECT` thông thường. Nhiều luồng sẽ cùng đọc thấy `stock = 1` và cùng vượt qua câu lệnh `if`, gây bán lố (Overselling).',
    },
    dodChecklist: [
      {
        id: 'dod-s3-1',
        label: 'Đã áp dụng Atomic Conditional UPDATE kèm CHECK (available_qty >= 0) cho bảng tồn kho',
        artifact: 'services/core-api/db/migrations/V1__inventory_atomic.sql',
      },
      {
        id: 'dod-s3-2',
        label: 'Đã gắn ràng buộc UNIQUE trên cột idempotency_key của bảng orders',
        artifact: 'services/core-api/db/migrations/V2__orders_and_indexes.sql',
      },
      {
        id: 'dod-s3-3',
        label: 'Đã tạo Composite Index (user_id, created_at DESC, id DESC) và áp dụng Keyset Pagination',
        artifact: 'services/core-api/db/migrations/V2__orders_and_indexes.sql',
      },
    ],
  },
  {
    id: 'stage-4-frontend-nextjs',
    stageNumber: 4,
    shortTitle: '4. Frontend Next.js 16 & RSC',
    title: 'Bước 4: Xây dựng Frontend Next.js 16 App Router — DAL, Streaming & Server Actions',
    roleBadge: 'Senior Frontend / Fullstack Engineer',
    durationEstimate: 'Chặng 4/6 · Frontend Implementation',
    scenarioContext:
      'Bây giờ ta bước vào xây dựng giao diện Next.js App Router cho trang Đặt hàng & Quản lý Đơn hàng. Yêu cầu từ Tech Lead: Bundle JS tải lần đầu của trang phải dưới 100KB, không được để lộ cấu trúc DTO nội bộ của Backend ra trình duyệt, khung trang phải hiển thị ngay dưới 100ms dù API lịch sử khuyến mãi phản hồi chậm, và nút "Đặt hàng ngay" phải phản hồi tức thì kèm chống bấm đúp.',
    businessRequirements: [
      'Hiển thị danh sách sản phẩm và tồn kho cực nhanh bằng Server Component, chỉ đẩy phần nút bấm giỏ hàng và modal đặt hàng xuống Client Component ở nút lá.',
      'Khi người dùng bấm "Xác nhận Đặt hàng", nút bấm phải khóa trạng thái pending ngay lập tức, giữ nguyên `idempotencyKey` nếu người dùng bấm thử lại khi mạng rớt.',
      'Sau khi đặt hàng thành công, danh sách đơn hàng và số lượng tồn kho trên giao diện tự động làm mới mà không cần reload trắng toàn trang.',
    ],
    nonFunctionalTargets: [
      {
        metric: 'First Load Client JS của route `/orders`',
        target: '< 95 KB (gzipped)',
        reason: 'Giữ `' + 'use client' + '` ở đúng nút lá thay vì đặt ở `page.tsx`.',
      },
      {
        metric: 'Thời gian hiển thị khung trang (TTFB)',
        target: '< 100ms nhờ Streaming <Suspense>',
        reason: 'Không để 1 API phụ chậm làm trắng toàn bộ màn hình.',
      },
      {
        metric: 'Kiểm soát rò rỉ dữ liệu Server',
        target: '100% file truy cập dữ liệu có `import "server-only"`',
        reason: 'Ngăn việc vô tình import hàm server vào Client Component.',
      },
    ],
    adrQuestion:
      'Quyết định Kiến trúc #4 (ADR-004): Làm thế nào để kết hợp một khung Giao diện Tương tác (như Drawer/Tabs cần `useState`) với phần Nội dung Nặng lấy từ Server (như Bảng phân tích giá & Tồn kho đại lý) mà không kéo toàn bộ code nặng xuống Client JS Bundle?',
    adrOptions: [
      {
        id: 'A',
        title: 'Đặt `"use client"` ở ngay đầu file `app/orders/page.tsx` cho tiện dùng `useState` và `useEffect`',
        archetype: 'Cách Junior / Ngây thơ',
        isRecommended: false,
        summary:
          'Biến toàn bộ trang và mọi component con được import vào trang thành Client Component, đồng thời phải fetch dữ liệu từ trình duyệt sau khi hydrate.',
        whyChooseOrReject:
          'Loại bỏ: Làm phình bundle JS thêm hàng trăm KB, mất toàn bộ lợi thế Server Component và gây hiệu ứng spinner giật cục (Layout Shift).',
        productionImpact: {
          latency: 'LCP chậm thêm 800–1.500ms trên thiết bị di động',
          reliability: 'Dễ lộ logic xử lý dữ liệu xuống trình duyệt',
          maintainability: 'Phải tự viết thêm API route trung gian cho mọi đoạn fetch',
        },
      },
      {
        id: 'B',
        title: 'Đồng bộ hóa toàn bộ dữ liệu Server vào một Redux Store toàn cục với hàng chục slice phức tạp',
        archetype: 'Over-engineered (Quá đà)',
        isRecommended: false,
        summary:
          'Copy toàn bộ dữ liệu đã có sẵn ở Server Component sang Redux client store, viết action/saga/selector cho cả những dữ liệu tĩnh chỉ đọc.',
        whyChooseOrReject:
          'Loại bỏ: Nhân đôi dữ liệu vừa ở HTML vừa ở Hydration script (`window.__NEXT_DATA__` / RSC payload) và tạo ra hàng trăm dòng boilerplate không cần thiết.',
        productionImpact: {
          latency: 'Tăng thời gian Hydration trên Main Thread',
          reliability: 'Dễ lệch state (Stale State) giữa Server Cache và Client Store',
          maintainability: 'Tốn nhiều thời gian viết boilerplate cho dữ liệu chỉ đọc',
        },
      },
      {
        id: 'C',
        title: 'Áp dụng Donut Pattern (truyền Server Component qua `children` của Client Component) + Server Action',
        archetype: 'Chuẩn Senior Thực chiến',
        isRecommended: true,
        summary:
          'Giữ `page.tsx` làm Server Component, fetch dữ liệu song song qua Data Access Layer (`server-only`), truyền bảng dữ liệu nặng qua `children` của khung Client Component và dùng Server Action kèm `revalidateTag`.',
        whyChooseOrReject:
          'Chọn phương án này: Tận dụng tối đa 0KB JS của Server Component cho phần hiển thị dữ liệu nặng, trong khi vẫn có tương tác mượt mà ở đúng nút lá.',
        productionImpact: {
          latency: 'Giảm ~70% dung lượng JS gửi xuống trình duyệt',
          reliability: 'Dữ liệu luôn đồng bộ từ một nguồn sự thật (Server)',
          maintainability: 'Tách biệt rạch ròi giữa Data Fetching (Server) và Interactivity (Client)',
        },
      },
    ],
    steps: [
      {
        id: 's4-step1',
        stepNumber: 'Bước 4.1',
        title: 'Xây dựng Data Access Layer (DAL) với `server-only` và DTO Sanitization',
        whyThisWay:
          'Tại các doanh nghiệp lớn, Server Component KHÔNG bao giờ gọi `fetch` hay truy vấn DB rải rác khắp các file giao diện. Mọi truy cập dữ liệu đều đi qua tầng DAL (`lib/dal/*.ts`) có gắn `import "server-only"`. Tầng DAL này kiểm tra quyền của người dùng hiện tại và chỉ lọc ra đúng những trường UI cần (DTO), loại bỏ hoàn toàn các trường nhạy cảm như `wholesaleCostPrice` (giá vốn nhập kho) hay `supplierSecretNote` trước khi truyền xuống Component.',
        whyNotThatWay:
          'Nếu bạn truyền nguyên object `product` trả về từ Backend/DB vào một Client Component (`<ProductCard product={rawProduct} />`), Next.js sẽ tuần tự hóa TOÀN BỘ các trường của `rawProduct` vào luồng RSC Payload gửi xuống trình duyệt — bất kỳ ai mở tab Network cũng nhìn thấy giá vốn của công ty!',
        juniorPitfallCode: `// ❌ Cách Junior: Truyền nguyên bản ghi thô từ DB/Internal API xuống Client
export default async function CatalogPage() {
  const rawProducts = await db.product.findMany();
  // ❌ Lộ toàn bộ trường nhạy cảm (costPrice, internalMargin, supplierTaxId)
  // trong RSC payload gửi xuống trình duyệt!
  return <ClientProductGrid products={rawProducts} />;
}`,
        seniorProductionCode: `// ✅ Cách Senior: Tầng DAL có 'server-only', kiểm tra Auth và lọc sạch DTO
import 'server-only';
import { cache } from 'react';
import { fetchFromSpringBackend } from '@/lib/bff/spring-client';

export interface PublicProductDto {
  id: string;
  name: string;
  sku: string;
  displayPriceVnd: number;
  availableStock: number;
}

export const getCatalogProducts = cache(async (): Promise<PublicProductDto[]> => {
  const rawList = await fetchFromSpringBackend<Array<{
    id: string;
    name: string;
    sku: string;
    retailPriceVnd: number;
    wholesaleCostVnd: number; // Trường bí mật nội bộ
    availableStock: number;
  }>>('/internal/v1/catalog/products');

  // Chỉ trích xuất đúng các trường an toàn được phép xuất hiện trên UI
  return rawList.map((item) => ({
    id: item.id,
    name: item.name,
    sku: item.sku,
    displayPriceVnd: item.retailPriceVnd,
    availableStock: item.availableStock,
  }));
});`,
        filePath: 'apps/web/lib/dal/catalog.dal.ts',
        language: 'TypeScript',
        productionLesson:
          'Bọc hàm đọc dữ liệu trong `React.cache()` giúp khử trùng lặp (Request Memoization) nếu cả `generateMetadata`, `Layout` và `Page` cùng gọi `getCatalogProducts()` trong 1 request.',
      },
      {
        id: 's4-step2',
        stepNumber: 'Bước 4.2',
        title: 'Ghép trang bằng Parallel Data Fetching + Streaming `<Suspense>`',
        whyThisWay:
          'Khởi tạo đồng thời các Promise lấy Danh mục sản phẩm và Tóm tắt đơn hàng, đồng thời tách khối Khuyến mãi cá nhân hóa (vốn gọi sang engine tính điểm thưởng mất ~450ms) vào một `<Suspense fallback={<PromoSkeleton />}>` riêng để trình duyệt nhận và vẽ ngay danh sách sản phẩm ở mốc 90ms.',
        whyNotThatWay:
          'Không viết hai dòng `await` nối tiếp nhau cho hai nguồn dữ liệu độc lập (`const a = await getA(); const b = await getB();`) vì tổng thời gian chờ sẽ bằng `time(A) + time(B)` thay vì `max(time(A), time(B))`.',
        juniorPitfallCode: `// ❌ Cách Junior: Sequential Await Waterfall làm thời gian chờ tăng gấp đôi
export default async function OrderDashboardPage() {
  const products = await getCatalogProducts();     // Chờ 180ms
  const recentOrders = await getRecentOrders();    // Chờ tiếp 220ms
  const slowPromos = await getSlowLoyaltyPromos(); // Chờ tiếp 450ms -> Tổng 850ms!
  return <DashboardView products={products} orders={recentOrders} promos={slowPromos} />;
}`,
        seniorProductionCode: `// ✅ Cách Senior: Parallel Fetching + Streaming Suspense cho phần chậm
import { Suspense } from 'react';
import { getCatalogProducts } from '@/lib/dal/catalog.dal';
import { getRecentOrders } from '@/lib/dal/orders.dal';
import { LoyaltyPromoBanner, PromoSkeleton } from '@/components/orders/LoyaltyPromoBanner';
import { OrderCreationBoundary } from '@/components/orders/OrderCreationBoundary';

export default async function OrderDashboardPage() {
  // 1. Khởi chạy song song 2 nguồn dữ liệu cốt lõi
  const [products, recentOrders] = await Promise.all([
    getCatalogProducts(),
    getRecentOrders(),
  ]);

  return (
    <section className="space-y-6">
      {/* 2. Khối khuyến mãi tính toán nặng được stream độc lập qua Suspense */}
      <Suspense fallback={<PromoSkeleton />}>
        <LoyaltyPromoBanner />
      </Suspense>

      {/* 3. Chỉ nút đặt hàng là Client Component, nhận DTO đã lọc sạch */}
      <OrderCreationBoundary products={products} initialOrders={recentOrders} />
    </section>
  );
}`,
        filePath: 'apps/web/app/(dashboard)/orders/page.tsx',
        language: 'TypeScript',
        productionLesson:
          'Luôn tự hỏi trước mỗi từ khóa `await`: "Câu lệnh thứ hai có thực sự cần kết quả của câu lệnh thứ nhất không?" Nếu không, hãy gom vào `Promise.all`.',
      },
      {
        id: 's4-step3',
        stepNumber: 'Bước 4.3',
        title: 'Xử lý Đặt hàng với Server Action, `useActionState` & Idempotency Key cố định theo phiên bấm',
        whyThisWay:
          'Client Component giữ một `idempotencyKey` trong state suốt một lượt đặt hàng. Nếu mạng chập chờn và người dùng bấm "Thử lại", client gửi lại đúng `idempotencyKey` đó lên Server Action để Backend nhận diện và trả về kết quả của đơn đã tạo thay vì tạo đơn thứ hai. Khi thành công, Server Action gọi `revalidateTag("orders")` để làm mới dữ liệu Server Component trong 1 vòng mạng duy nhất.',
        whyNotThatWay:
          'Nếu bạn sinh `crypto.randomUUID()` mới tinh bên trong thân hàm `onClick` mỗi lần bấm hoặc sinh ở phía Server, thì khi người dùng bấm đúp 2 lần, 2 UUID khác nhau sẽ được tạo ra và làm mất hoàn toàn tác dụng chống trùng lặp của Idempotency Key!',
        juniorPitfallCode: `// ❌ Cách Junior: Sinh UUID mới mỗi lần click & không khóa nút khi đang gửi
const handleOrder = async () => {
  // ❌ Bấm 2 lần = 2 UUID khác nhau = Tạo 2 đơn hàng trừ tiền 2 lần!
  await fetch('/api/orders', {
    method: 'POST',
    body: JSON.stringify({ idempotencyKey: crypto.randomUUID(), items }),
  });
};`,
        seniorProductionCode: `// ✅ Cách Senior: Giữ nguyên IdempotencyKey cho tới khi đơn hoàn tất + useTransition
'use client';
import React, { useState, useTransition } from 'react';
import { placeOrderAction } from '@/app/actions/order.actions';

export function QuickOrderButton({ productId }: { productId: string }) {
  // Sinh 1 khóa Idempotency gắn với ý định mua hàng hiện tại
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  const handlePlaceOrder = () => {
    if (isPending) return; // Chốt chặn #1: Khóa click đúp ở UI
    startTransition(async () => {
      const result = await placeOrderAction({
        idempotencyKey, // Chốt chặn #2: Giữ nguyên key nếu phải retry
        branchId: 'HCM-01',
        items: [{ productId, quantity: 1 }],
      });

      if (result.ok) {
        setFeedback(\`Đặt thành công mã đơn #\${result.orderCode}\`);
        // Chỉ khi đơn cũ đã hoàn tất mới cấp key mới cho lần mua tiếp theo
        setIdempotencyKey(crypto.randomUUID());
      } else {
        setFeedback(result.errorMessage);
      }
    });
  };

  return (
    <button type="button" disabled={isPending} onClick={handlePlaceOrder}>
      {isPending ? 'Đang xử lý an toàn...' : 'Đặt mua ngay'}
    </button>
  );
}`,
        filePath: 'apps/web/components/orders/QuickOrderButton.tsx',
        language: 'TypeScript',
        productionLesson:
          'Idempotency Key phải gắn với "ý định thực hiện giao dịch" (Intent) của người dùng trên Client, chỉ xoay vòng (rotate) sang UUID mới khi giao dịch trước đã thành công hoặc bị từ chối dứt điểm vì lỗi dữ liệu.',
      },
    ],
    prReviewChallenge: {
      id: 'cap-s4-q1',
      question:
        '[Senior Frontend Review #4] Trong code xử lý nút "Thanh toán", một lập trình viên viết `onClick={() => submitOrder({ idempotencyKey: crypto.randomUUID(), cartItems })}`. Tại sao đoạn code này VẪN làm khách hàng bị trừ tiền 2 lần khi mạng lag?',
      options: [
        {
          key: 'A',
          text: 'Hàm crypto.randomUUID() không chạy được trong trình duyệt',
        },
        {
          key: 'B',
          text: 'Vì mỗi lần người dùng sốt ruột bấm lại nút Thanh toán (hoặc hàm retry tự chạy lại), một UUID hoàn toàn mới lại được sinh ra, khiến Backend tưởng đó là 2 đơn hàng độc lập',
        },
        {
          key: 'C',
          text: 'Vì React tự động gọi hàm onClick 2 lần trong chế độ Production',
        },
        {
          key: 'D',
          text: 'Vì cartItems chưa được chuyển sang chuỗi JSON',
        },
      ],
      correctKey: 'B',
      explanation:
        'Chính xác! Nếu sinh `crypto.randomUUID()` ngay tại thời điểm click mà không lưu giữ cố định theo phiên giao dịch (checkout intent), mỗi lần click/retry sẽ mang một key mới tinh và vô hiệu hóa hoàn toàn cơ chế Idempotency trên Backend.',
    },
    dodChecklist: [
      {
        id: 'dod-s4-1',
        label: 'Đã xây dựng tầng DAL có import "server-only" và lọc sạch các trường nhạy cảm trước khi xuống UI',
        artifact: 'apps/web/lib/dal/catalog.dal.ts',
      },
      {
        id: 'dod-s4-2',
        label: 'Đã áp dụng Promise.all kết hợp <Suspense> Streaming để loại bỏ Request Waterfall',
        artifact: 'apps/web/app/(dashboard)/orders/page.tsx',
      },
      {
        id: 'dod-s4-3',
        label: 'Đã cố định Idempotency-Key theo lượt giao dịch trên Client và khóa nút bằng useTransition',
        artifact: 'apps/web/components/orders/QuickOrderButton.tsx',
      },
    ],
  },
  {
    id: 'stage-5-backend-spring',
    stageNumber: 5,
    shortTitle: '5. Backend Spring Boot & Outbox',
    title: 'Bước 5: Xây dựng Backend Spring Boot 3 — Transaction Ngắn, Outbox & RFC 7807',
    roleBadge: 'Senior Java Backend Engineer',
    durationEstimate: 'Chặng 5/6 · Backend Implementation',
    scenarioContext:
      'Trên tầng Backend Java Spring Boot 3, khi nhận request tạo đơn hàng từ Next.js BFF, hệ thống phải: (1) Kiểm tra Idempotency Key, (2) Trừ tồn kho nguyên tử, (3) Lưu đơn hàng, và (4) Thông báo cho dịch vụ Gửi Email / Xuất hóa đơn điện tử. Sai lầm kinh điển làm sập 90% hệ thống Spring Boot giờ cao điểm là gọi API gửi email hoặc cổng thanh toán bên thứ 3 NGAY BÊN TRONG hàm `@Transactional`!',
    businessRequirements: [
      'Thời gian mở và đóng Database Transaction cho mỗi đơn hàng không được vượt quá 25ms.',
      'Đảm bảo nếu đơn hàng đã lưu thành công vào PostgreSQL thì sự kiện `OrderCreatedEvent` chắc chắn 100% sẽ được phát đi (At-least-once Delivery), và nếu Transaction bị rollback thì không có sự kiện giả nào bị bắn ra ngoài.',
      'Mọi lỗi nghiệp vụ (Hết hàng, Mã giảm giá hết hạn, Trùng lặp request) phải trả về cấu trúc JSON chuẩn quốc tế RFC 7807 (`ProblemDetail`) kèm `traceId` để Frontend và đội On-Call tra cứu.',
    ],
    nonFunctionalTargets: [
      {
        metric: 'Thời gian giữ DB Connection (HikariCP)',
        target: '< 25ms / transaction',
        reason: 'Pool chỉ có 20–30 kết nối; giữ 1 giây là nghẽn toàn hệ thống.',
      },
      {
        metric: 'Độ nhất quán giữa DB và Message Broker',
        target: '100% (Transactional Outbox Pattern)',
        reason: 'Loại bỏ hoàn toàn lỗi Dual-Write (DB lưu xong nhưng Kafka/RabbitMQ rớt).',
      },
      {
        metric: 'Chuẩn hóa phản hồi lỗi API',
        target: 'RFC 7807 ProblemDetail + TraceId',
        reason: 'Giúp Next.js BFF phân loại lỗi chính xác theo `errorCode`.',
      },
    ],
    adrQuestion:
      'Quyết định Kiến trúc #5 (ADR-005): Khi tạo đơn hàng cần vừa ghi vào PostgreSQL vừa kích hoạt gửi Email xác nhận và đồng bộ ERP, ta tổ chức biên Transaction (`@Transactional`) như thế nào?',
    adrOptions: [
      {
        id: 'A',
        title: 'Gọi trực tiếp REST API gửi Email và ERP ngay bên trong hàm `@Transactional placeOrder()`',
        archetype: 'Cách Junior / Ngây thơ',
        isRecommended: false,
        summary:
          'Mở DB Transaction -> Trừ kho -> Lưu Order -> Gọi HTTP sang dịch vụ Email (chờ 1.200ms) -> Commit DB.',
        whyChooseOrReject:
          'Loại bỏ tuyệt đối: Khi dịch vụ Email phản hồi chậm 2 giây, toàn bộ 20 kết nối trong HikariCP bị giữ chặt, chỉ sau 20 request là toàn bộ hệ thống sập với lỗi `Connection is not available, request timed out after 30000ms`.',
        productionImpact: {
          latency: '1.200ms+ mỗi đơn hàng, khóa cứng dòng tồn kho',
          reliability: 'Sập toàn bộ hệ thống khi dịch vụ Email thứ 3 bị lag',
          maintainability: 'Nếu gửi Email xong mà bước commit DB lỗi thì khách nhận email đơn ảo',
        },
      },
      {
        id: 'B',
        title: 'Dùng giao thức Two-Phase Commit (2PC / XA Distributed Transaction) xuyên qua DB và các dịch vụ',
        archetype: 'Over-engineered (Quá đà)',
        isRecommended: false,
        summary:
          'Cấu hình XA Transaction Coordinator khóa đồng bộ giữa PostgreSQL, Message Broker và dịch vụ ngoài.',
        whyChooseOrReject:
          'Loại bỏ: Các dịch vụ REST bên ngoài không hỗ trợ XA, còn 2PC làm giảm thông lượng (Throughput) xuống 10 lần và dễ treo lock khi đứt mạng.',
        productionImpact: {
          latency: 'Thông lượng giảm mạnh do 2 pha khóa đồng bộ',
          reliability: 'Điểm nghẽn đơn lẻ tại bộ điều phối Coordinator',
          maintainability: 'Rất khó vận hành và khôi phục khi treo giao dịch',
        },
      },
      {
        id: 'C',
        title: 'Áp dụng Transactional Outbox Pattern: Ghi bảng `orders` và bảng `outbox_events` trong cùng 1 DB Transaction ngắn (< 15ms)',
        archetype: 'Chuẩn Senior Thực chiến',
        isRecommended: true,
        summary:
          'Hàm `@Transactional` chỉ làm thao tác DB thuần túy (Trừ kho + Lưu Order + Lưu 1 dòng vào bảng `outbox_events`) rồi commit ngay; tiến trình nền sẽ đọc bảng Outbox để gửi Email/Kafka bất đồng bộ.',
        whyChooseOrReject:
          'Chọn phương án này: Tận dụng tính ACID của chính PostgreSQL để đảm bảo đơn hàng và sự kiện luôn cùng thành công hoặc cùng rollback, trong khi kết nối DB được trả về pool chỉ sau vài mili-giây.',
        productionImpact: {
          latency: 'API phản hồi trong ~15ms, chịu tải hàng nghìn QPS',
          reliability: 'Dịch vụ Email sập 30 phút vẫn nhận đơn bình thường, tự gửi bù khi sống lại',
          maintainability: 'Dễ dàng kiểm tra, retry và giám sát các sự kiện chưa gửi ngay trong SQL',
        },
      },
    ],
    steps: [
      {
        id: 's5-step1',
        stepNumber: 'Bước 5.1',
        title: 'Triển khai `OrderCommandService` với Idempotency Check, Atomic Stock & Outbox trong < 15ms',
        whyThisWay:
          'Mọi thao tác trong hàm `@Transactional` đều là lệnh SQL chỉ số hóa tốc độ cao trên cùng một kết nối PostgreSQL: (1) Kiểm tra xem `idempotencyKey` đã tồn tại chưa — nếu có thì trả về luôn đơn cũ; (2) Gọi câu lệnh `decrementStockAtomic` — nếu trả về `0` thì ném `OutOfStockException` để rollback ngay; (3) Lưu `Order` và `OutboxEvent` rồi đóng Transaction ngay lập tức.',
        whyNotThatWay:
          'Không gọi bất kỳ `RestTemplate`, `WebClient`, `FeignClient` hay `SmtpMailSender` nào bên trong phạm vi của hàm có đánh dấu `@Transactional`.',
        juniorPitfallCode: `// ❌ Cách Junior: Giữ DB Transaction trong lúc chờ gọi HTTP bên ngoài
@Transactional
public OrderDto createOrder(CreateOrderCmd cmd) {
    Order order = orderRepo.save(new Order(cmd));
    // ❌ Nguy hiểm: Nếu cổng Email/ERP treo 5 giây, DB Connection bị giữ cứng 5 giây!
    emailHttpClient.sendConfirmationSync(order.getUserEmail(), order.getId());
    erpHttpClient.syncInvoiceSync(order);
    return OrderDto.from(order);
}`,
        seniorProductionCode: `// ✅ Cách Senior: Transaction thuần DB < 15ms + Transactional Outbox
@Service
@RequiredArgsConstructor
public class OrderCommandService {
    private final OrderRepository orderRepo;
    private final InventoryRepository inventoryRepo;
    private final OutboxEventRepository outboxRepo;

    @Transactional
    public OrderResponse placeOrder(UUID userId, CreateOrderCommand cmd) {
        // 1. Idempotency Guard: Nếu đã xử lý key này rồi -> trả về kết quả cũ
        Optional<Order> existing = orderRepo.findByIdempotencyKey(cmd.idempotencyKey());
        if (existing.isPresent()) {
            return OrderResponse.from(existing.get());
        }

        // 2. Atomic Conditional Update cho từng sản phẩm (0% Oversell)
        for (OrderItemCmd item : cmd.items()) {
            int updated = inventoryRepo.decrementAvailableStock(
                item.productId(), item.quantity()
            );
            if (updated == 0) {
                throw new OutOfStockException(item.productId());
            }
        }

        // 3. Lưu Order + Ghi sự kiện vào bảng outbox_events CÙNG Transaction
        Order savedOrder = orderRepo.save(Order.create(userId, cmd));
        outboxRepo.save(OutboxEvent.of("ORDER_CREATED", savedOrder.getId(), savedOrder));

        return OrderResponse.from(savedOrder);
    }
}`,
        filePath: 'services/core-api/src/main/java/com/nexorder/ordering/OrderCommandService.java',
        language: 'Java',
        productionLesson:
          'Để tránh Deadlock khi một đơn hàng mua nhiều sản phẩm (`[B, A]` vs `[A, B]`), hãy luôn sắp xếp danh sách `cmd.items()` theo thứ tự `productId` tăng dần trước khi chạy vòng lặp trừ kho!',
      },
      {
        id: 's5-step2',
        stepNumber: 'Bước 5.2',
        title: 'Chuẩn hóa xử lý lỗi toàn cục theo RFC 7807 (`ProblemDetail`) kèm `traceId`',
        whyThisWay:
          'Spring Boot 3 hỗ trợ sẵn class `ProblemDetail` theo chuẩn RFC 7807. Khi đính kèm mã lỗi nghiệp vụ (`errorCode: "OUT_OF_STOCK"`) và `traceId`, tầng Next.js BFF có thể hiển thị thông báo tiếng Việt thân thiện cho người dùng, còn kỹ sư trực On-Call có thể copy `traceId` dán vào Grafana/CloudWatch tìm ra đúng dòng log lỗi trong 3 giây.',
        whyNotThatWay:
          'Tuyệt đối không trả về `e.printStackTrace()` hoặc thông báo lỗi SQL thô (`PSQLException: duplicate key value violates unique constraint...`) ra JSON vì vừa làm lộ cấu trúc bảng Database cho hacker vừa khiến Frontend không biết xử lý thế nào.',
        juniorPitfallCode: `// ❌ Cách Junior: Bắt Exception chung chung rồi trả chuỗi thô hoặc lộ lỗi SQL
@ExceptionHandler(Exception.class)
public ResponseEntity<String> handleAll(Exception ex) {
    ex.printStackTrace();
    // ❌ Lộ tên bảng, tên cột SQL và stack trace ra ngoài!
    return ResponseEntity.status(500).body(ex.getMessage());
}`,
        seniorProductionCode: `// ✅ Cách Senior: Chuẩn RFC 7807 ProblemDetail + Mã lỗi định danh + TraceId
@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

    @ExceptionHandler(OutOfStockException.class)
    public ProblemDetail handleOutOfStock(OutOfStockException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
            HttpStatus.CONFLICT,
            "Sản phẩm vừa hết hàng trong khung giờ cao điểm."
        );
        problem.setTitle("Out of Stock");
        problem.setProperty("errorCode", "INVENTORY_OUT_OF_STOCK");
        problem.setProperty("productId", ex.getProductId());
        problem.setProperty("traceId", MDC.get("traceId"));
        return problem;
    }
}`,
        filePath: 'services/core-api/src/main/java/com/nexorder/shared/GlobalExceptionHandler.java',
        language: 'Java',
        productionLesson:
          'Phân biệt rõ HTTP 409 Conflict (Hết hàng / Trạng thái không hợp lệ — không nên tự động retry) với HTTP 503 Service Unavailable (Lỗi mạng tạm thời — có thể retry với Exponential Backoff).',
      },
    ],
    prReviewChallenge: {
      id: 'cap-s5-q1',
      question:
        '[Senior Backend Review #5] Một đơn hàng mua 2 sản phẩm. Khách A mua `[Sản phẩm 1, Sản phẩm 2]` cùng lúc Khách B mua `[Sản phẩm 2, Sản phẩm 1]` trong 2 Transaction song song. Kỹ thuật đơn giản nào giúp ngăn chặn triệt để nguy cơ Deadlock giữa 2 Transaction này?',
      options: [
        {
          key: 'A',
          text: 'Tăng kích thước RAM của máy chủ Database lên gấp đôi',
        },
        {
          key: 'B',
          text: 'Luôn sắp xếp danh sách items theo thứ tự productId tăng dần (Consistent Lock Ordering) trước khi thực hiện vòng lặp UPDATE trừ tồn kho',
        },
        {
          key: 'C',
          text: 'Bỏ hẳn @Transactional để mỗi sản phẩm tự commit riêng',
        },
        {
          key: 'D',
          text: 'Dùng Thread.sleep(1000) giữa 2 lần trừ kho',
        },
      ],
      correctKey: 'B',
      explanation:
        'Kinh nghiệm thực chiến rất đắt giá! Deadlock xảy ra khi Tx1 giữ khóa dòng 1 chờ dòng 2, còn Tx2 giữ khóa dòng 2 chờ dòng 1. Khi bắt buộc mọi giao dịch luôn sắp xếp `productId` theo thứ tự từ điển tăng dần trước khi khóa (`1 -> 2`), chu trình chờ vòng tròn bị phá vỡ hoàn toàn.',
    },
    dodChecklist: [
      {
        id: 'dod-s5-1',
        label: 'Đã loại bỏ mọi cuộc gọi HTTP/SMTP ra khỏi phạm vi @Transactional và áp dụng bảng outbox_events',
        artifact: 'services/core-api/src/main/java/com/nexorder/ordering/OrderCommandService.java',
      },
      {
        id: 'dod-s5-2',
        label: 'Đã sắp xếp danh sách productId theo thứ tự cố định trước khi trừ kho để chống Deadlock',
        artifact: 'services/core-api/src/main/java/com/nexorder/ordering/OrderCommandService.java',
      },
      {
        id: 'dod-s5-3',
        label: 'Đã chuẩn hóa GlobalExceptionHandler theo chuẩn RFC 7807 ProblemDetail kèm traceId',
        artifact: 'services/core-api/src/main/java/com/nexorder/shared/GlobalExceptionHandler.java',
      },
    ],
  },
  {
    id: 'stage-6-production-golive',
    stageNumber: 6,
    shortTitle: '6. CI/CD, AWS & Go-Live',
    title: 'Bước 6: Testing Pyramid, CI/CD, Docker Multi-Stage & Vận hành Production',
    roleBadge: 'Senior DevOps & Staff Reliability Engineer',
    durationEstimate: 'Chặng 6/6 · Production Go-Live',
    scenarioContext:
      'Code chạy được trên `localhost` mới chỉ hoàn thành 50% chặng đường của một Senior. Trước khi đưa NexOrder lên phục vụ 50.000 đại lý thật trên AWS, bạn phải chứng minh bằng bài test tự động rằng 50 luồng đặt hàng đồng thời không làm âm kho, đóng gói Docker image bảo mật nhẹ gọn, dựng pipeline CI/CD tự động chặn code lỗi và đảm bảo mỗi lần deploy bản mới không một khách hàng nào bị rớt kết nối (Zero-Downtime Deployment).',
    businessRequirements: [
      'Mọi Pull Request phải tự động vượt qua bài kiểm tra Concurrency Integration Test trên PostgreSQL thật (qua Testcontainers) trước khi được phép Merge.',
      'Triển khai phiên bản mới lên AWS ECS Fargate không gây gián đoạn hay làm rớt bất kỳ giao dịch đặt hàng nào đang chạy dở (Graceful Shutdown).',
      'Khi có cảnh báo độ trễ P95 vượt ngưỡng hoặc tỉ lệ lỗi HTTP 5xx > 1%, đội ngũ phải định vị được nguyên nhân trong dưới 3 phút qua Structured JSON Logs và sẵn sàng Rollback trong 60 giây.',
    ],
    nonFunctionalTargets: [
      {
        metric: 'Kích thước Docker Image Production',
        target: '< 140MB (Next.js Standalone) · Non-Root User',
        reason: 'Tăng tốc độ Auto-Scaling kéo image mới khi lưu lượng tăng đột biến.',
      },
      {
        metric: 'Thời gian Downtime khi Deploy bản mới',
        target: '0 giây (Rolling Update + Connection Draining)',
        reason: 'Cho phép deploy 5–10 lần/ngày ngay trong giờ hành chính.',
      },
      {
        metric: 'Thời gian khôi phục sự cố (MTTR / Rollback)',
        target: '< 60 giây (Immutable Image Tag theo Git SHA)',
        reason: 'Không bao giờ dùng tag `:latest` mơ hồ trên Production.',
      },
    ],
    adrQuestion:
      'Quyết định Kiến trúc #6 (ADR-006): Làm sao để kiểm thử chắc chắn 100% logic chống bán âm kho (Atomic SQL Update & Unique Constraints) trong pipeline CI trước khi đưa lên Production?',
    adrOptions: [
      {
        id: 'A',
        title: 'Mock toàn bộ `InventoryRepository` bằng `Mockito.when(...).thenReturn(1)` hoặc dùng H2 In-Memory',
        archetype: 'Cách Junior / Ngây thơ',
        isRecommended: false,
        summary:
          'Bài Unit Test chạy xanh mượt trong 0.1 giây vì hàm SQL thật không hề được chạy mà chỉ trả về giá trị giả lập do lập trình viên tự gán.',
        whyChooseOrReject:
          'Loại bỏ cho tầng Data: Mock Repository không kiểm tra được cú pháp SQL PostgreSQL, không phát hiện được lỗi Race Condition hay Deadlock thực tế.',
        productionImpact: {
          latency: 'CI chạy nhanh nhưng bỏ lọt bug nghiêm trọng',
          reliability: 'Nguy hiểm — Test xanh 100% nhưng lên Production vẫn bán âm kho',
          maintainability: 'Tạo cảm giác an toàn giả tạo khi sửa câu lệnh SQL',
        },
      },
      {
        id: 'B',
        title: 'Dùng chung 1 Database Staging cố định cho tất cả các nhánh CI/CD của 20 lập trình viên cùng chạy test',
        archetype: 'Over-engineered (Quá đà)',
        isRecommended: false,
        summary:
          'Mọi PR trên GitHub Actions đều kết nối về cùng 1 máy chủ DB Staging dùng chung để chạy test.',
        whyChooseOrReject:
          'Loại bỏ: Hai PR chạy cùng lúc sẽ xóa/ghi đè dữ liệu của nhau làm bài test lúc xanh lúc đỏ (Flaky Tests) và tắc nghẽn toàn bộ đội.',
        productionImpact: {
          latency: 'Các pipeline phải xếp hàng chờ nhau',
          reliability: 'Flaky Tests liên tục làm mất niềm tin vào hệ thống CI',
          maintainability: 'Tốn chi phí duy trì DB dùng chung luôn bị rác dữ liệu',
        },
      },
      {
        id: 'C',
        title: 'Kết hợp Unit Test cho Domain Logic + Testcontainers PostgreSQL với `CountDownLatch` 50 luồng đồng thời',
        archetype: 'Chuẩn Senior Thực chiến',
        isRecommended: true,
        summary:
          'CI tự khởi chạy container PostgreSQL 16 cô lập cho mỗi lần chạy, thực thi Flyway migration thật và bắn 50 luồng đặt hàng cùng một mili-giây bằng `CountDownLatch` để kiểm chứng tồn kho không bao giờ âm.',
        whyChooseOrReject:
          'Chọn phương án này: Kiểm chứng chính xác hành vi khóa dòng (Row-level Lock) của PostgreSQL 16 thật trong môi trường cô lập 100% và tự dọn sạch sau khi test xong.',
        productionImpact: {
          latency: 'Chạy toàn bộ suite trong ~25 giây trên CI',
          reliability: 'Bắt sống 100% lỗi SQL syntax, migration, Race Condition và Deadlock',
          maintainability: 'Mọi kỹ sư chạy `mvn test` ở máy cá nhân hay trên CI đều cho kết quả giống hệt nhau',
        },
      },
    ],
    steps: [
      {
        id: 's6-step1',
        stepNumber: 'Bước 6.1',
        title: 'Viết bài kiểm thử Concurrency 50 luồng đồng thời với Testcontainers & `CountDownLatch`',
        whyThisWay:
          'Để chứng minh kho chỉ có 5 sản phẩm mà 50 người cùng bấm mua đúng một thời điểm chỉ có đúng 5 đơn thành công và 45 đơn nhận `OutOfStockException`, Senior dùng `CountDownLatch` giữ cả 50 luồng ở vạch xuất phát rồi thả cùng lúc (`startGate.countDown()`) trên PostgreSQL 16 Testcontainer.',
        whyNotThatWay:
          'Nếu chỉ viết bài test gọi tuần tự 1 lần `placeOrder()` trong 1 luồng duy nhất, mọi lỗi Race Condition đều không bao giờ bộc lộ.',
        juniorPitfallCode: `// ❌ Cách Junior: Chỉ test 1 luồng tuần tự và mock kết quả Repository
@Test
void testOrder_Naive() {
    when(inventoryRepo.decrementAvailableStock(any(), anyInt())).thenReturn(1);
    // ❌ Bài test này hoàn toàn vô nghĩa với bài toán chống Race Condition!
    OrderResponse res = service.placeOrder(userId, cmd);
    assertNotNull(res);
}`,
        seniorProductionCode: `// ✅ Cách Senior: Dùng Testcontainers PostgreSQL 16 + 50 luồng CountDownLatch
@SpringBootTest
@Testcontainers
class FlashSaleConcurrencyIT {
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired private OrderCommandService orderService;
    @Autowired private InventoryRepository inventoryRepo;

    @Test
    void shouldNeverOversellWhen50UsersBuyLast5ItemsSimultaneously() throws Exception {
        UUID productId = UUID.randomUUID();
        inventoryRepo.insertInitialStock(productId, 5); // Kho chỉ còn đúng 5 chiếc

        int threads = 50;
        ExecutorService pool = Executors.newFixedThreadPool(threads);
        CountDownLatch readyGate = new CountDownLatch(threads);
        CountDownLatch startGate = new CountDownLatch(1);
        AtomicInteger successCount = new AtomicInteger(0);
        AtomicInteger outOfStockCount = new AtomicInteger(0);

        for (int i = 0; i < threads; i++) {
            pool.submit(() -> {
                readyGate.countDown();
                try {
                    startGate.await(); // Chờ cả 50 luồng sẵn sàng
                    orderService.placeOrder(UUID.randomUUID(),
                        CreateOrderCommand.singleItem(productId, 1));
                    successCount.incrementAndGet();
                } catch (OutOfStockException e) {
                    outOfStockCount.incrementAndGet();
                } catch (InterruptedException ignored) {}
            });
        }

        readyGate.await();
        startGate.countDown(); // Bắn đồng loạt 50 request trong cùng 1 mili-giây!
        pool.shutdown();
        pool.awaitTermination(10, TimeUnit.SECONDS);

        assertEquals(5, successCount.get(), "Chỉ đúng 5 đơn được phép thành công");
        assertEquals(45, outOfStockCount.get(), "45 đơn còn lại phải báo hết hàng");
        assertEquals(0, inventoryRepo.getAvailableStock(productId), "Tồn kho cuối phải bằng 0");
    }
}`,
        filePath: 'services/core-api/src/test/java/com/nexorder/ordering/FlashSaleConcurrencyIT.java',
        language: 'Java',
        productionLesson:
          'Khi bạn có bài test `FlashSaleConcurrencyIT` này trong CI, bất kỳ ai sau này lỡ tay sửa câu lệnh SQL làm hỏng cơ chế khóa dòng sẽ bị GitHub Actions chặn lại ngay lập tức.',
      },
      {
        id: 's6-step2',
        stepNumber: 'Bước 6.2',
        title: 'Cấu hình Graceful Shutdown, Health Probes & Docker Multi-Stage cho Zero-Downtime Deploy',
        whyThisWay:
          'Khi AWS ECS cuộn bản cập nhật mới (Rolling Deploy), Load Balancer (ALB) gửi tín hiệu `SIGTERM` cho container cũ. Cấu hình `server.shutdown=graceful` giúp Spring Boot ngừng nhận request mới nhưng chờ tối đa 25 giây để các giao dịch đặt hàng đang chạy dở hoàn tất và commit xong xuôi rồi mới tắt hẳn.',
        whyNotThatWay:
          'Mặc định nếu không bật Graceful Shutdown, container sẽ tắt phụt ngay lập tức (`Immediate Shutdown`) khi nhận `SIGTERM`, cắt ngang các giao dịch thanh toán đang chạy giữa chừng và trả lỗi HTTP 502 Bad Gateway cho khách hàng.',
        juniorPitfallCode: `# ❌ Cách Junior: Thiếu Graceful Shutdown & gộp chung Liveness với DB check nặng
server:
  port: 8080
  # ❌ Mặc định là immediate: Tắt ngang container khi đang xử lý đơn hàng!`,
        seniorProductionCode: `# ✅ Cách Senior: Graceful Shutdown + Tách bạch Liveness và Readiness Probes
server:
  port: 8080
  shutdown: graceful

spring:
  lifecycle:
    timeout-per-shutdown-phase: 25s
  datasource:
    hikari:
      maximum-pool-size: 25
      connection-timeout: 3000

management:
  endpoint:
    health:
      probes:
        enabled: true # Mở /actuator/health/liveness và /actuator/health/readiness
  metrics:
    tags:
      application: nexorder-core-api`,
        filePath: 'services/core-api/src/main/resources/application-prod.yml',
        language: 'YAML',
        productionLesson:
          'Không nhúng kiểm tra dịch vụ bên thứ 3 vào `/actuator/health/liveness`: nếu đối tác thanh toán bảo trì mà Liveness trả về DOWN, ECS/Kubernetes sẽ liên tục khởi động lại (CrashLoop) toàn bộ dàn server của bạn một cách oan uổng!',
      },
    ],
    prReviewChallenge: {
      id: 'cap-s6-q1',
      question:
        '[Senior Production Go-Live Review #6] Trong quá trình Rolling Deploy bản mới lên AWS ECS vào giữa ban ngày, khách hàng phàn nàn thỉnh thoảng bị lỗi `502 Bad Gateway` đúng lúc hệ thống đang thay container. Nguyên nhân và cách khắc phục triệt để là gì?',
      options: [
        {
          key: 'A',
          text: 'Chỉ được phép deploy vào lúc 3 giờ sáng Chủ Nhật',
        },
        {
          key: 'B',
          text: 'Container cũ bị tắt ngay lập tức (Immediate Shutdown) khi đang xử lý dở request; cần bật `server.shutdown: graceful` trên Spring Boot kết hợp cấu hình Deregistration Delay (Connection Draining) trên AWS ALB Target Group',
        },
        {
          key: 'C',
          text: 'Do thiếu bộ nhớ Redis Cache',
        },
        {
          key: 'D',
          text: 'Do dùng Docker Multi-Stage Build thay vì Single-Stage',
        },
      ],
      correctKey: 'B',
      explanation:
        'Chính xác! Khi kết hợp Deregistration Delay trên ALB (ngừng gửi request mới vào container sắp tắt) và `server.shutdown: graceful` trên Spring Boot (chờ các request đang chạy hoàn tất rồi mới thoát tiến trình), bạn đạt được Zero-Downtime Deployment thực sự.',
    },
    dodChecklist: [
      {
        id: 'dod-s6-1',
        label: 'Đã viết bài kiểm thử Concurrency 50 luồng với Testcontainers PostgreSQL và CountDownLatch',
        artifact: 'services/core-api/src/test/java/com/nexorder/ordering/FlashSaleConcurrencyIT.java',
      },
      {
        id: 'dod-s6-2',
        label: 'Đã cấu hình Graceful Shutdown 25s và tách biệt Liveness / Readiness Probes',
        artifact: 'services/core-api/src/main/resources/application-prod.yml',
      },
      {
        id: 'dod-s6-3',
        label: 'Đã đóng gói Docker Multi-Stage Non-Root và gắn tag image bất biến theo Git Commit SHA',
        artifact: '.github/workflows/production-deploy.yml',
      },
    ],
  },
];
