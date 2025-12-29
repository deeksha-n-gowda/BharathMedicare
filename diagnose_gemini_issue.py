#!/usr/bin/env python3
"""
Comprehensive Gemini API diagnosis tool
"""
import os
import sys
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv('backend/.env')

def test_api_key_format():
    """Test if API key has correct format"""
    api_key = os.getenv('GEMINI_API_KEY')
    if not api_key:
        print("❌ No GEMINI_API_KEY found in backend/.env")
        return False
    
    print(f"🔑 API Key: {api_key[:10]}...{api_key[-4:]}")
    
    # Check format
    if not api_key.startswith('AIza'):
        print("❌ API key doesn't start with 'AIza' - invalid format")
        return False
    
    if len(api_key) < 35:
        print("❌ API key too short - should be ~39 characters")
        return False
    
    print("✅ API key format looks correct")
    return True

def test_direct_api_call():
    """Test direct REST API call to bypass SDK issues"""
    api_key = os.getenv('GEMINI_API_KEY')
    
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key={api_key}"
    
    headers = {
        'Content-Type': 'application/json',
    }
    
    data = {
        "contents": [{
            "parts": [{
                "text": "Say hello"
            }]
        }]
    }
    
    print("🌐 Testing direct REST API call...")
    
    try:
        response = requests.post(url, json=data, headers=headers, timeout=30)
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            if 'candidates' in result:
                print("✅ Direct API call successful!")
                print(f"Response: {result['candidates'][0]['content']['parts'][0]['text']}")
                return True
            else:
                print(f"❌ Unexpected response format: {result}")
        else:
            print(f"❌ API Error: {response.status_code}")
            try:
                error_detail = response.json()
                print(f"Error details: {error_detail}")
                
                # Check for specific error types
                if 'error' in error_detail:
                    error = error_detail['error']
                    if 'SERVICE_DISABLED' in str(error):
                        print("\n🔧 SOLUTION: The API is disabled for this project")
                        print("This means your API key is tied to a Google Cloud project")
                        print("You need an AI Studio API key instead!")
                    elif 'API_KEY_INVALID' in str(error):
                        print("\n🔧 SOLUTION: Invalid API key")
                        print("Get a new key from https://makersuite.google.com/app/apikey")
                    elif 'QUOTA_EXCEEDED' in str(error):
                        print("\n🔧 SOLUTION: Quota exceeded")
                        print("Wait or upgrade your quota")
                        
            except:
                print(f"Raw error response: {response.text}")
                
    except requests.exceptions.RequestException as e:
        print(f"❌ Network error: {e}")
        return False
    
    return False

def test_sdk_approach():
    """Test using the official SDK"""
    try:
        import google.generativeai as genai
        
        api_key = os.getenv('GEMINI_API_KEY')
        genai.configure(api_key=api_key)
        
        print("📦 Testing with official SDK...")
        
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content("Say hello")
        
        print("✅ SDK test successful!")
        print(f"Response: {response.text}")
        return True
        
    except ImportError:
        print("❌ google-generativeai not installed")
        print("Run: pip install google-generativeai")
        return False
    except Exception as e:
        print(f"❌ SDK Error: {e}")
        return False

def main():
    print("🧪 Gemini API Comprehensive Diagnosis")
    print("=" * 50)
    
    # Test 1: API key format
    if not test_api_key_format():
        return
    
    print("\n" + "=" * 50)
    
    # Test 2: Direct API call
    direct_success = test_direct_api_call()
    
    print("\n" + "=" * 50)
    
    # Test 3: SDK approach
    if direct_success:
        sdk_success = test_sdk_approach()
    
    print("\n" + "=" * 50)
    print("🎯 RECOMMENDATIONS:")
    
    if not direct_success:
        print("1. Get a new API key from AI Studio (not Google Cloud):")
        print("   https://makersuite.google.com/app/apikey")
        print("2. Make sure to select 'Create API key' not 'Create API key in new project'")
        print("3. Copy the key and update backend/.env")
    else:
        print("✅ Your Gemini API is working correctly!")

if __name__ == "__main__":
    main()