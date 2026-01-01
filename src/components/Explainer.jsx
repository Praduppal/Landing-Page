import React from 'react';

const steps = [
    { title: "Capture in 3D", desc: "Use supported 3D cameras to film rural life.", icon: "📹" },
    { title: "Upload from Rural Nodes", desc: "Local partners provide secure upload points.", icon: "☁️" },
    { title: "Optimize for Headsets", desc: "Platform auto-converts for Apple, Meta, Oculus.", icon: "🕶️" },
    { title: "Distribute Globally", desc: "Experiences go live to global audiences.", icon: "🌍" },
];

const Explainer = () => {
    return (
        <section className="container section-padding">
            <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>How It Works</h2>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '2rem',
                position: 'relative'
            }}>
                {/* Connecting Line (visual only for large screens) */}
                <div style={{
                    position: 'absolute',
                    top: '40px',
                    left: '50px',
                    right: '50px',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--neon-purple), transparent)',
                    zIndex: -1,
                    display: 'none' // Hidden by default, could enable with media query
                }}></div>

                {steps.map((step, idx) => (
                    <div key={idx} style={{ textAlign: 'center', flex: 1, minWidth: '200px' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            margin: '0 auto 1.5rem',
                            background: 'var(--bg-dark-accent)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2rem',
                            border: '1px solid var(--neon-purple)',
                            boxShadow: '0 0 15px rgba(187, 66, 255, 0.2)'
                        }}>
                            {step.icon}
                        </div>
                        <h3 style={{ marginBottom: '0.5rem' }}>{step.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{step.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Explainer;
