<template>
  <span
    class="app-logo-icon"
    :class="{ 'app-logo-icon--light-bg': entry.lightBg }"
    :style="{ width: `${size}px`, height: `${size}px` }"
    aria-hidden="true"
  >
    <template v-if="entry.layers">
      <img
        :src="entry.bg"
        :width="size"
        :height="size"
        alt=""
        class="app-logo-icon__base"
      />
      <img
        v-for="(layer, idx) in entry.layers"
        :key="idx"
        :src="layer.src"
        alt=""
        class="app-logo-icon__layer"
        :style="layer.style"
      />
    </template>
    <img
      v-else
      :src="entry.src"
      :width="size"
      :height="size"
      alt=""
      class="app-logo-icon__base"
    />
  </span>
</template>

<script setup>
import { computed } from 'vue'

import sanXuat from '../assets/figma/apps/san-xuat.svg'
import heThong from '../assets/figma/apps/he-thong.svg'
import kiemToan from '../assets/figma/apps/kiem-toan.svg'
import khuyenMai from '../assets/figma/apps/khuyen-mai.svg'
import wesign from '../assets/figma/apps/wesign.svg'
import eSign from '../assets/figma/apps/e-sign.svg'
import cukcuk from '../assets/figma/apps/cukcuk.svg'
import email from '../assets/figma/apps/email.svg'
import lich from '../assets/figma/apps/lich.svg'
import oneAi from '../assets/figma/apps/one-ai.svg'
import khoHang from '../assets/figma/apps/kho-hang.svg'
import danhBa from '../assets/figma/apps/danh-ba.svg'
import quyTrinh from '../assets/figma/apps/quy-trinh.svg'
import congThanhToan from '../assets/figma/apps/cong-thanh-toan.svg'
import meInvoice from '../assets/figma/apps/me-invoice.svg'
import lending from '../assets/figma/apps/lending.svg'
import mTax from '../assets/figma/apps/m-tax.svg'
import crm from '../assets/figma/apps/crm.svg'
import aiMarketing from '../assets/figma/apps/ai-marketing.svg'
import tuyenDung from '../assets/figma/apps/tuyen-dung.svg'
import nhanVien from '../assets/figma/apps/nhan-vien.svg'
import mucTieu from '../assets/figma/apps/muc-tieu.svg'
import danhGia from '../assets/figma/apps/danh-gia.svg'
import chamCong from '../assets/figma/apps/cham-cong.svg'
import tienLuong from '../assets/figma/apps/tien-luong.svg'
import bhxh from '../assets/figma/apps/bhxh.svg'
import thueTncn from '../assets/figma/apps/thue-tncn.svg'
import dieuHanh from '../assets/figma/apps/dieu-hanh.svg'
import khoPhim from '../assets/figma/apps/kho-phim.svg'
import khoAnh from '../assets/figma/apps/kho-anh.svg'
import workflow from '../assets/figma/apps/workflow.svg'
import congViec from '../assets/figma/apps/cong-viec.svg'
import chat from '../assets/figma/apps/chat.svg'
import mangXaHoi from '../assets/figma/apps/mang-xa-hoi.svg'
import ghiChep from '../assets/figma/apps/ghi-chep.svg'
import phongHop from '../assets/figma/apps/phong-hop.svg'
import vanThu from '../assets/figma/apps/van-thu.svg'
import taiSan from '../assets/figma/apps/tai-san.svg'
import muaHang from '../assets/figma/apps/mua-hang.svg'

import homeBg from '../assets/figma/apps/home-bg.svg'
import homeFg from '../assets/figma/apps/home-fg.svg'
import keToanBg from '../assets/figma/apps/ke-toan-bg.svg'
import keToanFg from '../assets/figma/apps/ke-toan-fg.svg'
import keToanHkdBg from '../assets/figma/apps/ke-toan-hkd-bg.svg'
import keToanTapDoanFg from '../assets/figma/apps/ke-toan-tap-doan-fg.svg'
import aspBg from '../assets/figma/apps/asp-bg.svg'
import aspFg from '../assets/figma/apps/asp-fg.svg'
import eShopBg from '../assets/figma/apps/e-shop-bg.svg'
import eShopFg from '../assets/figma/apps/e-shop-fg.svg'
import ocmFg from '../assets/figma/apps/ocm-fg.svg'
import shortlinkBg from '../assets/figma/apps/shortlink-bg.svg'
import shortlinkFg from '../assets/figma/apps/shortlink-fg.svg'
import agentworkBg from '../assets/figma/apps/agentwork-bg.svg'
import agentworkFg from '../assets/figma/apps/agentwork-fg.svg'
import ttnsBg from '../assets/figma/apps/thong-tin-nhan-su-bg.svg'
import ttnsFolder from '../assets/figma/apps/thong-tin-nhan-su-folder.svg'
import ttnsU1 from '../assets/figma/apps/thong-tin-nhan-su-u1.svg'
import ttnsU2 from '../assets/figma/apps/thong-tin-nhan-su-u2.svg'

const LOGO_MAP = {
  'home': {
    bg: homeBg,
    layers: [
      {
        src: homeFg,
        style: {
          top: '20.83%',
          bottom: '20.83%',
          left: '50%',
          transform: 'translateX(-50%)',
          height: '58.34%',
          width: 'auto',
          aspectRatio: '28.983596801757812 / 30.51016616821289',
        },
      },
    ],
  },
  'san-xuat': { src: sanXuat },
  'kho-hang': { src: khoHang },
  'danh-ba': { src: danhBa },
  'quy-trinh': { src: quyTrinh },
  'ke-toan': {
    bg: keToanBg,
    layers: [
      {
        src: keToanFg,
        style: { top: '18.75%', left: '18.75%', width: '62.5%', height: '62.5%' },
      },
    ],
  },
  'cong-thanh-toan': { src: congThanhToan },
  'me-invoice': { src: meInvoice },
  'ke-toan-tap-doan': {
    bg: keToanBg,
    layers: [
      {
        src: keToanTapDoanFg,
        style: { top: '16.6667%', left: '16.6667%', width: '70.8333%', height: '72.9167%' },
      },
    ],
  },
  'lending': { src: lending },
  'ke-toan-hkd': {
    bg: keToanHkdBg,
    layers: [
      {
        src: keToanFg,
        style: { top: '18.75%', left: '18.75%', width: '62.5%', height: '62.5%' },
      },
    ],
  },
  'kiem-toan': { src: kiemToan },
  'e-sign': { src: eSign },
  'm-tax': { src: mTax },
  'asp': {
    bg: aspBg,
    layers: [
      {
        src: aspFg,
        style: { top: '21.5%', left: '21.12%', width: '57.7%', height: '52.25%' },
      },
    ],
  },
  'crm': { src: crm },
  'e-shop': {
    bg: eShopBg,
    lightBg: true,
    layers: [
      {
        src: eShopFg,
        style: { top: '20%', left: '26.25%', width: '46.25%', height: '60%' },
      },
    ],
  },
  'ai-marketing': { src: aiMarketing },
  'khuyen-mai': { src: khuyenMai },
  'cukcuk': { src: cukcuk },
  'ocm': {
    bg: eShopBg,
    lightBg: true,
    layers: [
      {
        src: ocmFg,
        style: { top: '20%', left: '20%', width: '60%', height: '60.57%' },
      },
    ],
  },
  'tuyen-dung': { src: tuyenDung },
  'thong-tin-nhan-su': {
    bg: ttnsBg,
    layers: [
      {
        src: ttnsFolder,
        style: {
          top: '21.25%',
          left: '21.25%',
          width: '57.5%',
          height: '57.5%',
          transform: 'rotate(-90deg)',
        },
      },
      {
        src: ttnsU2,
        style: { top: '39.79%', left: '47.71%', width: '20.625%', height: '22.9167%' },
      },
      {
        src: ttnsU1,
        style: { top: '37.5%', left: '31.67%', width: '25.2083%', height: '27.5%' },
      },
    ],
  },
  'nhan-vien': { src: nhanVien },
  'muc-tieu': { src: mucTieu },
  'danh-gia': { src: danhGia },
  'cham-cong': { src: chamCong },
  'tien-luong': { src: tienLuong },
  'bhxh': { src: bhxh },
  'thue-tncn': { src: thueTncn },
  'email': { src: email },
  'dieu-hanh': { src: dieuHanh },
  'kho-phim': { src: khoPhim },
  'kho-anh': { src: khoAnh },
  'shortlink': {
    bg: shortlinkBg,
    layers: [
      {
        src: shortlinkFg,
        style: { top: '21.22%', left: '21.25%', width: '57.5%', height: '57.56%' },
      },
    ],
  },
  'workflow': { src: workflow },
  'cong-viec': { src: congViec },
  'lich': { src: lich },
  'chat': { src: chat },
  'mang-xa-hoi': { src: mangXaHoi },
  'ghi-chep': { src: ghiChep },
  'phong-hop': { src: phongHop },
  'agentwork': {
    bg: agentworkBg,
    layers: [
      {
        src: agentworkFg,
        style: { top: '16.67%', left: '18.75%', width: '62.5%', height: '70.83%' },
      },
    ],
  },
  'one-ai': { src: oneAi },
  'wesign': { src: wesign },
  'van-thu': { src: vanThu },
  'tai-san': { src: taiSan },
  'mua-hang': { src: muaHang },
  'he-thong': { src: heThong },
}

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 32 },
})

const entry = computed(() => LOGO_MAP[props.name] || LOGO_MAP['he-thong'])
</script>

<style scoped>
.app-logo-icon {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  line-height: 0;
  user-select: none;
}

.app-logo-icon--light-bg {
  filter: drop-shadow(0 0 1px rgba(15, 23, 42, 0.16));
}

.app-logo-icon__base {
  display: block;
  width: 100%;
  height: 100%;
}

.app-logo-icon__layer {
  position: absolute;
  display: block;
  pointer-events: none;
}
</style>
