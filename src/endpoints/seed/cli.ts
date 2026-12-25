import 'dotenv/config'

import { createLocalReq, getPayload } from 'payload'

import config from '@payload-config'
import { seed } from './index'

const run = async () => {
  const payload = await getPayload({
    config,
  })

  const req = await createLocalReq(
    {
      context: {
        disableRevalidate: true,
      },
    },
    payload,
  )

  try {
    await seed({
      payload,
      req,
    })

    payload.logger.info('Seed completed successfully.')

    process.exit(0)
  } catch (error) {
    payload.logger.error({
      err: error,
      message: 'Error running seed',
    })

    process.exit(1)
  }
}

void run()
