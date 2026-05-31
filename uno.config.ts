import { defineConfig, presetUno, presetAttributify, presetIcons, transformerDirectives, transformerVariantGroup } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons(),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
  shortcuts: {
    'btn': 'rounded-full px-6 py-3 font-bold text-sm tracking-wider uppercase transition-all duration-200 hover:scale-105 active:scale-95',
    'btn-primary': 'btn bg-[#1db954] text-black hover:bg-[#1ed760]',
    'btn-outline': 'btn border-2 border-[#535353] text-white hover:border-[#b3b3b3]',
    'btn-ghost': 'btn text-[#b3b3b3] hover:text-white',
    'card': 'bg-[#181818] rounded-xl p-4',
    'card-hover': 'card hover:bg-[#282828] transition-colors duration-200',
    'screen': 'min-h-screen flex flex-col items-center justify-center p-4',
    'spotify-bg': 'bg-[#121212]',
    'spotify-green': 'text-[#1db954]',
    'spotify-subtle': 'text-[#b3b3b3]',
    'spotify-muted': 'text-[#535353]',
  },
  theme: {
    colors: {
      spotify: {
        green: '#1db954',
        dark: '#121212',
        card: '#181818',
        hover: '#282828',
        subtle: '#b3b3b3',
        muted: '#535353',
        red: '#e91429',
      },
    },
  },
})
