import React from 'react';
import heroImage from '../assets/hero_visual.png';

const Hero = () => {
    return (
        <section className="container section-padding" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', minHeight: '80vh' }}>
            <div className="hero-content">
                <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                    Capture the <span className="text-gradient">Future</span> of Rural Reality
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
                    Set up the supply chain that connects 3D videographers across rural South Asia to a global immersive video platform for Apple, Meta, and Oculus‑ready experiences.
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <button className="btn-primary">Sign Up to Join the Pilot</button>
                    <button className="btn-secondary">Book a Discovery Call</button>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginTop: '1rem' }}>
                    For 3D videographers, local production partners, NGOs, ISPs, and community hubs across South Asia.
                </p>
            </div>

            <div className="hero-visual" style={{ position: 'relative' }}>
                {/* Abstract Headset / Connection Visual Placeholder */}
                <div style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '1/1',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <div style={{
                        position: 'absolute',
                        width: '90%',
                        height: '90%',
                        border: '1px solid rgba(0, 229, 255, 0.3)',
                        borderRadius: '50%',
                        animation: 'spin 20s linear infinite',
                        zIndex: 0
                    }}></div>

                    <div style={{ zIndex: 1, position: 'relative', width: '100%', height: '100%', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 0 30px rgba(187,66,255,0.3)' }}>
                        <img src={heroImage} alt="Rural VR Future" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div className="glass-card" style={{
                            position: 'absolute',
                            bottom: '20px',
                            left: '20px',
                            right: '20px',
                            padding: '1rem',
                            textAlign: 'center'
                        }}>
                            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Global Connection</h3>
                            <p style={{ fontSize: '0.8rem', color: '#ccc', margin: 0 }}>Connecting rural creators to the metaverse.</p>
                        </div>
                    </div>

                </div>
            </div>
            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
           section.container { grid-template-columns: 1fr !important; }
           h1 { font-size: 2.5rem !important; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
