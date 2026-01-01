import React from 'react';
import Hero from './components/Hero';
import RoleCards from './components/RoleCards';
import TrustSection from './components/TrustSection';
import AICoPilot from './components/AICoPilot';
import Explainer from './components/Explainer';
import SignupForm from './components/SignupForm';
import Footer from './components/Footer';

function App() {
    return (
        <div className="app-wrapper">
            {/* Navigation Placeholder */}
            <nav className="container" style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px' }}>PROMMERSIVE</div>
                <div style={{ display: 'flex', gap: '2rem', display: 'none' }}> {/* Hidden on mobile for now */}
                    <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Network</a>
                    <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Roles</a>
                    <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Support</a>
                </div>
                <button className="btn-primary" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>Join Pilot</button>
            </nav>

            <Hero />
            <RoleCards />
            <TrustSection />
            <AICoPilot />
            <Explainer />
            <SignupForm />
            <Footer />
        </div>
    );
}

export default App;
