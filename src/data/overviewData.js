// Dữ liệu màn hình Tổng quan — Sản xuất (QLSX)
// Toàn bộ số lượng/tỷ lệ sử dụng số JS thuần; hiển thị qua fmtNum / fmtPct theo chuẩn TT200.

import smartHomeIcon from '../assets/figma/sidebar/smart-home.svg'
import shoppingCartIcon from '../assets/figma/sidebar/shopping-cart.svg'
import calendarCogIcon from '../assets/figma/sidebar/calendar-cog.svg'
import boltIcon from '../assets/figma/sidebar/bolt.svg'
import progressCheckIcon from '../assets/figma/sidebar/progress-check.svg'
import archiveIcon from '../assets/figma/sidebar/archive.svg'
import checkupListIcon from '../assets/figma/sidebar/checkup-list.svg'
import fileSearchIcon from '../assets/figma/sidebar/file-search.svg'
import chartHistogramIcon from '../assets/figma/sidebar/chart-histogram.svg'
import receipt2Icon from '../assets/figma/sidebar/receipt-2.svg'
import packageIcon from '../assets/figma/sidebar/package.svg'
import toolIcon from '../assets/figma/sidebar/tool.svg'
import boxIcon from '../assets/figma/sidebar/box.svg'
import chartArcsIcon from '../assets/figma/sidebar/chart-arcs.svg'
import userCogIcon from '../assets/figma/sidebar/user-cog.svg'
import categoryIcon from '../assets/figma/sidebar/category.svg'

export const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Tổng quan', iconSrc: smartHomeIcon },
  {
    id: 'orders',
    label: 'Đơn đặt hàng',
    iconSrc: shoppingCartIcon,
    children: [
      { id: 'orders-list', label: 'Đơn đặt hàng' },
      { id: 'orders-plan', label: 'Kế hoạch theo đơn hàng' },
      { id: 'orders-reserve', label: 'Phiếu tạm giữ NVL' },
    ],
  },
  {
    id: 'plan',
    label: 'Kế hoạch sản xuất',
    iconSrc: calendarCogIcon,
    children: [
      { id: 'plan-master', label: 'Kế hoạch tổng thể' },
      { id: 'plan-detail', label: 'Kế hoạch chi tiết' },
      { id: 'plan-material', label: 'Kế hoạch nguyên vật liệu' },
      { id: 'plan-buy-req', label: 'Yêu cầu mua NVL' },
      { id: 'plan-po', label: 'Đơn mua hàng' },
    ],
  },
  {
    id: 'dispatch',
    label: 'Điều phối và thực thi',
    iconSrc: boltIcon,
    children: [
      { id: 'dispatch-orders', label: 'Lệnh sản xuất' },
      { id: 'dispatch-disassembly', label: 'Lệnh tháo dỡ' },
      { id: 'dispatch-schedule', label: 'Lịch sản xuất' },
      { id: 'dispatch-issue-req', label: 'Yêu cầu xuất vật tư' },
      { id: 'dispatch-stats', label: 'Thống kê sản xuất' },
      { id: 'dispatch-receipt-req', label: 'Yêu cầu nhập thành phẩm, nguyên vật liệu thừa' },
      {
        id: 'dispatch-handover',
        label: 'Bàn giao bán thành phẩm',
        children: [
          { id: 'dispatch-handover-send', label: 'Bàn giao' },
          { id: 'dispatch-handover-return', label: 'Trả lại' },
        ],
      },
      { id: 'dispatch-handover-status', label: 'Tình hình bàn giao sản xuất' },
    ],
  },
  {
    id: 'tasks',
    label: 'Giao việc',
    iconSrc: checkupListIcon,
    children: [
      { id: 'tasks-stage', label: 'Phiếu giao việc công đoạn' },
      { id: 'tasks-status', label: 'Tình hình giao việc' },
    ],
  },
  {
    id: 'quality',
    label: 'Kiểm tra chất lượng',
    iconSrc: progressCheckIcon,
    children: [
      { id: 'quality-req', label: 'Yêu cầu kiểm tra' },
      { id: 'quality-slip', label: 'Phiếu kiểm tra' },
      {
        id: 'quality-standard',
        label: 'Tiêu chuẩn',
        children: [
          { id: 'quality-std-criteria', label: 'Tiêu chí chất lượng' },
          { id: 'quality-std-criteria-group', label: 'Nhóm tiêu chí chất lượng' },
          { id: 'quality-std-sampling', label: 'Phương pháp chọn mẫu' },
          { id: 'quality-std-set', label: 'Bộ tiêu chuẩn kiểm tra chất lượng' },
          { id: 'quality-std-defect', label: 'Lỗi kiểm tra chất lượng' },
          { id: 'quality-std-defect-group', label: 'Nhóm lỗi kiểm tra chất lượng' },
        ],
      },
    ],
  },
  {
    id: 'packing',
    label: 'Đóng gói',
    iconSrc: packageIcon,
    children: [
      { id: 'packing-bom', label: 'Định mức đóng gói' },
      { id: 'packing-order', label: 'Lệnh đóng gói' },
      { id: 'packing-label', label: 'Tem đóng gói' },
    ],
  },
  {
    id: 'warehouse',
    label: 'Kho vật tư',
    iconSrc: archiveIcon,
    children: [
      { id: 'warehouse-req', label: 'Đề nghị kho cấp vật tư' },
      { id: 'warehouse-in', label: 'Nhập kho' },
      { id: 'warehouse-out', label: 'Xuất kho' },
      { id: 'warehouse-transfer', label: 'Điều chuyển' },
      { id: 'warehouse-opening', label: 'Tồn kho đầu kỳ' },
    ],
  },
  { id: 'trace', label: 'Truy xuất nguồn gốc', iconSrc: fileSearchIcon },
  {
    id: 'cost',
    label: 'Giá thành kế hoạch',
    iconSrc: receipt2Icon,
    children: [
      { id: 'cost-norm', label: 'GT định mức sản phẩm' },
      { id: 'cost-order', label: 'GTKH theo đơn đặt hàng' },
    ],
  },
  {
    id: 'outsource',
    label: 'Thuê gia công',
    iconSrc: toolIcon,
    children: [
      { id: 'outsource-order', label: 'Đơn thuê gia công' },
    ],
  },
  { divider: true, id: 'div-1' },
  { id: 'reports', label: 'Báo cáo', iconSrc: chartHistogramIcon },
  { divider: true, id: 'div-2' },
  {
    id: 'materials',
    label: 'Sản phẩm, NVL',
    iconSrc: boxIcon,
    children: [
      { id: 'materials-items', label: 'Vật tư hàng hóa' },
      { id: 'materials-groups', label: 'Nhóm vật tư hàng hóa' },
      { id: 'materials-allergens', label: 'Dị ứng nguyên' },
      { id: 'materials-bom', label: 'Định mức nguyên vật liệu (BOM)' },
      { id: 'materials-disassembly-bom', label: 'Định mức tháo dỡ' },
      { id: 'materials-substitute', label: 'Nguyên vật liệu thay thế' },
    ],
  },
  {
    id: 'process',
    label: 'Quy trình',
    iconSrc: chartArcsIcon,
    children: [
      { id: 'process-stage', label: 'Công đoạn' },
      { id: 'process-flow', label: 'Quy trình' },
    ],
  },
  {
    id: 'capacity',
    label: 'Năng lực sản xuất',
    iconSrc: userCogIcon,
    children: [
      { id: 'capacity-team', label: 'Tổ sản xuất' },
      { id: 'capacity-machine', label: 'Máy móc' },
      { id: 'capacity-group', label: 'Nhóm năng lực' },
      { id: 'capacity-mold', label: 'Khuôn, dụng cụ' },
    ],
  },
  {
    id: 'catalog',
    label: 'Danh mục khác',
    iconSrc: categoryIcon,
    arrowRight: true,
    flyoutColumns: [
      {
        title: 'Đối tượng',
        items: [
          { id: 'catalog-customer', label: 'Khách hàng' },
          { id: 'catalog-supplier', label: 'Nhà cung cấp' },
          { id: 'catalog-employee', label: 'Nhân viên' },
          { id: 'catalog-cost-obj', label: 'Đối tượng tập hợp chi phí' },
        ],
      },
      {
        title: 'Lịch làm việc',
        items: [
          { id: 'catalog-shift', label: 'Ca làm việc' },
          { id: 'catalog-holiday', label: 'Ngày nghỉ' },
          { id: 'catalog-calendar', label: 'Lịch làm việc' },
        ],
      },
      {
        title: 'Khác',
        items: [
          { id: 'catalog-org', label: 'Cơ cấu tổ chức' },
          { id: 'catalog-warehouse', label: 'Kho' },
          { id: 'catalog-uom', label: 'Đơn vị tính' },
          { id: 'catalog-stop-reason', label: 'Lý do dừng công việc' },
          { id: 'catalog-currency', label: 'Loại tiền' },
        ],
      },
    ],
  },
]

export const UNIT_OPTIONS = [
  { value: 'all', label: '02 - Công ty cổ phần Đại Việt' },
  { value: 'nm-mb', label: '0201 - Nhà máy Miền Bắc' },
  { value: 'nm-hn', label: '0202 - Nhà máy Hà Nội' },
  { value: 'nm-hp', label: '0203 - Nhà máy Hải Phòng' },
]

export const PERIOD_OPTIONS = [
  { value: 'year', label: 'Năm nay' },
  { value: 'quarter', label: 'Quý này' },
  { value: 'month', label: 'Tháng này' },
  { value: 'week', label: 'Tuần này' },
]

export const GROUP_OPTIONS = [
  { value: 'all', label: 'Tất cả' },
  { value: 'pvc', label: 'Ống nhựa PVC' },
  { value: 'hdpe', label: 'Ống nhựa HDPE' },
  { value: 'pk', label: 'Phụ kiện đường ống' },
  { value: 'van', label: 'Van & Khớp nối' },
]

export const KPI_CARDS_BY_PERIOD = {
  year: [
    {
      id: 'orders-pending',
      title: 'Đơn chưa hoàn thành',
      value: 300,
      total: 500,
      rate: 60,
      icon: 'file-text',
      theme: 'accent',
    },
    {
      id: 'lsx-pending',
      title: 'LSX chưa hoàn thành',
      value: 84,
      total: 100,
      rate: 84,
      icon: 'chart-bar',
      theme: 'warning',
    },
    {
      id: 'output-pending',
      title: 'Sản lượng chưa SX',
      value: 49000,
      total: 58000,
      rate: 84.5,
      icon: 'box',
      theme: 'danger',
    },
  ],
  quarter: [
    {
      id: 'orders-pending',
      title: 'Đơn chưa hoàn thành',
      value: 78,
      total: 140,
      rate: 55.7,
      icon: 'file-text',
      theme: 'accent',
    },
    {
      id: 'lsx-pending',
      title: 'LSX chưa hoàn thành',
      value: 24,
      total: 32,
      rate: 75,
      icon: 'chart-bar',
      theme: 'warning',
    },
    {
      id: 'output-pending',
      title: 'Sản lượng chưa SX',
      value: 12450,
      total: 16000,
      rate: 77.8,
      icon: 'box',
      theme: 'danger',
    },
  ],
  month: [
    {
      id: 'orders-pending',
      title: 'Đơn chưa hoàn thành',
      value: 26,
      total: 48,
      rate: 54.2,
      icon: 'file-text',
      theme: 'accent',
    },
    {
      id: 'lsx-pending',
      title: 'LSX chưa hoàn thành',
      value: 9,
      total: 14,
      rate: 64.3,
      icon: 'chart-bar',
      theme: 'warning',
    },
    {
      id: 'output-pending',
      title: 'Sản lượng chưa SX',
      value: 4120,
      total: 5500,
      rate: 74.9,
      icon: 'box',
      theme: 'danger',
    },
  ],
  week: [
    {
      id: 'orders-pending',
      title: 'Đơn chưa hoàn thành',
      value: 7,
      total: 15,
      rate: 46.7,
      icon: 'file-text',
      theme: 'accent',
    },
    {
      id: 'lsx-pending',
      title: 'LSX chưa hoàn thành',
      value: 3,
      total: 6,
      rate: 50,
      icon: 'chart-bar',
      theme: 'warning',
    },
    {
      id: 'output-pending',
      title: 'Sản lượng chưa SX',
      value: 980,
      total: 1400,
      rate: 70,
      icon: 'box',
      theme: 'danger',
    },
  ],
}

export const TOP_OUTPUT_PRODUCTS = [
  { name: 'Ống nhựa PVC 90', value: 8200 },
  { name: 'Khớp nối ren 25', value: 7000 },
  { name: 'Tê nhựa 90°', value: 6200 },
  { name: 'Van khóa nước', value: 5700 },
  { name: 'Dây nhựa PE 16', value: 4850 },
  { name: 'Nắp đậy ống D60', value: 4200 },
  { name: 'Gioăng cao su', value: 3350 },
  { name: 'Kẹp ống thép', value: 2150 },
  { name: 'Lưới lọc rác', value: 1700 },
  { name: 'Co nối đồng 20', value: 850 },
]

export const ORDER_STATUS_DATA = [
  { name: 'Chưa sản xuất', value: 900, colorToken: '--neutral-500' },
  { name: 'Đang sản xuất', value: 600, colorToken: '--chart-c3' },
  { name: 'Đã sản xuất', value: 300, colorToken: '--chart-c1' },
  { name: 'Đã hoàn thành', value: 200, colorToken: '--chart-c2' },
  { name: 'Tạm dừng', value: 150, colorToken: '--chart-c6' },
  { name: 'Hủy bỏ', value: 40, colorToken: '--chart-c4' },
]

export const OUTPUT_BY_UNIT = [
  { name: 'Nhà máy Miền Bắc', value: 7000 },
  { name: 'Nhà máy Hà Nội', value: 8200 },
  { name: 'Nhà máy Hải Phòng', value: 4000 },
  { name: 'Nhà máy Vĩnh Phúc', value: 5800 },
  { name: 'Xưởng sản xuất 1', value: 6200 },
  { name: 'Xưởng Đúc nhựa', value: 4300 },
  { name: 'Nhà máy Lắp ráp', value: 5800 },
]

export const OUTPUT_BY_STAGE = [
  { name: 'Trộn liệu', value: 7000 },
  { name: 'Đùn ống', value: 8200 },
  { name: 'Mài cạnh', value: 4000 },
  { name: 'Tạo lỗ', value: 5800 },
  { name: 'Lắp ghép vật liệu', value: 6200 },
  { name: 'Đánh nhãn sản phẩm', value: 4300 },
  { name: 'Đóng gói', value: 5800 },
]

export const OUTPUT_BY_MONTH = [
  { name: 'T1', value: 7000 },
  { name: 'T2', value: 5700 },
  { name: 'T3', value: 5000 },
  { name: 'T4', value: 6700 },
  { name: 'T5', value: 4900 },
  { name: 'T6', value: 5200 },
  { name: 'T7', value: 4300 },
  { name: 'T8', value: 5900 },
  { name: 'T9', value: 5000 },
  { name: 'T10', value: 7000 },
  { name: 'T11', value: 8200 },
  { name: 'T12', value: 9000 },
]

export const DEFECT_BY_GROUP = [
  { name: 'Lỗi bề mặt', value: 80, colorToken: '--neutral-500' },
  { name: 'Lỗi màu vật liệu', value: 60, colorToken: '--chart-c3' },
  { name: 'Lỗi kích thước, lỗ khoan', value: 30, colorToken: '--chart-c1' },
  { name: 'Lỗi độ dày thành ống', value: 28, colorToken: '--chart-c2' },
  { name: 'Lỗi sai vị trí', value: 16, colorToken: '--chart-c6' },
  { name: 'Khác', value: 5, colorToken: '--chart-c4' },
]

export const TOP_DEFECT_PRODUCTS = [
  { stt: 1, name: 'Ống nhựa PVC 90', icon: 'cylinder', tone: 'neutral', rate: 40.0 },
  { stt: 2, name: 'Khớp nối ren 25', icon: 'nut', tone: 'warning', rate: 36.0 },
  { stt: 3, name: 'Tê nhựa 90°', icon: 'git-fork', tone: 'neutral', rate: 32.0 },
  { stt: 4, name: 'Van khóa nước', icon: 'valve', tone: 'info', rate: 28.5 },
  { stt: 5, name: 'Dây nhựa PE 16', icon: 'disc', tone: 'success', rate: 24.0 },
  { stt: 6, name: 'Nắp đậy ống D60', icon: 'circle-dot', tone: 'neutral', rate: 20.0 },
  { stt: 7, name: 'Gioăng cao su', icon: 'circle', tone: 'neutral', rate: 15.5 },
  { stt: 8, name: 'Kẹp ống thép', icon: 'paperclip', tone: 'neutral', rate: 11.5 },
  { stt: 9, name: 'Lưới lọc rác', icon: 'grid-dots', tone: 'warning', rate: 8.0 },
  { stt: 10, name: 'Co nối đồng 20', icon: 'corner-up-right', tone: 'warning', rate: 4.0 },
]

export const EXPIRING_SOON_ITEMS = [
  { name: 'Ống nhựa PVC 90', icon: 'cylinder', tone: 'neutral', expiry: '20/07/2026', lot: 'LO-2401', qty: 150 },
  { name: 'Khớp nối ren 25', icon: 'nut', tone: 'warning', expiry: '21/07/2026', lot: 'LO-2402', qty: 280 },
  { name: 'Tê nhựa 90°', icon: 'git-fork', tone: 'neutral', expiry: '22/07/2026', lot: 'LO-2403', qty: 95 },
  { name: 'Van khóa nước', icon: 'valve', tone: 'info', expiry: '23/07/2026', lot: 'LO-2404', qty: 120 },
  { name: 'Dây nhựa PE 16', icon: 'disc', tone: 'success', expiry: '24/07/2026', lot: 'LO-2405', qty: 400 },
]

export const EXPIRED_ITEMS = [
  { name: 'Ống nhựa PVC 90', icon: 'cylinder', tone: 'neutral', expiry: '15/06/2025', lot: 'LO-2401', qty: 150 },
  { name: 'Khớp nối ren 25', icon: 'nut', tone: 'warning', expiry: '22/06/2025', lot: 'LO-2402', qty: 280 },
  { name: 'Tê nhựa 90°', icon: 'git-fork', tone: 'neutral', expiry: '10/06/2025', lot: 'LO-2403', qty: 95 },
  { name: 'Van khóa nước', icon: 'valve', tone: 'info', expiry: '05/12/2025', lot: 'LO-2404', qty: 120 },
  { name: 'Dây nhựa PE 16', icon: 'disc', tone: 'success', expiry: '18/01/2026', lot: 'LO-2405', qty: 400 },
]

export const STOP_REASON_DATA = [
  { name: 'Hỏng máy cắt ống', value: 900, colorToken: '--neutral-500' },
  { name: 'Mất điện', value: 600, colorToken: '--chart-c3' },
  { name: 'Gặp lỗi', value: 300, colorToken: '--chart-c1' },
  { name: 'Thiếu NVL', value: 200, colorToken: '--chart-c2' },
  { name: 'Bảo trì máy', value: 150, colorToken: '--chart-c6' },
  { name: 'Khác', value: 40, colorToken: '--chart-c4' },
]

// ── Dữ liệu tương tác trên thanh Global Header (AMIS Sản xuất) ──

export const APP_LAUNCHER_RECENT = [
  { id: 'desk', label: 'Bàn làm việc', icon: 'home', tone: 'info' },
  { id: 'production', label: 'Sản xuất', icon: 'factory', tone: 'success', current: true },
  { id: 'warehouse', label: 'Kho hàng', icon: 'building-warehouse', tone: 'warning' },
  { id: 'contacts', label: 'Danh bạ', icon: 'users', tone: 'brand' },
  { id: 'workflow', label: 'Quy trình', icon: 'git-branch', tone: 'accent', badge: '1' },
  { id: 'accounting', label: 'Kế toán', icon: 'receipt-2', tone: 'success' },
]

export const APP_LAUNCHER_GROUPS = [
  {
    title: 'Tài chính',
    items: [
      { id: 'fin-acc', label: 'Kế toán', icon: 'receipt-2', tone: 'success' },
      { id: 'fin-pay', label: 'Cổng thanh toán', icon: 'circle-check', tone: 'info', locked: true },
      { id: 'fin-einvoice', label: 'Hóa đơn điện tử', icon: 'file-text', tone: 'brand' },
      { id: 'fin-group', label: 'Quản lý tập đoàn', icon: 'factory', tone: 'accent', locked: true },
      { id: 'fin-loan', label: 'Kết nối vay vốn', icon: 'trending-up', tone: 'warning', locked: true },
      { id: 'fin-hkd', label: 'Kế toán HKD', icon: 'file-text', tone: 'info', locked: true },
      { id: 'fin-audit', label: 'Kiểm toán', icon: 'clipboard-check', tone: 'neutral', locked: true },
      { id: 'fin-sign', label: 'Chữ ký số', icon: 'key', tone: 'brand' },
      { id: 'fin-tax', label: 'Thuế điện tử', icon: 'shield-check', tone: 'warning' },
      { id: 'fin-asp', label: 'ASP Quản lý KTDV', icon: 'apps', tone: 'info', locked: true },
    ],
  },
  {
    title: 'Kinh doanh',
    items: [
      { id: 'biz-crm', label: 'CRM', icon: 'users', tone: 'brand' },
      { id: 'biz-web', label: 'Website bán hàng', icon: 'world', tone: 'info', locked: true },
      { id: 'biz-aimkt', label: 'aiMarketing', icon: 'sparkles', tone: 'accent' },
      { id: 'biz-promo', label: 'Khuyến mại', icon: 'circle-dot', tone: 'warning', locked: true },
      { id: 'biz-cukcuk', label: 'Nhà hàng', icon: 'box', tone: 'danger', locked: true },
      { id: 'biz-omni', label: 'Bán hàng đa kênh', icon: 'shopping-cart', tone: 'success' },
    ],
  },
  {
    title: 'Nhân sự',
    items: [
      { id: 'hr-recruit', label: 'Tuyển dụng', icon: 'user', tone: 'info' },
      { id: 'hr-profile', label: 'Thông tin nhân sự', icon: 'users', tone: 'brand' },
      { id: 'hr-staff', label: 'Nhân viên', icon: 'user', tone: 'success' },
      { id: 'hr-kpi', label: 'Mục tiêu', icon: 'trending-up', tone: 'warning' },
      { id: 'hr-review', label: 'Đánh giá', icon: 'clipboard-check', tone: 'accent' },
      { id: 'hr-time', label: 'Chấm công', icon: 'clock', tone: 'brand' },
      { id: 'hr-payroll', label: 'Tiền lương', icon: 'receipt-2', tone: 'success' },
      { id: 'hr-ins', label: 'Bảo hiểm xã hội', icon: 'shield-check', tone: 'info', locked: true },
      { id: 'hr-pit', label: 'Thuế TNCN', icon: 'file-text', tone: 'neutral', locked: true },
    ],
  },
  {
    title: 'Văn phòng số',
    items: [
      { id: 'do-process', label: 'Quy trình', icon: 'git-branch', tone: 'accent', badge: '1' },
      { id: 'do-mail', label: 'Mail', icon: 'send', tone: 'info' },
      { id: 'do-contacts', label: 'Danh bạ', icon: 'users', tone: 'brand' },
      { id: 'do-exec', label: 'Điều hành', icon: 'gauge', tone: 'success' },
      { id: 'do-video', label: 'Kho phim', icon: 'video', tone: 'warning', locked: true },
      { id: 'do-photo', label: 'Kho ảnh', icon: 'box', tone: 'info', locked: true },
      { id: 'do-short', label: 'MISA ShortLink', icon: 'corner-up-right', tone: 'neutral' },
      { id: 'do-wf', label: 'Workflow', icon: 'git-fork', tone: 'accent' },
      { id: 'do-task', label: 'Công việc', icon: 'list-check', tone: 'brand' },
      { id: 'do-cal', label: 'Lịch', icon: 'calendar', tone: 'info' },
      { id: 'do-chat', label: 'Chat', icon: 'message-circle', tone: 'success', badge: '6' },
      { id: 'do-social', label: 'Mạng xã hội', icon: 'world', tone: 'brand' },
      { id: 'do-note', label: 'Ghi chép', icon: 'pencil', tone: 'warning' },
      { id: 'do-meet', label: 'Phòng họp', icon: 'video', tone: 'info' },
      { id: 'do-agentwork', label: 'Agentwork', icon: 'sparkles', tone: 'accent' },
      { id: 'do-oneai', label: 'OneAI', icon: 'sparkles', tone: 'brand' },
      { id: 'do-edoc', label: 'Tài liệu điện tử', icon: 'file-text', tone: 'success' },
      { id: 'do-dispatch', label: 'Văn thư', icon: 'book', tone: 'neutral' },
      { id: 'do-asset', label: 'Tài sản', icon: 'package', tone: 'warning' },
    ],
  },
  {
    title: 'Chuỗi cung ứng',
    badge: '99+',
    items: [
      { id: 'scm-purchase', label: 'Mua hàng', icon: 'shopping-cart', tone: 'warning' },
      { id: 'scm-warehouse', label: 'Kho hàng', icon: 'building-warehouse', tone: 'info' },
      { id: 'production', label: 'Sản xuất', icon: 'factory', tone: 'success', current: true },
    ],
  },
  {
    title: 'Khác',
    items: [
      { id: 'other-sys', label: 'Hệ thống', icon: 'settings', tone: 'neutral' },
    ],
  },
]

export const FACTORY_OPTIONS = [
  { code: '02', name: 'Công ty cổ phần Đại Việt' },
  { code: '0201', name: 'Nhà máy Miền Bắc — Đại Việt' },
  { code: '0202', name: 'Nhà máy Hà Nội — Đại Việt' },
  { code: '0203', name: 'Nhà máy Hải Phòng — Đại Việt' },
  { code: '0204', name: 'Nhà máy Vĩnh Phúc — Đại Việt' },
  { code: '0205', name: 'Xưởng Đúc nhựa & Phụ kiện' },
  { code: '0206', name: 'Xưởng Lắp ráp & Đóng gói' },
]

export const STOCK_LOOKUP_ITEMS = [
  { code: 'TP-PVC-090', name: 'Ống nhựa PVC 90', nature: 'Thành phẩm', unit: 'Cây', group: 'Ống nhựa PVC', warehouse: 'Kho Thành phẩm', qty: 2450 },
  { code: 'TP-KNR-025', name: 'Khớp nối ren 25', nature: 'Thành phẩm', unit: 'Cái', group: 'Phụ kiện đường ống', warehouse: 'Kho Thành phẩm', qty: 5820 },
  { code: 'TP-TN-090', name: 'Tê nhựa 90°', nature: 'Thành phẩm', unit: 'Cái', group: 'Phụ kiện đường ống', warehouse: 'Kho Thành phẩm', qty: 1940 },
  { code: 'TP-VKN-020', name: 'Van khóa nước', nature: 'Thành phẩm', unit: 'Bộ', group: 'Van & Khớp nối', warehouse: 'Kho Thành phẩm', qty: 760 },
  { code: 'TP-PE-016', name: 'Dây nhựa PE 16', nature: 'Thành phẩm', unit: 'Cuộn', group: 'Ống nhựa HDPE', warehouse: 'Kho Thành phẩm', qty: 1320 },
  { code: 'NVL-HAT-PVC', name: 'Hạt nhựa PVC nguyên sinh SG-5', nature: 'Nguyên vật liệu', unit: 'Kg', group: 'Nguyên liệu chính', warehouse: 'Kho Nguyên vật liệu', qty: 18500 },
  { code: 'NVL-HAT-HDPE', name: 'Hạt nhựa HDPE PE100', nature: 'Nguyên vật liệu', unit: 'Kg', group: 'Nguyên liệu chính', warehouse: 'Kho Nguyên vật liệu', qty: 12400 },
  { code: 'NVL-PHU-GIA', name: 'Phụ gia ổn định nhiệt Ca-Zn', nature: 'Nguyên vật liệu', unit: 'Kg', group: 'Phụ gia', warehouse: 'Kho Nguyên vật liệu', qty: 940 },
  { code: 'BTP-ONG-D60', name: 'Phôi ống D60 chưa mài cạnh', nature: 'Bán thành phẩm', unit: 'Cây', group: 'Ống nhựa PVC', warehouse: 'Kho Bán thành phẩm', qty: 680 },
  { code: 'NVL-GIOANG-CS', name: 'Gioăng cao su chịu áp lực', nature: 'Vật tư phụ', unit: 'Cái', group: 'Van & Khớp nối', warehouse: 'Kho Nguyên vật liệu', qty: 0 },
]

export const REMINDER_SUMMARY = {
  orders: [
    { id: 'unconfirmed', label: 'Chưa xác nhận', count: 37, tone: 'warning' },
    { id: 'due-soon', label: 'Sắp đến hạn sản xuất', count: 17, tone: 'info' },
    { id: 'overdue', label: 'Trễ hạn sản xuất', count: 749, tone: 'danger' },
  ],
  unstarted: [
    { id: 'start-today', label: 'Bắt đầu hôm nay', count: 2 },
    { id: 'start-soon', label: 'Sắp bắt đầu', count: 2 },
    { id: 'start-late', label: 'Trễ hạn bắt đầu', count: 981 },
  ],
  productionAlerts: [
    { id: 'prod-overdue', label: 'Quá hạn sản xuất', count: 1275, tone: 'danger' },
    { id: 'stage-late', label: 'Công đoạn trễ hạn hoàn thành', count: 29, tone: 'warning' },
    { id: 'machine-issue', label: 'Máy móc gặp sự cố', count: 24, tone: 'danger' },
    { id: 'missing-nvl', label: 'Chưa nhận đủ nguyên vật liệu', count: 1193, tone: 'warning' },
    { id: 'pending-wh', label: 'Chưa yêu cầu nhập kho thành phẩm', count: 120, tone: 'info' },
    { id: 'mold-maint', label: 'Khuôn, dụng cụ đến hạn bảo dưỡng', count: 1, tone: 'accent' },
  ],
}

export const HEADER_NOTIFICATIONS = [
  {
    id: 'n1',
    category: 'activity',
    title: 'Đơn đặt hàng DH10005310100135 cần duyệt kế hoạch sản xuất',
    detail: 'Nguyễn Thị Hồng Diễm vừa gửi yêu cầu xác nhận tiến độ giao hàng.',
    time: '5 phút trước',
    unread: true,
  },
  {
    id: 'n2',
    category: 'activity',
    title: 'Yêu cầu mua NVL YCM00476 đã được phê duyệt',
    detail: 'Bộ phận Mua hàng đã tiếp nhận 1.500 kg hạt nhựa PVC SG-5.',
    time: '18 phút trước',
    unread: true,
  },
  {
    id: 'n3',
    category: 'system',
    title: 'Cảnh báo định mức tồn kho Gioăng cao su dưới mức tối thiểu',
    detail: 'Số lượng tồn hiện tại tại Kho Nguyên vật liệu là 0 cái.',
    time: '42 phút trước',
    unread: true,
  },
  {
    id: 'n4',
    category: 'activity',
    title: 'Phiếu kiểm tra chất lượng KCS-0892 đã hoàn tất',
    detail: 'Lô LO-2401 (Ống nhựa PVC 90) đạt 98,5% tiêu chuẩn xuất xưởng.',
    time: '2 giờ trước',
    unread: true,
  },
  {
    id: 'n5',
    category: 'news',
    title: 'AMIS Sản xuất 24.1.0.3: Ra mắt trợ lý AI AVA lập lệnh sản xuất nhanh',
    detail: 'Tạo nhanh LSX theo đơn đặt hàng và gợi ý phân bổ năng lực máy móc.',
    time: 'Hôm qua lúc 16:30',
    unread: false,
  },
  {
    id: 'n6',
    category: 'system',
    title: 'Hoàn tất đồng bộ tồn kho từ AMIS Kho hàng',
    detail: 'Đã cập nhật 10 nhóm vật tư hàng hóa cho Nhà máy Miền Bắc.',
    time: 'Hôm qua lúc 09:15',
    unread: false,
  },
]

export const SETUP_CARDS = [
  {
    id: 'general',
    title: 'Thiết lập chung',
    icon: 'settings',
    tone: 'brand',
    items: ['Thông tin công ty', 'Định dạng số', 'Quy tắc đánh số chứng từ'],
  },
  {
    id: 'permissions',
    title: 'Phân quyền',
    icon: 'shield-check',
    tone: 'info',
    items: ['Người dùng', 'Vai trò'],
  },
  {
    id: 'custom',
    title: 'Tùy chỉnh',
    icon: 'adjustments-horizontal',
    tone: 'accent',
    items: ['Trường mở rộng', 'Mã vạch/Mã QR'],
  },
  {
    id: 'connect',
    title: 'Kết nối',
    icon: 'git-branch',
    tone: 'success',
    items: ['Kết nối danh mục', 'Ứng dụng MISA'],
  },
  {
    id: 'basic-ops',
    title: 'Nghiệp vụ cơ bản',
    icon: 'clipboard-check',
    tone: 'brand',
    items: [
      'Vật tư hàng hóa',
      'Năng lực sản xuất',
      'Đơn đặt hàng',
      'Lệnh sản xuất',
      'Lệnh tháo dỡ',
      'Yêu cầu xuất vật tư',
      'Thống kê sản xuất',
      'Yêu cầu nhập thành phẩm, NVL thừa',
      'Kiểm tra chất lượng',
    ],
  },
  {
    id: 'ext-ops',
    title: 'Nghiệp vụ mở rộng',
    icon: 'package',
    tone: 'warning',
    items: [
      'Thuê gia công',
      'Giao việc',
      'Bàn giao bán thành phẩm',
      'Đóng gói',
      'Truy xuất nguồn gốc',
    ],
  },
  {
    id: 'utilities',
    title: 'Tiện ích',
    icon: 'sparkles',
    tone: 'info',
    items: ['Nhắc nhở thông minh', 'Nhật ký truy cập'],
  },
]
