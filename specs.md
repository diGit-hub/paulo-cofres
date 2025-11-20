# Style Specifications

## Color Scheme
- **Light Mode**:
  - Background: #ffffff (white)
  - Foreground: #171717 (dark gray)
- **Dark Mode** (prefers-color-scheme: dark):
  - Background: #0a0a0a (very dark gray)
  - Foreground: #ededed (light gray)

## Fonts
- Body font-family: Arial, Helvetica, sans-serif (fallback sans-serif fonts)
- Theme fonts: Geist Sans (--font-geist-sans) and Geist Mono (--font-geist-mono) defined in @theme inline

## Layout
- Body uses CSS custom properties for background and color
- Supports automatic dark mode switching based on user preference

## Notes
- Uses Tailwind CSS with inline theme configuration
- Simple color variables for easy customization
- No additional custom styles beyond basic theming