import React, { useState, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { AnnouncementBar } from '../components/navbar/AnnouncementBar'
import { Navbar } from '../components/navbar/Navbar'
import { MobileMenuDrawer } from '../components/navbar/MobileMenuDrawer'
import { Footer } from '../components/footer/Footer'
import { CartDrawer } from '../components/layout/CartDrawer'
import { SearchModal } from '../components/common/SearchModal'
import { ScrollToTop } from '../components/common/ScrollToTop'
import { NotificationToastContainer } from '../components/common/NotificationToast'
import { BottomNav } from '../components/layout/BottomNav'

interface MainLayoutProps {
  children?: React.ReactNode
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-espresso selection:bg-champagne/30 selection:text-chocolate font-sans overflow-x-hidden">
      <ScrollToTop />

      <AnnouncementBar />

      <Navbar
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className="flex-1 pb-16 lg:pb-0">
        <Suspense
          fallback={
            <div className="min-h-[60vh] bg-ivory flex items-center justify-center">
              <span className="w-7 h-7 border-2 border-chocolate/20 border-t-chocolate rounded-full animate-spin" />
            </div>
          }
        >
          {children || <Outlet />}
        </Suspense>
      </main>

      <Footer />

      <BottomNav onOpenSearch={() => setIsSearchOpen(true)} />

      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <CartDrawer />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <NotificationToastContainer />
    </div>
  )
}
