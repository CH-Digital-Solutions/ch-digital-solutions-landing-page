import { readdirSync } from 'fs';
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
      blogRoutes.push({
        path: `/blog/${slug}`,
        priority: 0.8,
        changefreq: 'monthly'
      });
    }
  }
} catch {
  console.warn("No markdown blogs found or folder missing.");
}

export const siteRoutes = [
  // Homepage
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/projects', priority: 0.9, changefreq: 'weekly' },
  { path: '/about', priority: 0.6, changefreq: 'monthly' },
  { path: '/software-company-agripada-byculla', priority: 0.8, changefreq: 'monthly' },
  
  // Blog Index (Content Hub)
  { path: '/blog', priority: 0.9, changefreq: 'weekly' },
  
  // Core Service Pages
  { path: '/website-development-company-mumbai', priority: 0.9, changefreq: 'monthly' },
  { path: '/custom-software-development-mumbai', priority: 0.9, changefreq: 'monthly' },
  { path: '/mobile-app-development-mumbai', priority: 0.9, changefreq: 'monthly' },
  { path: '/ecommerce-website-development-mumbai', priority: 0.9, changefreq: 'monthly' },
  { path: '/erp-software-development-mumbai', priority: 0.9, changefreq: 'monthly' },
  { path: '/whatsapp-automation', priority: 0.9, changefreq: 'monthly' },
  { path: '/ai-calling-agent', priority: 0.9, changefreq: 'monthly' },
  { path: '/website-for-coaching-classes', priority: 0.8, changefreq: 'monthly' },
  { path: '/school-website-development', priority: 0.8, changefreq: 'monthly' },
  { path: '/erp-software-for-manufacturers-mumbai', priority: 0.8, changefreq: 'monthly' },
  { path: '/inventory-billing-software-development', priority: 0.8, changefreq: 'monthly' },
  { path: '/job-work-management-software', priority: 0.8, changefreq: 'monthly' },
  { path: '/salon-booking-website-development', priority: 0.8, changefreq: 'monthly' },
  
  // Legacy JSX Blog Posts
  { path: '/website-development-cost-mumbai', priority: 0.8, changefreq: 'monthly' },
  { path: '/how-to-build-ecommerce-website', priority: 0.8, changefreq: 'monthly' },
  { path: '/cost-of-custom-software-development-india', priority: 0.8, changefreq: 'monthly' },
  { path: '/react-vs-wordpress-for-startups', priority: 0.8, changefreq: 'monthly' },

  // Dynamic Markdown Blogs
  ...blogRoutes,

  // Project Case Studies
  { path: '/project/bloomtale', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/stms', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/mindseeds-tutorials', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/dreamers-classes', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/muntazar-classes', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/zevika', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/zevika-ecommerce', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/glamique-by-st', priority: 0.7, changefreq: 'yearly' },
  { path: '/project/chhota-school', priority: 0.7, changefreq: 'yearly' },

  // Legal Pages (noindex: prerendered, but left out of the sitemap)
  { path: '/terms', priority: 0.3, changefreq: 'yearly', noindex: true },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly', noindex: true }
];
