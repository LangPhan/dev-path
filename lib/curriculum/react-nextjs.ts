import type { Lesson } from '../types';

export const reactFoundationsPart1: Lesson[] = [
  {
    id: 'react-about-and-nextjs',
    trackId: 'react-nextjs',
    moduleId: 'react-foundations-web',
    title: 'Ch. 1: Về React, Next.js & 7 khối kiến trúc ứng dụng Web',
    sidebarTitle: 'Ch. 1: React & Next.js',
    subtitle:
      'Dựa trên Next.js React Foundations (Ch. 1): Hiểu rõ vì sao React chỉ giải quyết lớp giao diện (UI) còn Next.js hoàn thiện phần khung sản xuất (Routing, Rendering, Data Fetching, Performance) — kèm góc nhìn kiến trúc tại doanh nghiệp lớn.',
    durationMinutes: 20,
    level: 'Cơ bản',
    keyTakeaway:
      'React là thư viện chuyên xây dựng UI tương tác theo mô hình Component; Next.js là framework bổ sung cấu trúc định tuyến, tối ưu bundle, Server Rendering và kiến trúc production để đội ngũ kỹ sư có thể triển khai quy mô lớn.',
    sections: [
      {
        id: 'building-blocks',
        title: '7 khối kiến trúc của một ứng dụng Web hiện đại',
        paragraphs: [
          'Khi xây dựng sản phẩm thật thay vì bài tập nhỏ, viết HTML và nút bấm mới chỉ là phần nổi. Tài liệu React Foundations của Next.js chỉ ra rằng mọi ứng dụng web hoàn chỉnh đều cần giải quyết đồng thời 7 bài toán cốt lõi: Giao diện (UI), Điều hướng (Routing), Nạp dữ liệu (Data Fetching), Chiến lược Render (Rendering), Tích hợp hệ sinh thái (Integrations), Hạ tầng triển khai (Infrastructure) và Hiệu năng / Khả năng mở rộng.',
          'React chủ động giữ phạm vi gọn nhẹ — tập trung giải quyết xuất sắc lớp UI. Next.js đứng phía trên React để đảm nhận toàn bộ các khối còn lại theo chuẩn thống nhất, giúp bạn không phải tự ghép nối hàng chục thư viện rời rạc (bundler, router, SSR server, image optimizer).',
        ],
        table: {
          headers: ['Khối kiến trúc', 'React thuần (Library)', 'Next.js (Production Framework)'],
          rows: [
            [
              'User Interface',
              'Cốt lõi: Component, JSX, Hooks, Virtual DOM / Fiber.',
              'Dùng trực tiếp React 19 + tối ưu sẵn Font, Image và Script.',
            ],
            [
              'Routing & Layout',
              'Không tích hợp sẵn (phải cài React Router / TanStack Router).',
              'App Router theo cấu trúc thư mục, hỗ trợ Nested Layout, Loading & Error Boundary.',
            ],
            [
              'Rendering & SEO',
              'Mặc định Client-Side Rendering (CSR) — trình duyệt phải tải JS mới vẽ trang.',
              'Kết hợp linh hoạt RSC, SSR, SSG, ISR và Streaming HTML để đạt LCP/SEO tối ưu.',
            ],
            [
              'Data Fetching & BFF',
              'Gọi API ở client (dễ gặp request waterfall và lộ khóa bí mật nếu không cẩn thận).',
              'Fetch trực tiếp trên Server Component, Route Handlers (`/api/*`) và Server Actions.',
            ],
          ],
        },
        quiz: {
          title: 'Dự đoán trước khi đi sâu',
          questions: [
            {
              id: 'rf-ch1-pre',
              question:
                'Hai đội dự án cùng dùng một bộ component React giống hệt nhau: App A dùng Next.js code-split + RSC (180KB JS), App B dùng SPA bundle đơn 1.8MB. Chênh lệch 3,2 giây thời gian tương tác chủ yếu đến từ đâu?',
              options: [
                { key: 'A', text: 'Cú pháp JSX của Next.js chạy nhanh hơn React thuần' },
                {
                  key: 'B',
                  text: 'Chi phí mạng, tải bundle JS và parse/compile trước khi React kịp chạy dòng đầu tiên',
                },
                { key: 'C', text: 'Next.js không cần chạy Virtual DOM diffing' },
                { key: 'D', text: 'App B thiếu bọc React.memo cho các nút bấm' },
              ],
              correctKey: 'B',
              explanation:
                'Phần thực thi React + hydrate tốn gần như tương đương (~250ms). Chính kiến trúc build, code-splitting theo route và giảm lượng JS gửi xuống trình duyệt tạo nên sự chênh lệch hàng giây.',
            },
          ],
        },
        diagram: {
          kind: 'timeline-compare',
          title: 'Cùng source React, khác kiến trúc phân phối (chênh 3,2 giây)',
          caption:
            'Bấm Bắt đầu để quan sát sự khác biệt giữa ứng dụng đã tối ưu kiến trúc (App A) và SPA bundle phình to (App B).',
          rows: [
            {
              name: 'App A — Next.js App Router, 180KB JS, Edge CDN',
              subtitle: 'Tương tác ở 0.9s',
              totalLabel: '0.9s',
              beforeCodeLabel: '0,65s trước khi React chạy dòng đầu tiên',
              segments: [
                { label: 'DNS + TCP + TLS', ms: 300, colorClass: 'bg-sky-500' },
                { label: 'Tải bundle JS', ms: 200, colorClass: 'bg-violet-500' },
                { label: 'Parse & Compile', ms: 150, colorClass: 'bg-amber-500' },
                { label: 'Chạy JS + Hydrate', ms: 250, colorClass: 'bg-emerald-500' },
              ],
            },
            {
              name: 'App B — SPA đơn khối 1.8MB, không code-split',
              subtitle: 'Tương tác ở 4.1s',
              totalLabel: '4.1s',
              beforeCodeLabel:
                '3,85s trước khi React chạy dòng đầu tiên — chênh 3,2 giây',
              segments: [
                { label: 'DNS + TCP + TLS', ms: 700, colorClass: 'bg-sky-500' },
                { label: 'Tải bundle JS', ms: 1750, colorClass: 'bg-violet-500' },
                { label: 'Parse & Compile', ms: 1400, colorClass: 'bg-amber-500' },
                { label: 'Chạy JS + Hydrate', ms: 250, colorClass: 'bg-emerald-500' },
              ],
            },
          ],
        },
      },
      {
        id: 'ch1-enterprise',
        title: 'Thực chiến tại doanh nghiệp lớn: Vì sao chọn Next.js + Spring Boot?',
        paragraphs: [
          'Tại các doanh nghiệp tài chính, thương mại điện tử hay SaaS quy mô hàng chục đội kỹ sư, Next.js hiếm khi thay thế hoàn toàn tầng nghiệp vụ lõi viết bằng Java Spring Boot. Thay vào đó, Next.js đóng vai trò lớp trình bày và BFF (Backend-for-Frontend): gom nhiều cuộc gọi microservice thành 1 payload gọn nhẹ, render sẵn HTML trên server để đạt SEO/Core Web Vitals cao và ẩn hoàn toàn endpoint nội bộ khỏi trình duyệt.',
        ],
        bullets: [
          'Monorepo (Turborepo / Nx): Chia sẻ chung gói `@company/ui` (Design System), `@company/types` (DTO đồng bộ với OpenAPI của Spring Boot) và `@company/eslint-config` giữa 5–10 ứng dụng web.',
          'Chuẩn hóa DX & Onboarding: Nhờ quy ước thư mục của Next.js App Router, một kỹ sư chuyển từ team Thanh toán sang team Kho vận có thể đọc hiểu ngay cấu trúc route, layout và API chỉ trong ngày đầu tiên.',
          'Ngân sách hiệu năng (Performance Budget): CI tự động chặn Pull Request nếu First Load JS của một route vượt quá ngưỡng cho phép (ví dụ 200KB gzipped).',
        ],
        callout: {
          title: 'Tư duy Senior khi chọn công nghệ',
          body: 'Không phải bài toán nào cũng cần SSR nặng. Trang nội bộ (Internal Admin Dashboard) sau màn hình login có thể tận dụng Next.js cho cấu trúc định tuyến, bảo mật BFF và tối ưu build, kết hợp Client fetching mượt mà cho các bảng tương tác mật độ cao.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 1',
      intro: 'Xác nhận bạn phân biệt rạch ròi vai trò của React, Next.js và mô hình BFF doanh nghiệp.',
      questions: [
        {
          id: 'rf-ch1-q1',
          question:
            'Trong kiến trúc doanh nghiệp kết hợp Next.js và Java Spring Boot, vai trò chính của mô hình BFF (Backend-for-Frontend) trên Next.js là gì?',
          options: [
            { key: 'A', text: 'Thay thế hoàn toàn PostgreSQL bằng LocalStorage' },
            {
              key: 'B',
              text: 'Gom dữ liệu từ nhiều service backend, giữ bí mật token/API nội bộ ở server và trả đúng định dạng UI cần',
            },
            { key: 'C', text: 'Biên dịch mã Java sang JavaScript chạy trong trình duyệt' },
            { key: 'D', text: 'Loại bỏ hoàn toàn nhu cầu xác thực người dùng' },
          ],
          correctKey: 'B',
          explanation:
            'BFF giúp giảm số lượng round-trip từ trình duyệt, ẩn cấu trúc microservice nội bộ và ngăn rò rỉ khóa bí mật ra phía client.',
        },
        {
          id: 'rf-ch1-q2',
          question: 'Phát biểu nào đúng nhất về mối quan hệ giữa React và Next.js?',
          options: [
            { key: 'A', text: 'Next.js là một thư viện hoàn toàn thay thế React' },
            {
              key: 'B',
              text: 'React tập trung vào lớp UI; Next.js là framework xây trên React để bổ sung Routing, Rendering, Data Fetching và tối ưu Production',
            },
            { key: 'C', text: 'React chỉ chạy trên Server còn Next.js chỉ chạy trên Client' },
            { key: 'D', text: 'Dùng Next.js thì không được dùng React Hooks như useState' },
          ],
          correctKey: 'B',
          explanation:
            'Next.js sử dụng React làm nền tảng UI và cung cấp các khối kiến trúc production hoàn chỉnh xung quanh nó.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-rf1-1',
        front: '7 khối kiến trúc cốt lõi của một ứng dụng Web theo Next.js React Foundations gồm những gì?',
        back: 'User Interface (UI), Routing, Data Fetching, Rendering, Integrations, Infrastructure, và Performance / Scalability / Developer Experience.',
      },
      {
        id: 'fc-rf1-2',
        front: 'Tại sao doanh nghiệp lớn thường đặt Next.js làm lớp BFF trước Java Spring Boot?',
        back: 'Để render HTML nhanh (SEO & LCP), gom nhiều cuộc gọi API nội bộ thành một phản hồi gọn nhẹ cho UI, quản lý HttpOnly session cookie an toàn và ẩn địa chỉ microservice lõi.',
      },
    ],
    nextSteps: [
      'Bước sang Chương 2–3 để mổ xẻ cách trình duyệt biến HTML thành DOM Tree, cập nhật UI bằng JS thuần và tự tay đo Main Thread + Layout Thrashing.',
    ],
  },
  {
    id: 'js-before-react',
    trackId: 'react-nextjs',
    moduleId: 'react-foundations-web',
    title: 'Ch. 2–3: Rendering UI, DOM Tree & Cập nhật giao diện bằng JS',
    sidebarTitle: 'Ch. 2–3: DOM & Imperative JS',
    subtitle:
      'Dựa trên React Foundations (Ch. 2 & 3): Phân biệt HTML gốc và DOM sống trong bộ nhớ trình duyệt, lý do thao tác DOM mệnh lệnh (Imperative) nhanh chóng trở thành ác mộng bảo trì, cùng hai bài lab đo Main Thread và Layout Thrashing thật.',
    durationMinutes: 28,
    level: 'Cơ bản',
    keyTakeaway:
      'HTML chỉ là văn bản khởi tạo; DOM là cấu trúc cây đối tượng sống mà JavaScript tương tác. Khi ứng dụng lớn lên, lập trình mệnh lệnh trực tiếp trên DOM vừa khó bảo trì vừa dễ gây Layout Thrashing — đó là lý do React ra đời với tư duy Khai báo (Declarative).',
    sections: [
      {
        id: 'html-vs-dom',
        title: 'HTML không phải là DOM — Từ URL đến Render Tree',
        paragraphs: [
          'Khi trình duyệt truy cập một địa chỉ web, server trả về chuỗi văn bản HTML. Trình duyệt phân tích chuỗi này thành cấu trúc cây gọi là DOM (Document Object Model), đồng thời phân tích CSS thành CSSOM, rồi kết hợp chúng thành Render Tree để tính Layout và vẽ Paint lên màn hình.',
          'Trước khi DOM được tạo ra, yêu cầu phải đi qua URL và DNS. Hãy bấm Next để bóc tách từng thành phần của URL — kiến thức nền bắt buộc cho cả Frontend Router lẫn Backend Controller.',
        ],
        diagram: {
          kind: 'url-anatomy',
          title: 'URL Anatomy: bóc tách từng phần của địa chỉ web',
          parts: [
            {
              id: 'scheme',
              text: 'https://',
              label: 'Scheme (Giao thức)',
              positionHint: 'Nằm trước dấu ://',
              detail:
                'Quy định giao thức giữa trình duyệt và server. HTTPS bổ sung lớp mã hóa TLS bảo vệ dữ liệu trên đường truyền.',
              accentClass: 'text-violet-400 bg-violet-500/15 border-violet-500/40',
            },
            {
              id: 'subdomain',
              text: 'api.',
              label: 'Subdomain',
              positionHint: 'Trước tên miền chính',
              detail:
                'Tách biệt dịch vụ logic như api, cdn, auth. Thường trỏ sang một cụm Load Balancer hoặc bản ghi DNS CNAME riêng.',
              accentClass: 'text-sky-400 bg-sky-500/15 border-sky-500/40',
            },
            {
              id: 'domain',
              text: 'devpath.vn',
              label: 'Root Domain',
              positionHint: 'Định danh tổ chức',
              detail:
                'Tên miền gốc được phân giải qua hệ thống DNS để lấy địa chỉ IP máy chủ.',
              accentClass: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/40',
            },
            {
              id: 'port',
              text: ':8080',
              label: 'Port',
              positionHint: 'Sau dấu hai chấm',
              detail:
                'Cổng tiến trình lắng nghe trên server (80 HTTP, 443 HTTPS, 3000 Next.js, 8080 Spring Boot).',
              accentClass: 'text-amber-400 bg-amber-500/15 border-amber-500/40',
            },
            {
              id: 'path',
              text: '/courses/search',
              label: 'Path',
              positionHint: 'Sau domain & port',
              detail:
                'Định tuyến tài nguyên tới Next.js App Router segment hoặc Spring Boot @RestController.',
              accentClass: 'text-rose-400 bg-rose-500/15 border-rose-500/40',
            },
            {
              id: 'query',
              text: '?track=react&page=1',
              label: 'Query String',
              positionHint: 'Bắt đầu bằng dấu ?',
              detail:
                'Các cặp key=value gửi lên server để lọc, sắp xếp, phân trang — đây cũng là nguồn URL State chuẩn trong ứng dụng doanh nghiệp.',
              accentClass: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/40',
            },
            {
              id: 'fragment',
              text: '#dom-tree',
              label: 'Fragment (Hash)',
              positionHint: 'Bắt đầu bằng dấu #',
              detail:
                'Chỉ dùng cục bộ trên trình duyệt để cuộn tới section tương ứng — KHÔNG BAO GIỜ được gửi lên server trong HTTP Request.',
              accentClass: 'text-fuchsia-400 bg-fuchsia-500/15 border-fuchsia-500/40',
            },
          ],
        },
      },
      {
        id: 'imperative-vs-declarative',
        title: 'Imperative JS (Mệnh lệnh) vs Declarative UI (Khai báo)',
        paragraphs: [
          'Trong Chương 3 của React Foundations, để chèn một thẻ `<h1>` vào trang bằng JavaScript thuần, bạn phải ra lệnh từng bước tỉ mỉ: tìm nút `#app`, tạo phần tử `h1`, tạo text node, nối text vào `h1`, rồi gắn `h1` vào `#app`. Đó là lập trình mệnh lệnh (Imperative) — mô tả CÁCH làm từng bước.',
          'Với React (Declarative), bạn chỉ mô tả GIAO DIỆN TRÔNG NHƯ THẾ NÀO ứng với dữ liệu hiện tại (`UI = f(state)`), còn việc tính toán bước cập nhật DOM tối ưu do React đảm nhiệm.',
        ],
        codePair: {
          leftTitle: 'Imperative (JavaScript DOM thuần)',
          leftCode: `const app = document.getElementById('app');
const h1 = document.createElement('h1');
const text = document.createTextNode(
  'Develop. Preview. Ship.'
);
h1.appendChild(text);
app.appendChild(h1);`,
          leftNote:
            'Khi có 50 trạng thái lọc, sắp xếp và thông báo lỗi, việc tự đồng bộ các nút DOM thủ công cực kỳ dễ gây lỗi lệch trạng thái (UI desync).',
          rightTitle: 'Declarative (React UI = f(state))',
          rightCode: `function Header({ title }: { title: string }) {
  return <h1>{title}</h1>;
}

// React tự đối chiếu & cập nhật đúng nút đổi
<Header title="Develop. Preview. Ship." />`,
          rightNote:
            'Bạn chỉ mô tả đích đến của giao diện theo dữ liệu đầu vào; dễ đọc, dễ kiểm thử và loại bỏ hàng loạt lỗi đồng bộ DOM thủ công.',
          language: 'tsx',
        },
      },
      {
        id: 'lab-main-thread',
        title: 'Thực chiến doanh nghiệp 1: Main Thread & Ngưỡng Long Task (50ms)',
        paragraphs: [
          'Dù dùng JS thuần hay React, mọi phép tính đồng bộ đều chia sẻ DUY NHẤT một Main Thread với sự kiện bấm chuột, gõ phím và vẽ khung hình 60fps. Ở các sản phẩm lớn (như bảng giao dịch chứng khoán hay CRM nhiều cột), một vòng lặp xử lý mảng nặng trong render sẽ làm sụt điểm INP (Interaction to Next Paint) của Google Core Web Vitals.',
        ],
        lab: {
          type: 'main-thread-lab',
          title: 'Main Thread bị chiếm: đồng hồ đứng, input chết',
          description:
            'Chạy đồng hồ, bấm chặn Main Thread rồi lập tức gõ vào ô văn bản để cảm nhận trực tiếp ngưỡng Long Task (> 50ms).',
        },
      },
      {
        id: 'lab-layout-thrashing',
        title: 'Thực chiến doanh nghiệp 2: Đo Layout Thrashing bằng millisecond thật',
        paragraphs: [
          'Khi bạn viết code thao tác DOM trực tiếp (trong `useLayoutEffect`, thư viện tooltip hoặc kéo thả) mà xen kẽ phép đọc (`offsetWidth`) với phép ghi (`style.width`), trình duyệt bị ép chạy Forced Synchronous Layout lặp đi lặp lại. Hãy tự đo chênh lệch ngay trên máy của bạn.',
        ],
        codePair: {
          leftTitle: 'Cách 1: Đọc — Ghi xen kẽ (Chậm)',
          leftCode: `for (const item of items) {
  const w = item.offsetWidth; // ĐỌC
  item.style.width = w + 1 + 'px'; // GHI
}`,
          leftNote:
            'Mỗi lần ghi làm layout bị đánh dấu bẩn. Lần đọc ngay sau đó buộc trình duyệt tính lại toàn bộ layout ngay lập tức.',
          rightTitle: 'Cách 2: Gom Đọc trước — Gom Ghi sau (Nhanh)',
          rightCode: `const widths = items.map(
  (el) => el.offsetWidth
);
items.forEach((el, i) => {
  el.style.width = widths[i] + 1 + 'px';
});`,
          rightNote:
            'Toàn bộ phép đọc chạy khi layout còn sạch, rồi toàn bộ phép ghi chạy một lượt để trình duyệt gom thành đúng 1 lần tính layout.',
          language: 'typescript',
        },
        lab: {
          type: 'layout-thrashing-lab',
          title: 'Benchmark thực tế trên chính trình duyệt của bạn',
          description:
            'Chạy cùng một công việc trên 350 phần tử DOM thật với hai thứ tự đọc-ghi khác nhau để so sánh millisecond thực tế.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 2–3',
      intro: 'Kiểm chứng hiểu biết về DOM, tư duy Declarative và hiệu năng trình duyệt.',
      questions: [
        {
          id: 'js-final-1',
          question:
            'Cho URL https://api.devpath.vn:8080/courses?track=sql#index. Phần nào KHÔNG được trình duyệt gửi lên server trong HTTP Request?',
          options: [
            { key: 'A', text: 'Query string (?track=sql)' },
            { key: 'B', text: 'Port (:8080)' },
            { key: 'C', text: 'Fragment (#index)' },
            { key: 'D', text: 'Subdomain (api)' },
          ],
          correctKey: 'C',
          explanation:
            'Fragment (#index) chỉ dùng cục bộ trên trình duyệt để cuộn trang hoặc anchor, không bao giờ xuất hiện trong HTTP Request gửi lên server.',
        },
        {
          id: 'js-final-2',
          question:
            'Sự khác biệt cốt lõi giữa HTML gốc server trả về và DOM là gì?',
          options: [
            { key: 'A', text: 'HTML chỉ dùng cho CSS, DOM chỉ dùng cho ảnh' },
            {
              key: 'B',
              text: 'HTML là văn bản khởi tạo ban đầu; DOM là biểu diễn cây đối tượng sống trong bộ nhớ trình duyệt có thể thay đổi liên tục bởi JS',
            },
            { key: 'C', text: 'DOM luôn giống hệt file HTML gốc và không bao giờ thay đổi' },
            { key: 'D', text: 'Trình duyệt chỉ tạo DOM khi dự án có cài React' },
          ],
          correctKey: 'B',
          explanation:
            'HTML đại diện cho nội dung trang ban đầu, còn DOM đại diện cho nội dung trang hiện tại đã được JavaScript/React cập nhật trong bộ nhớ.',
        },
        {
          id: 'js-final-3',
          question:
            'Tại sao cách gom đọc offsetWidth hết một lượt rồi mới gán style.width lại nhanh hơn đọc-ghi xen kẽ nhiều lần?',
          options: [
            { key: 'A', text: 'Vì Array.map tối ưu bộ nhớ tốt hơn vòng lặp for' },
            {
              key: 'B',
              text: 'Vì tránh Forced Synchronous Layout — trình duyệt chỉ phải tính lại layout 1 lần thay vì N lần',
            },
            { key: 'C', text: 'Vì phép ghi style.width không bao giờ kích hoạt Reflow' },
            { key: 'D', text: 'Vì JavaScript engine bỏ qua các phần tử trùng kích thước' },
          ],
          correctKey: 'B',
          explanation:
            'Đọc-ghi xen kẽ ép trình duyệt chạy Forced Synchronous Layout ở mỗi bước lặp. Gom đọc trước rồi gom ghi cho phép trình duyệt batch thành một chu kỳ layout duy nhất.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-js-1',
        front: 'Khác biệt giữa lập trình Imperative (JS thuần) và Declarative (React)?',
        back: 'Imperative mô tả từng bước thao tác DOM (createElement, appendChild). Declarative mô tả trạng thái UI mong muốn ứng với dữ liệu hiện tại để React tự tính toán bước cập nhật tối ưu.',
      },
      {
        id: 'fc-js-2',
        front: 'Ngưỡng Long Task trên Main Thread của trình duyệt là bao nhiêu ms?',
        back: '50ms. Bất kỳ tác vụ đồng bộ nào vượt 50ms đều làm rớt khung hình (60fps = 16.6ms) và giảm chỉ số Core Web Vitals INP.',
      },
      {
        id: 'fc-js-3',
        front: 'Quy tắc vàng tránh Layout Thrashing trong useLayoutEffect là gì?',
        back: 'Đọc toàn bộ thông số hình học (getBoundingClientRect, offsetWidth) trước, sau đó mới ghi toàn bộ thay đổi style — không bao giờ đọc-ghi xen kẽ trong cùng vòng lặp.',
      },
    ],
    nextSteps: [
      'Chuyển sang Chương 4 để hiểu cơ chế biên dịch JSX thành JavaScript thuần và lý do doanh nghiệp lớn dùng SWC + TypeScript Strict Mode.',
    ],
  },
  {
    id: 'react-getting-started-jsx',
    trackId: 'react-nextjs',
    moduleId: 'react-foundations-web',
    title: 'Ch. 4: Khởi đầu với React, JSX & Compiler (Babel / SWC)',
    sidebarTitle: 'Ch. 4: JSX & SWC Compiler',
    subtitle:
      'Dựa trên React Foundations (Ch. 4): Trình duyệt hoàn toàn không hiểu cú pháp JSX. Tìm hiểu `react` vs `react-dom`, 3 quy tắc vàng của JSX, và cách Next.js dùng SWC viết bằng Rust để biên dịch hàng nghìn file nhanh gấp 20 lần.',
    durationMinutes: 18,
    level: 'Cơ bản',
    keyTakeaway:
      'JSX chỉ là cú pháp đường (syntactic sugar) được biên dịch thành các lệnh gọi hàm JavaScript (`jsx()` / `React.createElement()`) tạo ra object React Element thuần nhẹ — hoàn toàn không phải HTML trực tiếp.',
    sections: [
      {
        id: 'jsx-compilation',
        title: 'Trình duyệt không hiểu JSX — Điều gì xảy ra lúc biên dịch?',
        paragraphs: [
          'Trong Chương 4 của React Foundations, bạn thấy ta cần 2 gói tách biệt: `react` (lõi định nghĩa Component, Hooks, Reconciliation) và `react-dom` (bộ kết nối để vẽ cây React ra DOM trình duyệt qua `createRoot`). Tách riêng hai gói này là lý do cùng một lõi React có thể chạy trên Web (`react-dom`) lẫn Mobile (`react-native`).',
          'Để trình duyệt chạy được JSX, một trình biên dịch (Compiler như Babel hoặc Next.js SWC) phải biến đổi mọi thẻ JSX thành lời gọi hàm JavaScript thuần tạo ra đối tượng React Element trước khi gửi xuống trình duyệt.',
        ],
        codePair: {
          leftTitle: 'Mã nguồn bạn viết (JSX)',
          leftCode: `export function HeroBanner() {
  return (
    <section className="hero">
      <h1>Develop. Preview. Ship.</h1>
    </section>
  );
}`,
          leftNote:
            'JSX tuân thủ 3 quy tắc bắt buộc: (1) Trả về đúng 1 phần tử gốc (hoặc Fragment `<>...</>`), (2) Đóng mọi thẻ kể cả `<img />`, (3) Thuộc tính nhiều từ viết camelCase (`className`, `htmlFor`, `onClick`).',
          rightTitle: 'Đầu ra sau SWC Compiler (JS thuần)',
          rightCode: `import { jsx as _jsx } from 'react/jsx-runtime';

export function HeroBanner() {
  return _jsx('section', {
    className: 'hero',
    children: _jsx('h1', {
      children: 'Develop. Preview. Ship.'
    })
  });
}`,
          rightNote:
            'Kết quả cuối cùng chỉ là một plain JavaScript object siêu nhẹ `{ $$typeof: Symbol(react.transitional.element), type: "section", props: ... }`.',
          language: 'tsx',
        },
        callout: {
          title: 'Chi tiết bảo mật ẩn sau $$typeof Symbol',
          body: 'Vì mỗi React Element gắn cờ `$$typeof: Symbol.for("react.transitional.element")` (không thể serialize qua JSON từ API bên ngoài), React tự động chặn một dạng tấn công XSS khi dữ liệu JSON độc hại cố giả mạo một React Element!',
        },
      },
      {
        id: 'ch4-enterprise-swc',
        title: 'Thực chiến doanh nghiệp lớn: SWC/Turbopack & TypeScript Strict Mode',
        paragraphs: [
          'Ở dự án nhỏ có 20 file, Babel chạy trong vài giây. Nhưng ở sản phẩm doanh nghiệp có 3.000+ file TypeScript, thời gian chờ build CI và Fast Refresh quyết định năng suất của cả trăm lập trình viên. Next.js thay thế Babel bằng SWC (viết bằng Rust) để rút thời gian biên dịch xuống 10–20 lần.',
        ],
        table: {
          headers: ['Thực hành chuẩn Enterprise', 'Vấn đề giải quyết', 'Cấu hình thực tế'],
          rows: [
            [
              'SWC + Turbopack thay Babel',
              'Xóa bỏ tình trạng sửa 1 dòng CSS phải đợi 8 giây hot-reload hoặc CI build 15 phút.',
              'Mặc định trong Next.js 16 (`next dev --turbopack`, tránh thêm `.babelrc` tùy biến trừ khi bất khả kháng).',
            ],
            [
              'TypeScript `strict: true`',
              'Chặn 80% lỗi `Cannot read properties of undefined` ngay trong IDE trước khi merge PR.',
              'Bật `strict`, `noUncheckedIndexedAccess` trong `tsconfig.json` và chạy `tsc --noEmit` trên GitHub Actions.',
            ],
            [
              'Chống XSS bằng JSX escaping',
              'React tự động escape chuỗi trong `{userInput}` để ngăn chèn mã `<script>`.',
              'Cấm dùng `dangerouslySetInnerHTML` trên dữ liệu chưa qua bộ lọc DOMPurify; kiểm tra tự động bằng ESLint security rule.',
            ],
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 4',
      intro: 'Đảm bảo bạn hiểu bản chất JSX, React Element và quy tắc an toàn khi render.',
      questions: [
        {
          id: 'rf-ch4-q1',
          question: 'Tại sao trong JSX ta phải viết `className` và `htmlFor` thay vì `class` và `for`?',
          options: [
            { key: 'A', text: 'Vì trình duyệt đã xóa bỏ thuộc tính class trong HTML5' },
            {
              key: 'B',
              text: 'Vì JSX được biên dịch trực tiếp sang JavaScript, mà `class` và `for` là từ khóa dành riêng của JS (và khớp tên thuộc tính DOM API)',
            },
            { key: 'C', text: 'Vì Tailwind CSS yêu cầu dùng className' },
            { key: 'D', text: 'Vì SWC không hỗ trợ chữ thường' },
          ],
          correctKey: 'B',
          explanation:
            'JSX là cú pháp mở rộng của JavaScript, ánh xạ trực tiếp sang thuộc tính đối tượng DOM (`element.className`, `label.htmlFor`) và tránh trùng từ khóa JS.',
        },
        {
          id: 'rf-ch4-q2',
          question:
            'Khi bạn render một chuỗi người dùng nhập `<img src=x onerror=alert(1)>` bằng `{comment}` trong JSX, điều gì xảy ra?',
          options: [
            { key: 'A', text: 'Mã alert(1) được thực thi ngay lập tức (lỗi XSS)' },
            {
              key: 'B',
              text: 'React tự động escape chuỗi và hiển thị nguyên văn ký tự dưới dạng text an toàn',
            },
            { key: 'C', text: 'Trình duyệt báo lỗi cú pháp và trắng trang' },
            { key: 'D', text: 'React tự động xóa bỏ toàn bộ chuỗi đó' },
          ],
          correctKey: 'B',
          explanation:
            'React mặc định escape mọi giá trị chuỗi nhúng trong JSX trước khi đưa vào DOM, bảo vệ ứng dụng khỏi XSS cơ bản.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-rf4-1',
        front: '3 quy tắc cú pháp bắt buộc của JSX là gì?',
        back: '(1) Trả về một phần tử gốc duy nhất (hoặc Fragment <>...</>), (2) Đóng tất cả các thẻ kể cả thẻ tự đóng như <input />, (3) Viết camelCase cho hầu hết thuộc tính (className, onClick, tabIndex).',
      },
      {
        id: 'fc-rf4-2',
        front: 'Tại sao React tách riêng gói `react` và `react-dom`?',
        back: '`react` chứa lõi độc lập nền tảng (Component, Hooks, Scheduler). `react-dom` là renderer gắn vào DOM trình duyệt — tách riêng cho phép dùng cùng lõi React cho Web, Mobile (React Native) hay TV.',
      },
    ],
    nextSteps: [
      'Chuyển sang Chương 5: Xây dựng UI bằng Component & Tư duy Composition — có kèm mô phỏng trực quan cây re-render!',
    ],
  },
  {
    id: 'react-components-composition',
    trackId: 'react-nextjs',
    moduleId: 'react-foundations-core',
    title: 'Ch. 5: Xây dựng UI bằng Component & Tư duy Composition',
    sidebarTitle: 'Ch. 5: Components & Composition',
    subtitle:
      'Dựa trên React Foundations (Ch. 5): Chia nhỏ giao diện thành cây Component tái sử dụng — và cách các đội kỹ sư doanh nghiệp lớn dùng Composition Pattern để loại bỏ Prop Drilling lẫn re-render thừa mà không cần lạm dụng React.memo.',
    durationMinutes: 24,
    level: 'Cơ bản',
    keyTakeaway:
      'Một Component tốt chỉ nên có một trách nhiệm rõ ràng. Thay vì nhồi 25 props cấu hình vào một God Component, hãy dùng Composition (`children`, slots, Compound Components) để vừa dễ mở rộng vừa tự động tối ưu re-render.',
    sections: [
      {
        id: 'component-tree-basics',
        title: 'Cây Component & Sức mạnh của Composition',
        paragraphs: [
          'Chương 5 của React Foundations dạy ta phân rã giao diện như các khối Lego: một `<HomePage>` chứa `<Header>`, `<ArticleList>` và `<Footer>`. Component React thực chất là một hàm JavaScript viết hoa chữ cái đầu (PascalCase) trả về JSX — giúp React phân biệt `<Header />` (Component tự tạo) với `<header>` (thẻ HTML chuẩn).',
          'Sai lầm kinh điển khi từ Junior lên Middle là đặt state quá cao ở component gốc rồi truyền props xuyên qua 4–5 tầng trung gian (Prop Drilling), kéo theo toàn bộ cây con re-render mỗi lần người dùng gõ một ký tự. Hãy tự thử nghiệm trên mô phỏng cây Component bên dưới!',
        ],
        lab: {
          type: 'react-rerender-lab',
          title: 'Mô phỏng trực quan Cây Component & Lan truyền Re-render',
          description:
            'Chuyển đổi giữa 3 kiến trúc (State ở Root, Đẩy State xuống Component lá, và Composition với children) rồi bấm Cập nhật State để thấy chính xác nút nào bị re-render!',
        },
      },
      {
        id: 'ch5-enterprise-architecture',
        title: 'Thực chiến doanh nghiệp lớn: Design System & Feature-Sliced Architecture',
        paragraphs: [
          'Trong codebase doanh nghiệp có hàng trăm màn hình, cấu trúc thư mục và cách thiết kế API của Component quyết định dự án có sống khỏe sau 3 năm hay không.',
        ],
        codePair: {
          leftTitle: 'Anti-pattern: "God Component" 20 props',
          leftCode: `<DataCard
  title="Doanh thu"
  showIcon
  iconType="chart"
  hasFooter
  footerText="Cập nhật 5p trước"
  onFooterClick={fn}
  hideBorderOnMobile
/>`,
          leftNote:
            'Mỗi lần PM thêm 1 yêu cầu nhỏ lại phải nhồi thêm 2 boolean prop, dẫn tới hàng chục nhánh `if/else` rối rắm bên trong component.',
          rightTitle: 'Chuẩn Enterprise: Compound / Slot Composition',
          rightCode: `<Card>
  <CardHeader>
    <CardTitle>Doanh thu</CardTitle>
  </CardHeader>
  <CardContent>{chart}</CardContent>
  <CardFooter>
    <Button onClick={fn}>Chi tiết</Button>
  </CardFooter>
</Card>`,
          rightNote:
            'Linh hoạt vô hạn theo mô hình Radix UI / shadcn / Avara UI: mỗi mảnh nhỏ gọn, dễ đọc, tái sử dụng cao và giữ chuẩn Accessibility.',
          language: 'tsx',
        },
        bullets: [
          'Phân tầng thư mục theo Domain/Feature: Tách rõ `components/ui/` (nguyên tử vô trạng thái, không dính nghiệp vụ) với `features/orders/components/` (gắn chặt nghiệp vụ đơn hàng).',
          'Đặt Error Boundary ở ranh giới từng Widget: Nếu widget "Gợi ý sản phẩm" gặp lỗi dữ liệu, chỉ widget đó hiện fallback an toàn thay vì làm trắng toàn bộ trang thanh toán.',
          'Không bao giờ khai báo một Component mới BÊN TRONG thân hàm của một Component khác — vì mỗi lần render cha, hàm con có địa chỉ bộ nhớ mới khiến React unmount & remount toàn bộ cây con và mất sạch state/focus!',
        ],
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 5',
      intro: 'Kiểm tra tư duy thiết kế Component sạch và tránh bẫy vòng đời trong React.',
      questions: [
        {
          id: 'rf-ch5-q1',
          question:
            'Điều gì xảy ra nếu bạn định nghĩa `function ChildInput() { ... }` ngay bên trong thân hàm của `function ParentForm()`?',
          options: [
            { key: 'A', text: 'React tối ưu hóa giúp ChildInput chạy nhanh hơn' },
            {
              key: 'B',
              text: 'Mỗi lần ParentForm re-render, ChildInput trở thành một reference hàm mới nên React hủy và tạo mới (unmount/remount) DOM khiến ô input mất focus và mất sạch state',
            },
            { key: 'C', text: 'TypeScript không cho phép viết hàm bên trong hàm' },
            { key: 'D', text: 'Không có ảnh hưởng gì tới hiệu năng hay UX' },
          ],
          correctKey: 'B',
          explanation:
            'React so sánh `prevType === nextType` bằng phép so sánh tham chiếu (`===`). Khai báo component lồng bên trong tạo ra hàm mới mỗi lần render nên React coi là một loại component hoàn toàn khác và phá hủy toàn bộ nhánh DOM cũ.',
        },
        {
          id: 'rf-ch5-q2',
          question: 'Tại sao Composition (truyền qua prop `children`) giải quyết được Prop Drilling và giảm re-render?',
          options: [
            { key: 'A', text: 'Vì React không bao giờ render prop children' },
            {
              key: 'B',
              text: 'Component cha bên ngoài trực tiếp tạo và truyền element con xuống đúng chỗ cần, bỏ qua tầng trung gian và giữ nguyên reference element khi wrapper đổi state',
            },
            { key: 'C', text: 'Vì children tự động chuyển sang chạy trên Web Worker' },
            { key: 'D', text: 'Vì children biến mọi state thành biến toàn cục' },
          ],
          correctKey: 'B',
          explanation:
            'Tầng trung gian không cần nhận và chuyển tiếp props mà nó không dùng; đồng thời element truyền qua children giữ nguyên reference khi state nội bộ của wrapper thay đổi.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-rf5-1',
        front: 'Tại sao tên React Component bắt buộc viết hoa chữ cái đầu (PascalCase)?',
        back: 'JSX compiler dựa vào chữ cái đầu để phân biệt: chữ thường (`<div>`) biên dịch thành chuỗi thẻ HTML `"div"`, chữ hoa (`<Header />`) biên dịch thành tham chiếu hàm `Header`.',
      },
      {
        id: 'fc-rf5-2',
        front: 'Nguyên tắc vàng khi thiết kế Component tái sử dụng trong Design System doanh nghiệp?',
        back: 'Ưu tiên Composition (slots / children / Compound Components) thay vì nhồi hàng chục boolean props; luôn tách biệt UI primitive với logic nghiệp vụ và đảm bảo chuẩn Accessibility (keyboard, ARIA).',
      },
    ],
    nextSteps: [
      'Học Chương 6: Hiển thị dữ liệu với Props, Immutable Data Flow và cách đặt `key` đúng khi render danh sách.',
    ],
  },
  {
    id: 'react-props-data-flow',
    trackId: 'react-nextjs',
    moduleId: 'react-foundations-core',
    title: 'Ch. 6: Hiển thị dữ liệu với Props & Luồng dữ liệu một chiều',
    sidebarTitle: 'Ch. 6: Props & List Rendering',
    subtitle:
      'Dựa trên React Foundations (Ch. 6): Truyền dữ liệu linh hoạt bằng Props, render mảng bằng `.map()`, sức mạnh của thuộc tính `key` — và tiêu chuẩn TypeScript Discriminated Unions tại các dự án lớn.',
    durationMinutes: 20,
    level: 'Cơ bản',
    keyTakeaway:
      'Props chảy theo một chiều duy nhất từ Cha xuống Con và luôn chỉ đọc (read-only). Giữ tính thuần khiết (Pure Component) kết hợp `key` định danh bền vững từ database giúp React đối chiếu danh sách chính xác tuyệt đối.',
    sections: [
      {
        id: 'props-and-keys',
        title: 'Luồng dữ liệu một chiều, Render danh sách & Vai trò của `key`',
        paragraphs: [
          'Trong Chương 6 của React Foundations, ta chuyển tiêu đề cứng thành prop linh hoạt (`function Header({ title })`), dùng dấu ngoặc nhọn `{}` để nhúng biểu thức JavaScript (biến, template literal, toán tử ba ngôi) vào JSX, và dùng `Array.prototype.map()` để lặp qua danh sách dữ liệu.',
          'Một điểm cực kỳ quan trọng khi render danh sách: mỗi phần tử cần một `key` duy nhất và ổn định (như `user.id` từ PostgreSQL/Spring Boot). `key` không phải để tắt cảnh báo console — nó là chứng minh thư giúp React biết phần tử nào vừa được thêm, xóa hay đổi chỗ để giữ đúng DOM node và local state.',
        ],
        codePair: {
          leftTitle: 'Bẫy phổ biến: Dùng index làm key + Mutate props',
          leftCode: `function TaskList({ items }: { items: Task[] }) {
  items.sort((a, b) => a.id - b.id); // Mutate trực tiếp!
  return (
    <ul>
      {items.map((t, idx) => (
        <TaskRow key={idx} task={t} /> // Sai khi xóa/lọc!
      ))}
    </ul>
  );
}`,
          leftNote:
            '`items.sort()` làm thay đổi trực tiếp mảng gốc của cha (vi phạm tính thuần khiết), còn `key={idx}` làm lệch ô checkbox/input khi người dùng xóa dòng đầu tiên.',
          rightTitle: 'Chuẩn Production: Bất biến + Key định danh',
          rightCode: `function TaskList({ items }: { items: readonly Task[] }) {
  const sorted = items.toSorted((a, b) => a.id - b.id);
  return (
    <ul>
      {sorted.map((task) => (
        <TaskRow key={task.id} task={task} />
      ))}
    </ul>
  );
}`,
          rightNote:
            'Khai báo `readonly` + dùng `toSorted()` tạo bản sao mới an toàn, và gắn `key={task.id}` để React tái sử dụng chính xác từng Fiber node.',
          language: 'tsx',
        },
      },
      {
        id: 'ch6-enterprise-types',
        title: 'Thực chiến doanh nghiệp lớn: TypeScript Discriminated Unions cho Props',
        paragraphs: [
          'Ở dự án quy mô lớn, kiểu dữ liệu Props chính là bản hợp đồng giữa các thành viên trong team. Thay vì khai báo mọi prop đều optional (`?`) gây ra các tổ hợp trạng thái vô nghĩa (ví dụ vừa có `error` vừa có `data`), kỹ sư Senior dùng Discriminated Unions để trình biên dịch ép đúng ngay từ lúc gõ code.',
        ],
        codeBlock: {
          title: 'Hợp đồng Props chuẩn bằng Discriminated Union (TypeScript)',
          language: 'typescript',
          code: `type AsyncPanelProps<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string; onRetry: () => void }
  | { status: 'ready'; data: readonly T[] };

// Khi status === 'ready', TypeScript đảm bảo chắc chắn có \`data\`
// và cấm truyền nhầm \`onRetry\` hoặc quên kiểm tra null.`,
        },
        callout: {
          title: 'Cẩn thận bẫy `{count && <Badge />}` trong JSX',
          body: 'Trong JavaScript, `0 && <Badge />` trả về số `0` — và React sẽ in thẳng chữ số `0` lạc lõng ra màn hình! Ở doanh nghiệp lớn, quy tắc review code luôn yêu cầu viết tường minh `{count > 0 ? <Badge count={count} /> : null}`.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 6',
      intro: 'Kiểm tra kỹ năng dùng Props, key và phòng tránh các lỗi JSX thực tế.',
      questions: [
        {
          id: 'rf-ch6-q1',
          question:
            'Khi biến `unreadCount = 0`, đoạn JSX `{unreadCount && <span>Có tin mới</span>}` sẽ hiển thị gì lên trình duyệt?',
          options: [
            { key: 'A', text: 'Không hiển thị gì cả (trống)' },
            { key: 'B', text: 'Hiển thị ký tự số `0` trực tiếp lên giao diện' },
            { key: 'C', text: 'Hiển thị chữ `false`' },
            { key: 'D', text: 'Báo lỗi runtime crash component' },
          ],
          correctKey: 'B',
          explanation:
            'Toán tử `&&` trả về toán hạng bên trái nếu nó falsy. React bỏ qua `false`, `null`, `undefined`, nhưng VẪN render số `0`. Luôn viết `unreadCount > 0 && ...` hoặc toán tử ba ngôi.',
        },
        {
          id: 'rf-ch6-q2',
          question: 'Khi nào việc sử dụng `index` của mảng làm `key` là CHẤP NHẬN ĐƯỢC?',
          options: [
            { key: 'A', text: 'Trong mọi bảng CRUD có nút xóa, lọc và sắp xếp' },
            {
              key: 'B',
              text: 'Chỉ khi danh sách hoàn toàn tĩnh (không bao giờ thêm, xóa, lọc hay đổi thứ tự) và các phần tử không có ID riêng',
            },
            { key: 'C', text: 'Khi mảng có trên 1.000 phần tử' },
            { key: 'D', text: 'Khi component dùng TypeScript' },
          ],
          correctKey: 'B',
          explanation:
            'Nếu thứ tự phần tử có thể thay đổi hoặc bị xóa giữa chừng, `key={index}` sẽ làm React gán nhầm DOM state sang phần tử khác.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-rf6-1',
        front: 'Tại sao tuyệt đối không được thay đổi trực tiếp (mutate) giá trị của `props` trong component con?',
        back: 'React dựa trên luồng dữ liệu một chiều và tính thuần khiết (Pure Function) để phát hiện thay đổi bằng so sánh tham chiếu (`Object.is`). Mutate trực tiếp phá vỡ cơ chế re-render và tạo ra lỗi khó truy vết.',
      },
      {
        id: 'fc-rf6-2',
        front: 'Làm sao tránh in nhầm số `0` khi render có điều kiện trong JSX?',
        back: 'Chuyển điều kiện về kiểu boolean rõ ràng (`items.length > 0 ? ... : null` hoặc `Boolean(count) && ...`) thay vì viết `{items.length && ...}`.',
      },
    ],
    nextSteps: [
      'Chuyển sang Chương 7: Thêm tính tương tác với State (`useState`), hiểu cơ chế State Snapshot & Batching, cùng kiến trúc 4 tầng State tại doanh nghiệp lớn.',
    ],
  },
  {
    id: 'react-state-interactivity',
    trackId: 'react-nextjs',
    moduleId: 'react-foundations-core',
    title: 'Ch. 7: Tương tác với State, Batching & 4 tầng State Doanh nghiệp',
    sidebarTitle: 'Ch. 7: State & Interactivity',
    subtitle:
      'Dựa trên React Foundations (Ch. 7): Làm chủ `useState`, Event Handling, cơ chế State Snapshot & Automatic Batching trong React 19 — và bản đồ 4 tầng quản lý State mà các hệ thống lớn đang vận hành.',
    durationMinutes: 25,
    level: 'Trung cấp',
    keyTakeaway:
      'Mỗi lần render có một bản chụp (snapshot) state cố định; gọi `setState` không đổi giá trị biến ngay dòng tiếp theo mà xếp lịch cho lần render kế. Trong dự án lớn, đừng nhét mọi thứ vào global store — hãy đặt đúng tầng (URL, Server Cache, Global UI, Local).',
    sections: [
      {
        id: 'state-snapshot-batching',
        title: 'State là Snapshot & Automatic Batching',
        paragraphs: [
          'Trong Chương 7 của React Foundations, ta thêm nút "Like" dùng `const [likes, setLikes] = useState(0)` và sự kiện `onClick`. Khác với biến cục bộ thông thường bị reset mỗi lần hàm chạy lại, React lưu trữ State bên ngoài component (trên Fiber node tương ứng) và kích hoạt re-render mỗi khi bạn gọi hàm setter.',
          'Một bẫy kinh điển khiến rất nhiều lập trình viên bối rối là gọi `setCount(count + 1)` liên tiếp 3 lần trong cùng một event handler nhưng giá trị chỉ tăng thêm 1! Hãy tự bấm thử trong phòng lab tương tác dưới đây để thấy sự khác biệt giữa truyền giá trị trực tiếp và Functional Updater `setCount(c => c + 1)`.',
        ],
        lab: {
          type: 'react-state-lab',
          title: 'Phòng thí nghiệm State Snapshot & Batching',
          description:
            'So sánh trực tiếp kết quả và số lần render khi gọi setter 3 lần liên tiếp bằng giá trị snapshot vs hàm cập nhật (functional updater).',
        },
      },
      {
        id: 'ch7-enterprise-4-tiers',
        title: 'Thực chiến doanh nghiệp lớn: Mô hình 4 tầng State & Tránh `useEffect` thừa',
        paragraphs: [
          'Nguyên nhân số 1 khiến ứng dụng React doanh nghiệp trở nên chậm chạp và khó sửa lỗi là "nhồi cả thế giới vào Redux/Context" và dùng `useEffect` để đồng bộ dữ liệu có thể tính trực tiếp (Derived State).',
        ],
        table: {
          headers: ['Tầng State', 'Ví dụ thực tế', 'Công cụ chuẩn Enterprise'],
          rows: [
            [
              '1. URL State',
              'Từ khóa tìm kiếm, bộ lọc danh mục, số trang (`?page=2&sort=price`), tab đang mở.',
              'Next.js `useSearchParams` / `router.replace` — copy link gửi đồng nghiệp mở ra đúng hệt trạng thái!',
            ],
            [
              '2. Server Cache State',
              'Danh sách đơn hàng, hồ sơ người dùng, tồn kho từ API Spring Boot.',
              'Server Components (SSR) + TanStack Query (cache, deduplication, retry, background refetch, optimistic update).',
            ],
            [
              '3. Global Client UI State',
              'Trạng thái mở Sidebar, Theme Sáng/Tối, giỏ hàng tạm, thông báo Toast.',
              'Zustand (selector theo từng lát cắt tránh re-render toàn app) hoặc React Context cho dữ liệu ít thay đổi.',
            ],
            [
              '4. Local Component State',
              'Giá trị ô input đang gõ, đóng/mở dropdown, bước hiện tại trong wizard.',
              '`useState` / `useReducer` / React Hook Form + Zod cho biểu mẫu phức tạp.',
            ],
          ],
        },
        codePair: {
          leftTitle: 'Bẫy: Dùng useEffect tạo Derived State thừa',
          leftCode: `const [items, setItems] = useState(products);
const [total, setTotal] = useState(0);

useEffect(() => {
  // Gây thừa 1 vòng re-render + UI nháy số 0!
  setTotal(items.reduce((s, x) => s + x.price, 0));
}, [items]);`,
          leftNote:
            'Tạo thêm một state dư thừa phải tự đồng bộ thủ công, luôn render 2 lần liên tiếp và dễ gây lỗi đồng bộ khi logic phức tạp.',
          rightTitle: 'Chuẩn: Tính trực tiếp trong lúc Render',
          rightCode: `const [items, setItems] = useState(products);

// Tính thẳng trong render — luôn chính xác 100%
const total = items.reduce(
  (sum, item) => sum + item.price,
  0
);`,
          rightNote:
            'Không cần thêm `useState` hay `useEffect`, chỉ render đúng 1 lần duy nhất và giữ nguồn chân lý duy nhất (Single Source of Truth).',
          language: 'tsx',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 7',
      intro: 'Kiểm tra tư duy State Snapshot, Functional Updater và phân tầng State doanh nghiệp.',
      questions: [
        {
          id: 'rf-ch7-q1',
          question:
            'Nếu `count` đang là `0`, khi người dùng bấm nút chạy 3 dòng liên tiếp: `setCount(count + 1); setCount(count + 1); setCount(count + 1);`, sau lần render kế tiếp `count` bằng bao nhiêu?',
          options: [
            { key: 'A', text: '3 — vì setCount chạy đồng bộ ngay lập tức' },
            {
              key: 'B',
              text: '1 — vì cả 3 dòng đều đọc cùng snapshot `count === 0` của lần render hiện tại và đều xếp lịch gán giá trị `1`',
            },
            { key: 'C', text: '0 — vì React hủy các lời gọi trùng nhau' },
            { key: 'D', text: '2 — vì dòng cuối bị bỏ qua' },
          ],
          correctKey: 'B',
          explanation:
            'Trong một lần render, `count` là hằng số `0`. Muốn cộng dồn dựa trên giá trị mới nhất trong hàng đợi batch, phải dùng functional updater `setCount(c => c + 1)`.',
        },
        {
          id: 'rf-ch7-q2',
          question:
            'Với bộ lọc tìm kiếm và số trang của trang danh sách sản phẩm thương mại điện tử, tầng State nào được ưu tiên nhất ở doanh nghiệp lớn?',
          options: [
            { key: 'A', text: 'Lưu trong `useState` cục bộ' },
            {
              key: 'B',
              text: 'URL State (`?q=laptop&page=2`) để hỗ trợ nút Back/Forward, chia sẻ link và cho phép Next.js Server Component đọc trực tiếp',
            },
            { key: 'C', text: 'Lưu trong `sessionStorage`' },
            { key: 'D', text: 'Lưu trong biến `window.currentPage`' },
          ],
          correctKey: 'B',
          explanation:
            'URL State là nguồn chân lý tuyệt vời cho bộ lọc và phân trang: vừa giữ được trạng thái khi F5/chia sẻ link, vừa cho phép SSR/RSC render đúng trang ngay từ server.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-rf7-1',
        front: 'Khi nào cần dùng Functional Updater `setState(prev => ...)` thay vì `setState(value)`?',
        back: 'Khi giá trị state mới phụ thuộc vào giá trị state trước đó (như tăng bộ đếm, thêm/xóa phần tử mảng, toggle boolean) — đặc biệt khi nhiều cập nhật xảy ra trong cùng một event hoặc callback bất đồng bộ.',
      },
      {
        id: 'fc-rf7-2',
        front: 'Khi nào KHÔNG nên dùng `useEffect` theo hướng dẫn chính thức của React?',
        back: 'Không dùng `useEffect` để tính Derived State (hãy tính trực tiếp trong render) và không dùng `useEffect` để xử lý phản ứng của một sự kiện bấm nút (hãy viết thẳng trong event handler).',
      },
    ],
    nextSteps: [
      'Bước sang Module 3 (Chương 8–9): Chuyển dự án React sang Next.js App Router và hiểu sâu các chiến lược Rendering (SSR, SSG, ISR, Streaming).',
    ],
  },
];
