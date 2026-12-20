export interface NavLink {
  title: string;
  href: string;
}

/** Header links, in order. The first path segment decides which one is current. */
export const mainNav: NavLink[] = [
  { title: 'Platform', href: '/platform' },
  { title: 'Solutions', href: '/solutions' },
  { title: 'Products', href: '/products' },
  { title: 'Pricing', href: '/pricing' },
  { title: 'Compare', href: '/compare' },
  { title: 'Integrations', href: '/integrations' },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Platform',
    links: [
      { title: 'Platform overview', href: '/platform' },
      { title: 'Manage', href: '/platform/manage' },
      { title: 'Sell', href: '/platform/sell' },
      { title: 'Automate', href: '/platform/automate' },
      { title: 'Scheduling', href: '/platform/scheduling' },
      { title: 'Online booking & POS', href: '/platform/bookings-pos' },
      { title: 'Payments', href: '/platform/payments' },
      { title: 'Resources', href: '/platform/resources' },
      { title: 'Gear & rentals', href: '/platform/gear-rentals' },
      { title: 'Staff', href: '/platform/staff' },
      { title: 'Customers', href: '/platform/customers-participants' },
      { title: 'Spots', href: '/platform/spots' },
      { title: 'Rooms', href: '/platform/rooms' },
      { title: 'Fleet', href: '/platform/fleet' },
      { title: 'Courses', href: '/platform/courses' },
      { title: 'Partners', href: '/platform/partners' },
      { title: 'Agents & channels', href: '/platform/agents-channels' },
      { title: 'Specialized products', href: '/platform/specialized-products' },
      { title: 'Automation', href: '/platform/automation' },
      { title: 'Analytics', href: '/platform/analytics' },
      { title: 'AI Copilot', href: '/ai-copilot' },
      { title: 'MCP guide', href: '/docs' },
    ],
  },
  {
    title: 'Products',
    links: [
      { title: 'All products', href: '/products' },
      { title: 'Activity Platform', href: '/products/activity-platform' },
      { title: 'Rental App', href: '/products/rental-app' },
      { title: 'Waiver App', href: '/products/waiver-app' },
      { title: 'Channel Manager', href: '/products/channel-manager' },
      { title: 'Integrations', href: '/integrations' },
      { title: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { title: 'Dive centers', href: '/solutions/dive-centers' },
      { title: 'Dive resorts', href: '/solutions/dive-resorts' },
      { title: 'Surf schools', href: '/solutions/surf-schools' },
      { title: 'Surf camps', href: '/solutions/surf-camps' },
      { title: 'Kitesurf schools', href: '/solutions/kitesurf-schools' },
      { title: 'Windsurf schools', href: '/solutions/windsurf-schools' },
      { title: 'Sailing schools', href: '/solutions/sailing-schools' },
      { title: 'Ski schools', href: '/solutions/ski-schools' },
      { title: 'Outdoor & whitewater', href: '/solutions/outdoor-whitewater' },
      { title: 'Kayak rental & tours', href: '/solutions/kayak-rental-tours' },
      { title: 'Bike rental & tours', href: '/solutions/bike-rental-tours' },
      { title: 'Boat rental & courses', href: '/solutions/boat-rental-courses' },
    ],
  },
  {
    title: 'Compare & resources',
    links: [
      { title: 'Compare', href: '/compare' },
      { title: 'vs Dive Shop 360', href: '/compare/dive-shop-360' },
      { title: 'vs Sailia', href: '/compare/sailia' },
      { title: 'vs Viking Bookings', href: '/compare/viking-bookings' },
      { title: 'Ski school playbook', href: '/solutions/ski-schools/playbook' },
      { title: 'Blog', href: '/blog' },
      { title: 'Use cases', href: '/use-cases' },
      { title: 'Free calculators', href: '/tools' },
      { title: 'Case studies', href: '/case-studies' },
    ],
  },
  {
    title: 'Company',
    links: [
      { title: 'About', href: '/about' },
      { title: 'Contact', href: '/contact' },
      { title: 'Book a demo', href: '/book-demo' },
      { title: 'Design partners', href: '/design-partners' },
      { title: 'Referral program', href: '/referral' },
      { title: 'Press', href: '/press' },
      { title: 'AI overview', href: '/ai' },
      { title: 'Security', href: '/security' },
      { title: 'Privacy', href: '/privacy' },
      { title: 'Terms', href: '/terms' },
    ],
  },
];
