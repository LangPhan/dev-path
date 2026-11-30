import type { Lesson } from '../types';

export const reactFoundationsPart2: Lesson[] = [
  {
    id: 'nextjs-from-react-installing',
    trackId: 'react-nextjs',
    moduleId: 'nextjs-app-router',
    title: 'Ch. 8–9: Từ React sang Next.js, App Router & Chiến lược Rendering',
    sidebarTitle: 'Ch. 8–9: Cài đặt & App Router',
    subtitle:
      'Dựa trên React Foundations (Ch. 8 & 9): Di chuyển từ ứng dụng React thuần sang Next.js (`app/layout.tsx`, `app/page.tsx`), hiểu trọn vẹn các tệp quy ước đặc biệt và cách chọn đúng chiến lược SSR / SSG / ISR / Streaming trong dự án thật.',
    durationMinutes: 22,
    level: 'Trung cấp',
    keyTakeaway:
      'Next.js biến cấu trúc thư mục `app/` thành hệ thống định tuyến phân cấp tự động có sẵn Root Layout, Loading Skeleton và Error Boundary — giúp tách biệt hoàn toàn lớp khung ổn định với nội dung thay đổi theo route.',
    sections: [
      {
        id: 'migration-to-nextjs',
        title: 'Từ React thuần sang Next.js App Router trong 4 bước',
        paragraphs: [
          'Ở Chương 8 và Chương 9 của React Foundations, ta gỡ bỏ thẻ `<script>` CDN của React/Babel thủ công, cài đặt `next`, `react`, `react-dom`, chuyển file đầu vào sang `app/page.tsx` và để Next.js tự sinh `app/layout.tsx` (Root Layout chứa `<html>` và `<body>`).',
          'Điểm mạnh vượt trội của App Router là Nested Layouts: khi người dùng điều hướng từ `/dashboard/orders` sang `/dashboard/customers`, thanh Sidebar và Header trong `dashboard/layout.tsx` KHÔNG bị unmount hay render lại — giữ nguyên vị trí cuộn và state nội bộ!',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Hệ thống tệp quy ước (File Conventions) trong Next.js App Router',
          caption:
            'Bấm Next để xem cách Next.js tự động bọc các tệp đặc biệt trong mỗi thư mục route thành cây React chuẩn mực.',
          steps: [
            {
              id: 'conv-layout',
              label: '1. layout.tsx',
              token: 'Persistent Shell',
              detail:
                'Khung giao diện dùng chung (Navbar, Sidebar, Providers). Giữ nguyên trạng thái, KHÔNG bị mount lại khi chuyển đổi các trang con bên trong.',
              metric: 'Zero remount',
            },
            {
              id: 'conv-error',
              label: '2. error.tsx',
              token: 'React ErrorBoundary',
              detail:
                'Tự động bọc phân đoạn route bằng Error Boundary ("use client"). Nếu API bị lỗi 500, chỉ phân đoạn đó hiện màn hình thử lại (`reset()`), thanh điều hướng vẫn sống.',
              metric: 'Fault isolation',
            },
            {
              id: 'conv-loading',
              label: '3. loading.tsx',
              token: 'React <Suspense>',
              detail:
                'Tự động bọc `page.tsx` trong `<Suspense>` để hiện Skeleton ngay lập tức khi chuyển route mà không khóa tương tác người dùng.',
              metric: 'Instant UI',
            },
            {
              id: 'conv-page',
              label: '4. page.tsx & route.ts',
              token: 'Public Endpoint',
              detail:
                '`page.tsx` hiển thị giao diện trang (mặc định Server Component), còn `route.ts` tạo REST API Route Handler (`/api/*`) cho webhook hoặc proxy bảo mật tới Spring Boot.',
              metric: 'Server-first',
            },
          ],
        },
      },
      {
        id: 'rendering-strategies-enterprise',
        title: 'Thực chiến doanh nghiệp lớn: Chọn đúng SSR, SSG, ISR hay CSR?',
        paragraphs: [
          'Một kỹ sư Fullstack giỏi không dùng một chiến lược render cho mọi trang. Next.js cho phép chọn chiến lược render ở cấp độ từng Route (thậm chí từng khối Suspense bên trong một trang).',
        ],
        table: {
          headers: ['Chiến lược', 'Thời điểm tạo HTML', 'Bài toán doanh nghiệp phù hợp'],
          rows: [
            [
              'SSG (Static Rendering)',
              'Một lần duy nhất lúc `next build` (lưu trên CDN Edge).',
              'Trang giới thiệu, tài liệu kỹ thuật, bài blog, landing page chiến dịch — TTFB < 30ms.',
            ],
            [
              'ISR (Incremental Static)',
              'Tĩnh trên CDN + tự động tái tạo ngầm theo chu kỳ `revalidate` hoặc `revalidateTag`.',
              'Trang chi tiết sản phẩm thương mại điện tử có 100.000 SKU cần cập nhật giá/kho theo sự kiện.',
            ],
            [
              'Dynamic SSR + Streaming',
              'Render trên server theo từng Request (đọc cookie/header/session).',
              'Trang giỏ hàng, lịch sử đơn hàng, trang cá nhân hóa theo người dùng đã đăng nhập.',
            ],
            [
              'CSR (Client Interactive)',
              'Hydrate và tương tác liên tục trên trình duyệt.',
              'Bảng giao dịch thời gian thực, trình soạn thảo, biểu đồ kéo thả sau khi đã vượt qua xác thực.',
            ],
          ],
        },
        callout: {
          title: 'Cấu hình Docker Standalone chuẩn Enterprise (`output: "standalone"`)',
          body: 'Khi triển khai Next.js lên AWS ECS / Kubernetes (không phải Vercel), luôn bật `output: "standalone"` trong `next.config.ts`. Next.js sẽ tự trích xuất đúng các file cần thiết vào `.next/standalone`, giảm dung lượng Docker image từ ~1.1GB xuống chỉ còn ~140MB!',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 8–9',
      intro: 'Kiểm tra hiểu biết về App Router file conventions và chiến lược rendering.',
      questions: [
        {
          id: 'rf-ch89-q1',
          question:
            'Khi người dùng chuyển từ `/courses/react` sang `/courses/spring`, điều gì xảy ra với `app/courses/layout.tsx`?',
          options: [
            { key: 'A', text: 'Bị hủy (unmount) và tạo mới hoàn toàn để reset state' },
            {
              key: 'B',
              text: 'Được giữ nguyên (preserve) không unmount, bảo toàn state tìm kiếm và vị trí cuộn của Sidebar',
            },
            { key: 'C', text: 'Chuyển thành Client-only SPA không còn SSR' },
            { key: 'D', text: 'Gọi lại toàn bộ API của layout gốc' },
          ],
          correctKey: 'B',
          explanation:
            'Nested Layout trong App Router được bảo toàn giữa các điều hướng cùng nhánh con, mang lại trải nghiệm mượt như SPA nhưng vẫn giữ lợi thế Server Rendering.',
        },
        {
          id: 'rf-ch89-q2',
          question:
            'Trang chi tiết 50.000 sản phẩm cần SEO tốt, tải siêu nhanh từ CDN nhưng giá bán thay đổi khi kho hàng cập nhật trên Spring Boot. Chiến lược nào tối ưu nhất?',
          options: [
            { key: 'A', text: 'Build lại toàn bộ 50.000 trang mỗi khi sửa 1 giá sản phẩm' },
            {
              key: 'B',
              text: 'ISR kết hợp On-Demand Revalidation (`revalidateTag("product-123")`) khi backend phát webhook cập nhật',
            },
            { key: 'C', text: 'Chỉ dùng Client-Side Rendering thuần không có HTML ban đầu' },
            { key: 'D', text: 'Tắt hoàn toàn cache CDN' },
          ],
          correctKey: 'B',
          explanation:
            'On-Demand ISR vừa đạt tốc độ phục vụ từ cache như trang tĩnh, vừa cập nhật chính xác đúng sản phẩm vừa đổi giá chỉ trong vài trăm mili giây.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-rf89-1',
        front: 'Khác biệt giữa `layout.tsx` và `template.tsx` trong Next.js App Router?',
        back: '`layout.tsx` giữ nguyên instance và state khi chuyển giữa các route con. `template.tsx` tạo mới một instance và remount lại DOM/state sau mỗi lần điều hướng (hữu ích cho animation vào trang hoặc reset form).',
      },
      {
        id: 'fc-rf89-2',
        front: 'Tác dụng của `output: "standalone"` trong `next.config.ts` khi deploy lên AWS ECS / Docker?',
        back: 'Tự động trace và đóng gói đúng các module tối thiểu để chạy production server (`node server.js`), giúp Docker image nhẹ hơn ~80% và khởi động nhanh hơn.',
      },
    ],
    nextSteps: [
      'Đi sâu vào Chương 10: Ranh giới mạng (Network Boundary) giữa Server Component và Client Component cùng trình mô phỏng tối ưu Bundle/LCP!',
    ],
  },
  {
    id: 'nextjs-app-router-rsc',
    trackId: 'react-nextjs',
    moduleId: 'nextjs-app-router',
    title: 'Ch. 10: Server Components, Client Components & Streaming RSC',
    sidebarTitle: 'Ch. 10: Server & Client RSC',
    subtitle:
      'Dựa trên React Foundations (Ch. 10): Chương quan trọng nhất của kỷ nguyên React 19 & Next.js App Router — làm chủ Network Boundary, Donut Pattern, Streaming Suspense và cách doanh nghiệp lớn cắt giảm 70% JavaScript gửi xuống trình duyệt.',
    durationMinutes: 26,
    level: 'Nâng cao',
    keyTakeaway:
      'Mặc định mọi Component trong App Router là Server Component (0KB JS gửi xuống client). Chỉ đặt `"use client"` ở các nút lá tương tác nhỏ nhất và truyền Server Component qua prop `children` (Donut Pattern).',
    sections: [
      {
        id: 'rsc-boundary',
        title: 'Network Boundary: Server Component vs Client Component',
        paragraphs: [
          'Chương 10 của React Foundations giới thiệu khái niệm Network Boundary — ranh giới giữa môi trường Server (nơi dữ liệu cư trú, có thể đọc DB/bí mật an toàn) và môi trường Client (trình duyệt người dùng, nơi cần xử lý click, gõ phím, animation).',
          'Một hiểu lầm cực kỳ phổ biến: nhiều người tưởng Client Component không chạy trên server. Thực tế, Client Component VẪN được pre-render ra HTML ban đầu trên server (SSR) rồi mới gửi JS xuống trình duyệt để Hydrate (gắn sự kiện). Còn Server Component chỉ chạy duy nhất trên server và gửi xuống mô tả cây UI nhẹ (RSC Payload) — KHÔNG gửi mã nguồn JS hay các thư viện nặng nó import!',
        ],
        table: {
          headers: ['Tiêu chí', 'Server Component (Mặc định)', 'Client Component ("use client")'],
          rows: [
            ['Nơi chạy code', 'Chỉ trên Server (hoặc lúc Build)', 'SSR HTML ban đầu + Hydrate & chạy trên Trình duyệt'],
            ['Tăng JS Bundle trình duyệt?', 'Không (0 KB gửi xuống client)', 'Có — toàn bộ code và thư viện import trực tiếp vào file đó'],
            ['Dùng `useState` / `onClick`?', 'Không', 'Có'],
            ['Truy cập DB / Bí mật ENV?', 'Có trực tiếp và an toàn', 'Không — phải gọi qua Route Handler hoặc Server Action'],
          ],
        },
        lab: {
          type: 'nextjs-rsc-lab',
          title: 'Mô phỏng tối ưu Network Boundary, Bundle JS & Streaming',
          description:
            'Bật/tắt các quyết định kiến trúc (đặt "use client" ở đầu trang vs nút lá, Waterfall vs Promise.all, bật Suspense Streaming) để quan sát ngay tác động lên Client JS Bundle, TTFB và LCP.',
        },
      },
      {
        id: 'donut-pattern-enterprise',
        title: 'Thực chiến doanh nghiệp lớn: Donut Pattern, DAL & Chống lộ dữ liệu',
        paragraphs: [
          'Khi xây dựng một Modal hay Tabs tương tác cần hiển thị dữ liệu nặng (như bảng phân tích giá hoặc bài viết Markdown), bạn không cần biến toàn bộ phần nội dung thành Client Component. Hãy áp dụng Donut Pattern: bọc Client Component bên ngoài và truyền Server Component qua prop `children`.',
        ],
        codePair: {
          leftTitle: 'Sai: Import Server Component trong Client',
          leftCode: `'use client';
import { OrderSummary } from './OrderSummary';
// ❌ Kéo toàn bộ thư viện của OrderSummary
// xuống Client Bundle (hoặc lỗi server-only)!

export function CheckoutDrawer() {
  const [open, setOpen] = useState(false);
  return open ? <OrderSummary /> : null;
}`,
          leftNote:
            'Mọi module import trực tiếp vào file có `"use client"` đều nằm bên phía Client của Network Boundary.',
          rightTitle: 'Chuẩn: Donut Pattern qua prop `children`',
          rightCode: `// CheckoutDrawer.tsx ("use client")
export function CheckoutDrawer({ children }: Props) {
  const [open, setOpen] = useState(false);
  return open ? <div>{children}</div> : null;
}

// page.tsx (Server Component)
<CheckoutDrawer>
  <OrderSummary /> {/* ✅ Chạy 100% ở Server! */}
</CheckoutDrawer>`,
          rightNote:
            'OrderSummary chạy hoàn toàn trên Server và kết quả RSC Payload được chèn gọn vào slot `children` của Client Wrapper.',
          language: 'tsx',
        },
        bullets: [
          'Data Access Layer (DAL) + `import "server-only"`: Gom mọi hàm truy vấn DB / gọi Spring Boot nội bộ vào `lib/dal.ts` gắn `import "server-only"` ở dòng 1 — nếu ai đó vô tình import vào Client Component, trình biên dịch lập tức báo lỗi lúc build!',
          'DTO Projection trước khi vượt Network Boundary: Không bao giờ truyền thẳng đối tượng `User` từ database xuống Client Component (dễ lộ `passwordHash`, `internalNotes`). Luôn map sang DTO chỉ chứa đúng các trường UI hiển thị.',
          'Zero-Waterfall Fetching: Thay vì `await getUser()` rồi mới `await getOrders()`, hãy gọi song song `Promise.all([getUser(), getOrders()])` hoặc tách thành hai `<Suspense>` độc lập để phần nhanh hiển thị trước.',
        ],
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Chương 10',
      intro: 'Xác nhận bạn làm chủ ranh giới Server/Client và bảo mật dữ liệu trong App Router.',
      questions: [
        {
          id: 'next-q1',
          question:
            'Điều gì xảy ra nếu bạn import trực tiếp một component bình thường vào trong file có khai báo `"use client"`?',
          options: [
            { key: 'A', text: 'Component đó vẫn chỉ chạy trên server' },
            {
              key: 'B',
              text: 'Component đó bị kéo sang phía Client của Network Boundary và đóng gói vào Client JS Bundle (hoặc lỗi nếu dùng API server-only)',
            },
            { key: 'C', text: 'Next.js tự động biến nó thành REST API' },
            { key: 'D', text: 'Trình duyệt bỏ qua không render component đó' },
          ],
          correctKey: 'B',
          explanation:
            '`"use client"` đánh dấu ranh giới module: mọi file được import trực tiếp từ nó trở xuống đều thuộc Client Bundle. Muốn nhúng Server Component vào trong Client Component, hãy truyền qua `children`.',
        },
        {
          id: 'next-q2',
          question:
            'Vì sao việc truyền nguyên thực thể `User` từ database làm prop từ Server Component sang Client Component lại nguy hiểm?',
          options: [
            { key: 'A', text: 'Vì Client Component không nhận được prop kiểu object' },
            {
              key: 'B',
              text: 'Mọi prop vượt qua Network Boundary đều được serialize gửi xuống trình duyệt — có thể làm lộ các trường nhạy cảm như email nội bộ, role ẩn hoặc hash mật khẩu',
            },
            { key: 'C', text: 'Vì TypeScript xóa hết thuộc tính của object' },
            { key: 'D', text: 'Vì nó làm hỏng CSS Tailwind' },
          ],
          correctKey: 'B',
          explanation:
            'RSC Payload nằm trong HTML/network response gửi về trình duyệt. Luôn tạo lớp DTO projection chỉ chọn đúng trường an toàn trước khi truyền sang Client Component.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-next-1',
        front: 'Donut Pattern trong Next.js App Router là gì?',
        back: 'Truyền một Server Component vào bên trong một Client Component thông qua prop `children` (từ một Server Component cha) để giữ nguyên phần ruột chạy ở Server và 0KB client JS.',
      },
      {
        id: 'fc-next-2',
        front: 'Tác dụng của gói `server-only` trong dự án Next.js doanh nghiệp?',
        back: 'Đặt `import "server-only"` trong các file truy cập DB/bí mật để ép trình biên dịch báo lỗi ngay lúc build nếu có lập trình viên vô tình import file đó vào Client Component.',
      },
      {
        id: 'fc-next-3',
        front: 'Tại sao không bao giờ đặt API Key bí mật với tiền tố `NEXT_PUBLIC_`?',
        back: 'Mọi biến môi trường có tiền tố `NEXT_PUBLIC_` đều bị nhúng trực tiếp vào JavaScript bundle gửi xuống trình duyệt, bất kỳ ai mở DevTools đều đọc được.',
      },
    ],
    nextSteps: [
      'Đi tiếp sang Module 4: Nắm sâu kiến trúc Fiber của React và cẩm nang vận hành Next.js Production (Caching, Testing, Observability) ở doanh nghiệp lớn.',
    ],
  },
  {
    id: 'react-fiber-rerender',
    trackId: 'react-nextjs',
    moduleId: 'react-enterprise',
    title: 'Reconciliation, Fiber Architecture & Tối ưu hiệu năng lớn',
    sidebarTitle: 'Fiber & Performance',
    subtitle:
      'Đi sâu dưới nắp ca-pô của React 19: cách Fiber chia nhỏ công việc render để giữ giao diện 60fps, khi nào dùng `useTransition`, `useDeferredValue`, và kỹ thuật Virtualization cho bảng dữ liệu 10.000 dòng.',
    durationMinutes: 24,
    level: 'Nâng cao',
    keyTakeaway:
      'Render phase trên cây Fiber là tính toán thuần túy có thể ngắt quãng theo mức độ ưu tiên (Lanes); Commit phase ghi xuống DOM thật đồng bộ. Luôn đo bằng React Profiler trước khi tối ưu.',
    sections: [
      {
        id: 'fiber-two-phases',
        title: 'Hai pha sống còn: Render Phase vs Commit Phase',
        paragraphs: [
          'Trước Fiber, việc duyệt cây component là đệ quy đồng bộ không thể dừng giữa chừng. Fiber chuyển cây component thành danh sách liên kết (`child`, `sibling`, `return`) để React xử lý từng đơn vị nhỏ ~5ms rồi nhường Main Thread lại cho sự kiện bấm chuột/gõ phím.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Vòng đời một lần cập nhật State trong React Fiber',
          caption: 'Bấm Next để theo dõi luồng từ setState cho tới khi pixel mới hiện trên màn hình.',
          steps: [
            {
              id: 'trigger',
              label: '1. Trigger & Priority Lane',
              token: 'SyncLane vs TransitionLane',
              detail:
                'React gắn Update vào hàng đợi của Fiber và phân loại ưu tiên: gõ phím/click chạy ở SyncLane ngay lập tức, lọc danh sách nặng bọc `startTransition` chạy ở TransitionLane thấp hơn.',
              metric: '~0.1ms',
            },
            {
              id: 'render-phase',
              label: '2. Render Phase (Work-in-Progress)',
              token: 'beginWork() -> completeWork()',
              detail:
                'Tạo nhánh Work-in-Progress song song với cây Current, so sánh key/type để gắn cờ Effect. Pha này có thể tạm dừng nếu có phím gõ mới đến.',
              metric: '5ms time slice',
            },
            {
              id: 'commit-phase',
              label: '3. Commit Phase (Đồng bộ)',
              token: 'commitMutationEffects()',
              detail:
                'Ghi toàn bộ thay đổi DOM thật một lượt duy nhất rồi tráo con trỏ `root.current = finishedWork`. Không bao giờ ngắt giữa chừng để UI luôn nhất quán.',
              metric: 'Atomic DOM swap',
            },
            {
              id: 'layout-paint',
              label: '4. LayoutEffect -> Paint -> useEffect',
              token: '60fps frame budget',
              detail:
                '`useLayoutEffect` chạy trước khi trình duyệt vẽ; sau khi pixel hiện trên màn hình, `useEffect` mới chạy bất đồng bộ để không cản trở khung hình.',
              metric: '16.6ms budget',
            },
          ],
        },
      },
      {
        id: 'enterprise-perf-playbook',
        title: 'Thực chiến doanh nghiệp lớn: 4 đòn bẩy hiệu năng chuẩn Senior',
        paragraphs: [
          'Khi ứng dụng quản trị doanh nghiệp có hàng chục biểu đồ và bảng 10.000 dòng, bọc `React.memo` bừa bãi chỉ làm code khó đọc mà ít tác dụng. Hãy áp dụng đúng thứ tự ưu tiên sau:',
        ],
        bullets: [
          '1. Sửa cấu trúc trước (Push State Down + Composition): Giảm 80% re-render không cần thiết mà không tốn 1 dòng memo.',
          '2. Virtualization (`@tanstack/react-virtual`): Với bảng 10.000 dòng, chỉ render đúng ~25 dòng đang nằm trong vùng nhìn thấy (viewport) — cắt giảm số nút DOM từ 100.000 xuống 300.',
          '3. Concurrent UI (`useTransition` / `useDeferredValue`): Đánh dấu bộ lọc danh sách lớn là cập nhật không khẩn cấp để ô tìm kiếm vẫn phản hồi mượt mà từng phím gõ.',
          '4. Code-Splitting có chủ đích (`next/dynamic`): Tải lười các thư viện nặng như trình soạn thảo Rich Text, xuất PDF, hay biểu đồ 3D chỉ khi người dùng mở tab tương ứng.',
        ],
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra hiểu biết về Fiber & Hiệu năng Enterprise',
      intro: 'Kiểm tra 2 câu hỏi kinh điển trong phỏng vấn React Senior.',
      questions: [
        {
          id: 'fiber-q1',
          question:
            'Trong React Fiber, pha nào có thể bị tạm dừng, huỷ bỏ và khởi động lại khi có sự kiện người dùng ưu tiên cao hơn?',
          options: [
            { key: 'A', text: 'Commit Phase' },
            { key: 'B', text: 'Render Phase (Reconciliation)' },
            { key: 'C', text: 'Browser Paint Phase' },
            { key: 'D', text: 'useLayoutEffect Phase' },
          ],
          correctKey: 'B',
          explanation:
            'Render Phase chỉ tính toán trên bộ nhớ JS (cây Work-in-Progress) nên an toàn để ngắt quãng. Commit Phase ghi thẳng vào DOM thật nên luôn đồng bộ.',
        },
        {
          id: 'fiber-q2',
          question:
            'Trang quản trị cần hiển thị bảng lịch sử 15.000 giao dịch có cuộn mượt. Kỹ thuật nào mang lại cải thiện hiệu năng lớn nhất?',
          options: [
            { key: 'A', text: 'Bọc `useMemo` cho từng ô chữ trong 15.000 dòng' },
            {
              key: 'B',
              text: 'List Virtualization (hoặc phân trang từ Backend SQL) để DOM thực tế chỉ giữ vài chục dòng hiển thị trong viewport',
            },
            { key: 'C', text: 'Chuyển toàn bộ bảng sang thẻ `<span>`' },
            { key: 'D', text: 'Tắt StrictMode của React' },
          ],
          correctKey: 'B',
          explanation:
            'Nút thắt cổ chai nằm ở số lượng DOM node quá lớn khiến Layout/Style/Paint của trình duyệt quá tải. Virtualization hoặc Server Pagination giải quyết tận gốc vấn đề.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-fiber-1',
        front: 'Khác biệt giữa `useLayoutEffect` và `useEffect` là gì?',
        back: '`useLayoutEffect` chạy đồng bộ sau DOM mutation và TRƯỚC khi trình duyệt paint (dùng để đo kích thước tránh giật hình). `useEffect` chạy bất đồng bộ SAU khi trình duyệt đã paint xong.',
      },
      {
        id: 'fc-fiber-2',
        front: 'Khi nào nên dùng `useTransition`?',
        back: 'Khi một cập nhật state gây ra render nặng (như lọc danh sách lớn hoặc đổi tab nặng) mà bạn muốn giữ các tương tác khẩn cấp (gõ phím, click) luôn mượt mà không bị đơ.',
      },
    ],
    nextSteps: [
      'Hoàn tất bài cuối của lộ trình React/Next.js: Cẩm nang vận hành Next.js Production tại Doanh nghiệp lớn (Caching, Auth, Testing & Observability).',
    ],
  },
  {
    id: 'nextjs-enterprise-production',
    trackId: 'react-nextjs',
    moduleId: 'react-enterprise',
    title: 'Ch. 11+: Kiến trúc Next.js Production tại Doanh nghiệp lớn',
    sidebarTitle: 'Ch. 11+: Enterprise Playbook',
    subtitle:
      'Bước tiếp theo sau React Foundations: Kết nối toàn bộ kiến thức React & Next.js vào dây chuyền sản xuất thực tế — Caching & Revalidation, Auth nối Spring Boot, Kim tự tháp Testing và Observability (RUM, Sentry, OpenTelemetry).',
    durationMinutes: 25,
    level: 'Nâng cao',
    keyTakeaway:
      'Code chạy đúng trên máy cá nhân mới là 40% công việc. Một hệ thống Next.js chuẩn doanh nghiệp được định nghĩa bởi chiến lược Cache rõ ràng, xác thực chặt chẽ ở cả Middleware lẫn DAL, kiểm thử tự động trên CI và khả năng giám sát lỗi/hiệu năng thực tế (Observability).',
    sections: [
      {
        id: 'enterprise-caching-auth',
        title: 'Chiến lược Caching, Revalidation & Auth nối Spring Boot',
        paragraphs: [
          'Trong Next.js 16, `fetch` mặc định không còn tự cache ngầm gây bất ngờ như trước — bạn chủ động chọn cache bằng `next: { revalidate, tags }` và xóa cache chính xác bằng `revalidateTag()` ngay sau khi mutation (Server Action / Spring Boot API) thành công.',
          'Về xác thực trong hệ thống Fullstack doanh nghiệp: tuyệt đối KHÔNG chỉ kiểm tra đăng nhập duy nhất ở `middleware.ts`! Luôn áp dụng phòng thủ chiều sâu (Defense in Depth): Middleware kiểm tra nhanh phiên để redirect UX, và tầng DAL / Spring Boot kiểm tra lại chữ ký JWT + quyền RBAC trên mọi truy vấn dữ liệu.',
        ],
        table: {
          headers: ['Trụ cột Production', 'Tiêu chuẩn tại Doanh nghiệp lớn', 'Lợi ích đo lường được'],
          rows: [
            [
              'Caching & Invalidation',
              'Dùng Tag-based caching (`tags: ["orders"]`) + `revalidateTag` sau mỗi lần ghi dữ liệu.',
              'Giảm 70% tải đọc tới Spring Boot/DB mà không hiện dữ liệu cũ quá lâu.',
            ],
            [
              'Defense-in-Depth Auth',
              'HttpOnly + Secure + SameSite Cookie lưu Refresh Token; xác thực lại quyền ở cả DAL & Spring Security.',
              'Ngăn chặn rò rỉ dữ liệu ngay cả khi một route mới quên khai báo trong Middleware.',
            ],
            [
              'Testing Pyramid',
              'Unit Test thuần (`node:test` / Vitest) -> Integration Component Test (RTL) -> E2E luồng thanh toán (Playwright).',
              'Phát hiện lỗi hồi quy tự động trên PR, tự tin deploy nhiều lần mỗi ngày.',
            ],
            [
              'Observability & RUM',
              'Theo dõi Core Web Vitals thật (LCP, INP, CLS), gom lỗi kèm Source Map trên Sentry, gắn `X-Request-ID` xuyên suốt Next.js -> Spring Boot.',
              'Truy vết nguyên nhân lỗi 500 từ nút bấm của khách hàng xuống tới đúng câu SQL chỉ trong 2 phút.',
            ],
          ],
        },
        codeBlock: {
          title: 'Mẫu Server Action chuẩn Enterprise: Validate Zod + Check Auth + RevalidateTag',
          language: 'typescript',
          code: `'use server';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { requireSession } from '@/lib/auth';

const CreateOrderSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).max(50),
});

export async function createOrderAction(rawInput: unknown) {
  const session = await requireSession(); // 1. Xác thực + RBAC
  const parsed = CreateOrderSchema.safeParse(rawInput); // 2. Validate đầu vào
  if (!parsed.success) {
    return { ok: false, error: 'Dữ liệu đơn hàng không hợp lệ.' };
  }

  const res = await fetch(\`\${process.env.SPRING_API_URL}/api/orders\`, {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${session.accessToken}\`,
      'Content-Type': 'application/json',
      'X-Request-ID': crypto.randomUUID(),
    },
    body: JSON.stringify(parsed.data),
  });

  if (!res.ok) return { ok: false, error: 'Không thể tạo đơn hàng.' };
  revalidateTag(\`orders-\${session.userId}\`); // 3. Làm mới đúng cache của user
  return { ok: true };
}`,
        },
      },
      {
        id: 'enterprise-rollout',
        title: 'Triển khai an toàn: Feature Flags & Graceful Rollback',
        paragraphs: [
          'Tại doanh nghiệp lớn, tính năng mới được merge sớm vào nhánh `main` sau một Feature Flag (tắt mặc định ở production), bật thử cho 5% người dùng nội bộ (Canary Release) rồi mới mở 100%. Nếu chỉ số lỗi trên Sentry tăng vọt, đội vận hành chỉ cần tắt cờ trong 2 giây mà không phải đợi build lại Docker.',
        ],
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Enterprise Production',
      intro: 'Chốt hạ toàn bộ phần React & Next.js trước khi chuyển sang Java Spring Boot.',
      questions: [
        {
          id: 'ent-q1',
          question:
            'Tại sao mọi Server Action trong Next.js bắt buộc phải tự kiểm tra quyền (`requireSession`) và validate đầu vào bằng Zod dù giao diện đã ẩn nút bấm với user thường?',
          options: [
            { key: 'A', text: 'Vì TypeScript tự động xóa hết kiểu lúc chạy' },
            {
              key: 'B',
              text: 'Vì Server Action thực chất là một HTTP POST endpoint công khai — kẻ tấn công có thể gọi trực tiếp bằng curl/Postman mà không qua UI',
            },
            { key: 'C', text: 'Vì trình duyệt không hỗ trợ nút bị ẩn' },
            { key: 'D', text: 'Vì `revalidateTag` yêu cầu phải có Zod' },
          ],
          correctKey: 'B',
          explanation:
            'Ẩn nút trên UI chỉ là UX, không phải bảo mật. Mọi Server Action và Route Handler đều phải coi đầu vào từ client là không đáng tin cậy, luôn kiểm tra Auth/RBAC và Validate schema ở phía server.',
        },
        {
          id: 'ent-q2',
          question:
            'Truyền header `X-Request-ID` (Correlation ID) từ Next.js BFF sang Java Spring Boot giúp ích gì nhất khi vận hành hệ thống lớn?',
          options: [
            { key: 'A', text: 'Tăng tốc độ tải ảnh lên 2 lần' },
            {
              key: 'B',
              text: 'Kết nối toàn bộ log của một yêu cầu người dùng xuyên suốt từ Next.js -> Spring Boot -> Database để điều tra sự cố nhanh chóng',
            },
            { key: 'C', text: 'Tự động nén JSON nhỏ lại' },
            { key: 'D', text: 'Thay thế cho chứng chỉ SSL/TLS' },
          ],
          correctKey: 'B',
          explanation:
            'Distributed Tracing / Correlation ID là xương sống của Observability trong kiến trúc đa tầng (Frontend BFF + Microservices).',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-ent-1',
        front: 'Nguyên tắc Defense in Depth cho xác thực trong Next.js App Router là gì?',
        back: 'Không tin cậy duy nhất vào `middleware.ts`. Kiểm tra session ở Middleware cho luồng điều hướng UX, đồng thời kiểm tra lại xác thực và phân quyền ngay trong Data Access Layer (DAL), Server Actions và Spring Boot API.',
      },
      {
        id: 'fc-ent-2',
        front: 'Ba tầng trong Kim tự tháp Kiểm thử (Testing Pyramid) cho ứng dụng React/Next.js?',
        back: '(1) Unit Tests nhanh cho logic thuần/utils/validators, (2) Integration Tests cho tương tác component & form, (3) End-to-End Tests (Playwright) phủ các hành trình kinh doanh trọng yếu.',
      },
    ],
    nextSteps: [
      'Chúc mừng bạn đã hoàn tất lộ trình React & Next.js từ nền tảng đến thực chiến Enterprise! Hãy sang trụ cột tiếp theo: Java Spring Boot để làm chủ phía Backend.',
    ],
  },
];
