import React, { useState } from 'react';

const SignupForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        region: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for applying to the pilot!');
    };

    const inputStyle = {
        width: '100%',
        padding: '1rem',
        background: 'rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '10px',
        color: 'white',
        marginBottom: '1rem',
        outline: 'none'
    };

    return (
        <section className="container section-padding" style={{ maxWidth: '800px' }}>
            <div className="glass-card" style={{ padding: '3rem' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                    Build the Rural 3D Network With Us
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Apply to join the pilot cohort and receive onboarding, training, and early access.
                </p>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <input
                            name="name"
                            placeholder="Full Name"
                            style={inputStyle}
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            style={inputStyle}
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <select
                        name="role"
                        style={inputStyle}
                        value={formData.role}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled style={{ color: 'black' }}>Select Your Role</option>
                        <option value="videographer" style={{ color: 'black' }}>3D Videographer</option>
                        <option value="partner" style={{ color: 'black' }}>Local Hub / NGO</option>
                        <option value="isp" style={{ color: 'black' }}>ISP / Connectivity</option>
                        <option value="other" style={{ color: 'black' }}>Other</option>
                    </select>

                    <input
                        name="region"
                        placeholder="Country and Region"
                        style={inputStyle}
                        value={formData.region}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="How do you plan to participate?"
                        style={{ ...inputStyle, minHeight: '100px' }}
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>

                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Submit Application</button>
                </form>
            </div>
        </section>
    );
};

export default SignupForm;
