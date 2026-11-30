import type { Lesson } from '../types';

export const springBootLessons: Lesson[] = [
  {
    id: 'spring-ioc-lifecycle',
    trackId: 'spring-boot',
    moduleId: 'spring-core',
    title: 'IoC Container, Dependency Injection & Request Lifecycle',
    sidebarTitle: 'IoC & Request Lifecycle',
    subtitle:
      'Một HTTP request đi vào ứng dụng Spring Boot thực sự đi qua những tầng nào trước khi chạm vào @RestController? Hiểu bản chất Bean Singleton và lý do Constructor Injection là tiêu chuẩn vàng.',
    durationMinutes: 25,
    level: 'Cơ bản',
    keyTakeaway:
      'Spring quản lý vòng đời Bean mặc định theo phạm vi Singleton (một instance dùng chung nhiều thread). Vì vậy Service/Controller tuyệt đối phải stateless và ưu tiên Constructor Injection.',
    sections: [
      {
        id: 'spring-request-flow',
        title: 'Hành trình một HTTP Request trong Spring Boot',
        paragraphs: [
          'Khi frontend Next.js gửi POST /api/orders tới Spring Boot, Tomcat không gọi thẳng method Java của bạn. Request phải vượt qua chuỗi Servlet Filter, Spring Security, DispatcherServlet, HandlerInterceptor rồi mới vào Controller.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Spring Boot Request Pipeline',
          caption: 'Bấm Next để đi theo request từ cổng Tomcat 8080 xuống tới Database.',
          steps: [
            {
              id: 'tomcat-pool',
              label: '1. Embedded Tomcat Thread Pool',
              token: 'http-nio-8080-exec-N',
              detail:
                'Tomcat lấy một worker thread (mặc định tối đa 200 thread) để tiếp nhận kết nối TCP và parse gói tin HTTP.',
              metric: 'Max 200 threads',
            },
            {
              id: 'security-filter',
              label: '2. SecurityFilterChain',
              token: 'OncePerRequestFilter',
              detail:
                'Xác thực JWT Bearer Token, kiểm tra CORS và phân quyền trước khi request chạm vào tầng Spring MVC.',
              metric: '401 / 403 gate',
            },
            {
              id: 'dispatcher',
              label: '3. DispatcherServlet & MessageConverter',
              token: 'Jackson ObjectMapper',
              detail:
                'Tìm @RestController khớp URL/Method, giải mã JSON body thành DTO Java và chạy Bean Validation (@Valid).',
              metric: 'JSON -> DTO',
            },
            {
              id: 'service-tx',
              label: '4. AOP Proxy & @Transactional Service',
              token: 'PlatformTransactionManager',
              detail:
                'Spring tạo Proxy bao bọc Service để tự mở kết nối DB từ HikariCP, chạy nghiệp vụ rồi commit hoặc rollback nếu gặp RuntimeException.',
              metric: 'ACID Boundary',
            },
          ],
        },
        lab: {
          type: 'spring-lifecycle-lab',
          title: 'Mô phỏng trực tiếp luồng Request Spring Boot',
          description:
            'Bật/tắt Token hợp lệ, Validation và Exception để xem request dừng lại ở đúng tầng nào và trả HTTP status code bao nhiêu.',
        },
      },
      {
        id: 'constructor-vs-field',
        title: 'Tại sao cấm dùng @Autowired trên Field?',
        paragraphs: [
          'Constructor Injection giúp dependency bất biến (final), phát hiện ngay Circular Dependency lúc khởi động và viết Unit Test thuần Java mà không cần khởi chạy cả Spring Context.',
        ],
        codePair: {
          leftTitle: 'Tránh: Field Injection',
          leftCode: `@Service
public class OrderService {
  @Autowired
  private OrderRepository repo; // Khó test, dễ ẩn phụ thuộc vòng
}`,
          leftNote:
            'Không thể dùng từ khóa final, phải dùng Reflection khi viết Unit Test và dễ biến class thành God Object có 15 dependency.',
          rightTitle: 'Chuẩn Production: Constructor Injection',
          rightCode: `@Service
public class OrderService {
  private final OrderRepository repo;

  public OrderService(OrderRepository repo) {
    this.repo = repo;
  }
}`,
          rightNote:
            'Bất biến (final), rõ ràng mọi phụ thuộc, dễ test bằng `new OrderService(mockRepo)` chỉ trong vài mili giây.',
          language: 'java',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Spring Boot Core',
      intro: 'Xác nhận bạn nắm chắc vòng đời Bean và Thread-safety trong Spring.',
      questions: [
        {
          id: 'sb-q1',
          question:
            'Nếu bạn khai báo một biến instance `private int requestCount = 0;` trong một @Service (mặc định Singleton) và tăng nó mỗi request, lỗi gì sẽ xảy ra ở production?',
          options: [
            { key: 'A', text: 'Spring tự động khóa synchronized cho mọi method @Service' },
            {
              key: 'B',
              text: 'Race condition vì nhiều thread Tomcat cùng đọc/ghi chung một instance Bean',
            },
            { key: 'C', text: 'Spring sẽ tạo mới Bean cho từng HTTP Request' },
            { key: 'D', text: 'JVM báo lỗi biên dịch ngay khi build JAR' },
          ],
          correctKey: 'B',
          explanation:
            'Bean mặc định có scope Singleton — chỉ có 1 object duy nhất phục vụ hàng trăm thread song song. Mọi @Controller và @Service phải giữ thiết kế stateless.',
        },
        {
          id: 'sb-q2',
          question:
            'Điều gì xảy ra khi một method nội bộ gọi trực tiếp `this.saveOrder()` có gắn `@Transactional` trong cùng một class Service?',
          options: [
            { key: 'A', text: 'Transaction vẫn hoạt động bình thường' },
            {
              key: 'B',
              text: '@Transactional bị bỏ qua vì lời gọi nội bộ đi thẳng vào `this`, không đi qua Spring AOP Proxy',
            },
            { key: 'C', text: 'Spring mở hai transaction lồng nhau' },
            { key: 'D', text: 'Hibernate tự động rollback toàn bộ bảng' },
          ],
          correctKey: 'B',
          explanation:
            'Spring AOP dựa trên cơ chế Proxy bọc bên ngoài Bean. Gọi nội bộ bằng `this` bỏ qua lớp Proxy nên annotation @Transactional hoặc @Cacheable sẽ không được kích hoạt.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sb-1',
        front: 'Scope mặc định của Spring Bean là gì và hệ quả với thiết kế code?',
        back: 'Singleton (1 instance duy nhất cho mỗi ApplicationContext). Do đó Controller, Service và Repository tuyệt đối không được lưu state thay đổi theo từng request trong field.',
      },
      {
        id: 'fc-sb-2',
        front: 'Vì sao @Transactional mặc định chỉ rollback với RuntimeException mà không rollback Checked Exception?',
        back: 'Theo quy ước Spring, Unchecked Exception (RuntimeException/Error) đại diện lỗi hệ thống cần rollback. Nếu muốn rollback cả Checked Exception, phải khai báo `@Transactional(rollbackFor = Exception.class)`.',
      },
    ],
    nextSteps: [
      'Học bài tiếp theo về Spring Data JPA, N+1 Query Problem và tối ưu HikariCP Connection Pool.',
    ],
  },
  {
    id: 'spring-jpa-n-plus-one',
    trackId: 'spring-boot',
    moduleId: 'spring-data',
    title: 'Spring Data JPA, Bẫy N+1 Query & Transaction',
    sidebarTitle: 'JPA & Bẫy N+1 Query',
    subtitle:
      'Một dòng `orderRepository.findAll()` nhìn vô hại nhưng có thể bắn ra 101 câu SQL xuống PostgreSQL và làm sập database giờ cao điểm. Cách phát hiện và xử lý triệt để.',
    durationMinutes: 24,
    level: 'Nâng cao',
    keyTakeaway:
      'Luôn cấu hình FetchType.LAZY cho mọi quan hệ @ManyToOne / @OneToMany, và dùng JOIN FETCH hoặc @EntityGraph khi thực sự cần dữ liệu liên kết.',
    sections: [
      {
        id: 'n-plus-one-explained',
        title: 'Giải phẫu bẫy N+1 Query',
        paragraphs: [
          'Giả sử bạn truy vấn 100 đơn hàng (1 câu SELECT). Sau đó trong vòng lặp map sang DTO, bạn gọi `order.getItems()`. Hibernate phải bắn thêm 100 câu SELECT riêng lẻ nữa — tổng cộng 101 round-trip mạng tới Database.',
        ],
        codePair: {
          leftTitle: 'Code gây N+1 Query (101 câu SQL)',
          leftCode: `List<Order> orders = orderRepo.findAll(); // 1 query
return orders.stream()
  .map(o -> new OrderDto(o.getId(), o.getItems().size())) // +N queries!
  .toList();`,
          leftNote:
            'Với 1.000 đơn hàng, endpoint này bắn 1.001 câu SQL tuần tự, chiếm cạn connection trong HikariCP.',
          rightTitle: 'Khắc phục bằng JOIN FETCH (1 câu SQL)',
          rightCode: `@Query("SELECT DISTINCT o FROM Order o LEFT JOIN FETCH o.items")
List<Order> findAllWithItems();`,
          rightNote:
            'Toàn bộ đơn hàng và danh sách sản phẩm được nạp trọn vẹn chỉ trong 1 truy vấn SQL duy nhất.',
          language: 'java',
        },
        callout: {
          title: 'Quy tắc sống còn với OSIV (Open Session in View)',
          body: 'Spring Boot bật `spring.jpa.open-in-view=true` mặc định khiến connection DB bị giữ suốt quá trình serialize JSON. Hãy tắt nó (`false`) ở production để ép mọi query phải hoàn tất gọn trong tầng Service.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra tối ưu Spring Data JPA',
      intro: 'Đảm bảo bạn nhận diện được bẫy hiệu năng phổ biến nhất của Hibernate.',
      questions: [
        {
          id: 'jpa-q1',
          question:
            'Khi lấy danh sách phân trang `Pageable` kèm `@OneToMany`, tại sao kết hợp trực tiếp `JOIN FETCH` với `Pageable` dễ gây tràn RAM?',
          options: [
            { key: 'A', text: 'PostgreSQL không hỗ trợ cú pháp LIMIT' },
            {
              key: 'B',
              text: 'Hibernate không thể LIMIT trên số dòng đã bị nhân bản bởi JOIN nên kéo toàn bộ bảng vào bộ nhớ JVM để phân trang',
            },
            { key: 'C', text: 'JPA không cho phép trả về kiểu Page<T>' },
            { key: 'D', text: 'Kết nối HikariCP bị đóng trước khi query xong' },
          ],
          correctKey: 'B',
          explanation:
            'Hibernate sẽ ghi cảnh báo HHH90003004 (firstResult/maxResults specified with collection fetch; applying in memory). Giải pháp chuẩn là truy vấn 2 bước: phân trang lấy list ID trước, rồi `WHERE o.id IN :ids` kèm JOIN FETCH.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-jpa-1',
        front: 'FetchType mặc định của @ManyToOne và @OneToMany trong JPA là gì?',
        back: '@ManyToOne và @OneToOne mặc định là EAGER (rất nguy hiểm, nên luôn đổi tường minh sang LAZY). @OneToMany và @ManyToMany mặc định là LAZY.',
      },
      {
        id: 'fc-jpa-2',
        front: 'Vì sao nên tắt `spring.jpa.open-in-view` ở production?',
        back: 'Để tránh giữ Database Connection mở suốt thời gian Controller render/serialize phản hồi HTTP và ngăn chặn truy vấn lén (lazy loading) ngoài ý muốn ở tầng Web.',
      },
    ],
    nextSteps: [
      'Hoàn thiện kỹ năng bảo mật API với Spring Security 6 & JWT Stateless Authentication.',
    ],
  },
  {
    id: 'spring-security-jwt',
    trackId: 'spring-boot',
    moduleId: 'spring-security',
    title: 'Spring Security 6, JWT & Kiến trúc REST chuẩn',
    sidebarTitle: 'Security 6 & JWT',
    subtitle:
      'Thiết kế xác thực Stateless bằng Access Token ngắn hạn + Refresh Token trong HttpOnly Cookie để bảo vệ ứng dụng Fullstack trước XSS và CSRF.',
    durationMinutes: 20,
    level: 'Trung cấp',
    keyTakeaway:
      'Không lưu Refresh Token trong localStorage (dễ bị đánh cắp qua XSS). Dùng Access Token ngắn hạn (15 phút) kết hợp HttpOnly + SameSite Cookie và chuẩn hóa lỗi theo ProblemDetail (RFC 7807).',
    sections: [
      {
        id: 'jwt-architecture',
        title: 'Access Token ngắn hạn + Refresh Token Rotation',
        paragraphs: [
          'JWT không thể bị thu hồi tức thì nếu không có blacklist. Vì thế thiết kế chuẩn doanh nghiệp là giữ Access Token sống rất ngắn (5–15 phút) và cấp lại qua Refresh Token được lưu trong HttpOnly Cookie có xoay vòng (rotation).',
        ],
        table: {
          headers: ['Nơi lưu Token', 'Chống XSS?', 'Chống CSRF?', 'Khuyến nghị'],
          rows: [
            ['localStorage', 'Không (JS đọc trực tiếp)', 'Có', 'Không dùng cho Refresh Token'],
            ['In-Memory (React state)', 'Tốt hơn nhiều', 'Có', 'Phù hợp cho Access Token ngắn hạn'],
            ['HttpOnly + Secure + SameSite Cookie', 'Có (JS không đọc được)', 'Cần SameSite=Lax/Strict', 'Chuẩn vàng cho Refresh Token'],
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra bảo mật REST & JWT',
      intro: 'Kiểm tra nhanh tư duy thiết kế xác thực an toàn giữa Next.js và Spring Boot.',
      questions: [
        {
          id: 'sec-q1',
          question:
            'Tại sao Payload của JWT KHÔNG ĐƯỢC chứa thông tin nhạy cảm như mật khẩu hay số thẻ ngân hàng?',
          options: [
            { key: 'A', text: 'Vì JWT giới hạn payload tối đa 16 byte' },
            {
              key: 'B',
              text: 'Vì Payload của JWT chỉ được mã hoá Base64Url (ai cũng decode đọc được), chữ ký chỉ đảm bảo toàn vẹn chứ không giấu nội dung',
            },
            { key: 'C', text: 'Vì Spring Security sẽ xoá hết các trường lạ' },
            { key: 'D', text: 'Vì trình duyệt không gửi Header Authorization quá dài' },
          ],
          correctKey: 'B',
          explanation:
            'JWS (JWT thông thường) chỉ ký số để chống giả mạo, không mã hóa nội dung. Bất kỳ ai cầm chuỗi token đều có thể Base64-decode để đọc toàn bộ claims bên trong.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-sec-1',
        front: 'Khác biệt giữa HTTP 401 Unauthorized và 403 Forbidden?',
        back: '401 nghĩa là chưa xác thực (thiếu hoặc sai token/hết hạn). 403 nghĩa là server đã biết bạn là ai nhưng vai trò (Role/Permission) của bạn không được phép truy cập tài nguyên này.',
      },
    ],
    nextSteps: [
      'Chuyển sang trụ cột 3: SQL & Cơ sở dữ liệu để hiểu B+Tree Index và tối ưu truy vấn thật sâu.',
    ],
  },
];
