import { readdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Automatically discover markdown blogs
const blogRoutes = [];
try {
  const blogDir = join(__dirname, 'src/content/blogs');
  const files = readdirSync(blogDir);
  for (const file of files) {
    if (file.endsWith('.md')) {
      const slug = file.replace('.md', '');
      // The post's own front matter date: `updated`, or `date` if it was never updated.
      const text = readFileSync(join(blogDir, file), 'utf8');
      const lastmod = (text.match(/^updated:\s*"?(\d{4}-\d{2}-\d{2})/m) || text.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m))?.[1];
      blogRoutes.push({
        path: `/blog/${slug}`,
        priority: 0.8,
        changefreq: 'monthly',
        lastmod
      });
    }
  }
} catch {
  console.warn("No markdown blogs found or folder missing.");
}

// lastmod: the day the page's own text, links or images last changed. Update it when
// you change a page. Google ignores the dates if every page shows the build date.
export const siteRoutes = [
  // Homepage
  { path: '/', priority: 1.0, changefreq: 'weekly', lastmod: '2026-12-28' },
  { path: '/projects', priority: 0.9, changefreq: 'weekly', lastmod: '2026-12-28' },
  { path: '/about', priority: 0.6, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/software-company-agripada-byculla', priority: 0.8, changefreq: 'monthly', lastmod: '2027-01-01' },
  
  // Blog Index (Content Hub)
  { path: '/blog', priority: 0.9, changefreq: 'weekly', lastmod: '2026-12-25' },
  
  // Core Service Pages
  { path: '/website-development-company-mumbai', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/custom-software-development-mumbai', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/mobile-app-development-mumbai', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/ecommerce-website-development-mumbai', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/erp-software-development-mumbai', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/whatsapp-automation', priority: 0.9, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/ai-calling-agent', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-21' },
  { path: '/website-for-coaching-classes', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-21' },
  { path: '/school-website-development', priority: 0.8, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/erp-software-for-manufacturers-mumbai', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/inventory-billing-software-development', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/job-work-management-software', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-28' },
  { path: '/salon-booking-website-development', priority: 0.8, changefreq: 'monthly', lastmod: '2027-01-01' },
  
  // Legacy JSX Blog Posts
  { path: '/website-development-cost-mumbai', priority: 0.8, changefreq: 'monthly', lastmod: '2027-01-01' },
  { path: '/how-to-build-ecommerce-website', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-25' },
  { path: '/cost-of-custom-software-development-india', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-25' },
  { path: '/react-vs-wordpress-for-startups', priority: 0.8, changefreq: 'monthly', lastmod: '2026-12-25' },

  // Dynamic Markdown Blogs
  ...blogRoutes,

  // Project Case Studies
  { path: '/project/bloomtale', priority: 0.7, changefreq: 'yearly', lastmod: '2027-01-01' },
  { path: '/project/stms', priority: 0.7, changefreq: 'yearly', lastmod: '2026-12-28' },
  { path: '/project/mindseeds-tutorials', priority: 0.7, changefreq: 'yearly', lastmod: '2026-12-28' },
  { path: '/project/dreamers-classes', priority: 0.7, changefreq: 'yearly', lastmod: '2026-12-28' },
  { path: '/project/muntazar-classes', priority: 0.7, changefreq: 'yearly', lastmod: '2026-12-28' },
  { path: '/project/zevika', priority: 0.7, changefreq: 'yearly', lastmod: '2026-12-28' },
  { path: '/project/zevika-ecommerce', priority: 0.7, changefreq: 'yearly', lastmod: '2027-01-01' },
  { path: '/project/glamique-by-st', priority: 0.7, changefreq: 'yearly', lastmod: '2026-12-28' },
  { path: '/project/chhota-school', priority: 0.7, changefreq: 'yearly', lastmod: '2027-01-01' },

  // Legal Pages (noindex: prerendered, but left out of the sitemap)
  { path: '/terms', priority: 0.3, changefreq: 'yearly', noindex: true },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly', noindex: true }
];
