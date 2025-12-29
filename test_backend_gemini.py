#!/usr/bin/env python3
"""
Test the backend Gemini integration
"""
import sys
sys.path.append('backend')

from app.ai_cds.gemini_integration import GeminiAI

def test_backend_integration():
    """Test the backend Gemini integration"""
    
    print("🧪 Testing Backend Gemini Integration")
    print("=" * 50)
    
    # Initialize Gemini AI
    gemini = GeminiAI()
    
    if not gemini.model:
        print("❌ Gemini AI not initialized")
        return False
    
    # Test treatment plan generation
    print("🏥 Testing treatment plan generation...")
    
    patient_data = {
        'symptoms': 'fever, headache, body aches',
        'diagnosis': 'viral fever',
        'age': 30,
        'gender': 'male',
        'chronic_conditions': [],
        'allergies': [],
        'current_medications': [],
        'vitals': {
            'blood_pressure': '120/80',
            'heart_rate': '85',
            'temperature': '101.2',
            'spo2': '98'
        }
    }
    
    treatment_plan = gemini.generate_treatment_plan(patient_data)
    
    if treatment_plan:
        print("✅ Treatment plan generated successfully!")
        print(f"Model: {treatment_plan['model']}")
        print(f"Content preview: {treatment_plan['content'][:200]}...")
        
        # Test differential diagnosis
        print("\n🔍 Testing differential diagnosis...")
        
        diff_diagnosis = gemini.enhance_differential_diagnosis(
            "chest pain, shortness of breath",
            {'age': 35, 'gender': 'male', 'chronic_conditions': []}
        )
        
        if diff_diagnosis:
            print("✅ Differential diagnosis generated!")
            print(f"Response: {diff_diagnosis[:150]}...")
        else:
            print("❌ Differential diagnosis failed")
        
        return True
    else:
        print("❌ Treatment plan generation failed")
        return False

if __name__ == "__main__":
    success = test_backend_integration()
    
    if success:
        print("\n🎉 Backend Gemini integration is working correctly!")
    else:
        print("\n❌ Backend integration has issues")