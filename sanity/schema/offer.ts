import { defineField, defineType } from 'sanity'

export const offer = defineType({
  name: 'offer',
  title: 'Special Offer',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Offer Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'discountType',
      title: 'Discount Type',
      type: 'string',
      options: {
        list: [
          { title: 'Percentage Off', value: 'percentage' },
          { title: 'Fixed Amount Off', value: 'fixed' },
          { title: 'Special Financing', value: 'financing' },
          { title: 'Free Service', value: 'service' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'discountValue',
      title: 'Discount Value',
      type: 'number',
      description: 'Percentage (e.g., 10 for 10%) or fixed amount',
    }),
    defineField({
      name: 'terms',
      title: 'Terms & Conditions',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'validFrom',
      title: 'Valid From',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'validUntil',
      title: 'Valid Until',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'applicableProperties',
      title: 'Applicable Properties',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'property' }] }],
      description: 'Leave empty for all properties',
    }),
    defineField({
      name: 'applicableCategories',
      title: 'Applicable Categories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
    }),
    defineField({
      name: 'bannerImage',
      title: 'Banner Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    defineField({
      name: 'badgeText',
      title: 'Badge Text',
      type: 'string',
      description: 'e.g., "Limited Time", "Exclusive Offer"',
    }),
    defineField({
      name: 'badgeColor',
      title: 'Badge Color',
      type: 'string',
      options: {
        list: [
          { title: 'Red', value: 'red' },
          { title: 'Orange', value: 'orange' },
          { title: 'Green', value: 'green' },
          { title: 'Blue', value: 'blue' },
          { title: 'Purple', value: 'purple' },
        ],
      },
      initialValue: 'red',
    }),
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'featured',
      title: 'Featured Offer',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'priority',
      title: 'Priority',
      type: 'number',
      initialValue: 0,
      description: 'Higher priority shows first',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      discountType: 'discountType',
      discountValue: 'discountValue',
      validUntil: 'validUntil',
      media: 'bannerImage',
    },
    prepare({ title, discountType, discountValue, validUntil, media }) {
      const discount = discountType === 'percentage' ? `${discountValue}%` : `$${discountValue}`
      return {
        title,
        subtitle: `${discount} off • Ends ${validUntil ? new Date(validUntil).toLocaleDateString() : 'N/A'}`,
        media,
      }
    },
  },
})
