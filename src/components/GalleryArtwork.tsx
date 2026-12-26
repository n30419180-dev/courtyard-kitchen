import type { GalleryPlateKey } from '../data/restaurantData';

interface GalleryArtworkProps {
  plateKey: GalleryPlateKey;
  title: string;
}

export function GalleryArtwork({ plateKey, title }: GalleryArtworkProps) {
  switch (plateKey) {
    case 'starters-plate':
      return (
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-label={title}
          className="h-full w-full"
        >
          <rect width="480" height="360" fill="#EFE6D6" />
          {/* Sunlit window shadow bands */}
          <polygon points="0,0 185,0 115,360 0,360" fill="#F6F0E5" opacity="0.65" />
          <polygon points="220,0 280,0 210,360 150,360" fill="#F6F0E5" opacity="0.45" />
          {/* Linen napkin */}
          <rect x="34" y="42" width="136" height="276" rx="4" fill="#E6DAC4" />
          <line x1="48" y1="42" x2="48" y2="318" stroke="#D5AE64" strokeWidth="1.2" opacity="0.7" />
          {/* Stoneware oval platter */}
          <ellipse cx="268" cy="186" rx="158" ry="118" fill="#FAF6EE" stroke="#292820" strokeOpacity="0.14" strokeWidth="2" />
          <ellipse cx="268" cy="186" rx="134" ry="96" fill="none" stroke="#D5AE64" strokeOpacity="0.45" strokeWidth="1" />
          {/* Skewer rod */}
          <line x1="158" y1="226" x2="352" y2="132" stroke="#292820" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          {/* Charred paneer tikka cubes & peppers */}
          <rect x="176" y="188" width="40" height="38" rx="6" transform="rotate(-24 196 207)" fill="#C9734B" stroke="#8C3E24" strokeWidth="1.5" />
          <circle cx="190" cy="200" r="3" fill="#292820" opacity="0.55" />
          <circle cx="204" cy="212" r="2.5" fill="#292820" opacity="0.5" />
          <path d="M222 174 C230 162, 246 164, 248 180 C244 192, 228 190, 222 174Z" fill="#344B35" />
          <rect x="242" y="156" width="40" height="38" rx="6" transform="rotate(-24 262 175)" fill="#D58A52" stroke="#8C3E24" strokeWidth="1.5" />
          <circle cx="256" cy="168" r="3" fill="#292820" opacity="0.5" />
          <path d="M286 144 C296 132, 312 136, 312 150 C306 160, 290 158, 286 144Z" fill="#B96343" />
          <rect x="304" y="128" width="38" height="36" rx="6" transform="rotate(-24 323 146)" fill="#C9734B" stroke="#8C3E24" strokeWidth="1.5" />
          {/* Mint chutney katori */}
          <circle cx="348" cy="230" r="38" fill="#E8DFCE" stroke="#292820" strokeOpacity="0.16" strokeWidth="2" />
          <circle cx="348" cy="230" r="30" fill="#4C6F47" />
          <path d="M342 228 Q348 218 355 228 Q348 234 342 228Z" fill="#92B383" />
          {/* Lime wedge */}
          <path d="M244 252 A32 32 0 0 1 298 252 Z" fill="#D5AE64" stroke="#344B35" strokeWidth="2.5" />
          <line x1="271" y1="252" x2="271" y2="225" stroke="#FAF6EE" strokeWidth="1.5" />
          <line x1="271" y1="252" x2="256" y2="233" stroke="#FAF6EE" strokeWidth="1.5" />
          <line x1="271" y1="252" x2="286" y2="233" stroke="#FAF6EE" strokeWidth="1.5" />
        </svg>
      );

    case 'main-course-plate':
      return (
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-label={title}
          className="h-full w-full"
        >
          <rect width="480" height="360" fill="#EAE0CE" />
          {/* Warm oak table surface bands */}
          <line x1="0" y1="110" x2="480" y2="110" stroke="#292820" strokeOpacity="0.06" strokeWidth="1.5" />
          <line x1="0" y1="248" x2="480" y2="248" stroke="#292820" strokeOpacity="0.06" strokeWidth="1.5" />
          {/* Handcrafted stoneware bowl */}
          <circle cx="204" cy="182" r="118" fill="#DED3BE" stroke="#292820" strokeOpacity="0.16" strokeWidth="2" />
          <circle cx="204" cy="182" r="102" fill="#B96343" />
          <circle cx="204" cy="182" r="96" fill="#C46B47" />
          {/* Cream swirl */}
          <path
            d="M150 164 C170 124, 240 124, 256 168 C270 206, 224 248, 174 232 C142 222, 134 186, 166 168"
            fill="none"
            stroke="#F6F0E5"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.88"
          />
          {/* Paneer cubes nestled in gravy */}
          <rect x="172" y="154" width="26" height="24" rx="4" transform="rotate(-12 185 166)" fill="#F3E5CA" stroke="#B96343" strokeWidth="1.5" />
          <rect x="210" y="158" width="26" height="24" rx="4" transform="rotate(14 223 170)" fill="#F3E5CA" stroke="#B96343" strokeWidth="1.5" />
          <rect x="188" y="190" width="26" height="24" rx="4" transform="rotate(5 201 202)" fill="#F3E5CA" stroke="#B96343" strokeWidth="1.5" />
          {/* Fresh coriander leaves */}
          <ellipse cx="200" cy="176" rx="7" ry="4" transform="rotate(-30 200 176)" fill="#344B35" />
          <ellipse cx="212" cy="185" rx="6" ry="3.5" transform="rotate(25 212 185)" fill="#344B35" />
          <ellipse cx="191" cy="184" rx="6" ry="3.5" transform="rotate(-15 191 184)" fill="#4D6E4E" />
          {/* Blistered tandoor naan resting beside */}
          <path
            d="M320 264 C308 200, 344 128, 412 120 C446 116, 464 156, 456 210 C448 264, 384 304, 320 264Z"
            fill="#F4E7CF"
            stroke="#C7AE83"
            strokeWidth="2"
          />
          <circle cx="378" cy="172" r="9" fill="#9B6640" opacity="0.5" />
          <circle cx="412" cy="204" r="11" fill="#9B6640" opacity="0.45" />
          <circle cx="362" cy="222" r="7" fill="#9B6640" opacity="0.4" />
          <circle cx="394" cy="192" r="3" fill="#344B35" />
          <circle cx="374" cy="202" r="2.5" fill="#344B35" />
          <circle cx="416" cy="174" r="2.5" fill="#344B35" />
          {/* Brushed brass spoon */}
          <line x1="330" y1="68" x2="412" y2="96" stroke="#C59C50" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="322" cy="65" rx="22" ry="13" transform="rotate(18 322 65)" fill="#D5AE64" />
        </svg>
      );

    case 'dessert-plate':
      return (
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-label={title}
          className="h-full w-full"
        >
          <rect width="480" height="360" fill="#F2EAD9" />
          {/* Soft warm backdrop circle */}
          <circle cx="240" cy="182" r="144" fill="#E6DAC2" opacity="0.55" />
          {/* Shallow ceramic dessert bowl */}
          <circle cx="240" cy="182" r="112" fill="#FAF7F0" stroke="#292820" strokeOpacity="0.14" strokeWidth="2" />
          <circle cx="240" cy="182" r="88" fill="#EEDCB6" opacity="0.65" />
          {/* Three golden-brown sweet dumplings */}
          <circle cx="204" cy="168" r="32" fill="#A95C34" />
          <circle cx="195" cy="158" r="9" fill="#D59A62" opacity="0.45" />
          <circle cx="272" cy="162" r="31" fill="#9D512C" />
          <circle cx="263" cy="152" r="8" fill="#D59A62" opacity="0.45" />
          <circle cx="240" cy="214" r="33" fill="#B5653B" />
          <circle cx="231" cy="203" r="9" fill="#E0A770" opacity="0.5" />
          {/* Pistachio slivers */}
          <rect x="196" y="156" width="12" height="4" rx="2" transform="rotate(24 202 158)" fill="#587A4D" />
          <rect x="208" y="164" width="10" height="3.5" rx="2" transform="rotate(-18 213 166)" fill="#789C68" />
          <rect x="264" y="148" width="12" height="4" rx="2" transform="rotate(-28 270 150)" fill="#587A4D" />
          <rect x="234" y="202" width="13" height="4" rx="2" transform="rotate(14 240 204)" fill="#587A4D" />
          <rect x="246" y="210" width="10" height="3.5" rx="2" transform="rotate(-32 251 212)" fill="#789C68" />
          {/* Dried rose petals */}
          <ellipse cx="222" cy="186" rx="8" ry="5" transform="rotate(-25 222 186)" fill="#B96343" />
          <ellipse cx="288" cy="206" rx="7" ry="4.5" transform="rotate(20 288 206)" fill="#C67458" />
          {/* Brass dessert spoon */}
          <line x1="94" y1="88" x2="178" y2="196" stroke="#C59B4D" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="188" cy="209" rx="22" ry="14" transform="rotate(52 188 209)" fill="#D5AE64" />
        </svg>
      );

    case 'courtyard-interior-plate':
      return (
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-label={title}
          className="h-full w-full"
        >
          <rect width="480" height="360" fill="#EFE6D6" />
          {/* Wall & floor split */}
          <rect x="0" y="246" width="480" height="114" fill="#D9C5AA" />
          {/* Left Courtyard Arch */}
          <path d="M58 246 V126 A64 64 0 0 1 186 126 V246 Z" fill="#FAF6EE" stroke="#9D6B4B" strokeWidth="4" />
          {/* Courtyard foliage visible through left arch */}
          <path d="M72 246 C86 196, 114 172, 134 148 C134 186, 126 218, 120 246 Z" fill="#344B35" opacity="0.88" />
          <path d="M124 246 C136 200, 156 176, 174 166 C174 202, 166 226, 160 246 Z" fill="#51714F" opacity="0.85" />
          {/* Right Courtyard Arch */}
          <path d="M226 246 V126 A64 64 0 0 1 354 126 V246 Z" fill="#FAF6EE" stroke="#9D6B4B" strokeWidth="4" />
          <path d="M244 246 C262 198, 294 168, 336 154 C330 198, 304 226, 286 246 Z" fill="#466346" opacity="0.82" />
          {/* Woven Pendant Lamps */}
          <line x1="122" y1="0" x2="122" y2="70" stroke="#292820" strokeWidth="1.5" />
          <path d="M100 106 L108 70 H136 L144 106 Z" fill="#C99A5B" stroke="#8C6234" strokeWidth="1.5" />
          <line x1="290" y1="0" x2="290" y2="86" stroke="#292820" strokeWidth="1.5" />
          <path d="M270 118 L277 86 H303 L310 118 Z" fill="#C99A5B" stroke="#8C6234" strokeWidth="1.5" />
          {/* Olive green dining banquette & oak table */}
          <rect x="44" y="218" width="224" height="58" rx="6" fill="#344B35" />
          <rect x="86" y="254" width="180" height="16" rx="2" fill="#A67449" />
          <rect x="168" y="270" width="16" height="52" fill="#8C5F38" />
          {/* Terracotta floor planter */}
          <path d="M388 262 H436 L428 318 H396 Z" fill="#B96343" />
          <path d="M412 262 C400 226, 386 212, 376 196 C398 206, 412 226, 412 262Z" fill="#344B35" />
          <path d="M412 262 C416 220, 434 196, 452 184 C446 214, 432 238, 412 262Z" fill="#4C6B4B" />
        </svg>
      );

    case 'dining-table-plate':
      return (
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-label={title}
          className="h-full w-full"
        >
          <rect width="480" height="360" fill="#E9DEC9" />
          {/* Cream woven table runner */}
          <rect x="132" y="0" width="216" height="360" fill="#F6F0E5" />
          <line x1="146" y1="0" x2="146" y2="360" stroke="#D5AE64" strokeWidth="1.5" opacity="0.7" />
          <line x1="334" y1="0" x2="334" y2="360" stroke="#D5AE64" strokeWidth="1.5" opacity="0.7" />
          {/* Centre sharing plates */}
          <circle cx="240" cy="180" r="66" fill="#FAF7F1" stroke="#292820" strokeOpacity="0.16" strokeWidth="2" />
          <circle cx="240" cy="180" r="52" fill="#EFE6D6" />
          <circle cx="240" cy="180" r="36" fill="#344B35" opacity="0.12" />
          {/* Top-left guest plate */}
          <circle cx="96" cy="96" r="54" fill="#FAF7F1" stroke="#292820" strokeOpacity="0.14" strokeWidth="2" />
          <circle cx="96" cy="96" r="38" fill="none" stroke="#B96343" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Bottom-right guest plate */}
          <circle cx="384" cy="264" r="54" fill="#FAF7F1" stroke="#292820" strokeOpacity="0.14" strokeWidth="2" />
          <circle cx="384" cy="264" r="38" fill="none" stroke="#B96343" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Amber water glasses */}
          <circle cx="386" cy="92" r="24" fill="#D5AE64" fillOpacity="0.55" stroke="#B28435" strokeWidth="2" />
          <circle cx="94" cy="268" r="24" fill="#D5AE64" fillOpacity="0.55" stroke="#B28435" strokeWidth="2" />
          {/* Small terracotta dipping bowls */}
          <circle cx="200" cy="86" r="22" fill="#B96343" />
          <circle cx="200" cy="86" r="16" fill="#4E704A" />
          <circle cx="282" cy="274" r="22" fill="#B96343" />
          <circle cx="282" cy="274" r="16" fill="#F6F0E5" />
          {/* Brushed brass cutlery */}
          <line x1="36" y1="210" x2="36" y2="302" stroke="#C49A4D" strokeWidth="4" strokeLinecap="round" />
          <line x1="444" y1="58" x2="444" y2="150" stroke="#C49A4D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'preparation-craft-plate':
      return (
        <svg
          viewBox="0 0 480 360"
          role="img"
          aria-label={title}
          className="h-full w-full"
        >
          <rect width="480" height="360" fill="#F0E7D7" />
          {/* Soft stone prep board */}
          <rect x="40" y="34" width="400" height="292" rx="8" fill="#FAF6EE" stroke="#292820" strokeOpacity="0.1" strokeWidth="1.5" />
          {/* Brass Mortar & Pestle */}
          <circle cx="192" cy="182" r="76" fill="#D5AE64" stroke="#9F7834" strokeWidth="2.5" />
          <circle cx="192" cy="182" r="56" fill="#B98E42" />
          <circle cx="192" cy="182" r="46" fill="#E5CF9F" />
          {/* Ground warm spices inside mortar */}
          <circle cx="186" cy="176" r="22" fill="#B96343" opacity="0.85" />
          <circle cx="204" cy="192" r="16" fill="#D5AE64" opacity="0.9" />
          {/* Pestle resting diagonally */}
          <line x1="126" y1="118" x2="210" y2="196" stroke="#8C6828" strokeWidth="16" strokeLinecap="round" />
          <line x1="126" y1="118" x2="206" y2="192" stroke="#DFBD79" strokeWidth="10" strokeLinecap="round" />
          {/* Small spice bowls on the right */}
          <circle cx="348" cy="116" r="42" fill="#EFE6D6" stroke="#292820" strokeOpacity="0.14" strokeWidth="2" />
          <circle cx="348" cy="116" r="32" fill="#B96343" />
          <circle cx="348" cy="242" r="42" fill="#EFE6D6" stroke="#292820" strokeOpacity="0.14" strokeWidth="2" />
          <circle cx="348" cy="242" r="32" fill="#D5AE64" />
          {/* Whole cardamom pods & botanical leaves */}
          <ellipse cx="288" cy="178" rx="12" ry="7" transform="rotate(-24 288 178)" fill="#344B35" />
          <ellipse cx="306" cy="196" rx="11" ry="6.5" transform="rotate(18 306 196)" fill="#4D6E4E" />
          <ellipse cx="272" cy="204" rx="10" ry="6" transform="rotate(42 272 204)" fill="#344B35" />
          {/* Star anise motif */}
          <g transform="translate(110 264)" fill="#7A4428">
            <ellipse rx="18" ry="4.5" />
            <ellipse rx="18" ry="4.5" transform="rotate(45)" />
            <ellipse rx="18" ry="4.5" transform="rotate(90)" />
            <ellipse rx="18" ry="4.5" transform="rotate(135)" />
            <circle r="4" fill="#D5AE64" />
          </g>
        </svg>
      );
  }
}
