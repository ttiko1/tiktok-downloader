'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Play, Sparkles, Zap, Crown, CheckCircle, Loader2, Search } from 'lucide-react'
import { HeroSection } from '@/components/HeroSection'
import { VideoPreview } from '@/components/VideoPreview'
import { AuthModal } from '@/components/AuthModal'
import { useAuth } from '@/lib/auth'

export default function Home() {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [videoData, setVideoData] = useState<any>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { isAuthenticated, signIn } = useAuth()

  const handleAnalyze = async () => {
    if (!url.trim()) return
    
    setIsLoading(true)
    try {
      // Simulation d'analyse de vidéo TikTok
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Données simulées pour la démo
      setVideoData({
        id: '123456789',
        title: 'Amazing TikTok Video',
        author: '@creator',
        thumbnail: 'https://via.placeholder.com/400x300',
        duration: '0:15',
        views: '1.2M',
        likes: '89K',
        downloadUrls: {
          hd: 'https://example.com/hd.mp4',
          uhd: 'https://example.com/uhd.mp4'
        }
      })
    } catch (error) {
      console.error('Error analyzing video:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = async (quality: 'hd' | 'uhd') => {
    if (quality === 'uhd' && !isAuthenticated) {
      setShowAuthModal(true)
      return
    }
    
    // Logique de téléchargement
    console.log(`Downloading ${quality} quality`)
  }

  const handleAuth = () => {
    signIn('google')
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-2xl opacity-15 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-2xl opacity-15 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="header-frame">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <motion.div 
                className="flex items-center space-x-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center button-frame">
                  <Download className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white text-glow">TikTok Downloader</span>
              </motion.div>
              
              <motion.button
                onClick={handleAuth}
                className="button-frame px-4 py-2 rounded-full text-white hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {isAuthenticated ? (
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Connecté</span>
                  </div>
                ) : (
                  'Se connecter'
                )}
              </motion.button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <HeroSection 
          url={url}
          setUrl={setUrl}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />

        {/* Video Preview */}
        <AnimatePresence>
          {videoData && (
            <VideoPreview 
              videoData={videoData}
              onDownload={handleDownload}
              isAuthenticated={isAuthenticated}
            />
          )}
        </AnimatePresence>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-glow">
              Pourquoi nous choisir ?
            </h2>
            
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              La meilleure expérience de téléchargement TikTok avec une qualité inégalée
            </p>
          </motion.div>

          <div className="bento-grid max-w-6xl mx-auto">
            <motion.div 
              className="bento-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">Ultra Rapide</h3>
              </div>
              <p className="text-white/80">
                Téléchargez vos vidéos TikTok en quelques secondes avec notre technologie optimisée
              </p>
            </motion.div>

            <motion.div 
              className="bento-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">Sans Filigrane</h3>
              </div>
              <p className="text-white/80">
                Profitez de vidéos sans watermark avec notre option Premium gratuite
              </p>
            </motion.div>

            <motion.div 
              className="bento-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">Qualité 4K</h3>
              </div>
              <p className="text-white/80">
                Accédez à la qualité Ultra HD 2K en vous connectant gratuitement
              </p>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <AuthModal 
            onClose={() => setShowAuthModal(false)}
            onAuthSuccess={() => {
              setShowAuthModal(false)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
