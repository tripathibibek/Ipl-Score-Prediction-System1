import React from 'react';
import { SportsCricket, GitHub, Twitter, LinkedIn } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" style={{
      background: 'var(--primary-dark)',
      color: 'white',
      borderTop: 'none',
      padding: '60px 0 30px',
      marginTop: '80px',
      boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.1)'
    }}>
      <div className="footer-container" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '40px',
          marginBottom: '60px'
        }}>
          <div style={{ flex: '2', minWidth: '300px' }}>
            <Link to="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
              marginBottom: '20px'
            }}>
              <SportsCricket style={{ color: '#ffd93d', fontSize: '2.5rem' }} />
              <span style={{
                fontSize: '1.4rem',
                fontWeight: 'bold',
                color: 'white',
                letterSpacing: '1px'
              }}>
                IPL PREDICTOR
              </span>
            </Link>
            <p style={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.95rem',
              lineHeight: '1.8',
              maxWidth: '400px'
            }}>
              The ultimate destination for IPL enthusiasts. We leverage advanced machine learning models to provide the most accurate match predictions and deep analytical insights.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '80px', flexWrap: 'wrap', flex: '1' }}>
            <div>
              <h4 style={{ color: 'white', marginBottom: '25px', fontSize: '1.1rem', fontWeight: '600' }}>Platform</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {['Home', 'Predict', 'Analysis', 'History'].map(item => (
                  <li key={item} style={{ marginBottom: '12px' }}>
                    <Link
                      to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                      style={{
                        color: 'rgba(255, 255, 255, 0.6)',
                        textDecoration: 'none',
                        fontSize: '0.95rem',
                        transition: 'all 0.3s'
                      }}
                      onMouseOver={(e) => e.target.style.color = '#ffd93d'}
                      onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ color: 'white', marginBottom: '25px', fontSize: '1.1rem', fontWeight: '600' }}>Support</h4>
              <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                {[GitHub, Twitter, LinkedIn].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    style={{
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontSize: '1.4rem',
                      transition: 'all 0.3s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <Icon fontSize="medium" />
                  </a>
                ))}
              </div>
              <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.9rem' }}>
                feedback@iplpredictor.com
              </p>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.85rem' }}>
            © {currentYear} IPL Score Prediction System. Crafted with passion for Cricket fans.
          </p>
          <div style={{ display: 'flex', gap: '30px' }}>
            <a href="#" style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.5)'}>Privacy Policy</a>
            <a href="#" style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.5)'}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
