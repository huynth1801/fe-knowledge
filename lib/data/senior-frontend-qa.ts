import { TopicId } from '@/lib/types';

export type InterviewCategory =
  | 'Tất cả'
  | 'Hiệu năng & Bundling'
  | 'React & SSR'
  | 'JavaScript Core'
  | 'Bảo mật & Lưu trữ'
  | 'Browser & DOM'
  | 'Kiến trúc & Deploy';

export interface SeniorInterviewQA {
  id: number;
  question: string;
  originalQuestion: string;
  answer: string;
  category: Exclude<InterviewCategory, 'Tất cả'>;
  level: 'Mid' | 'Senior';
  tags: string[];
  relatedTopicId?: TopicId;
  relatedTopicLabel?: string;
}

export const INTERVIEW_CATEGORIES: InterviewCategory[] = [
  'Tất cả',
  'Hiệu năng & Bundling',
  'React & SSR',
  'JavaScript Core',
  'Bảo mật & Lưu trữ',
  'Browser & DOM',
  'Kiến trúc & Deploy',
];

export const SENIOR_FRONTEND_QA: SeniorInterviewQA[] = [
  {
    id: 1,
    question: 'Sự khác nhau giữa cookies, localStorage và sessionStorage là gì?',
    originalQuestion: 'What is the difference between cookies, localStorage and sessionStorage?',
    answer:
      'Cookies có dung lượng tối đa khoảng 4KB và được tự động gửi kèm lên server trong mỗi HTTP request — điều này khiến chúng phù hợp cho auth token và bất kỳ trạng thái nào cần chia sẻ giữa client và server.\n\nlocalStorage lưu trữ được nhiều hơn rất nhiều và tồn tại vĩnh viễn (trừ khi bị xoá thủ công), phù hợp cho trạng thái ứng dụng như tuỳ chọn giao diện tối (dark theme).\n\nsessionStorage sẽ bị xoá sạch khi đóng tab trình duyệt, nên rất hữu ích để lưu dữ liệu form đang nhập dở ở trang thanh toán (checkout): người dùng tải lại trang không bị mất, mà đóng tab cũng không cần tự dọn dẹp.',
    category: 'Bảo mật & Lưu trữ',
    level: 'Mid',
    tags: ['cookies', 'localStorage', 'sessionStorage'],
    relatedTopicId: 'http-cache',
    relatedTopicLabel: 'HTTP Cache & Storage Matrix',
  },
  {
    id: 2,
    question: 'Khi thiết lập một ứng dụng frontend mới, bạn sẽ áp dụng những tối ưu hiệu năng nào?',
    originalQuestion:
      'You are setting up a new frontend application. What performance optimizations do you put in place?',
    answer:
      'Ở cấp độ bundler: dùng polyfill cho các tính năng JavaScript hiện đại để tương thích các trình duyệt mục tiêu, sau đó áp dụng minification và uglification để thu gọn mã nguồn — và nhớ xuất kèm source maps, nếu không bạn sẽ không thể debug lỗi trên production.\n\nĐóng gói và truyền tải bundle với nén gzip; riêng bước này đã giảm khoảng 70% dung lượng truyền qua mạng. Bật code splitting để lần tải đầu chỉ gửi phần JavaScript thực sự cần thiết (với router, mỗi route trở thành một chunk riêng), đồng thời dùng ES6 modules để bundler có thể tree shake (loại bỏ mã chết).\n\nNgoài bundler: kết hợp CDN, chiến lược caching, tối ưu hình ảnh và font chữ. Các bundler hiện đại như Vite đã làm sẵn hầu hết các bước này ngay từ đầu.',
    category: 'Hiệu năng & Bundling',
    level: 'Mid',
    tags: ['Webpack', 'code splitting', 'tree shaking', 'gzip'],
    relatedTopicId: 'bundle-optimization',
    relatedTopicLabel: 'Tree Shaking & Lazy Loading',
  },
  {
    id: 3,
    question: 'Bạn sẽ tối ưu một ứng dụng có nhiều hình ảnh dung lượng lớn (ví dụ trang thương mại điện tử) như thế nào?',
    originalQuestion:
      'How would you optimize an application with very large images, like an e-commerce store?',
    answer:
      'Không bao giờ gửi một tấm ảnh 3.000px chỉ để hiển thị trong khung 800px — hãy resize về kích thước nhỏ nhất mà vẫn giữ được độ sắc nét. Nén ảnh, xoá bỏ metadata không cần thiết, giảm không gian màu (color space) nếu có thể, và ưu tiên định dạng WebP thay cho PNG.\n\nPhục vụ toàn bộ ảnh qua CDN, bật lazy loading cho các ảnh nằm dưới màn hình đầu tiên (below the fold), và khai báo tường minh thuộc tính width và height để ảnh tải muộn không gây xê dịch bố cục (layout shift).\n\nSử dụng thuộc tính srcset để gửi các phiên bản ảnh nhỏ hơn phù hợp từng thiết bị — các CDN hiện đại thường tự động tạo sẵn thumbnail và đoạn markup srcset cho bạn.',
    category: 'Hiệu năng & Bundling',
    level: 'Mid',
    tags: ['WebP', 'srcset', 'lazy loading', 'CDN'],
    relatedTopicId: 'core-web-vitals',
    relatedTopicLabel: 'Core Web Vitals (LCP, INP, CLS)',
  },
  {
    id: 4,
    question: 'Critical CSS là gì và bạn trích xuất nó bằng cách nào?',
    originalQuestion: 'What is critical CSS and how do you extract it?',
    answer:
      'Critical CSS là phần CSS cần thiết để định vị và tạo kiểu cho các thành phần nằm trong màn hình đầu tiên (above the fold) — tức là những gì người dùng nhìn thấy ngay mà chưa cần cuộn trang.\n\nCSS mang tính toàn cục (global namespace), nên trình duyệt phải tải, phân tích và áp dụng toàn bộ file CSS trước khi tiếp tục dựng HTML; nó là tài nguyên chặn kết xuất (render-blocking) theo kiểu "tất cả hoặc không có gì", nên một stylesheet khổng lồ sẽ làm chậm toàn bộ lần vẽ đầu tiên (first paint).\n\nCách trích xuất: dùng plugin của bundler — ví dụ một plugin Webpack chạy trang trong Puppeteer ở kích thước màn hình xác định và dùng công cụ CSS coverage của trình duyệt để lọc ra phần CSS thực sự dùng tới — sau đó inline phần critical CSS đó trực tiếp vào HTML và defer phần CSS còn lại.',
    category: 'Hiệu năng & Bundling',
    level: 'Senior',
    tags: ['critical CSS', 'render-blocking', 'Puppeteer'],
  },
  {
    id: 5,
    question: 'Hai thuộc tính defer và async trên thẻ <script> có tác dụng gì và tại sao nên dùng chúng?',
    originalQuestion: 'What do the defer and async attributes do on a script tag, and why use them?',
    answer:
      'Cả hai đều tải file script chạy ngầm song song thay vì chặn quá trình phân tích HTML (HTML parsing).\n\n• defer: thực thi script ngay trước sự kiện DOMContentLoaded, sau khi toàn bộ HTML đã được phân tích xong (và giữ đúng thứ tự script).\n• async: thực thi ngay lập tức ngay khi tải xong, bất kể thời điểm nào.\n\nLưu ý là các thẻ script dùng ES6 module (type="module") mặc định đã có hành vi như defer trên hầu hết trình duyệt. Mục đích cốt lõi của cả hai là đưa các đoạn JavaScript không thiết yếu ra khỏi Critical Rendering Path (đường dẫn kết xuất tới hạn) để trang tải ban đầu nhanh hơn.',
    category: 'Browser & DOM',
    level: 'Mid',
    tags: ['defer', 'async', 'critical rendering path'],
  },
  {
    id: 6,
    question: 'Sự khác nhau giữa ES6 import tĩnh thông thường và dynamic import là gì?',
    originalQuestion: 'What is the difference between a normal ES6 import and a dynamic import?',
    answer:
      'ES6 import tĩnh (static import) được phân giải tại thời điểm build (build time), giúp bundler thực hiện phân tích tĩnh (static analysis): tree shaking, suy luận kiểu TypeScript — những thứ mà require hay CommonJS không thể làm được vì require chỉ chạy ở runtime.\n\nDynamic import (import()) hoạt động như một hàm trả về Promise, nên bạn có thể gọi nó bên trong câu lệnh if hoặc một hàm xử lý sự kiện click. Đây chính là cơ chế tạo nên lazy loading: chỉ tải thư viện nặng như lodash — hoặc cả một component — đúng lúc người dùng thực hiện thao tác cần tới nó.',
    category: 'Hiệu năng & Bundling',
    level: 'Mid',
    tags: ['ES6 modules', 'dynamic import', 'tree shaking'],
    relatedTopicId: 'bundle-optimization',
    relatedTopicLabel: 'Tree Shaking & Lazy Loading',
  },
  {
    id: 7,
    question: 'Chỉ số CLS là gì và làm thế nào để khắc phục điểm CLS xấu?',
    originalQuestion: 'What is the CLS metric and how do you fix a bad score?',
    answer:
      'CLS (Cumulative Layout Shift) là một chỉ số thuộc Core Web Vitals đo mức độ xê dịch bất ngờ của bố cục trong lúc trang đang tải — ví dụ một tấm ảnh tải về muộn, đẩy toàn bộ nội dung bên dưới xuống khiến người dùng bấm nhầm nút.\n\nTrước tiên cần xác định phần tử gây nhảy bố cục bằng công cụ debug; tab Performance Insights của Chrome chỉ ra chính xác thẻ div nào bị dịch chuyển.\n\nSau đó khắc phục tận gốc nguyên nhân: khai báo sẵn width và height cho ảnh, tối ưu quá trình tải font kèm kích thước fallback tương đương, hoặc dùng critical CSS khi style bị áp dụng muộn.',
    category: 'Hiệu năng & Bundling',
    level: 'Mid',
    tags: ['CLS', 'Core Web Vitals', 'layout shift'],
    relatedTopicId: 'core-web-vitals',
    relatedTopicLabel: 'Core Web Vitals (LCP, INP, CLS)',
  },
  {
    id: 8,
    question: 'CDN hoạt động như thế nào và tại sao nên sử dụng CDN?',
    originalQuestion: 'How does a CDN work, and why would you use one?',
    answer:
      'CDN (Content Delivery Network) là một mạng lưới các máy chủ phân tán giúp sao chép các tài nguyên tĩnh của bạn — HTML, JavaScript, CSS — ra nhiều điểm biên (edge locations) trên khắp thế giới.\n\nHệ thống định tuyến DNS dựa trên độ trễ (latency-based DNS lookup) sẽ điều hướng từng người dùng tới edge server gần họ nhất, nhờ vậy không ai phải chờ khứ hồi đường dài về tận máy chủ gốc (origin server).\n\nCDN rất dễ thiết lập và gần như là thành phần bắt buộc cho mọi ứng dụng frontend; CloudFront và Cloudflare đều đáp ứng rất tốt việc này.',
    category: 'Kiến trúc & Deploy',
    level: 'Mid',
    tags: ['CDN', 'CloudFront', 'edge locations'],
    relatedTopicId: 'aws-cloudflare-deployments',
    relatedTopicLabel: 'AWS S3/CloudFront & Cloudflare Edge',
  },
  {
    id: 9,
    question: 'Bạn sẽ triển khai (deploy) một ứng dụng frontend như thế nào?',
    originalQuestion: 'How would you deploy a frontend application?',
    answer:
      'Nếu ứng dụng chỉ chạy phía client (CSR/SPA), ta dùng static deployment: tải bản build lên dịch vụ lưu trữ đối tượng như AWS S3 và đặt CloudFront — hoặc bất kỳ CDN nào — ở phía trước để người dùng truy cập từ edge gần nhất. Mô hình này tự động chịu tải tốt khi lưu lượng tăng đột biến mà bạn không cần can thiệp nhiều.\n\nNếu dùng SSR (Server-Side Rendering) thì kiến trúc sẽ khác: bạn cần hạ tầng tính toán (compute), chẳng hạn container trên AWS Fargate, các máy ảo EC2 đứng sau Load Balancer, hoặc nền tảng như Vercel tự phân phối lớp compute giúp bạn. Tài nguyên tĩnh vẫn đi qua CDN trong mọi trường hợp. Lưu ý thận trọng khi dùng AWS Lambda cho SSR trang thương mại điện tử vì độ trễ khởi động nguội (cold start) sẽ gây ảnh hưởng trải nghiệm.',
    category: 'Kiến trúc & Deploy',
    level: 'Senior',
    tags: ['S3', 'CloudFront', 'SSR', 'deployment'],
    relatedTopicId: 'aws-cloudflare-deployments',
    relatedTopicLabel: 'AWS S3/CloudFront & Cloudflare Edge',
  },
  {
    id: 10,
    question: 'Bạn sẽ dùng những công cụ và chỉ số nào để giám sát (monitor) một ứng dụng frontend?',
    originalQuestion: 'What tools and metrics would you use to monitor a frontend application?',
    answer:
      'Chia làm 3 lớp giám sát:\n\n1. Theo dõi lỗi (Error tracking) bằng Sentry: thu thập stack trace, ngữ cảnh thiết bị/hệ điều hành và hệ thống cảnh báo để người trực (on-call) tái hiện được lỗi.\n2. Core Web Vitals từ người dùng thực (Real User Monitoring) — như FCP (First Contentful Paint), Speed Index, CLS — để biết tốc độ tải thực tế mà người dùng trải nghiệm, kèm chỉ số máy chủ (CPU, RAM, thời gian phản hồi) nếu bạn render phía server.\n3. Phân tích hành vi sản phẩm (Product Analytics) như Google Analytics — tuy không phải công cụ tốt nhất nhưng là chuẩn phổ biến trong ngành và rất dễ tích hợp.',
    category: 'Kiến trúc & Deploy',
    level: 'Senior',
    tags: ['Sentry', 'Core Web Vitals', 'monitoring'],
  },
  {
    id: 11,
    question: 'Làm thế nào để kiểm soát chất lượng code (code quality) trong một dự án frontend quy mô lớn?',
    originalQuestion: 'How do you manage code quality in a large-scale frontend application?',
    answer:
      'Bắt đầu bằng linter (ESLint) kết hợp Prettier để cả đội ngũ viết code theo cùng một chuẩn thống nhất và bắt lỗi nhỏ ngay trong trình soạn thảo — bổ sung rule kiểm tra TypeScript và bộ rule a11y cho khả năng tiếp cận (accessibility).\n\nTiếp theo là các lớp kiểm thử: Unit Test, một số E2E Test cho các luồng quan trọng, và quét lỗ hổng thư viện (dependency scan) vì node_modules là một bề mặt tấn công thực sự.\n\nCuối cùng, tích hợp Lighthouse hoặc Sentry vào CI/CD pipeline để nếu ai đó vô tình thêm một ảnh quá nặng hay font mới làm tụt Core Web Vitals, hệ thống sẽ phát hiện hồi quy hiệu năng ngay trước khi code được đưa lên production.',
    category: 'Kiến trúc & Deploy',
    level: 'Senior',
    tags: ['ESLint', 'Prettier', 'E2E testing', 'Lighthouse'],
    relatedTopicId: 'cicd-github-actions',
    relatedTopicLabel: 'CI/CD Pipeline & GitHub Actions',
  },
  {
    id: 12,
    question: 'Tấn công XSS là gì và bạn phòng chống nó bằng cách nào?',
    originalQuestion: 'What is an XSS attack and how do you prevent it?',
    answer:
      'Trong tấn công Cross-Site Scripting (XSS), kẻ tấn công chèn và lưu trữ mã JavaScript độc hại vào cơ sở dữ liệu của bạn — ví dụ qua một ô bình luận — để mỗi người dùng tải nội dung đó lên đều vô tình thực thi đoạn mã kia; đoạn script đó có thể âm thầm gửi POST thông tin đăng nhập của nạn nhân về máy chủ kẻ tấn công.\n\nPhòng thủ lớp 1: làm sạch dữ liệu đầu vào (sanitize input) để mã script không bao giờ lọt được vào database.\nPhòng thủ lớp 2: không bao giờ render trực tiếp chuỗi HTML hoặc JS thô nhận từ mạng — trong React, điều này đồng nghĩa với việc tránh tuyệt đối `dangerouslySetInnerHTML`.',
    category: 'Bảo mật & Lưu trữ',
    level: 'Mid',
    tags: ['XSS', 'input sanitization', 'security'],
    relatedTopicId: 'web-security-csp-auth',
    relatedTopicLabel: 'Web Security, CSP & Auth Architecture',
  },
  {
    id: 13,
    question: 'JSON Web Token (JWT) là gì và chúng được dùng để xác thực (authentication) như thế nào?',
    originalQuestion: 'What are JSON Web Tokens and how are they used for authentication?',
    answer:
      'JWT là chứng chỉ (credential) mà client đính kèm vào các request — thường nằm trong header `Authorization` — để chứng minh danh tính người dùng.\n\nQuy trình hoạt động: client chuyển hướng người dùng đến máy chủ định danh (Identity Server), người dùng xác thực bằng tài khoản/mật khẩu hoặc xác thực đa yếu tố (MFA), client nhận lại token, và backend sẽ xác minh token đó với Identity Server trước khi trả về tài nguyên được bảo vệ. Lý tưởng nhất là mã JavaScript phía frontend không bao giờ phải trực tiếp chạm vào nội dung token.',
    category: 'Bảo mật & Lưu trữ',
    level: 'Mid',
    tags: ['JWT', 'authentication', 'identity server'],
    relatedTopicId: 'web-security-csp-auth',
    relatedTopicLabel: 'Web Security, CSP & Auth Architecture',
  },
  {
    id: 14,
    question: 'Nên lưu trữ JWT ở đâu trong trình duyệt?',
    originalQuestion: 'Where should you store a JWT in the browser?',
    answer:
      'Lưu trong HTTP-only cookie.\n\n• sessionStorage bị xoá mỗi khi đóng trình duyệt, buộc người dùng phải đăng nhập lại liên tục.\n• localStorage có thể bị đọc bởi JavaScript, nên bất kỳ đoạn script lạ nào bị tiêm vào trang — một payload XSS hoặc một Chrome extension độc hại — đều có thể đánh cắp token và mạo danh người dùng.\n\nNgược lại, HTTP-only cookie hoàn toàn vô hình trước mã JavaScript phía frontend, nhưng vẫn được trình duyệt tự động gửi kèm trong mọi request lên server để backend nhận diện người dùng an toàn.',
    category: 'Bảo mật & Lưu trữ',
    level: 'Senior',
    tags: ['JWT', 'HTTP-only cookie', 'XSS'],
    relatedTopicId: 'web-security-csp-auth',
    relatedTopicLabel: 'Web Security, CSP & Auth Architecture',
  },
  {
    id: 15,
    question: 'Thuộc tính ARIA là gì và khi nào chúng thực sự hữu ích?',
    originalQuestion: 'What are ARIA attributes and when are they useful?',
    answer:
      'Luôn ưu tiên sử dụng HTML ngữ nghĩa (semantic HTML) như `<header>`, `<footer>`, `<nav>` trước tiên, vì các công cụ hỗ trợ tiếp cận (screen reader) hiểu sẵn các thẻ này một cách tự nhiên.\n\nCác thuộc tính ARIA sinh ra cho những trường hợp ngoại lệ khi yêu cầu thiết kế hoặc một widget tuỳ biến buộc bạn phải dùng thẻ `<div>` hoặc `<span>`: chúng gán vai trò (role) và trạng thái tiếp cận cho các phần tử không mang ngữ nghĩa. Hãy dùng ARIA khi bạn không thể dùng thẻ semantic, chứ không phải để thay thế thẻ semantic.',
    category: 'Browser & DOM',
    level: 'Mid',
    tags: ['ARIA', 'semantic HTML', 'accessibility'],
    relatedTopicId: 'design-tokens',
    relatedTopicLabel: 'Design Tokens & Component Matrix',
  },
  {
    id: 16,
    question: 'Shadow DOM là gì và khi nào bạn nên sử dụng nó?',
    originalQuestion: 'What is the shadow DOM and when would you use it?',
    answer:
      'Shadow DOM là một cây DOM con bị cô lập (isolated subtree): CSS bên trong không thể rò rỉ ra ngoài, CSS toàn cục bên ngoài không thể tràn vào trong, và nó cũng không kế thừa style mặc định của trình duyệt — nhờ vậy một nút dropdown sẽ trông giống hệt nhau trên cả Chrome lẫn Safari. Sự cô lập này rất đáng giá khi bạn phát triển một thư viện component độc lập hoặc widget mã nguồn mở nhúng vào ứng dụng của bên thứ ba mà không được phép xung đột.\n\nTuy nhiên, với một ứng dụng sản phẩm thông thường thì nó là over-engineering (phức tạp quá mức cần thiết): tăng độ phức tạp, hiệu năng kém hơn và không có polyfill hoàn chỉnh cho trình duyệt cũ. Để tránh xung đột CSS — kể cả giữa các micro frontends — CSS Modules hoặc CSS-in-JS giải quyết bài toán gọn nhẹ hơn nhiều bằng cách băm (hash) tên class theo đường dẫn file.',
    category: 'Browser & DOM',
    level: 'Senior',
    tags: ['shadow DOM', 'CSS Modules', 'encapsulation'],
    relatedTopicId: 'stacking-context',
    relatedTopicLabel: '3D Stacking Context & Z-Index',
  },
  {
    id: 17,
    question: 'Hãy mô tả một vòng lặp (tick) của Event Loop. Thứ tự thực thi giữa mã đồng bộ, Promise và setTimeout là gì?',
    originalQuestion:
      'Walk me through one tick of the event loop. What runs first: synchronous code, promises, or setTimeout?',
    answer:
      'Đầu tiên, trình duyệt chạy cạn Call Stack — tức toàn bộ mã đồng bộ (synchronous code). Tiếp theo, nó xả sạch Microtask Queue: các callback của Promise đã resolved sẽ thực thi tại đây, trước mọi tác vụ khác. Sau đó trình duyệt tiến hành repaint giao diện để người dùng thấy thay đổi, và chỉ sang lượt tiếp theo nó mới lấy ra một Macrotask như callback của `setTimeout`.\n\nĐó là lý do một `setTimeout` với delay bằng 0ms vẫn luôn in ra sau dòng đồng bộ cuối cùng và sau toàn bộ các callback của Promise.',
    category: 'JavaScript Core',
    level: 'Mid',
    tags: ['event loop', 'microtask queue', 'setTimeout'],
    relatedTopicId: 'event-loop',
    relatedTopicLabel: 'Microtask vs Macrotask Visualizer',
  },
  {
    id: 18,
    question: 'Nêu một ưu điểm và một nhược điểm của Closures trong JavaScript?',
    originalQuestion: 'What is one advantage and one disadvantage of closures in JavaScript?',
    answer:
      'Ưu điểm: chữ ký hàm (function signature) gọn gàng hơn — một closure có thể đọc trực tiếp các biến từ phạm vi bao quanh (enclosing scope) của nó, nên bạn không cần phải truyền mọi thứ qua tham số.\n\nNhược điểm: bộ nhớ (memory). Các biến bị đóng gói trong closure không thể được bộ thu gom rác (Garbage Collector) giải phóng khi hàm đó còn tồn tại, dẫn tới nguy cơ giữ bộ nhớ lâu hoặc rò rỉ bộ nhớ nếu quản lý không khéo.',
    category: 'JavaScript Core',
    level: 'Mid',
    tags: ['closures', 'scope', 'garbage collection'],
    relatedTopicId: 'closures',
    relatedTopicLabel: 'Closures & Scope Chain Visualizer',
  },
  {
    id: 19,
    question: 'Người dùng bấm nút Submit quá liên tục gây gửi quá nhiều request lên backend. Bạn xử lý thế nào?',
    originalQuestion:
      'A user presses the submit button too often, triggering too many backend calls. How do you fix it?',
    answer:
      'Dùng Throttle cho hàm xử lý sự kiện để nó chỉ kích hoạt tối đa 1 lần trong mỗi khoảng thời gian quy định — đây là lựa chọn đúng cho nút Submit.\n\nNgược lại, với ô nhập văn bản (text input) gọi API theo từng phím gõ (như thanh tìm kiếm), hãy dùng Debounce: chờ cho đến khi người dùng ngừng gõ một khoảng thời gian rồi mới gửi request lên backend.',
    category: 'JavaScript Core',
    level: 'Mid',
    tags: ['throttle', 'debounce'],
  },
  {
    id: 20,
    question: 'Sự khác nhau giữa Essential State (trạng thái cốt lõi) và Derived State (trạng thái suy diễn) là gì?',
    originalQuestion: 'What is the difference between essential state and derived state?',
    answer:
      'Essential State là dữ liệu thay đổi độc lập — phát sinh trực tiếp từ tương tác người dùng hoặc dữ liệu fetch từ API, và không có dữ liệu nào khác suy ra được nó.\n\nDerived State là bất kỳ giá trị nào có thể tính toán được từ các state khác. Ví dụ trên trang giỏ hàng: danh sách sản phẩm trong giỏ là essential state; còn tổng số lượng sản phẩm, tổng tiền trước thuế và tổng tiền sau thuế đều là derived state. Nguyên tắc: hãy tính toán derived values ngay lúc render, tuyệt đối không lưu thừa vào state.',
    category: 'React & SSR',
    level: 'Mid',
    tags: ['state management', 'derived state'],
    relatedTopicId: 'state-management',
    relatedTopicLabel: 'State Architecture: Server vs Client State',
  },
  {
    id: 21,
    question: 'Hai quy tắc của Hooks (Rules of Hooks) trong React là gì?',
    originalQuestion: 'What are the two rules of hooks in React?',
    answer:
      'Quy tắc 1: Chỉ gọi Hooks ở cấp cao nhất (top level) của component, không bao giờ gọi bên trong câu lệnh điều kiện (if/else), vòng lặp hay hàm lồng nhau.\n\nQuy tắc 2: Chỉ gọi Hook từ bên trong một React Function Component hoặc từ một Custom Hook khác (không gọi từ hàm JavaScript thông thường).',
    category: 'React & SSR',
    level: 'Mid',
    tags: ['React', 'hooks'],
    relatedTopicId: 'fiber-tree',
    relatedTopicLabel: 'React Fiber & Hooks Linked List',
  },
  {
    id: 22,
    question: 'Class Component làm được điều gì mà Functional Component không làm được?',
    originalQuestion: 'What can class components do that functional components cannot?',
    answer:
      'Từ khoá chính là các phương thức vòng đời (lifecycle methods). Class component có thể can thiệp trực tiếp vào `shouldComponentUpdate` để kiểm soát việc re-render, và hiện tại vẫn là cách duy nhất (trong chuẩn API React lõi) để tự triển khai Error Boundaries (`getDerivedStateFromError` / `componentDidCatch`) — cả hai đều đòi hỏi các lifecycle đặc thù mà functional component không cung cấp trực tiếp.',
    category: 'React & SSR',
    level: 'Mid',
    tags: ['React', 'class components', 'error boundaries'],
  },
  {
    id: 23,
    question: 'Tại sao không thể truyền trực tiếp một hàm async vào trong useEffect?',
    originalQuestion: "Why can't you pass an async function directly to useEffect?",
    answer:
      '`useEffect` coi giá trị trả về của callback là hàm dọn dẹp (cleanup function) sẽ chạy khi component unmount hoặc trước lần chạy effect tiếp theo — nơi bạn gỡ bỏ event listener như scroll để tránh cộng dồn nhiều listener qua mỗi lần re-render.\n\nMột hàm `async` luôn luôn trả về một `Promise`, mà API của `useEffect` không thể hiểu một `Promise` như một hàm cleanup. Cách đúng là khai báo hàm `async` bên trong thân `useEffect` rồi gọi nó.',
    category: 'React & SSR',
    level: 'Mid',
    tags: ['React', 'useEffect', 'cleanup'],
  },
  {
    id: 24,
    question: 'Concurrent React là gì và Fiber là gì?',
    originalQuestion: 'What is concurrent React, and what is a fiber?',
    answer:
      'Concurrent React — chính thức ổn định từ React 18 — cung cấp cho React một hàng đợi ưu tiên nội bộ: nó có thể tạm dừng một tác vụ render mức ưu tiên thấp (như vẽ danh sách dữ liệu vừa fetch về) để xử lý ngay một cập nhật ưu tiên cao (như người dùng đang gõ phím hoặc cuộn trang), giữ cho giao diện luôn phản hồi mượt mà.\n\nFiber chính là đơn vị công việc (unit of work) giúp cơ chế này khả thi: mỗi fiber là một node lưu giữ định nghĩa component, props và state hiện tại. React duyệt qua cây Fiber ở mỗi lần render và có thể tạm dừng ngay giữa cây, xử lý việc khẩn cấp rồi quay lại tiếp tục đúng vị trí đã dừng.',
    category: 'React & SSR',
    level: 'Senior',
    tags: ['concurrent React', 'fiber', 'React 18'],
    relatedTopicId: 'fiber-tree',
    relatedTopicLabel: 'React Fiber & Reconciliation',
  },
  {
    id: 25,
    question: 'Làm thế nào để tối ưu quá trình re-render trong React?',
    originalQuestion: 'How do you optimize the re-rendering process in React?',
    answer:
      'Trước hết là tránh việc render xảy ra khi không cần thiết: memoize component (bằng `React.memo`) để bỏ qua re-render nếu props đầu vào không thay đổi.\n\nKhi bắt buộc phải render, sử dụng `useMemo` và `useCallback` để ngăn các giá trị tính toán tốn kém và tham chiếu hàm bị khởi tạo lại trừ khi dependencies thay đổi. Quá trình re-render chậm sẽ thể hiện trực tiếp qua chỉ số INP (Interaction to Next Paint) kém — chỉ số Core Web Vital chịu ảnh hưởng nặng nhất từ việc re-render đắt đỏ.',
    category: 'React & SSR',
    level: 'Senior',
    tags: ['React', 'useMemo', 'useCallback', 'INP'],
    relatedTopicId: 'react-re-renders',
    relatedTopicLabel: 'React Re-render & Blast Radius',
  },
  {
    id: 26,
    question: 'Nêu 3 cách giúp các sibling components (component anh em cùng cấp) chia sẻ state với nhau?',
    originalQuestion: 'What are three ways sibling components can share state?',
    answer:
      '1. Đưa state lên component cha chung gần nhất (Lift state up) rồi truyền xuống qua props.\n2. Đặt state vào một React Context mà cả hai sibling đều tiêu thụ.\n3. Kết nối cả hai với một thư viện quản lý state bên ngoài như Redux, XState hoặc Zustand.',
    category: 'React & SSR',
    level: 'Mid',
    tags: ['React', 'context', 'state management'],
    relatedTopicId: 'state-management',
    relatedTopicLabel: 'State Architecture: Server vs Client State',
  },
  {
    id: 27,
    question: 'Những nhược điểm của Global State và React Context là gì?',
    originalQuestion: 'What are the disadvantages of global state and of React context?',
    answer:
      'Lạm dụng Global State sẽ kích hoạt re-render hàng loạt trên mọi component đang lắng nghe nó. Đồng thời, nó tạo ra sự phụ thuộc chéo (tight coupling): component mang theo các phụ thuộc ngầm, khiến chúng khó di chuyển tái sử dụng và khó viết unit test hơn vì mọi bài test đều phải mock toàn bộ store.\n\nReact Context cũng mắc lỗi tương tự: mọi thứ dần bị cột chặt vào context và mọi bài test đều phải bọc/mock Provider. Vì vậy, chỉ dùng vừa đủ khi thực sự cần và giữ phạm vi càng nhỏ càng tốt.',
    category: 'React & SSR',
    level: 'Senior',
    tags: ['global state', 'React context', 'coupling'],
    relatedTopicId: 'react-re-renders',
    relatedTopicLabel: 'React Re-render & Blast Radius',
  },
  {
    id: 28,
    question: 'Trong Server-Side Rendering (SSR), Hydration là gì?',
    originalQuestion: 'In server-side rendering, what is hydration?',
    answer:
      'Server gửi về HTML đã được render sẵn nên người dùng nhìn thấy giao diện ngay — nhưng chưa có gì tương tác được cho đến khi framework gắn Virtual DOM và các trình xử lý sự kiện (event handlers) vào đống HTML đó. Bước "gắn kết" đó gọi là Hydration; trong React, quá trình này bắt đầu từ `hydrateRoot`.\n\nTrước khi hydration hoàn tất, người dùng bấm nút sẽ không có phản hồi (gọi là khoảng thời gian click-rage window). Để tránh lỗi mismatch, HTML render từ server và client phải khớp hệt nhau: không đưa timestamp hay giá trị sinh ngẫu nhiên trực tiếp vào HTML phía server — hãy tạo chúng ở phía client bên trong `useEffect`.',
    category: 'React & SSR',
    level: 'Senior',
    tags: ['SSR', 'hydration', 'virtual DOM'],
    relatedTopicId: 'nextjs-rendering',
    relatedTopicLabel: 'SSR vs SSG vs ISR vs RSC',
  },
  {
    id: 29,
    question: 'Nêu 3 ưu điểm và 3 nhược điểm của Server-Side Rendering (SSR)?',
    originalQuestion: 'Name three advantages and three disadvantages of server-side rendering.',
    answer:
      'Ưu điểm: SEO tốt hơn hẳn vì bot tìm kiếm nhận được HTML dựng sẵn; hiệu năng web và tốc độ hiển thị đầu trang (FCP) tốt hơn vì người dùng thấy nội dung ngay lập tức.\n\nNhược điểm: độ phức tạp cài đặt cao, tạo sự phụ thuộc (coupling) giữa frontend và backend, lệ thuộc framework (framework lock-in — SSR hiện nay gần như đồng nghĩa với việc gắn vào hệ sinh thái như Next.js, vốn thay đổi breaking changes rất nhanh), và triển khai nặng nề hơn vì cần hạ tầng máy chủ compute chứ không chỉ static hosting đơn thuần.',
    category: 'React & SSR',
    level: 'Senior',
    tags: ['SSR', 'SEO', 'Next.js'],
    relatedTopicId: 'nextjs-rendering',
    relatedTopicLabel: 'SSR vs SSG vs ISR vs RSC',
  },
  {
    id: 30,
    question: 'Micro Frontends là gì và khi nào mô hình này thực sự hợp lý?',
    originalQuestion: 'What are micro frontends and when do they make sense?',
    answer:
      'Micro Frontends chia nhỏ một ứng dụng frontend nguyên khối (monolith) thành các ứng dụng triển khai độc lập — ví dụ Header, trang Sản phẩm, trang Thanh toán — được ghép nối lại bởi một ứng dụng vỏ (shell) chịu trách nhiệm xác thực và chia sẻ state chung.\n\nMô hình này giải quyết bài toán TỔ CHỨC ĐỘI NGŨ chứ không phải bài toán kỹ thuật: khi quy mô vượt qua khoảng 30 kỹ sư frontend, các team bắt đầu giẫm chân và chặn nhau trên cùng một quy trình deploy; việc tách nhỏ giúp họ phát hành tính năng song song.\n\nCái giá phải trả rất đắt: khó giữ đồng bộ giao diện giữa các app, chia sẻ state qua shell phức tạp và hệ thống tooling nặng nề — bạn đang tự phân tán hoá hệ thống của mình. Hầu hết công ty áp dụng nó quá sớm. Đừng dùng Micro Frontends chừng nào deployment pipeline chưa thực sự trở thành nút thắt cổ chai.',
    category: 'Kiến trúc & Deploy',
    level: 'Senior',
    tags: ['micro frontends', 'architecture', 'deployment'],
  },
];
