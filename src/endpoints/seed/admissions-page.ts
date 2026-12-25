import type { Form } from '@/payload-types'
import type { RequiredDataFromCollectionSlug } from 'payload'

type AdmissionsPageArgs = {
  admissionsForm: Form
}

export const admissionsPage = ({
  admissionsForm,
}: AdmissionsPageArgs): RequiredDataFromCollectionSlug<'pages'> => {
  return {
    title: 'Admissions',
    slug: 'admissions',
    _status: 'published',

    hero: {
      type: 'none',
    },

    layout: [
      {
        blockType: 'formBlock',
        enableIntro: true,
        form: admissionsForm,
        introContent: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h1',
                children: [
                  {
                    type: 'text',
                    text: 'Begin Your Child’s Journey With Us',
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
                    text: 'We are delighted that you are considering our school for your child’s education. Complete the form below and our admissions team will contact you with the next steps.',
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
      },
    ],
  }
}
