class SPARouter {
    constructor() {
        this.currentPage = 'home';
        this.cache = {}; // Cache loaded pages
        this.contentElement = document.getElementById('content');
        this.initNavigation();
        this.loadPage('home'); // Load initial page
    }
    initNavigation() {
        // Add click listeners to navigation links
        document.querySelectorAll('.nav-link, .nav-logo').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.getAttribute('data-page');
                this.loadPage(page);
                this.updateNavigation(page);
            });
        });
    }

    async loadPage(pageName) {
        try {
            let content;
            // Check if page is cached
            if (this.cache[pageName]) {
                content = this.cache[pageName];
            } else {
                // Fetch page content
                const fileName = pageName === 'home' ? 'home.html' : `${pageName}.html`;
                const response = await fetch(fileName);
                if (!response.ok) {
                    throw new Error(`Failed to load ${fileName}`);
                }
                content = await response.text();
                // Cache the content
                this.cache[pageName] = content;
            }
            // Update content
            this.contentElement.innerHTML = content;
            this.currentPage = pageName;
            // Update page title
            document.title = `SPA - ${pageName.charAt(0).toUpperCase() + pageName.slice(1)}`;
            // Update URL without reload
            history.pushState({ page: pageName }, '', `#${pageName}`);
        } catch (error) {
            this.contentElement.innerHTML = `
                <div class="error">
                    <h2>Error loading page</h2>
                    <p>${error.message}</p>
                </div>
            `;
        } finally {

        }
    }
    updateNavigation(activePage) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === activePage) {
                link.classList.add('active');
            }
        });
    }
}

// Handle browser back/forward buttons
window.addEventListener('popstate', (e) => {
    const page = e.state ? e.state.page : 'index';
    spa.loadPage(page);
    spa.updateNavigation(page);
});

// Initialize SPA when page loads
let spa;
document.addEventListener('DOMContentLoaded', () => {
    spa = new SPARouter();
});