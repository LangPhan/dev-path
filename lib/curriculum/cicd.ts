import type { Lesson } from '../types';

export const cicdLessons: Lesson[] = [
  {
    id: 'cicd-docker-multistage',
    trackId: 'cicd',
    moduleId: 'cicd-container',
    title: 'Docker Multi-Stage Build & Tối ưu Layer Cache',
    sidebarTitle: 'Docker Multi-Stage',
    subtitle:
      'Tại sao Docker image ứng dụng Spring Boot / Next.js của bạn nặng tới 1.2GB và mỗi lần sửa 1 dòng code lại phải đợi tải lại toàn bộ thư viện mất 6 phút?',
    durationMinutes: 18,
    level: 'Cơ bản',
    keyTakeaway:
      'Đặt các bước ít thay đổi (copy pom.xml / package.json và tải dependency) lên trước bước COPY mã nguồn, đồng thời dùng Multi-Stage Build để loại bỏ SDK/trình biên dịch khỏi image production.',
    sections: [
      {
        id: 'docker-layers',
        title: 'Tư duy Layer Cache & Giảm 80% dung lượng Image',
        paragraphs: [
          'Mỗi lệnh trong Dockerfile tạo ra một layer chỉ đọc. Nếu một layer thay đổi, toàn bộ các layer phía dưới nó đều mất cache và phải chạy lại từ đầu.',
        ],
        codePair: {
          leftTitle: 'Dockerfile phá cache & nặng 950MB',
          leftCode: `FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY . .
RUN ./mvnw package -DskipTests
ENTRYPOINT ["java","-jar","target/app.jar"]`,
          leftNote:
            'Sửa 1 ký tự mã nguồn cũng làm `COPY . .` mất cache và phải tải lại cả trăm MB Maven dependency, lại giữ nguyên bộ JDK nặng ở production.',
          rightTitle: 'Multi-Stage Build gọn 210MB & giữ cache',
          rightCode: `FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
USER 1001
ENTRYPOINT ["java","-jar","app.jar"]`,
          rightNote:
            'Tách riêng pha build và pha chạy (chỉ dùng JRE Alpine + non-root user), giúp image nhẹ gấp 4 lần, an toàn hơn và build lại chỉ mất vài giây.',
          language: 'dockerfile',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra kiến thức Docker cho Fullstack',
      intro: 'Nắm vững nguyên lý cache và bảo mật container trước khi đưa lên AWS.',
      questions: [
        {
          id: 'docker-q1',
          question:
            'Tại sao trong Dockerfile chuẩn ta luôn `COPY package.json package-lock.json` và chạy `npm ci` TRƯỚC khi `COPY . .`?',
          options: [
            { key: 'A', text: 'Vì lệnh `npm ci` không chạy được nếu đã có thư mục `src/`' },
            {
              key: 'B',
              text: 'Để tận dụng Docker Layer Cache: khi chỉ sửa code trong `src/`, lớp `node_modules` vẫn được tái sử dụng ngay lập tức',
            },
            { key: 'C', text: 'Để giảm số lượng container cần chạy' },
            { key: 'D', text: 'Bắt buộc theo cú pháp của Linux Kernel' },
          ],
          correctKey: 'B',
          explanation:
            'Nếu file dependency không thay đổi, Docker tái sử dụng hoàn toàn layer cài gói từ lần build trước, rút thời gian CI từ vài phút xuống vài giây.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-docker-1',
        front: 'Tại sao nên chạy container production dưới non-root user (USER 1001)?',
        back: 'Theo nguyên tắc Least Privilege: nếu ứng dụng bị lỗ hổng thực thi mã từ xa (RCE), kẻ tấn công không có quyền root bên trong container để leo thang hoặc chỉnh sửa tệp hệ thống.',
      },
    ],
    nextSteps: [
      'Xây dựng GitHub Actions Pipeline tự động Lint -> Test -> Build Docker -> Deploy.',
    ],
  },
  {
    id: 'cicd-github-actions',
    trackId: 'cicd',
    moduleId: 'cicd-pipeline',
    title: 'GitHub Actions Pipeline: Lint, Test, Build & Deploy',
    sidebarTitle: 'GitHub Actions Pipeline',
    subtitle:
      'Biến mỗi lần git push thành một dây chuyền kiểm định tự động: chặn code lỗi ngay trên Pull Request và chỉ deploy khi mọi bài test xanh.',
    durationMinutes: 20,
    level: 'Cơ bản',
    keyTakeaway:
      'CI (Continuous Integration) đảm bảo nhánh main luôn có thể release bất cứ lúc nào nhờ Fail-Fast (chạy Lint & Unit Test trước khi build Docker nặng).',
    sections: [
      {
        id: 'cicd-simulator',
        title: 'Mô phỏng dây chuyền CI/CD thực tế',
        paragraphs: [
          'Hãy thử tắt/bật lỗi Lint, Unit Test hoặc Cache trong trình mô phỏng pipeline dưới đây để thấy cách GitHub Actions thực thi cơ chế Fail-Fast bảo vệ môi trường Production.',
        ],
        lab: {
          type: 'cicd-pipeline-lab',
          title: 'GitHub Actions Workflow Simulator',
          description:
            'Cấu hình các tình huống thực tế (lỗi test, bật dependency cache, nhánh main vs pull request) và bấm Chạy Pipeline.',
        },
      },
    ],
    finalQuiz: {
      title: 'Kiểm tra tư duy CI/CD cơ bản',
      intro: 'Kiểm tra nguyên tắc bảo mật secrets và tối ưu thời gian chạy pipeline.',
      questions: [
        {
          id: 'ci-q1',
          question:
            'Trong quy trình CI/CD, nên gắn tag nào cho Docker image khi deploy lên production thay vì chỉ dùng `:latest`?',
          options: [
            { key: 'A', text: 'Luôn ghi đè `:latest` cho gọn bộ nhớ' },
            {
              key: 'B',
              text: 'Gắn tag bất biến theo Git Commit SHA (ví dụ `:a1b2c3d`) hoặc Semantic Version để dễ truy vết và Rollback tức thì',
            },
            { key: 'C', text: 'Gắn tên nhánh `:main`' },
            { key: 'D', text: 'Không cần tag vì Docker tự sinh số ngẫu nhiên' },
          ],
          correctKey: 'B',
          explanation:
            'Tag `:latest` có thể thay đổi nội dung bất cứ lúc nào gây lỗi không đồng nhất giữa các node và không thể rollback chính xác phiên bản cũ.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-ci-1',
        front: 'Khác biệt giữa Continuous Delivery và Continuous Deployment?',
        back: 'Continuous Delivery tự động build/test và sẵn sàng deploy nhưng cần một bước phê duyệt thủ công lên Production. Continuous Deployment tự động đưa thẳng bản build vượt qua mọi bài kiểm thử lên Production.',
      },
    ],
    nextSteps: [
      'Chuyển sang trụ cột 5: AWS Cloud để triển khai kiến trúc Fullstack thật lên hạ tầng đám mây.',
    ],
  },
];
