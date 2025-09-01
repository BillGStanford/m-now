import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Service Worker Registration for PWA capabilities
const registerServiceWorker = () => {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    navigator.serviceWorker
      .register('/service-worker.js')
      .then(registration => {
        console.log('MarxistNow! Service Worker registered successfully:', registration.scope);
      })
      .catch(error => {
        console.log('MarxistNow! Service Worker registration failed:', error);
      });
  }
};

// Revolutionary Performance Monitoring
const trackPerformance = () => {
  // Core Web Vitals monitoring for SEO
  if (typeof window !== 'undefined' && 'performance' in window) {
    // Largest Contentful Paint (LCP)
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('MarxistNow! LCP:', entry.startTime);
        }
      }
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // First Input Delay (FID)
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        if (entry.entryType === 'first-input') {
          console.log('MarxistNow! FID:', entry.processingStart - entry.startTime);
        }
      }
    }).observe({ entryTypes: ['first-input'] });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
          console.log('MarxistNow! CLS:', clsValue);
        }
      }
    }).observe({ entryTypes: ['layout-shift'] });
  }
};

// SEO and Analytics Setup
const setupAnalytics = () => {
  // Google Analytics 4 Integration
  if (process.env.REACT_APP_ANALYTICS_ID && typeof window !== 'undefined') {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.REACT_APP_ANALYTICS_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', process.env.REACT_APP_ANALYTICS_ID, {
      page_title: 'MarxistNow! - Revolutionary Education Platform',
      custom_map: { 'custom_parameter_1': 'marxist_education' }
    });
  }
};

// Security Headers Setup
const setupSecurityHeaders = () => {
  if (typeof document !== 'undefined') {
    // Content Security Policy Meta Tag
    const cspMeta = document.createElement('meta');
    cspMeta.httpEquiv = 'Content-Security-Policy';
    cspMeta.content = process.env.REACT_APP_SECURITY_POLICY || "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'";
    document.head.appendChild(cspMeta);

    // X-Frame-Options
    const frameMeta = document.createElement('meta');
    frameMeta.httpEquiv = 'X-Frame-Options';
    frameMeta.content = 'DENY';
    document.head.appendChild(frameMeta);

    // X-Content-Type-Options
    const contentTypeMeta = document.createElement('meta');
    contentTypeMeta.httpEquiv = 'X-Content-Type-Options';
    contentTypeMeta.content = 'nosniff';
    document.head.appendChild(contentTypeMeta);

    // Referrer Policy
    const referrerMeta = document.createElement('meta');
    referrerMeta.name = 'referrer';
    referrerMeta.content = 'strict-origin-when-cross-origin';
    document.head.appendChild(referrerMeta);
  }
};

// Revolutionary Education Tracker
const trackEducationalEngagement = () => {
  // Track time spent on educational content
  let startTime = Date.now();
  let totalEngagementTime = 0;

  const trackEngagement = () => {
    totalEngagementTime = Date.now() - startTime;
    if (totalEngagementTime > 30000) { // 30 seconds minimum
      console.log('MarxistNow! Educational Engagement:', totalEngagementTime / 1000, 'seconds');
    }
  };

  window.addEventListener('beforeunload', trackEngagement);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      trackEngagement();
    } else {
      startTime = Date.now();
    }
  });
};

// Initialize MarxistNow! Platform
const initializeMarxistNow = () => {
  console.log(`
  ██████╗ ███████╗██╗   ██╗ ██████╗ ██╗     ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗ █████╗ ██████╗ ██╗   ██╗
  ██╔══██╗██╔════╝██║   ██║██╔═══██╗██║     ██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║██╔══██╗██╔══██╗╚██╗ ██╔╝
  ██████╔╝█████╗  ██║   ██║██║   ██║██║     ██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║███████║██████╔╝ ╚████╔╝ 
  ██╔══██╗██╔══╝  ╚██╗ ██╔╝██║   ██║██║     ██║   ██║   ██║   ██║██║   ██║██║╚██╗██║██╔══██║██╔══██╗  ╚██╔╝  
  ██║  ██║███████╗ ╚████╔╝ ╚██████╔╝███████╗╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║██║  ██║██║  ██║   ██║   
  ╚═╝  ╚═╝╚══════╝  ╚═══╝   ╚═════╝ ╚══════╝ ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   
  
  ███████╗██████╗ ██╗   ██╗ ██████╗ █████╗ ████████╗██╗ ██████╗ ███╗   ██╗
  ██╔════╝██╔══██╗██║   ██║██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║
  █████╗  ██║  ██║██║   ██║██║     ███████║   ██║   ██║██║   ██║██╔██╗ ██║
  ██╔══╝  ██║  ██║██║   ██║██║     ██╔══██║   ██║   ██║██║   ██║██║╚██╗██║
  ███████╗██████╔╝╚██████╔╝╚██████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║
  ╚══════╝╚═════╝  ╚═════╝  ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
  
  🔴 WORKERS OF THE WORLD, UNITE! 🔴
  🌟 MARXIST EDUCATION PLATFORM INITIALIZED 🌟
  ⚡ VERSION: ${process.env.REACT_APP_VERSION || '1.0.0'} ⚡
  `);

  setupSecurityHeaders();
  setupAnalytics();
  trackPerformance();
  trackEducationalEngagement();
  registerServiceWorker();
};

// Create React Root and Render App
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Initialize Revolutionary Platform
initializeMarxistNow();

// Measure and report performance
reportWebVitals((metric) => {
  // Log Core Web Vitals for SEO optimization
  console.log('MarxistNow! Performance Metric:', metric);
  
  // Send to analytics if available
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'web_vitals', {
      event_category: 'Performance',
      event_label: metric.name,
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      non_interaction: true,
      custom_parameter_1: 'marxist_education_platform'
    });
  }
});