import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div style={{
            fontFamily: "'Inter', sans-serif",
            color: '#fff',
            paddingTop: '60px' // offset for navbar
        }}>
            {/* Hero Section */}
            <section style={{
                height: '90vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                // Using a premium dark car background with overlay
                background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1503376763036-066120622c74?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '0 20px'
            }}>
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: '800',
                    marginBottom: '1rem',
                    background: 'linear-gradient(to right, #c084fc, #e879f9)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'fadeInUp 1s ease-out'
                }}>
                    LuxeDrive
                </h1>
                <p style={{
                    fontSize: '1.5rem',
                    marginBottom: '2rem',
                    color: '#cbd5e1',
                    maxWidth: '600px',
                    lineHeight: '1.6',
                    animation: 'fadeInUp 1s ease-out 0.3s backwards'
                }}>
                    Experience the thrill of premium performance. Discover, collect, and drive the world's most exclusive machines.
                </p>

                <div style={{
                    animation: 'fadeInUp 1s ease-out 0.6s backwards',
                    display: 'flex',
                    gap: '20px'
                }}>
                    <Link to="/register" style={{
                        padding: '15px 40px',
                        fontSize: '1.2rem',
                        fontWeight: '600',
                        backgroundColor: '#c084fc',
                        color: '#fff',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        boxShadow: '0 0 20px rgba(192, 132, 252, 0.5)',
                        transition: 'transform 0.2s',
                        border: 'none',
                        cursor: 'pointer'
                    }}>
                        Get Started
                    </Link>
                    <Link to="/login" style={{
                        padding: '15px 40px',
                        fontSize: '1.2rem',
                        fontWeight: '600',
                        backgroundColor: 'transparent',
                        color: '#c084fc',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        border: '2px solid #c084fc',
                        transition: 'all 0.2s',
                        cursor: 'pointer'
                    }}>
                        Login
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section style={{
                padding: '80px 20px',
                backgroundColor: '#0f172a'
            }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    marginBottom: '60px',
                    color: '#fff'
                }}>Why Choose LuxeDrive?</h2>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '40px',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {[
                        { title: 'Global Market', desc: 'Access an exclusive inventory of international supercars.' },
                        { title: 'Instant Processing', desc: 'Seamless purchasing experience with immediate delivery.' },
                        { title: 'Secure Garage', desc: 'Advanced tracking and management for your personal collection.' }
                    ].map((feature, index) => (
                        <div key={index} style={{
                            flex: '1 1 300px',
                            backgroundColor: '#1e293b',
                            padding: '40px',
                            borderRadius: '20px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
                            borderTop: '4px solid #c084fc'
                        }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{feature.title}</h3>
                            <p style={{ color: '#94a3b8' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
};

export default LandingPage;
