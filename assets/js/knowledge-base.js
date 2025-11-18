// Knowledge Base functionality

document.addEventListener('DOMContentLoaded', function() {
    initKnowledgeBase();
});

function initKnowledgeBase() {
    initFilterTabs();
    initNewsletterForm();
    initLoadMore();
    initArticleTracking();
}

// Filter functionality
function initFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const articles = document.querySelectorAll('.article-card');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter articles
            filterArticles(filter, articles);
            
            // Track filter usage
            if (typeof gtag !== 'undefined') {
                gtag('event', 'filter_articles', {
                    event_category: 'Knowledge Base',
                    event_label: filter
                });
            }
        });
    });
}

function filterArticles(filter, articles) {
    articles.forEach(article => {
        const category = article.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            article.style.display = 'block';
            article.classList.add('fade-in');
        } else {
            article.style.display = 'none';
            article.classList.remove('fade-in');
        }
    });
    
    // Update articles count
    updateArticlesCount(filter, articles);
}

function updateArticlesCount(filter, articles) {
    const visibleArticles = Array.from(articles).filter(article => {
        const category = article.getAttribute('data-category');
        return filter === 'all' || category === filter;
    });
    
    // You could add a count display here if needed
    console.log(`Showing ${visibleArticles.length} articles for filter: ${filter}`);
}

// Newsletter form
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const consentCheckbox = this.querySelector('#newsletter-consent');
            const submitButton = this.querySelector('button[type="submit"]');
            
            // Validate form
            if (!emailInput.value.trim()) {
                showNotification('Please enter your email address.', 'error');
                return;
            }
            
            if (!isValidEmail(emailInput.value)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            if (!consentCheckbox.checked) {
                showNotification('Please agree to receive the newsletter.', 'error');
                return;
            }
            
            // Show loading state
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Subscribing...';
            submitButton.disabled = true;
            
            // Simulate subscription (replace with actual endpoint)
            setTimeout(() => {
                // Reset form
                this.reset();
                
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                
                // Show success message
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                
                // Track subscription
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'newsletter_signup', {
                        event_category: 'Newsletter',
                        event_label: 'Knowledge Base'
                    });
                }
            }, 2000);
        });
    }
}

// Load more functionality
function initLoadMore() {
    const loadMoreButton = document.getElementById('load-more');
    let articlesLoaded = 6; // Initial number of articles
    
    if (loadMoreButton) {
        loadMoreButton.addEventListener('click', function() {
            // Simulate loading more articles
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                // In a real implementation, you would fetch more articles from an API
                articlesLoaded += 6;
                
                // Reset button
                this.textContent = originalText;
                this.disabled = false;
                
                // Hide button if no more articles (simulate)
                if (articlesLoaded >= 18) {
                    this.style.display = 'none';
                    showNotification('All articles loaded.', 'info');
                }
                
                // Track load more
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'load_more_articles', {
                        event_category: 'Knowledge Base',
                        event_label: `Articles loaded: ${articlesLoaded}`
                    });
                }
            }, 1500);
        });
    }
}

// Article click tracking
function initArticleTracking() {
    const articleLinks = document.querySelectorAll('.article-link, .featured-article .btn');
    
    articleLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Remove this in production
            
            const article = this.closest('.article-card, .featured-article');
            const title = article.querySelector('h2, h3').textContent;
            const category = article.querySelector('.article-category').textContent;
            
            // Track article click
            if (typeof gtag !== 'undefined') {
                gtag('event', 'article_click', {
                    event_category: 'Knowledge Base',
                    event_label: title,
                    custom_parameters: {
                        article_category: category
                    }
                });
            }
            
            // In production, navigate to the article
            console.log(`Would navigate to article: ${title}`);
        });
    });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Close notification">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add close functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.classList.add('notification-hide');
        setTimeout(() => notification.remove(), 300);
    });
    
    // Animate in
    setTimeout(() => notification.classList.add('notification-show'), 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.add('notification-hide');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Search functionality (if needed in the future)
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const articles = document.querySelectorAll('.article-card');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            articles.forEach(article => {
                const title = article.querySelector('h3').textContent.toLowerCase();
                const content = article.querySelector('p').textContent.toLowerCase();
                const category = article.querySelector('.article-category').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || content.includes(searchTerm) || category.includes(searchTerm)) {
                    article.style.display = 'block';
                } else {
                    article.style.display = 'none';
                }
            });
            
            // Track search
            if (typeof gtag !== 'undefined' && searchTerm) {
                gtag('event', 'search', {
                    event_category: 'Knowledge Base',
                    event_label: searchTerm
                });
            }
        });
    }
}

// Infinite scroll (alternative to load more button)
function initInfiniteScroll() {
    let loading = false;
    
    window.addEventListener('scroll', function() {
        if (loading) return;
        
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        if (scrollTop + windowHeight >= documentHeight - 1000) {
            loading = true;
            
            // Load more articles
            setTimeout(() => {
                // Simulate loading more articles
                console.log('Loading more articles...');
                loading = false;
            }, 1000);
        }
    });
}

// Export functions for use in other files
window.KnowledgeBaseJS = {
    filterArticles,
    showNotification,
    isValidEmail
};
