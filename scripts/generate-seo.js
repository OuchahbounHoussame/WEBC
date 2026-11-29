import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Import real products data and blog posts
const productsModule = await import('../src/data/products.js');
const products = productsModule.products || [];

const blogModule = await import('../src/data/blogPosts.js');
const blogPosts = blogModule.blogPosts || [];

const SITE_URL = 'https://www.shopcozystitches.com';
const TODAY = new Date().toISOString().split('T')[0];

console.log(`[SEO Generator] Starting SEO generation for ${products.length} products and ${blogPosts.length} blog posts...`);

// ── 1. Helper for Product SEO Metadata ────────────────────────
function getProductSEO(product) {
  let seoTitle = `${product.name} Crochet Pattern | CozyStitches`;
  let seoDescription = product.description;

  if (product.id === 1) {
    seoTitle = `Kroha Bunny Plush & Keychain Crochet Pattern | CozyStitches`;
    seoDescription = `Crochet your own sweet Kroha Bunny with this 17-page digital PDF pattern. Includes instructions for 9 cm keychain & 17 cm plush toy with step-by-step photos in US terms.`;
  } else if (product.id === 2) {
    seoTitle = `Free Shooting Star Keychain Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Download the free Shooting Star Keychain crochet pattern PDF. Includes step-by-step photos, US terms, and pastel rainbow tail assembly. Instant email delivery.`;
  } else if (product.id === 3) {
    seoTitle = `Crochet Glasses Holder PDF Pattern | CozyStitches`;
    seoDescription = `Create adorable crochet glasses holders with this downloadable PDF pattern. Explore step-by-step instructions and start your next crochet project.`;
  } else if (product.id === 4) {
    seoTitle = `Graduate Doll Amigurumi Crochet Pattern | CozyStitches`;
    seoDescription = `Handmade graduation keepsake amigurumi doll pattern. 11-page digital PDF tutorial with cap, gold tassel, gown, diploma scroll and floral bouquet in US terms.`;
  } else if (product.id === 5) {
    seoTitle = `Plush Santa Claus Doll Crochet Pattern | CozyStitches`;
    seoDescription = `Crochet an adorable 27 cm plush Santa Claus doll with this 18-page digital PDF pattern. Features slouchy Santa hat, loop-stitch beard, fluffy cuffs, and 10 video links in US terms.`;
  } else if (product.id === 6) {
    seoTitle = `Christmas Collection 5-in-1 Amigurumi Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Complete 48-page Christmas amigurumi pattern bundle. Includes 5 designs: Grinch, Little Dragon, Gingerbread Doll, Snowman, and Elf with step-by-step photos and 8 video tutorials.`;
  } else if (product.id === 7) {
    seoTitle = `Festive Grinch Amigurumi Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Crochet the mischievous Festive Grinch in his cozy red Santa hat and festive trousers. 12-page digital PDF with 25 instructional photos in US crochet terms.`;
  } else if (product.id === 8) {
    seoTitle = `Holiday Snowman Amigurumi Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Crochet a charming holiday snowman with black top hat, cozy red scarf, and carrot nose. Flat self-standing base, 12-page PDF with 26 instructional photos in US terms.`;
  } else if (product.id === 9) {
    seoTitle = `Gingerbread Doll Amigurumi Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Cute gingerbread doll pattern with scalloped frosting cap, embroidered rainbow sprinkles, and red buttons. 10-page digital PDF with 21 step-by-step photos in US terms.`;
  } else if (product.id === 10) {
    seoTitle = `Little Dragon Amigurumi Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Adorable fantasy holiday dragon pattern with poseable wired tail, ribbed wings, horns, and spikes. 13-page digital PDF with 31 photos and wiring tutorial in US terms.`;
  } else if (product.id === 11) {
    seoTitle = `Christmas Elf Doll Amigurumi Crochet Pattern PDF | CozyStitches`;
    seoDescription = `Delightful holiday elf doll pattern with pointed ears, curly brown hair cap, emerald coat, and striped beanie. 18-page digital PDF with 38 instructional photos in US terms.`;
  } else if (product.id === 12 || product.slug === 'christmas-holly-car-hanging-crochet-pattern') {
    seoTitle = `Christmas Holly Car Hanging Crochet Pattern | Cozy Stitches`;
    seoDescription = `Crochet a festive Christmas holly car hanging with this 7-page English PDF pattern. Features US crochet terms, step-by-step photo guide & quick assembly.`;
  }

  const canonicalUrl = (product.id === 12 || product.slug === 'christmas-holly-car-hanging-crochet-pattern')
    ? `${SITE_URL}/patterns/christmas-holly-car-hanging-crochet-pattern`
    : `${SITE_URL}/product/${product.id}`;
  const imageUrl = product.primaryImage.startsWith('http')
    ? product.primaryImage
    : `${SITE_URL}${product.primaryImage}`;

  const allImages = (product.images && product.images.length > 0)
    ? product.images.map((img) => (img.startsWith('http') ? img : `${SITE_URL}${img}`))
    : [imageUrl];

  const productSchema = {
    "@type": "Product",
    "name": product.name,
    "headline": seoTitle,
    "image": allImages,
    "description": seoDescription,
    "sku": `COZY-PATTERN-00${product.id}`,
    "mpn": `COZY-${product.id}`,
    "category": "Crafts & Hobbies > Crochet & Knitting > Crochet Patterns",
    "brand": {
      "@type": "Brand",
      "name": "Cozy Stitches"
    },
    "offers": {
      "@type": "Offer",
      "url": canonicalUrl,
      "priceCurrency": "USD",
      "price": (product.id === 2 || product.isFree) ? "0.00" : Number(product.price).toFixed(2),
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": (product.id === 2 || product.isFree) ? "https://schema.org/InStock" : (product.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock"),
      "seller": {
        "@type": "Organization",
        "name": "Cozy Stitches",
        "url": SITE_URL
      }
    }
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Patterns",
        "item": `${SITE_URL}/#products`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": product.name,
        "item": canonicalUrl
      }
    ]
  };

  const graphItems = [productSchema, breadcrumbSchema];

  if (product.faqs && product.faqs.length > 0) {
    graphItems.push({
      "@type": "FAQPage",
      "mainEntity": product.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graphItems
  };

  return {
    seoTitle,
    seoDescription,
    canonicalUrl,
    imageUrl,
    allImages,
    jsonLd
  };
}

// ── 2. Generate XML Sitemap ───────────────────────────────────
function generateSitemap() {
  const urlEntries = [
    `  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`,
    `  <url>
    <loc>${SITE_URL}/blog</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
  ];

  // Product URLs
  for (const product of products) {
    const seo = getProductSEO(product);
    urlEntries.push(`  <url>
    <loc>${seo.canonicalUrl}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${seo.imageUrl}</image:loc>
      <image:title><![CDATA[${product.name} Crochet Pattern PDF]]></image:title>
      <image:caption><![CDATA[${seo.seoDescription}]]></image:caption>
    </image:image>
  </url>`);
  }

  // Blog Article URLs
  for (const post of blogPosts) {
    const postUrl = `${SITE_URL}/blog/${post.slug}`;
    const postImg = post.primaryImage.startsWith('http') ? post.primaryImage : `${SITE_URL}${post.primaryImage}`;
    const pubDate = post.updatedAt ? post.updatedAt.split('T')[0] : (post.publishedAt ? post.publishedAt.split('T')[0] : TODAY);
    urlEntries.push(`  <url>
    <loc>${postUrl}</loc>
    <lastmod>${pubDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${postImg}</image:loc>
      <image:title><![CDATA[${post.title}]]></image:title>
      <image:caption><![CDATA[${post.metaDescription || post.description}]]></image:caption>
    </image:image>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries.join('\n')}
</urlset>`;
}

// ── 3. Generate robots.txt ────────────────────────────────────
function generateRobots() {
  return `# robots.txt for Cozy Stitches
# Website: https://www.shopcozystitches.com/

User-agent: *
Allow: /
Allow: /product/
Allow: /blog
Allow: /blog/
Allow: /images/
Allow: /patterns/
Allow: /assets/
Allow: /favicon.svg
Allow: /logo.svg

# Disallow private checkout, admin area, internal APIs, and storage
Disallow: /checkout/
Disallow: /checkout
Disallow: /admin
Disallow: /admin/
Disallow: /api/
Disallow: /server/
Disallow: /storage/

# Sitemap & Host
Host: ${SITE_URL}
Sitemap: ${SITE_URL}/sitemap.xml
`;
}

// ── 4. Generate 404.html ──────────────────────────────────────
function generate404Html() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>404: Page Not Found | CozyStitches</title>
  <meta name="robots" content="noindex, follow" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #faf4f8;
      color: #482750;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      background: #ffffff;
      border: 1px solid #ebd9ea;
      border-radius: 24px;
      box-shadow: 0 12px 36px rgba(115, 60, 118, 0.08);
      max-width: 520px;
      width: 100%;
      padding: 48px 32px;
      text-align: center;
    }
    .icon { font-size: 56px; margin-bottom: 16px; }
    h1 {
      font-family: Georgia, serif;
      font-size: 28px;
      color: #482750;
      margin-bottom: 12px;
    }
    p {
      color: #7f6885;
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 28px;
    }
    a.btn {
      display: inline-block;
      background: #be6c87;
      color: #ffffff;
      font-weight: 700;
      font-size: 15px;
      text-decoration: none;
      padding: 14px 32px;
      border-radius: 50px;
      box-shadow: 0 6px 20px rgba(190, 108, 135, 0.3);
      transition: background 0.2s ease;
      margin: 4px;
    }
    a.btn:hover { background: #ab5772; }
    a.btn-outline {
      background: transparent;
      color: #be6c87;
      border: 2px solid #be6c87;
      box-shadow: none;
    }
    a.btn-outline:hover {
      background: #fee6ea;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">🧶</div>
    <h1>404 — Page Not Found</h1>
    <p>We couldn't find the crochet page or pattern you're looking for. Browse our patterns or visit the crochet blog.</p>
    <div>
      <a href="/" class="btn">&larr; Return to Patterns</a>
      <a href="/blog" class="btn btn-outline">Read Crochet Blog</a>
    </div>
  </div>
</body>
</html>`;
}

// ── 5. Helper to replace head tags cleanly ─────────────────────
function injectSEOHead(templateHtml, { title, description, canonicalUrl, ogType, ogImage, ogImageAlt, extraTags = '', jsonLd }) {
  let html = templateHtml;

  // 1. Remove generic title, description, and canonical
  html = html.replace(/<title>[\s\S]*?<\/title>/, '');
  html = html.replace(/<meta name="description"[^>]*>\s*/g, '');
  html = html.replace(/<link rel="canonical"[^>]*>\s*/g, '');

  // 2. Strip homepage OG and Twitter tags
  html = html.replace(/<!-- Open Graph \/ Facebook -->[\s\S]*?<!-- Pinterest Domain Verification -->/, '<!-- Pinterest Domain Verification -->');
  html = html.replace(/<meta property="og:[^>]*>\s*/g, '');
  html = html.replace(/<meta name="twitter:[^>]*>\s*/g, '');
  html = html.replace(/<meta property="product:[^>]*>\s*/g, '');
  html = html.replace(/<meta property="article:[^>]*>\s*/g, '');

  const headReplacements = `
    <title>${title}</title>
    <meta name="description" content="${description.replace(/"/g, '&quot;')}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="${ogType || 'website'}" />
    <meta property="og:site_name" content="Cozy Stitches" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title.replace(/"/g, '&quot;')}" />
    <meta property="og:description" content="${description.replace(/"/g, '&quot;')}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:alt" content="${(ogImageAlt || title).replace(/"/g, '&quot;')}" />
    ${extraTags}

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}" />
    <meta name="twitter:description" content="${description.replace(/"/g, '&quot;')}" />
    <meta name="twitter:image" content="${ogImage}" />

    <!-- Structured Data (Schema.org) -->
    <script type="application/ld+json">
    ${JSON.stringify(jsonLd, null, 2)}
    </script>
  `;

  return html.replace('</head>', `${headReplacements}\n  </head>`);
}

// ── 6. Prerender Product Pages ────────────────────────────────
function prerenderProductPages(templateHtml) {
  for (const product of products) {
    const seo = getProductSEO(product);

    const materialsHtml = (product.materials || [])
      .map((m) => `<li>${m}</li>`)
      .join('');
    const sectionsHtml = (product.sections || [])
      .map((s) => `<li>${s}</li>`)
      .join('');

    // Internal links to related patterns + blog tutorial
    const otherProducts = products.filter((p) => p.id !== product.id);
    const relatedHtml = otherProducts
      .map(
        (rel) => `
        <li style="margin-bottom: 8px;">
          <a href="/product/${rel.id}" style="color: #be6c87; font-weight: 600; text-decoration: none;">
            ${rel.name} Crochet Pattern (PDF) — $${Number(rel.price).toFixed(2)}
          </a>
        </li>
      `
      )
      .join('');

    // If this is the Free Shooting Star (id: 2), link to the blog article guide
    const blogGuideLink = product.id === 2 ? `
      <div style="margin-top: 16px; padding: 14px 18px; background: #fee6ea; border-radius: 12px; border-left: 4px solid #be6c87;">
        <strong>📖 Step-by-Step Tutorial:</strong> Read our complete free guide on
        <a href="/blog/free-shooting-star-crochet-pattern-keychain" style="color: #be6c87; font-weight: 700; text-decoration: underline;">
          How to Crochet the Shooting Star Keychain
        </a> with stitch tips, color codes, and photo walk-through.
      </div>
    ` : '';

    const isHolly = product.id === 12 || product.slug === 'christmas-holly-car-hanging-crochet-pattern';

    const hollyFaqHtml = isHolly && product.faqs ? `
      <section style="margin-top: 32px; padding: 24px; background: #fdf8fa; border: 1px solid #ebd9ea; border-radius: 16px;">
        <h2 style="font-size: 22px; color: #482750; margin: 0 0 16px; font-family: Georgia, serif;">Frequently Asked Questions</h2>
        ${product.faqs.map(faq => `
          <div style="margin-bottom: 16px;">
            <h3 style="font-size: 16px; color: #482750; margin: 0 0 6px;">Q: ${faq.question}</h3>
            <p style="font-size: 14px; color: #554458; margin: 0; line-height: 1.6;">${faq.answer}</p>
          </div>
        `).join('')}
      </section>
    ` : '';

    const connectedCardHtml = product.connectedProductId ? `
      <div style="margin-top: 24px; padding: 18px 20px; background: #fef2f2; border: 2px dashed #be6c87; border-radius: 14px;">
        <span style="font-size: 11px; font-weight: 800; color: #dc2626; text-transform: uppercase; letter-spacing: 0.5px;">Holiday Companion Pattern</span>
        <h3 style="margin: 4px 0 6px; font-size: 18px; color: #482750;">
          <a href="${product.connectedProductUrl}" style="color: #482750; text-decoration: underline;">${product.connectedProductName}</a>
        </h3>
        <p style="margin: 0 0 10px; font-size: 14px; color: #7f6885;">${product.connectedProductSubtitle}</p>
        <a href="${product.connectedProductUrl}" style="display: inline-block; background: #be6c87; color: #ffffff; padding: 8px 18px; border-radius: 50px; font-size: 13px; font-weight: 700; text-decoration: none;">View Connected Pattern &rarr;</a>
      </div>
    ` : '';

    const semanticContent = `
      <div class="pdp-container prerendered-static" style="max-width: 1100px; margin: 0 auto; padding: 24px 16px;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; margin-bottom: 20px; color: #7f6885;">
          <a href="/" style="color: #be6c87; text-decoration: none;">Home</a> &gt;
          <a href="/#products" style="color: #be6c87; text-decoration: none;">Patterns</a> &gt;
          <span>${product.name}</span>
        </nav>
        <article style="display: flex; flex-wrap: wrap; gap: 40px;">
          <div style="flex: 1 1 420px; text-align: center;">
            <img src="${product.primaryImage}" alt="${product.name} handmade crochet amigurumi pattern PDF" width="480" height="480" style="max-width: 100%; height: auto; border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,0.06);" />
          </div>
          <div style="flex: 1 1 450px;">
            <div style="display: inline-block; background: #fee6ea; color: #be6c87; padding: 4px 12px; border-radius: 50px; font-size: 12px; font-weight: 700; text-transform: uppercase;">
              ${product.skill} • Digital Pattern PDF
            </div>
            <h1 style="font-size: 32px; color: #482750; margin: 12px 0 8px;">${product.name}</h1>
            <div style="font-size: 14px; color: #7f6885; margin: 8px 0 14px;">
              📄 Instant Download PDF &bull; 🪡 ${product.terms || 'US Terms'} &bull; 📐 ${product.hook || '3.0 mm'} Hook
            </div>
            ${product.id === 2 || product.isFree ? `
            <div style="font-size: 26px; font-weight: 800; color: #059669; margin-bottom: 16px;">
              100% FREE PDF
            </div>` : `
            <div style="font-size: 26px; font-weight: 800; color: #be6c87; margin-bottom: 16px;">
              ${Number(product.price).toFixed(2)} USD
            </div>`}
            <p style="font-size: 15px; line-height: 1.6; color: #554458;">${product.description}</p>
            ${blogGuideLink}
            <div style="background: #fdf8fa; border: 1px solid #f2e1ea; border-radius: 12px; padding: 16px; margin: 20px 0;">
              <p style="margin: 4px 0;"><strong>📄 File Format:</strong> Instant Download PDF (${product.pages || 6} pages with step photos)</p>
              <p style="margin: 4px 0;"><strong>🪡 Recommended Hook:</strong> ${product.hook || '3.0 mm'}</p>
              <p style="margin: 4px 0;"><strong>📐 Language &amp; Terms:</strong> ${product.terms || 'US Terms'}</p>
              <p style="margin: 4px 0;"><strong>🔒 Delivery:</strong> Immediate access + email backup</p>
            </div>
            ${isHolly ? `
              <section style="margin-top: 24px;">
                <h2 style="color: #482750; font-size: 20px; margin-bottom: 8px;">Pattern Overview</h2>
                <ul style="color: #554458; line-height: 1.6; font-size: 15px;">
                  <li><strong>Finished Size:</strong> Approximately 19 cm / 7.4 inches in length (size varies slightly with yarn tension).</li>
                  <li><strong>Difficulty Level:</strong> 3 / 5 (Intermediate crafter friendly with full photographic walk-through).</li>
                  <li><strong>Ideal Use Cases:</strong> Car rearview mirror charm, Christmas tree hanging ornament, holiday gift tag, or festive wreath accent.</li>
                </ul>
              </section>
              <section style="margin-top: 24px;">
                <h2 style="color: #482750; font-size: 20px; margin-bottom: 8px;">Materials &amp; Tools Needed</h2>
                <ul style="color: #554458; line-height: 1.6; font-size: 15px;">
                  ${materialsHtml}
                </ul>
              </section>
              <section style="margin-top: 24px;">
                <h2 style="color: #482750; font-size: 20px; margin-bottom: 8px;">What's Included in the 7-Page PDF</h2>
                <ul style="color: #554458; line-height: 1.6; font-size: 15px;">
                  <li><strong>US Crochet Terms:</strong> Clear abbreviations guide (MR, ch, sc, hdc, dc, BO bobble, tr/TRC).</li>
                  <li><strong>Joining Rounds Photo Guide:</strong> 11 step-by-step photos demonstrating slip-stitch join alignment.</li>
                  <li><strong>Holly Leaf Chain A:</strong> 8 instructional photos for alternating continuous leaf chains.</li>
                  <li><strong>Holly Leaf Chain B &amp; Loop:</strong> 4 instructional photos for leaf pairs and 35-chain hanging loop.</li>
                  <li><strong>Berry Clusters &amp; Assembly:</strong> 8 instructional photos for 9 3-loop bobble berry clusters and final assembly.</li>
                </ul>
              </section>
              ${hollyFaqHtml}
              ${connectedCardHtml}
            ` : `
              ${materialsHtml ? `<div style="margin-top: 20px;"><h2 style="color: #482750; font-size: 18px;">Materials Required:</h2><ul style="color: #554458; line-height: 1.6;">${materialsHtml}</ul></div>` : ''}
              ${sectionsHtml ? `<div style="margin-top: 20px;"><h2 style="color: #482750; font-size: 18px;">Pattern Sections:</h2><ul style="color: #554458; line-height: 1.6;">${sectionsHtml}</ul></div>` : ''}
              ${connectedCardHtml}
            `}
            ${(() => {
              if (product.id === 2 || product.isFree) {
                return `<div style="margin-top: 28px;">
                  <a href="/#freebie" style="display: inline-block; background: #059669; color: #ffffff; padding: 14px 28px; border-radius: 50px; font-weight: 700; text-decoration: none; font-size: 15px; box-shadow: 0 4px 14px rgba(5,150,105,0.3);">
                    Get Free PDF Pattern
                  </a>
                </div>`;
              }
              if (product.soldOut) {
                return `<div style="margin-top: 28px;">
                  <span style="display: inline-block; background: #e0d5e2; color: #7f6885; padding: 14px 28px; border-radius: 50px; font-weight: 700; font-size: 15px;">
                    Sold Out — Restocking Soon
                  </span>
                </div>`;
              }
              const directCheckout = product.buyUrl || `/checkout/${product.id}`;
              return `<div style="margin-top: 28px;">
                <a href="${directCheckout}" style="display: inline-block; background: #be6c87; color: #ffffff; padding: 14px 28px; border-radius: 50px; font-weight: 700; text-decoration: none; font-size: 15px;">
                  Instant Checkout — $${Number(product.price).toFixed(2)}
                </a>
              </div>`;
            })()}
            <div style="margin-top: 36px; padding-top: 24px; border-top: 1px solid #ebd9ea;">
              <h3 style="color: #482750; font-size: 18px; margin-bottom: 12px;">More Amigurumi &amp; Crochet Patterns</h3>
              <ul style="padding-left: 20px;">
                ${relatedHtml}
              </ul>
            </div>
          </div>
        </article>
      </div>
    `;

    const extraTags = `
    <meta property="product:price:amount" content="${Number(product.price).toFixed(2)}" />
    <meta property="product:price:currency" content="USD" />
    `;

    let productHtml = injectSEOHead(templateHtml, {
      title: seo.seoTitle,
      description: seo.seoDescription,
      canonicalUrl: seo.canonicalUrl,
      ogType: 'product',
      ogImage: seo.imageUrl,
      ogImageAlt: `${product.name} Crochet Pattern PDF`,
      extraTags,
      jsonLd: seo.jsonLd
    });

    productHtml = productHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${semanticContent}</div>`
    );

    // Save into dist/product/:id/index.html and dist/product/:id.html
    const idDir = path.join(rootDir, 'dist', 'product', String(product.id));
    fs.mkdirSync(idDir, { recursive: true });
    fs.writeFileSync(path.join(idDir, 'index.html'), productHtml, 'utf8');
    fs.writeFileSync(path.join(rootDir, 'dist', 'product', `${product.id}.html`), productHtml, 'utf8');

    if (product.slug) {
      const slugDir = path.join(rootDir, 'dist', 'product', product.slug);
      fs.mkdirSync(slugDir, { recursive: true });
      fs.writeFileSync(path.join(slugDir, 'index.html'), productHtml, 'utf8');
      fs.writeFileSync(path.join(rootDir, 'dist', 'product', `${product.slug}.html`), productHtml, 'utf8');
    }

    if (product.id === 12 || product.slug === 'christmas-holly-car-hanging-crochet-pattern') {
      const patternsDir = path.join(rootDir, 'dist', 'patterns', product.slug);
      fs.mkdirSync(patternsDir, { recursive: true });
      fs.writeFileSync(path.join(patternsDir, 'index.html'), productHtml, 'utf8');
      fs.writeFileSync(path.join(rootDir, 'dist', 'patterns', `${product.slug}.html`), productHtml, 'utf8');
      console.log(`✓ Prerendered /patterns/${product.slug}`);
    }

    console.log(`✓ Prerendered /product/${product.id} (${product.name})`);
  }
}

// ── 7. Prerender Blog Pages ───────────────────────────────────
function prerenderBlogPages(templateHtml) {
  // A. /blog Index Page
  const blogIndexTitle = "Crochet Blog & Free Amigurumi Tutorials | Cozy Stitches";
  const blogIndexDesc = "Explore free crochet patterns, amigurumi tutorials, beginner stitch guides, and crafty tips from CozyStitches Studio.";
  const blogIndexCanonical = `${SITE_URL}/blog`;
  const blogIndexImg = `${SITE_URL}/images/products/shooting-star/star-1.png`;

  const indexJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Cozy Stitches Crochet Blog",
    "description": blogIndexDesc,
    "url": blogIndexCanonical,
    "publisher": {
      "@type": "Organization",
      "name": "Cozy Stitches",
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/cozy-stitches-brand-logo.svg`
      }
    },
    "blogPost": blogPosts.map((p) => ({
      "@type": "BlogPosting",
      "headline": p.title,
      "url": `${SITE_URL}/blog/${p.slug}`,
      "datePublished": p.publishedAt,
      "author": {
        "@type": "Organization",
        "name": p.author?.name || "Cozy Stitches Studio"
      }
    }))
  };

  const blogPostsListHtml = blogPosts.map((post) => `
    <article style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(72,39,80,0.06); margin-bottom: 24px;">
      <a href="/blog/${post.slug}" style="text-decoration: none; color: inherit; display: block;">
        <img src="${post.primaryImage}" alt="${post.primaryImageAlt || post.title}" style="width: 100%; height: 260px; object-fit: cover;" />
        <div style="padding: 24px;">
          <div style="display: flex; gap: 8px; margin-bottom: 10px;">
            <span style="background: #fee6ea; color: #be6c87; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 50px; text-transform: uppercase;">
              ${post.category}
            </span>
            <span style="color: #7f6885; font-size: 12px; align-self: center;">
              ${post.readingTime} &bull; ${post.publishedAt ? post.publishedAt.split('T')[0] : TODAY}
            </span>
          </div>
          <h2 style="font-size: 22px; color: #482750; margin: 0 0 10px; font-family: Georgia, serif;">${post.title}</h2>
          <p style="font-size: 14px; line-height: 1.6; color: #554458; margin-bottom: 16px;">${post.excerpt || post.description}</p>
          <span style="color: #be6c87; font-weight: 700; font-size: 14px; display: inline-flex; align-items: center; gap: 6px;">
            Read Free Tutorial &rarr;
          </span>
        </div>
      </a>
    </article>
  `).join('');

  const blogIndexSemantic = `
    <div class="blog-index-container prerendered-static" style="max-width: 1040px; margin: 0 auto; padding: 40px 16px;">
      <header style="text-align: center; margin-bottom: 40px;">
        <span style="display: inline-block; background: #fee6ea; color: #be6c87; font-size: 12px; font-weight: 700; padding: 6px 14px; border-radius: 50px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px;">
          Cozy Stitches Knowledge Base
        </span>
        <h1 style="font-size: 38px; color: #482750; font-family: Georgia, serif; margin: 0 0 14px;">Crochet Tutorials &amp; Free Guides</h1>
        <p style="font-size: 16px; color: #7f6885; max-width: 640px; margin: 0 auto 24px; line-height: 1.6;">
          Free downloadable crochet patterns, beginner amigurumi stitch walkthroughs, and assembly tips to help you crochet with confidence.
        </p>
      </header>
      <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 28px;">
        ${blogPostsListHtml}
      </section>
      <section style="margin-top: 50px; background: linear-gradient(135deg, #fdf4f8, #fee6ea); border: 1px solid #ebd9ea; border-radius: 24px; padding: 36px 24px; text-align: center;">
        <h2 style="font-size: 24px; color: #482750; font-family: Georgia, serif; margin-bottom: 8px;">Want the Complete Free Shooting Star PDF?</h2>
        <p style="font-size: 15px; color: #7f6885; max-width: 520px; margin: 0 auto 20px; line-height: 1.6;">
          Get our 7-page printable guide with high-resolution stitch photos, color placement charts, and printable notes sent instantly to your inbox.
        </p>
        <a href="/product/2" style="display: inline-block; background: #be6c87; color: #ffffff; padding: 14px 32px; border-radius: 50px; font-weight: 700; text-decoration: none; font-size: 15px; box-shadow: 0 4px 16px rgba(190,108,135,0.3);">
          Download Free PDF Pattern &rarr;
        </a>
      </section>
    </div>
  `;

  let blogIndexHtml = injectSEOHead(templateHtml, {
    title: blogIndexTitle,
    description: blogIndexDesc,
    canonicalUrl: blogIndexCanonical,
    ogType: 'website',
    ogImage: blogIndexImg,
    ogImageAlt: 'Cozy Stitches Crochet Blog & Tutorials',
    jsonLd: indexJsonLd
  });

  blogIndexHtml = blogIndexHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${blogIndexSemantic}</div>`
  );

  const blogDir = path.join(rootDir, 'dist', 'blog');
  fs.mkdirSync(blogDir, { recursive: true });
  fs.writeFileSync(path.join(blogDir, 'index.html'), blogIndexHtml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'dist', 'blog.html'), blogIndexHtml, 'utf8');
  console.log('✓ Prerendered /blog (Blog Index)');

  // B. Individual /blog/:slug Articles
  for (const post of blogPosts) {
    const postCanonical = `${SITE_URL}/blog/${post.slug}`;
    const postCoverImg = post.primaryImage.startsWith('http') ? post.primaryImage : `${SITE_URL}${post.primaryImage}`;

    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": postCanonical
      },
      "headline": post.title,
      "description": post.metaDescription || post.description,
      "image": [postCoverImg],
      "datePublished": post.publishedAt,
      "dateModified": post.updatedAt || post.publishedAt,
      "author": {
        "@type": "Organization",
        "name": post.author?.name || "Cozy Stitches Studio",
        "url": SITE_URL
      },
      "publisher": {
        "@type": "Organization",
        "name": "Cozy Stitches",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/cozy-stitches-brand-logo.svg`
        }
      },
      "articleSection": post.category,
      "keywords": (post.tags || []).join(', ')
    };

    const breadcrumbsJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE_URL}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${SITE_URL}/blog`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": postCanonical
        }
      ]
    };

    const compositeJsonLd = {
      "@context": "https://schema.org",
      "@graph": [articleJsonLd, breadcrumbsJsonLd]
    };

    const extraArticleTags = `
    <meta property="article:published_time" content="${post.publishedAt}" />
    <meta property="article:modified_time" content="${post.updatedAt || post.publishedAt}" />
    <meta property="article:author" content="${post.author?.name || 'Cozy Stitches Studio'}" />
    <meta property="article:section" content="${post.category}" />
    ${(post.tags || []).map((k) => `<meta property="article:tag" content="${k}" />`).join('\n    ')}
    `;

        const getInlinePinHtml = (pin, calloutText) => {
      if (!pin) return '';
      const pUrl = pin.directPinUrl && pin.directPinUrl.trim() !== ''
        ? pin.directPinUrl
        : `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(postCanonical)}&media=${encodeURIComponent(SITE_URL + pin.pngFile)}&description=${encodeURIComponent(pin.description)}`;
      return `
        <aside style="margin: 36px 0; background: linear-gradient(135deg, #fffafd 0%, #fef5f8 100%); border: 1px solid #ebd9ea; border-radius: 16px; padding: 20px; display: flex; flex-wrap: wrap; align-items: center; gap: 20px; box-shadow: 0 4px 16px rgba(72,39,80,0.05);">
          <div style="flex: 0 0 160px; max-width: 180px;">
            <a href="${pUrl}" target="_blank" rel="noopener noreferrer" title="Save this pin to Pinterest" style="display: block; text-decoration: none; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(72,39,80,0.12);">
              <picture>
                <source srcset="${pin.webpFile}" type="image/webp" />
                <img src="${pin.pngFile}" alt="${pin.alt}" width="${pin.width}" height="${pin.height}" style="width: 100%; height: auto; display: block;" loading="lazy" />
              </picture>
            </a>
          </div>
          <div style="flex: 1 1 240px;">
            <div style="font-size: 12px; color: #e60023; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px;">
              Save to Pinterest &bull; ${pin.board}
            </div>
            <a href="${pUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: inherit;">
              <h4 style="font-size: 18px; color: #482750; font-family: Georgia, serif; margin: 0 0 6px; cursor: pointer;">
                ${pin.title}
              </h4>
            </a>
            <p style="font-size: 14px; color: #554458; line-height: 1.55; margin: 0 0 14px;">
              ${calloutText || pin.description}
            </p>
            <a href="${pUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #e60023; color: #ffffff; padding: 9px 18px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 13px; box-shadow: 0 4px 12px rgba(230,0,35,0.25);">
              Pin this project &rarr;
            </a>
          </div>
        </aside>
      `;
    };

    // Semantic article body construction matching 01-Article-English.md
    const introHtml = (post.intro || [post.excerpt || post.description])
      .map((p) => `<p style="margin-bottom: 14px; font-size: 17px; line-height: 1.7; color: #3d2544;">${p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`)
      .join('');

    const jumpLinksHtml = post.jumpLinks ? `
      <nav class="article-jump-links" aria-label="Jump to article section" style="background: #fdf8fa; border: 1px solid #ebd9ea; border-radius: 50px; padding: 10px 20px; font-size: 15px; margin: 16px 0 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px;">
        <span style="font-weight: 600; color: #7f6885; margin-right: 6px;">Quick navigation:</span>
        ${post.jumpLinks.map((jl, idx) => `
          <a href="${jl.href}" style="color: #be6c87; font-weight: 700; text-decoration: none;">${jl.label}</a>${idx < post.jumpLinks.length - 1 ? '<span style="color: #c9b7cb;"> · </span>' : ''}
        `).join('')}
      </nav>
    ` : '';

    const overviewHtml = post.overview ? `
      <section style="margin-bottom: 36px;">
        <h2 style="font-size: 26px; color: #482750; font-family: Georgia, serif; margin: 0 0 14px;">${post.overview.title}</h2>
        ${post.overview.paragraphs.map((p) => `<p style="line-height: 1.7; color: #423046; margin-bottom: 14px; font-size: 16px;">${p}</p>`).join('')}
      </section>
    ` : '';

    const materialsLi = (post.materials || []).map((m) => `<li style="margin-bottom: 8px;">${m}</li>`).join('');
    const materialsHtml = post.materials ? `
      <section style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 16px; padding: 24px; margin-bottom: 36px;">
        <h2 style="color: #482750; font-size: 22px; font-family: Georgia, serif; margin-top: 0; margin-bottom: 14px;">${post.materialsTitle || "Materials for your crochet star"}</h2>
        <ul style="color: #423046; line-height: 1.7; margin: 0 0 16px 20px; padding: 0;">${materialsLi}</ul>
        ${post.materialsNote ? `<p style="font-size: 14px; color: #7f6885; font-style: italic; margin: 0; border-top: 1px solid #ebd9ea; padding-top: 12px;">${post.materialsNote}</p>` : ''}
      </section>
    ` : '';

    const abbrevTr = (post.abbreviations || []).map((a) => `
      <tr style="border-bottom: 1px solid #f2e1ea;">
        <td style="padding: 10px 14px; font-weight: 700; color: #be6c87;">${a.code}</td>
        <td style="padding: 10px 14px; color: #423046;">${a.meaning}</td>
      </tr>
    `).join('');

    const abbreviationsHtml = post.abbreviations ? `
      <section style="margin-bottom: 40px;">
        <h2 style="color: #482750; font-size: 22px; font-family: Georgia, serif; margin-bottom: 12px;">US crochet abbreviations</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 15px;">
          <thead>
            <tr style="background: #fdf4f8; border-bottom: 2px solid #ebd9ea;">
              <th style="width: 28%; text-align: left; padding: 10px 14px; color: #482750;">Abbreviation</th>
              <th style="text-align: left; padding: 10px 14px; color: #482750;">Meaning</th>
            </tr>
          </thead>
          <tbody>${abbrevTr}</tbody>
        </table>
        ${post.abbreviationsNote ? `<p style="font-size: 14px; color: #7f6885; line-height: 1.6; margin: 0;">${post.abbreviationsNote}</p>` : ''}
      </section>
    ` : '';

    const patternStepsHtml = post.steps ? `
      ${post.saveForLater?.pins?.[0] ? getInlinePinHtml(post.saveForLater.pins[0], post.inlinePinCallouts?.[0] || "Planning your next crochet session? Pin this free shooting star pattern to your Pinterest board so you don't lose it!") : ''}

        <section id="${post.patternAnchor || 'shooting-star-pattern'}" style="margin-bottom: 48px;">
        <h2 style="font-size: 28px; color: #482750; font-family: Georgia, serif; border-bottom: 2px solid #fee6ea; padding-bottom: 10px; margin-bottom: 24px;">
          ${post.patternTitle || 'Free shooting star crochet pattern'}
        </h2>
        ${post.steps.map((st) => `
          <div style="margin-bottom: 36px;">
            <h3 style="font-size: 21px; color: #be6c87; font-family: Georgia, serif; margin-bottom: 12px;">${st.heading}</h3>
            ${st.subtext ? `<p style="font-style: italic; color: #7f6885; margin-bottom: 12px;">${st.subtext}</p>` : ''}
            ${st.rounds ? `
              <div style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px;">
                ${st.rounds.map((r) => `<div style="padding: 4px 0; font-size: 16px; line-height: 1.6; color: #3d2544;">${r.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>`).join('')}
              </div>
            ` : ''}
            ${st.instructions ? `
              <div style="line-height: 1.7; color: #3d2544; font-size: 16px; margin-bottom: 16px;">
                ${st.instructions.map((inst) => `<p style="margin-bottom: 10px;">${inst}</p>`).join('')}
              </div>
            ` : ''}
            ${st.colors ? `
              <div style="margin-bottom: 16px;">
                ${st.colors.map((c) => `<div style="margin-bottom: 12px; line-height: 1.7; color: #3d2544; font-size: 16px;">${c.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>`).join('')}
              </div>
            ` : ''}
            ${st.image ? `
              <figure style="margin: 18px 0; text-align: center;">
                <picture>
                  <source srcset="${st.image.src}" type="image/webp" />
                  <img src="${st.image.fallback || st.image.src}" alt="${st.image.alt}" width="971" height="1100" style="max-width: 100%; height: auto; border-radius: 12px; border: 1px solid #ebd9ea; box-shadow: 0 4px 18px rgba(72,39,80,0.06);" loading="lazy" />
                </picture>
                ${st.image.caption ? `<figcaption style="font-size: 13px; color: #7f6885; margin-top: 6px; font-style: italic;">${st.image.caption}</figcaption>` : ''}
              </figure>
            ` : ''}
            ${st.notes ? `
              <div style="background: #fdf8fa; border-left: 4px solid #be6c87; padding: 10px 16px; border-radius: 0 8px 8px 0; margin-top: 12px; font-size: 15px; color: #554458;">
                ${st.notes.map((n) => `<p style="margin: 4px 0;">${n}</p>`).join('')}
              </div>
            ` : ''}
            ${(st.inlinePin || (st.number === 3 && post.saveForLater?.pins?.[2])) ? getInlinePinHtml(st.inlinePin || post.saveForLater.pins[2], post.inlinePinCallouts?.[1] || "Love this stepped pastel color combination? Pin this tutorial to your colorful crochet ideas board!") : ''}
          </div>
        `).join('')}
      </section>
    ` : '';

    const tipsHtml = post.tips ? `
      <section style="background: #faf4f8; border: 1px solid #ebd9ea; border-radius: 16px; padding: 24px; margin-bottom: 48px;">
        <h2 style="color: #482750; font-size: 22px; font-family: Georgia, serif; margin-top: 0; margin-bottom: 16px;">${post.tipsTitle || "Tips for a neat amigurumi star"}</h2>
        <div style="display: grid; gap: 14px;">
          ${post.tips.map((t) => `
            <div style="line-height: 1.6; color: #3d2544;">
              <strong style="color: #be6c87; display: block; font-size: 16px; margin-bottom: 2px;">${t.title}</strong>
              <span style="font-size: 15px;">${t.text}</span>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const downloadCtaHtml = post.downloadCta ? `
      <section id="${post.downloadCta.id || 'download-pattern'}" style="margin: 48px 0; background: linear-gradient(135deg, #fdf4f8, #fee6ea); border: 2px dashed #be6c87; border-radius: 20px; padding: 36px 24px; text-align: center;">
        <div style="display: inline-block; background: #d1fae5; color: #059669; font-weight: 700; font-size: 13px; padding: 4px 12px; border-radius: 50px; margin-bottom: 10px;">
          OFFICIAL 100% FREE PRINTABLE GUIDE
        </div>
        <h2 style="font-size: 26px; color: #482750; font-family: Georgia, serif; margin: 0 0 12px;">${post.downloadCta.title}</h2>
        <p style="font-size: 16px; color: #554458; max-width: 620px; margin: 0 auto 20px; line-height: 1.6;">${post.downloadCta.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>
        <a href="${post.downloadCta.buttonLink || '/product/2'}" style="display: inline-block; background: #be6c87; color: #ffffff; padding: 14px 32px; border-radius: 50px; font-weight: 700; text-decoration: none; font-size: 16px; box-shadow: 0 4px 16px rgba(190,108,135,0.3);">
          ${post.downloadCta.buttonText} &rarr;
        </a>
        <p style="font-size: 13px; color: #7f6885; margin-top: 12px;">${post.downloadCta.note}</p>
      </section>
    ` : '';

    const faqsHtml = post.faqs ? `
      <section style="margin-bottom: 48px;">
        <h2 style="font-size: 26px; color: #482750; font-family: Georgia, serif; margin-bottom: 20px; border-bottom: 2px solid #fee6ea; padding-bottom: 8px;">Frequently asked questions</h2>
        <div style="display: grid; gap: 20px;">
          ${post.faqs.map((f) => `
            <div style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 12px; padding: 18px 20px;">
              <h3 style="font-size: 18px; color: #482750; margin: 0 0 8px; font-family: Georgia, serif;">${f.question}</h3>
              <p style="margin: 0; line-height: 1.6; color: #554458; font-size: 15px;">${f.answer}</p>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const saveForLaterHtml = post.saveForLater ? `
      <section id="${post.saveForLater.id || 'save-for-later'}" style="margin-bottom: 48px; padding-top: 10px;">
        <div style="font-size: 13px; color: #be6c87; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">
          Pinterest Inspiration
        </div>
        <h2 style="font-size: 28px; color: #482750; font-family: Georgia, serif; margin: 0 0 14px;">${post.saveForLater.title}</h2>
        <p style="font-size: 16px; color: #423046; line-height: 1.7; margin-bottom: 16px;">${post.saveForLater.intro}</p>
        ${post.saveForLater.relatedText ? `
          <p style="font-size: 15px; color: #554458; margin-bottom: 24px;">${post.saveForLater.relatedText}</p>
        ` : `
          <p style="font-size: 15px; color: #554458; margin-bottom: 24px;">
            For another project, explore the <a href="/product/1" style="color: #be6c87; font-weight: 700; text-decoration: underline;">Kroha Bunny crochet pattern</a> or browse the <a href="/product/6" style="color: #be6c87; font-weight: 700; text-decoration: underline;">Christmas crochet collection</a>.
          </p>
        `}

        <!-- Featured Pin 1 -->
        ${post.saveForLater.pins && post.saveForLater.pins[0] ? (() => {
          const pin1 = post.saveForLater.pins[0];
          const pUrl = pin1.directPinUrl && pin1.directPinUrl.trim() !== ''
            ? pin1.directPinUrl
            : `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(postCanonical)}&media=${encodeURIComponent(SITE_URL + pin1.pngFile)}&description=${encodeURIComponent(pin1.description)}`;
          return `
            <div style="background: #fdf8fa; border: 1px solid #ebd9ea; border-radius: 16px; padding: 20px; margin-bottom: 24px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
              <div style="flex: 0 0 180px; max-width: 200px;">
                <a href="${pUrl}" target="_blank" rel="noopener noreferrer" title="Save this pin to Pinterest" style="display: block; text-decoration: none; cursor: pointer; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(72,39,80,0.08);">
                  <picture>
                    <source srcset="${pin1.webpFile}" type="image/webp" />
                    <img src="${pin1.pngFile}" alt="${pin1.alt}" width="${pin1.width}" height="${pin1.height}" style="width: 100%; height: auto; display: block;" loading="lazy" />
                  </picture>
                </a>
              </div>
              <div style="flex: 1 1 260px;">
                <div style="font-size: 13px; color: #be6c87; font-weight: 700; text-transform: uppercase; margin-bottom: 4px;">Featured Pin &bull; ${pin1.board}</div>
                <a href="${pUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: inherit;"><h3 style="font-size: 20px; color: #482750; font-family: Georgia, serif; margin: 0 0 8px; cursor: pointer;">${pin1.title}</h3></a>
                <p style="font-size: 15px; color: #554458; line-height: 1.6; margin-bottom: 14px;">${pin1.description}</p>
                <a href="${pUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #e60023; color: #ffffff; padding: 10px 20px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 14px; box-shadow: 0 4px 12px rgba(230,0,35,0.25);">
                  Save to Pinterest &rarr;
                </a>
              </div>
            </div>
          `;
        })() : ''}

        <!-- All 6 Pins Grid for Static Crawlability -->
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; margin-top: 24px;">
          ${(post.saveForLater.pins || []).slice(1).map((pin) => {
            const pUrl = pin.directPinUrl && pin.directPinUrl.trim() !== ''
              ? pin.directPinUrl
              : `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(postCanonical)}&media=${encodeURIComponent(SITE_URL + pin.pngFile)}&description=${encodeURIComponent(pin.description)}`;
            return `
              <div style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;">
                <a href="${pUrl}" target="_blank" rel="noopener noreferrer" title="Save this pin to Pinterest" style="display: block; text-decoration: none; cursor: pointer; overflow: hidden;">
                  <picture>
                    <source srcset="${pin.webpFile}" type="image/webp" />
                    <img src="${pin.pngFile}" alt="${pin.alt}" width="${pin.width}" height="${pin.height}" style="width: 100%; height: auto; display: block;" loading="lazy" />
                  </picture>
                </a>
                <div style="padding: 14px;">
                  <div style="font-size: 12px; color: #be6c87; font-weight: 700; text-transform: uppercase; margin-bottom: 4px;">${pin.angle}</div>
                  <a href="${pUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: inherit;"><h4 style="font-size: 15px; color: #482750; font-family: Georgia, serif; margin: 0 0 6px; cursor: pointer;">${pin.title}</h4></a>
                  <p style="font-size: 13px; color: #7f6885; line-height: 1.5; margin: 0 0 12px;">${pin.description}</p>
                  <a href="${pUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #e60023; color: #ffffff; padding: 8px 14px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 13px;">
                    Save Pin &rarr;
                  </a>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${post.saveForLater.credit ? `<p style="font-size: 13px; color: #8f7a93; font-style: italic; margin-top: 24px; border-top: 1px solid #ebd9ea; padding-top: 14px;">${post.saveForLater.credit}</p>` : ''}
      </section>
    ` : '';

    // Cross-promotion links to shop products
    const relatedProducts = products.filter((p) => (post.relatedProducts || []).includes(p.id));
    const relatedProductsHtml = relatedProducts.map((p) => `
      <div style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 16px; padding: 16px; display: flex; gap: 16px; align-items: center; margin-bottom: 14px;">
        <img src="${p.primaryImage}" alt="${p.name}" width="80" height="80" style="border-radius: 12px; object-fit: cover;" />
        <div style="flex: 1;">
          <h4 style="margin: 0 0 4px; font-size: 16px; color: #482750;">${p.name}</h4>
          <p style="margin: 0 0 6px; font-size: 13px; color: #7f6885;">${p.skill} &bull; ${p.pages || 6}-page digital pattern PDF</p>
          <a href="/product/${p.id}" style="color: #be6c87; font-weight: 700; font-size: 13px; text-decoration: none;">
            View Pattern (${p.isFree || p.id === 2 ? '100% Free' : '$' + Number(p.price).toFixed(2)}) &rarr;
          </a>
        </div>
      </div>
    `).join('');

    


    const articleSemantic = `
      <div class="blog-post-container prerendered-static" style="max-width: 860px; margin: 0 auto; padding: 32px 16px;">
        <nav aria-label="Breadcrumb" style="font-size: 13px; margin-bottom: 20px; color: #7f6885;">
          <a href="/" style="color: #be6c87; text-decoration: none;">Home</a> &gt;
          <a href="/blog" style="color: #be6c87; text-decoration: none;">Blog</a> &gt;
          <span>${post.title}</span>
        </nav>
        <article>
          <header style="margin-bottom: 24px;">
            <div style="display: flex; gap: 8px; margin-bottom: 12px;">
              <span style="background: #fee6ea; color: #be6c87; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 50px; text-transform: uppercase;">
                ${post.category}
              </span>
              <span style="color: #7f6885; font-size: 13px; align-self: center;">
                ${post.readingTime} &bull; Published ${post.publishedAt ? post.publishedAt.split('T')[0] : TODAY}
              </span>
            </div>
            <h1 style="font-size: 36px; line-height: 1.25; color: #482750; font-family: Georgia, serif; margin: 0 0 16px;">
              ${post.title}
            </h1>
            <div style="margin-bottom: 16px; font-size: 14px; color: #7f6885;">
              By <strong>${post.author?.name || 'Cozy Stitches Studio'}</strong> &bull; ${post.author?.role || 'Designer'}
            </div>
          </header>

          ${introHtml}
          ${jumpLinksHtml}

          <figure style="margin: 28px 0 36px; text-align: center;">
            <img src="${post.primaryImage}" alt="${post.primaryImageAlt || post.title}" style="width: 100%; max-height: 480px; object-fit: cover; border-radius: 16px; box-shadow: 0 8px 30px rgba(72,39,80,0.08);" />
            <figcaption style="font-size: 13px; color: #7f6885; margin-top: 8px; font-style: italic;">
              ${post.primaryImageCaption || post.title}
            </figcaption>
          </figure>

          ${overviewHtml}
          ${materialsHtml}
          ${abbreviationsHtml}
          ${patternStepsHtml}
          ${tipsHtml}
          ${downloadCtaHtml}
          ${faqsHtml}
          ${saveForLaterHtml}

          <!-- Related Patterns / Cross Sell -->
          ${relatedProductsHtml ? `
          <div style="margin-top: 48px; padding-top: 32px; border-top: 1px solid #ebd9ea;">
            <h3 style="color: #482750; font-size: 22px; font-family: Georgia, serif; margin-bottom: 16px;">
              More Cute Crochet Patterns You'll Love
            </h3>
            <p style="font-size: 14px; color: #7f6885; margin-bottom: 18px;">
              Explore our full collection of beginner-friendly amigurumi and holiday crochet patterns:
            </p>
            <div>
              ${relatedProductsHtml}
            </div>
            <div style="margin-top: 16px; text-align: center;">
              <a href="/#products" style="color: #be6c87; font-weight: 700; text-decoration: underline;">
                Browse All 6 Patterns &rarr;
              </a>
            </div>
          </div>
          ` : ''}
        </article>
      </div>
    `;

    let postHtml = injectSEOHead(templateHtml, {
      title: post.seoTitle || `${post.title} | Cozy Stitches`,
      description: post.metaDescription || post.description,
      canonicalUrl: postCanonical,
      ogType: 'article',
      ogImage: postCoverImg,
      ogImageAlt: post.primaryImageAlt || post.title,
      extraTags: extraArticleTags,
      jsonLd: compositeJsonLd
    });

    postHtml = postHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${articleSemantic}</div>`
    );

    const postDir = path.join(rootDir, 'dist', 'blog', post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    fs.writeFileSync(path.join(postDir, 'index.html'), postHtml, 'utf8');
    fs.writeFileSync(path.join(rootDir, 'dist', 'blog', `${post.slug}.html`), postHtml, 'utf8');
    console.log(`✓ Prerendered /blog/${post.slug} (${post.title})`);
  }
}

// ── 8. Prerender Homepage ─────────────────────────────────────
function prerenderHomePage(templateHtml) {
  const productsListHtml = products.map(product => {
    const isFree = product.isFree || product.id === 2;
    const url = (product.id === 12 || product.slug === 'christmas-holly-car-hanging-crochet-pattern')
      ? `/patterns/christmas-holly-car-hanging-crochet-pattern`
      : `/product/${product.id}`;
    return `
      <article style="background: #ffffff; border: 1px solid #ebd9ea; border-radius: 16px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.03);">
        <h3 style="font-size: 20px; color: #482750; margin: 0 0 8px;">
          <a href="${url}" style="color: #482750; text-decoration: none;">${product.name}</a>
        </h3>
        <p style="font-size: 14px; color: #7f6885; margin: 0 0 10px;">
          ${product.skill} &bull; ${product.terms || 'US Terms'} &bull; Hook: ${product.hook || '2.5 mm'} &bull; ${product.pages || 6} Pages
        </p>
        <p style="font-size: 15px; color: #554458; margin: 0 0 12px; line-height: 1.5;">
          ${product.description}
        </p>
        <div style="font-size: 18px; font-weight: 800; color: ${isFree ? '#059669' : '#be6c87'};">
          ${isFree ? '100% FREE PDF' : `$${Number(product.price).toFixed(2)} USD`}
        </div>
        <a href="${url}" style="display: inline-block; margin-top: 10px; background: #be6c87; color: #ffffff; padding: 8px 18px; border-radius: 50px; text-decoration: none; font-size: 13px; font-weight: 700;">
          View Pattern &amp; Step Photos &rarr;
        </a>
      </article>
    `;
  }).join('');

  const homeSemanticContent = `
    <div class="homepage-prerendered" style="max-width: 1100px; margin: 0 auto; padding: 32px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <header style="text-align: center; margin-bottom: 40px;">
        <h1 style="font-size: 34px; color: #482750; margin: 0 0 12px; font-family: Georgia, serif;">
          Cozy Stitches — Premium Handmade Crochet PDF Patterns
        </h1>
        <p style="font-size: 18px; color: #7f6885; max-width: 720px; margin: 0 auto 16px; line-height: 1.6;">
          Download charming, step-by-step crochet &amp; amigurumi PDF patterns instantly. Clear instructions, full-color step photos, and beginner-friendly guides in standard US crochet terms.
        </p>
        <div style="display: inline-block; background: #fee6ea; border: 1px solid #ebd9ea; color: #be6c87; padding: 10px 24px; border-radius: 50px; font-weight: 700; font-size: 14px;">
          🎉 Holiday Cyber &amp; Black Friday Sale: All Pattern PDFs $1.99 Instant Download!
        </div>
      </header>

      <section id="products" style="margin-bottom: 48px;">
        <h2 style="font-size: 26px; color: #482750; margin-bottom: 20px; font-family: Georgia, serif; text-align: center;">
          Handmade Crochet &amp; Amigurumi Pattern Collection
        </h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px;">
          ${productsListHtml}
        </div>
      </section>

      <section id="how-it-works" style="margin-bottom: 48px; padding: 32px 24px; background: #fdf8fa; border: 1px solid #ebd9ea; border-radius: 20px;">
        <h2 style="font-size: 24px; color: #482750; margin-bottom: 18px; font-family: Georgia, serif; text-align: center;">
          How Cozy Stitches Patterns Work
        </h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; margin-top: 20px;">
          <div style="text-align: center;">
            <div style="font-size: 28px; margin-bottom: 8px;">⚡</div>
            <h3 style="font-size: 17px; color: #482750; margin-bottom: 6px;">1. Instant Digital Access</h3>
            <p style="font-size: 14px; color: #554458; line-height: 1.5;">Get direct access to your high-resolution printable PDF immediately after checkout, with an email copy sent to your inbox.</p>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 28px; margin-bottom: 8px;">📸</div>
            <h3 style="font-size: 17px; color: #482750; margin-bottom: 6px;">2. Full-Color Photo Guides</h3>
            <p style="font-size: 14px; color: #554458; line-height: 1.5;">Every pattern includes original step-by-step assembly photos, stitch abbreviation guides, and video tutorial links for tricky steps.</p>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 28px; margin-bottom: 8px;">🖨️</div>
            <h3 style="font-size: 17px; color: #482750; margin-bottom: 6px;">3. Lifetime Re-Download</h3>
            <p style="font-size: 14px; color: #554458; line-height: 1.5;">Print-ready on A4 and US Letter sizes. You can re-download your purchased PDF patterns anytime using your purchase email.</p>
          </div>
        </div>
      </section>

      <section id="about" style="margin-bottom: 48px; padding: 24px; background: #ffffff; border: 1px solid #ebd9ea; border-radius: 16px;">
        <h2 style="font-size: 22px; color: #482750; margin-bottom: 12px; font-family: Georgia, serif;">
          About Cozy Stitches Studio
        </h2>
        <p style="font-size: 15px; color: #554458; line-height: 1.7; margin-bottom: 12px;">
          Cozy Stitches (<strong>shopcozystitches.com</strong>) is an independent crochet pattern design studio and craft publisher. We specialize exclusively in downloadable digital crochet PDF patterns, holiday amigurumi collections, charming keychains, and handmade gift projects.
        </p>
        <p style="font-size: 15px; color: #554458; line-height: 1.7; margin: 0;">
          All patterns are written in standard US crochet terminology with metric and imperial measurements, recommended yarn weights (Sport / DK / Worsted), and precise hook sizes to guarantee beautiful finished handmade creations.
        </p>
      </section>

      <section id="faq" style="margin-bottom: 48px; padding: 24px; background: #fdf8fa; border: 1px solid #ebd9ea; border-radius: 16px;">
        <h2 style="font-size: 22px; color: #482750; margin-bottom: 16px; font-family: Georgia, serif;">
          Frequently Asked Questions
        </h2>
        <div style="margin-bottom: 16px;">
          <h3 style="font-size: 16px; color: #482750; margin: 0 0 6px;">Are these physical items or digital patterns?</h3>
          <p style="font-size: 14px; color: #554458; margin: 0; line-height: 1.6;">All products on shopcozystitches.com are digital PDF crochet patterns available for instant download. No physical items will be shipped.</p>
        </div>
        <div style="margin-bottom: 16px;">
          <h3 style="font-size: 16px; color: #482750; margin: 0 0 6px;">What crochet terminology is used?</h3>
          <p style="font-size: 14px; color: #554458; margin: 0; line-height: 1.6;">All Cozy Stitches patterns are written in standard US crochet terms (sc, inc, dec, hdc, dc, sl st) with complete abbreviation conversion guides included in each PDF.</p>
        </div>
        <div>
          <h3 style="font-size: 16px; color: #482750; margin: 0 0 6px;">How do I receive my pattern after purchase?</h3>
          <p style="font-size: 14px; color: #554458; margin: 0; line-height: 1.6;">Immediately after completing your purchase, an instant download button appears on your confirmation screen, and an automated email with your permanent download link is sent to your inbox.</p>
        </div>
      </section>
    </div>
  `;

  const homeHtml = templateHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${homeSemanticContent}</div>`
  );

  fs.writeFileSync(path.join(rootDir, 'dist', 'index.html'), homeHtml, 'utf8');
  console.log('✓ Prerendered homepage (dist/index.html) with semantic catalog, schema & studio info');
}

// ── Execute Pipeline ──────────────────────────────────────────
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

// 1. Generate sitemap.xml
const sitemapXml = generateSitemap();
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
}
console.log('✓ sitemap.xml generated with products and blog posts');

// 2. Generate robots.txt
const robotsTxt = generateRobots();
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
}
console.log('✓ robots.txt generated and configured');

// 3. Generate 404.html
const notFoundHtml = generate404Html();
fs.writeFileSync(path.join(publicDir, '404.html'), notFoundHtml, 'utf8');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
}
console.log('✓ 404.html generated for HTTP 404 responses');

// 4. Prerender homepage, product and blog pages if dist exists
const distIndex = path.join(distDir, 'index.html');
if (fs.existsSync(distIndex)) {
  const templateHtml = fs.readFileSync(distIndex, 'utf8');
  prerenderProductPages(templateHtml);
  prerenderBlogPages(templateHtml);
  prerenderHomePage(templateHtml);
} else {
  console.warn('! dist/index.html not found, prerender skipped (will run post-build).');
}

console.log('[SEO Generator] Completed successfully! 🎉');
