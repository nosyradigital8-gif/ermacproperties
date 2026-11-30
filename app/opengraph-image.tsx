import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ERMAC Properties Limited — Property expertise for confident decisions in Kenya';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f6f3ee', color: '#0c2148', padding: '70px 82px', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 82, height: 82, border: '3px solid #b9914b', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 700 }}>E</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 32, letterSpacing: 6, fontWeight: 700 }}>ERMAC<span style={{ color: '#b9914b', fontSize: 15, letterSpacing: 7, marginTop: 3 }}>PROPERTIES LIMITED</span></div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#b9914b', fontSize: 18, letterSpacing: 5, textTransform: 'uppercase', marginBottom: 20 }}>Property expertise · Nairobi, Kenya</div>
        <div style={{ fontSize: 58, lineHeight: 1.08, fontWeight: 600, maxWidth: 840 }}>Make your next property move with confidence.</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', fontSize: 20, color: '#617087' }}><span>Consultancy · Management · Valuation · Land Services</span><span style={{ color: '#b9914b' }}>ermacproperties@gmail.com</span></div>
    </div>,
    { ...size },
  );
}
