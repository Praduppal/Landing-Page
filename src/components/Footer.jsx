import React from 'react';

const Footer = () => {
    return (
        <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '3rem 0', marginTop: '2rem', background: 'rgba(0,0,0,0.5)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Prommersive</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Connecting rural worlds.
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>About</a>
                    <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Features</a>
                    <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Partner Program</a>
                    <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Privacy</a>
                </div>
            </div>
            <div className="container" style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.8rem', color: '#555' }}>
                Cross‑platform compatibility with Apple Vision, Meta Quest, and major Oculus‑compatible headsets.
            </div>
        </footer>
    );
};

export default Footer;
