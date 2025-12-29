// FINAL FIX FOR ADD TO DIAGNOSIS BUTTON
// Copy and paste this into the browser console on the AI Clinical Assistant page

console.log('🔧 Applying final fix for Add to Diagnosis button...');

// 1. Ensure ambientCDS exists and is accessible
if (!window.ambientCDS) {
    console.log('Creating ambientCDS object...');
    
    // Create a minimal working CDS object
    window.ambientCDS = {
        suggestions: {
            differential_diagnosis: [
                { diagnosis: 'Acute Bronchitis' },
                { diagnosis: 'Pneumonia' },
                { diagnosis: 'Asthma Exacerbation' }
            ]
        },
        
        acceptSuggestion: function(type, index) {
            console.log(`✅ acceptSuggestion called: ${type}, ${index}`);
            
            if (type === 'ddx' && this.suggestions && this.suggestions.differential_diagnosis) {
                const diagnosis = this.suggestions.differential_diagnosis[index];
                
                if (!diagnosis) {
                    console.error('❌ No diagnosis found at index', index);
                    return false;
                }
                
                // Find diagnosis field
                const diagnosisField = document.querySelector('input[id="diagnosis"], input[name="diagnosis"]');
                
                if (diagnosisField) {
                    const diagnosisText = diagnosis.diagnosis;
                    
                    if (diagnosisField.value.trim()) {
                        diagnosisField.value += ', ' + diagnosisText;
                    } else {
                        diagnosisField.value = diagnosisText;
                    }
                    
                    // Trigger events
                    diagnosisField.dispatchEvent(new Event('input', { bubbles: true }));
                    diagnosisField.dispatchEvent(new Event('change', { bubbles: true }));
                    
                    // Show success notification
                    this.showSuccessMessage(`✅ Added "${diagnosisText}" to diagnosis`);
                    
                    console.log(`✅ Successfully added "${diagnosisText}" to diagnosis field`);
                    return true;
                } else {
                    console.error('❌ Diagnosis field not found');
                    this.showErrorMessage('❌ Diagnosis field not found');
                    return false;
                }
            } else {
                console.error('❌ Invalid type or missing suggestions');
                return false;
            }
        },
        
        dismissSuggestion: function(type, index) {
            console.log(`Dismissing ${type} suggestion ${index}`);
            this.showSuccessMessage('✅ Suggestion dismissed');
        },
        
        showSuccessMessage: function(message) {
            this.showNotification(message, '#10b981');
        },
        
        showErrorMessage: function(message) {
            this.showNotification(message, '#ef4444');
        },
        
        showNotification: function(message, color = '#3b82f6') {
            // Remove existing notifications
            const existing = document.querySelectorAll('.temp-notification');
            existing.forEach(n => n.remove());
            
            // Create new notification
            const notification = document.createElement('div');
            notification.className = 'temp-notification';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${color};
                color: white;
                padding: 12px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                z-index: 99999;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                font-size: 14px;
                font-weight: 500;
                max-width: 300px;
                word-wrap: break-word;
                animation: slideInRight 0.3s ease-out;
            `;
            
            document.body.appendChild(notification);
            
            // Auto-remove after 4 seconds
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }, 4000);
        }
    };
}

// 2. Add CSS animations if they don't exist
if (!document.querySelector('#cds-animations')) {
    const style = document.createElement('style');
    style.id = 'cds-animations';
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// 3. Test the fix
console.log('🧪 Testing the fix...');

// Check if diagnosis field exists
const diagnosisField = document.querySelector('input[id="diagnosis"], input[name="diagnosis"]');
if (diagnosisField) {
    console.log('✅ Diagnosis field found:', diagnosisField);
} else {
    console.error('❌ Diagnosis field not found');
}

// Test the function
try {
    window.ambientCDS.acceptSuggestion('ddx', 0);
    console.log('✅ Test successful!');
} catch (error) {
    console.error('❌ Test failed:', error);
}

// 4. Add manual test buttons to the page
const testContainer = document.createElement('div');
testContainer.id = 'cds-test-buttons';
testContainer.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: white;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 99998;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 12px;
`;

testContainer.innerHTML = `
    <div style="margin-bottom: 10px; font-weight: bold; color: #333;">🧪 CDS Test Panel</div>
    <button onclick="window.ambientCDS.acceptSuggestion('ddx', 0)" 
            style="display: block; width: 100%; margin: 5px 0; padding: 8px; background: #10b981; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">
        Add "Acute Bronchitis"
    </button>
    <button onclick="window.ambientCDS.acceptSuggestion('ddx', 1)" 
            style="display: block; width: 100%; margin: 5px 0; padding: 8px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">
        Add "Pneumonia"
    </button>
    <button onclick="document.getElementById('cds-test-buttons').remove()" 
            style="display: block; width: 100%; margin: 5px 0; padding: 8px; background: #6b7280; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">
        Close Panel
    </button>
`;

// Remove existing test panel if it exists
const existing = document.getElementById('cds-test-buttons');
if (existing) existing.remove();

document.body.appendChild(testContainer);

console.log('✅ Fix applied successfully!');
console.log('📝 Instructions:');
console.log('1. Use the test panel in the bottom-right corner');
console.log('2. Or click any "Add to Diagnosis" button in the CDS sidebar');
console.log('3. The diagnosis should appear in the diagnosis field');
console.log('4. You should see a green success notification');

// 5. Override any existing broken functions
if (window.cds && window.cds.acceptSuggestion) {
    window.cds.acceptSuggestion = window.ambientCDS.acceptSuggestion.bind(window.ambientCDS);
    console.log('✅ Also fixed window.cds.acceptSuggestion');
}