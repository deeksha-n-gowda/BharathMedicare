// Force translate content - comprehensive fix
// Copy and paste this into browser console

console.log('🔧 Force translating page content...');

// 1. Check current language
const currentLang = localStorage.getItem('bharath_medicare_lang') || 'en';
console.log('Current language:', currentLang);

// 2. Comprehensive translation mappings
const translations = {
    en: {
        // Main content
        'Welcome Back, Deepak S!': 'Welcome Back, Deepak S!',
        'Your health records at a glance': 'Your health records at a glance',
        'Dashboard': 'Dashboard',
        'Digital Health Card': 'Digital Health Card',
        'My Records': 'My Records',
        'Upload Record': 'Upload Record',
        'Appointments': 'Appointments',
        'Profile': 'Profile',
        'Logout': 'Logout',
        'Total Records': 'Total Records',
        'Authorized Doctors': 'Authorized Doctors',
        'Upload New Record': 'Upload New Record',
        'View Health Card': 'View Health Card',
        'Recent Records': 'Recent Records',
        'View': 'View',
        'Download': 'Download'
    },
    hi: {
        // Main content in Hindi
        'Welcome Back, Deepak S!': 'वापसी पर स्वागत है, दीपक एस!',
        'Your health records at a glance': 'एक नज़र में आपके स्वास्थ्य रिकॉर्ड',
        'Dashboard': 'डैशबोर्ड',
        'Digital Health Card': 'डिजिटल स्वास्थ्य कार्ड',
        'My Records': 'मेरे रिकॉर्ड',
        'Upload Record': 'रिकॉर्ड अपलोड करें',
        'Appointments': 'अपॉइंटमेंट',
        'Profile': 'प्रोफ़ाइल',
        'Logout': 'लॉगआउट',
        'Total Records': 'कुल रिकॉर्ड',
        'Authorized Doctors': 'अधिकृत डॉक्टर',
        'Upload New Record': 'नया रिकॉर्ड अपलोड करें',
        'View Health Card': 'स्वास्थ्य कार्ड देखें',
        'Recent Records': 'हाल के रिकॉर्ड',
        'View': 'देखें',
        'Download': 'डाउनलोड'
    },
    te: {
        // Main content in Telugu
        'Welcome Back, Deepak S!': 'తిరిగి స్వాగతం, దీపక్ ఎస్!',
        'Your health records at a glance': 'మీ ఆరోగ్య రికార్డులు ఒక చూపులో',
        'Dashboard': 'డాష్‌బోర్డ్',
        'Digital Health Card': 'డిజిటల్ హెల్త్ కార్డ్',
        'My Records': 'నా రికార్డులు',
        'Upload Record': 'రికార్డ్ అప్‌లోడ్ చేయండి',
        'Appointments': 'అపాయింట్‌మెంట్లు',
        'Profile': 'ప్రొఫైల్',
        'Logout': 'లాగ్అవుట్',
        'Total Records': 'మొత్తం రికార్డులు',
        'Authorized Doctors': 'అధికృత వైద్యులు',
        'Upload New Record': 'కొత్త రికార్డ్ అప్‌లోడ్ చేయండి',
        'View Health Card': 'హెల్త్ కార్డ్ చూడండి',
        'Recent Records': 'ఇటీవలి రికార్డులు',
        'View': 'చూడండి',
        'Download': 'డౌన్‌లోడ్'
    },
    kn: {
        // Main content in Kannada
        'Welcome Back, Deepak S!': 'ಮರಳಿ ಸ್ವಾಗತ, ದೀಪಕ್ ಎಸ್!',
        'Your health records at a glance': 'ನಿಮ್ಮ ಆರೋಗ್ಯ ದಾಖಲೆಗಳು ಒಂದು ನೋಟದಲ್ಲಿ',
        'Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        'Digital Health Card': 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್',
        'My Records': 'ನನ್ನ ದಾಖಲೆಗಳು',
        'Upload Record': 'ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        'Appointments': 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು',
        'Profile': 'ಪ್ರೊಫೈಲ್',
        'Logout': 'ಲಾಗ್‌ಔಟ್',
        'Total Records': 'ಒಟ್ಟು ದಾಖಲೆಗಳು',
        'Authorized Doctors': 'ಅಧಿಕೃತ ವೈದ್ಯರು',
        'Upload New Record': 'ಹೊಸ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        'View Health Card': 'ಆರೋಗ್ಯ ಕಾರ್ಡ್ ವೀಕ್ಷಿಸಿ',
        'Recent Records': 'ಇತ್ತೀಚಿನ ದಾಖಲೆಗಳು',
        'View': 'ವೀಕ್ಷಿಸಿ',
        'Download': 'ಡೌನ್‌ಲೋಡ್'
    },
    ta: {
        // Main content in Tamil
        'Welcome Back, Deepak S!': 'மீண்டும் வரவேற்கிறோம், தீபக் எஸ்!',
        'Your health records at a glance': 'உங்கள் சுகாதார பதிவுகள் ஒரு பார்வையில்',
        'Dashboard': 'டாஷ்போர்டு',
        'Digital Health Card': 'டிஜிட்டல் சுகாதார அட்டை',
        'My Records': 'என் பதிவுகள்',
        'Upload Record': 'பதிவு பதிவேற்றம்',
        'Appointments': 'சந்திப்புகள்',
        'Profile': 'சுயவிவரம்',
        'Logout': 'வெளியேறு',
        'Total Records': 'மொத்த பதிவுகள்',
        'Authorized Doctors': 'அங்கீகரிக்கப்பட்ட மருத்துவர்கள்',
        'Upload New Record': 'புதிய பதிவு பதிவேற்றம்',
        'View Health Card': 'சுகாதார அட்டையைப் பார்க்கவும்',
        'Recent Records': 'சமீபத்திய பதிவுகள்',
        'View': 'பார்க்கவும்',
        'Download': 'பதிவிறக்கம்'
    }
};

// 3. Force translate all visible text
function forceTranslateContent(targetLang) {
    console.log(`🔄 Force translating to: ${targetLang}`);
    
    const langTranslations = translations[targetLang] || translations.en;
    let translatedCount = 0;
    
    // Translate specific elements by their content
    const elementsToTranslate = [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'p', 'span', 'div', 'a', 'button',
        '.sidebar-menu-link'
    ];
    
    elementsToTranslate.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            // Skip if element has children (to avoid breaking structure)
            if (element.children.length > 0) {
                // Check if it's a simple structure we can handle
                if (element.children.length === 1 && element.children[0].tagName === 'I') {
                    // Element with just an icon - translate the text part
                    const textContent = element.textContent.trim();
                    if (langTranslations[textContent]) {
                        const icon = element.children[0].outerHTML;
                        element.innerHTML = icon + ' ' + langTranslations[textContent];
                        translatedCount++;
                    }
                }
                return;
            }
            
            const text = element.textContent.trim();
            
            // Direct translation
            if (langTranslations[text]) {
                element.textContent = langTranslations[text];
                translatedCount++;
                console.log(`Translated: "${text}" → "${langTranslations[text]}"`);
            }
            
            // Partial translation for text with dynamic content
            Object.keys(langTranslations).forEach(key => {
                if (text.includes(key) && key !== text) {
                    const newText = text.replace(key, langTranslations[key]);
                    if (newText !== text) {
                        element.textContent = newText;
                        translatedCount++;
                        console.log(`Partial translation: "${text}" → "${newText}"`);
                    }
                }
            });
        });
    });
    
    // Special handling for specific elements
    
    // Translate the main welcome message
    const welcomeElement = document.querySelector('h1');
    if (welcomeElement && welcomeElement.textContent.includes('Welcome Back')) {
        const name = welcomeElement.textContent.match(/Welcome Back, (.+?)!/)?.[1] || 'User';
        const welcomeTranslations = {
            en: `Welcome Back, ${name}!`,
            hi: `वापसी पर स्वागत है, ${name}!`,
            te: `తిరిగి స్వాగతం, ${name}!`,
            kn: `ಮರಳಿ ಸ್ವಾಗತ, ${name}!`,
            ta: `மீண்டும் வரவேற்கிறோம், ${name}!`
        };
        if (welcomeTranslations[targetLang]) {
            welcomeElement.textContent = welcomeTranslations[targetLang];
            translatedCount++;
        }
    }
    
    // Translate sidebar menu items (handle icons)
    document.querySelectorAll('.sidebar-menu-link').forEach(link => {
        const icon = link.querySelector('i');
        const textNode = Array.from(link.childNodes).find(node => 
            node.nodeType === Node.TEXT_NODE && node.textContent.trim()
        );
        
        if (textNode) {
            const text = textNode.textContent.trim();
            if (langTranslations[text]) {
                textNode.textContent = ' ' + langTranslations[text];
                translatedCount++;
            }
        }
    });
    
    console.log(`✅ Translated ${translatedCount} elements to ${targetLang}`);
    return translatedCount;
}

// 4. Update language selector to use force translation
function updateLanguageSelector() {
    const selector = document.getElementById('languageSelector');
    if (!selector) {
        console.log('No language selector found');
        return;
    }
    
    // Remove existing event listeners by cloning
    const newSelector = selector.cloneNode(true);
    selector.parentNode.replaceChild(newSelector, selector);
    
    // Add new event listener with force translation
    newSelector.addEventListener('change', function(e) {
        const newLang = e.target.value;
        const langNames = {
            'en': 'English',
            'hi': 'हिंदी (Hindi)',
            'te': 'తెలుగు (Telugu)',
            'kn': 'ಕನ್ನಡ (Kannada)',
            'ta': 'தமிழ் (Tamil)'
        };
        
        console.log(`🌐 Language selector changed to: ${newLang}`);
        
        // Save to localStorage
        localStorage.setItem('bharath_medicare_lang', newLang);
        
        // Update document language
        document.documentElement.lang = newLang;
        
        // Force translate content
        const translatedCount = forceTranslateContent(newLang);
        
        // Show notification
        showNotification(`✅ Language changed to ${langNames[newLang]}. Translated ${translatedCount} elements.`);
    });
    
    console.log('✅ Updated language selector with force translation');
}

// 5. Show notification
function showNotification(message) {
    // Remove existing notifications
    document.querySelectorAll('.language-notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = 'language-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 9999;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// 6. Apply the fix
try {
    console.log('🚀 Applying comprehensive translation fix...');
    
    // Update the language selector
    updateLanguageSelector();
    
    // Force translate to current language
    const translatedCount = forceTranslateContent(currentLang);
    
    // Add manual test functions
    window.forceTranslate = forceTranslateContent;
    window.testLanguage = function(lang) {
        const selector = document.getElementById('languageSelector');
        if (selector) {
            selector.value = lang;
            selector.dispatchEvent(new Event('change'));
        } else {
            forceTranslateContent(lang);
        }
    };
    
    console.log('✅ Translation fix applied successfully!');
    showNotification(`🎯 Translation system fixed! Currently showing ${currentLang.toUpperCase()}. Try changing languages now.`);
    
    console.log('💡 Test commands:');
    console.log('  testLanguage("hi") - Switch to Hindi');
    console.log('  testLanguage("te") - Switch to Telugu');
    console.log('  testLanguage("en") - Switch to English');
    console.log('  forceTranslate("hi") - Force translate to Hindi');
    
} catch (error) {
    console.error('❌ Error applying translation fix:', error);
    showNotification('❌ Error applying translation fix: ' + error.message);
}

console.log('🎯 Force translation fix completed!');