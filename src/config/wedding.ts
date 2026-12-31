/**
 * ============================================================================
 *  CẤU HÌNH THIỆP CƯỚI ONLINE — PHẠM VĂN THỊNH & NGUYỄN LAN HƯƠNG
 * ============================================================================
 */

export type Photo = { src: string; alt: string; width: number; height: number };

export type StoryChapter = { title: string; date: string; text: string; photo: Photo };

export type WeddingEvent = {
  id: string;
  name: string;
  start: string;
  end: string;
  venue: string;
  address: string;
  description: string;
  dressCode: string;
  photo: Photo;
};

export type Person = { name: string; role: string };

const localImg = (file: string, alt: string, width = 1467, height = 2200): Photo => ({
  src: `/images/curated/${file}`,
  alt,
  width,
  height,
});

export const wedding = {
  siteUrl: process.env.NEXT_SITE_URL ?? "http://localhost:3000",
  timeZone: "Asia/Ho_Chi_Minh",

  bride: { firstName: "Lan Hương", fullName: "Nguyễn Lan Hương" },
  groom: { firstName: "Phạm Thịnh", fullName: "Phạm Văn Thịnh" },
  initials: { bride: "H", groom: "T" },
  hashtag: "#ThinhHuong2027",

  /** Ngày giờ Lễ Thành Hôn (Chủ Nhật 17/01/2027 — 10/12 năm Bính Ngọ) */
  weddingDate: "2027-01-17T09:30:00+07:00",
  lunarDate: "Tức ngày 10 tháng 12 năm Bính Ngọ",
  city: "Hưng Yên & Hải Phòng",

  invitation: {
    preTitle: "Trân trọng báo tin Lễ Thành Hôn",
    line: "Trọn một lời hẹn, vẹn một đời thương. Trân trọng kính mời bạn đến dự Lễ Thành Hôn của chúng mình và cùng chia sẻ niềm hạnh phúc trọn vẹn nhất.",
    boxLine: "Trọn một lời hẹn, vẹn một đời thương",
  },

  /** Lời thơ / thông điệp hiển thị ở phần Verse và Footer */
  verse: {
    text: "Trọn một lời hẹn, vẹn một đời thương. Giữa muôn vàn khoảnh khắc của cuộc đời, điều hạnh phúc nhất là tìm thấy một người cùng nắm tay đi qua mọi mùa nắng gió.",
    reference: "Phạm Thịnh & Lan Hương · 17.01.2027",
    footerText: "Cảm ơn bạn đã ghé thăm tấm thiệp nhỏ này. Sự hiện diện và lời chúc của bạn là món quà ý nghĩa nhất với chúng mình.",
    footerReference: "With love · Thịnh & Hương",
    photo: localImg("verse-bg.webp", "Phạm Thịnh & Lan Hương trong ánh nắng chiều", 2200, 1467),
    loaderText: "Trọn một lời hẹn, vẹn một đời thương.",
    loaderReference: "17 · 01 · 2027",
  },

  music: {
    src: "https://assets.ngaychungdoi.com/mp3/5f4c5139-a13a-4ff0-82a2-e3a61240042f.mp3",
    volume: 0.45,
    playOnOpen: true,
  },

  story: [
    {
      title: "Chú rể Phạm Văn Thịnh",
      date: "Út Nam · Hưng Yên",
      text: "Tính cách hài hước, vui vẻ và luôn mang tiếng cười đến mọi người. Luôn là chỗ dựa ấm áp và bình yên cho những người thân yêu.",
      photo: localImg("military-01.webp", "Chú rể Phạm Văn Thịnh trong lễ phục cùng Cô dâu Nguyễn Lan Hương"),
    },
    {
      title: "Cô dâu Nguyễn Lan Hương",
      date: "Út Nữ · Hải Phòng",
      text: "Là người chăm chỉ, kiên nhẫn và luôn giữ nụ cười trên môi. Thích nấu ăn và dành trọn thời gian yêu thương cho gia đình.",
      photo: localImg("bride-solo.webp", "Cô dâu Nguyễn Lan Hương rạng rỡ trong váy cưới"),
    },
    {
      title: "Hành trình yêu thương",
      date: "Our Story",
      text: "Từ những ngày bình yên giản dị đến khoảnh khắc nắm tay nhau bước sang chương mới của cuộc đời — mọi kỷ niệm bên nhau đều là món quà quý giá nhất.",
      photo: localImg("outdoor-handkiss.webp", "Khoảnh khắc ngọt ngào của Thịnh & Hương"),
    },
    {
      title: "Ngày chung đôi",
      date: "17 Tháng 01, 2027",
      text: "Tức ngày 10 tháng 12 năm Bính Ngọ. Chúng mình vô cùng hạnh phúc được đón tiếp gia đình, họ hàng và bạn bè thân thiết đến chung vui trong ngày trọng đại.",
      photo: localImg("outdoor-veil.webp", "Khoảnh khắc lãng mạn dưới tấm voan cưới"),
    },
  ] satisfies StoryChapter[],

  events: [
    {
      id: "welcome",
      name: "Đón khách",
      start: "2027-01-17T07:00:00+07:00",
      end: "2027-01-17T09:30:00+07:00",
      venue: "Tư gia nhà trai",
      address: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
      description: "Đón tiếp họ hàng, bạn bè và người thân đến chung vui, thưởng trà và gửi lời chúc phúc đầu ngày.",
      dressCode: "Trang phục lịch sự · Màu pastel",
      photo: localImg("aodai-wide.webp", "Đón khách trong tà áo dài đỏ truyền thống", 2200, 1467),
    },
    {
      id: "ceremony",
      name: "Lễ Thành Hôn",
      start: "2027-01-17T11:00:00+07:00",
      end: "2027-01-17T11:30:00+07:00",
      venue: "Tư gia nhà trai",
      address: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
      description: "Nghi thức Lễ Thành Hôn thiêng liêng trước sự chứng kiến của hai bên gia đình, họ hàng và bạn bè thân thiết (10/12 năm Bính Ngọ).",
      dressCode: "Trang phục lịch sự · Be, Trắng, Hồng pastel",
      photo: localImg("studio-ring.webp", "Khoảnh khắc trao nhẫn Lễ Thành Hôn"),
    },
    {
      id: "photos",
      name: "Chụp ảnh lưu niệm",
      start: "2027-01-17T11:30:00+07:00",
      end: "2027-01-17T12:00:00+07:00",
      venue: "Tư gia nhà trai",
      address: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
      description: "Cùng cô dâu chú rể lưu giữ những khung hình kỷ niệm rạng rỡ nhất bên gia đình và bạn bè.",
      dressCode: "Trang phục lịch sự · Màu pastel",
      photo: localImg("studio-classic.webp", "Chụp ảnh lưu niệm ngày cưới"),
    },
    {
      id: "reception",
      name: "Khai tiệc chung vui",
      start: "2027-01-17T12:00:00+07:00",
      end: "2027-01-17T15:00:00+07:00",
      venue: "Tư gia nhà trai",
      address: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
      description: "Nâng ly chúc mừng hạnh phúc và cùng thưởng thức bữa tiệc ấm cúng thân mật bên gia đình hai họ.",
      dressCode: "Trang phục lịch sự · Màu pastel",
      photo: localImg("verse-bg.webp", "Khai tiệc chung vui cùng hai họ", 2200, 1467),
    },
  ] satisfies WeddingEvent[],

  /** Nghi thức hiện ra trong cảnh 3D lễ đường */
  ceremonyProgram: [
    "07:00 · Đón khách & thưởng trà",
    "09:30 · Rước dâu & Làm lễ gia tiên",
    "11:00 · Cử hành Lễ Thành Hôn",
    "11:30 · Trao nhẫn & Chụp ảnh lưu niệm",
    "12:00 · Khai tiệc chung vui cùng hai họ",
  ],

  venues: [
    {
      id: "groom-home",
      label: "Nhà trai · Lễ Thành Hôn",
      name: "Tư gia nhà trai",
      address: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
      mapsQuery: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
      mapsUrl: "https://maps.app.goo.gl/sLncGcD7VGeZRg8b6",
      note: "Chủ Nhật, 17/01/2027 · 09:30 (Tức 10/12 năm Bính Ngọ). Gia đình hân hạnh đón tiếp quý khách.",
    },
    {
      id: "bride-home",
      label: "Nhà gái · Tư gia",
      name: "Tư gia nhà gái",
      address: "TDP Mật Sơn, P. Chu Văn An, TP. Hải Phòng",
      mapsQuery: "TDP Mật Sơn, P. Chu Văn An, TP. Hải Phòng",
      mapsUrl: "https://maps.app.goo.gl/unAwuxbUoyLMdAcLA",
      note: "Chủ Nhật, 17/01/2027 (Tức 10/12 năm Bính Ngọ). Rất hân hạnh được đón tiếp quý khách.",
    },
  ],

  travelTips: [
    {
      title: "Thời gian tổ chức",
      text: "Chủ Nhật, ngày 17 tháng 01 năm 2027 (tức ngày 10 tháng 12 năm Bính Ngọ). Đón khách từ 07:00 và chính lễ lúc 09:30 – 11:00.",
    },
    {
      title: "Trang phục gợi ý",
      text: "Quý khách vui lòng mặc trang phục lịch sự. Các tông màu pastel nhẹ nhàng như Be, Trắng, Hồng pastel được khuyến khích.",
    },
    {
      title: "Liên hệ hỗ trợ",
      text: "Nếu cần chỉ đường hoặc hỗ trợ di chuyển, quý khách có thể gọi trực tiếp cho Chú rể (0345 476 563) hoặc Cô dâu (0345 818 697).",
    },
  ],

  weddingParty: {
    officiant: { name: "Phạm Văn Thịnh & Nguyễn Lan Hương", role: "Trân trọng kính mời" },
    bride: [
      { name: "Nguyễn Văn Tưởng", role: "Thân phụ cô dâu" },
      { name: "Tô Thị Oanh", role: "Thân mẫu cô dâu" },
    ] satisfies Person[],
    groom: [
      { name: "Phạm Văn Dư", role: "Thân phụ chú rể" },
      { name: "Nguyễn Thị Len", role: "Thân mẫu chú rể" },
    ] satisfies Person[],
    photos: {
      bride: localImg("bride-studio.webp", "Cô dâu Nguyễn Lan Hương"),
      groom: localImg("military-02.webp", "Chú rể Phạm Văn Thịnh & Cô dâu Nguyễn Lan Hương"),
    },
  },

  families: {
    bride: {
      title: "Con gái út của Ông Bà",
      parents: "Nguyễn Văn Tưởng & Tô Thị Oanh",
      home: "TDP Mật Sơn, P. Chu Văn An, TP. Hải Phòng",
    },
    groom: {
      title: "Con trai út của Ông Bà",
      parents: "Phạm Văn Dư & Nguyễn Thị Len",
      home: "Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên",
    },
  },

  gallery: [
    localImg("hero-couple.webp", "Nắm tay nhau đi hết cuộc đời"),
    localImg("outdoor-01.webp", "Nụ cười hạnh phúc"),
    localImg("studio-classic.webp", "Cổ điển & sang trọng"),
    localImg("outdoor-kiss.webp", "Khoảnh khắc dịu dàng"),
    localImg("military-01.webp", "Sắc xanh quân phục & váy trắng"),
    localImg("bride-solo.webp", "Nàng dâu rạng rỡ"),
    localImg("studio-rose.webp", "Đóa hồng ngày chung đôi"),
    localImg("outdoor-handkiss.webp", "Nụ hôn tay ngọt ngào"),
    localImg("studio-ring.webp", "Lời hẹn ước trăm năm"),
    localImg("outdoor-bench.webp", "Bình yên bên nhau"),
    localImg("outdoor-playful.webp", "Khoảnh khắc tinh nghịch"),
    localImg("outdoor-veil.webp", "Dưới tấm voan trắng"),
  ] satisfies Photo[],

  bankAccounts: {
    groom: {
      sideLabel: "Nhà trai",
      bankName: "MBBank",
      bankBin: "970422",
      accountNumber: "140720036789",
      accountName: "PHAM VAN THINH",
      qrUrl: "https://img.vietqr.io/image/970422-140720036789-compact.png?addInfo=Chuc%20mung%20hanh%20phuc%20Thinh%20Huong&accountName=PHAM%20VAN%20THINH",
    },
    bride: {
      sideLabel: "Nhà gái",
      bankName: "BIDV",
      bankBin: "970418",
      accountNumber: "4610214999",
      accountName: "NGUYEN LAN HUONG",
      qrUrl: "https://img.vietqr.io/image/970418-4610214999-compact.png?addInfo=Chuc%20mung%20hanh%20phuc%20Thinh%20Huong&accountName=NGUYEN%20LAN%20HUONG",
    },
  },

  registry: {
    message: "Sự hiện diện của bạn là món quà ý nghĩa nhất. Mọi yêu thương từ xa xin gửi về cho cô dâu & chú rể.",
    links: [
      { label: "MBBank · PHAM VAN THINH (140720036789)", href: "https://img.vietqr.io/image/970422-140720036789-compact.png" },
      { label: "BIDV · NGUYEN LAN HUONG (4610214999)", href: "https://img.vietqr.io/image/970418-4610214999-compact.png" },
    ],
    photo: localImg("studio-ring.webp", "Hộp mừng cưới Thịnh & Hương"),
  },

  livestream: {
    enabled: false,
    text: "",
    url: "",
    platform: "",
    photo: localImg("verse-bg.webp", "Thịnh & Hương", 2200, 1467),
  },

  faqs: [
    {
      q: "Lễ Thành Hôn diễn ra vào thời gian nào?",
      a: "Lễ Thành Hôn được tổ chức vào Chủ Nhật, ngày 17/01/2027 (tức ngày 10/12 năm Bính Ngọ). Đón khách từ 07:00, chính lễ lúc 11:00 và khai tiệc lúc 12:00.",
    },
    {
      q: "Trang phục tham dự có yêu cầu gì không?",
      a: "Quý khách vui lòng mặc trang phục lịch sự. Các gam màu pastel nhẹ nhàng như Be, Trắng và Hồng pastel rất được khuyến khích.",
    },
    {
      q: "Địa chỉ tư gia hai bên ở đâu?",
      a: "Nhà trai tại Thôn Canh Hoạch, xã Tiên Hoa, tỉnh Hưng Yên. Nhà gái tại TDP Mật Sơn, P. Chu Văn An, TP. Hải Phòng. Bạn có thể bấm nút Chỉ đường ở mục Địa điểm.",
    },
    {
      q: "Tôi có thể gửi lời chúc hoặc xác nhận tham dự bằng cách nào?",
      a: "Bạn có thể điền trực tiếp vào mục Xác nhận tham dự (RSVP) ngay bên dưới, hoặc gọi/nhắn tin trực tiếp cho Chú rể (0345 476 563) và Cô dâu (0345 818 697).",
    },
  ],

  rsvp: {
    deadline: "2027-01-12T23:59:00+07:00",
    whatsappNumber: "84345476563",
    maxGuests: 5,
    endpoint: "/api/rsvp",
    mealOptions: ["Khách nhà trai", "Khách nhà gái", "Bạn bè chung"],
  },

  contacts: [
    { name: "Phạm Văn Thịnh", role: "Chú rể · Nhà trai", phone: "0345 476 563" },
    { name: "Nguyễn Lan Hương", role: "Cô dâu · Nhà gái", phone: "0345 818 697" },
  ],

  footer: {
    thankYou: "Cảm ơn bạn đã ghé thăm tấm thiệp nhỏ này. Sự hiện diện và lời chúc của bạn là món quà ý nghĩa nhất với chúng mình.",
  },

  seo: {
    title: "Phạm Văn Thịnh ♥ Nguyễn Lan Hương | Thiệp Cưới Online",
    description: "Trọn một lời hẹn, vẹn một đời thương. Trân trọng kính mời bạn đến dự Lễ Thành Hôn của Phạm Văn Thịnh & Nguyễn Lan Hương ngày 17/01/2027.",
  },
};

export type WeddingConfig = typeof wedding;
