import { pageContent } from './page-content.js';

// Adres Google Maps sorgusunda da kullanılır. URL'si boş profiller metin olarak gösterilir.
export const siteContact = {
  address: pageContent.address,
  phone: pageContent.phone,
  email: pageContent.email,
  designer: pageContent.designer,
  social: {
    linkedin: { label: 'Tasarımcının LinkedIn profili', url: pageContent.linkedin },
    github: { label: 'GitHub', url: pageContent.github }
  }
};
