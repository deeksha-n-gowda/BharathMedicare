#!/usr/bin/env python3
"""
Test the fallback system when Gemini API is unavailable
"""

import sys
import os
sys.path.append('backend')

from app.ai_cds.gemini_integration import GeminiAI

def test_fallback_system():
    """Test the fallback treatment plan generation"""
    
    print("🧪 Testing Fallback System...")
    
    # Create GeminiAI instance (will fail to initialize due to quota)
    gemini = GeminiAI()
    
    # Test patient data
    patient_data = {
        'symptoms': 'chest pain, shortness of breath',
        'diagnosis': 'Acute Coronary Syndrome',
        'age': '45',
        'gender': 'Male',
        'chronic_conditions': ['Hypertension', 'Diabetes'],
        'allergies': ['Penicillin'],
        'current_medications': ['Metformin', 'Lisinopril'],
        'vitals': {
            'blood_pressure': '140/90',
            'heart_rate': '95',
            'temperature': '98.6',
            'spo2': '94'
        }
    }
    
    print("📋 Patient Data:")
    for key, value in patient_data.items():
        print(f"  {key}: {value}")
    
    print("\n🔄 Generating treatment plan...")
    
    # This should use the fallback system due to quota exceeded
    result = gemini.generate_treatment_plan(patient_data)
    
    if result:
        print(f"\n✅ Treatment plan generated successfully!")
        print(f"📝 Model used: {result['model']}")
        print(f"📄 Content preview:")
        print("=" * 50)
        print(result['content'][:500] + "..." if len(result['content']) > 500 else result['content'])
        print("=" * 50)
        
        return True
    else:
        print("\n❌ Failed to generate treatment plan")
        return False

def test_medication_safety():
    """Test medication safety check fallback"""
    
    print("\n🧪 Testing Medication Safety Check...")
    
    gemini = GeminiAI()
    
    patient_context = {
        'current_medications': ['Warfarin', 'Aspirin'],
        'allergies': ['Penicillin'],
        'chronic_conditions': ['Atrial Fibrillation', 'Hypertension']
    }
    
    medication = 'Amoxicillin'
    
    print(f"🔍 Checking safety for: {medication}")
    print(f"📋 Patient context: {patient_context}")
    
    result = gemini.check_medication_safety(medication, patient_context)
    
    if result:
        print(f"\n✅ Safety check completed!")
        print(f"📝 Result: {result}")
        return True
    else:
        print(f"\n⚠️ Safety check returned no result (expected with quota exceeded)")
        return False

if __name__ == "__main__":
    print("🛡️ Testing BharathMedicare Fallback System")
    print("=" * 60)
    
    # Test treatment plan generation
    treatment_success = test_fallback_system()
    
    # Test medication safety
    safety_success = test_medication_safety()
    
    print("\n📊 Test Results:")
    print(f"  Treatment Plan Generation: {'✅ PASS' if treatment_success else '❌ FAIL'}")
    print(f"  Medication Safety Check: {'✅ PASS' if safety_success else '⚠️ EXPECTED FAIL'}")
    
    if treatment_success:
        print("\n🎉 Fallback system is working!")
        print("💡 The AI Clinical Assistant will work even without Gemini API")
        print("🔧 To test in browser:")
        print("   1. Open AI Clinical Assistant")
        print("   2. Select a patient")
        print("   3. Click 'Generate Plan'")
        print("   4. You'll get a fallback treatment template")
    else:
        print("\n❌ Fallback system needs attention")