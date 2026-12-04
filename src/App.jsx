import { useState, useEffect, lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar       from './components/Navbar/Navbar';
import Hero         from './components/Hero/Hero';
import TrustBar     from './components/TrustBar/TrustBar';
import Products     from './components/Products/Products';
import HowItWorks   from './components/HowItWorks/HowItWorks';
import Freebie      from './components/Freebie/Freebie';
import Testimonials from './components/Testimonials/Testimonials';
import FAQ          from './components/FAQ/FAQ';
import Footer       from './components/Footer/Footer';
import CartToast    from './components/CartToast/CartToast';
import CartDrawer   from './components/Cart/CartDrawer';
import BackToTop    from './components/BackToTop/BackToTop';
import { products } from './data/products';
import { getBlogPostBySlug } from './data/blogPosts';
import './App.css';

const ProductDetailPage = lazy(() => import('./components/ProductDetail/ProductDetailPage'));
const CheckoutPage = lazy(() => import('./components/Checkout/CheckoutPage'));
const BlogIndex = lazy(() => import('./components/Blog/BlogIndex'));
const BlogPostPage = lazy(() => import('./components/Blog/BlogPostPage'));

// URL Helper to resolve product from pathname (/product/:id or /checkout/:id or /patterns/:slug) or query (?product=id)
function getProductFromUrl() {
  if (typeof window === 'undefined') return null;
  const pathname = window.location.pathname;
  const searchParams = new URLSearchParams(window.location.search);
  const paramId = searchParams.get('product') || searchParams.get('p') || searchParams.get('id');

  const match = pathname.match(/^\/(?:product|checkout|patterns)\/([^/]+)/);
  const target = match ? match[1] : paramId;

  if (!target) return null;

  return products.find(p => 
    String(p.id) === String(target) || 
    (p.slug && p.slug === target.toLowerCase())
  ) || null;
}

function isCheckoutFromUrl() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.startsWith('/checkout');
}

function getBlogSlugFromUrl() {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/blog\/([^/]+)/);
  return match ? match[1] : null;
}

function isBlogIndexFromUrl() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname === '/blog' || window.location.pathname === '/blog/';
}

export default function App() {
  // Persist cart across reloads
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('crochet_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Persist purchased orders across reloads
  const [purchasedOrders, setPurchasedOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('crochet_purchased_orders');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialTab, setCartInitialTab] = useState('cart'); // 'cart' | 'downloads'
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Direct product and blog routing state
  const [currentProduct, setCurrentProduct] = useState(getProductFromUrl);
  const [isCheckout, setIsCheckout] = useState(isCheckoutFromUrl);
  const [currentBlogSlug, setCurrentBlogSlug] = useState(getBlogSlugFromUrl);
  const [isBlogIndex, setIsBlogIndex] = useState(isBlogIndexFromUrl);

  // Check if current route is an invalid/missing product
  const isInvalidProductRoute = Boolean(
    typeof window !== 'undefined' &&
    (window.location.pathname.startsWith('/product/') || window.location.pathname.startsWith('/patterns/')) &&
    !currentProduct
  );

  const isInvalidBlogRoute = Boolean(
    typeof window !== 'undefined' &&
    window.location.pathname.startsWith('/blog/') &&
    !isBlogIndex &&
    !getBlogPostBySlug(currentBlogSlug)
  );

  useEffect(() => {
    if (isInvalidProductRoute || isInvalidBlogRoute) {
      document.title = 'Page Not Found | CozyStitches';
      let robots = document.querySelector('meta[name="robots"]');
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, follow';
    }
  }, [isInvalidProductRoute, isInvalidBlogRoute]);


  // Synchronize state with browser back/forward buttons and URL changes
  useEffect(() => {
    const handlePopState = () => {
      setCurrentProduct(getProductFromUrl());
      setIsCheckout(isCheckoutFromUrl());
      setCurrentBlogSlug(getBlogSlugFromUrl());
      setIsBlogIndex(isBlogIndexFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToProduct = (product) => {
    const url = product.id === 12
      ? `/patterns/${product.slug}`
      : `/product/${product.id}`;
    window.history.pushState({ productId: product.id }, '', url);
    setCurrentProduct(product);
    setIsCheckout(false);
    setCurrentBlogSlug(null);
    setIsBlogIndex(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCheckout = (product) => {
    const url = `/checkout/${product.id}`;
    window.history.pushState({ productId: product.id, isCheckout: true }, '', url);
    setCurrentProduct(product);
    setIsCheckout(true);
    setCurrentBlogSlug(null);
    setIsBlogIndex(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlog = () => {
    window.history.pushState({}, '', '/blog');
    setCurrentProduct(null);
    setIsCheckout(false);
    setCurrentBlogSlug(null);
    setIsBlogIndex(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlogPost = (slug) => {
    window.history.pushState({ slug }, '', `/blog/${slug}`);
    setCurrentProduct(null);
    setIsCheckout(false);
    setCurrentBlogSlug(slug);
    setIsBlogIndex(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    window.history.pushState({}, '', '/');
    setCurrentProduct(null);
    setIsCheckout(false);
    setCurrentBlogSlug(null);
    setIsBlogIndex(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyNow = (product) => {
    if (product?.isFree || product?.id === 2) {
      const el = document.getElementById('freebie');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.location.href = '/#freebie';
      return;
    }
    if (product?.soldOut) return;
    if (product && product.buyUrl) {
      window.location.href = product.buyUrl;
      return;
    }
    navigateToCheckout(product);
  };

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('crochet_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  // Save purchased orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('crochet_purchased_orders', JSON.stringify(purchasedOrders));
    } catch (e) {}
  }, [purchasedOrders]);

  const addToCart = (product) => {
    if (product?.isFree || product?.id === 2) {
      const el = document.getElementById('freebie');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.location.href = '/#freebie';
      return;
    }
    if (product?.soldOut) return;
    if (!cart.find((p) => p.id === product.id)) {
      setCart((prev) => [...prev, product]);
    }
    setToast({ visible: true, message: `"${product.name}" added to bag!` });
    setTimeout(() => setToast({ visible: false, message: '' }), 3000);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const handleOrderSuccess = (order) => {
    setPurchasedOrders((prev) => [order, ...prev.filter((o) => o.orderId !== order.orderId)]);
    setCart([]);
  };

  // Total downloads count
  const downloadsCount = purchasedOrders.reduce(
    (sum, o) => sum + (o.downloads ? o.downloads.length : 0),
    0
  );

  return (
    <>
      {!isCheckout && (
        <Navbar
          cartCount={cart.length}
          downloadsCount={downloadsCount}
          onOpenCart={() => {
            setCartInitialTab('cart');
            setCartOpen(true);
          }}
          onOpenDownloads={() => {
            setCartInitialTab('downloads');
            setCartOpen(true);
          }}
          onLogoClick={navigateToHome}
          onBlogClick={navigateToBlog}
          isProductPage={Boolean(currentProduct || currentBlogSlug || isBlogIndex)}
        />
      )}
      <main>
        <Suspense fallback={<div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="loading-spinner" /></div>}>
          {isCheckout && currentProduct ? (
            <CheckoutPage
              product={currentProduct}
              onBack={() => navigateToProduct(currentProduct)}
            />
          ) : currentProduct ? (
            <ProductDetailPage
              product={currentProduct}
              onAddToCart={addToCart}
              onBuyNow={handleBuyNow}
              onBackToStore={navigateToHome}
              onSelectProduct={navigateToProduct}
            />
          ) : currentBlogSlug ? (
            <BlogPostPage
              post={getBlogPostBySlug(currentBlogSlug)}
              onBackToBlog={navigateToBlog}
              onHomeClick={navigateToHome}
              onOpenProduct={navigateToProduct}
              onFreebieClick={() => {
                navigateToHome();
                setTimeout(() => {
                  const el = document.getElementById('freebie');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 120);
              }}
            />
          ) : isBlogIndex ? (
            <BlogIndex
              onOpenPost={navigateToBlogPost}
              onHomeClick={navigateToHome}
              onFreebieClick={() => {
                navigateToHome();
                setTimeout(() => {
                  const el = document.getElementById('freebie');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 120);
              }}
            />
          ) : (
            <>
              <Hero />
              <TrustBar />
              <Products onAddToCart={addToCart} onViewProduct={navigateToProduct} />
              <HowItWorks />
              <Freebie />
              <Testimonials />
              <FAQ />
            </>
          )}
        </Suspense>
      </main>
      {!isCheckout && <Footer onBlogClick={navigateToBlog} />}
      <CartToast toast={toast} />
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        initialTab={cartInitialTab}
        purchasedOrders={purchasedOrders}
        onOrderSuccess={handleOrderSuccess}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
        onOpenPattern={(product) => {
          setCartOpen(false);
          navigateToProduct(product);
        }}
        onProceedToCheckout={(product) => {
          setCartOpen(false);
          if (product && product.buyUrl) {
            window.location.href = product.buyUrl;
            return;
          }
          navigateToCheckout(product);
        }}
      />
      <BackToTop />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
