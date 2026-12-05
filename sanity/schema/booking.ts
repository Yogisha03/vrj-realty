import { defineField, defineType } from 'sanity'

export const booking = defineType({
  name: 'booking',
  title: 'Booking Request',
  type: 'document',
  fields: [
    defineField({
      name: 'property',
      title: 'Property',
      type: 'reference',
      to: [{ type: 'property' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'userId',
      title: 'User ID (Supabase)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'userEmail',
      title: 'User Email',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'userName',
      title: 'User Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'userPhone',
      title: 'User Phone',
      type: 'string',
    }),
    defineField({
      name: 'bookingType',
      title: 'Booking Type',
      type: 'string',
      options: {
        list: [
          { title: 'Property Viewing', value: 'viewing' },
          { title: 'Virtual Tour', value: 'virtual_tour' },
          { title: 'Consultation', value: 'consultation' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'preferredDate',
      title: 'Preferred Date',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alternateDate',
      title: 'Alternate Date',
      type: 'datetime',
    }),
    defineField({
      name: 'timeSlot',
      title: 'Preferred Time Slot',
      type: 'string',
      options: {
        list: [
          { title: 'Morning (9AM-12PM)', value: 'morning' },
          { title: 'Afternoon (12PM-4PM)', value: 'afternoon' },
          { title: 'Evening (4PM-7PM)', value: 'evening' },
        ],
      },
    }),
    defineField({
      name: 'message',
      title: 'Additional Message',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pending', value: 'pending' },
          { title: 'Confirmed', value: 'confirmed' },
          { title: 'Rescheduled', value: 'rescheduled' },
          { title: 'Cancelled', value: 'cancelled' },
          { title: 'Completed', value: 'completed' },
        ],
      },
      initialValue: 'pending',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'agentNotes',
      title: 'Agent Notes',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'confirmedAt',
      title: 'Confirmed At',
      type: 'datetime',
    }),
    defineField({
      name: 'cancelledAt',
      title: 'Cancelled At',
      type: 'datetime',
    }),
    defineField({
      name: 'cancellationReason',
      title: 'Cancellation Reason',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'userName',
      propertyTitle: 'property.title',
      status: 'status',
      date: 'preferredDate',
    },
    prepare({ title, propertyTitle, status, date }) {
      return {
        title: `${title} - ${propertyTitle}`,
        subtitle: `${status} • ${date ? new Date(date).toLocaleDateString() : 'No date'}`,
      }
    },
  },
})
