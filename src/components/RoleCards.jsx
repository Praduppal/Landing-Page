import React from 'react';

const roles = [
    {
        title: "3D Videographers",
        description: "Capture ultra‑real stories in villages, towns, and communities.",
        tagline: "We provide workflow templates, shot lists, and training.",
        cta: "Sign Up as Creator",
        icon: "🎥"
    },
    {
        title: "Local Partners & Hubs",
        description: "Community centers, schools, NGOs, and studios that host or coordinate shoots.",
        tagline: "We support connectivity, storage, and local logistics.",
        cta: "Sign Up as Partner",
        icon: "🤝"
    },
    {
        title: "Connectivity Partners",
        description: "Regional ISPs and integrators who ensure stable data flows from rural to global.",
        tagline: "Help bridge last‑mile bandwidth gaps for 3D content.",
        cta: "Sign Up as Infrastructure",
        icon: "📡"
    }
];

const RoleCards = () => {
    return (
        <section className="container section-padding">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {roles.map((role, idx) => (
                    <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{role.icon}</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{role.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', flexGrow: 1 }}>{role.description}</p>
                        <div style={{ fontSize: '0.9rem', color: 'var(--neon-cyan)', marginBottom: '1.5rem' }}>
                            {role.tagline}
                        </div>
                        <button className="btn-secondary" style={{ width: '100%' }}>{role.cta} →</button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RoleCards;
