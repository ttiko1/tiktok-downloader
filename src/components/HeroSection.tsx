'use client'

import { motion } from 'framer-motion'
import { Search, Loader2, Sparkles } from 'lucide-react'

interface HeroSectionProps {
  url: string
  setUrl: (url: string) => void
  onAnalyze: () => void
  isLoading: boolean
}

export function HeroSection({ url, setUrl, onAnalyze, isLoading }: HeroSectionProps) {
  return (
    <section className="container mx-auto px-4 py-20">
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="gradient-text text-glow">TikTok Downloader</span>
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Téléchargez vos vidéos TikTok préférées en HD 1080p et Ultra HD 2K sans filigrane
        </motion.p>

        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="feature-badge flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-sm">100% Gratuit</span>
          </div>
          <div className="feature-badge flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-white text-sm">Sans Filigrane</span>
          </div>
          <div className="feature-badge flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            <span className="text-white text-sm">Ultra HD 2K</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Magnetic Input Section */}
      <motion.div 
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50"></div>
          
          <div className="relative card-frame p-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Collez le lien TikTok ici..."
                  className="magnetic-input w-full pl-12 pr-4 py-4 bg-transparent border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none"
                  onKeyPress={(e) => e.key === 'Enter' && !isLoading && onAnalyze()}
                />
              </div>
              
              <motion.button
                onClick={onAnalyze}
                disabled={isLoading || !url.trim()}
                className="relative overflow-hidden group premium-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="relative flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analyse...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Analyser</span>
                    </>
                  )}
                </div>
              </motion.button>
            </div>
            
            <motion.div 
              className="mt-4 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <p className="text-white/60 text-sm">
                Supporte tous les liens TikTok -{" "}
                <span className="text-purple-400">tiktok.com/@username/video/1234567890</span>
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Features */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <motion.div 
          className="text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
            <span className="text-2xl font-bold text-white">HD</span>
          </div>
          <h3 className="text-white font-semibold mb-2">1080p HD</h3>
          <p className="text-white/60 text-sm">Qualité haute définition pour tous</p>
        </motion.div>

        <motion.div 
          className="text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center">
            <span className="text-2xl font-bold text-white">2K</span>
          </div>
          <h3 className="text-white font-semibold mb-2">Ultra HD 2K</h3>
          <p className="text-white/60 text-sm">Qualité premium (connexion requise)</p>
        </motion.div>

        <motion.div 
          className="text-center"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
            <span className="text-xl">✓</span>
          </div>
          <h3 className="text-white font-semibold mb-2">Sans Filigrane</h3>
          <p className="text-white/60 text-sm">Vidéres propres et professionnelles</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
