import React from 'react';

interface Props {
  style?: React.CSSProperties;
}

export const IdfcLogo: React.FC<Props> = ({ style }) => {
  return (
    <div style={{ ...style, display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end' }}>
      <div style={{ 
        background: '#911116', 
        padding: '2.5mm 4mm', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '3mm',
        borderRadius: '0'
      }}>
        {/* Stylized 'f' Icon */}
        <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="5" width="90" height="90" stroke="white" strokeWidth="8"/>
          <rect x="20" y="25" width="60" height="12" fill="white"/>
          <rect x="20" y="48" width="40" height="12" fill="white"/>
          <rect x="20" y="70" width="12" height="12" fill="white"/>
        </svg>
        
        {/* Text Part */}
        <div style={{ 
          color: '#fff', 
          fontFamily: 'Arial, Helvetica, sans-serif',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ 
            fontSize: '14pt', 
            fontWeight: 'bold', 
            lineHeight: '1',
            letterSpacing: '0.2px'
          }}>
            IDFC FIRST
          </div>
          <div style={{ 
            fontSize: '14pt', 
            fontWeight: 'bold', 
            lineHeight: '1',
            marginTop: '1mm'
          }}>
            Bank
          </div>
        </div>
      </div>
      
      {/* Tagline */}
      <div style={{ 
        color: '#911116', 
        fontSize: '7pt', 
        fontWeight: 'bold', 
        marginTop: '1.5mm', 
        letterSpacing: '0.8px',
        fontFamily: 'Arial, Helvetica, sans-serif'
      }}>
        ALWAYS YOU FIRST
      </div>
    </div>
  );
};
