import React from 'react';

const TrustSection = () => {
    return (
        <section className="container section-padding" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
            <div className="glass-card">
                <h2 style={{ fontSize: '2.5rem', color: 'var(--neon-purple)' }}>50+</h2>
                <h3 style={{ marginBottom: '1rem' }}>Pilot Locations Planned</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Across India, Bangladesh, Nepal, Sri Lanka, and Pakistan</p>
                <p style={{ fontSize: '0.9rem', marginTop: '1rem', color: 'var(--neon-cyan)' }}>Early access to revenue-share</p>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Trusted by Early Creators & Partners</h3>
                <blockquote style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '1rem', borderLeft: '4px solid var(--neon-purple)', paddingLeft: '1rem' }}>
                    "Finally, a way to bring our local stories to the world in true depth. The onboarding support is incredible."
                </blockquote>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#555' }}></div>
                    <div>
                        <div style={{ fontWeight: 'bold' }}>Ramesh K.</div>
                        <div style={{ fontSize: '0.8rem', color: '#888' }}>Videographer, Rural Maharashtra</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustSection;
