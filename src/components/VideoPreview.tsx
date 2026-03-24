'use client'

import { motion } from 'framer-motion'
import { Download, Play, Eye, Heart, Crown, Lock } from 'lucide-react'

interface VideoPreviewProps {
  videoData: {
    id: string
    title: string
    author: string
    thumbnail: string
    duration: string
    views: string
    likes: string
    downloadUrls: {
      hd: string
      uhd: string
    }
  }
  onDownload: (quality: 'hd' | 'uhd') => void
  isAuthenticated: boolean
}

export function VideoPreview({ videoData, onDownload, isAuthenticated }: VideoPreviewProps) {
  return (
    <motion.section 
      className="container mx-auto px-4 py-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="max-w-4xl mx-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="glass rounded-3xl overflow-hidden border border-white/20">
          {/* Video Thumbnail */}
          <div className="relative aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20">
            <img 
              src={videoData.thumbnail} 
              alt={videoData.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <motion.div 
                className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Play className="w-8 h-8 text-purple-600 ml-1" />
              </motion.div>
            </div>
            
            {/* Duration Badge */}
            <div className="absolute bottom-4 right-4 glass px-3 py-1 rounded-full">
              <span className="text-white text-sm font-medium">{videoData.duration}</span>
            </div>
          </div>

          {/* Video Info */}
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-2">{videoData.title}</h2>
                <p className="text-white/60">par {videoData.author}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center space-x-2">
                <Eye className="w-5 h-5 text-white/60" />
                <span className="text-white/80">{videoData.views} vues</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-white/60" />
                <span className="text-white/80">{videoData.likes} j'aime</span>
              </div>
            </div>

            {/* Download Options */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Options de téléchargement</h3>
              
              {/* HD Option */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <button
                  onClick={() => onDownload('hd')}
                  className="w-full glass hover:bg-white/20 border border-white/20 rounded-2xl p-6 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">HD</span>
                      </div>
                      <div className="text-left">
                        <h4 className="text-white font-semibold text-lg">1080p HD</h4>
                        <p className="text-white/60 text-sm">Haute définition - Gratuit</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Download className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                      <span className="text-white/60 group-hover:text-white transition-colors">Télécharger</span>
                    </div>
                  </div>
                </button>
              </motion.div>

              {/* UHD Option */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <button
                  onClick={() => onDownload('uhd')}
                  className="w-full relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-2xl"></div>
                  <div className="relative glass hover:bg-white/20 border border-yellow-400/30 rounded-2xl p-6 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                          <Crown className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-white font-semibold text-lg flex items-center space-x-2">
                            <span>Ultra HD 2K</span>
                            {!isAuthenticated && (
                              <Lock className="w-4 h-4 text-yellow-400" />
                            )}
                          </h4>
                          <p className="text-white/60 text-sm">
                            {isAuthenticated ? 'Qualité premium - Gratuit' : 'Connexion requise - Gratuit'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Download className="w-5 h-5 text-yellow-400 group-hover:text-yellow-300 transition-colors" />
                        <span className="text-yellow-400 group-hover:text-yellow-300 transition-colors">
                          {isAuthenticated ? 'Télécharger' : 'Débloquer'}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.div>

              {/* Features Comparison */}
              <motion.div 
                className="mt-8 p-6 glass rounded-2xl border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h4 className="text-white font-semibold mb-4">Comparaison des qualités</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-white/80 text-sm">1080p HD: 1920x1080 pixels</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-white/80 text-sm">Parfait pour les réseaux sociaux</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-white/80 text-sm">2K UHD: 2560x1440 pixels</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-white/80 text-sm">Idéal pour les écrans larges</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
