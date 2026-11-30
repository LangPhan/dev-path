import type { Lesson } from '../types';

export const awsLessons: Lesson[] = [
  {
    id: 'aws-vpc-alb-ecs',
    trackId: 'aws',
    moduleId: 'aws-infra',
    title: 'VPC, Public/Private Subnet, ALB & ECS Production Topology',
    sidebarTitle: 'VPC, ALB & ECS Topology',
    subtitle:
      'Đặt Database RDS ở Public Subnet là sai lầm nguy hiểm nhất của người mới lên Cloud. Nắm vững mô hình mạng 3 tầng chuẩn AWS cho ứng dụng Next.js + Spring Boot.',
    durationMinutes: 24,
    level: 'Trung cấp',
    keyTakeaway:
      'Chỉ Application Load Balancer (và NAT Gateway) nằm ở Public Subnet. Toàn bộ container Spring Boot và cơ sở dữ liệu RDS phải nằm trong Private Subnet và chỉ mở đúng cổng qua Security Group.',
    sections: [
      {
        id: 'aws-topology',
        title: 'Kiến trúc mạng 3 tầng trên AWS VPC',
        paragraphs: [
          'Tách biệt vùng công khai (Public Subnet có route ra Internet Gateway) với vùng nội bộ (Private Subnet) tạo nên lớp phòng thủ chiều sâu. Kẻ tấn công từ Internet không bao giờ chạm trực tiếp tới cổng 5432 của PostgreSQL.',
        ],
        lab: {
          type: 'aws-topology-lab',
          title: 'Mô phỏng lưu lượng & chịu lỗi kiến trúc AWS',
          description:
            'Bật/tắt CloudFront CDN, Multi-AZ RDS và mô phỏng sự cố sập Availability Zone A để xem kiến trúc đáp ứng thế nào.',
        },
        table: {
          headers: ['Thành phần AWS', 'Subnet đặt', 'Security Group Inbound'],
          rows: [
            ['Application Load Balancer (ALB)', 'Public Subnet (2 AZ)', 'Cho phép 443 (HTTPS) từ 0.0.0.0/0'],
            ['ECS Fargate (Spring Boot / Next.js)', 'Private Subnet (2 AZ)', 'Chỉ cho phép cổng 8080/3000 từ SG của ALB'],
            ['Amazon RDS (PostgreSQL)', 'Private Isolated Subnet', 'Chỉ cho phép cổng 5432 từ SG của ECS'],
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức hạ tầng AWS',
      intro: 'Kiểm chứng tư duy thiết kế mạng an toàn và sẵn sàng cao (High Availability).',
      questions: [
        {
          id: 'aws-q1',
          question:
            'Container Spring Boot đặt trong Private Subnet cần gọi ra API thanh toán Stripe ngoài Internet nhưng không được phép nhận kết nối trực tiếp từ Internet vào. Bạn cần thành phần nào?',
          options: [
            { key: 'A', text: 'Gán Public IP trực tiếp cho container' },
            { key: 'B', text: 'Định tuyến lưu lượng đi ra (outbound) qua NAT Gateway đặt ở Public Subnet' },
            { key: 'C', text: 'Mở cổng 0.0.0.0/0 trong Security Group của RDS' },
            { key: 'D', text: 'Chuyển cả VPC thành Public' },
          ],
          correctKey: 'B',
          explanation:
            'NAT Gateway cho phép tài nguyên trong Private Subnet chủ động gọi ra Internet (outbound) nhưng chặn hoàn toàn các kết nối khởi tạo từ Internet đi vào (inbound).',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-aws-1',
        front: 'Sự khác nhau giữa Security Group và Network ACL (NACL) trong AWS VPC?',
        back: 'Security Group là Stateful (chỉ cần mở chiều vào, chiều trả về tự động cho qua) gắn ở mức instance/ENI. NACL là Stateless (phải mở cả Inbound và Outbound) gắn ở mức Subnet.',
      },
    ],
    nextSteps: [
      'Học bài S3, CloudFront, RDS & IAM Least Privilege để hoàn thiện bức tranh vận hành Cloud an toàn.',
    ],
  },
  {
    id: 'aws-s3-cloudfront-iam',
    trackId: 'aws',
    moduleId: 'aws-services',
    title: 'S3 Presigned URL, CloudFront & IAM Least Privilege',
    sidebarTitle: 'S3, CloudFront & IAM',
    subtitle:
      'Đừng bao giờ đẩy file upload 50MB đi xuyên qua server Spring Boot để rồi đẩy tiếp lên S3. Dùng Presigned URL và IAM Role để giảm tải 90% băng thông Backend.',
    durationMinutes: 20,
    level: 'Trung cấp',
    keyTakeaway:
      'Dùng S3 Presigned URL để trình duyệt tải thẳng file lên S3 an toàn, phân phối qua CloudFront (OAC), và cấp quyền cho ECS qua IAM Task Role thay vì lưu Access Key cố định.',
    sections: [
      {
        id: 'presigned-flow',
        title: 'Luồng Upload ảnh/file chuẩn Production bằng S3 Presigned URL',
        paragraphs: [
          'Khi 500 người dùng cùng tải ảnh 10MB qua API Spring Boot, RAM và băng thông backend sẽ nghẽn cổ chai. Với Presigned URL, Backend chỉ ký một đường dẫn tạm có hiệu lực 60 giây rồi để trình duyệt đẩy thẳng lên S3.',
        ],
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Quy trình Upload trực tiếp lên S3 với Presigned URL',
          caption: 'Bấm Next để xem 4 bước tương tác giữa Next.js, Spring Boot và AWS S3.',
          steps: [
            {
              id: 'req-sign',
              label: '1. Xin chữ ký tải lên',
              token: 'POST /api/uploads/presign',
              detail:
                'Client gửi tên file, MIME type và dung lượng. Spring Boot kiểm tra xác thực, giới hạn kích thước và loại file hợp lệ.',
              metric: 'Payload < 1KB',
            },
            {
              id: 'gen-url',
              label: '2. Ký Presigned PUT URL',
              token: 'S3Presigner (TTL 60s)',
              detail:
                'Spring Boot dùng IAM Task Role ký ra một URL tạm thời chỉ cho phép PUT đúng key và Content-Type đó trong 60 giây.',
              metric: 'Không dùng static key',
            },
            {
              id: 'direct-put',
              label: '3. Trình duyệt PUT thẳng lên S3',
              token: 'PUT https://bucket.s3...',
              detail:
                'Dữ liệu nhị phân đi trực tiếp từ trình duyệt lên hạ tầng S3, không tốn bất kỳ RAM hay luồng xử lý nào của Spring Boot.',
              metric: '0% tải Backend',
            },
            {
              id: 'cdn-serve',
              label: '4. Phân phối qua CloudFront OAC',
              token: 'https://cdn.devpath.vn/...',
              detail:
                'Bucket S3 giữ ở chế độ Private hoàn toàn; người dùng tải ảnh qua CloudFront Edge Cache gần nhất với độ trễ cực thấp.',
              metric: 'Private S3 + CDN',
            },
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra bảo mật AWS S3 & IAM',
      intro: 'Tránh rò rỉ bí mật đám mây và cấu hình S3 public ngoài ý muốn.',
      questions: [
        {
          id: 'aws-iam-q1',
          question:
            'Cách an toàn nhất để ứng dụng Spring Boot chạy trên AWS ECS gọi được API của Amazon S3 là gì?',
          options: [
            { key: 'A', text: 'Gắn cứng AWS_ACCESS_KEY_ID và AWS_SECRET_ACCESS_KEY vào file application.yml' },
            {
              key: 'B',
              text: 'Gán một IAM Task Role có quyền tối thiểu (chỉ đúng bucket cần dùng) trực tiếp cho ECS Task',
            },
            { key: 'C', text: 'Mở bucket S3 thành Public Read/Write cho mọi người' },
            { key: 'D', text: 'Dùng tài khoản AWS Root cho ứng dụng' },
          ],
          correctKey: 'B',
          explanation:
            'IAM Role tự động cấp và xoay vòng temporary credentials an toàn qua AWS SDK mà không bao giờ phải lưu trữ khóa truy cập tĩnh dài hạn.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-aws-2',
        front: 'Tại sao dùng CloudFront OAC (Origin Access Control) với S3?',
        back: 'Cho phép giữ S3 Bucket hoàn toàn riêng tư (chặn Public Access) và chỉ cấp quyền đọc duy nhất cho CloudFront Distribution.',
      },
    ],
    nextSteps: [
      'Bước vào trụ cột cuối cùng: System Design để kết nối toàn bộ kiến thức Frontend, Backend, DB và Cloud thành hệ thống quy mô lớn.',
    ],
  },
];
