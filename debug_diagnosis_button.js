// Debug script for Add to Diagnosis button
// Add this to the browser console to debug the issue

console.log('=== DEBUGGING ADD TO DIAGNOSIS BUTTON ===');

// Check if ambientCDS exists
console.log('1. Checking ambientCDS object:');
console.log('window.ambientCDS:', window.ambientCDS);
console.log('typeof ambientCDS:', typeof window.ambientCDS);

if (window.ambientCDS) {
    console.log('ambientCDS.acceptSuggestion:', window.ambientCDS.acceptSuggestion);
    console.log('ambientCDS.suggestions:', window.ambientCDS.suggestions);
}

// Check if diagnosis field exists
console.log('\n2. Checking diagnosis field:');
const diagnosisField = document.querySelector('input[name="diagnosis"], input[id="diagnosis"], textarea[name="diagnosis"], textarea[id="diagnosis"]');
console.log('Diagnosis field found:', diagnosisField);
if (diagnosisField) {
    console.log('Field ID:', diagnosisField.id);
    console.log('Field name:', diagnosisField.name);
    console.log('Field value:', diagnosisField.value);
}

// Check if CDS sidebar exists
console.log('\n3. Checking CDS sidebar:');
const sidebar = document.querySelector('.cds-sidebar');
console.log('CDS sidebar found:', sidebar);

// Check for Add to Diagnosis buttons
console.log('\n4. Checking Add to Diagnosis buttons:');
const buttons = document.querySelectorAll('button');
const diagnosisButtons = Array.from(buttons).filter(btn => 
    btn.textContent.includes('Add to Diagnosis')
);
console.log('Add to Diagnosis buttons found:', diagnosisButtons.length);
diagnosisButtons.forEach((btn, i) => {
    console.log(`Button ${i}:`, btn);
    console.log(`Button ${i} onclick:`, btn.getAttribute('onclick'));
});

// Test function manually
console.log('\n5. Testing acceptSuggestion function manually:');
if (window.ambientCDS && window.ambientCDS.acceptSuggestion) {
    try {
        // Create mock suggestion data
        if (!window.ambientCDS.suggestions) {
            window.ambientCDS.suggestions = {};
        }
        if (!window.ambientCDS.suggestions.differential_diagnosis) {
            window.ambientCDS.suggestions.differential_diagnosis = [
                { diagnosis: 'Test Diagnosis' }
            ];
        }
        
        console.log('Calling acceptSuggestion manually...');
        window.ambientCDS.acceptSuggestion('ddx', 0);
        console.log('Manual call completed');
    } catch (error) {
        console.error('Error calling acceptSuggestion:', error);
    }
} else {
    console.error('acceptSuggestion function not found!');
}

// Check for JavaScript errors
console.log('\n6. Checking for JavaScript errors:');
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

console.log('=== DEBUG COMPLETE ===');
console.log('Copy and paste this script into your browser console while on the AI Clinical Assistant page');