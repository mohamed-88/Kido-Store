'use client'

import { NextStudio } from 'next-sanity/studio'
// Ev path hîn jî rast e, ji ber ku ew li gorî cîhê pelê "config" digere
import config from '../../../sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
