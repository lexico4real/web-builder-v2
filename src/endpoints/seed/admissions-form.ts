import { RequiredDataFromCollectionSlug } from 'payload'

export const admissionsForm: RequiredDataFromCollectionSlug<'forms'> = {
  title: 'Admissions Enquiry Form',

  confirmationType: 'message',

  confirmationMessage: {
    root: {
      type: 'root',
      children: [
        {
          type: 'heading',
          tag: 'h2',
          children: [
            {
              type: 'text',
              text: 'Thank you for your admissions enquiry.',
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Our admissions team has received your information and will contact you shortly.',
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          textFormat: 0,
          version: 1,
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  },

  fields: [
    {
      name: 'parent-full-name',
      blockName: 'parent-full-name',
      blockType: 'text',
      label: 'Parent / Guardian Full Name',
      required: true,
      width: 100,
    },
    {
      name: 'email',
      blockName: 'email',
      blockType: 'email',
      label: 'Email Address',
      required: true,
      width: 50,
    },
    {
      name: 'phone',
      blockName: 'phone',
      blockType: 'text',
      label: 'Phone Number',
      required: true,
      width: 50,
    },
    {
      name: 'child-full-name',
      blockName: 'child-full-name',
      blockType: 'text',
      label: 'Child’s Full Name',
      required: true,
      width: 100,
    },
    {
      name: 'child-age',
      blockName: 'child-age',
      blockType: 'number',
      label: 'Child’s Age',
      required: true,
      width: 50,
    },
    {
      name: 'program-of-interest',
      blockName: 'program-of-interest',
      blockType: 'select',
      label: 'Program of Interest',
      placeholder: 'Select a program',
      required: true,
      width: 50,
      options: [
        {
          label: 'Early Years',
          value: 'early-years',
        },
        {
          label: 'Primary School',
          value: 'primary-school',
        },
        {
          label: 'Secondary School',
          value: 'secondary-school',
        },
      ],
    },
    {
      name: 'preferred-start-date',
      blockName: 'preferred-start-date',
      blockType: 'select',
      label: 'Preferred Start Date',
      placeholder: 'Select an option',
      required: true,
      width: 100,
      options: [
        {
          label: 'Next Term',
          value: 'next-term',
        },
        {
          label: 'Next Academic Session',
          value: 'next-academic-session',
        },
        {
          label: 'Not Sure Yet',
          value: 'not-sure-yet',
        },
      ],
    },
    {
      name: 'message',
      blockName: 'message',
      blockType: 'textarea',
      label: 'Additional Information',
      required: false,
      width: 100,
    },
  ],

  submitButtonLabel: 'Submit Admissions Enquiry',
}
