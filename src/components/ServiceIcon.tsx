import {
  Code2,
  Globe,
  Layers,
  Smartphone,
  Search,
  Bot,
  Truck,
  Database,
  Compass,
  ShieldCheck,
  Cloud,
  LifeBuoy,
  type LucideIcon,
} from 'lucide-react';

const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  'custom-software-development': Code2,
  'website-development': Globe,
  'full-stack-development': Layers,
  'mobile-app-development': Smartphone,
  'seo-services': Search,
  'it-consulting': Bot,
  'on-demand-app-development': Truck,
  'crm-erp-solutions': Database,
  'ui-ux-requirements-architecture': Compass,
  'testing-qa-modernization': ShieldCheck,
  'hosting-cloud-deployment': Cloud,
  'maintenance-support': LifeBuoy,
};

interface ServiceIconProps {
  slug: string;
  size?: number;
  className?: string;
}

export function ServiceIcon({ slug, size = 16, className = '' }: ServiceIconProps) {
  const Icon = SERVICE_ICON_MAP[slug] ?? Code2;
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" className={className} />;
}
