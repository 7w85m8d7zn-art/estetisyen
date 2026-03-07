export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905306249382').replace(/\D/g, '')

export function createWhatsappLink(message: string) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${whatsappNumber}?text=${encoded}`
}

export const instagramProfileUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/esterbo'
export const defaultEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@esterbo.com'
export const defaultPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+90 530 624 93 82'
