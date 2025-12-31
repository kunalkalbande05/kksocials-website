import Image from 'next/image'
import Link from 'next/link'

const Logo = ({ 
  size = 'medium', 
  showText = true,
  className = '',
  bgPadding = 'default' // 'tight', 'default', 'loose'
}: { 
  size?: 'small' | 'medium' | 'large'
  showText?: boolean
  className?: string
  bgPadding?: 'tight' | 'default' | 'loose'
}) => {
  // Size classes for the logo image itself
  const logoImageSizes = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-10 h-10'
  }

  // Size classes for the white background container
  const bgContainerSizes = {
    small: 'w-9 h-9',
    medium: 'w-11 h-11',
    large: 'w-13 h-13'
  }

  // Padding options for the white background
  const paddingClasses = {
    tight: 'p-0.5',     // Minimal white space
    default: 'p-1.5',   // Moderate white space (current)
    loose: 'p-2.5'      // More white space
  }

  const textSizes = {
    small: 'text-lg',
    medium: 'text-xl',
    large: 'text-2xl'
  }

  return (
    <Link href="/" className={`flex items-center space-x-3 group ${className}`}>
      {/* Logo Container with White Background and Cyan Stroke */}
      <div className={`${bgContainerSizes[size]} rounded-lg bg-white flex items-center justify-center 
                      border border-primary/30 shadow-sm relative`}>
        {/* White background layer */}
        <div className="absolute inset-0 rounded-lg bg-white"></div>
        
        {/* Cyan stroke outline */}
        <div className="absolute -inset-0.5 rounded-lg border border-primary/20"></div>
        
        {/* Your Logo Image with adjustable padding */}
        <div className={`relative ${logoImageSizes[size]} z-10 ${paddingClasses[bgPadding]}`}>
          <Image
            src="/assets/logo.svg" // Change to /assets/logo.png if using PNG
            alt="KK Socials Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <div>
          <div className={`font-bold tracking-tight ${textSizes[size]}`}>
            KK SOCIALS
          </div>
          <div className="text-xs text-gray-400 tracking-widest">
            PREMIUM AGENCY
          </div>
        </div>
      )}
    </Link>
  )
}

// Fallback component
const LogoFallback = ({ size = 'medium', showText = true }: { 
  size?: 'small' | 'medium' | 'large'
  showText?: boolean 
}) => {
  const sizeClasses = {
    small: 'w-6 h-6 text-sm',
    medium: 'w-8 h-8 text-base',
    large: 'w-10 h-10 text-lg'
  }

  return (
    <Link href="/" className="flex items-center space-x-3 group">
      <div className="w-11 h-11 rounded-lg bg-white border border-primary/30 flex items-center justify-center p-2">
        <div className={`${sizeClasses[size]} font-bold text-navy`}>
          KK
        </div>
      </div>
      {showText && (
        <div>
          <div className={`font-bold tracking-tight ${size === 'small' ? 'text-lg' : 'text-xl'}`}>
            KK SOCIALS
          </div>
          <div className="text-xs text-gray-400 tracking-widest">
            PREMIUM AGENCY
          </div>
        </div>
      )}
    </Link>
  )
}

// Main component with fallback
const LogoWithFallback = (props: any) => {
  return <Logo {...props} />
}

export default LogoWithFallback