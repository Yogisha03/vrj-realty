import { defineField, defineType } from 'sanity'

export const inquiry = defineType({
  name: 'inquiry',
  title: 'Chatbot Inquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'sessionId',
      title: 'Session ID',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'userId',
      title: 'User ID (Supabase)',
      type: 'string',
    }),
    defineField({
      name: 'userName',
      title: 'User Name',
      type: 'string',
    }),
    defineField({
      name: 'userEmail',
      title: 'User Email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'userPhone',
      title: 'User Phone',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'property',
      title: 'Related Property',
      type: 'reference',
      to: [{ type: 'property' }],
    }),
    defineField({
      name: 'inquiryType',
      title: 'Inquiry Type',
      type: 'string',
      options: {
        list: [
          { title: 'General Inquiry', value: 'general' },
          { title: 'Property Viewing', value: 'viewing' },
          { title: 'Price Inquiry', value: 'price' },
          { title: 'Booking Request', value: 'booking' },
          { title: 'Virtual Tour', value: 'virtual_tour' },
          { title: 'Agent Contact', value: 'agent_contact' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'messages',
      title: 'Conversation History',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'role', title: 'Role', type: 'string', options: { list: ['user', 'assistant', 'system'] } },
            { name: 'content', title: 'Content', type: 'text' },
            { name: 'timestamp', title: 'Timestamp', type: 'datetime' },
            { name: 'metadata', title: 'Metadata', type: 'object' },
          ],
        },
      ],
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'New', value: 'new' },
          { title: 'In Progress', value: 'in_progress' },
          { title: 'WhatsApp Sent', value: 'whatsapp_sent' },
          { title: 'Agent Responded', value: 'agent_responded' },
          { title: 'Closed', value: 'closed' },
        ],
      },
      initialValue: 'new',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatsappSent',
      title: 'WhatsApp Notification Sent',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'whatsappSentAt',
      title: 'WhatsApp Sent At',
      type: 'datetime',
    }),
    defineField({
      name: 'assignedAgent',
      title: 'Assigned Agent',
      type: 'reference',
      to: [{ type: 'agent' }],
    }),
    defineField({
      name: 'priority',
      title: 'Priority',
      type: 'string',
      options: {
        list: [
          { title: 'Low', value: 'low' },
          { title: 'Medium', value: 'medium' },
          { title: 'High', value: 'high' },
          { title: 'Urgent', value: 'urgent' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'string',
      options: {
        list: [
          { title: 'Website Chatbot', value: 'website_chatbot' },
          { title: 'Property Page', value: 'property_page' },
          { title: 'Contact Form', value: 'contact_form' },
          { title: 'WhatsApp Direct', value: 'whatsapp_direct' },
        ],
      },
      initialValue: 'website_chatbot',
    }),
    defineField({
      name: 'userAgent',
      title: 'User Agent',
      type: 'string',
    }),
    defineField({
      name: 'referrer',
      title: 'Referrer URL',
      type: 'url',
    }),
  ],
  preview: {
    select: {
      title: 'userName',
      subtitle: 'inquiryType',
      status: 'status',
      phone: 'userPhone',
      date: '_createdAt',
    },
    prepare({ title, subtitle, status, phone, date }) {
      return {
        title: title || 'Anonymous',
        subtitle: `${subtitle} • ${phone} • ${status} • ${date ? new Date(date).toLocaleDateString() : ''}`,
      }
    },
  },
})
