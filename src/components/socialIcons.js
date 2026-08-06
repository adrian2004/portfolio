import { Mail } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons';

/**
 * Resolve o `id` de SOCIALS (data/profile.js) para o componente de ícone.
 * Fica fora de BrandIcons.jsx para aquele arquivo exportar só componentes
 * (requisito do fast refresh).
 */
export const SOCIAL_ICONS = {
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  whatsapp: WhatsappIcon,
  email: Mail,
};
