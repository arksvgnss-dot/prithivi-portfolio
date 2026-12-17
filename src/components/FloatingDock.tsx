import {
  imgVariant32,
  imgVariant33,
  imgVariant35,
  imgVariant36,
} from '../assets';

const DOCK_ITEMS = [
  {
    id: 'email',
    label: 'Email',
    icon: imgVariant32,
    href: 'mailto:prithiviwork99@gmail.com',
    external: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    icon: imgVariant33,
    href: 'https://www.instagram.com/_prithvikkk_?obrf=MXY5dTBzZWYzc3I5Mg%3D%3D&utm_source=qr',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: imgVariant35,
    href: 'https://www.linkedin.com/in/prithivi-k-390803262/',
    external: true,
  },
  {
    id: 'cv',
    label: 'Resume / CV',
    icon: imgVariant36,
    href: 'https://drive.google.com/file/d/16mTazI9-xXntWsq483ceTYyr5mEvJfQe/view?usp=drivesdk',
    external: true,
  },
];

interface FloatingDockProps {
  onScrollToContact: () => void;
}

export function FloatingDock({ onScrollToContact }: FloatingDockProps) {
  return (
    <div className="floating-bottom-bar" data-name="div#__framer-badge-container">
      <div className="glass-dock" data-name="div#vengence-glass-dock">
        {DOCK_ITEMS.map((item) => (
          <a
            key={item.id}
            className="glass-dock-item"
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            aria-label={item.label}
            title={item.label}
            onClick={(e) => {
              if (item.href === '#contact') {
                e.preventDefault();
                onScrollToContact();
              }
            }}
          >
            <span className="glass-dock-icon-box">
              <img alt={item.label} src={item.icon} className="glass-dock-icon-img" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
