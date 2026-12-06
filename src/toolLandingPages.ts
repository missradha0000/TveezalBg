import type { ToolPageSlug } from './i18n';

export interface ToolMediaConfig {
  image: string;
  imageWidth: number;
  imageHeight: number;
  presetBg?: string;
  isVipBatch?: boolean;
}

export const TOOL_MEDIA_CONFIG: Record<ToolPageSlug, ToolMediaConfig> = {
  'remove-white-background': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.webp',
    imageWidth: 1600,
    imageHeight: 1600,
  },
  'transparent-png-maker': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
  'passport-photo-maker': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.05.50_PM_01fc86e0.webp',
    imageWidth: 1264,
    imageHeight: 1632,
    presetBg: '#FFFFFF',
  },
  'passport-photo-blue': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.05.50_PM_01fc86e0.webp',
    imageWidth: 1264,
    imageHeight: 1632,
    presetBg: '#0066CC',
  },
  'bulk-background-remover': {
    image: '/assets/images/bulk_10_grid_showcase_1796553802098.webp',
    imageWidth: 1376,
    imageHeight: 768,
    isVipBatch: true,
  },
  'blur-background': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.01.50_PM_1227ebe8.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
  'ecommerce-background-remover': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.webp',
    imageWidth: 1920,
    imageHeight: 1280,
    presetBg: '#FFFFFF',
  },
  'logo-background-remover': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.webp',
    imageWidth: 1600,
    imageHeight: 1600,
  },
  'car-background-remover': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_4.48.43_PM_756aec38.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
  'signature-background-remover': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_4.48.43_PM__1__509bc17f.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
};
