// Test Language Switching in BharathMedicare
// Copy and paste this into browser console to test language functionality

console.log('🧪 Testing Language Switching...');

// 1. Check current state
function checkCurrentState() {
    console.log('=== CURRENT STATE ===');
    console.log('Language selector exists:', !!document.getElementById('languageSelector'));
    console.log('I18n available:', typeof I18n !== 'undefined');
    console.log('APP_CONFIG available:', typeof APP_CONFIG !== 'undefined');
    console.log('TRANSLATIONS available:', typeof TRANSLATIONS !== 'undefined');
    
    if (typeof I18n !== 'undefined') {
        console.log('Current locale:', I18n.currentLocale);
        console.log('Available locales:', I18n.supportedLocales);
    }
    
    const selector = document.getElementById('languageSelector');
    if (selector) {
        console.log('Selector value:', selector.value);
        console.log('Selector options:', Array.from(selector.options).map(o => ({value: o.value, text: o.textContent})));
    }
    
    console.log('Saved language:', localStorage.getItem('bharath_medicare_lang'));
    console.log('Document language:', document.documentElement.lang);
}

// 2. Test language change
function testLanguageChange(targetLang = 'hi') {
    console.log(`\n=== TESTING LANGUAGE CHANGE TO ${targetLang.toUpperCase()} ===`);
    
    const selector = document.getElementById('languageSelector');
    if (!selector) {
        console.error('❌ Language selector not found');
        return false;
    }
    
    const beforeLang = selector.value;
    console.log('Before change:', beforeLang);
    
    // Change the selector value
    selector.value = targetLang;
    
    // Trigger change event
    const changeEvent = new Event('change', { bubbles: true });
    selector.dispatchEvent(changeEvent);
    
    // Check results after a short delay
    setTimeout(() => {
        console.log('After change:', selector.value);
        console.log('I18n locale:', typeof I18n !== 'undefined' ? I18n.currentLocale : 'I18n not available');
        console.log('Document lang:', document.documentElement.lang);
        console.log('Saved language:', localStorage.getItem('bharath_medicare_lang'));
        
        // Check if any text actually changed
        const sampleElements = document.querySelectorAll('[data-i18n], h1, h2, .sidebar-menu-link');
        console.log('Sample elements for translation check:', sampleElements.length);
        
        if (sampleElements.length > 0) {
            console.log('First few elements text:');
            Array.from(sampleElements).slice(0, 3).forEach((el, i) => {
                console.log(`  ${i + 1}. ${el.tagName}: "${el.textContent.trim()}"`);
            });
        }
        
        console.log('✅ Language change test completed');
    }, 500);
    
    return true;
}

// 3. Test all languages
function testAllLanguages() {
    console.log('\n=== TESTING ALL LANGUAGES ===');
    
    const languages = ['en', 'hi', 'te', 'kn', 'ta'];
    let currentIndex = 0;
    
    function testNext() {
        if (currentIndex >= languages.length) {
            console.log('🎉 All language tests completed');
            return;
        }
        
        const lang = languages[currentIndex];
        console.log(`\nTesting ${lang}...`);
        testLanguageChange(lang);
        
        currentIndex++;
        setTimeout(testNext, 2000); // Wait 2 seconds between tests
    }
    
    testNext();
}

// 4. Fix language selector if broken
function fixLanguageSelector() {
    console.log('\n=== FIXING LANGUAGE SELECTOR ===');
    
    // Remove existing selector if any
    const existing = document.getElementById('languageSelector');
    if (existing) {
        existing.parentElement.remove();
        console.log('Removed existing selector');
    }
    
    // Find container
    const container = document.querySelector('.dashboard-header div:last-child') ||
                     document.querySelector('.dashboard-header') ||
                     document.body;
    
    // Create new selector
    const selectorDiv = document.createElement('div');
    selectorDiv.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin: 0 12px;
        background: var(--bg-primary, white);
        padding: 8px;
        border-radius: 6px;
        border: 1px solid var(--border-color, #ddd);
    `;
    
    const icon = document.createElement('i');
    icon.className = 'fas fa-globe';
    icon.style.color = 'var(--text-secondary, #666)';
    
    const select = document.createElement('select');
    select.id = 'languageSelector';
    select.style.cssText = `
        padding: 4px 8px;
        border: none;
        background: transparent;
        color: var(--text-primary, #333);
        font-size: 0.9rem;
        cursor: pointer;
        outline: none;
    `;
    
    // Add options
    const languages = [
        { code: 'en', name: 'English' },
        { code: 'hi', name: 'हिंदी' },
        { code: 'te', name: 'తెలుగు' },
        { code: 'kn', name: 'ಕನ್ನಡ' },
        { code: 'ta', name: 'தமிழ்' }
    ];
    
    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.code;
        option.textContent = lang.name;
        select.appendChild(option);
    });
    
    // Set current language
    const currentLang = localStorage.getItem('bharath_medicare_lang') || 'en';
    select.value = currentLang;
    
    // Add change handler
    select.addEventListener('change', function(e) {
        const newLang = e.target.value;
        console.log('Language changing to:', newLang);
        
        // Save to localStorage
        localStorage.setItem('bharath_medicare_lang', newLang);
        document.documentElement.lang = newLang;
        
        // Update I18n if available
        if (typeof I18n !== 'undefined' && I18n.setLocale) {
            I18n.setLocale(newLang);
        }
        
        // Show notification
        const notification = document.createElement('div');
        notification.textContent = `✅ Language changed to ${e.target.selectedOptions[0].text}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #d4edda;
            color: #155724;
            padding: 12px 20px;
            border-radius: 6px;
            z-index: 9999;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    });
    
    // Assemble and add to page
    selectorDiv.appendChild(icon);
    selectorDiv.appendChild(select);
    container.appendChild(selectorDiv);
    
    console.log('✅ Language selector fixed and added to page');
    return select;
}

// 5. Main test function
function runLanguageTests() {
    console.log('🚀 Starting comprehensive language tests...');
    
    checkCurrentState();
    
    // Test if selector works
    const selector = document.getElementById('languageSelector');
    if (!selector) {
        console.log('⚠️ No language selector found, creating one...');
        fixLanguageSelector();
    }
    
    // Test a single language change
    console.log('\n🧪 Testing single language change...');
    testLanguageChange('hi');
    
    // Offer to test all languages
    console.log('\n💡 To test all languages, run: testAllLanguages()');
    console.log('💡 To fix selector if broken, run: fixLanguageSelector()');
    console.log('💡 To check current state, run: checkCurrentState()');
}

// Export functions to global scope for manual testing
window.checkCurrentState = checkCurrentState;
window.testLanguageChange = testLanguageChange;
window.testAllLanguages = testAllLanguages;
window.fixLanguageSelector = fixLanguageSelector;

// Run the tests
runLanguageTests();

console.log('🎯 Language testing script loaded!');
console.log('📝 Available commands:');
console.log('  - checkCurrentState() - Check current language state');
console.log('  - testLanguageChange("hi") - Test changing to Hindi');
console.log('  - testAllLanguages() - Test all 5 languages');
console.log('  - fixLanguageSelector() - Fix/recreate language selector');