import type { RequiredDataFromCollectionSlug } from 'payload'

export const programs: RequiredDataFromCollectionSlug<'programs'>[] = [
  {
    name: 'Early Years',
    slug: 'early-years',
    description:
      'A nurturing and engaging environment where young children develop confidence, curiosity, independence, and a lifelong love of learning.',
    ageRange: 'Ages 2-5',
    displayOrder: 1,
    featured: true,
    features: [
      {
        feature: 'Play-based and child-centred learning',
      },
      {
        feature: 'Early literacy and numeracy development',
      },
      {
        feature: 'Creative arts, music, and movement',
      },
      {
        feature: 'Social and emotional development',
      },
    ],
  },

  {
    name: 'Primary School',
    slug: 'primary-school',
    description:
      'A strong academic foundation that develops confident learners, critical thinkers, effective communicators, and responsible young citizens.',
    ageRange: 'Ages 6-11',
    displayOrder: 2,
    featured: true,
    features: [
      {
        feature: 'Strong foundations in literacy and numeracy',
      },
      {
        feature: 'Science, technology, and creative learning',
      },
      {
        feature: 'Character and leadership development',
      },
      {
        feature: 'Sports and extracurricular activities',
      },
    ],
  },

  {
    name: 'Junior Secondary School',
    slug: 'junior-secondary-school',
    description:
      'A dynamic learning experience that strengthens academic knowledge while preparing students for greater independence and future academic challenges.',
    ageRange: 'Ages 12-14',
    displayOrder: 3,
    featured: true,
    features: [
      {
        feature: 'Broad and balanced academic curriculum',
      },
      {
        feature: 'Critical thinking and problem-solving',
      },
      {
        feature: 'Technology & digital literacy',
      },
      {
        feature: 'Leadership & personal development',
      },
    ],
  },

  {
    name: 'Senior Secondary School',
    slug: 'senior-secondary-school',
    description:
      'Focused academic preparation that equips students with the knowledge, skills, confidence, and direction needed for university and life beyond school.',
    ageRange: 'Ages 15-18',
    displayOrder: 4,
    featured: true,
    features: [
      {
        feature: 'Preparation for external examinations',
      },
      {
        feature: 'University & career guidance',
      },
      {
        feature: 'Advanced academic & research skills',
      },
      {
        feature: 'Leadership & life-skills development',
      },
    ],
  },
]
