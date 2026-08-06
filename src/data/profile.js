// Dados que não dependem de idioma — ficam fora do translations.js
// para não precisarem ser mantidos em duplicidade nos dois locales.

export const NAME = { first: 'Adrian', last: 'Jaquier' };

export const FULL_NAME = `${NAME.first} ${NAME.last}`;

/** Seções na ordem em que aparecem na página (navbar, rodapé e scroll spy). */
export const SECTIONS = ['home', 'about', 'skills', 'services', 'portfolio', 'contact'];

/** Canais de contato — valores reais; só os rótulos ficam no translations.js */
export const CONTACT = {
  email: 'adrianwilmer@hotmail.com',
  phone: '(14) 99866-4076',
  /** Formato internacional, sem separadores — usado em tel: e wa.me */
  phoneRaw: '5514998664076',
};

/** Redes sociais exibidas no hero e no rodapé (mesma lista nos dois). */
export const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/adrianjaquier/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/adrian.jaquier/' },
  { id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${CONTACT.phoneRaw}` },
  { id: 'email', label: 'Email', href: `mailto:${CONTACT.email}` },
];
