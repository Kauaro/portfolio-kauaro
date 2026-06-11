import { profile } from '../data'

export const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
  'Olá, Kauã! Gostaria de conversar sobre um projeto e solicitar um orçamento.',
)}`
