export const agents = ['photo', 'effect', 'vixi', 'keng'] as const;
export type Agent = (typeof agents)[number];

export function catalog(vi: boolean) {
  return {
    photo: {
      index: '01',
      name: 'Vietstrix Photo',
      shortName: 'Photo',
      category: vi ? 'Chỉnh ảnh' : 'Photo editing',
      heading: vi ? 'Chọn màu cho bức chân dung.' : 'Find your portrait’s colors.',
      text: vi
        ? 'Thử một tông màu, chỉnh ánh sáng rồi kéo vạch giữa ảnh để so với bản gốc.'
        : 'Pick a look, adjust the light and drag the divider to compare with the original.',
      tags: vi ? ['Tách lớp màu', 'Mặt nạ vùng', 'MCP Live'] : ['Color layers', 'Smart masks', 'MCP Live'],
    },
    effect: {
      index: '02',
      name: 'Vietstrix Effect',
      shortName: 'Effect',
      category: vi ? 'Đồ họa chuyển động' : 'Motion graphics',
      heading: vi ? 'Dựng đoạn mở đầu 10 giây.' : 'Cut a ten-second intro.',
      text: vi
        ? 'Tua đến lúc logo hiện ra. Đổi màu, thêm hiệu ứng và xem lại ở tốc độ bạn chọn.'
        : 'Scrub to the logo reveal. Switch colors, add effects and preview at your own speed.',
      tags: vi ? ['Keyframe tự động', 'Timeline 10s', 'Lottie / H.264'] : ['Auto keyframes', '10s timeline', 'Lottie / H.264'],
    },
    vixi: {
      index: '03',
      name: 'Vixi',
      shortName: 'Vixi',
      category: vi ? 'Marketing đa kênh' : 'Social marketing',
      heading: vi ? 'Một chủ đề, ba cách kể.' : 'One story, three channels.',
      text: vi
        ? 'Nhập chủ đề để Vixi soạn bài theo từng kênh. Sửa câu chữ ngay trên bản nháp trước khi duyệt.'
        : 'Give Vixi a topic. Review each channel’s draft, edit the copy and approve your favorites.',
      tags: vi ? ['7 vai trò AI', 'Đa nền tảng', 'Duyệt trước đăng'] : ['7 AI roles', 'Multi-channel', 'Human approval'],
    },
    keng: {
      index: '04',
      name: 'KENG × Vietstrix',
      shortName: 'KENG',
      category: vi ? 'Kịch bản F&B' : 'Food & beverage',
      heading: vi ? 'Hôm nay quay gì ở quán?' : 'What should we film today?',
      text: vi
        ? 'Chọn góc kể cho quán Mộc. Xem câu mở đầu, lời thoại và từng cảnh cần quay cho video ngắn.'
        : 'Choose a story for Mộc café. Get an opening line, voiceover and shot list for a short video.',
      tags: vi ? ['Brief theo quán', 'Kịch bản 15s', 'Danh sách cảnh'] : ['Brand brief', '15s script', 'Shot list'],
    },
  };
}
