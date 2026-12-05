export interface WhatsAppMessageData {
  userName: string
  userPhone: string
  userEmail?: string
  inquiryType: string
  propertyTitle?: string
  propertyUrl?: string
  message: string
  agentPhone?: string
}

export function generateWhatsAppLink(data: WhatsAppMessageData): string {
  const agentPhone = data.agentPhone || process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
  const cleanPhone = agentPhone.replace(/\D/g, '')

  const text = encodeURIComponent(
    `🏠 *New Inquiry from VRJ Developers and Interiors Website*\n\n` +
    `👤 *Name:* ${data.userName}\n` +
    `📞 *Phone:* ${data.userPhone}\n` +
    `${data.userEmail ? `📧 *Email:* ${data.userEmail}\n` : ''}` +
    `📋 *Inquiry Type:* ${data.inquiryType.replace('_', ' ').toUpperCase()}\n` +
    `${data.propertyTitle ? `🏡 *Property:* ${data.propertyTitle}\n` : ''}` +
    `${data.propertyUrl ? `🔗 *Link:* ${data.propertyUrl}\n` : ''}` +
    `\n💬 *Message:*\n${data.message}\n\n` +
    `---` +
    `\n*Reply directly to this WhatsApp to respond to the client.*`
  )

  return `https://wa.me/${cleanPhone}?text=${text}`
}

export function generateClientWhatsAppLink(agentPhone: string, clientMessage: string): string {
  const cleanPhone = agentPhone.replace(/\D/g, '')
  const text = encodeURIComponent(clientMessage)
  return `https://wa.me/${cleanPhone}?text=${text}`
}

export async function sendWhatsAppNotification(data: WhatsAppMessageData): Promise<{ success: boolean; link: string; error?: string }> {
  try {
    const link = generateWhatsAppLink(data)

    if (process.env.WHATSAPP_WEBHOOK_URL) {
      const response = await fetch(process.env.WHATSAPP_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE,
          message: data,
          link,
        }),
      })

      if (!response.ok) {
        throw new Error('Webhook failed')
      }
    }

    return { success: true, link }
  } catch (error) {
    console.error('WhatsApp notification failed:', error)
    return {
      success: false,
      link: generateWhatsAppLink(data),
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export const INQUIRY_RESPONSES = {
  greeting: `👋 Hello! Welcome to VRJ Developers and Interiors. I'm your virtual assistant. How can I help you today?

You can ask me about:
🏠 Property listings (buy/rent)
📍 Locations & neighborhoods
💰 Pricing & offers
📅 Schedule a viewing
🤝 Connect with an agent
💬 Or just type your question!`,

  property_inquiry: `Great! I'd love to help you with property inquiries. 

Could you tell me:
1. Are you looking to *buy* or *rent*?
2. What *type* of property? (Apartment, House, Villa, Commercial, Land)
3. Preferred *location/area*?
4. *Budget range*?
5. Number of *bedrooms* needed?

Or share a property link you're interested in!`,

  booking_request: `Perfect! Let's schedule a viewing. 📅

I'll need a few details:
1. *Property* (or share the link)
2. *Preferred date & time*
3. *Type of viewing:* Physical / Virtual / Consultation
4. Your *name* and *phone number*

Once you provide these, I'll notify our agent instantly via WhatsApp and they'll confirm with you!`,

  agent_connect: `I'll connect you with one of our expert agents! 🤝

Please share:
1. Your *name*
2. *Phone number* (for WhatsApp/call)
3. *Email* (optional)
4. What you're looking for

Our agent will reach out within 15 minutes via WhatsApp!`,

  fallback: `I want to make sure you get the best help! 🙏

Could you please share:
• Your *name*
• *Phone number* (for WhatsApp)
• What you're looking for

Our agent will contact you directly on WhatsApp shortly!`,

  thanks: `Thank you for contacting VRJ Developers and Interiors! 🏠

Our agent has been notified and will reach out to you on WhatsApp shortly at the number you provided.

Is there anything else I can help you with today?`,
}

export function getBotResponse(userMessage: string, context?: { inquiryType?: string; propertyTitle?: string }): string {
  const msg = userMessage.toLowerCase()

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg === 'start') {
    return INQUIRY_RESPONSES.greeting
  }

  if (msg.includes('buy') || msg.includes('rent') || msg.includes('property') || msg.includes('listing') || msg.includes('house') || msg.includes('apartment')) {
    return INQUIRY_RESPONSES.property_inquiry
  }

  if (msg.includes('view') || msg.includes('visit') || msg.includes('schedule') || msg.includes('booking') || msg.includes('appointment')) {
    return INQUIRY_RESPONSES.booking_request
  }

  if (msg.includes('agent') || msg.includes('broker') || msg.includes('talk') || msg.includes('speak') || msg.includes('contact') || msg.includes('call')) {
    return INQUIRY_RESPONSES.agent_connect
  }

  if (msg.includes('thank') || msg.includes('thanks') || msg.includes('bye') || msg.includes('goodbye')) {
    return INQUIRY_RESPONSES.thanks
  }

  return INQUIRY_RESPONSES.fallback
}

