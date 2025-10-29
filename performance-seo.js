// 📁 performance-seo.js

class PerformanceSEO {
    constructor() {
        this.coreWebVitals = {};
        this.init();
    }

    init() {
        this.monitorCoreWebVitals();
        this.optimizeImages();
        this.implementCaching();
        this.manageThirdPartyScripts();
    }

    // Core Web Vitals Monitoring (Google Ranking Factor)
    monitorCoreWebVitals() {
        // Largest Contentful Paint (LCP)
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            const lastEntry = entries[entries.length - 1];
            this.coreWebVitals.LCP = lastEntry.renderTime || lastEntry.loadTime;
            this.reportToAnalytics('LCP', this.coreWebVitals.LCP);
        }).observe({entryTypes: ['largest-contentful-paint']});

        // First Input Delay (FID)
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            entries.forEach(entry => {
                this.coreWebVitals.FID = entry.processingStart - entry.startTime;
                this.reportToAnalytics('FID', this.coreWebVitals.FID);
            });
        }).observe({entryTypes: ['first-input']});

        // Cumulative Layout Shift (CLS)
        let clsValue = 0;
        new PerformanceObserver((entryList) => {
            entryList.getEntries().forEach(entry => {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                    this.coreWebVitals.CLS = clsValue;
                    this.reportToAnalytics('CLS', clsValue);
                }
            });
        }).observe({entryTypes: ['layout-shift']});
    }

    // Image Optimization (YouTube Style)
    optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            // Lazy loading
            img.loading = 'lazy';
            
            // WebP format with fallback
            if (this.supportsWebP()) {
                const webpSrc = img.src.replace(/\.(jpg|png)$/, '.webp');
                img.src = webpSrc;
            }
            
            // Responsive images
            if (img.dataset.srcset) {
                img.srcset = img.dataset.srcset;
            }
        });
    }

    supportsWebP() {
        return document.createElement('canvas')
            .toDataURL('image/webp')
            .indexOf('data:image/webp') === 0;
    }
}