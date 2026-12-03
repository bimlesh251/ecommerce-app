import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'

interface MainLayoutProps{
    children: ReactNode
}


function MainLayout({ children }: MainLayoutProps){
    return (
        <div className="flex min-h-screen flex-col bg-grey-50">
            <Header />
            <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
                {children}
            </main>
            <Footer />
        </div>
    )
}


export default MainLayout