import React from 'react'

const themeConfig = {
  logo: (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, letterSpacing: '-0.02em' }}>
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '24px',
        height: '24px',
        borderRadius: '6px',
        background: 'linear-gradient(135deg, #06b6d4, #6366f1)',
        color: '#fff',
        fontSize: '13px',
        fontWeight: 800
      }}>Y</span>
      <span style={{ fontSize: '1.1rem', color: 'inherit' }}>yonda<span style={{ opacity: 0.5, fontWeight: 400 }}>.wiki</span></span>
    </div>
  ),
  project: {
    link: 'https://github.com/drksci/yonda-static',
  },
  docsRepositoryBase: 'https://github.com/drksci/yonda-static/tree/main',
  footer: {
    text: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem' }}>
        <div>
          {new Date().getFullYear()} ©{' '}
          <a href="https://yonda.wiki" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
            Yonda Ecosystem
          </a>{' '}
          (yonda.wiki & yonda.fm). Licensor: Blake Carter (drksci.com).
        </div>
        <div style={{ opacity: 0.7, fontSize: '0.75rem', display: 'flex', gap: '12px' }}>
          <a href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</a>
          <a href="/terms" style={{ textDecoration: 'underline' }}>Terms of Service</a>
          <a href="https://github.com/drksci/yonda-static" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>GitHub</a>
        </div>
      </div>
    ),
  },
  darkMode: true,
  sidebar: {
    defaultMenuCollapseLevel: 2,
    autoCollapse: false,
  },
  toc: {
    backToTop: true,
  },
  banner: {
    key: 'yonda-v1-launch',
    text: (
      <a href="/guide" style={{ textDecoration: 'none', color: 'inherit' }}>
        🎉 Welcome to Yonda — The Invisible Passenger Audio Guide & Geospatial Wiki. Read the guide →
      </a>
    ),
  },
}

export default themeConfig
