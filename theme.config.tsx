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
      <span>
        {new Date().getFullYear()} ©{' '}
        <a href="https://yonda.wiki" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
          Yonda Ecosystem
        </a>{' '}
        (yonda.wiki & yonda.fm). All rights reserved.
      </span>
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
