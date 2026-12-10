// Code Connect for Figma component "Uploaded - Official Recalls" (node 6:4).
// Requires the @figma/code-connect package in the project.
import figma from '@figma/code-connect'
import { OfficialRecalls } from './OfficialRecalls'

figma.connect(
  OfficialRecalls,
  'https://www.figma.com/design/LLyChlmbeCTDX1kqM0zTXR/Greenlight-Scanner-Screens?node-id=6-4',
  {
    example: () => <OfficialRecalls />,
  }
)
