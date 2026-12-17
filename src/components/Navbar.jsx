'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { WHATSAPP_LINKS } from '@/data/constants'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(prev => !prev)
    document.body.style.overflow = !menuOpen ? 'hidden' : ''
  }

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <Link href="/" className="navbar-logo">
            <Image src="/logo-mg.png" alt="MG Motor logo" width={48} height={48} priority />
            <span className="navbar-giama">GIAMA</span>
          </Link>
          <div className="nav-links">
            <div className="nav-dropdown" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
              <button className="nav-drop-trigger" aria-haspopup="true" aria-expanded={dropdownOpen}>Modelos</button>
              <div className="nav-dropdown-menu" role="menu">
                <a href="/modelos/mg3" role="menuitem">
                  <Image src="/img/mg3-icon.webp" alt="" width={80} height={45} />
                  MG3 Hybrid+
                </a>
                <a href="/modelos/zs" role="menuitem">
                  <Image src="/img/zs-icon.webp" alt="" width={80} height={45} />
                  MG ZS Hybrid+
                </a>
                <a href="/modelos/mg3?motor=nafta" role="menuitem">
                  <Image src="/img/mg3-icon.webp" alt="" width={80} height={45} />
                  MG3 Nafta
                </a>
                <a href="/modelos/zs?motor=nafta" role="menuitem">
                  <Image src="/img/zs-icon.webp" alt="" width={80} height={45} />
                  MG ZS Nafta
                </a>
                <a href="/modelos/hs" role="menuitem">
                  <Image src="/img/hs-icon.webp" alt="" width={80} height={45} />
                  Nueva MG HS <span className="nav-soon">Test drive</span>
                </a>
              </div>
            </div>
            <a href="/#concesionario">Concesionario</a>
            <a href="/#sobre-mg">Sobre MG</a>
            <a href="/#test-drive">Test Drive</a>
            <a href="/#contacto">Contacto</a>
            <a href="/blog">Blog</a>
          </div>
        </div>
        <div className="navbar-right">
          <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer" className="btn-nav-wa">
            <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.789l4.94-1.567A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.115 0-4.09-.613-5.758-1.665l-.412-.251-2.934.931.881-2.848-.267-.424A9.72 9.72 0 012.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75z"/></svg>
            Cotizar
          </a>
          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a href="/#modelos" onClick={closeMenu}>Modelos</a>
        <a href="/modelos/mg3" className="mobile-sub" onClick={closeMenu} style={{paddingLeft:20,fontSize:14,fontWeight:400,opacity:0.7}}>— MG3 Hybrid+</a>
        <a href="/modelos/zs" className="mobile-sub" onClick={closeMenu} style={{paddingLeft:20,fontSize:14,fontWeight:400,opacity:0.7}}>— MG ZS Hybrid+</a>
        <a href="/modelos/mg3?motor=nafta" className="mobile-sub" onClick={closeMenu} style={{paddingLeft:20,fontSize:14,fontWeight:400,opacity:0.7}}>— MG3 Nafta</a>
        <a href="/modelos/zs?motor=nafta" className="mobile-sub" onClick={closeMenu} style={{paddingLeft:20,fontSize:14,fontWeight:400,opacity:0.7}}>— MG ZS Nafta</a>
        <a href="/modelos/hs" className="mobile-sub" onClick={closeMenu} style={{paddingLeft:20,fontSize:14,fontWeight:400,opacity:0.7}}>— Nueva MG HS (test drive disponible)</a>
        <a href="/#concesionario" onClick={closeMenu}>Concesionario</a>
        <a href="/#sobre-mg" onClick={closeMenu}>Sobre MG</a>
        <a href="/#test-drive" onClick={closeMenu}>Test Drive</a>
        <a href="/#contacto" onClick={closeMenu}>Contacto</a>
        <a href="/blog" onClick={closeMenu}>Blog</a>
        <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer" className="mobile-wa" onClick={closeMenu}>WhatsApp</a>
      </div>
    </>
  )
}
