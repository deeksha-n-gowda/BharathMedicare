#!/usr/bin/env python3
"""
Test script to check if Gemini API is working
"""

import os
import sys
sys.path.append('backend')

from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv('backend/.env')

def test_gemini_api():
    """Test Gemini API connectivity and functionality"""
    
    api_key = os.getenv('GEMINI_API_KEY')
    
    if not api_key:
        print("❌ GEMINI_API_KEY not found in environment variables")
        return False
    
    print(f"🔑 API Key found: {api_key[:10]}...{api_key[-4:]}")
    
    try:
        # Configure Gemini
        genai.configure(api_key=api_key)
        
        # Test with the stable model
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        print("🤖 Testing Gemini API with a simple query...")
        
        # Simple test query
        response = model.generate_content("Hello, can you respond with 'API is working' if you receive this?")
        
        if response and response.text:
            print(f"✅ Gemini API Response: {response.text}")
            print("✅ Gemini API is working correctly!")
            return True
        else:
            print("❌ No response from Gemini API")
            return False
            
    except Exception as e:
        print(f"❌ Gemini API Error: {str(e)}")
        
        # Check for specific error types
        if "API_KEY_INVALID" in str(e):
            print("🔑 The API key appears to be invalid or expired")
        elif "QUOTA_EXCEEDED" in str(e):
            print("📊 API quota has been exceeded")
        elif "PERMISSION_DENIED" in str(e):
            print("🚫 Permission denied - check API key permissions")
        else:
            print("🔍 Unknown error - check your internet connection and API key")
        
        return False

def test_medical_query():
    """Test with a medical query similar to what CDS system uses"""
    
    api_key = os.getenv('GEMINI_API_KEY')
    
    if not api_key:
        return False
    
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        print("\n🏥 Testing medical query...")
        
        medical_prompt = """As a clinical AI assistant, provide a brief differential diagnosis for:
        
PATIENT: 35 year old male
SYMPTOMS: chest pain, shortness of breath
MEDICAL HISTORY: None

Provide top 3 diagnoses in one line each."""

        response = model.generate_content(medical_prompt)
        
        if response and response.text:
            print(f"✅ Medical Query Response:\n{response.text}")
            return True
        else:
            print("❌ No response to medical query")
            return False
            
    except Exception as e:
        print(f"❌ Medical Query Error: {str(e)}")
        return False

if __name__ == "__main__":
    print("🧪 Testing Gemini API Configuration\n")
    
    # Test basic API
    basic_test = test_gemini_api()
    
    if basic_test:
        # Test medical query
        medical_test = test_medical_query()
        
        if medical_test:
            print("\n🎉 All tests passed! Gemini API is working correctly.")
        else:
            print("\n⚠️ Basic API works but medical queries may have issues.")
    else:
        print("\n❌ Gemini API is not working. Please check your API key.")
        print("\n🔧 Troubleshooting steps:")
        print("1. Visit https://makersuite.google.com/app/apikey")
        print("2. Generate a new API key")
        print("3. Update GEMINI_API_KEY in backend/.env")
        print("4. Restart the backend server")