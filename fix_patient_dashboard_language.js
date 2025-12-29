// Direct fix for patient dashboard language selector
// Copy and paste this into browser console on patient dashboard

console.log('🔧 Applying direct language selector fix...');

// 1. Remove any existing broken selector
const existingSelector = document.getElementById('languageSelector');
if (existingSelector) {
    existingSelector.parentElement.remove();
    console.log('Removed existing selector');
}

// 2. Create working language selector
function createWorkingSelector() {
    // Find the dashboard header right side
    const dashboardHeader = document.querySelector('.dashboard-header');
    if (!dashboardHeader) {
        console.error('Dashboard header not found');
        return;
    }
    
    // Find or create right side container
    let rightSide = dashboardHeader.querySelector('div:last-child');
    if (!rightSide) {
        rightSide = document.createElement('div');
        rightSide.style.cssText = 'display: flex; align-items: center; gap: 10px;';
        dashboardHeader.appendChild(rightSide);
    }
    
    // Create language selector container
    const container = document.createElement('div');
    container.style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--bg-primary, white);
        border: 1px solid var(--border-color, #ddd);
        border-radius: 6px;
        padding: 6px 12px;
        margin-right: 10px;
    `;
    
    // Create globe icon
    const icon = document.createElement('i');
    icon.className = 'fas fa-globe';
    icon.style.cssText = 'color: var(--text-secondary, #666); font-size: 14px;';
    
    // Create select element
    const select = document.createElement('select');
    select.id = 'languageSelector';
    select.style.cssText = `
        border: none;
        background: transparent;
        color: var(--text-primary, #333);
        font-size: 14px;
        cursor: pointer;
        outline: none;
        font-family: inherit;
    `;
    
    // Add language options
    const languages = [
        { code: 'en', name: 'English', native: 'English' },
        { code: 'hi', name: 'Hindi', native: 'हिंदी' },
        { code: 'te', name: 'Telugu', native: 'తెలుగు' },
        { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
        { code: 'ta', name: 'Tamil', native: 'தமிழ்' }
    ];
    
    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.code;
        option.textContent = lang.native;
        option.title = lang.name;
        select.appendChild(option);
    });
    
    // Set current language
    const currentLang = localStorage.getItem('bharath_medicare_lang') || 'en';
    select.value = currentLang;
    
    // Add change event listener
    select.addEventListener('change', function(e) {
        const newLang = e.target.value;
        const langName = languages.find(l => l.code === newLang)?.native || newLang;
        
        console.log(`Language changing to: ${newLang} (${langName})`);
        
        // Save to localStorage
        localStorage.setItem('bharath_medicare_lang', newLang);
        
        // Update document language
        document.documentElement.lang = newLang;
        
        // Apply translations
        applyTranslations(newLang);
        
        // Show success notification
        showLanguageNotification(`Language changed to ${langName}`, 'success');
    });
    
    // Assemble the selector
    container.appendChild(icon);
    container.appendChild(select);
    
    // Insert before theme toggle if it exists
    const themeToggle = rightSide.querySelector('#themeToggle');
    if (themeToggle) {
        rightSide.insertBefore(container, themeToggle);
    } else {
        rightSide.appendChild(container);
    }
    
    console.log('✅ Language selector created and added to dashboard');
    return select;
}

// 3. Apply translations function
function applyTranslations(locale) {
    console.log(`Applying translations for: ${locale}`);
    
    // Simple translation mappings for common elements
    const translations = {
        en: {
            'Welcome Back': 'Welcome Back',
            'Dashboard': 'Dashboard',
            'Digital Health Card': 'Digital Health Card',
            'My Records': 'My Records',
            'Upload Record': 'Upload Record',
            'Appointments': 'Appointments',
            'Profile': 'Profile',
            'Logout': 'Logout',
            'Your health records at a glance': 'Your health records at a glance',
            'Total Records': 'Total Records',
            'Authorized Doctors': 'Authorized Doctors',
            'Upload New Record': 'Upload New Record',
            'View Health Card': 'View Health Card'
        },
        hi: {
            'Welcome Back': 'वापसी पर स्वागत है',
            'Dashboard': 'डैशबोर्ड',
            'Digital Health Card': 'डिजिटल स्वास्थ्य कार्ड',
            'My Records': 'मेरे रिकॉर्ड',
            'Upload Record': 'रिकॉर्ड अपलोड करें',
            'Appointments': 'अपॉइंटमेंट',
            'Profile': 'प्रोफ़ाइल',
            'Logout': 'लॉगआउट',
            'Your health records at a glance': 'एक नज़र में आपके स्वास्थ्य रिकॉर्ड',
            'Total Records': 'कुल रिकॉर्ड',
            'Authorized Doctors': 'अधिकृत डॉक्टर',
            'Upload New Record': 'नया रिकॉर्ड अपलोड करें',
            'View Health Card': 'स्वास्थ्य कार्ड देखें'
        },
        te: {
            'Welcome Back': 'తిరిగి స్వాగతం',
            'Dashboard': 'డాష్‌బోర్డ్',
            'Digital Health Card': 'డిజిటల్ హెల్త్ కార్డ్',
            'My Records': 'నా రికార్డులు',
            'Upload Record': 'రికార్డ్ అప్‌లోడ్ చేయండి',
            'Appointments': 'అపాయింట్‌మెంట్లు',
            'Profile': 'ప్రొఫైల్',
            'Logout': 'లాగ్అవుట్',
            'Your health records at a glance': 'మీ ఆరోగ్య రికార్డులు ఒక చూపులో',
            'Total Records': 'మొత్తం రికార్డులు',
            'Authorized Doctors': 'అధికృత వైద్యులు',
            'Upload New Record': 'కొత్త రికార్డ్ అప్‌లోడ్ చేయండి',
            'View Health Card': 'హెల్త్ కార్డ్ చూడండి'
        },
        kn: {
            'Welcome Back': 'ಮರಳಿ ಸ್ವಾಗತ',
            'Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
            'Digital Health Card': 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್',
            'My Records': 'ನನ್ನ ದಾಖಲೆಗಳು',
            'Upload Record': 'ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
            'Appointments': 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು',
            'Profile': 'ಪ್ರೊಫೈಲ್',
            'Logout': 'ಲಾಗ್‌ಔಟ್',
            'Your health records at a glance': 'ನಿಮ್ಮ ಆರೋಗ್ಯ ದಾಖಲೆಗಳು ಒಂದು ನೋಟದಲ್ಲಿ',
            'Total Records': 'ಒಟ್ಟು ದಾಖಲೆಗಳು',
            'Authorized Doctors': 'ಅಧಿಕೃತ ವೈದ್ಯರು',
            'Upload New Record': 'ಹೊಸ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
            'View Health Card': 'ಆರೋಗ್ಯ ಕಾರ್ಡ್ ವೀಕ್ಷಿಸಿ'
        },
        ta: {
            'Welcome Back': 'மீண்டும் வரவேற்கிறோம்',
            'Dashboard': 'டாஷ்போர்டு',
            'Digital Health Card': 'டிஜிட்டல் சுகாதார அட்டை',
            'My Records': 'என் பதிவுகள்',
            'Upload Record': 'பதிவு பதிவேற்றம்',
            'Appointments': 'சந்திப்புகள்',
            'Profile': 'சுயவிவரம்',
            'Logout': 'வெளியேறு',
            'Your health records at a glance': 'உங்கள் சுகாதார பதிவுகள் ஒரு பார்வையில்',
            'Total Records': 'மொத்த பதிவுகள்',
            'Authorized Doctors': 'அங்கீகரிக்கப்பட்ட மருத்துவர்கள்',
            'Upload New Record': 'புதிய பதிவு பதிவேற்றம்',
            'View Health Card': 'சுகாதார அட்டையைப் பார்க்கவும்'
        }
    };
    
    const langTranslations = translations[locale] || translations.en;
    let translatedCount = 0;
    
    // Translate common text elements
    document.querySelectorAll('h1, h2, h3, p, span, a, button').forEach(element => {
        const text = element.textContent.trim();
        if (langTranslations[text] && langTranslations[text] !== text) {
            element.textContent = langTranslations[text];
            translatedCount++;
        }
    });
    
    // Translate sidebar menu items
    document.querySelectorAll('.sidebar-menu-link').forEach(link => {
        const text = link.textContent.trim();
        // Remove icon and get just the text
        const textOnly = text.replace(/^\s*[\w\s]*\s+/, '').trim();
        if (langTranslations[textOnly]) {
            // Keep the icon, replace the text
            const icon = link.querySelector('i');
            if (icon) {
                link.innerHTML = icon.outerHTML + ' ' + langTranslations[textOnly];
            } else {
                link.textContent = langTranslations[textOnly];
            }
            translatedCount++;
        }
    });
    
    // Update data-i18n elements if I18n is available
    if (typeof I18n !== 'undefined' && I18n.translatePage) {
        I18n.currentLocale = locale;
        I18n.translatePage();
    }
    
    console.log(`✅ Applied ${translatedCount} translations for ${locale}`);
}

// 4. Show notification function
function showLanguageNotification(message, type = 'success') {
    const colors = {
        success: { bg: '#d4edda', color: '#155724', border: '#c3e6cb' },
        error: { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb' },
        info: { bg: '#d1ecf1', color: '#0c5460', border: '#bee5eb' }
    };
    
    const style = colors[type] || colors.info;
    
    const notification = document.createElement('div');
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${style.bg};
        color: ${style.color};
        border: 1px solid ${style.border};
        padding: 12px 20px;
        border-radius: 6px;
        z-index: 9999;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 250px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// 5. Apply the fix
try {
    const selector = createWorkingSelector();
    
    if (selector) {
        // Apply current language
        const currentLang = selector.value;
        applyTranslations(currentLang);
        
        console.log('✅ Language selector fix applied successfully!');
        showLanguageNotification('Language selector is now working!', 'success');
        
        // Test function
        window.testLanguageChange = function(lang) {
            const selector = document.getElementById('languageSelector');
            if (selector) {
                selector.value = lang;
                selector.dispatchEvent(new Event('change'));
            }
        };
        
        console.log('💡 Test the language selector by:');
        console.log('1. Clicking the dropdown next to the theme toggle');
        console.log('2. Selecting a different language');
        console.log('3. Or run: testLanguageChange("hi") for Hindi');
        
    } else {
        console.error('❌ Failed to create language selector');
        showLanguageNotification('Failed to create language selector', 'error');
    }
    
} catch (error) {
    console.error('❌ Error applying language selector fix:', error);
    showLanguageNotification('Error applying language fix: ' + error.message, 'error');
}

console.log('🎯 Language selector fix completed!');