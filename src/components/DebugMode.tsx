'use client'

import { useEffect } from 'react'

const DebugMode = () => {
  useEffect(() => {
    const checkStyles = () => {
      const body = document.body
      const html = document.documentElement
      
      console.log('=== DARK MODE DEBUG ===')
      console.log('HTML classes:', html.className)
      console.log('Body background:', window.getComputedStyle(body).backgroundColor)
      console.log('Body color:', window.getComputedStyle(body).color)
      console.log('CSS var --background:', getComputedStyle(document.documentElement).getPropertyValue('--background'))
      console.log('CSS var --foreground:', getComputedStyle(document.documentElement).getPropertyValue('--foreground'))
      console.log('========================')
    }
    
    // Check on load
    checkStyles()
    
    // Add button to check anytime
    const btn = document.createElement('button')
    btn.textContent = 'Debug Styles'
    btn.style.position = 'fixed'
    btn.style.bottom = '10px'
    btn.style.right = '10px'
    btn.style.zIndex = '9999'
    btn.style.padding = '5px 10px'
    btn.style.background = 'red'
    btn.style.color = 'white'
    btn.style.border = 'none'
    btn.style.borderRadius = '5px'
    btn.onclick = checkStyles
    
    document.body.appendChild(btn)
    
    return () => {
      document.body.removeChild(btn)
    }
  }, [])
  
  return null
}

export default DebugMode