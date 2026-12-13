/**
 * Lucide icon set, inlined at build time.
 *
 * Only the icons actually used by the site are imported, so the SVGs are
 * bundled into the rendered HTML and no icon font or runtime JS is shipped.
 * Add new entries here when a component needs another icon.
 */
import arrowLeft from 'lucide-static/icons/arrow-left.svg?raw';
import arrowRight from 'lucide-static/icons/arrow-right.svg?raw';
import badgeCheck from 'lucide-static/icons/badge-check.svg?raw';
import bedDouble from 'lucide-static/icons/bed-double.svg?raw';
import bell from 'lucide-static/icons/bell.svg?raw';
import building2 from 'lucide-static/icons/building-2.svg?raw';
import calendarDays from 'lucide-static/icons/calendar-days.svg?raw';
import check from 'lucide-static/icons/check.svg?raw';
import chefHat from 'lucide-static/icons/chef-hat.svg?raw';
import image from 'lucide-static/icons/image.svg?raw';
import clipboardList from 'lucide-static/icons/clipboard-list.svg?raw';
import handshake from 'lucide-static/icons/handshake.svg?raw';
import logIn from 'lucide-static/icons/log-in.svg?raw';
import mail from 'lucide-static/icons/mail.svg?raw';
import mapPin from 'lucide-static/icons/map-pin.svg?raw';
import megaphone from 'lucide-static/icons/megaphone.svg?raw';
import menu from 'lucide-static/icons/menu.svg?raw';
import messageCircle from 'lucide-static/icons/message-circle.svg?raw';
import receiptText from 'lucide-static/icons/receipt-text.svg?raw';
import search from 'lucide-static/icons/search.svg?raw';
import send from 'lucide-static/icons/send.svg?raw';
import star from 'lucide-static/icons/star.svg?raw';
import tag from 'lucide-static/icons/tag.svg?raw';
import userRound from 'lucide-static/icons/user-round.svg?raw';
import users from 'lucide-static/icons/users.svg?raw';
import packageIcon from 'lucide-static/icons/package.svg?raw';
import wallet from 'lucide-static/icons/wallet.svg?raw';
import x from 'lucide-static/icons/x.svg?raw';

export const ICONS = {
  'arrow-left': arrowLeft,
  'arrow-right': arrowRight,
  'badge-check': badgeCheck,
  'bed-double': bedDouble,
  bell,
  'building-2': building2,
  'calendar-days': calendarDays,
  check,
  'chef-hat': chefHat,
  image,
  'clipboard-list': clipboardList,
  handshake,
  'log-in': logIn,
  mail,
  'map-pin': mapPin,
  megaphone,
  menu,
  'message-circle': messageCircle,
  package: packageIcon,
  'receipt-text': receiptText,
  search,
  send,
  star,
  tag,
  'user-round': userRound,
  users,
  wallet,
  x,
} as const;

export type IconName = keyof typeof ICONS;
