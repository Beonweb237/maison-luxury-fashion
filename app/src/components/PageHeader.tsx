import { Link } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; path?: string }[];
}

export default function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="bg-surface min-h-[240px] md:min-h-[240px] flex items-end container-padding pt-32 pb-16">
      <div className="container-max-width w-full">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4">
            <ol className="flex items-center gap-2 text-xsmall">
              {breadcrumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span className="text-muted">/</span>}
                  {crumb.path ? (
                    <Link to={crumb.path} className="text-muted hover:text-gold transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-black">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="font-playfair text-h1 font-medium text-black">{title}</h1>
        {subtitle && <p className="mt-3 text-body text-muted">{subtitle}</p>}
      </div>
    </div>
  );
}
