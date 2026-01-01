import React from 'react';

const AICoPilot = () => {
    return (
        <section className="container section-padding">
            <div className="glass-card" style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(187,66,255,0.05) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '2rem'
            }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                        AI Supply Chain <span className="text-gradient">Co-Pilot</span>
                    </h2>
                    <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                        Answer a few questions and our AI assistant will map your village, town, or region into the network, identify your role, and create a tailored onboarding plan.
                    </p>
                    <p style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>
                        Whether you are a 3D videographer, local hub, or ISP, the assistant designs the supply and content routes from camera to headset.
                    </p>
                    <button className="btn-primary" style={{ width: 'fit-content' }}>Talk to the Co-Pilot ✨</button>
                </div>

                <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
                    <div style={{
                        width: '100%',
                        maxWidth: '400px',
                        background: 'rgba(0,0,0,0.3)',
                        borderRadius: '15px',
                        padding: '1.5rem',
                        border: '1px solid var(--glass-border)'
                    }}>
                        <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f57' }}></div>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#febc2e' }}></div>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#28c840' }}></div>
                        </div>
                        <div style={{ color: '#ccc', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                            <p>&gt; Mapping region: <span style={{ color: 'var(--neon-cyan)' }}>Assam, India</span>...</p>
                            <p>&gt; Identifying nodes...</p>
                            <p>&gt; Found 3 potential high-speed uplinks.</p>
                            <p>&gt; <span style={{ color: 'var(--neon-purple)' }}>Optimal Role: Regional Aggregator</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AICoPilot;
