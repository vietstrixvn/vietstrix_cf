export type LocaleKey = 'vi' | 'en';

export const projectImagesBase =
  'https://hcm03.vstorage.vngcloud.vn/v1/AUTH_161cb0839cf746f991ab035d9a50a0b6/vietstrix-team/vietstrix/vietstrix/project/';

export type PackageId = 'landing-page' | 'brand-service' | 'redesign-build';

export const copy = {
  vi: {
    meta: {
      title: 'Thiết kế website theo yêu cầu cho thương hiệu & startup',
      description:
        'Vietstrix thiết kế UI/UX trên Figma và lập trình website theo yêu cầu bằng Next.js/React — tối ưu tốc độ, chuẩn SEO kỹ thuật, dễ tự quản trị và chuyển đổi khách hàng tốt hơn.',
      keywords: [
        'thiết kế website theo yêu cầu',
        'thiết kế web thương hiệu và dịch vụ',
        'thiết kế landing page chuyển đổi',
        'lập trình website nextjs chuẩn seo',
        'chuyển thiết kế figma sang nextjs',
        'chuyển giao diện ai sang website',
        'làm lại website tối ưu tốc độ',
        'vietstrix',
      ],
    },
    breadcrumbs: {
      home: 'Trang chủ',
      services: 'Dịch vụ',
      current: 'Thiết kế website theo yêu cầu',
    },
    hero: {
      eyebrow: 'Dịch vụ / Thiết kế website',
      headlineLine1: 'Thiết kế website',
      headlineHighlight: 'theo yêu cầu',
      headlineLine3: 'cho doanh nghiệp',
      intro:
        'Không dùng giao diện mẫu rập khuôn. Vietstrix nghiên cứu hành trình khách hàng, thiết kế UI/UX trên Figma và lập trình website tối ưu tốc độ, chuẩn SEO để biến lượt truy cập thành khách hàng tiềm năng.',
      primaryCta: 'Nhận báo giá & tư vấn',
      secondaryCta: 'Xem dự án đã làm',
      microTrust: [
        'Giao diện thiết kế riêng theo thương hiệu',
        'Hiển thị mượt trên điện thoại & máy tính',
        'Chuẩn SEO kỹ thuật & dễ cập nhật nội dung',
      ],
    },
    comparison: {
      tag: 'Why Custom',
      heading: 'Thiết kế riêng khác gì website dùng mẫu có sẵn?',
      intro:
        'Website mẫu giúp lên mạng nhanh lúc ban đầu, nhưng thường bộc lộ giới hạn khi bạn cần định vị thương hiệu, chạy quảng cáo chuyển đổi cao hoặc mở rộng cấu trúc trang.',
      templateTitle: 'Website dùng mẫu sẵn',
      templateBadge: 'Phổ thông',
      customTitle: 'Thiết kế riêng tại Vietstrix',
      customBadge: 'Đo ni đóng giày',
      rows: [
        {
          aspect: 'Giao diện & thương hiệu',
          template: 'Bố cục lặp lại với nhiều đối thủ, khó thể hiện bản sắc và câu chuyện riêng.',
          custom: 'Thiết kế UI/UX trên Figma bám sát nhận diện thương hiệu và hành trình ra quyết định của khách.',
        },
        {
          aspect: 'Tốc độ & Core Web Vitals',
          template: 'Thường nặng do gánh sẵn nhiều plugin, script và CSS không dùng tới.',
          custom: 'Code sạch theo từng component cần thiết, tối ưu hình ảnh, font và hiệu suất tải trang.',
        },
        {
          aspect: 'SEO kỹ thuật & Schema',
          template: 'Cấu trúc heading, URL đa ngôn ngữ và dữ liệu có cấu trúc dễ bị rối hoặc thiếu.',
          custom: 'Chuẩn hóa semantic HTML, metadata, sitemap, canonical và JSON-LD ngay từ kiến trúc gốc.',
        },
        {
          aspect: 'Chuyển đổi (CRO)',
          template: 'Đặt CTA theo mẫu chung, không đo lường cụ thể từng điểm rơi của khách hàng.',
          custom: 'Sắp xếp bằng chứng năng lực, bảng so sánh và form brief đúng điểm khách cần xác nhận.',
        },
        {
          aspect: 'Quyền sở hữu & mở rộng',
          template: 'Dễ lệ thuộc nền tảng hoặc theme bên thứ ba khi muốn thêm trang mới, đa ngôn ngữ hay form riêng.',
          custom: 'Sở hữu trọn vẹn mã nguồn, dễ dàng mở rộng thêm trang, song ngữ Anh–Việt, CMS hoặc kết nối webhook/form.',
        },
      ],
    },
    websiteTypes: {
      tag: 'Capabilities',
      heading: 'Các loại website Vietstrix triển khai',
      intro:
        'Mỗi mô hình cần một cấu trúc thông tin khác nhau. Chúng tôi tách rõ mục tiêu ngay từ buổi làm việc đầu tiên.',
      items: [
        {
          code: 'TYPE_01',
          title: 'Website giới thiệu dịch vụ & công ty',
          description:
            'Phù hợp cho startup, agency, studio hoặc doanh nghiệp vừa & nhỏ cần làm rõ năng lực, dự án đã làm và phễu nhận yêu cầu báo giá.',
          highlight: 'Tối ưu uy tín & lead chất lượng',
        },
        {
          code: 'TYPE_02',
          title: 'Landing page chuyển đổi / Chạy Ads',
          description:
            'Cấu trúc tập trung một mục tiêu: giữ chân người đọc trong 5 giây đầu, giải tỏa rào cản và thúc đẩy điền form hoặc đặt lịch tư vấn.',
          highlight: 'Tốc độ tải nhanh & gắn tracking GA4/GTM',
        },
        {
          code: 'TYPE_03',
          title: 'Website thương hiệu & Portfolio',
          description:
            'Nhấn mạnh nghệ thuật trình bày, câu chuyện thương hiệu, hình ảnh/video và chuyển động tinh tế trên mọi kích thước màn hình.',
          highlight: 'Layout biên tập riêng theo từng dự án',
        },
        {
          code: 'TYPE_04',
          title: 'Chuyển thiết kế Figma / AI thành Web thật',
          description:
            'Bạn đã có sẵn bản thiết kế Figma hoặc giao diện tạo từ AI (v0, Lovable, Framer…) và cần lập trình thành website Next.js chạy thật, mượt và chuẩn SEO.',
          highlight: 'Code chuẩn responsive & tối ưu hiệu năng',
        },
        {
          code: 'TYPE_05',
          title: 'Redesign & Nâng cấp website cũ',
          description:
            'Giữ nguyên các URL SEO có giá trị, thiết kế lại giao diện hiện đại, tăng tốc độ tải trang và sửa các điểm khách hàng đang khó thao tác.',
          highlight: 'Không làm rớt thứ hạng SEO hiện hữu',
        },
      ],
    },
    deliverables: {
      tag: 'Deliverables',
      heading: 'Hạng mục bàn giao thực tế khi hoàn thiện',
      intro:
        'Mọi dự án đều được nghiệm thu minh bạch theo danh sách bàn giao cụ thể — không mập mờ phạm vi.',
      cards: [
        {
          key: 'figma',
          title: 'File thiết kế Figma hoàn chỉnh',
          description: 'Phác thảo wireframe, thiết kế hệ thống màu/chữ, component và bản xem trước cho cả Desktop lẫn Mobile.',
          bullets: ['Design system & component tái sử dụng', 'Responsive breakpoint rõ ràng', 'Chốt UI trước khi viết code'],
        },
        {
          key: 'performance',
          title: 'Mã nguồn chuẩn hiệu năng & Responsive',
          description: 'Lập trình bằng Next.js / React / Tailwind hiện đại, tối ưu tải ảnh, animation mượt và thân thiện màn hình cảm ứng.',
          bullets: ['Tối ưu Core Web Vitals (LCP, CLS, INP)', 'Hỗ trợ đa ngôn ngữ EN/VI nếu cần', 'Sạch sẽ, dễ bảo trì và mở rộng'],
        },
        {
          key: 'seo',
          title: 'Nền tảng Technical SEO & Đo lường',
          description: 'Cài đặt sẵn hạ tầng để Google hiểu đúng dịch vụ và đo được hiệu quả chuyển đổi ngay từ ngày ra mắt.',
          bullets: ['Metadata, OpenGraph, Sitemap & Canonical', 'Schema JSON-LD (Service, FAQ, Breadcrumb)', 'Gắn GA4 / GTM & sự kiện gửi form'],
        },
        {
          key: 'handover',
          title: 'CMS tự quản trị & Hỗ trợ sau ra mắt',
          description: 'Chủ động đăng bài viết, dự án, cập nhật nội dung dễ dàng mà không phải phụ thuộc vào lập trình viên mỗi lần sửa chữ.',
          bullets: ['Trang quản trị nội dung trực quan', 'Tài liệu hướng dẫn & buổi bàn giao online', 'Hỗ trợ kỹ thuật & vá lỗi sau go-live'],
        },
      ],
      visualLabels: {
        cwvTitle: 'Mục tiêu kiểm thử trước khi bàn giao',
        cwvMetrics: [
          { label: 'Performance', score: '95+' },
          { label: 'SEO Technical', score: '100' },
          { label: 'Accessibility', score: '95+' },
        ],
        flowSteps: ['Figma UI', 'Next.js Code', 'SEO & GTM', 'Handover'],
      },
    },
    projects: {
      tag: 'Selected Work',
      heading: 'Dự án đã triển khai',
      intro:
        'Một số website Vietstrix thiết kế và lập trình trọn gói — từ kể chuyện thương hiệu đến hệ thống giới thiệu dịch vụ.',
      viewAll: 'Xem tất cả dự án',
      viewCaseStudy: 'Xem case study',
      items: [
        {
          name: 'Cơm Lành',
          slug: 'case-study-website-com-lanh',
          image: 'Frame_29031_1780624464.png',
          alt: 'Giao diện website thương hiệu Cơm Lành do Vietstrix thiết kế và lập trình',
          industry: 'F&B / Thương hiệu nông sản',
          tags: ['Brand Story', 'UI/UX Design', 'Responsive Web'],
          description:
            'Cơm Lành kết hợp hình ảnh lúa quê với bảng màu trẻ trung để kể câu chuyện thương hiệu rõ nét và tăng độ nhận diện trên di động.',
          outcome: 'Truyền tải trọn vẹn câu chuyện sản phẩm & điều hướng tìm hiểu mạch lạc.',
          locale: undefined,
          langBadge: undefined,
        },
        {
          name: 'Keng Vietnam',
          slug: 'case-study-phat-trien-nen-tang-web-keng-vietnam',
          image: 'Keng_Vietnam_branding_web_app_2K_20261025131259_1792908824.jpg',
          alt: 'Giao diện nền tảng web giới thiệu dịch vụ và chiến dịch của Keng Vietnam',
          industry: 'Marketing Agency / Production',
          tags: ['Web Platform', 'Video Showcase', 'Lead Capture'],
          description:
            'Keng Vietnam giới thiệu năng lực marketing và các chiến dịch đã thực hiện thông qua bố cục hình ảnh, video sắc nét và luồng liên hệ trực diện.',
          outcome: 'Trình bày portfolio đa phương tiện mượt mà, tối ưu trải nghiệm xem dự án.',
          locale: 'vi' as const,
          langBadge: undefined,
        },
      ],
    },
    packages: {
      tag: 'Scope Tiers',
      heading: 'Phạm vi triển khai tham khảo',
      intro:
        'Chi phí chính xác phụ thuộc vào số lượng mẫu giao diện, nội dung và mức độ hiệu ứng. Ba khung phạm vi dưới đây giúp bạn ước lượng nhanh trước khi gửi yêu cầu.',
      cta: 'Chọn khung này & nhận báo giá',
      items: [
        {
          id: 'landing-page' as PackageId,
          name: 'Landing Page chuyển đổi',
          badge: 'Gọn nhanh',
          highlighted: false,
          timeline: '1 – 2 tuần',
          audience: 'Phù hợp ra mắt sản phẩm mới, chạy quảng cáo hoặc giới thiệu một dịch vụ / thương hiệu cá nhân trọng tâm.',
          includes: [
            'Thiết kế UI/UX độc quyền 1 trang dài (Desktop & Mobile)',
            'Tối ưu bố cục nội dung & điểm chạm kêu gọi hành động (CTA)',
            'Lập trình Next.js tải nhanh, Responsive & Form nhận báo giá',
            'Cài đặt GA4 / GTM đo lường lượt bấm & gửi form',
          ],
        },
        {
          id: 'brand-service' as PackageId,
          name: 'Website Thương hiệu & Dịch vụ',
          badge: 'Phổ biến nhất',
          highlighted: true,
          timeline: '3 – 5 tuần',
          audience: 'Phù hợp startup, studio, agency hoặc doanh nghiệp vừa & nhỏ cần website bài bản để tạo uy tín và nhận khách.',
          includes: [
            'Hệ thống 5–10+ mẫu trang (Trang chủ, Giới thiệu, Dịch vụ, Dự án, Blog, Liên hệ)',
            'Thiết kế Figma đồng bộ nhận diện & dễ mở rộng về sau',
            'Trang quản trị nội dung (CMS) tự đăng bài viết & case study',
            'Chuẩn SEO kỹ thuật, Schema JSON-LD & hỗ trợ song ngữ EN/VI',
          ],
        },
        {
          id: 'redesign-build' as PackageId,
          name: 'Redesign & Figma / AI sang Web',
          badge: 'Nâng cấp • Build',
          highlighted: false,
          timeline: '2 – 4 tuần',
          audience: 'Phù hợp khi bạn cần làm mới web cũ chậm/lỗi thời hoặc đã có file Figma / bản dựng AI muốn code chạy thật.',
          includes: [
            'Chuyển giao diện Figma hoặc bản dựng AI thành code Next.js sạch',
            'Giữ nguyên URL giá trị & cấu trúc redirect 301 khi làm lại web cũ',
            'Tối ưu hình ảnh, Core Web Vitals & khắc phục lỗi hiển thị mobile',
            'Bàn giao toàn bộ mã nguồn, hướng dẫn cập nhật & triển khai',
          ],
        },
      ],
    },
    process: {
      tag: 'Workflow',
      heading: 'Quy trình làm việc',
      steps: [
        {
          step: '01',
          title: 'Khám phá & Định hình',
          body: 'Tụi mình bắt đầu bằng việc thấu hiểu vấn đề, người dùng và mục tiêu cốt lõi của bạn.',
        },
        {
          step: '02',
          title: 'Thiết kế & Tinh chỉnh',
          body: 'Khi mọi thứ đã rõ ràng, tụi mình xây dựng khung chiến lược từ cấu trúc website, luồng người dùng đến giao diện UI/UX.',
        },
        {
          step: '03',
          title: 'Kiểm thử & Triển khai',
          body: 'Sau khi hoàn thiện thiết kế tổng thể, sản phẩm được lập trình, tinh chỉnh và kiểm thử kỹ lưỡng trên nhiều thiết bị.',
        },
        {
          step: '04',
          title: 'Bàn giao & Đồng hành',
          body: 'Chuẩn bị đầy đủ tài nguyên sẵn sàng vận hành, bàn giao mã nguồn/tài liệu hướng dẫn và hỗ trợ sau ra mắt.',
        },
      ],
    },
    testimonials: {
      tag: 'Client Feedback',
      heading: 'Khách hàng nói gì sau khi vận hành',
      intro: 'Phản hồi thực tế từ các đối tác và đội ngũ đã triển khai sản phẩm số cùng Vietstrix.',
      beforeLabel: 'Trước khi làm lại',
      afterLabel: 'Sau khi triển khai',
    },
    faq: {
      tag: 'FAQ',
      heading: 'Câu hỏi thường gặp về chi phí, tiến độ & bàn giao',
      intro: 'Những vấn đề thường cần làm rõ trước khi bắt đầu dự án.',
      items: [
        [
          'Chi phí thiết kế website phụ thuộc vào đâu?',
          'Số lượng mẫu giao diện khác nhau, khối lượng nội dung cần biên tập/chuyển đổi, mức độ hiệu ứng chuyển động và các phần đi kèm (CMS, đa ngôn ngữ, form báo giá) đều ảnh hưởng đến báo giá. Ví dụ, 20 bài viết dùng chung một mẫu sẽ cần ít công thiết kế hơn 20 trang có bố cục riêng.',
        ],
        [
          'Thời gian hoàn thiện một website mất bao lâu?',
          'Một landing page gọn thường mất khoảng 1–2 tuần. Dự án redesign hoặc chuyển từ file Figma/AI sang web mất khoảng 2–4 tuần. Website thương hiệu & dịch vụ đầy đủ các trang dự án, blog và CMS mất khoảng 3–5 tuần tùy tốc độ phản hồi nội dung giữa hai bên.',
        ],
        [
          'Sau khi ra mắt, ai sẽ cập nhật nội dung website?',
          'Nếu bạn muốn tự đăng bài viết, thêm dự án hoặc chỉnh sửa nội dung dịch vụ, Vietstrix sẽ tích hợp trang quản trị (CMS) kèm tài liệu và buổi hướng dẫn sử dụng. Nếu cần Vietstrix bảo trì định kỳ, hai bên sẽ thống nhất đầu mối, thời gian phản hồi và chi phí trước khi triển khai.',
        ],
        [
          'Tôi có được bàn giao toàn bộ source code và quyền sở hữu không?',
          'Có. Khi hoàn tất nghiệm thu và thanh toán, bạn nhận 100% quyền sở hữu mã nguồn (repository), file thiết kế Figma, tài khoản quản trị tên miền/hosting và tài liệu kỹ thuật — không bị khóa vào nền tảng trung gian.',
        ],
        [
          'Website có chuẩn SEO và hiển thị tốt trên điện thoại không?',
          'Thiết kế cho điện thoại (Mobile-first) và chuẩn SEO kỹ thuật là tiêu chuẩn mặc định, không phải gói cộng thêm. Mọi trang đều được tối ưu cấu trúc heading, tốc độ tải ảnh, thẻ meta, sitemap, canonical và dữ liệu có cấu trúc JSON-LD.',
        ],
        [
          'Có thể làm lại (redesign) website hiện tại mà không mất thứ hạng SEO không?',
          'Có. Hãy gửi đường dẫn website hiện tại, các trang có lưu lượng tốt cần giữ và những thao tác khách hàng đang gặp khó khăn. Chúng tôi sẽ lập bảng ánh xạ URL (redirect 301 nếu thay đổi đường dẫn) để giữ trọn giá trị SEO cũ.',
        ],
        [
          'Tiến độ thanh toán và chính sách hỗ trợ sau bàn giao thế nào?',
          'Thông thường thanh toán được chia theo các mốc rõ ràng: đặt cọc khởi động, duyệt giao diện Figma, và nghiệm thu bàn giao go-live. Sau khi ra mắt, Vietstrix bảo hành kỹ thuật để xử lý lỗi phát sinh theo thỏa thuận phạm vi giữa hai bên.',
        ],
      ],
    },
    quote: {
      tag: 'Get A Quote',
      heading: 'Bạn cần website làm được gì?',
      intro:
        'Chia sẻ ngắn gọn loại website, mục tiêu và thời điểm dự kiến ra mắt. Vietstrix sẽ xem qua và gửi lại đề xuất cấu trúc cùng ước tính chi phí sớm nhất có thể.',
      checklistTitle: 'Để ước tính chính xác nhất, bạn có thể nêu thêm:',
      checklist: [
        'Website mới hoàn toàn, làm lại từ trang cũ (kèm link) hay đã có sẵn file Figma / bản dựng AI',
        'Các phần cần có: tự đăng bài viết/dự án (CMS), song ngữ Anh–Việt, form báo giá chi tiết...',
        'Thời gian mong muốn ra mắt hoặc chiến dịch sắp chạy',
      ],
      directTitle: 'Hoặc trao đổi trực tiếp',
      emailLabel: 'Email',
      phoneLabel: 'Hotline / Zalo',
      fullContactLink: 'Xem trang liên hệ đầy đủ',
      form: {
        title: 'Gửi yêu cầu báo giá nhanh',
        subtitle: 'Không ràng buộc • Trao đổi trực tiếp cùng đội ngũ thực hiện',
        nameLabel: 'Họ và tên *',
        namePlaceholder: 'Nguyễn Văn A',
        emailLabel: 'Email liên hệ *',
        emailPlaceholder: 'ten@domain.com',
        phoneLabel: 'Số điện thoại / Zalo *',
        phonePlaceholder: '09xx xxx xxx',
        messageLabel: 'Mô tả ngắn nhu cầu của bạn *',
        messagePlaceholder: 'Ví dụ: Mình cần làm website giới thiệu dịch vụ song ngữ Anh - Việt, có mục dự án đã làm và form nhận báo giá...',
        submit: 'Gửi yêu cầu báo giá',
        submitting: 'Đang gửi yêu cầu…',
        captchaMissing: 'Vui lòng xác nhận "Tôi không phải người máy" trước khi gửi.',
        unavailablePrefix: 'Biểu mẫu trực tuyến hiện đang bảo trì. Vui lòng gửi yêu cầu trực tiếp qua ',
        successTitle: 'Đã nhận yêu cầu báo giá của bạn!',
        successBody: 'Cảm ơn bạn đã liên hệ Vietstrix. Đội ngũ sẽ xem xét yêu cầu và phản hồi lại bạn sớm nhất có thể.',
        sendAnother: 'Gửi thêm yêu cầu khác',
        errorFallback: 'Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc gửi email đến contact@vietstrix.com.',
      },
    },
  },
  en: {
    meta: {
      title: 'Custom website design for brands & growing teams',
      description:
        'Vietstrix designs custom UI/UX in Figma and builds fast, SEO-ready websites with Next.js and React — tailored to how your customers evaluate services and request a quote.',
      keywords: [
        'custom website design',
        'bespoke web design team',
        'custom nextjs website development',
        'brand and service website design',
        'high converting landing page design',
        'figma to nextjs development',
        'ai design to production website',
        'vietstrix',
      ],
    },
    breadcrumbs: {
      home: 'Home',
      services: 'Services',
      current: 'Custom website design',
    },
    hero: {
      eyebrow: 'Services / Custom website design',
      headlineLine1: 'Custom',
      headlineHighlight: 'website design',
      headlineLine3: 'for businesses',
      intro:
        'No cookie-cutter templates. Vietstrix maps your customer journey, crafts bespoke UI/UX in Figma and engineers fast, SEO-ready websites built to turn visitors into qualified leads.',
      primaryCta: 'Request a quote',
      secondaryCta: 'View selected work',
      microTrust: [
        'Custom interface tailored to your brand',
        'Responsive across mobile & desktop',
        'Technical SEO & easy content updates',
      ],
    },
    comparison: {
      tag: 'Why Custom',
      heading: 'Custom website design vs. pre-built templates',
      intro:
        'Off-the-shelf themes get a page online quickly, but often hit a wall when you need distinct positioning, paid-ad conversion speed, or cleaner page architecture.',
      templateTitle: 'Pre-built template sites',
      templateBadge: 'Generic',
      customTitle: 'Custom-built with Vietstrix',
      customBadge: 'Tailored',
      rows: [
        {
          aspect: 'Brand & Visual Identity',
          template: 'Shared layouts that look like competitors and constrain how you tell your story.',
          custom: 'Original Figma UI/UX shaped around your brand voice and buyer decision process.',
        },
        {
          aspect: 'Speed & Core Web Vitals',
          template: 'Bloated with unused theme scripts, heavy builders and third-party plugins.',
          custom: 'Lean component architecture with optimized images, fonts and predictable performance.',
        },
        {
          aspect: 'Technical SEO & Schema',
          template: 'Fragile heading hierarchy, messy multilingual URLs and missing structured data.',
          custom: 'Clean semantic HTML, metadata, sitemap, canonicals and JSON-LD built in from day one.',
        },
        {
          aspect: 'Lead Conversion',
          template: 'Generic section order with little alignment to what buyers need to verify first.',
          custom: 'Strategic placement of proof, scope clarity and friction-free quote capture.',
        },
        {
          aspect: 'Ownership & Scalability',
          template: 'Theme/plugin lock-in makes adding custom pages, locales or lead workflows brittle.',
          custom: 'Full code ownership — easy to expand with new sections, EN/VI localization, CMS or webhooks.',
        },
      ],
    },
    websiteTypes: {
      tag: 'Capabilities',
      heading: 'Types of websites we design & build',
      intro:
        'Different goals require different information architecture. We define the right structure from our very first call.',
      items: [
        {
          code: 'TYPE_01',
          title: 'Service & Company Websites',
          description:
            'Built for startups, studios, agencies and growing businesses that need to showcase capabilities, case studies and capture quote inquiries clearly.',
          highlight: 'Built for trust & qualified leads',
        },
        {
          code: 'TYPE_02',
          title: 'High-Converting Landing Pages',
          description:
            'Focused single-goal pages engineered to hook visitors in the first 5 seconds, answer objections and drive inquiries or bookings.',
          highlight: 'Ad-ready speed & GA4/GTM tracking',
        },
        {
          code: 'TYPE_03',
          title: 'Brand & Portfolio Websites',
          description:
            'Editorial layouts, purposeful motion and rich photography/video storytelling crafted for both desktop and mobile screens.',
          highlight: 'Distinct art direction per project',
        },
        {
          code: 'TYPE_04',
          title: 'Figma / AI Design to Production Web',
          description:
            'Already have a Figma file or an AI prototype (v0, Lovable, Framer…) that needs clean engineering? We turn it into a fast, SEO-ready Next.js site.',
          highlight: 'Pixel-accurate responsive Next.js code',
        },
        {
          code: 'TYPE_05',
          title: 'Website Redesign & Speed Upgrade',
          description:
            'Modernize outdated visuals, boost page speed and fix UX friction while preserving existing SEO rankings and valuable URLs.',
          highlight: 'Zero-drop URL & redirect planning',
        },
      ],
    },
    deliverables: {
      tag: 'Deliverables',
      heading: 'What you actually receive at handover',
      intro:
        'Every engagement ships against a concrete deliverable checklist — no ambiguity around what is included.',
      cards: [
        {
          key: 'figma',
          title: 'Complete Figma Design System',
          description: 'Wireframes, typography/color tokens, reusable components and responsive screens for both Desktop and Mobile.',
          bullets: ['Reusable UI components & states', 'Clear Desktop & Mobile breakpoints', 'Design approval before development'],
        },
        {
          key: 'performance',
          title: 'Performance-First Production Code',
          description: 'Built with Next.js, React and Tailwind CSS — optimized images, smooth accessible motion and clean maintainability.',
          bullets: ['Core Web Vitals tuned (LCP, CLS, INP)', 'Multilingual EN/VI routing ready', 'Modular, well-typed codebase'],
        },
        {
          key: 'seo',
          title: 'Technical SEO & Analytics Setup',
          description: 'Search-engine ready from launch day so you can rank key pages and measure real lead conversions.',
          bullets: ['Metadata, OpenGraph, Sitemap & Canonicals', 'JSON-LD Schema (Service, FAQ, Breadcrumb)', 'GA4 / GTM & lead event tracking'],
        },
        {
          key: 'handover',
          title: 'CMS Editor & Post-Launch Support',
          description: 'Empower your team to publish articles, projects and updates independently without waiting on a developer for copy edits.',
          bullets: ['Intuitive content management workflow', 'Handover documentation & walkthrough', 'Post-launch warranty & support contact'],
        },
      ],
      visualLabels: {
        cwvTitle: 'Pre-handover quality targets',
        cwvMetrics: [
          { label: 'Performance', score: '95+' },
          { label: 'SEO Technical', score: '100' },
          { label: 'Accessibility', score: '95+' },
        ],
        flowSteps: ['Figma UI', 'Next.js Code', 'SEO & GTM', 'Handover'],
      },
    },
    projects: {
      tag: 'Selected Work',
      heading: 'Selected projects',
      intro:
        'Real websites designed and engineered end-to-end by Vietstrix — from brand storytelling to service platforms.',
      viewAll: 'View all projects',
      viewCaseStudy: 'Read case study',
      items: [
        {
          name: 'Cơm Lành',
          slug: 'case-study-website-com-lanh-en',
          image: 'Frame_29031_1780624464.png',
          alt: 'Cơm Lành brand website interface designed and built by Vietstrix',
          industry: 'F&B / Agricultural Brand',
          tags: ['Brand Story', 'UI/UX Design', 'Responsive Web'],
          description:
            'Cơm Lành pairs rice field imagery with a bright palette to tell the story behind the brand and guide mobile visitors effortlessly.',
          outcome: 'Cohesive brand narrative with clear product discovery and navigation.',
          locale: undefined,
          langBadge: undefined,
        },
        {
          name: 'Keng Vietnam',
          slug: 'case-study-phat-trien-nen-tang-web-keng-vietnam',
          image: 'Keng_Vietnam_branding_web_app_2K_20261025131259_1792908824.jpg',
          alt: 'Keng Vietnam marketing agency web platform showcasing campaigns and video work',
          industry: 'Marketing Agency / Production',
          tags: ['Web Platform', 'Video Showcase', 'Lead Capture'],
          description:
            'Keng Vietnam uses photography and video to showcase its marketing services and campaigns with crisp editorial pacing.',
          outcome: 'High-impact media portfolio built for fast browsing and client inquiries.',
          locale: 'vi' as const,
          langBadge: 'Case study in Vietnamese',
        },
      ],
    },
    packages: {
      tag: 'Scope Tiers',
      heading: 'Typical project scopes & timelines',
      intro:
        'Final pricing depends on distinct page templates, content scope and motion complexity. These three tiers help you benchmark scope before sending a brief.',
      cta: 'Select & request estimate',
      items: [
        {
          id: 'landing-page' as PackageId,
          name: 'Conversion Landing Page',
          badge: 'Fast launch',
          highlighted: false,
          timeline: '1 – 2 weeks',
          audience: 'Ideal for product launches, paid ad campaigns or a focused service / personal brand showcase.',
          includes: [
            'Bespoke multi-section UI/UX in Figma (Desktop & Mobile)',
            'Conversion-focused messaging & CTA flow',
            'Fast Next.js build, responsive polish & quote form',
            'GA4 / GTM conversion tracking setup',
          ],
        },
        {
          id: 'brand-service' as PackageId,
          name: 'Brand & Service Website',
          badge: 'Most popular',
          highlighted: true,
          timeline: '3 – 5 weeks',
          audience: 'Ideal for startups, studios, agencies and growing brands needing credibility and steady organic leads.',
          includes: [
            '5–10+ page templates (Home, About, Services, Projects, Blog, Contact)',
            'Figma design system aligned with your brand identity',
            'Content management system (CMS) for articles & case studies',
            'Technical SEO, JSON-LD Schema & optional bilingual EN/VI support',
          ],
        },
        {
          id: 'redesign-build' as PackageId,
          name: 'Redesign & Figma / AI-to-Web',
          badge: 'Revamp • Build',
          highlighted: false,
          timeline: '2 – 4 weeks',
          audience: 'Ideal when revamping a slow legacy site or turning an existing Figma / AI prototype into production code.',
          includes: [
            'Convert Figma or AI designs into clean, responsive Next.js code',
            'Preserve search equity with URL mapping & 301 redirects on redesigns',
            'Core Web Vitals speed tuning & mobile UX fixes',
            'Full source code handover, docs & deployment support',
          ],
        },
      ],
    },
    process: {
      tag: 'Workflow',
      heading: 'How we work',
      steps: [
        {
          step: '01',
          title: 'Discover & Define',
          body: 'We begin by understanding the problem, target audience, and your core goals.',
        },
        {
          step: '02',
          title: 'Design & Refine',
          body: 'Once everything is clear, we build the structure, user flows, and responsive UI/UX layouts.',
        },
        {
          step: '03',
          title: 'Test & Deploy',
          body: 'After finalizing the overall design, we engineer, refine, and thoroughly test to deliver a complete website.',
        },
        {
          step: '04',
          title: 'Handover & Support',
          body: 'We prepare all launch resources, deliver clean handover files, and support ongoing operations.',
        },
      ],
    },
    testimonials: {
      tag: 'Client Feedback',
      heading: 'What partners say after launch',
      intro: 'Feedback from founders and teams who partnered with Vietstrix to build and scale their web presence.',
      beforeLabel: 'Before',
      afterLabel: 'After',
    },
    faq: {
      tag: 'FAQ',
      heading: 'Pricing, timeline & handover questions',
      intro: 'Clear answers to the practical questions asked before kicking off.',
      items: [
        [
          'What affects the price?',
          'The estimate depends on distinct layouts, content migration, animations and extras like CMS, bilingual routing or custom quote forms. For example, 20 articles sharing one template take less design work than 20 individually designed pages.',
        ],
        [
          'How long does a custom website take?',
          'A focused landing page typically takes 1–2 weeks. A website redesign or Figma/AI-to-Web build runs 2–4 weeks. A full brand and service website with projects, blog and CMS takes 3–5 weeks depending on content and feedback speed.',
        ],
        [
          'Who updates the site after launch?',
          'If you want to publish articles, add case studies or update service copy yourself, we include a CMS editor and walkthrough training. For ongoing maintenance by Vietstrix, we agree on a support contact, response window and fees before work begins.',
        ],
        [
          'Do we receive full source code and ownership?',
          'Yes. Upon project completion, you receive full ownership of the code repository, Figma design files, domain/hosting credentials and handover documentation — with zero proprietary lock-in.',
        ],
        [
          'Is the website mobile-friendly and SEO-ready?',
          'Yes — mobile responsiveness and technical SEO are built in by default. Every page ships with clean heading hierarchy, optimized media, metadata, sitemap, canonicals and JSON-LD structured data.',
        ],
        [
          'Can you redesign our current site without hurting SEO?',
          'Yes. Share your current URL, high-performing pages to keep, and any UX friction points. We map old URLs with 301 redirects where needed so your existing search equity carries over safely.',
        ],
        [
          'How do payment milestones and post-launch support work?',
          'Payments are split across clear milestones: kickoff deposit, Figma design approval, and final launch handover. Every project includes a post-launch warranty window as agreed in our scope to resolve any technical issues.',
        ],
      ],
    },
    quote: {
      tag: 'Get A Quote',
      heading: 'What should your website do?',
      intro:
        'Share your website type, must-have features and target launch window. Vietstrix will review your brief and reply with a proposed structure and cost estimate as soon as possible.',
      checklistTitle: 'Helpful details to include:',
      checklist: [
        'Whether this is a new build, redesign (share URL) or an existing Figma / AI prototype to code',
        'Key features needed: CMS for articles/projects, bilingual EN/VI or custom lead forms',
        'Target launch date or upcoming marketing campaign',
      ],
      directTitle: 'Prefer to reach out directly?',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp / Zalo',
      fullContactLink: 'Go to full contact page',
      form: {
        title: 'Quick project quote request',
        subtitle: 'No commitment • Talk directly with the builders',
        nameLabel: 'Full name *',
        namePlaceholder: 'Alex Nguyen',
        emailLabel: 'Contact email *',
        emailPlaceholder: 'you@domain.com',
        phoneLabel: 'Phone / WhatsApp / Zalo *',
        phonePlaceholder: '+84 377 783 437',
        messageLabel: 'Project brief *',
        messagePlaceholder: 'Example: We need a bilingual service website showcasing our projects, blog and an inquiry form...',
        submit: 'Send quote request',
        submitting: 'Sending request…',
        captchaMissing: 'Please complete the "I am not a robot" verification first.',
        unavailablePrefix: 'Online form submission is currently unavailable. Please email your brief directly to ',
        successTitle: 'Quote request received!',
        successBody: 'Thanks for reaching out to Vietstrix. Our team will review your brief and get back to you shortly.',
        sendAnother: 'Send another request',
        errorFallback: 'Could not submit your request right now. Please try again or email contact@vietstrix.com.',
      },
    },
  },
} as const;
