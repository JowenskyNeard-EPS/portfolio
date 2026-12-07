import { writeFileSync } from 'node:fs'

import {
  PATHS,
  loadModel,
  renderCss,
  renderTokenModel,
  renderTs,
} from './lib.mjs'

const model = loadModel()

writeFileSync(PATHS.css, renderCss(model))
writeFileSync(PATHS.ts, renderTs(model))
writeFileSync(PATHS.model, renderTokenModel(model))

process.stdout.write(
  `tokens: wrote ${model.palette.length} palette, ${model.ramps.length} ramp colors, ${Object.keys(model.themes).length} themes\n`,
)
