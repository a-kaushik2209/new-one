'use client'

import { motion } from 'framer-motion'
import { OrbitingCircles } from '@/components/magicui/orbiting-circles'
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Server, 
  Palette,
  GitBranch,
  Cloud,
  Cpu,
  Layers,
  Terminal,
  Zap,
  Sparkles,
  Brain,
  Rocket
} from 'lucide-react'

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
        >
          <Sparkles className="text-emerald-400" size={16} />
          <span className="text-emerald-400 text-sm font-medium tracking-wide">TECHNICAL EXPERTISE</span>
        </motion.div>
        
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gradient mb-6 tracking-tight">
          Skills & Expertise
        </h2>
        <p className="text-xl sm:text-2xl text-gray-300 dark:text-gray-300 text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
          A comprehensive toolkit for building modern, scalable applications with cutting-edge technologies
        </p>
      </motion.div>

      {/* Main Orbiting Circles */}
      <div className="relative flex h-[700px] w-full flex-col items-center justify-center overflow-hidden mb-24">
        {/* Ambient glow effect */}
        <div className="absolute inset-0 bg-gradient-radial from-emerald-500/5 via-transparent to-transparent"></div>
        


        {/* Inner orbit - Core Technologies */}
        <OrbitingCircles iconSize={80} radius={140} speed={1.2} className="z-10 orbiting-circles-glow">
          {/* React */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-[#61DAFB]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M12 10.11c1.03 0 1.87.84 1.87 1.89s-.84 1.89-1.87 1.89c-1.03 0-1.87-.84-1.87-1.89s.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7c-.52-.59-1.03-1.23-1.51-1.9a22.7 22.7 0 0 1-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86c.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5l-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9s-1.17 0-1.71.03c-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47c.54.03 1.11.03 1.71.03s1.17 0 1.71-.03c.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7c.52.59 1.03 1.23 1.51 1.9c.82.08 1.63.2 2.4.36c.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86c-.27-.06-.57-.11-.88-.16l.3.51m1.45-7.05c1.47.84 1.63 3.05 1.01 5.63c2.54.75 4.37 1.99 4.37 3.68s-1.83 2.93-4.37 3.68c.62 2.58.46 4.79-1.01 5.63c-1.46.84-3.45-.12-5.37-1.95c-1.92 1.83-3.91 2.79-5.37 1.95c-1.47-.84-1.63-3.05-1.01-5.63C.98 14.93-.85 13.69-.85 12s1.83-2.93 4.37-3.68C3.14 5.74 3.3 3.53 4.77 2.69C6.23 1.85 8.22 2.81 10.14 4.64c1.92-1.83 3.91-2.79 5.37-1.95M17.92 6.79c.1.32.18.69.24 1.07c.27-.1.53-.19.78-.29c-.25-.27-.54-.53-.85-.78c-.05.33-.1.66-.17 1m-1.63-1.79c.17.1.32.22.45.35c.14-.13.28-.23.42-.32c-.2-.1-.42-.2-.64-.28c-.08.08-.15.16-.23.25M9.71 4.25c-.08-.09-.15-.17-.23-.25c-.22.08-.44.18-.64.28c.14.09.28.19.42.32c.13-.13.28-.25.45-.35M7.17 6.79c-.07-.34-.12-.67-.17-1c-.31.25-.6.51-.85.78c.25.1.51.19.78.29c.06-.38.14-.75.24-1.07M5.69 12c0-.65.39-1.36 1.7-1.91c.54-.22 1.15-.39 1.82-.52c-.11-.63-.17-1.22-.17-1.75c0-.68.06-1.31.14-1.91c-.55-.1-1.06-.2-1.51-.32c-1.53-.41-2.4-.99-2.4-1.59s.87-1.18 2.4-1.59c.45-.12.96-.22 1.51-.32c-.08-.6-.14-1.23-.14-1.91c0-.53.06-1.12.17-1.75c-.67-.13-1.28-.3-1.82-.52C6.08 1.36 5.69.65 5.69 0s.39 1.36 1.7 1.91c.54.22 1.15.39 1.82.52c.11.63.17 1.22.17 1.75c0 .68-.06 1.31-.14 1.91c.55.1 1.06.2 1.51.32c1.53.41 2.4.99 2.4 1.59s-.87 1.18-2.4 1.59c-.45.12-.96.22-1.51.32c.08.6.14 1.23.14 1.91c0 .53-.06 1.12-.17 1.75c.67.13 1.28.3 1.82.52c1.31.55 1.7 1.26 1.7 1.91"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              React
            </div>
          </motion.div>

          {/* Node.js */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-[#339933]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l1.95 1.12c.95.46 1.27.46 1.71.46c1.4 0 2.21-.85 2.21-2.33V8.44c0-.12-.1-.22-.22-.22H8.5c-.12 0-.22.1-.22.22v8.18c0 .63-.65 1.26-1.74.73L4.76 16.2c-.06-.03-.1-.09-.1-.15V7.47c0-.06.04-.12.1-.15l7.44-4.3c.06-.03.14-.03.2 0l7.44 4.3c.06.03.1.09.1.15v8.58c0 .06-.04.12-.1.15l-7.44 4.3c-.06.03-.14.03-.2 0L9.93 19.5c-.09-.05-.2-.05-.29 0c-.27.17-.32.23-.82.23c-.14 0-.26-.05-.34-.14c-.27-.32-.16-.75.26-1.22l2.41-2.35c.06-.06.1-.14.1-.24V8.44c0-.12-.1-.22-.22-.22h-.93c-.12 0-.22.1-.22.22v7.34L8.76 17.6c-.54.52-.82 1.26-.82 2.07c0 1.23.75 1.78 2.01 1.78c.53 0 1.04-.19 1.48-.54l2.25-2.04c.47-.43.73-1.04.73-1.69V8.44c0-.12-.1-.22-.22-.22h-.93c-.12 0-.22.1-.22.22v8.74c0 .28-.23.5-.5.5s-.5-.22-.5-.5V8.44c0-.12-.1-.22-.22-.22H9.5c-.12 0-.22.1-.22.22v8.74c0 .28-.23.5-.5.5s-.5-.22-.5-.5V8.44c0-.12-.1-.22-.22-.22h-.93c-.12 0-.22.1-.22.22v8.74c0 .28-.23.5-.5.5s-.5-.22-.5-.5V8.44c0-.12-.1-.22-.22-.22H5.5c-.12 0-.22.1-.22.22v8.74c0 .28-.23.5-.5.5s-.5-.22-.5-.5V8.44c0-.12-.1-.22-.22-.22h-.93c-.12 0-.22.1-.22.22v8.74c0 .28-.23.5-.5.5s-.5-.22-.5-.5V7.47c0-.56.3-1.08.78-1.36l7.44-4.3c.23-.13.51-.2.78-.2"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Node.js
            </div>
          </motion.div>

          {/* TypeScript */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-[#3178C6]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361a5.093 5.093 0 0 0-.717-.26a5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              TypeScript
            </div>
          </motion.div>

          {/* Next.js */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-white"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474s.012 1.0884.108 1.7476c.652 4.506 3.8591 8.2919 8.2087 9.6945.7789.2511 1.6.4223 2.5337.5255.3636.04 1.9354.04 2.299 0 1.6117-.1783 2.9772-.577 4.3237-1.2643.2065-.1056.2464-.1337.2183-.1573-.0188-.0139-.8987-1.1938-1.9543-2.62l-1.919-2.592-2.4047-3.5583c-1.3231-1.9564-2.4117-3.556-2.4211-3.556-.0094-.0026-.0187 1.5787-.0235 3.509-.0067 3.3802-.0093 3.5162-.0516 3.596-.061.115-.108.1618-.2064.2134-.075.0374-.1408.0445-.5429.0445h-.4570l-.0803-.0516c-.0516-.0336-.0939-.0822-.1213-.1201-.0329-.0537-.0516-.1213-.0516-.1942V9.5082l.0388-.0516c.0516-.0602.1213-.1213.2013-.1434.0561-.0187.2169-.0235 1.0656-.0235.9947 0 1.0597.0047 1.1856.0673.0561.0187.1306.0844.1663.1377.0188.0281 1.0284 1.5416 2.4423 3.6697l2.4281 3.5991L18.6043 7.9908c.4675-.6882.8540-1.2490.8540-1.2490s-.2204-.1925-.9947-.1925c-.7743 0-.9947.1925-.9947.1925s.3869.5608.8540 1.2490L18.6043 7.9908l2.4281 3.5991c1.4139 2.1281 2.4235 3.6416 2.4423 3.6697.0357.0533.1102.1190.1663.1377.1259.0626.1909.0673 1.1856.0673.8487 0 1.0095.0048 1.0656.0235.08.0221.1497.0832.2013.1434l.0388.0516v8.2062c0 .0729-.0187.1405-.0516.1942-.0274.0379-.0697.0865-.1213.1201l-.0803.0516h-.4570c-.4021 0-.4679-.0071-.5429-.0445-.0984-.0516-.1454-.0984-.2064-.2134-.0423-.0798-.0449-.2158-.0516-.596-.0048-1.9303-.0141-3.5116-.0235-3.509-.0094 0-1.0980 1.5996-2.4211 3.556L11.1924 16.0037l-1.919 2.592c-1.0556 1.4262-1.9355 2.6061-1.9543 2.62-.0281.0236.0118.0517.2183.1573 1.3465.6873 2.712 1.0860 4.3237 1.2643.3636.04 1.9354.04 2.299 0 .9337-.1032 1.7548-.2744 2.5337-.5255 4.3496-1.4026 7.5567-5.1885 8.2087-9.6945.0962-.6592.108-.8537.108-1.7476s-.012-1.0884-.108-1.7474C23.2302 5.1958 20.2204 1.9143 16.1938.5589 15.2173.2578 14.2582.0866 13.2042.0163 12.8406-.0234 11.7725-.0234 11.5725 0z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Next.js
            </div>
          </motion.div>

          {/* MongoDB */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-[#47A248]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              MongoDB
            </div>
          </motion.div>

          {/* Python */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-[#3776AB]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Python
            </div>
          </motion.div>
        </OrbitingCircles>

        {/* Middle orbit - Tools & Frameworks */}
        <OrbitingCircles iconSize={64} radius={220} reverse speed={0.8} className="z-10 orbiting-circles-glow">
          {/* Git */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-[#F05032]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Git
            </div>
          </motion.div>

          {/* Docker */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-[#2496ED]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338 0-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983 0 1.938-.089 2.844-.266a11.94 11.94 0 003.766-1.568c1.156-.665 2.144-1.52 2.94-2.537 1.5-2.04 2.277-4.521 2.277-4.521s.15-.267.368-.608c.369-.58.846-1.339.846-2.36v-.007c-.001-.679-.758-1.244-.796-1.275"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Docker
            </div>
          </motion.div>

          {/* AWS */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-[#FF9900]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335c-.072.048-.144.071-.2.071-.08 0-.16-.04-.239-.112a2.729 2.729 0 01-.287-.375 6.94 6.94 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.383-.591-.894-.591-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.27 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.032-.863.104-.296.064-.583.16-.863.28-.128.055-.224.08-.279.08-.104 0-.16-.08-.16-.231v-.367c0-.12.016-.208.056-.263.04-.056.112-.112.207-.16.28-.144.615-.264 1.005-.36.391-.095.807-.144 1.246-.144.95 0 1.644.216 2.091.647.439.432.663 1.085.663 1.963v2.586zm-3.24 1.214c.263 0 .535-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.391.518-.391.917 0 .375.095.655.279.838.191.184.455.272.807.272l.048.032zm6.41.862c-.135 0-.224-.024-.272-.08-.047-.048-.087-.16-.119-.311L7.295 5.503c-.031-.135-.047-.224-.047-.271 0-.104.055-.16.16-.16h.654c.135 0 .231.024.279.08.056.048.095.16.127.312l2.070 8.157 1.924-8.157c.024-.152.063-.264.119-.312.056-.056.151-.08.279-.08h.535c.135 0 .231.024.287.08.056.048.095.16.119.312l1.947 8.249 2.126-8.249c.032-.152.08-.264.127-.312.056-.056.151-.08.279-.08h.622c.104 0 .16.055.16.16 0 .032-.008.063-.016.104-.008.04-.024.104-.056.184l-2.295 6.218c-.032.152-.072.264-.119.312-.056.056-.151.08-.279.08h-.575c-.135 0-.231-.024-.287-.08-.056-.048-.095-.16-.119-.312L13.287 7.8l-1.908 5.447c-.024.152-.063.264-.119.312-.056.056-.151.08-.287.08h-.575zm9.761.199c-.399 0-.798-.047-1.189-.144-.391-.096-.695-.2-.918-.32-.128-.071-.215-.151-.247-.231-.032-.08-.056-.168-.056-.263v-.383c0-.152.063-.231.183-.231.048 0 .096.008.151.032.048.024.12.056.2.095.279.127.574.224.886.28.319.055.63.08.95.08.502 0 .894-.088 1.165-.264.279-.176.415-.423.415-.75 0-.22-.08-.415-.24-.583-.159-.168-.454-.32-.877-.454l-1.26-.399c-.646-.2-1.117-.495-1.405-.886-.287-.383-.431-.83-.431-1.342 0-.383.08-.718.24-1.006.159-.287.375-.535.646-.734.271-.2.583-.343.942-.431.36-.087.734-.127 1.117-.127.176 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.151.048.271.096.367.151.096.048.168.104.207.168.04.063.063.135.063.231v.351c0 .152-.063.231-.183.231-.063 0-.16-.024-.279-.08-.622-.287-1.325-.431-2.11-.431-.454 0-.807.072-1.06.216-.247.144-.375.367-.375.67 0 .22.087.407.255.566.168.159.479.32.926.454l1.237.39c.638.2 1.093.479 1.365.838.271.36.407.774.407 1.246 0 .391-.08.742-.231 1.045-.159.304-.375.566-.655.782-.279.216-.614.375-1.006.486-.391.111-.822.167-1.277.167z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              AWS
            </div>
          </motion.div>

          {/* Tailwind CSS */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-[#06B6D4]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Tailwind CSS
            </div>
          </motion.div>

          {/* PostgreSQL */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-[#336791]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M23.5593 14.7228a.5269.5269 0 0 0-.0563-.2062L20.2 3.0166a.5271.5271 0 0 0-.2562-.3166.5295.5295 0 0 0-.3833-.0833L4.3167 5.2833a.5271.5271 0 0 0-.3833.2562L.5167 17.05a.5271.5271 0 0 0 .0833.5562.5295.5295 0 0 0 .4562.2062h2.9l1.2833 3.85a.5271.5271 0 0 0 .5.3667h8.3333a.5271.5271 0 0 0 .5-.3667l1.2833-3.85h2.9a.5295.5295 0 0 0 .4562-.2062.5271.5271 0 0 0 .0833-.5562zM5.05 6.2l14.1167-2.6667L21.6 14.2H19.35l-.8167-2.45a.5271.5271 0 0 0-.5-.3667H5.9667a.5271.5271 0 0 0-.5.3667L4.65 14.2H2.4zm8.6167 14.5667H10.3333L9.5 18.8h5l-.8333 1.9667zm4.8833-3.85H5.45l.8167-2.45h11.4666z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              PostgreSQL
            </div>
          </motion.div>

          {/* GraphQL */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white/20 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              className="text-[#E10098]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M14.051 2.751l4.935 2.85c.816-.859 2.173-.859 2.99 0c.816.859.816 2.25 0 3.109c-.408.429-.969.644-1.53.644v5.692c.561 0 1.122.215 1.53.644c.816.859.816 2.25 0 3.109s-2.174.859-2.99 0L13.051 21.25c-.408.429-.969.644-1.53.644s-1.122-.215-1.53-.644l-4.935-2.85c-.816.859-2.173.859-2.99 0c-.816-.859-.816-2.25 0-3.109c.408-.429.969-.644 1.53-.644V8.955c-.561 0-1.122-.215-1.53-.644c-.816-.859-.816-2.25 0-3.109s2.174-.859 2.99 0l4.935-2.85c.408-.429.969-.644 1.53-.644s1.122.215 1.53.644zM12 1.5c-.408 0-.816.153-1.122.459L6.051 4.809c-.612-.306-1.377-.153-1.836.306c-.612.612-.612 1.607 0 2.219c.306.306.765.459 1.224.459v5.692c-.459 0-.918.153-1.224.459c-.612.612-.612 1.607 0 2.219s1.607.612 2.219 0l4.827 2.85c.306.306.714.459 1.122.459s.816-.153 1.122-.459l4.827-2.85c.612.306 1.377.153 1.836-.306c.612-.612.612-1.607 0-2.219c-.306-.306-.765-.459-1.224-.459V8.955c.459 0 .918-.153 1.224-.459c.612-.612.612-1.607 0-2.219s-1.607-.612-2.219 0L13.122 1.959C12.816 1.653 12.408 1.5 12 1.5z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              GraphQL
            </div>
          </motion.div>
        </OrbitingCircles>

        {/* Outermost orbit - Additional Technologies */}
        <OrbitingCircles iconSize={52} radius={300} speed={0.6} className="z-10 orbiting-circles-glow">
          {/* Prisma */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/15 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-[#2D3748]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M21.8068 18.2848L13.5528.7565c-.207-.4382-.639-.7273-1.1286-.7541-.5023-.0293-.9523.2036-1.1991.6165L3.9745 16.9434c-.2468.4129-.2062.9286.0915 1.3044l6.7441 8.4493c.297.3758.7581.5329 1.2045.4099l12.7321-3.5398c.4464-.1229.7961-.4398.9129-.8267.1168-.3869.0064-.8071-.2928-1.0957zM17.6 19.9l-5.6 1.6c-.2.05-.4-.1-.4-.3l-.4-12.4c0-.2.2-.4.4-.3l8.2 2.1c.2.05.3.3.2.5l-2.4 8.8z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Prisma
            </div>
          </motion.div>

          {/* Redis */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/15 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-[#DC382D]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M10.5 2.661l.54.997-1.797.644-.54-.997L10.5 2.661zm2.077.702l.54.997-1.797.644-.54-.997 1.797-.644zm2.077.702l.54.997-1.797.644-.54-.997 1.797-.644zm2.077.702l.54.997-1.797.644-.54-.997 1.797-.644zm2.077.702l.54.997-1.797.644-.54-.997 1.797-.644zm2.077.702l.54.997-1.797.644-.54-.997 1.797-.644zM24 8.648c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-1.226 1.409c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379zm-2.077.702c0 .209-.183.379-.409.379-.226 0-.409-.17-.409-.379s.183-.379.409-.379c.226 0 .409.17.409.379z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Redis
            </div>
          </motion.div>

          {/* Vercel */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/15 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-white"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M24 22.525H0l12-21.05 12 21.05z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Vercel
            </div>
          </motion.div>

          {/* Framer Motion */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/15 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-[#0055FF]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M4 0h16l-8 12v12l-8-12V0z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Framer Motion
            </div>
          </motion.div>

          {/* Express.js */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/15 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-[#000000]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957c-2.864 1.607-6.509.018-7.978-2.667a6.046 6.046 0 01-.54-3.879l.002-.071z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Express.js
            </div>
          </motion.div>

          {/* Figma */}
          <motion.div 
            className="group relative w-full h-full bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/15 hover:bg-white/20 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-[#F24E1E]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <path fill="currentColor" d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.392 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.355-3.019-3.019-3.019z"/>
            </motion.svg>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Figma
            </div>
          </motion.div>
        </OrbitingCircles>
      </div>



      {/* Explore My Technologies Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
          Explore My Technologies
        </h3>
        <p className="text-gray-400 mb-10 text-lg font-light">
          Core technologies and tools I use to build modern applications
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {[
            // Orbiting Circle Technologies
            'React', 'Node.js', 'TypeScript', 'Next.js', 'MongoDB', 'Python',
            'Git', 'Docker', 'AWS', 'Tailwind CSS', 'PostgreSQL', 'GraphQL',
            'Prisma', 'Redis', 'Vercel', 'Framer Motion', 'Express.js', 'Figma',
            // Additional Technologies
            'Machine Learning', 'Artificial Intelligence', 'Blockchain Technology', 
            'WebGL & Three.js', 'Microservices Architecture', 'REST APIs',
            'WebAssembly', 'Progressive Web Apps', 'Edge Computing', 'Serverless Functions',
            'Kubernetes', 'CI/CD Pipelines', 'Cloud Computing', 'DevOps'
          ].map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-6 py-3 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium hover:bg-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300 cursor-default shadow-lg hover:shadow-emerald-500/10"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills