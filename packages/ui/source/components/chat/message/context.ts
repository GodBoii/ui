import { createContext } from 'react'

import type { PartLookup } from './helpers/renderers.js'

export const renderersContext = createContext<PartLookup>({})
