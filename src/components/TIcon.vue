<template>
  <component
    :is="iconComponent"
    v-if="iconComponent"
    :size="size"
    :stroke-width="strokeWidth"
    class="ti"
    aria-hidden="true"
  />
</template>

<script setup>
import { computed } from 'vue'
import IconApps from '@tabler/icons-vue/dist/esm/icons/IconApps.mjs'
import IconHome from '@tabler/icons-vue/dist/esm/icons/IconHome.mjs'
import IconShoppingCart from '@tabler/icons-vue/dist/esm/icons/IconShoppingCart.mjs'
import IconCalendarStats from '@tabler/icons-vue/dist/esm/icons/IconCalendarStats.mjs'
import IconAdjustmentsHorizontal from '@tabler/icons-vue/dist/esm/icons/IconAdjustmentsHorizontal.mjs'
import IconClipboardCheck from '@tabler/icons-vue/dist/esm/icons/IconClipboardCheck.mjs'
import IconBuildingWarehouse from '@tabler/icons-vue/dist/esm/icons/IconBuildingWarehouse.mjs'
import IconListCheck from '@tabler/icons-vue/dist/esm/icons/IconListCheck.mjs'
import IconQrcode from '@tabler/icons-vue/dist/esm/icons/IconQrcode.mjs'
import IconChartBar from '@tabler/icons-vue/dist/esm/icons/IconChartBar.mjs'
import IconReceipt2 from '@tabler/icons-vue/dist/esm/icons/IconReceipt2.mjs'
import IconPackage from '@tabler/icons-vue/dist/esm/icons/IconPackage.mjs'
import IconGitBranch from '@tabler/icons-vue/dist/esm/icons/IconGitBranch.mjs'
import IconGauge from '@tabler/icons-vue/dist/esm/icons/IconGauge.mjs'
import IconCategory from '@tabler/icons-vue/dist/esm/icons/IconCategory.mjs'
import IconChevronDown from '@tabler/icons-vue/dist/esm/icons/IconChevronDown.mjs'
import IconChevronRight from '@tabler/icons-vue/dist/esm/icons/IconChevronRight.mjs'
import IconChevronLeft from '@tabler/icons-vue/dist/esm/icons/IconChevronLeft.mjs'
import IconChevronsLeft from '@tabler/icons-vue/dist/esm/icons/IconChevronsLeft.mjs'
import IconChevronsRight from '@tabler/icons-vue/dist/esm/icons/IconChevronsRight.mjs'
import IconPlus from '@tabler/icons-vue/dist/esm/icons/IconPlus.mjs'
import IconSearch from '@tabler/icons-vue/dist/esm/icons/IconSearch.mjs'
import IconSparkles from '@tabler/icons-vue/dist/esm/icons/IconSparkles.mjs'
import IconBell from '@tabler/icons-vue/dist/esm/icons/IconBell.mjs'
import IconHelpCircle from '@tabler/icons-vue/dist/esm/icons/IconHelpCircle.mjs'
import IconMessageCircle from '@tabler/icons-vue/dist/esm/icons/IconMessageCircle.mjs'
import IconSettings from '@tabler/icons-vue/dist/esm/icons/IconSettings.mjs'
import IconPencil from '@tabler/icons-vue/dist/esm/icons/IconPencil.mjs'
import IconRefresh from '@tabler/icons-vue/dist/esm/icons/IconRefresh.mjs'
import IconFilter from '@tabler/icons-vue/dist/esm/icons/IconFilter.mjs'
import IconFileText from '@tabler/icons-vue/dist/esm/icons/IconFileText.mjs'
import IconBox from '@tabler/icons-vue/dist/esm/icons/IconBox.mjs'
import IconX from '@tabler/icons-vue/dist/esm/icons/IconX.mjs'
import IconCheck from '@tabler/icons-vue/dist/esm/icons/IconCheck.mjs'
import IconPlayerPlay from '@tabler/icons-vue/dist/esm/icons/IconPlayerPlay.mjs'
import IconCylinder from '@tabler/icons-vue/dist/esm/icons/IconCylinder.mjs'
import IconNut from '@tabler/icons-vue/dist/esm/icons/IconNut.mjs'
import IconGitFork from '@tabler/icons-vue/dist/esm/icons/IconGitFork.mjs'
import IconDisc from '@tabler/icons-vue/dist/esm/icons/IconDisc.mjs'
import IconCircleDot from '@tabler/icons-vue/dist/esm/icons/IconCircleDot.mjs'
import IconPaperclip from '@tabler/icons-vue/dist/esm/icons/IconPaperclip.mjs'
import IconGridDots from '@tabler/icons-vue/dist/esm/icons/IconGridDots.mjs'
import IconCornerUpRight from '@tabler/icons-vue/dist/esm/icons/IconCornerUpRight.mjs'
import IconLayoutSidebarLeftCollapse from '@tabler/icons-vue/dist/esm/icons/IconLayoutSidebarLeftCollapse.mjs'
import IconLayoutSidebarLeftExpand from '@tabler/icons-vue/dist/esm/icons/IconLayoutSidebarLeftExpand.mjs'
import IconSun from '@tabler/icons-vue/dist/esm/icons/IconSun.mjs'
import IconMoon from '@tabler/icons-vue/dist/esm/icons/IconMoon.mjs'
import IconPalette from '@tabler/icons-vue/dist/esm/icons/IconPalette.mjs'
import IconDots from '@tabler/icons-vue/dist/esm/icons/IconDots.mjs'
import IconCalendar from '@tabler/icons-vue/dist/esm/icons/IconCalendar.mjs'
import IconBuildingFactory2 from '@tabler/icons-vue/dist/esm/icons/IconBuildingFactory2.mjs'
import IconTrendingUp from '@tabler/icons-vue/dist/esm/icons/IconTrendingUp.mjs'
import IconCircleCheck from '@tabler/icons-vue/dist/esm/icons/IconCircleCheck.mjs'
import IconAdjustments from '@tabler/icons-vue/dist/esm/icons/IconAdjustments.mjs'
import IconChecks from '@tabler/icons-vue/dist/esm/icons/IconChecks.mjs'
import IconLock from '@tabler/icons-vue/dist/esm/icons/IconLock.mjs'
import IconDownload from '@tabler/icons-vue/dist/esm/icons/IconDownload.mjs'
import IconSend from '@tabler/icons-vue/dist/esm/icons/IconSend.mjs'
import IconLogout from '@tabler/icons-vue/dist/esm/icons/IconLogout.mjs'
import IconKey from '@tabler/icons-vue/dist/esm/icons/IconKey.mjs'
import IconShieldCheck from '@tabler/icons-vue/dist/esm/icons/IconShieldCheck.mjs'
import IconUser from '@tabler/icons-vue/dist/esm/icons/IconUser.mjs'
import IconWorld from '@tabler/icons-vue/dist/esm/icons/IconWorld.mjs'
import IconVideo from '@tabler/icons-vue/dist/esm/icons/IconVideo.mjs'
import IconBook from '@tabler/icons-vue/dist/esm/icons/IconBook.mjs'
import IconClock from '@tabler/icons-vue/dist/esm/icons/IconClock.mjs'
import IconArrowLeft from '@tabler/icons-vue/dist/esm/icons/IconArrowLeft.mjs'
import IconUsers from '@tabler/icons-vue/dist/esm/icons/IconUsers.mjs'
import IconInfoCircle from '@tabler/icons-vue/dist/esm/icons/IconInfoCircle.mjs'

const MAP = {
  'apps': IconApps,
  'home': IconHome,
  'shopping-cart': IconShoppingCart,
  'calendar-stats': IconCalendarStats,
  'adjustments-horizontal': IconAdjustmentsHorizontal,
  'clipboard-check': IconClipboardCheck,
  'building-warehouse': IconBuildingWarehouse,
  'list-check': IconListCheck,
  'qrcode': IconQrcode,
  'chart-bar': IconChartBar,
  'receipt-2': IconReceipt2,
  'package': IconPackage,
  'git-branch': IconGitBranch,
  'gauge': IconGauge,
  'category': IconCategory,
  'chevron-down': IconChevronDown,
  'chevron-right': IconChevronRight,
  'chevron-left': IconChevronLeft,
  'chevrons-left': IconChevronsLeft,
  'chevrons-right': IconChevronsRight,
  'plus': IconPlus,
  'search': IconSearch,
  'sparkles': IconSparkles,
  'bell': IconBell,
  'help-circle': IconHelpCircle,
  'message-circle': IconMessageCircle,
  'settings': IconSettings,
  'pencil': IconPencil,
  'refresh': IconRefresh,
  'filter': IconFilter,
  'file-text': IconFileText,
  'box': IconBox,
  'x': IconX,
  'check': IconCheck,
  'player-play': IconPlayerPlay,
  'cylinder': IconCylinder,
  'nut': IconNut,
  'git-fork': IconGitFork,
  'disc': IconDisc,
  'circle-dot': IconCircleDot,
  'circle': IconCircleDot,
  'valve': IconAdjustments,
  'paperclip': IconPaperclip,
  'grid-dots': IconGridDots,
  'corner-up-right': IconCornerUpRight,
  'sidebar-collapse': IconLayoutSidebarLeftCollapse,
  'sidebar-expand': IconLayoutSidebarLeftExpand,
  'sun': IconSun,
  'moon': IconMoon,
  'palette': IconPalette,
  'dots': IconDots,
  'calendar': IconCalendar,
  'factory': IconBuildingFactory2,
  'trending-up': IconTrendingUp,
  'circle-check': IconCircleCheck,
  'checks': IconChecks,
  'lock': IconLock,
  'download': IconDownload,
  'send': IconSend,
  'logout': IconLogout,
  'key': IconKey,
  'shield-check': IconShieldCheck,
  'user': IconUser,
  'world': IconWorld,
  'video': IconVideo,
  'book': IconBook,
  'clock': IconClock,
  'arrow-left': IconArrowLeft,
  'users': IconUsers,
  'info-circle': IconInfoCircle,
}

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
  strokeWidth: { type: [Number, String], default: 1.75 },
})

const iconComponent = computed(() => MAP[props.name] || null)
</script>

<style scoped>
.ti {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}
</style>
