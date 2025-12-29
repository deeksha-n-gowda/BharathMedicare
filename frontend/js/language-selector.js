// language-selector.js - Language selector component

/**
 * Create and inject language selector into navbar
 */
function createLanguageSelector() {
    // Check if selector already exists
    if (document.getElementById('languageSelector')) {
        return;
    }
    
    // Find suitable container based on page type
    let container = null;
    
    // Try different containers in order of preference
    const containers = [
        '.navbar-nav',           // Landing page navbar
        '.dashboard-header',     // Dashboard pages
        '.sidebar-header',       // Sidebar in dashboards
        '.form-header',          // Auth pages
        'header',                // Generic header
        'nav'                    // Generic nav
    ];
    
    for (const selector of containers) {
        container = document.querySelector(selector);
        if (container) {
            console.log('Language selector container found:', selector);
            break;
        }
    }
    
    if (!container) {
        console.warn('No suitable container found for language selector');
        // Create a fallback container
        container = document.createElement('div');
        container.style.cssText = 'position: fixed; top: 20px; right: 80px; z-index: 1000;';
        document.body.appendChild(container);
    }
    
    // Create selector container
    const selectorContainer = document.createElement('div');
    selectorContainer.className = 'language-selector-container';
    selectorContainer.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin: 0 12px;
    `;
    
    // Create icon
    const icon = document.createElement('i');
    icon.className = 'fas fa-globe';
    icon.style.color = 'var(--text-secondary)';
    
    // Create select element
    const select = document.createElement('select');
    select.id = 'languageSelector';
    select.className = 'language-selector';
    select.style.cssText = `
        padding: 6px 12px;
        border: 1px solid var(--border-color);
        border-radius: 6px;
        background: var(--bg-primary);
        color: var(--text-primary);
        font-size: 0.9rem;
        cursor: pointer;
        outline: none;
        transition: all 0.3s ease;
    `;
    
    // Check if required objects exist
    if (typeof APP_CONFIG === 'undefined' || !APP_CONFIG.SUPPORTED_LANGUAGES) {
        console.error('APP_CONFIG.SUPPORTED_LANGUAGES not found');
        return;
    }
    
    if (typeof I18n === 'undefined') {
        console.error('I18n object not found');
        return;
    }
    
    // Add options
    APP_CONFIG.SUPPORTED_LANGUAGES.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.code;
        option.textContent = lang.nativeName;
        select.appendChild(option);
    });
    
    // Set current language
    select.value = I18n.currentLocale || 'en';
    
    // Add change event
    select.addEventListener('change', (e) => {
        const newLocale = e.target.value;
        console.log('Language changed to:', newLocale);
        
        if (I18n && typeof I18n.setLocale === 'function') {
            I18n.setLocale(newLocale);
            
            // Show success message
            if (typeof showSuccess === 'function') {
                showSuccess('Language changed successfully');
            } else {
                console.log('Language changed successfully');
            }
        } else {
            console.error('I18n.setLocale function not available');
        }
    });
    
    // Assemble and inject
    selectorContainer.appendChild(icon);
    selectorContainer.appendChild(select);
    
    // Insert based on container type
    const themeToggle = document.querySelector('#themeToggle');
    
    if (container.classList.contains('dashboard-header')) {
        // For dashboard header, add to the right side with theme toggle
        const rightSide = container.querySelector('div:last-child') || container;
        if (themeToggle && themeToggle.parentNode === rightSide) {
            rightSide.insertBefore(selectorContainer, themeToggle);
        } else {
            rightSide.appendChild(selectorContainer);
        }
    } else if (themeToggle && container.contains(themeToggle)) {
        // Insert before theme toggle if it's in the same container
        container.insertBefore(selectorContainer, themeToggle);
    } else {
        // Default: append to container
        container.appendChild(selectorContainer);
    }
    
    console.log('Language selector created successfully');
}

// Auto-create selector when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createLanguageSelector);
} else {
    createLanguageSelector();
}

// Recreate selector when language changes (for dynamic content)
window.addEventListener('languageChanged', () => {
    // Update any dynamic content that needs refresh
    console.log('Language changed to:', I18n.currentLocale);
});
