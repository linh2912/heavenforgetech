// ===== HeavenForge Tech — i18n (VI/EN) =====

const TRANSLATIONS = {
  // ===== SHARED (nav, footer) =====
  'nav.home': { vi: 'Trang chủ', en: 'Home' },
  'nav.products': { vi: 'Sản phẩm', en: 'Products' },
  'nav.products.about': { vi: 'Giới thiệu', en: 'About' },
  'nav.products.usage': { vi: 'Cách sử dụng', en: 'Usage' },
  'nav.guide': { vi: 'Hướng dẫn', en: 'Guide' },
  'nav.contact': { vi: 'Liên hệ', en: 'Contact' },
  'footer.links': { vi: 'Liên kết', en: 'Links' },
  'footer.about': { vi: 'Giới thiệu', en: 'About' },
  'footer.services-title': { vi: 'Dịch vụ', en: 'Services' },
  'footer.dev': { vi: 'Phát triển phần mềm', en: 'Software Development' },
  'footer.erp': { vi: 'Giải pháp ERP', en: 'ERP Solutions' },
  'footer.digital': { vi: 'Chuyển đổi số', en: 'Digital Transformation' },

  // ===== INDEX PAGE =====
  'hero.desc': {
    vi: 'HeavenForge Tech chuyên phát triển phần mềm doanh nghiệp và tư vấn chuyển đổi số. Sản phẩm chủ lực ForgeCore giúp doanh nghiệp quản lý trọn vẹn kho hàng, sơ đồ kho 2D/3D, sản xuất, bán hàng, báo cáo và trợ lý AI.',
    en: 'HeavenForge Tech specializes in enterprise software development and digital transformation. Our flagship product, ForgeCore, unifies warehouse management, 2D/3D rack layouts, production, sales, reporting, and an AI work assistant.'
  },
  'hero.btn.services': { vi: 'Khám phá dịch vụ', en: 'Explore Services' },
  'hero.btn.contact': { vi: 'Liên hệ ngay', en: 'Contact Us' },

  'about.label': { vi: 'VỀ CHÚNG TÔI', en: 'ABOUT US' },
  'about.title': { vi: 'Rèn Giũa Công Nghệ,<br>Kiến Tạo Tương Lai', en: 'Forging Technology,<br>Building the Future' },
  'about.mission': { vi: 'Sứ Mệnh', en: 'Mission' },
  'about.mission.desc': {
    vi: 'Mang đến các giải pháp phần mềm chất lượng cao, giúp doanh nghiệp tối ưu vận hành và tăng trưởng bền vững thông qua công nghệ hiện đại.',
    en: 'Delivering high-quality software solutions to help businesses optimize operations and achieve sustainable growth through modern technology.'
  },
  'about.vision': { vi: 'Tầm Nhìn', en: 'Vision' },
  'about.vision.desc': {
    vi: 'Trở thành đối tác công nghệ tin cậy hàng đầu, tiên phong áp dụng những xu hướng mới nhất để tạo ra giá trị đột phá cho khách hàng.',
    en: 'Becoming a leading trusted technology partner, pioneering the latest trends to create breakthrough value for customers.'
  },
  'about.values': { vi: 'Giá Trị Cốt Lõi', en: 'Core Values' },
  'about.values.desc': {
    vi: 'Chất lượng — Sáng tạo — Cam kết. Mọi sản phẩm đều được xây dựng với tiêu chuẩn cao nhất, đặt lợi ích khách hàng làm trung tâm.',
    en: 'Quality — Innovation — Commitment. Every product is built to the highest standards, putting customer value at the center.'
  },

  'services.label': { vi: 'DỊCH VỤ', en: 'SERVICES' },
  'services.title': { vi: 'Nghiệp Vụ Của Chúng Tôi', en: 'Our Services' },
  'services.sub': {
    vi: 'Chúng tôi cung cấp các giải pháp công nghệ đa dạng, phù hợp với mọi quy mô doanh nghiệp.',
    en: 'We provide diverse technology solutions suitable for businesses of all sizes.'
  },
  'services.dev.title': { vi: 'Phát Triển Phần Mềm', en: 'Software Development' },
  'services.dev.desc': {
    vi: 'Thiết kế và phát triển ứng dụng Web, Mobile, Desktop theo yêu cầu. Sử dụng công nghệ hiện đại, kiến trúc linh hoạt và khả năng mở rộng cao.',
    en: 'Design and develop Web, Mobile, Desktop applications on demand. Using modern technology, flexible architecture and high scalability.'
  },
  'services.erp.title': { vi: 'Giải Pháp ERP — ForgeCore', en: 'ERP Solution — ForgeCore' },
  'services.erp.desc': {
    vi: 'Hệ thống <strong>ForgeCore</strong> quản lý đồng bộ kho hàng, luân chuyển nhiều chi nhánh, sản xuất, đơn hàng, hóa đơn và báo cáo — kèm trợ lý AI hỗ trợ công việc hằng ngày.',
    en: 'The <strong>ForgeCore</strong> platform unifies warehouse operations, multi-site distribution, production, orders, invoices, and reports — with a built-in AI work assistant.'
  },
  'services.erp.1': { vi: 'Quản lý Kho, Lô hàng & Sơ đồ 2D/3D', en: 'Warehouse, Batches & 2D/3D Layout' },
  'services.erp.2': { vi: 'Sản xuất, Đơn hàng, Hóa đơn & Khách hàng', en: 'Production, Orders, Invoices & Customers' },
  'services.erp.3': { vi: 'Phân quyền chi tiết & Bảo mật dữ liệu', en: 'Role-Based Access & Data Security' },
  'services.erp.4': { vi: 'Báo cáo trực quan, Xuất Excel / PDF & AI', en: 'Visual Reports, Excel / PDF & AI Assistant' },
  'services.digi.title': { vi: 'Tư Vấn Chuyển Đổi Số', en: 'Digital Transformation Consulting' },
  'services.digi.desc': {
    vi: 'Đánh giá hiện trạng, xây dựng lộ trình và triển khai chuyển đổi số toàn diện giúp doanh nghiệp nâng cao năng lực cạnh tranh.',
    en: 'Assess current state, build roadmaps and implement comprehensive digital transformation to enhance business competitiveness.'
  },
  'services.digi.1': { vi: 'Đánh giá & Tư vấn chiến lược', en: 'Assessment & Strategic Consulting' },
  'services.digi.2': { vi: 'Số hóa quy trình nghiệp vụ', en: 'Business Process Digitization' },
  'services.digi.3': { vi: 'Tích hợp hệ thống', en: 'System Integration' },
  'services.digi.4': { vi: 'Đào tạo & Chuyển giao', en: 'Training & Handover' },

  'process.label': { vi: 'QUY TRÌNH', en: 'PROCESS' },
  'process.title': { vi: 'Quy Trình Làm Việc', en: 'Our Workflow' },
  'process.sub': {
    vi: 'Chúng tôi áp dụng quy trình Agile linh hoạt, đảm bảo tiến độ và chất lượng.',
    en: 'We apply flexible Agile processes, ensuring progress and quality.'
  },
  'process.1.title': { vi: 'Khảo Sát & Phân Tích', en: 'Survey & Analysis' },
  'process.1.desc': {
    vi: 'Tìm hiểu yêu cầu, phân tích nghiệp vụ và xác định phạm vi dự án cùng khách hàng.',
    en: 'Understand requirements, analyze business processes and define project scope with clients.'
  },
  'process.2.title': { vi: 'Thiết Kế & Lập Kế Hoạch', en: 'Design & Planning' },
  'process.2.desc': {
    vi: 'Thiết kế kiến trúc hệ thống, giao diện người dùng và lập kế hoạch triển khai chi tiết.',
    en: 'Design system architecture, user interface and create detailed deployment plans.'
  },
  'process.3.title': { vi: 'Phát Triển & Kiểm Thử', en: 'Development & Testing' },
  'process.3.desc': {
    vi: 'Phát triển theo sprint, kiểm thử liên tục và demo định kỳ để nhận phản hồi sớm.',
    en: 'Sprint-based development, continuous testing and regular demos for early feedback.'
  },
  'process.4.title': { vi: 'Triển Khai & Bảo Trì', en: 'Deployment & Maintenance' },
  'process.4.desc': {
    vi: 'Go-live, đào tạo sử dụng, chuyển giao và hỗ trợ bảo trì dài hạn sau triển khai.',
    en: 'Go-live, user training, handover and long-term maintenance support post-deployment.'
  },

  'product.label': { vi: 'SẢN PHẨM', en: 'PRODUCT' },
  'product.title': { vi: 'Sản Phẩm Nổi Bật', en: 'Featured Product' },
  'product.sub': {
    vi: 'Phần mềm quản lý doanh nghiệp được thiết kế dành riêng cho thị trường Việt Nam.',
    en: 'Enterprise management software designed specifically for the Vietnamese market.'
  },
  'product.name': { vi: 'ForgeCore — Quản Lý Kho, Sản Xuất & Bán Hàng', en: 'ForgeCore — Warehouse, Production & Sales' },
  'product.desc': {
    vi: 'Phần mềm quản lý doanh nghiệp toàn diện: theo dõi tồn kho và hạn sử dụng, xem sơ đồ kho 2D/3D, quét mã vạch kiểm kê, theo dõi sản xuất, xử lý đơn hàng – hóa đơn và hỏi đáp nhanh cùng trợ lý AI trên Web & Windows.',
    en: 'All-in-one business management software: track real-time stock and expiry dates, explore 2D/3D warehouse maps, scan barcodes for stocktakes, monitor production, manage orders & invoices, and ask an AI assistant across Web & Windows.'
  },
  'product.badge.1': { vi: 'Web & Windows', en: 'Web & Windows' },
  'product.badge.2': { vi: 'Bảo mật cao', en: 'High Security' },
  'product.badge.3': { vi: 'Tùy chỉnh linh hoạt', en: 'Highly Customizable' },
  'product.btn': { vi: 'Xem chi tiết sản phẩm', en: 'View Product Details' },

  'tech.label': { vi: 'CÔNG NGHỆ', en: 'TECHNOLOGY' },
  'tech.title': { vi: 'Nền Tảng Công Nghệ Vững Chắc', en: 'Solid Technology Foundation' },
  'tech.sub': {
    vi: 'Sản phẩm được xây dựng trên nền tảng hiện đại, đảm bảo hiệu suất và độ tin cậy cao.',
    en: 'Products built on modern platforms ensuring high performance and reliability.'
  },
  'tech.1': { vi: '🌐 Ứng dụng Web hiện đại', en: '🌐 Modern Web Applications' },
  'tech.2': { vi: '📱 Hỗ trợ đa nền tảng', en: '📱 Multi-platform Support' },
  'tech.3': { vi: '🔒 Bảo mật dữ liệu doanh nghiệp', en: '🔒 Enterprise Data Security' },
  'tech.4': { vi: '⚡ Hiệu suất cao & ổn định', en: '⚡ High Performance & Stability' },
  'tech.5': { vi: '🗄️ Cơ sở dữ liệu mạnh mẽ', en: '🗄️ Powerful Database' },
  'tech.6': { vi: '🎨 Giao diện trực quan & thân thiện', en: '🎨 Intuitive & Friendly Interface' },
  'tech.7': { vi: '📊 Báo cáo & phân tích thông minh', en: '📊 Smart Reports & Analytics' },
  'tech.8': { vi: '🔧 Kiến trúc linh hoạt, dễ mở rộng', en: '🔧 Flexible & Scalable Architecture' },

  'contact.label': { vi: 'LIÊN HỆ', en: 'CONTACT' },
  'contact.title': { vi: 'Hãy Kết Nối Với Chúng Tôi', en: 'Let\'s Connect' },
  'contact.sub': {
    vi: 'Bạn có dự án cần tư vấn? Hãy liên hệ — chúng tôi luôn sẵn sàng hỗ trợ.',
    en: 'Have a project to discuss? Contact us — we\'re always ready to help.'
  },
  'contact.cta.title': { vi: 'Liên hệ với chúng tôi', en: 'Get in Touch' },
  'contact.cta.desc': {
    vi: 'Hãy mô tả dự án hoặc yêu cầu của bạn — chúng tôi sẽ phản hồi trong thời gian sớm nhất.',
    en: 'Describe your project or requirements — we\'ll respond as soon as possible.'
  },
  'contact.hours.title': { vi: 'Giờ làm việc', en: 'Working Hours' },
  'contact.hours.desc': { vi: 'Thứ 2 – Thứ 6: 8:00 – 17:30', en: 'Mon – Fri: 8:00 AM – 5:30 PM' },

  // ===== PRODUCTS PAGE =====
  'products.hero.label': { vi: 'FORGECORE', en: 'FORGECORE' },
  'products.hero.title': { vi: 'Phần Mềm Quản Lý<br><span class="accent">Doanh Nghiệp</span>', en: 'Enterprise<br><span class="accent">Management</span> Software' },
  'products.hero.desc': {
    vi: 'Một nền tảng duy nhất — giúp bạn quản lý trọn vẹn từ kho hàng, luân chuyển hàng hóa, sản xuất đến bán hàng, báo cáo và trợ lý AI hỗ trợ công việc.',
    en: 'A single platform — helping you smoothly manage everything from warehouse, distribution, and production to sales, reports, and an AI work assistant.'
  },
  'products.hero.btn.access': { vi: 'Truy cập ForgeCore', en: 'Access ForgeCore' },
  'products.hero.btn.features': { vi: 'Xem tính năng', en: 'View Features' },
  'products.hero.btn.consult': { vi: 'Nhận tư vấn miễn phí', en: 'Get Free Consultation' },

  'products.overview.label': { vi: 'TỔNG QUAN', en: 'OVERVIEW' },
  'products.overview.title': { vi: 'Hệ Thống Quản Lý Toàn Diện', en: 'Comprehensive Management System' },
  'products.overview.sub': {
    vi: 'Được thiết kế dành riêng cho doanh nghiệp Việt Nam — dễ sử dụng, linh hoạt tùy chỉnh, vận hành ổn định và bảo mật cao.',
    en: 'Designed for businesses — easy to use, flexible to customize, reliable in daily operation, and highly secure.'
  },
  'products.ov.1.title': { vi: 'Tích hợp đa module', en: 'Multi-module Integration' },
  'products.ov.1.desc': {
    vi: 'Các bộ phận kho hàng, vận chuyển, sản xuất, bán hàng và báo cáo được kết nối trên cùng một hệ thống, giảm nhập liệu trùng lặp và cập nhật số liệu tức thì.',
    en: 'Warehouse, distribution, production, sales, and reporting work together on one platform — reducing duplicate data entry and updating numbers instantly.'
  },
  'products.ov.2.title': { vi: 'Tùy chỉnh theo nghiệp vụ', en: 'Business Customization' },
  'products.ov.2.desc': {
    vi: 'Dễ dàng bật hoặc tắt từng phân hệ theo nhu cầu, phân quyền chi tiết cho nhân viên và tùy chỉnh quy định đánh mã phiếu theo thói quen công ty.',
    en: 'Easily turn modules on or off as needed, assign clear staff permissions, and customize receipt code rules to fit how your company works.'
  },
  'products.ov.3.title': { vi: 'Web & Ứng dụng Windows', en: 'Web & Windows App' },
  'products.ov.3.desc': {
    vi: 'Sử dụng ngay trên trình duyệt web (máy tính, máy tính bảng, điện thoại) hoặc cài đặt ứng dụng dành cho máy tính Windows — làm việc mọi lúc, mọi nơi.',
    en: 'Use directly in a web browser (computer, tablet, phone) or install the Windows desktop app — work smoothly from anywhere.'
  },

  'products.features.label': { vi: 'TÍNH NĂNG', en: 'FEATURES' },
  'products.features.title': { vi: 'Tính Năng Đã Triển Khai', en: 'Deployed Features' },
  'products.features.sub': {
    vi: 'Bộ công cụ đầy đủ giúp doanh nghiệp quản lý gọn gàng từ hàng hóa trong kho, sản xuất đến đơn hàng và doanh thu.',
    en: 'A complete toolkit helping businesses neatly manage everything from warehouse stock and production to customer orders and revenue.'
  },

  'products.feat.1.title': { vi: 'Sản phẩm, Danh mục & Đơn vị tính', en: 'Products, Categories & Units' },
  'products.feat.1.desc': {
    vi: 'Lưu trữ thông tin hàng hóa và vật tư gọn gàng. Tự động tạo mã hàng, quy đổi nhiều đơn vị tính và nhập nhanh danh sách từ file Excel.',
    en: 'Keep product and material records organized. Automatically create item codes, convert between units, and import lists quickly from Excel.'
  },
  'products.feat.1.l1': { vi: 'Tự động tạo mã SKU và phân nhóm danh mục', en: 'Auto-generate SKU codes and organize by category' },
  'products.feat.1.l2': { vi: 'Quy đổi đơn vị tính linh hoạt (thùng, hộp, cái...)', en: 'Flexible unit conversions (box, pack, piece...)' },
  'products.feat.1.l3': { vi: 'Sửa nhanh giá và thông tin nhiều mặt hàng cùng lúc', en: 'Quickly edit prices and details for multiple items at once' },
  'products.feat.1.l4': { vi: 'Nhập hàng loạt từ Excel, tự nhận diện cột dữ liệu', en: 'Bulk import from Excel with automatic column matching' },

  'products.feat.2.title': { vi: 'Tồn kho, Lô hàng & Hạn sử dụng', en: 'Inventory, Batches & Expiry Dates' },
  'products.feat.2.desc': {
    vi: 'Theo dõi số lượng hàng còn trong kho theo thời gian thực và từng lô sản xuất. Ưu tiên xuất hàng sắp hết hạn trước và tự động cảnh báo hàng tồn thấp.',
    en: 'Track real-time stock quantities and individual batches. Automatically pick items closest to expiry first and alert on low stock.'
  },
  'products.feat.2.l1': { vi: 'Hiển thị rõ: Hết hàng, Sắp hết, Bình thường, Tồn dư', en: 'Clear status tags: Out of Stock, Low, Normal, Overstock' },
  'products.feat.2.l2': { vi: 'Theo dõi từng lô hàng, ngày hết hạn và hủy lô quá hạn', en: 'Track batches, expiry dates, and dispose of expired stock' },
  'products.feat.2.l3': { vi: 'Ưu tiên xuất lô gần hạn trước, chặn xuất lô hết hạn', en: 'Prioritize near-expiry batches first and block expired ones' },
  'products.feat.2.l4': { vi: 'Tự động quét và nhắc nhở lô sắp hết hạn mỗi ngày', en: 'Daily automatic scan and alerts for expiring batches' },

  'products.feat.3.title': { vi: 'Phiếu Nhập, Xuất & Kiểm tra Chất lượng', en: 'Receipts & Quality Check' },
  'products.feat.3.desc': {
    vi: 'Lập phiếu nhập/xuất kho nhanh chóng với mã phiếu tự động, gắn kèm bước kiểm tra chất lượng hàng hóa và xuất file PDF rõ ràng để in ấn.',
    en: 'Create import and export receipts quickly with automatic numbering, built-in quality checks, and clean PDF export for printing.'
  },
  'products.feat.3.l1': { vi: 'Tự động đánh mã phiếu (PN, PX, QC) theo mẫu tùy chỉnh', en: 'Auto-number receipts (PN, PX, QC) with custom formats' },
  'products.feat.3.l2': { vi: 'Tự tạo phiếu kiểm tra chất lượng gắn với phiếu nhập/xuất', en: 'Auto-create quality check forms linked to receipts' },
  'products.feat.3.l3': { vi: 'Chỉ cộng/trừ kho khi hàng đã qua kiểm tra đạt chuẩn', en: 'Only update stock after items pass quality inspection' },
  'products.feat.3.l4': { vi: 'Xuất phiếu nhập, phiếu xuất ra file PDF để in ấn', en: 'Export import and export receipts as printable PDFs' },

  'products.feat.4.title': { vi: 'Lịch sử Giao dịch Kho', en: 'Warehouse Activity History' },
  'products.feat.4.desc': {
    vi: 'Ghi chép lại đầy đủ mọi lần hàng vào, hàng ra hoặc điều chỉnh số lượng với 12 loại giao dịch. Dễ dàng kiểm tra lại hàng hóa thay đổi khi nào và do ai thực hiện.',
    en: 'Keep a full record of every stock movement across 12 transaction types. Easily review when quantities changed and who handled them.'
  },
  'products.feat.4.l1': { vi: 'Phân biệt 12 loại: Nhập, Xuất, Chuyển kho, Trả hàng, Hư hỏng...', en: '12 types: In, Out, Transfer, Return, Damage, Loss, and more' },
  'products.feat.4.l2': { vi: 'Lưu rõ số lượng trước và sau mỗi lần thay đổi', en: 'Record quantities before and after every change' },
  'products.feat.4.l3': { vi: 'Gắn kèm thông tin số lô, tên kho và vị trí kệ chứa', en: 'Include batch number, warehouse name, and shelf bin' },
  'products.feat.4.l4': { vi: 'Tra cứu nhanh theo mã phiếu, thời gian và người tạo', en: 'Search quickly by receipt code, date, and operator' },

  'products.feat.5.title': { vi: 'Quản lý Nhiều Kho & Sơ đồ 2D/3D', en: 'Multi-Warehouse & 2D/3D Map' },
  'products.feat.5.desc': {
    vi: 'Quản lý nhiều kho hàng cùng lúc với số liệu tồn kho riêng biệt. Xem sơ đồ từng dãy kệ, tầng, hộc chứa dạng bảng 2D hoặc mô hình 3D trực quan.',
    en: 'Manage multiple warehouses at once with separate stock counts. View racks, shelves, and bins in an interactive 2D grid or 3D warehouse map.'
  },
  'products.feat.5.l1': { vi: 'Theo dõi tồn kho tách biệt cho từng kho hàng', en: 'Track stock balances separately for each warehouse' },
  'products.feat.5.l2': { vi: 'Thiết kế sơ đồ dãy, tầng, ô chứa 2D — kéo thả sắp xếp dễ dàng', en: 'Design 2D rack and bin layouts with easy drag-and-drop' },
  'products.feat.5.l3': { vi: 'Xem mô hình kho 3D để biết ô còn trống hay đang chứa hàng', en: 'Explore a 3D warehouse view showing empty and stocked bins' },
  'products.feat.5.l4': { vi: 'Tự động gợi ý vị trí cất hàng phù hợp nhất khi nhập kho', en: 'Smart suggestions for the best shelf spot when storing goods' },

  'products.feat.6.title': { vi: 'Kiểm kê Kho & Quét Mã vạch / QR', en: 'Stocktake & Barcode / QR Scan' },
  'products.feat.6.desc': {
    vi: 'Tổ chức kiểm đếm hàng thực tế trong kho nhanh và chính xác. Hỗ trợ quét mã vạch bằng camera điện thoại, máy quét cầm tay và in tem nhãn dán hàng hóa.',
    en: 'Count physical warehouse stock quickly and accurately. Supports barcode scanning via phone camera or handheld scanner, plus instant label printing.'
  },
  'products.feat.6.l1': { vi: 'Kiểm kê độc lập: ẩn số liệu phần mềm để đếm trung thực', en: 'Blind count mode: hides system stock numbers during counting' },
  'products.feat.6.l2': { vi: 'Kiểm kê toàn bộ kho hoặc chọn từng khu vực, từng dãy kệ', en: 'Count an entire warehouse or specific shelves and bins' },
  'products.feat.6.l3': { vi: 'Quét mã vạch / QR qua camera hoặc máy quét (nhiều mã liên tục)', en: 'Scan Barcode / QR via camera or scanner (batch scanning)' },
  'products.feat.6.l4': { vi: 'Tạo và in tem nhãn cho sản phẩm, kệ kho và đơn giao hàng', en: 'Create and print labels for products, shelves, and shipping' },

  'products.feat.7.title': { vi: 'Điều phối & Luân chuyển Hàng hóa', en: 'Distribution & Stock Transfers' },
  'products.feat.7.desc': {
    vi: 'Quản lý việc chuyển hàng giữa các kho hoặc giữa các chi nhánh. Theo dõi chặt chẽ từng bước từ lúc nhận hàng, kiểm tra, cất vào kệ đến khi đóng gói giao đi.',
    en: 'Manage goods movement between warehouses or branches. Track every step from receiving, inspection, and put-away to packing and delivery.'
  },
  'products.feat.7.l1': { vi: 'Quản lý nhiều chi nhánh và giới hạn quyền xem theo chi nhánh', en: 'Manage multiple branches with site-based access control' },
  'products.feat.7.l2': { vi: 'Lệnh chuyển kho: Tạo phiếu → Duyệt → Đang chuyển → Hoàn thành', en: 'Stock transfers: Draft → Approve → In Transit → Completed' },
  'products.feat.7.l3': { vi: 'Quy trình nhập kho: Nhận hàng → Kiểm tra → Cất vào vị trí', en: 'Receiving flow: Receive → Inspect → Put away on shelves' },
  'products.feat.7.l4': { vi: 'Quy trình xuất kho: Gợi ý vị trí lấy → Đóng gói → Giao vận', en: 'Shipping flow: Pick suggestion → Pack → Ship out' },

  'products.feat.8.title': { vi: 'Quản lý Sản xuất & Hao hụt', en: 'Production & Wastage Tracking' },
  'products.feat.8.desc': {
    vi: 'Lập kế hoạch sản xuất, theo dõi nguyên vật liệu đầu vào và thành phẩm tạo ra. Ghi nhận lượng hao hụt thực tế và quản lý kho phục vụ sản xuất riêng biệt.',
    en: 'Plan production runs, track raw materials used and finished goods produced. Record actual wastage and keep a dedicated production store.'
  },
  'products.feat.8.l1': { vi: 'Theo dõi tiến độ lệnh sản xuất: Nháp → Đang làm → Hoàn thành', en: 'Track production progress: Draft → In Progress → Completed' },
  'products.feat.8.l2': { vi: 'Khai báo danh sách nguyên liệu cần dùng và thành phẩm dự kiến', en: 'Define required raw materials and expected finished outputs' },
  'products.feat.8.l3': { vi: 'Tính toán số lượng làm ra thực tế và tỷ lệ hao hụt nguyên liệu', en: 'Track actual output quantities and material wastage rates' },
  'products.feat.8.l4': { vi: 'Kho nguyên liệu sản xuất riêng và báo cáo tiêu hao theo kỳ', en: 'Dedicated production inventory and period usage reports' },

  'products.feat.9.title': { vi: 'Khách hàng, Đơn hàng & Hóa đơn', en: 'Customers, Orders & Invoices' },
  'products.feat.9.desc': {
    vi: 'Lưu thông tin khách hàng, tạo đơn đặt hàng kèm thuế và chiết khấu, tự động xuất hóa đơn khi hoàn tất đơn và nhắc nhở khi có hóa đơn quá hạn thanh toán.',
    en: 'Store customer details, create orders with tax and discounts, auto-generate invoices on completion, and flag overdue payments.'
  },
  'products.feat.9.l1': { vi: 'Quản lý thông tin khách hàng, mã số thuế và doanh số mua hàng', en: 'Manage customer profiles, tax IDs, and purchase totals' },
  'products.feat.9.l2': { vi: 'Tạo đơn hàng (DH-) tự tính thuế VAT, chiết khấu và sinh hóa đơn', en: 'Create orders (DH-) with auto VAT, discounts, and invoicing' },
  'products.feat.9.l3': { vi: 'Ghi nhận thanh toán nhiều đợt và xuất hóa đơn PDF', en: 'Record partial or multiple payments and export PDF invoices' },
  'products.feat.9.l4': { vi: 'Tự động kiểm tra và cảnh báo các hóa đơn đã quá hạn', en: 'Automatically detect and warn about overdue invoices' },

  'products.feat.10.title': { vi: 'Trợ lý AI Hỗ trợ Công việc', en: 'AI Work Assistant' },
  'products.feat.10.desc': {
    vi: 'Tích hợp trợ lý AI ngay trong phần mềm bằng khóa kết nối riêng của công ty. Hỗ trợ hỏi đáp nhanh số liệu kho, đơn hàng và đọc hiểu file Excel khi nhập liệu.',
    en: 'Built-in AI assistant using your company\'s own AI key. Ask questions about stock or orders in plain language and get smart help importing Excel files.'
  },
  'products.feat.10.l1': { vi: 'Kết nối linh hoạt với ChatGPT (OpenAI), Gemini, Claude, Azure...', en: 'Connect flexibly with ChatGPT (OpenAI), Gemini, Claude, Azure...' },
  'products.feat.10.l2': { vi: 'Hỏi đáp tự nhiên để tra cứu tồn kho, đơn hàng, lệnh sản xuất', en: 'Ask naturally to look up stock, orders, and production runs' },
  'products.feat.10.l3': { vi: 'Gợi ý tạo nháp phiếu nhập hoặc chuyển kho để bạn duyệt nhanh', en: 'Suggest draft import or transfer slips for quick approval' },
  'products.feat.10.l4': { vi: 'Hỗ trợ kiểm tra, ghép cột và gộp lô tự động khi nhập file Excel', en: 'Help check data, match columns, and group batches on Excel import' },

  'products.feat.11.title': { vi: 'Tổng quan, Báo cáo & Xuất File', en: 'Dashboard, Reports & Export' },
  'products.feat.11.desc': {
    vi: 'Màn hình tổng quan với biểu đồ cập nhật liên tục. Xem báo cáo chi tiết cho cả Kho, Sản xuất và Bán hàng, đồng thời xuất file Excel hoặc PDF nhanh chóng.',
    en: 'Live overview screen with up-to-date charts. View detailed reports across Warehouse, Production, and Sales, and export to Excel or PDF in seconds.'
  },
  'products.feat.11.l1': { vi: 'Màn hình tổng quan theo dõi tồn kho, nhập/xuất và cảnh báo tức thì', en: 'Live dashboard tracking stock, movements, and instant alerts' },
  'products.feat.11.l2': { vi: '3 nhóm báo cáo riêng biệt: Kho hàng, Sản xuất và Kinh doanh', en: '3 dedicated report views: Warehouse, Production, and Business' },
  'products.feat.11.l3': { vi: 'Xuất dữ liệu báo cáo, danh mục ra file Excel gọn đẹp', en: 'Export reports and catalog data cleanly to Excel' },
  'products.feat.11.l4': { vi: 'Xuất bản in PDF cho hóa đơn, phiếu nhập kho và phiếu xuất kho', en: 'Generate print-ready PDFs for invoices and warehouse slips' },

  'products.feat.12.title': { vi: 'Quản trị, Phân quyền & Đa ngôn ngữ', en: 'Admin, Permissions & Languages' },
  'products.feat.12.desc': {
    vi: 'Hỗ trợ nhiều công ty dùng chung nền tảng với dữ liệu tách biệt hoàn toàn. Phân quyền chi tiết cho từng nhân viên, ghi nhật ký thao tác và hỗ trợ song ngữ Việt – Anh.',
    en: 'Supports multiple companies on one platform with fully isolated data. Set detailed staff permissions, track activity logs, and switch Vietnamese / English.'
  },
  'products.feat.12.l1': { vi: 'Quản lý gói dịch vụ, số tài khoản và bật/tắt tính năng theo công ty', en: 'Manage service plans, user limits, and enabled modules per company' },
  'products.feat.12.l2': { vi: 'Phân quyền chi tiết từng chức năng, chia phòng ban và bảo vệ đăng nhập', en: 'Detailed per-feature permissions, departments, and login protection' },
  'products.feat.12.l3': { vi: 'Ghi lại toàn bộ lịch sử thao tác của người dùng để dễ kiểm tra', en: 'Record a full history of user actions for easy review' },
  'products.feat.12.l4': { vi: 'Giao diện song ngữ Việt – Anh và cập nhật dữ liệu tức thì giữa các máy', en: 'Vietnamese & English interface with instant live updates across devices' },

  'products.showcase.label': { vi: 'GIAO DIỆN THỰC TẾ', en: 'ACTUAL INTERFACE' },
  'products.showcase.title': { vi: 'Các Chức Năng Cốt Lõi', en: 'Core Features' },
  'products.showcase.sub': {
    vi: 'Trải nghiệm giao diện trực quan, hiện đại — được thiết kế tối ưu cho hiệu suất làm việc.',
    en: 'Experience an intuitive, modern interface — optimized for work productivity.'
  },

  'products.showcase.1.title': { vi: 'Dashboard Quản Lý Kho', en: 'Warehouse Dashboard' },
  'products.showcase.1.desc': { vi: 'Tổng quan toàn bộ hoạt động kho hàng trên một màn hình duy nhất. Theo dõi tổng vật tư, nhập kho, xuất kho và tổng giá trị tồn kho theo thời gian thực.', en: 'Overview of all warehouse activities on a single screen. Track total materials, imports, exports and value in real-time.' },
  'products.showcase.1.l1': { vi: 'Biểu đồ nhập/xuất kho theo thời gian', en: 'Import/export charts over time' },
  'products.showcase.1.l2': { vi: 'Thống kê tổng giá trị tồn kho', en: 'Total inventory value stats' },
  'products.showcase.1.l3': { vi: 'Lịch sử hoạt động gần đây', en: 'Recent activity history' },
  'products.showcase.1.l4': { vi: 'Tổng quan hoạt động kho ổn định', en: 'Stable warehouse overview' },

  'products.showcase.2.title': { vi: 'Danh Sách Vật Tư', en: 'Material List' },
  'products.showcase.2.desc': { vi: 'Quản lý toàn bộ danh mục vật tư với đầy đủ thông tin: mã SKU, danh mục, tồn kho, mức tối thiểu, đơn giá và trạng thái. Hỗ trợ tìm kiếm, lọc nâng cao và nhập/xuất Excel.', en: 'Manage entire material catalog with full info: SKU, category, stock, min stock, price and status. Advanced search, filtering and Excel import/export.' },
  'products.showcase.2.l1': { vi: 'Bộ lọc theo danh mục & trạng thái tồn kho', en: 'Filter by category & stock status' },
  'products.showcase.2.l2': { vi: 'Nhập hàng loạt từ file Excel', en: 'Bulk import from Excel' },
  'products.showcase.2.l3': { vi: 'Xuất dữ liệu ra Excel', en: 'Export data to Excel' },
  'products.showcase.2.l4': { vi: 'Cảnh báo sắp hết hàng & đã hết', en: 'Low & out of stock alerts' },

  'products.showcase.3.title': { vi: 'Thêm Vật Tư Mới', en: 'Add New Material' },
  'products.showcase.3.desc': { vi: 'Form thêm vật tư trực quan với đầy đủ trường thông tin: tên, mã SKU, danh mục, nhà cung cấp, đơn giá, tồn kho tối thiểu/tối đa, đơn vị và vị trí kho.', en: 'Visual material form with full info fields: name, SKU, category, supplier, price, min/max stock, unit and storage location.' },
  'products.showcase.3.l1': { vi: 'Tự động sinh mã SKU', en: 'Auto generate SKU code' },
  'products.showcase.3.l2': { vi: 'Thiết lập cảnh báo tồn kho min/max', en: 'Set min/max stock alerts' },
  'products.showcase.3.l3': { vi: 'Phân loại theo danh mục & nhà cung cấp', en: 'Categorize by category & supplier' },
  'products.showcase.3.l4': { vi: 'Giao diện popup — thao tác nhanh gọn', en: 'Popup interface — quick operations' },

  'products.showcase.4.title': { vi: 'Quản Lý Tồn Kho', en: 'Inventory Management' },
  'products.showcase.4.desc': { vi: 'Theo dõi tồn kho chi tiết theo từng vật tư với trạng thái trực quan: bình thường, sắp hết, đã hết. Hiển thị tổng sản phẩm, tổng giá trị, số sắp hết hàng và hết hàng.', en: 'Track detailed inventory per material with visual statuses: normal, low, out of stock. View total products, value, low and out-of-stock items.' },
  'products.showcase.4.l1': { vi: 'Trạng thái tồn kho bằng màu sắc trực quan', en: 'Visual color-coded stock statuses' },
  'products.showcase.4.l2': { vi: 'Tổng giá trị tồn kho tự động tính', en: 'Auto-calculated total inventory value' },
  'products.showcase.4.l3': { vi: 'Lọc nhanh theo trạng thái', en: 'Quick filter by status' },
  'products.showcase.4.l4': { vi: 'Hiển thị min/max cho từng vật tư', en: 'Display min/max for each material' },

  'products.showcase.5.title': { vi: 'Quản Lý Nhập Kho', en: 'Import Management' },
  'products.showcase.5.desc': { vi: 'Quản lý phiếu nhập kho chuyên nghiệp với đầy đủ thông tin: số phiếu, ngày nhập, nhà cung cấp, số mặt hàng, tổng giá trị và trạng thái xử lý.', en: 'Manage import receipts professionally with full info: receipt ID, date, supplier, items count, total value and processing status.' },
  'products.showcase.5.l1': { vi: 'Thống kê tổng phiếu & giá trị nhập kho', en: 'Total receipts & import value stats' },
  'products.showcase.5.l2': { vi: 'Trạng thái: đang chờ / đã hoàn thành', en: 'Status: pending / completed' },
  'products.showcase.5.l3': { vi: 'Lọc theo ngày, trạng thái & nhà cung cấp', en: 'Filter by date, status & supplier' },
  'products.showcase.5.l4': { vi: 'Xem chi tiết & duyệt phiếu nhập', en: 'View details & approve imports' },

  'products.showcase.6.title': { vi: 'Tạo Phiếu Nhập Kho', en: 'Create Import Receipt' },
  'products.showcase.6.desc': { vi: 'Form tạo phiếu nhập kho nhanh chóng với thông tin ngày nhập, nhà cung cấp, ghi chú. Thêm từng mặt hàng vào chi tiết phiếu nhập trước khi xác nhận.', en: 'Quick import receipt creation form with date, supplier, notes. Add individual items to receipt details before confirming.' },
  'products.showcase.6.l1': { vi: 'Chọn nhà cung cấp từ danh sách', en: 'Select supplier from list' },
  'products.showcase.6.l2': { vi: 'Thêm nhiều mặt hàng vào phiếu', en: 'Add multiple items to receipt' },
  'products.showcase.6.l3': { vi: 'Ghi chú & mô tả phiếu nhập', en: 'Notes & import descriptions' },
  'products.showcase.6.l4': { vi: 'Xác nhận tạo phiếu chỉ 1 click', en: '1-click receipt confirmation' },

  'products.showcase.7.title': { vi: 'Quản Lý Xuất Kho', en: 'Export Management' },
  'products.showcase.7.desc': { vi: 'Theo dõi toàn bộ phiếu xuất kho với thông tin phòng ban, người yêu cầu, số mặt hàng, tổng giá trị và trạng thái. Lọc theo ngày, trạng thái và tìm kiếm nhanh.', en: 'Track all export receipts with department info, requester, items count, total value and status. Filter by date, status and quick search.' },
  'products.showcase.7.l1': { vi: 'Thống kê tổng phiếu & giá trị xuất kho', en: 'Total receipts & export value stats' },
  'products.showcase.7.l2': { vi: 'Phân loại theo phòng ban & người yêu cầu', en: 'Categorize by department & requester' },
  'products.showcase.7.l3': { vi: 'Trạng thái: đang chờ / đã hoàn thành', en: 'Status: pending / completed' },
  'products.showcase.7.l4': { vi: 'Xem chi tiết & duyệt phiếu xuất', en: 'View details & approve exports' },

  'products.showcase.8.title': { vi: 'Tạo Phiếu Xuất Kho', en: 'Create Export Receipt' },
  'products.showcase.8.desc': { vi: 'Tạo phiếu xuất kho với đầy đủ thông tin: ngày xuất, phòng ban yêu cầu, người yêu cầu và danh sách hàng hóa cần xuất. Quy trình nhanh gọn, chính xác.', en: 'Create export receipts with full info: date, requesting dept, requester and requested items. Quick and accurate workflow.' },
  'products.showcase.8.l1': { vi: 'Chọn phòng ban & người yêu cầu', en: 'Select department & requester' },
  'products.showcase.8.l2': { vi: 'Thêm danh sách hàng xuất kho', en: 'Add export items list' },
  'products.showcase.8.l3': { vi: 'Ghi chú mục đích xuất kho', en: 'Note export purpose' },
  'products.showcase.8.l4': { vi: 'Tạo phiếu xuất tức thì', en: 'Instant export creation' },

  'products.showcase.9.title': { vi: 'Quản Lý Vị Trí Kho', en: 'Location Management' },
  'products.showcase.9.desc': { vi: 'Quản lý danh mục vị trí lưu trữ vật tư trong hệ thống kho. Theo dõi tổng vị trí, trạng thái hoạt động, số sản phẩm và vị trí trống.', en: 'Manage material storage locations in the warehouse. Track total locations, active status, product count and empty spots.' },
  'products.showcase.9.l1': { vi: 'Thống kê tổng vị trí & trạng thái', en: 'Total locations & status stats' },
  'products.showcase.9.l2': { vi: 'Gắn sản phẩm vào vị trí cụ thể', en: 'Assign products to specific locations' },
  'products.showcase.9.l3': { vi: 'Quản lý mô tả & trạng thái vị trí', en: 'Manage location description & status' },
  'products.showcase.9.l4': { vi: 'Thao tác nhanh: xem, sửa, xóa', en: 'Quick actions: view, edit, delete' },

  'products.showcase.10.title': { vi: 'Thêm Vị Trí Kho', en: 'Add Storage Location' },
  'products.showcase.10.desc': { vi: 'Thêm nhanh vị trí kho mới vào hệ thống với tên vị trí và mô tả chi tiết. Giao diện đơn giản, dễ sử dụng cho mọi nhân viên quản lý kho.', en: 'Quickly add new storage locations to the system with name and detailed description. Simple interface, easy for all staff.' },
  'products.showcase.10.l1': { vi: 'Tạo vị trí kho chỉ trong vài giây', en: 'Create locations in seconds' },
  'products.showcase.10.l2': { vi: 'Đặt tên mô tả rõ ràng (VD: Kho A1, Kệ S2)', en: 'Clear descriptive naming (e.g., A1, Rack S2)' },
  'products.showcase.10.l3': { vi: 'Mô tả chi tiết vị trí lưu trữ', en: 'Detailed storage description' },
  'products.showcase.10.l4': { vi: 'Popup form — không rời trang', en: 'Popup form — without leaving page' },

  'products.showcase.11.title': { vi: 'Quản Lý Người Dùng', en: 'User Management' },
  'products.showcase.11.desc': { vi: 'Quản lý toàn bộ tài khoản hệ thống với phân quyền chi tiết theo vai trò: Quản trị viên, Người dùng. Theo dõi trạng thái.', en: 'Manage all system accounts with detailed role-based access control: Admin, User. Track statuses.' },
  'products.showcase.11.l1': { vi: 'Phân quyền theo vai trò (RBAC)', en: 'Role-Based Access Control (RBAC)' },
  'products.showcase.11.l2': { vi: 'Quản lý trạng thái tài khoản', en: 'Account status management' },
  'products.showcase.11.l3': { vi: 'Tạo, sửa, khóa tài khoản nhanh', en: 'Quick create, edit, block accounts' },

  'products.showcase.12.title': { vi: 'Quản Lý Phòng Ban', en: 'Department Management' },
  'products.showcase.12.desc': { vi: 'Quản lý danh sách phòng ban sử dụng trong hệ thống kho vật tư. Theo dõi tổng phòng ban, trạng thái hoạt động và hỗ trợ tạo mới nhanh chóng.', en: 'Manage departments using the inventory system. Track total departments, active status and support quick creation.' },
  'products.showcase.12.l1': { vi: 'Thống kê phòng ban đang hoạt động', en: 'Active departments statistics' },
  'products.showcase.12.l2': { vi: 'Mô tả chi tiết từng phòng ban', en: 'Detailed descriptions per department' },
  'products.showcase.12.l3': { vi: 'Bật/tắt trạng thái hoạt động', en: 'Toggle active status' },
  'products.showcase.12.l4': { vi: 'Thao tác nhanh: sửa, cảnh báo, xóa', en: 'Quick actions: edit, alert, delete' },

  'products.showcase.13.title': { vi: 'Báo Cáo Tổng Hợp', en: 'General Reports' },
  'products.showcase.13.desc': { vi: 'Xem và xuất báo cáo tất cả hoạt động kho: tổng giao dịch, phiếu nhập, phiếu xuất và tổng giá trị. Lọc theo khoảng thời gian, loại giao dịch và tìm kiếm nâng cao.', en: 'View and export reports of all warehouse activities: total transactions, imports, exports and values. Filter by date range, type and advanced search.' },
  'products.showcase.13.l1': { vi: 'Lọc hôm nay / 7 ngày / tháng / quý / tất cả', en: 'Filter today / 7 days / month / quarter / all' },
  'products.showcase.13.l2': { vi: 'Chi tiết: sản phẩm, số lượng, đơn giá, thành tiền', en: 'Details: product, qty, price, total' },
  'products.showcase.13.l3': { vi: 'Xuất báo cáo ra Excel', en: 'Export reports to Excel' },
  'products.showcase.13.l4': { vi: 'Truy vết nguồn gốc phiếu & người tạo', en: 'Trace receipt origin & creator' },

  'products.showcase.14.title': { vi: 'Cài Đặt Hệ Thống', en: 'System Settings' },
  'products.showcase.14.desc': { vi: 'Cấu hình ứng dụng và tùy chỉnh giao diện theo doanh nghiệp. Quản lý thông tin chung, kho hàng, giao diện, thông báo, dữ liệu, nhật ký và giới thiệu.', en: 'Configure app and customize interface for the business. Manage general info, warehouse, UI, notifications, data, logs and about.' },
  'products.showcase.14.l1': { vi: 'Thông tin doanh nghiệp: tên, mã, địa chỉ', en: 'Business info: name, code, address' },
  'products.showcase.14.l2': { vi: 'Tùy chỉnh giao diện & thông báo', en: 'Customize UI & notifications' },
  'products.showcase.14.l3': { vi: 'Quản lý dữ liệu & nhật ký hệ thống', en: 'Manage data & system logs' },
  'products.showcase.14.l4': { vi: 'Cấu hình nhiều tab — gọn gàng, rõ ràng', en: 'Multi-tab config — clean, clear' },

  'products.showcase.btn_more': { vi: 'Xem thêm chức năng', en: 'View more features' },
  'products.showcase.btn_less': { vi: 'Thu gọn nội dung', en: 'Show less' },

  'products.up.0.title': { vi: 'Quản lý Đơn hàng', en: 'Order Management' },
  'products.up.0.desc': { vi: 'Tạo và theo dõi đơn đặt hàng từ khách hàng. Quản lý trạng thái đơn từ tiếp nhận đến hoàn thành, thống kê số lượng đơn và doanh thu theo thời gian.', en: 'Create and track customer orders. Manage status from receipt to completion, order count and revenue stats over time.' },
  'products.up.0.l1': { vi: 'Tạo đơn hàng với danh sách sản phẩm', en: 'Create orders with product list' },
  'products.up.0.l2': { vi: 'Theo dõi trạng thái đơn hàng', en: 'Track order status' },
  'products.up.0.l3': { vi: 'Thống kê doanh thu theo khoảng thời gian', en: 'Revenue stats by time period' },
  'products.up.0.l4': { vi: 'Lọc đơn theo khách hàng & trạng thái', en: 'Filter by customer & status' },

  'products.up.01.title': { vi: 'Quản lý Hóa đơn', en: 'Invoice Management' },
  'products.up.01.desc': { vi: 'Xuất và quản lý hóa đơn bán hàng. Theo dõi trạng thái thanh toán, ghi nhận lịch sử thanh toán và cảnh báo hóa đơn quá hạn tự động.', en: 'Issue and manage sales invoices. Track payment status, record payment history and auto-alert overdue invoices.' },
  'products.up.01.l1': { vi: 'Tạo & quản lý hóa đơn bán hàng', en: 'Create & manage sales invoices' },
  'products.up.01.l2': { vi: 'Theo dõi trạng thái thanh toán', en: 'Track payment status' },
  'products.up.01.l3': { vi: 'Ghi nhận lịch sử thanh toán', en: 'Record payment history' },
  'products.up.01.l4': { vi: 'Cảnh báo hóa đơn quá hạn', en: 'Overdue invoice alerts' },

  'products.up.1.title': { vi: 'Quản lý Khách hàng', en: 'Customer Management' },
  'products.up.1.desc': { vi: 'Lưu trữ và quản lý toàn bộ thông tin khách hàng: tên, liên hệ, địa chỉ. Tìm kiếm nhanh theo tên, số điện thoại hoặc email. Thống kê khách hàng mới theo thời gian.', en: 'Store and manage full customer information: name, contacts, address. Quick search by name, phone or email. Track new customer statistics over time.' },
  'products.up.1.l1': { vi: 'Quản lý thông tin khách hàng đầy đủ', en: 'Comprehensive customer info' },
  'products.up.1.l2': { vi: 'Tìm kiếm nhanh theo tên, SĐT, email', en: 'Quick search by name, phone, email' },
  'products.up.1.l3': { vi: 'Thống kê khách hàng mới', en: 'New customer statistics' },
  'products.up.1.l4': { vi: 'Liên kết với đơn hàng & hóa đơn', en: 'Link with orders & invoices' },

  'products.hl.1.title': { vi: 'Web & Ứng dụng Windows', en: 'Web & Windows App' },
  'products.hl.1.desc': {
    vi: 'Sử dụng trực tiếp trên trình duyệt Web (máy tính, điện thoại) hoặc cài ứng dụng Windows — truy cập nhanh, thuận tiện mọi nơi.',
    en: 'Use directly in a Web browser (computer, phone) or install the Windows Desktop app — fast and convenient access anywhere.'
  },
  'products.hl.2.title': { vi: 'Bảo mật chặt chẽ', en: 'Strong Security' },
  'products.hl.2.desc': {
    vi: 'Tách biệt dữ liệu từng công ty, phân quyền rõ ràng theo vai trò, mã hóa thông tin nhạy cảm và lưu nhật ký toàn bộ thao tác.',
    en: 'Strict data separation per company, clear role-based permissions, encryption for sensitive keys, and full activity audit logs.'
  },
  'products.hl.3.title': { vi: 'Tùy chỉnh linh hoạt', en: 'Highly Customizable' },
  'products.hl.3.desc': { vi: 'Kiến trúc modular cho phép mở rộng và tùy biến theo đặc thù nghiệp vụ riêng.', en: 'Modular architecture allows scaling and customization for specific business needs.' },
  'products.hl.4.title': { vi: 'Hỗ trợ dài hạn', en: 'Long-term Support' },
  'products.hl.4.desc': { vi: 'Đội ngũ hỗ trợ kỹ thuật chuyên nghiệp, cập nhật liên tục và đào tạo sử dụng toàn diện.', en: 'Professional tech support, continuous updates and comprehensive training.' },

  'products.highlights.label': { vi: 'ĐIỂM NỔI BẬT', en: 'HIGHLIGHTS' },
  'products.highlights.title': { vi: 'Tại Sao Chọn Chúng Tôi?', en: 'Why Choose Us?' },
  'products.highlights.sub': {
    vi: 'Không chỉ là phần mềm — đó là giải pháp được thiết kế cho sự tăng trưởng của doanh nghiệp bạn.',
    en: 'Not just software — it\'s a solution designed for your business growth.'
  },

  'products.cta.title': { vi: 'Sẵn sàng nâng tầm quản lý doanh nghiệp?', en: 'Ready to elevate your business management?' },
  'products.cta.desc': {
    vi: 'Liên hệ ngay để nhận tư vấn miễn phí và demo sản phẩm phù hợp với doanh nghiệp của bạn.',
    en: 'Contact us now for a free consultation and product demo tailored to your business.'
  },
  'products.cta.btn.visit': { vi: 'Truy cập ForgeCore', en: 'Access ForgeCore' },
  'products.cta.btn.consult': { vi: 'Liên hệ tư vấn', en: 'Contact for Consultation' },
  'products.cta.btn.home': { vi: 'Về trang chủ', en: 'Back to Home' },

  // ===== GUIDE PAGE =====
  'guide.hero.label': { vi: 'HƯỚNG DẪN', en: 'GUIDE' },
  'guide.hero.title': { vi: 'Bắt Đầu Với<br><span class="accent">ForgeCore</span>', en: 'Get Started With<br><span class="accent">ForgeCore</span>' },
  'guide.hero.desc': {
    vi: 'Tìm hiểu cách đăng ký sử dụng, khám phá lợi ích khi chuyển đổi từ quản lý thủ công sang phần mềm hiện đại.',
    en: 'Learn how to register, discover the benefits of switching from manual management to modern software.'
  },
  'guide.hero.btn.register': { vi: 'Cách đăng ký', en: 'How to Register' },
  'guide.hero.btn.benefits': { vi: 'Lợi ích phần mềm', en: 'Software Benefits' },
  'guide.hero.btn.compare': { vi: 'So sánh chi tiết', en: 'Detailed Comparison' },

  'guide.register.label': { vi: 'ĐĂNG KÝ', en: 'REGISTER' },
  'guide.register.title': { vi: 'Cách Đăng Ký Sử Dụng', en: 'How to Register' },
  'guide.register.sub': {
    vi: 'Liên hệ trực tiếp với chúng tôi qua một trong các kênh bên dưới để được hướng dẫn tạo tài khoản và bắt đầu sử dụng ForgeCore.',
    en: 'Contact us directly through one of the channels below to get account setup assistance and start using ForgeCore.'
  },
  'guide.step1.title': { vi: 'Liên hệ với chúng tôi', en: 'Contact Us' },
  'guide.step1.desc': {
    vi: 'Chọn một trong các kênh liên hệ bên dưới: Email, Zalo hoặc Facebook. Mô tả nhu cầu sử dụng của bạn.',
    en: 'Choose one of the contact channels below: Email, Zalo or Facebook. Describe your usage needs.'
  },
  'guide.step2.title': { vi: 'Tư vấn & Cấu hình', en: 'Consult & Configure' },
  'guide.step2.desc': {
    vi: 'Chúng tôi sẽ tư vấn gói dịch vụ phù hợp, thiết lập hệ thống và tạo tài khoản cho doanh nghiệp của bạn.',
    en: 'We will recommend a suitable service package, set up the system and create an account for your business.'
  },
  'guide.step3.title': { vi: 'Bắt đầu sử dụng', en: 'Start Using' },
  'guide.step3.desc': {
    vi: 'Đăng nhập vào hệ thống, được đào tạo sử dụng và bắt đầu quản lý doanh nghiệp ngay lập tức.',
    en: 'Log in to the system, receive training and start managing your business immediately.'
  },
  'guide.channel.email': { vi: 'Email', en: 'Email' },
  'guide.channel.email.desc': {
    vi: 'Gửi yêu cầu đăng ký qua email — chúng tôi sẽ phản hồi trong 24 giờ.',
    en: 'Send a registration request via email — we\'ll respond within 24 hours.'
  },
  'guide.channel.zalo': { vi: 'Zalo', en: 'Zalo' },
  'guide.channel.zalo.desc': {
    vi: 'Nhắn tin trực tiếp qua Zalo — tư vấn nhanh chóng, hỗ trợ tức thì.',
    en: 'Direct message via Zalo — quick consultation, instant support.'
  },
  'guide.channel.fb': { vi: 'Facebook', en: 'Facebook' },
  'guide.channel.fb.desc': {
    vi: 'Liên hệ qua Facebook Messenger — kết nối dễ dàng mọi lúc.',
    en: 'Contact via Facebook Messenger — easy connection anytime.'
  },

  'guide.benefits.label': { vi: 'LỢI ÍCH', en: 'BENEFITS' },
  'guide.benefits.title': { vi: 'Tại Sao Nên Dùng Phần Mềm<br>Quản Lý Doanh Nghiệp?', en: 'Why Use Enterprise<br>Management Software?' },
  'guide.benefits.sub': {
    vi: 'Phần mềm không chỉ thay thế giấy tờ — mà còn giúp doanh nghiệp vận hành thông minh hơn, nhanh hơn và chính xác hơn.',
    en: 'Software doesn\'t just replace paperwork — it helps businesses operate smarter, faster and more accurately.'
  },
  'guide.b1.title': { vi: 'Tiết kiệm thời gian', en: 'Save Time' },
  'guide.b1.desc': {
    vi: 'Tự động hóa quy trình nhập liệu, tạo phiếu, tính toán tồn kho — giảm đến <strong>80%</strong> thời gian xử lý so với thao tác thủ công.',
    en: 'Automate data entry, receipt creation, inventory calculation — reduce up to <strong>80%</strong> processing time compared to manual work.'
  },
  'guide.b2.title': { vi: 'Giảm sai sót', en: 'Reduce Errors' },
  'guide.b2.desc': {
    vi: 'Dữ liệu được tính toán tự động, đồng bộ real-time — loại bỏ hoàn toàn lỗi nhập sai, nhập trùng hay quên ghi chép.',
    en: 'Data automatically calculated, real-time sync — completely eliminate input errors, duplicates or missed records.'
  },
  'guide.b3.title': { vi: 'Ra quyết định nhanh', en: 'Faster Decisions' },
  'guide.b3.desc': {
    vi: 'Báo cáo, biểu đồ trực quan ngay trên dashboard — giúp lãnh đạo nắm bắt tình hình kinh doanh chỉ trong vài giây.',
    en: 'Visual reports and charts right on the dashboard — helping leaders grasp business status in seconds.'
  },
  'guide.b4.title': { vi: 'An toàn & Bảo mật', en: 'Safe & Secure' },
  'guide.b4.desc': {
    vi: 'Dữ liệu được lưu trữ an toàn trên hệ thống, phân quyền truy cập chi tiết — không lo mất mát hay rò rỉ thông tin.',
    en: 'Data stored securely on the system, detailed access control — no worries about data loss or leaks.'
  },
  'guide.b5.title': { vi: 'Truy cập mọi lúc', en: 'Access Anywhere' },
  'guide.b5.desc': {
    vi: 'Sử dụng trên máy tính, điện thoại hoặc máy tính bảng — quản lý kho hàng và theo dõi kinh doanh ở bất kỳ đâu.',
    en: 'Use on computer, phone or tablet — manage inventory and track business from anywhere.'
  },
  'guide.b6.title': { vi: 'Phối hợp nhóm hiệu quả', en: 'Effective Teamwork' },
  'guide.b6.desc': {
    vi: 'Nhiều người cùng làm việc trên một hệ thống — dữ liệu cập nhật đồng bộ, không bị chồng chéo hay mất thông tin.',
    en: 'Multiple people working on one system — data synced in real-time, no overlaps or lost information.'
  },

  'guide.compare.label': { vi: 'SO SÁNH', en: 'COMPARISON' },
  'guide.compare.title': { vi: 'Phần Mềm vs. Quản Lý Truyền Thống', en: 'Software vs. Traditional Management' },
  'guide.compare.sub': {
    vi: 'Xem rõ sự khác biệt giữa việc sử dụng phần mềm ForgeCore và phương pháp quản lý thủ công truyền thống.',
    en: 'See the clear differences between using ForgeCore software and traditional manual management methods.'
  },
  'guide.compare.th.criteria': { vi: 'Tiêu chí', en: 'Criteria' },
  'guide.compare.th.old': { vi: 'Thủ công / Excel', en: 'Manual / Excel' },
  'guide.compare.th.new': { vi: 'ForgeCore', en: 'ForgeCore' },

  'guide.cta.title': { vi: 'Sẵn sàng chuyển đổi cách quản lý?', en: 'Ready to transform your management?' },
  'guide.cta.desc': {
    vi: 'Liên hệ ngay để được tư vấn miễn phí và trải nghiệm ForgeCore — giải pháp quản lý doanh nghiệp hiện đại.',
    en: 'Contact us now for a free consultation and experience ForgeCore — modern enterprise management solution.'
  },
  'guide.cta.btn.register': { vi: 'Đăng ký ngay', en: 'Register Now' },
  'guide.cta.btn.products': { vi: 'Xem sản phẩm', en: 'View Products' },
  'guide.cta.btn.home': { vi: 'Về trang chủ', en: 'Back to Home' },

  'guide.compare.r1.th': { vi: 'Nhập liệu', en: 'Data Entry' },
  'guide.compare.r1.old': { vi: 'Ghi tay, nhập thủ công vào sổ sách hoặc Excel — dễ sai sót, mất thời gian', en: 'Manual writing or Excel input — error-prone, time-consuming' },
  'guide.compare.r1.new': { vi: 'Nhập một lần trên hệ thống — dữ liệu tự động đồng bộ mọi nơi', en: 'Single input on system — data syncs everywhere automatically' },

  'guide.compare.r2.th': { vi: 'Tồn kho', en: 'Inventory' },
  'guide.compare.r2.old': { vi: 'Kiểm đếm thủ công, không biết real-time — dễ bị lệch số liệu', en: 'Manual counting, no real-time status — prone to data mismatch' },
  'guide.compare.r2.new': { vi: 'Cập nhật tự động khi nhập/xuất kho — luôn chính xác theo thời gian thực', en: 'Auto updates upon import/export — always accurate in real-time' },

  'guide.compare.r3.th': { vi: 'Tạo phiếu', en: 'Receipt Creation' },
  'guide.compare.r3.old': { vi: 'Viết phiếu tay hoặc copy template Excel — chậm, dễ nhầm', en: 'Handwritten receipts or Excel templates — slow, easy to confuse' },
  'guide.compare.r3.new': { vi: 'Tạo phiếu tự động, mã phiếu tự sinh — chỉ vài click', en: 'Auto receipt creation, auto-generated ID — just a few clicks' },

  'guide.compare.r4.th': { vi: 'Báo cáo', en: 'Reporting' },
  'guide.compare.r4.old': { vi: 'Tự tổng hợp bằng tay, mất hàng giờ — khó đảm bảo chính xác', en: 'Manual compilation, takes hours — hard to ensure accuracy' },
  'guide.compare.r4.new': { vi: 'Báo cáo tự động, biểu đồ trực quan — xem ngay trên dashboard', en: 'Auto reports, visual charts — view instantly on dashboard' },

  'guide.compare.r5.th': { vi: 'Tìm kiếm', en: 'Search' },
  'guide.compare.r5.old': { vi: 'Lật sổ, dò file Excel — mất thời gian, khó tra cứu khi dữ liệu lớn', en: 'Flipping books, scanning Excel — time-consuming, hard for large data' },
  'guide.compare.r5.new': { vi: 'Tìm kiếm tức thì theo tên, mã, danh mục — kết quả trong giây', en: 'Instant search by name, code, category — results in seconds' },

  'guide.compare.r6.th': { vi: 'Bảo mật', en: 'Security' },
  'guide.compare.r6.old': { vi: 'Sổ sách có thể bị mất, hỏng, không kiểm soát người xem', en: 'Books can be lost, damaged, no access control' },
  'guide.compare.r6.new': { vi: 'Dữ liệu mã hóa, phân quyền truy cập, nhật ký theo dõi hành vi', en: 'Encrypted data, access control, audit logs' },

  'guide.compare.r7.th': { vi: 'Cảnh báo', en: 'Alerts' },
  'guide.compare.r7.old': { vi: 'Không có — chỉ phát hiện khi đã hết hàng hoặc gặp sự cố', en: 'None — only discovered when out of stock or issues occur' },
  'guide.compare.r7.new': { vi: 'Cảnh báo tự động khi tồn kho thấp, phiếu mới, hóa đơn quá hạn', en: 'Auto alerts for low stock, new receipts, overdue invoices' },

  'guide.compare.r8.th': { vi: 'Làm việc nhóm', en: 'Teamwork' },
  'guide.compare.r8.old': { vi: 'Truyền tay sổ sách, gửi file qua email — dễ chồng chéo phiên bản', en: 'Passing books, emailing files — easy version conflicts' },
  'guide.compare.r8.new': { vi: 'Nhiều người dùng cùng lúc — dữ liệu cập nhật đồng bộ, không xung đột', en: 'Multiple users simultaneously — synced data, no conflicts' },

  'guide.compare.r9.th': { vi: 'Chi phí vận hành', en: 'Operating Cost' },
  'guide.compare.r9.old': { vi: 'Tốn giấy, in ấn, nhân sự kiểm kê — chi phí ẩn tích lũy lớn', en: 'Costs of paper, printing, inventory staff — large hidden costs' },
  'guide.compare.r9.new': { vi: 'Giảm nhân sự xử lý thủ công, tiết kiệm giấy và thời gian', en: 'Reduce manual staff, save paper and time' }
,

  // About Page
  'products.about.title': { vi: 'Khám phá <span class="accent">ForgeCore</span>', en: 'Discover <span class="accent">ForgeCore</span>' },
  'about.sub': { vi: 'Hệ thống quản lý kho hàng và bán hàng toàn diện, giúp doanh nghiệp tối ưu quy trình và nắm bắt mọi thông tin chỉ trên một nền tảng duy nhất.', en: 'Comprehensive warehouse and sales management system, helping businesses optimize processes and capture all information on a single platform.' },
  'about.p1': { vi: 'Trong bối cảnh kinh doanh hiện đại, việc quản lý doanh nghiệp không chỉ dừng lại ở những con số khô khan. Tại <strong>HeavenForge Tech</strong>, chúng tôi hiểu rằng mỗi quyết định của bạn đều cần một nền tảng dữ liệu vững chắc, trực quan và an toàn. Đó là lý do <strong>ForgeCore</strong> ra đời — không chỉ là một phần mềm, mà là một người trợ lý đắc lực đồng hành cùng sự phát triển của bạn.', en: 'In the modern business context, enterprise management is more than just dry numbers. At <strong>HeavenForge Tech</strong>, we understand that every decision needs a solid, visual, and secure data foundation. That is why <strong>ForgeCore</strong> was born — not just software, but a powerful assistant accompanying your growth.' },
  'about.toc': { vi: 'Mục lục', en: 'Table of Contents' },
  'about.toc.1': { vi: '1. Bức tranh toàn cảnh', en: '1. The Big Picture' },
  'about.toc.2': { vi: '2. Bảo mật & Phân quyền', en: '2. Security & Authorization' },
  'about.toc.3': { vi: '3. Dấu vết hệ thống', en: '3. System Audit Trails' },
  'about.toc.4': { vi: '4. Tự động hóa nhập liệu', en: '4. Automated Data Entry' },
  'about.toc.5': { vi: '5. Linh hoạt & Đa ngôn ngữ', en: '5. Flexibility & Multilingual' },
  'about.h2.1': { vi: '1. Bức tranh toàn cảnh trong tầm tay', en: '1. The Big Picture at Your Fingertips' },
  'about.p2.1': { vi: 'Hãy tưởng tượng bạn bước vào văn phòng vào mỗi buổi sáng, thay vì phải lật giở từng trang báo cáo hay mở hàng tá file Excel, bạn chỉ cần mở bảng điều khiển (Dashboard) của ForgeCore. Mọi thông số quan trọng nhất của doanh nghiệp đều hiện ra sống động. Hệ thống tự động tổng hợp số lượng vật tư sắp hết, thống kê chi tiết các phiếu nhập, phiếu xuất và vẽ nên bức tranh doanh thu thông qua các biểu đồ trực quan. Bạn hoàn toàn làm chủ dòng chảy của dữ liệu chỉ qua vài cú click chuột.', en: 'Imagine stepping into your office every morning, instead of flipping through report pages or opening dozens of Excel files, you just open the ForgeCore Dashboard. All crucial business metrics come alive. The system automatically compiles low-stock items, details import/export receipts, and paints a revenue picture via intuitive charts. You fully master the data flow with just a few clicks.' },
  'about.h2.2': { vi: '2. An tâm tuyệt đối với cơ chế bảo mật và phân quyền', en: '2. Absolute Peace of Mind with Security & Authorization' },
  'about.p2.2': { vi: 'Khi quy mô nhân sự mở rộng, bài toán phân quyền trở thành thách thức lớn. Hệ thống bảo mật của chúng tôi được thiết kế với tư duy <em>"đúng người, đúng việc"</em>. Cơ chế phân quyền thông minh cho phép người quản lý dễ dàng thiết lập giới hạn truy cập cho từng phòng ban, từng nhân viên. Dữ liệu nhạy cảm được bảo vệ nghiêm ngặt, ngăn chặn những can thiệp ngoài ý muốn, đồng thời vẫn đảm bảo sự trơn tru trong luồng công việc của một nhóm làm việc đa chức năng.', en: 'As staffing scales, authorization becomes a major challenge. Our security system is designed with a <em>"right person, right job"</em> mindset. Smart RBAC allows managers to easily set access limits per department or employee. Sensitive data is strictly protected, preventing unwanted interference while ensuring smooth workflows for cross-functional teams.' },
  'about.h2.3': { vi: '3. Minh bạch mọi dấu vết với nhật ký hoạt động', en: '3. Total Transparency with Activity Logs' },
  'about.p2.3': { vi: 'Sự minh bạch là chìa khóa của niềm tin. Với tính năng theo dõi qua nhật ký hoạt động, mọi thao tác dù là nhỏ nhất của các tài khoản đều được hệ thống cẩn thận ghi chép lại. Ai đã xóa phiếu xuất kho này? Ai vừa chỉnh sửa thông tin nhà cung cấp? Tất cả thay đổi đều có thể được tra cứu lại lịch sử một cách chi tiết. Điều này giúp cho việc giám sát trở nên trực quan hơn bao giờ hết và loại bỏ hoàn toàn những rủi ro về thất thoát thông tin.', en: 'Transparency is the key to trust. With activity logging, every action, no matter how small, is carefully recorded. Who deleted this export receipt? Who edited supplier info? All changes can be traced back in detail. This makes supervision more visual than ever and completely eliminates risks of information loss.' },
  'about.h2.4': { vi: '4. Giải phóng sức lao động với tự động hóa nhập liệu', en: '4. Free Up Labor with Automated Data Entry' },
  'about.p2.4': { vi: 'Chúng tôi biết rằng việc phải nhập liệu thủ công hàng trăm mã hàng hóa là một công việc nhàm chán và dễ dẫn đến sai sót. Tính năng <strong>Nhập liệu từ Excel</strong> của chúng tôi được sinh ra để thay đổi điều đó. Chỉ với một cú click, phần mềm sẽ tự động nhận diện các cột, trích xuất dữ liệu hàng loạt từ file Excel của bạn. Thông minh hơn, hệ thống sẽ tự động rà soát, phát hiện và cảnh báo ngay lập tức nếu có bất kỳ sự trùng lặp dữ liệu nào, giúp bạn tiết kiệm hàng giờ đồng hồ làm việc.', en: 'We know manual data entry for hundreds of items is tedious and error-prone. Our <strong>Excel Import</strong> feature was born to change that. With just one click, the software auto-detects columns and extracts bulk data from your Excel file. Smarter still, the system auto-reviews, detects, and instantly alerts on any data duplication, saving you hours of work.' },
  'about.h2.5': { vi: '5. Truy cập mọi nơi, trải nghiệm đa ngôn ngữ', en: '5. Access Anywhere, Multilingual Experience' },
  'about.p2.5a': { vi: 'Sự linh hoạt là yếu tố sống còn trong thời đại số. Hệ thống của chúng tôi được tối ưu hóa để hoạt động mượt mà không chỉ trên máy tính, mà còn trên điện thoại di động và máy tính bảng. Bất kể bạn đang đi công tác hay ngồi tại quán cà phê, bạn vẫn có thể duyệt đơn hàng và theo dõi tồn kho theo thời gian thực.', en: 'Flexibility is vital in the digital age. Our system is optimized to run smoothly not just on desktops, but also on mobiles and tablets. Whether you are on a business trip or sitting in a cafe, you can still browse orders and track real-time inventory.' },
  'about.p2.5b': { vi: 'Không dừng lại ở đó, ForgeCore cung cấp trải nghiệm đa ngôn ngữ linh hoạt cùng khả năng tùy chỉnh định dạng ngày tháng, tiền tệ. Tất cả nhằm mục đích mang lại cảm giác thân thuộc và phù hợp nhất với quy mô, thói quen của doanh nghiệp bạn trên con đường hội nhập toàn cầu.', en: 'Beyond that, ForgeCore provides a flexible multilingual experience alongside customizable date and currency formats. All aimed at bringing the most familiar and suitable feel to your business scale and habits on the path to global integration.' },

  // Usage Page
  'usage.title': { vi: 'Hướng Dẫn Sử Dụng <span class="accent">ForgeCore</span>', en: 'User Guide for <span class="accent">ForgeCore</span>' },
  'usage.sub': { vi: 'Cùng điểm qua luồng thao tác cơ bản để đưa doanh nghiệp của bạn vào vận hành trơn tru và hiệu quả.', en: 'Let\'s review the basic workflow to get your business running smoothly and efficiently.' },
  'usage.p1': { vi: 'Chào mừng bạn đến với hướng dẫn sử dụng <strong>ForgeCore</strong>. Dưới đây là các bước thao tác cơ bản nhất giúp bạn nhanh chóng làm quen và đưa hệ thống vào vận hành thực tế cho doanh nghiệp của mình một cách trơn tru.', en: 'Welcome to the <strong>ForgeCore</strong> user guide. Below are the most basic steps to help you quickly get acquainted and put the system into practical operation for your business smoothly.' },
  'usage.toc': { vi: 'Mục lục', en: 'Table of Contents' },
  'usage.toc.1': { vi: '1. Khởi tạo & Thiết lập', en: '1. Initialization & Setup' },
  'usage.toc.2': { vi: '2. Thêm mới vật tư', en: '2. Add New Materials' },
  'usage.toc.3': { vi: '3. Quản lý kho', en: '3. Inventory Management' },
  'usage.toc.4': { vi: '4. Báo cáo phân tích', en: '4. Analytical Reports' },
  'usage.h2.1': { vi: '1. Khởi tạo tài khoản và thiết lập thông tin', en: '1. Account Initialization and Information Setup' },
  'usage.p2.1a': { vi: 'Ngay sau khi nhận được tài khoản từ hệ thống, bước đầu tiên và bắt buộc là bạn cần <strong>đổi mật khẩu lần đầu</strong> để đảm bảo an toàn tuyệt đối cho dữ liệu doanh nghiệp.', en: 'Right after receiving your account from the system, the first mandatory step is to <strong>change your password</strong> to ensure absolute safety for business data.' },
  'usage.p2.1b': { vi: 'Sau khi đổi mật khẩu và đăng nhập thành công, hệ thống sẽ tự động điều chỉnh giao diện hiển thị các tính năng dựa trên vai trò phân quyền của bạn. Tiếp theo, hãy truy cập phần <strong>Cài đặt</strong> để thiết lập các thông số chung. Bạn có thể tùy chỉnh các cấu hình quan trọng như tiền tố cho mã phiếu xuất/nhập kho (ví dụ: <code>PX-</code>, <code>PN-</code>), hay chọn định dạng tiền tệ (VNĐ, USD) sao cho phù hợp với thói quen kinh doanh của tổ chức nhất.', en: 'After successfully changing the password and logging in, the system will auto-adjust the UI features based on your authorized role. Next, access <strong>Settings</strong> to configure general parameters. You can customize important configs like prefixes for import/export receipts (e.g., <code>PX-</code>, <code>PN-</code>), or choose the currency format (VND, USD) to best suit your organization\'s habits.' },
  'usage.h2.2': { vi: '2. Thêm Mới Vật Tư Dễ Dàng', en: '2. Add Materials Easily' },
  'usage.p2.2': { vi: 'Bước tiếp theo để hệ thống có thể hoạt động là đưa dữ liệu hàng hóa, vật tư vào danh mục. Để làm điều này, bạn có thể thực hiện theo hai cách:', en: 'The next step for the system to operate is to input goods and material data into the catalog. You can do this in two ways:' },
  'usage.li.2a': { vi: '<strong>Nhập thủ công:</strong> Bấm vào nút "Thêm mới" và điền thông tin chi tiết cho từng loại vật tư.', en: '<strong>Manual Entry:</strong> Click "Add New" and fill in the details for each material.' },
  'usage.li.2b': { vi: '<strong>Nhập tự động qua Excel:</strong> Tải lên một file danh sách Excel có sẵn. ForgeCore sẽ thông minh tự động nhận diện các cột dữ liệu (như tên hàng hóa, mã SKU, danh mục, đơn vị tính, số lượng) và cập nhật hàng loạt vào hệ thống chỉ trong vài giây.', en: '<strong>Auto Import via Excel:</strong> Upload an existing Excel list. ForgeCore will smartly detect data columns (like item name, SKU, category, unit, quantity) and bulk update the system in seconds.' },
  'usage.h2.3': { vi: '3. Quản Lý Giao Dịch Kho', en: '3. Inventory Transaction Management' },
  'usage.p2.3': { vi: 'Sau khi dữ liệu vật tư đã sẵn sàng, bạn có thể bắt đầu xử lý các giao dịch hàng ngày. Mỗi khi có lô hàng mới nhập về hoặc xuất đi, bạn chỉ cần điều hướng đến mục <strong>Phiếu Kho</strong> và tạo lệnh tương ứng. Ngay sau khi phiếu được duyệt và hoàn thành, số lượng tồn kho của các mặt hàng liên quan sẽ tự động được cộng hoặc trừ tương ứng theo thời gian thực. Điều này đảm bảo số liệu trên phần mềm luôn khớp chính xác tuyệt đối với số lượng thực tế trong kho.', en: 'Once material data is ready, you can start processing daily transactions. Whenever a new shipment arrives or leaves, simply navigate to <strong>Warehouse Receipts</strong> and create the corresponding order. Once the receipt is approved and completed, the related inventory quantities will auto-adjust in real-time. This ensures software data perfectly matches actual warehouse quantities.' },
  'usage.h2.4': { vi: '4. Báo Cáo Phân Tích Kịp Thời', en: '4. Timely Analytical Reports' },
  'usage.p2.4': { vi: 'Nhờ vào việc các giao dịch được ghi nhận liên tục, trang <strong>Báo Cáo</strong> sẽ trở thành công cụ đắc lực của bạn. Tại đây, bạn có thể dễ dàng xem lại toàn bộ hoạt động kinh doanh, xuất nhập tồn theo ngày, tháng hoặc năm. Các số liệu được trình bày dưới dạng biểu đồ sinh động giúp bạn nhanh chóng nắm bắt xu hướng. Khi cần thiết, bạn có thể xuất báo cáo ra file Excel với đầy đủ màu sắc, định dạng chuẩn chỉnh để sử dụng cho các cuộc họp quan trọng hoặc gửi đối tác.', en: 'Because transactions are continuously recorded, the <strong>Reports</strong> page becomes your powerful tool. Here, you can easily review all business activities and inventory by day, month, or year. Metrics are presented in vivid charts helping you quickly grasp trends. When needed, you can export color-coded, properly formatted Excel reports for key meetings or partners.' }

};

// ===== i18n Engine =====
const I18N_KEY = 'hft-lang';

const ROUTE_PAIRS = [
  { vi: '/', en: '/en/' },
  { vi: '/products/', en: '/en/products/' },
  { vi: '/products/about/', en: '/en/products/about/' },
  { vi: '/products/usage/', en: '/en/products/usage/' },
  { vi: '/guide/', en: '/en/guide/' },
  { vi: '/contact/', en: '/en/contact/' }
];

function normalizeRoutePath(pathname) {
  let p = (pathname || '/').replace(/\/index\.html$/i, '/');
  if (!p.endsWith('/')) p += '/';
  return p;
}

function getPageNativeLang() {
  if (typeof window !== 'undefined' && window.location && /^\/en(\/|$)/i.test(window.location.pathname || '')) {
    return 'en';
  }
  if (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang === 'en') {
    return 'en';
  }
  return 'vi';
}

function getLang() {
  if (typeof window !== 'undefined' && window.location) {
    if (window.location.protocol !== 'file:') {
      return getPageNativeLang();
    }
  }
  return localStorage.getItem(I18N_KEY) || getPageNativeLang();
}

function setLang(lang) {
  localStorage.setItem(I18N_KEY, lang);

  if (typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:') {
    const currentPath = normalizeRoutePath(window.location.pathname);
    const pair = ROUTE_PAIRS.find(function (r) {
      return r.vi === currentPath || r.en === currentPath;
    });
    if (pair) {
      const targetPath = lang === 'en' ? pair.en : pair.vi;
      if (targetPath !== currentPath) {
        window.location.href = targetPath + (window.location.hash || '');
        return;
      }
    }
  }

  applyLang(lang);
}

function applyLang(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    const t = TRANSLATIONS[key];
    if (t && t[lang]) {
      const hasDropdown = !!el.querySelector('.dropdown-icon');
      el.innerHTML = hasDropdown
        ? t[lang] + ' <span class="dropdown-icon">▾</span>'
        : t[lang];
    }
  });

  // Update lang toggle button
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.textContent = lang === 'vi' ? 'EN' : 'VI';
    btn.setAttribute('title', lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt');
  }
}

// Init on page load
document.addEventListener('DOMContentLoaded', function () {
  var params = typeof window !== 'undefined' && window.location ? new URLSearchParams(window.location.search) : null;
  var queryLang = params ? params.get('lang') : null;
  if (queryLang === 'en' || queryLang === 'vi') {
    applyLang(queryLang);
    return;
  }

  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
    applyLang(getLang());
    return;
  }

  applyLang(getPageNativeLang());
});
