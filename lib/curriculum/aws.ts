import type { Lesson } from '../types';

export const awsLessons: Lesson[] = [
  {
    id: 'aws-networking-masterclass',
    trackId: 'aws',
    moduleId: 'aws-infra',
    title:
      'AWS Networking Toàn tập: Địa chỉ CIDR, Định tuyến, Tường lửa & Kết nối Đa VPC',
    sidebarTitle: 'AWS Networking Toàn tập (2h)',
    subtitle:
      'Tổng hợp trọn vẹn 5 học phần từ khóa học AWS Networking Full Course (Cloud X Berry): giải quyết mọi bài toán mạng đám mây chỉ bằng 3 câu hỏi cốt lõi — Tài nguyên nằm ở đâu, Gói tin đi đường nào, và Lưu lượng có được phép đi qua không?',
    durationMinutes: 35,
    level: 'Trung cấp',
    keyTakeaway:
      'Mọi kiến trúc mạng AWS đều xoay quanh 3 trụ cột: Địa chỉ (CIDR & 5 IP dự trữ của Subnet), Định tuyến (Longest Prefix Match trên Route Table + IGW/NAT/TGW/Endpoint) và Tường lửa 2 lớp (Security Group Stateful ở mức ENI kết hợp Network ACL Stateless ở mức Subnet).',
    videoSource: {
      youtubeId: '8-m7hqOqs9Y',
      url: 'https://www.youtube.com/watch?v=8-m7hqOqs9Y',
      title: 'AWS Networking Full Course in 2 Hours (FREE)',
      author: 'Cloud X Berry',
      durationLabel: '1 giờ 46 phút · 5 Modules',
      chapters: [
        {
          timeLabel: '01:38',
          startSeconds: 98,
          title: 'Module 1: Networking Foundations & CIDR',
          summary: '3 câu hỏi cốt lõi, Region/AZ/VPC và quy hoạch dải IP CIDR',
        },
        {
          timeLabel: '15:51',
          startSeconds: 951,
          title: 'Module 2: Addresses, Routing & DNS',
          summary: 'Private/Public/Elastic IP, Route Table và DNS .2 trong VPC',
        },
        {
          timeLabel: '34:09',
          startSeconds: 2049,
          title: 'Module 3: Firewalls, Packet Trace & Flow Logs',
          summary: 'Security Group vs NACL, truy vết gói tin 2 chiều & VPC Flow Logs',
        },
        {
          timeLabel: '54:49',
          startSeconds: 3289,
          title: 'Module 4: IGW, NAT Gateway & Load Balancers',
          summary: 'Internet Gateway, NAT Gateway vs NAT Instance, ALB & NLB',
        },
        {
          timeLabel: '1:19:16',
          startSeconds: 4756,
          title: 'Module 5: Beyond One VPC (Peering, TGW, Endpoints, VPN)',
          summary: 'VPC Peering, Transit Gateway, VPC Endpoints, VPN & Direct Connect',
        },
      ],
    },
    sections: [
      {
        id: 'mod1-foundations-cidr',
        title:
          'Module 1: Ba câu hỏi cốt lõi của AWS Networking & Quy hoạch CIDR',
        paragraphs: [
          'Thay vì học thuộc lòng hàng chục dịch vụ rời rạc, toàn bộ mạng AWS có thể được giải mã bằng 3 câu hỏi tuần tự mỗi khi một gói tin di chuyển: (1) Tài nguyên nằm ở đâu? (Where does the resource live? — Địa chỉ & Phạm vi), (2) Gói tin nên đi đường nào? (Where should traffic go? — Định tuyến), và (3) Lưu lượng có được phép đi qua không? (Is the traffic allowed? — Tường lửa).',
          'Về mặt phân cấp vật lý và logic: AWS Account chứa nhiều Region (khu vực địa lý độc lập); mỗi Region gồm nhiều Availability Zone (AZ — cụm trung tâm dữ liệu tách biệt nguồn điện/mạng). Một VPC (Virtual Private Cloud) trải rộng trên toàn bộ một Region, nhưng mỗi Subnet bên trong VPC chỉ thuộc về đúng một Availability Zone duy nhất.',
          'Khi cắt dải CIDR cho VPC (tối đa /16 = 65.536 IP, tối thiểu /28 = 16 IP), bẫy kinh điển nhất là quên mất AWS luôn giữ lại 5 địa chỉ IP cố định trong MỖI Subnet cho hạ tầng vận hành.',
        ],
        table: {
          headers: [
            'Địa chỉ IP (Ví dụ Subnet 10.0.1.0/24)',
            'Vai trò trong AWS Subnet',
            'Có gán cho EC2/ECS được không?',
          ],
          rows: [
            ['10.0.1.0 (.0)', 'Địa chỉ mạng gốc (Network Address)', 'Không (AWS Reserved #1)'],
            ['10.0.1.1 (.1)', 'Bộ định tuyến nội bộ của AWS (Intrinsic VPC Router)', 'Không (AWS Reserved #2)'],
            ['10.0.1.2 (.2)', 'Máy chủ phân giải tên miền AWS DNS (Route 53 Resolver)', 'Không (AWS Reserved #3)'],
            ['10.0.1.3 (.3)', 'AWS dự trữ cho tính năng tương lai', 'Không (AWS Reserved #4)'],
            ['10.0.1.255 (IP cuối)', 'Địa chỉ quảng bá mạng (Network Broadcast Address)', 'Không (AWS Reserved #5)'],
          ],
        },
        callout: {
          title: 'Quy tắc vàng khi chọn kích thước Subnet trên Production',
          body: 'Một Subnet /28 chỉ có 16 - 5 = 11 IP khả dụng. Khi chạy ECS Fargate hoặc EKS Kubernetes với chế độ Rolling Update (nhân đôi số Pod tạm thời khi deploy) kèm Multi-AZ ALB (yêu cầu tối thiểu 8 IP trống mỗi Subnet), hãy cấp tối thiểu /24 (251 IP khả dụng) hoặc /20 (4.091 IP khả dụng) cho các Subnet chứa Workload.',
        },
      },
      {
        id: 'mod2-addresses-routing-dns',
        title:
          'Module 2: Địa chỉ IP (Private / Public / Elastic), Route Table & VPC DNS',
        paragraphs: [
          'Mọi card mạng ảo (ENI) trong VPC đều có ít nhất một địa chỉ Private IPv4 lấy từ dải CIDR của Subnet và giữ nguyên suốt vòng đời của instance. Ngược lại, Public IPv4 mặc định được cấp động từ bể IP của AWS và sẽ BỊ ĐỔI mới mỗi khi bạn Stop rồi Start lại EC2. Nếu cần một IP công cộng cố định cho whitelist đối tác hoặc NAT Gateway, bạn phải cấp phát Elastic IP (EIP).',
          'Mỗi Subnet luôn được gắn với đúng một Route Table (Bảng định tuyến). Khi gói tin rời khỏi ENI, bộ định tuyến VPC (.1) sẽ so khớp địa chỉ IP đích với các dòng trong Route Table theo nguyên tắc Longest Prefix Match (tiền tố dài nhất / cụ thể nhất thắng): tuyến nội bộ `local` (ví dụ `10.0.0.0/16`) luôn cụ thể hơn tuyến mặc định `0.0.0.0/0` nên lưu lượng giữa các Subnet trong cùng VPC luôn đi thẳng nội bộ mà không cần cấu hình thêm.',
          'Hãy nhớ phân biệt rạch ròi giữa Routing (Tìm đường đi) và Security (Cho phép đi qua): một gói tin chỉ tới đích khi CẢ HAI điều kiện cùng thỏa mãn — có đường đi trong Route Table (cả chiều đi lẫn chiều về) VÀ được cả Network ACL lẫn Security Group cho phép.',
        ],
        lab: {
          type: 'aws-networking-lab',
          title: 'Thực hành Quy hoạch CIDR (5 IP Dự trữ) & Truy vết Gói tin 2 Chiều',
          description:
            'Kéo thanh trượt CIDR để tính số IP khả dụng thực tế trên AWS, sau đó bật/tắt Route Table, NACL và Security Group để xem gói tin HTTPS rớt ở đâu.',
        },
      },
      {
        id: 'mod3-firewalls-flowlogs',
        title:
          'Module 3: Tường lửa (Security Group vs NACL), Truy vết Request & VPC Flow Logs',
        paragraphs: [
          'AWS cung cấp hai lớp tường lửa bổ trợ cho nhau theo mô hình Defense-in-Depth: Network ACL (NACL) đứng gác ở cửa ngõ từng Subnet, còn Security Group (SG) bọc sát ngay tại từng card mạng ENI của EC2/ECS/RDS.',
          'Khác biệt quan trọng nhất nằm ở trạng thái kết nối: Security Group là Stateful (ghi nhớ kết nối — khi gói tin Inbound cổng 443 đã được phép đi vào, gói tin phản hồi chiều về tự động được cho ra mà không cần kiểm tra Outbound rules). Ngược lại, Network ACL là Stateless (không nhớ trạng thái — kiểm tra độc lập cả chiều vào lẫn chiều ra; khi trình duyệt gọi từ cổng ngẫu nhiên Ephemeral Port 1024–65535 tới cổng 443 của Server, NACL Outbound của Subnet bắt buộc phải mở dải cổng 1024–65535 để gói tin trả lời thoát ra được).',
        ],
        table: {
          headers: ['Tiêu chí so sánh', 'Security Group (SG)', 'Network ACL (NACL)'],
          rows: [
            ['Phạm vi áp dụng', 'Cấp độ Instance / Card mạng ENI', 'Cấp độ toàn bộ Subnet'],
            ['Trạng thái (State)', 'Stateful (chiều về tự động cho phép)', 'Stateless (phải mở rõ ràng cả Inbound & Outbound Ephemeral Ports)'],
            ['Loại quy tắc hỗ trợ', 'Chỉ có ALLOW (không thể viết rule DENY)', 'Hỗ trợ cả ALLOW và DENY (dùng chặn IP tấn công cụ thể)'],
            ['Thứ tự đánh giá Rule', 'Đánh giá đồng thời TẤT CẢ các rule trước khi quyết định', 'Đánh giá theo số thứ tự Rule từ nhỏ đến lớn (khớp đầu tiên là dừng)'],
            ['Trạng thái mặc định khi tạo mới', 'Chặn mọi Inbound, Cho phép mọi Outbound', 'NACL mặc định cho phép tất cả; Custom NACL mới tạo chặn tất cả'],
          ],
        },
        diagram: {
          kind: 'pipeline-stepper',
          title: 'Truy vết gói tin HTTPS khứ hồi qua mọi lớp kiểm soát (Module 3 @ 42:46)',
          caption: 'Bấm Next để theo dõi hành trình 5 bước của một request HTTPS từ Internet vào VPC và quay trở ra.',
          steps: [
            {
              id: 'trace-1-igw-route',
              label: '1. IGW & Route Table',
              token: 'DST 10.0.1.25:443',
              detail:
                'Internet Gateway dịch địa chỉ 1:1 từ Public IP sang Private IP của ALB/EC2, sau đó VPC Router tra Route Table tuyến local (10.0.0.0/16) để chuyển tới đúng Subnet.',
              metric: 'Longest Prefix Match',
            },
            {
              id: 'trace-2-nacl-in',
              label: '2. NACL Inbound Check',
              token: 'Rule #100 ALLOW 443',
              detail:
                'Gói tin chạm ranh giới Subnet. Network ACL duyệt từ số rule nhỏ nhất và khớp quy tắc cho phép TCP cổng đích 443.',
              metric: 'Stateless Inbound',
            },
            {
              id: 'trace-3-sg-in',
              label: '3. Security Group Inbound',
              token: 'SG ALLOW TCP 443',
              detail:
                'Gói tin chạm ENI. Security Group cho phép TCP 443 và đồng thời ghi nhận phiên kết nối này vào bảng Conntrack (Stateful).',
              metric: 'Connection Tracked',
            },
            {
              id: 'trace-4-sg-out',
              label: '4. Phản hồi qua SG Outbound',
              token: 'DST Port 52410 (Auto)',
              detail:
                'Ứng dụng xử lý xong và gửi gói tin trả về cổng nguồn ngẫu nhiên (ví dụ 52410) của trình duyệt. Vì SG là Stateful nên chiều ra tự động được thông qua.',
              metric: 'Stateful Return',
            },
            {
              id: 'trace-5-nacl-out',
              label: '5. NACL Outbound Ephemeral',
              token: 'ALLOW TCP 1024-65535',
              detail:
                'Khi rời khỏi Subnet, NACL không hề nhớ đây là gói tin trả lời. Nó kiểm tra Outbound Rules xem cổng đích 52410 có nằm trong dải Ephemeral (1024–65535) được phép hay không.',
              metric: 'Stateless Outbound',
            },
          ],
        },
        codeBlock: {
          title: 'vpc-flow-logs-analysis.log',
          language: 'bash',
          code: `# Định dạng VPC Flow Log:
# <version> <account-id> <interface-id> <srcaddr> <dstaddr> <srcport> <dstport> <protocol> <packets> <bytes> <start> <end> <action> <log-status>

# 1. Request HTTPS (TCP = 6) đi vào thành công:
2 123456789012 eni-0a1b2c3d 203.0.113.45 10.0.1.25 52410 443 6 8 1420 1733012000 1733012005 ACCEPT OK

# 2. Phản hồi chiều về bị chặn (REJECT) do NACL Outbound quên mở Ephemeral Port 52410:
2 123456789012 eni-0a1b2c3d 10.0.1.25 203.0.113.45 443 52410 6 1 60 1733012001 1733012005 REJECT OK`,
        },
      },
      {
        id: 'mod4-igw-nat-lb',
        title:
          'Module 4: Internet Gateway, NAT Gateway vs NAT Instance & Load Balancers',
        paragraphs: [
          'Điều gì định nghĩa một Subnet là Public hay Private? Không phải cái tên bạn đặt, mà là Route Table của nó! Một Subnet là Public khi Route Table có tuyến `0.0.0.0/0` trỏ thẳng ra Internet Gateway (`igw-xxxx`). Một Subnet là Private khi không có đường trực tiếp từ Internet đi vào; nếu các máy chủ trong Private Subnet cần gọi ra ngoài (tải bản vá bảo mật, gọi API thanh toán Stripe/VNPay), Route Table của Private Subnet sẽ trỏ `0.0.0.0/0` tới một NAT Gateway (`nat-xxxx`) được đặt ở Public Subnet.',
          'Tại sao trên Production luôn ưu tiên NAT Gateway thay vì tự dựng EC2 NAT Instance? NAT Gateway do AWS quản lý hoàn toàn, tự động mở rộng băng thông lên tới 45–100 Gbps và tự phục hồi trong phạm vi Availability Zone mà không cần bạn vá lỗi hệ điều hành hay tắt cờ Source/Destination Check thủ công. Lưu ý: để đạt chuẩn High Availability (Multi-AZ), hãy đặt mỗi AZ một NAT Gateway riêng để khi AZ-1a gặp sự cố, các Private Subnet ở AZ-1b không bị mất đường ra Internet.',
        ],
        codePair: {
          language: 'yaml',
          leftTitle: 'Bẫy Cấu Hình Sai (NAT đặt nhầm ở Private Subnet)',
          leftCode: `# SAI LẦM PHỔ BIẾN: Đặt NAT Gateway bên trong Private Subnet!
Resources:
  BrokenNatGateway:
    Type: AWS::EC2::NatGateway
    Properties:
      # Private Subnet không có route ra Internet Gateway
      # => NAT Gateway bị cô lập, mất hoàn toàn kết nối Internet!
      SubnetId: !Ref PrivateAppSubnetAz1
      AllocationId: !GetAtt NatEip.AllocationId

  PrivateRouteToNat:
    Type: AWS::EC2::Route
    Properties:
      RouteTableId: !Ref PrivateRouteTable
      DestinationCidrBlock: 0.0.0.0/0
      NatGatewayId: !Ref BrokenNatGateway`,
          leftNote:
            'NAT Gateway bản chất cần Internet Gateway để đẩy gói tin ra ngoài. Đặt NAT Gateway trong Private Subnet tạo ra vòng lặp bế tắc (blackhole).',
          rightTitle: 'Chuẩn Senior Production (NAT ở Public, App ở Private)',
          rightCode: `# CHUẨN AWS: NAT Gateway đặt tại Public Subnet, phục vụ cho Private Subnet
Resources:
  ProdNatGatewayAz1:
    Type: AWS::EC2::NatGateway
    Properties:
      # Đặt tại Public Subnet (nơi có route 0.0.0.0/0 -> igw-xxxx)
      SubnetId: !Ref PublicSubnetAz1
      AllocationId: !GetAtt NatEipAz1.AllocationId

  PrivateAppOutboundRouteAz1:
    Type: AWS::EC2::Route
    Properties:
      RouteTableId: !Ref PrivateAppRouteTableAz1
      DestinationCidrBlock: 0.0.0.0/0
      NatGatewayId: !Ref ProdNatGatewayAz1`,
          rightNote:
            'Gói tin từ ECS/EC2 ở Private Subnet đi tới NAT Gateway ở Public Subnet, được đổi nguồn (SNAT) sang Elastic IP rồi đi qua Internet Gateway ra ngoài an toàn.',
        },
      },
      {
        id: 'mod5-beyond-one-vpc',
        title:
          'Module 5: Vượt ra ngoài một VPC — Peering, Transit Gateway, VPC Endpoints & VPN/DX',
        paragraphs: [
          'Khi doanh nghiệp phát triển lên kiến trúc Multi-VPC (tách riêng VPC Production, VPC Staging, VPC Shared Services/Logging) hoặc kết nối với Data Center tại chỗ (On-Premises), bạn cần khung ra quyết định (Decision Framework) để chọn đúng công cụ kết nối.',
          'Đặc biệt lưu ý: Khi ứng dụng trong Private Subnet cần gọi tới Amazon S3 hoặc DynamoDB, đừng để lưu lượng đi vòng qua NAT Gateway (vừa tốn phí xử lý dữ liệu theo mỗi GB trên NAT Gateway, vừa đi ra ngoài biên VPC). Hãy dùng VPC Endpoint để giữ toàn bộ lưu lượng đi hoàn toàn trên mạng trục AWS Backbone riêng tư.',
        ],
        table: {
          headers: [
            'Giải pháp Kết nối',
            'Bài toán sử dụng chuẩn xác',
            'Đặc điểm kiến trúc & Giới hạn cần nhớ',
          ],
          rows: [
            [
              'VPC Peering',
              'Kết nối trực tiếp 1-1 giữa một vài VPC (ví dụ: App VPC ↔ Shared DB VPC)',
              'Không có tính bắc cầu (Non-transitive: A nối B, B nối C không có nghĩa A thông với C); cấm trùng lặp dải CIDR',
            ],
            [
              'AWS Transit Gateway (TGW)',
              'Kết nối hàng chục / hàng trăm VPC và mạng On-Premises theo mô hình Hub-and-Spoke',
              'Định tuyến tập trung qua một Hub duy nhất, giải quyết triệt để độ phức tạp lưới kết nối N*(N-1)/2 của Peering',
            ],
            [
              'VPC Gateway Endpoint',
              'Truy cập riêng tư từ Private Subnet tới đúng 2 dịch vụ: Amazon S3 và DynamoDB',
              'Hoàn toàn MIỄN PHÍ, cấu hình bằng cách gắn Prefix List (pl-xxxx) vào Route Table, giúp tiết kiệm hàng trăm USD phí NAT Gateway',
            ],
            [
              'VPC Interface Endpoint (PrivateLink)',
              'Truy cập riêng tư tới hàng trăm dịch vụ AWS khác (SQS, SNS, Secrets Manager, ECR) hoặc SaaS đối tác',
              'Tạo trực tiếp card mạng ENI có Private IP ngay trong Subnet của bạn, kiểm soát bằng Security Group, tính phí theo giờ & GB',
            ],
            [
              'AWS Site-to-Site VPN vs Direct Connect',
              'Kết nối mạng Hybrid giữa Data Center doanh nghiệp (On-Premises) và AWS VPC',
              'Site-to-Site VPN chạy đường hầm mã hóa IPsec qua Internet công cộng (triển khai trong vài giờ); Direct Connect dùng cáp quang vật lý riêng (băng thông 1–100 Gbps ổn định, độ trễ thấp)',
            ],
          ],
        },
        quiz: {
          title: 'Kiểm tra nhanh tư duy chọn giải pháp kết nối Đa VPC',
          questions: [
            {
              id: 'aws-net-mod5-q1',
              question:
                'Các container chạy trong Private Subnet phải tải và đẩy hàng Terabyte dữ liệu lên Amazon S3 mỗi ngày khiến hóa đơn NAT Gateway tăng vọt. Giải pháp tối ưu chi phí và bảo mật nhất là gì?',
              options: [
                {
                  key: 'A',
                  text: 'Chuyển các container ra Public Subnet để dùng Internet Gateway miễn phí',
                },
                {
                  key: 'B',
                  text: 'Tạo một VPC Gateway Endpoint cho S3 và gắn vào Route Table của Private Subnet',
                },
                {
                  key: 'C',
                  text: 'Tăng số lượng NAT Gateway lên gấp đôi',
                },
                {
                  key: 'D',
                  text: 'Tạo kết nối Direct Connect ra Internet',
                },
              ],
              correctKey: 'B',
              explanation:
                'VPC Gateway Endpoint cho S3 hoàn toàn miễn phí, định tuyến lưu lượng S3 đi thẳng qua hạ tầng nội bộ của AWS mà không tốn bất kỳ đồng phí xử lý dữ liệu (per-GB fee) nào trên NAT Gateway.',
            },
          ],
        },
      },
    ],
    finalQuiz: {
      title: 'Bài kiểm tra tổng kết AWS Networking Full Course (5 Modules)',
      intro:
        'Kiểm chứng khả năng vận dụng 3 câu hỏi cốt lõi của AWS Networking vào các tình huống thiết kế hạ tầng và gỡ lỗi thực chiến.',
      questions: [
        {
          id: 'aws-net-final-1',
          question:
            'Bạn tạo một Subnet trên AWS VPC với dải CIDR là 10.0.8.0/26. Hỏi có tối đa bao nhiêu địa chỉ IP thực sự có thể gán cho các máy chủ EC2 / ENI trong Subnet này?',
          options: [
            { key: 'A', text: '64 địa chỉ IP' },
            { key: 'B', text: '62 địa chỉ IP (trừ Network và Broadcast như mạng truyền thống)' },
            { key: 'C', text: '59 địa chỉ IP (64 trừ đi 5 địa chỉ IP do AWS dự trữ)' },
            { key: 'D', text: '251 địa chỉ IP' },
          ],
          correctKey: 'C',
          explanation:
            'Dải /26 có tổng cộng 2^(32-26) = 64 địa chỉ IP. Trong mọi AWS Subnet, AWS luôn giữ lại 5 địa chỉ IP (.0 Network, .1 VPC Router, .2 DNS Resolver, .3 Future use và địa chỉ cuối Broadcast), nên còn 64 - 5 = 59 IP khả dụng.',
        },
        {
          id: 'aws-net-final-2',
          question:
            'Một máy chủ Web trong Public Subnet đã mở TCP 443 trên cả Security Group Inbound và Network ACL Inbound, nhưng trình duyệt người dùng vẫn bị treo (timeout). Khi xem VPC Flow Logs, bạn thấy chiều vào ACCEPT nhưng gói tin chiều ra từ cổng 443 về cổng 54321 của client bị REJECT. Nguyên nhân là gì?',
          options: [
            {
              key: 'A',
              text: 'Security Group Outbound chưa mở cổng 54321',
            },
            {
              key: 'B',
              text: 'Network ACL là Stateless nên Outbound Rules của NACL chưa cho phép dải cổng tạm (Ephemeral Ports 1024–65535)',
            },
            {
              key: 'C',
              text: 'Internet Gateway chỉ cho phép lưu lượng đi một chiều',
            },
            {
              key: 'D',
              text: 'VPC DNS (.2) bị tắt',
            },
          ],
          correctKey: 'B',
          explanation:
            'Security Group là Stateful nên tự động cho phép gói tin trả lời đi ra. Tuy nhiên Network ACL là Stateless — nó coi gói tin phản hồi là một luồng hoàn toàn mới đi ra cổng đích Ephemeral (1024–65535) của client, nên bắt buộc NACL Outbound phải mở dải cổng này.',
        },
        {
          id: 'aws-net-final-3',
          question:
            'Công ty bạn có 3 VPC: VPC-A, VPC-B và VPC-C. Bạn đã thiết lập VPC Peering giữa VPC-A ↔ VPC-B và một kết nối VPC Peering khác giữa VPC-B ↔ VPC-C. Hỏi máy chủ trong VPC-A có thể giao tiếp với máy chủ trong VPC-C đi xuyên qua VPC-B được không?',
          options: [
            {
              key: 'A',
              text: 'Được, chỉ cần thêm route vào Route Table của VPC-B',
            },
            {
              key: 'B',
              text: 'Không được, vì VPC Peering không hỗ trợ định tuyến bắc cầu (Non-transitive); cần tạo Peering trực tiếp A ↔ C hoặc dùng AWS Transit Gateway',
            },
            {
              key: 'C',
              text: 'Được, nếu cả 3 VPC nằm trong cùng một AWS Region',
            },
            {
              key: 'D',
              text: 'Được, nếu bật NAT Gateway ở VPC-B',
            },
          ],
          correctKey: 'B',
          explanation:
            'VPC Peering chỉ kết nối điểm-tới-điểm trực tiếp và không bao giờ cho phép định tuyến bắc cầu (transitive routing) qua một VPC trung gian. Khi số lượng VPC tăng lên, AWS Transit Gateway (mô hình Hub-and-Spoke) là giải pháp chuẩn.',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-aws-net-1',
        front: '3 câu hỏi cốt lõi để giải mã mọi bài toán AWS Networking là gì?',
        back: '1. Tài nguyên nằm ở đâu? (Addressing: Region, AZ, VPC, Subnet CIDR)\n2. Gói tin nên đi đường nào? (Routing: Route Table, Longest Prefix Match, IGW/NAT/TGW)\n3. Lưu lượng có được phép đi qua không? (Firewalls: Security Group Stateful & NACL Stateless).',
      },
      {
        id: 'fc-aws-net-2',
        front: '5 địa chỉ IP cố định bị AWS giữ lại trong mỗi Subnet gồm những địa chỉ nào?',
        back: '.0 (Network Address), .1 (AWS VPC Router), .2 (AWS DNS / Route 53 Resolver), .3 (Dự trữ cho tương lai), và địa chỉ cuối cùng trong dải (Network Broadcast).',
      },
      {
        id: 'fc-aws-net-3',
        front: 'Khi nào dùng VPC Gateway Endpoint vs VPC Interface Endpoint (PrivateLink)?',
        back: 'Gateway Endpoint hoàn toàn miễn phí, cấu hình qua Route Table nhưng chỉ hỗ trợ S3 và DynamoDB. Interface Endpoint (PrivateLink) tạo ENI có Private IP trong Subnet, tính phí theo giờ/GB và hỗ trợ hầu hết dịch vụ AWS khác (SQS, SNS, Secrets Manager, ECR...).',
      },
      {
        id: 'fc-aws-net-4',
        front: 'Tại sao kết nối nhiều VPC lại chuyển từ VPC Peering sang AWS Transit Gateway?',
        back: 'VPC Peering không có tính bắc cầu (non-transitive), khiến N VPC cần tới N*(N-1)/2 kết nối chằng chịt. Transit Gateway đóng vai trò trạm trung chuyển trung tâm (Hub-and-Spoke), mỗi VPC chỉ cần 1 kết nối duy nhất vào TGW.',
      },
    ],
    nextSteps: [
      'Thực hành thiết kế kiến trúc VPC 3 tầng (ALB + ECS Fargate + RDS Multi-AZ) trong bài học tiếp theo.',
      'Viết IaC (Terraform hoặc CloudFormation) khởi tạo VPC kèm S3 Gateway Endpoint để tối ưu hóa đơn NAT Gateway.',
    ],
  },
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

