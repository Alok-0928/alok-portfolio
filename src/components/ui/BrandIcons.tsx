'use client'

interface IconProps {
  className?: string
}

export const ShopifyIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      fill="#95BF47"
      d="M15.337 3.123c-.066-.045-.143-.067-.225-.067-.013 0-.288.008-.708.022-.42-.42-.92-.815-1.547-.97-.142-.043-.299-.064-.473-.064-.066 0-.135.003-.205.01-.025-.034-.054-.069-.082-.103C11.78.94 10.952.55 10.117.585c-.16.005-.32.026-.477.06h-.001c-.067-.082-.137-.16-.213-.234C8.93.16 8.282-.014 7.55.001 6.115.044 4.685.99 3.524 2.674 2.706 3.86 2.087 5.353 1.91 6.51L0 7.07c-.612.183-.632.2-.71.795C-.78 8.32.56 19.41.56 19.41l11.18 1.93 5.46-1.354s-2.16-14.668-2.174-14.768c-.014-.1-.058-.142-.157-.155l-.01-.001c-.058-.007-.78-.097-1.755-.218.34-.345.575-.615.747-.823.244-.295.367-.521.45-.785.018-.063.029-.122.038-.183.013-.092.014-.176.012-.252-.003-.078-.013-.149-.023-.214-.013-.066-.026-.124-.04-.176z"
    />
    <path
      fill="#5E8E3E"
      d="M15.112 3.078c-.052.014-.314.094-.755.232-.439-1.265-1.213-2.428-2.578-2.428-.038 0-.077.001-.116.004C11.275.456 10.792.176 10.376.176c-3.187 0-4.71 3.984-5.187 6.01l-2.227.69c-.69.216-.712.238-.803.89C2.087 8.265.93 17.28.93 17.28L9.815 18.946 14.65 17.9s-2.16-14.668-2.174-14.768c-.014-.1-.058-.142-.157-.155l-.01-.001-1.755-.218.345-.345-.787 1.665z"
    />
    <path
      fill="#FFF"
      d="M11.5 8.5c-.5-.3-1.2-.5-2.1-.5-1.7 0-1.7 1.1-1.7 1.4 0 1.4 3.7 1.9 3.7 5.2 0 2.6-1.6 4.2-3.8 4.2-2.6 0-4-1.6-4-1.6l.7-2.3s1.4 1.2 2.6 1.2c.8 0 1.1-.6 1.1-1.1 0-1.8-3-1.9-3-4.9C5 7.6 6.8 5 10.5 5c1.4 0 2.1.4 2.1.4l-1.1 3.1z"
    />
  </svg>
)

export const InstagramIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFC837" />
        <stop offset="50%" stopColor="#FF5E62" />
        <stop offset="100%" stopColor="#833AB4" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
    <circle cx="12" cy="12" r="4" fill="none" stroke="white" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
  </svg>
)

export const FacebookIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1877F2" />
    <path
      fill="white"
      d="M14.5 12.5h2L17 10h-2.5V8.5c0-.7.3-1.2 1.3-1.2H17V5.1c-.4-.1-1.3-.2-2.1-.2-2.1 0-3.4 1.3-3.4 3.5V10H9v2.5h2.5V19h3v-6.5z"
    />
  </svg>
)

export const CanvaIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="canva-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00C4CC" />
        <stop offset="100%" stopColor="#7D2AE7" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#canva-grad)" />
    <path
      fill="white"
      d="M12 6c-3.3 0-6 2.9-6 6.4 0 2.8 1.8 5 4.4 5.5.4-1.4 1.4-2.5 2.6-2.5 1.4 0 2.4 1.1 2.6 2.5 2.6-.5 4.4-2.7 4.4-5.5C20 8.9 17.3 6 12 6zm-1 7c-.7 0-1.3-.7-1.3-1.5S10.3 10 11 10s1.3.7 1.3 1.5S11.7 13 11 13z"
    />
  </svg>
)

export const FilmoraIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="filmora-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22C55E" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#filmora-grad)" />
    <path fill="white" d="M9 7v10l8-5z" />
  </svg>
)

export const PremiereIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#0A0033" />
    <path
      fill="#9999FF"
      d="M8.5 6.5h3.7c2.6 0 4.3 1.5 4.3 4 0 2.6-1.9 4.1-4.5 4.1H10.7v3H8.5V6.5zm2.2 6.1h1.3c1.2 0 1.9-.7 1.9-1.9s-.7-1.9-1.9-1.9h-1.3v3.8z"
    />
  </svg>
)

export const AfterEffectsIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#00005B" />
    <path
      fill="#D8A8FF"
      d="M9.5 6.5L7 17.5h2l.5-2.4h2.7l.5 2.4h2L12.3 6.5h-2.8zm.4 6.7l1-4.5 1 4.5h-2zm6.6-2.7c-1.4 0-2.4 1-2.4 2.7v.2c0 1.7 1 2.7 2.5 2.7.7 0 1.3-.2 1.7-.4l-.3-1.3c-.3.1-.7.2-1.1.2-.7 0-1.1-.3-1.2-1h2.8v-.6c0-1.5-.8-2.5-2-2.5zm-.8 2.1c.1-.6.4-.9.8-.9s.7.3.7.9h-1.5z"
    />
  </svg>
)

export const MetaAdsIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="meta-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0064E0" />
        <stop offset="100%" stopColor="#0081FB" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#meta-grad)" />
    <path
      fill="white"
      d="M5.5 12c0-2.5 1.6-4.5 3.6-4.5 1.4 0 2.4.8 3.4 2.5 1.3 1.9 2 2.7 2.7 2.7.8 0 1.3-.7 1.3-1.7 0-1.4-.9-2.4-2-2.4-.6 0-1.2.3-1.7.8L13 9c.7-1 1.7-1.5 2.8-1.5 2 0 3.4 1.7 3.4 4 0 2.5-1.5 4-3.4 4-1.2 0-2.1-.7-3.4-2.6-1-1.5-1.6-2.4-2.4-2.4-.7 0-1.3.7-1.3 1.7 0 1 .5 1.7 1.3 1.7.4 0 .8-.2 1.2-.5l-.7 1.3c-.5.4-1 .6-1.6.6-2 0-3.4-1.6-3.4-4.3z"
    />
  </svg>
)

export const FigmaIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#1E1E1E" />
    <path fill="#F24E1E" d="M9 5h3v4H9a2 2 0 010-4z" />
    <path fill="#FF7262" d="M12 5h3a2 2 0 010 4h-3V5z" />
    <path fill="#A259FF" d="M12 9h3a2 2 0 010 4h-3V9z" />
    <path fill="#1ABCFE" d="M14 13a2 2 0 11-2 2 2 2 0 012-2z" />
    <path fill="#0ACF83" d="M9 13h3v4a2 2 0 01-3-2v-2z" />
  </svg>
)

export const VideoIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="video-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9D4EDD" />
        <stop offset="100%" stopColor="#3A86FF" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#video-grad)" />
    <path fill="white" d="M9 7v10l8-5z" />
  </svg>
)


export const DiscordIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#5865F2" />
    <path
      fill="white"
      d="M17.4 7.6c-1-.5-2.1-.8-3.2-1l-.2.3c1 .3 2 .8 2.8 1.4-1-.5-2.1-.9-3.3-1.1-1-.2-2-.2-3 0-.1 0-.2 0-.3.1-.6.1-1.6.3-2.7.8.8-.6 1.7-1.1 2.7-1.4l-.1-.3c-1.1.2-2.2.5-3.2 1 0 0-1.9 2.7-2.2 8.1 1.3 1.5 3.2 1.5 3.2 1.5l.6-.8c-1-.4-1.7-1-1.8-1 .1.1 1.6 1.1 4.1 1.5.5.1 1 .1 1.5.1.7 0 1.5-.1 2.3-.3 1-.2 2.1-.7 3.2-1.4-.6.4-1.4.9-2.6 1.3l.6.8s1.9 0 3.2-1.5c-.3-5.4-2.2-8.1-2.2-8.1zM9.6 13.7c-.7 0-1.3-.7-1.3-1.5s.6-1.5 1.3-1.5 1.3.7 1.3 1.5-.6 1.5-1.3 1.5zm4.8 0c-.7 0-1.3-.7-1.3-1.5s.6-1.5 1.3-1.5 1.3.7 1.3 1.5-.6 1.5-1.3 1.5z"
    />
  </svg>
)

export const MetaIcon = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="meta-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0064E0" />
        <stop offset="100%" stopColor="#0081FB" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#meta-grad-2)" />
    <path
      fill="white"
      d="M5.5 12c0-2.5 1.6-4.5 3.6-4.5 1.4 0 2.4.8 3.4 2.5 1.3 1.9 2 2.7 2.7 2.7.8 0 1.3-.7 1.3-1.7 0-1.4-.9-2.4-2-2.4-.6 0-1.2.3-1.7.8L13 9c.7-1 1.7-1.5 2.8-1.5 2 0 3.4 1.7 3.4 4 0 2.5-1.5 4-3.4 4-1.2 0-2.1-.7-3.4-2.6-1-1.5-1.6-2.4-2.4-2.4-.7 0-1.3.7-1.3 1.7 0 1 .5 1.7 1.3 1.7.4 0 .8-.2 1.2-.5l-.7 1.3c-.5.4-1 .6-1.6.6-2 0-3.4-1.6-3.4-4.3z"
    />
  </svg>
)
