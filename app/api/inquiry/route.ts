import { NextRequest, NextResponse } from 'next/server'
import { sanityClient } from '@/app/lib/sanity'
import { generateWhatsAppLink } from '@/app/lib/whatsapp'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      sessionId,
      userId,
      userName,
      userEmail,
      userPhone,
      propertyTitle,
      propertySlug,
      propertyUrl,
      inquiryType,
      message,
      messages,
      userAgent,
      referrer,
      source = 'website_chatbot',
    } = body

    if (!sessionId || !userName || !userPhone || !inquiryType) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (!sanityClient) {
      return NextResponse.json(
        { success: false, error: 'Service temporarily unavailable' },
        { status: 503 }
      )
    }

    const inquiryDoc = {
      _type: 'inquiry',
      sessionId,
      userId,
      userName,
      userEmail,
      userPhone,
      property: propertySlug ? { _type: 'reference', _ref: propertySlug } : undefined,
      inquiryType,
      messages: messages || [],
      status: 'new' as const,
      whatsappSent: false,
      assignedAgent: undefined,
      priority: 'medium' as const,
      source,
      userAgent,
      referrer,
      _createdAt: new Date().toISOString(),
      _updatedAt: new Date().toISOString(),
    }

    const result = await sanityClient.create(inquiryDoc)

    const whatsappData = {
      userName,
      userPhone,
      userEmail,
      inquiryType,
      propertyTitle,
      propertyUrl,
      message: message || `Inquiry from chatbot: ${inquiryType}`,
      agentPhone: process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE,
    }

    const whatsappResult = generateWhatsAppLink(whatsappData)

    await sanityClient
      .patch(result._id)
      .set({ whatsappSent: true, whatsappSentAt: new Date().toISOString(), status: 'whatsapp_sent' })
      .commit()

    return NextResponse.json({
      success: true,
      inquiryId: result._id,
      whatsappLink: whatsappResult.link,
    })
  } catch (error) {
    console.error('Inquiry submission error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to submit inquiry' },
      { status: 500 }
    )
  }
}

