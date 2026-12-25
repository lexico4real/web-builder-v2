import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { SchoolIntroductionBlock } from '@/blocks/SchoolIntroduction/Component'
import { StatisticsBlock } from '@/blocks/Statistics/Component'
import { ProgramsBlock } from '@/blocks/Programs/Component'
import { FeaturesBlock } from '@/blocks/Features/Component'
import { PrincipalMessageBlock } from '@/blocks/PrincipalMessage/Component'
import { FacilitiesBlock } from '@/blocks/Facilities/Component'
import { GalleryBlock } from '@/blocks/Gallery/Component'
import { NewsEventsBlock } from '@/blocks/NewsEvents/Component'
import { TestimonialsBlock } from '@/blocks/Testimonials/Component'
import { AdmissionsCTABlock } from '@/blocks/AdmissionsCTA/Component'
import { StaffBlock } from '@/blocks/Staff/Component'
import { MissionVisionBlock } from '@/blocks/MissionVision/Component'
import { ValuesBlock } from '@/blocks/Values/Component'
import { CarouselBlock } from '@/blocks/Carousel/Component'

type PageBlock = Page['layout'][0]

type BlockComponent = React.ComponentType<
  PageBlock & {
    disableInnerContainer?: boolean
  }
>

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  carousel: CarouselBlock,

  schoolIntroduction: SchoolIntroductionBlock,
  statistics: StatisticsBlock,
  programs: ProgramsBlock,
  staff: StaffBlock,
  features: FeaturesBlock,
  principalMessage: PrincipalMessageBlock,
  facilities: FacilitiesBlock,
  gallery: GalleryBlock,
  newsEvents: NewsEventsBlock,
  testimonials: TestimonialsBlock,
  admissionsCTA: AdmissionsCTABlock,
  missionVision: MissionVisionBlock,
  values: ValuesBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = ({ blocks }) => {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return null
  }

  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (!blockType || !(blockType in blockComponents)) {
          return null
        }

        const Block = blockComponents[
          blockType as keyof typeof blockComponents
        ] as unknown as BlockComponent

        return (
          <div className="my-16" key={block.id ?? index}>
            <Block {...block} disableInnerContainer />
          </div>
        )
      })}
    </Fragment>
  )
}
