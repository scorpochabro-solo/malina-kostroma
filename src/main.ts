import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cover, dialogs, gallery, serviceMenu } from './ui'
import { palette } from './palette'
import { choreography } from './motion'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

dialogs()
cover()
serviceMenu()
gallery()
palette()
choreography()
