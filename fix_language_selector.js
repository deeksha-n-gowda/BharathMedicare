// Fix for Language Selector in BharathMedicare
// Copy and paste this into browser console to fix language selection

console.log('🔧 Fixing Language Selector...');

// 1. Check if required objects exist
function checkDependencies() {
    const checks = {
        'APP_CONFIG': typeof APP_CONFIG !== 'undefined',
        'APP_CONFIG.SUPPORTED_LANGUAGES': typeof APP_CONFIG !== 'undefined' && APP_CONFIG.SUPPORTED_LANGUAGES,
        'I18n': typeof I18n !== 'undefined',
        'TRANSLATIONS': typeof TRANSLATIONS !== 'undefined'
    };
    
    console.log('Dependency Check:', checks);
    
    let allGood = true;
    for (const [name, exists] of Object.entries(checks)) {
        if (!exists) {
            console.error(`❌ Missing: ${name}`);
            allGood = false;
        } else {
            console.log(`✅ Found: ${name}`);
        }
    }
    
    return allGood;
}

// 2. Create working language selector
function createWorkingLanguageSelector() {
    // Remove existing selector if any
    const existing = document.getElementById('languageSelector');
    if (existing) {
        existing.parentElement.remove();
    }
    
    // Find container
    let container = document.querySelector('.dashboard-header div:last-child') ||
                   document.querySelector('.dashboard-header') ||
                   document.querySelector('.sidebar-header') ||
                   document.querySelector('header') ||
                   document.body;
    
    // Create selector container
    const selectorContainer = document.createElement('div');
    selectorContainer.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin: 0 12px;
        background: var(--bg-primary, white);
        padding: 8px;
        border-radius: 6px;
        border: 1px solid var(--border-color, #ddd);
    `;
    
    // Create icon
    const icon = document.createElement('i');
    icon.className = 'fas fa-globe';
    icon.style.color = 'var(--text-secondary, #666)';
    
    // Create select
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
    
    // Add change event
    select.addEventListener('change', function(e) {
        const newLang = e.target.value;
        console.log('Language changing to:', newLang);
        
        // Save to localStorage
        localStorage.setItem('bharath_medicare_lang', newLang);
        
        // Update I18n if available
        if (typeof I18n !== 'undefined' && I18n.setLocale) {
            I18n.setLocale(newLang);
        }
        
        // Update page language
        document.documentElement.lang = newLang;
        
        // Translate page elements
        translatePageElements(newLang);
        
        // Show success message
        showLanguageChangeSuccess(newLang);
    });
    
    // Assemble
    selectorContainer.appendChild(icon);
    selectorContainer.appendChild(select);
    
    // Insert into container
    if (container.classList.contains('dashboard-header')) {
        const rightDiv = container.querySelector('div:last-child');
        if (rightDiv) {
            rightDiv.appendChild(selectorContainer);
        } else {
            container.appendChild(selectorContainer);
        }
    } else {
        container.appendChild(selectorContainer);
    }
    
    console.log('✅ Language selector created');
    return select;
}

// 3. Simple translation function
function translatePageElements(locale) {
    console.log('Translating page to:', locale);
    
    // Simple translations
    const simpleTranslations = {
        en: {
            'Welcome Back': 'Welcome Back',
            'Dashboard': 'Dashboard',
            'Profile': 'Profile',
            'Records': 'Records',
            'Logout': 'Logout',
            'Digital Health Card': 'Digital Health Card',
            'My Records': 'My Records',
            'Upload Record': 'Upload Record',
            'Appointments': 'Appointments'
        },
        hi: {
            'Welcome Back': 'वापसी पर स्वागत है',
            'Dashboard': 'डैशबोर्ड',
            'Profile': 'प्रोफ़ाइल',
            'Records': 'रिकॉर्ड',
            'Logout': 'लॉगआउट',
            'Digital Health Card': 'डिजिटल स्वास्थ्य कार्ड',
            'My Records': 'मेरे रिकॉर्ड',
            'Upload Record': 'रिकॉर्ड अपलोड करें',
            'Appointments': 'अपॉइंटमेंट'
        },
        te: {
            'Welcome Back': 'తిరిగి స్వాగతం',
            'Dashboard': 'డాష్‌బోర్డ్',
            'Profile': 'ప్రొఫైల్',
            'Records': 'రికార్డులు',
            'Logout': 'లాగ్అవుట్',
            'Digital Health Card': 'డిజిటల్ హెల్త్ కార్డ్',
            'My Records': 'నా రికార్డులు',
            'Upload Record': 'రికార్డ్ అప్‌లోడ్ చేయండి',
            'Appointments': 'అపాయింట్‌మెంట్లు'
        },
        kn: {
            'Welcome Back': 'ಮರಳಿ ಸ್ವಾಗತ',
            'Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
            'Profile': 'ಪ್ರೊಫೈಲ್',
            'Records': 'ದಾಖಲೆಗಳು',
            'Logout': 'ಲಾಗ್‌ಔಟ್',
            'Digital Health Card': 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್',
            'My Records': 'ನನ್ನ ದಾಖಲೆಗಳು',
            'Upload Record': 'ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
            'Appointments': 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು'
        },
        ta: {
            'Welcome Back': 'மீண்டும் வரவேற்கிறோம்',
            'Dashboard': 'டாஷ்போர்டு',
            'Profile': 'சுயவிவரம்',
            'Records': 'பதிவுகள்',
            'Logout': 'வெளியேறு',
            'Digital Health Card': 'டிஜிட்டல் சுகாதார அட்டை',
            'My Records': 'என் பதிவுகள்',
            'Upload Record': 'பதிவு பதிவேற்றம்',
            'Appointments': 'சந்திப்புகள்'
        }
    };
    
    const translations = simpleTranslations[locale] || simpleTranslations.en;
    
    // Translate common elements
    document.querySelectorAll('h1, h2, h3, .sidebar-menu-link, button').forEach(element => {
        const text = element.textContent.trim();
        if (translations[text]) {
            element.textContent = element.textContent.replace(text, translations[text]);
        }
    });
    
    // Translate data-i18n elements if I18n is available
    if (typeof I18n !== 'undefined' && I18n.translatePage) {
        I18n.translatePage();
    }
}

// 4. Show success message
function showLanguageChangeSuccess(locale) {
    const messages = {
        en: 'Language changed to English',
        hi: 'भाषा हिंदी में बदली गई',
        te: 'భాష తెలుగులోకి మార్చబడింది',
        kn: 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ',
        ta: 'மொழி தமிழுக்கு மாற்றப்பட்டது'
    };
    
    const message = messages[locale] || messages.en;
    
    // Create notification
    const notification = document.createElement('div');
    notification.textContent = '✅ ' + message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4edda;
        color: #155724;
        padding: 12px 20px;
        border-radius: 6px;
        border: 1px solid #c3e6cb;
        z-index: 9999;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 5. Main fix function
function fixLanguageSelector() {
    console.log('🚀 Starting language selector fix...');
    
    // Check dependencies
    if (!checkDependencies()) {
        console.warn('⚠️ Some dependencies missing, creating basic selector anyway');
    }
    
    // Create working selector
    const selector = createWorkingLanguageSelector();
    
    // Test the selector
    console.log('🧪 Testing language selector...');
    const currentLang = selector.value;
    console.log('Current language:', currentLang);
    
    // Apply current language
    translatePageElements(currentLang);
    
    console.log('✅ Language selector fix complete!');
    console.log('📝 Instructions:');
    console.log('1. Look for the language selector (globe icon + dropdown) in the top-right area');
    console.log('2. Click the dropdown to select a different language');
    console.log('3. The page should translate and show a success message');
    
    return selector;
}

// Run the fix
fixLanguageSelector();

// Add manual test function
window.testLanguageChange = function(locale) {
    const selector = document.getElementById('languageSelector');
    if (selector) {
        selector.value = locale;
        selector.dispatchEvent(new Event('change'));
    } else {
        console.error('Language selector not found');
    }
};

console.log('🎯 Language selector fix applied!');
console.log('💡 To test manually, run: testLanguageChange("hi") or testLanguageChange("te")');