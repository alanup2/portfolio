import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import ScrollProgressIndicator from './components/ScrollProgress';
import ParticleBackground from './components/ParticleBg';
import StickyEmail from './components/StickyEmail';
import PageTransition from './components/PageTransition';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

export default function App() {
    return (
        <ReactLenis
            root
            options={{
                lerp: 0.1,
                duration: 1.4,
            }}
        >
            <Navbar />
            <PageTransition />
            <main>
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects/:slug" element={<ProjectDetail />} />
                </Routes>
            </main>
            <Footer />
            <CustomCursor />
            <Preloader />
            <ScrollProgressIndicator />
            <ParticleBackground />
            <StickyEmail />
        </ReactLenis>
    );
}
