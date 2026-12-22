// Gera public/og-image.jpg (1200x630) a partir do banner, no prebuild.
// Binário não é versionado; a imagem social nasce em todo build/deploy.
import sharp from 'sharp'

const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="430" width="1200" height="200" fill="#042f42" fill-opacity="0.92"/>
  <rect x="0" y="430" width="1200" height="8" fill="#f5c542"/>
  <text x="56" y="522" font-family="DejaVu Sans, sans-serif" font-size="62" font-weight="bold" fill="#ffffff">Salinas Serviços</text>
  <text x="58" y="572" font-family="DejaVu Sans, sans-serif" font-size="30" fill="#ffe08a">Profissionais e comércios de Salinas da Margarida — BA</text>
</svg>`)

await sharp('src/assets/salinas-banner-1600.webp')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.85 })
  .composite([{ input: overlay }])
  .jpeg({ quality: 82, progressive: true })
  .toFile('public/og-image.jpg')
console.log('[og] public/og-image.jpg 1200x630 gerado')
