import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { Twitter, Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    company: [
      { href: '/about', label: 'About Us' },
      { href: '/services', label: 'Services' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/blog', label: 'Blog' },
      { href: '/careers', label: 'Careers' },
    ],
    support: [
      { href: '/faq', label: 'FAQ' },
      { href: '/contact', label: 'Contact' },
      { href: '/help', label: 'Help Center' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/privacy', label: 'Privacy Policy' },
    ],
    authors: [
      { href: '/author/login', label: 'Author Login' },
      { href: '/author/register', label: 'Register' },
      { href: '/services/manuscript-assessment', label: 'Manuscript Assessment' },
      { href: '/services/editing', label: 'Editing Services' },
      { href: '/services/cover-design', label: 'Cover Design' },
    ],
    resources: [
      { href: '/resources/writing-guides', label: 'Writing Guides' },
      { href: '/resources/publishing-checklist', label: 'Publishing Checklist' },
      { href: '/resources/marketing-tips', label: 'Marketing Tips' },
      { href: '/resources/industry-news', label: 'Industry News' },
    ],
  };

  const socialLinks = [
    { href: 'https://twitter.com/malichapub', icon: Twitter, label: 'Twitter' },
    { href: 'https://linkedin.com/company/malichapublishing', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://facebook.com/malichapublishing', icon: Facebook, label: 'Facebook' },
    { href: 'https://instagram.com/malichapublishing', icon: Instagram, label: 'Instagram' },
  ];

  return (
    <footer className="border-t border-border bg-muted/30" role="contentinfo">
      <div className="container mx-auto px-4 py-12 md:py-16 lg:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-2xl text-foreground" aria-label="Malicha Publishing Home">
              <span className="text-primary">M</span>alicha
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              Empowering authors with professional publishing services. 
              Your story deserves to be told beautifully.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                  )}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:hello@malichapublishing.com" className="hover:text-foreground transition-colors">
                  hello@malichapublishing.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+234 800 123 4567</span>
              </div>
            </div>
          </div>

          <nav aria-label="Company">
            <h3 className="mb-4 font-semibold">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="mb-4 font-semibold">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="For Authors">
            <h3 className="mb-4 font-semibold">For Authors</h3>
            <ul className="space-y-3">
              {footerLinks.authors.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Malicha Publishing. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/cookies" className="hover:text-foreground transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}