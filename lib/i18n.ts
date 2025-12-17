"use client"

export type Locale = "vi" | "en" | "ja"

export const locales: Locale[] = ["vi", "en", "ja"]

export const defaultLocale: Locale = "vi"

export interface Translations {
  [key: string]: string | Translations
}

const translations: Record<Locale, Translations> = {
  vi: {
    nav: {
      home: "Trang chủ",
      properties: "Danh sách",
      login: "Đăng nhập",
      logout: "Đăng xuất",
    },
    common: {
      search: "Tìm kiếm",
      filter: "Lọc",
      reset: "Đặt lại",
      apply: "Áp dụng",
      viewDetails: "Xem chi tiết",
      contact: "Liên hệ",
      submit: "Gửi",
      cancel: "Hủy",
      loading: "Đang tải...",
      noResults: "Không tìm thấy kết quả",
    },
    auth: {
      login: "Đăng nhập",
      email: "Email",
      password: "Mật khẩu",
      loginButton: "Đăng nhập",
      loginError: "Đăng nhập thất bại",
    },
    home: {
      hero: {
        title: "Tìm kiếm căn nhà mơ ước của bạn",
        subtitle: "Khám phá hàng nghìn bất động sản cao cấp",
        cta: "Khám phá ngay",
      },
      featured: "Bất động sản nổi bật",
    },
    property: {
      price: "Giá",
      area: "Diện tích",
      bedrooms: "Phòng ngủ",
      bathrooms: "Phòng tắm",
      location: "Vị trí",
      description: "Mô tả",
      features: "Đặc điểm",
      amenities: "Tiện ích",
      gallery: "Hình ảnh",
      map: "Bản đồ",
      perMonth: "/tháng",
    },
    propertyType: {
      apartment: "Căn hộ",
      house: "Nhà riêng",
      studio: "Studio",
      room: "Phòng trọ",
      duplex: "Duplex",
      penthouse: "Penthouse",
    },
    filter: {
      title: "Bộ lọc",
      location: "Vị trí",
      city: "Tỉnh/Thành phố",
      district: "Quận/Huyện",
      ward: "Phường/Xã",
      priceRange: "Khoảng giá",
      propertyType: "Loại hình",
      areaRange: "Diện tích",
      rooms: "Số phòng",
    },
    priceRange: {
      under5: "Dưới 5 triệu",
      "5to10": "5 - 10 triệu",
      "10to20": "10 - 20 triệu",
      over20: "Trên 20 triệu",
    },
    areaRange: {
      under30: "Dưới 30m²",
      "30to50": "30 - 50m²",
      "50to80": "50 - 80m²",
      over80: "Trên 80m²",
    },
    bedrooms: {
      one: "1 phòng",
      two: "2 phòng",
      threePlus: "3+ phòng",
    },
    bathrooms: {
      one: "1 phòng",
      twoPlus: "2+ phòng",
    },
    contact: {
      title: "Liên hệ với chúng tôi",
      name: "Họ và tên",
      email: "Email",
      phone: "Số điện thoại",
      message: "Tin nhắn",
      success: "Đã gửi thành công!",
      error: "Gửi thất bại",
    },
  },
  en: {
    nav: {
      home: "Home",
      properties: "Properties",
      login: "Login",
      logout: "Logout",
    },
    common: {
      search: "Search",
      filter: "Filter",
      reset: "Reset",
      apply: "Apply",
      viewDetails: "View Details",
      contact: "Contact",
      submit: "Submit",
      cancel: "Cancel",
      loading: "Loading...",
      noResults: "No results found",
    },
    auth: {
      login: "Login",
      email: "Email",
      password: "Password",
      loginButton: "Sign In",
      loginError: "Login failed",
    },
    home: {
      hero: {
        title: "Find Your Dream Home",
        subtitle: "Discover thousands of premium properties",
        cta: "Explore Now",
      },
      featured: "Featured Properties",
    },
    property: {
      price: "Price",
      area: "Area",
      bedrooms: "Bedrooms",
      bathrooms: "Bathrooms",
      location: "Location",
      description: "Description",
      features: "Features",
      amenities: "Amenities",
      gallery: "Gallery",
      map: "Map",
      perMonth: "/month",
    },
    propertyType: {
      apartment: "Apartment",
      house: "House",
      studio: "Studio",
      room: "Room",
      duplex: "Duplex",
      penthouse: "Penthouse",
    },
    filter: {
      title: "Filters",
      location: "Location",
      city: "City",
      district: "District",
      ward: "Ward",
      priceRange: "Price Range",
      propertyType: "Property Type",
      areaRange: "Area",
      rooms: "Rooms",
    },
    priceRange: {
      under5: "Under 5M",
      "5to10": "5M - 10M",
      "10to20": "10M - 20M",
      over20: "Over 20M",
    },
    areaRange: {
      under30: "Under 30m²",
      "30to50": "30 - 50m²",
      "50to80": "50 - 80m²",
      over80: "Over 80m²",
    },
    bedrooms: {
      one: "1 Bedroom",
      two: "2 Bedrooms",
      threePlus: "3+ Bedrooms",
    },
    bathrooms: {
      one: "1 Bathroom",
      twoPlus: "2+ Bathrooms",
    },
    contact: {
      title: "Contact Us",
      name: "Full Name",
      email: "Email",
      phone: "Phone Number",
      message: "Message",
      success: "Sent successfully!",
      error: "Failed to send",
    },
  },
  ja: {
    nav: {
      home: "ホーム",
      properties: "物件一覧",
      login: "ログイン",
      logout: "ログアウト",
    },
    common: {
      search: "検索",
      filter: "フィルター",
      reset: "リセット",
      apply: "適用",
      viewDetails: "詳細を見る",
      contact: "お問い合わせ",
      submit: "送信",
      cancel: "キャンセル",
      loading: "読み込み中...",
      noResults: "結果が見つかりません",
    },
    auth: {
      login: "ログイン",
      email: "メール",
      password: "パスワード",
      loginButton: "サインイン",
      loginError: "ログインに失敗しました",
    },
    home: {
      hero: {
        title: "理想の家を見つけよう",
        subtitle: "数千のプレミアム物件を発見",
        cta: "今すぐ探す",
      },
      featured: "注目の物件",
    },
    property: {
      price: "価格",
      area: "面積",
      bedrooms: "寝室",
      bathrooms: "バスルーム",
      location: "場所",
      description: "説明",
      features: "特徴",
      amenities: "設備",
      gallery: "ギャラリー",
      map: "地図",
      perMonth: "/月",
    },
    propertyType: {
      apartment: "アパート",
      house: "一戸建て",
      studio: "スタジオ",
      room: "ルーム",
      duplex: "デュプレックス",
      penthouse: "ペントハウス",
    },
    filter: {
      title: "フィルター",
      location: "場所",
      city: "市",
      district: "区",
      ward: "町",
      priceRange: "価格帯",
      propertyType: "物件タイプ",
      areaRange: "面積",
      rooms: "部屋数",
    },
    priceRange: {
      under5: "500万円以下",
      "5to10": "500万 - 1000万",
      "10to20": "1000万 - 2000万",
      over20: "2000万円以上",
    },
    areaRange: {
      under30: "30m²以下",
      "30to50": "30 - 50m²",
      "50to80": "50 - 80m²",
      over80: "80m²以上",
    },
    bedrooms: {
      one: "1ベッドルーム",
      two: "2ベッドルーム",
      threePlus: "3+ベッドルーム",
    },
    bathrooms: {
      one: "1バスルーム",
      twoPlus: "2+バスルーム",
    },
    contact: {
      title: "お問い合わせ",
      name: "お名前",
      email: "メール",
      phone: "電話番号",
      message: "メッセージ",
      success: "送信成功！",
      error: "送信失敗",
    },
  },
}

export function getTranslation(locale: Locale, key: string): string {
  const keys = key.split(".")
  let value: any = translations[locale]

  for (const k of keys) {
    value = value?.[k]
  }

  return typeof value === "string" ? value : key
}

export function useTranslations(locale: Locale) {
  return {
    t: (key: string) => getTranslation(locale, key),
    locale,
  }
}
