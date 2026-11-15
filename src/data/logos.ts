import type { ImageMetadata } from 'astro';

import xero from '../assets/logos/tools/xero.png';
import quickbooks from '../assets/logos/tools/quickbooks.png';
import myob from '../assets/logos/tools/myob.png';
import sage from '../assets/logos/tools/sage.png';
import zoho from '../assets/logos/tools/zoho-books.png';
import freshbooks from '../assets/logos/tools/freshbooks.png';
import odoo from '../assets/logos/tools/odoo.png';
import wave from '../assets/logos/tools/wave.png';
import saasu from '../assets/logos/tools/saasu.png';
import access from '../assets/logos/tools/access.png';

import heyday from '../assets/logos/clients/heyday.png';
import alpine from '../assets/logos/clients/alpine-strikers.png';
import onl from '../assets/logos/clients/onl.png';
import icx from '../assets/logos/clients/icx.png';
import microbiz from '../assets/logos/clients/microbiz.png';
import swingpoint from '../assets/logos/clients/swing-point-media.png';
import jewelry from '../assets/logos/clients/jewelry-this.png';
import caring from '../assets/logos/clients/caring-hands-vet.png';

export type Logo = { name: string; src: ImageMetadata };

// Accounting software, as shown on the previous site.
export const toolLogos: Logo[] = [
  { name: 'Xero', src: xero },
  { name: 'QuickBooks', src: quickbooks },
  { name: 'MYOB', src: myob },
  { name: 'Sage', src: sage },
  { name: 'Zoho Books', src: zoho },
  { name: 'FreshBooks', src: freshbooks },
  { name: 'Odoo', src: odoo },
  { name: 'Wave', src: wave },
  { name: 'Saasu', src: saasu },
  { name: 'Access', src: access },
];

// Client logos, as shown on the previous site.
export const clientLogos: Logo[] = [
  { name: 'Heyday', src: heyday },
  { name: 'Alpine Strikers FC', src: alpine },
  { name: 'ONL', src: onl },
  { name: 'iCX', src: icx },
  { name: 'MicroBiz', src: microbiz },
  { name: 'Swing Point Media', src: swingpoint },
  { name: 'Jewelry This', src: jewelry },
  { name: 'Caring Hands Veterinary Clinic', src: caring },
];
