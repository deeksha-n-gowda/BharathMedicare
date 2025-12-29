#!/usr/bin/env python3
"""
Test Gemini API with correct model names
"""
import os
import requests
from dotenv import load_dotenv

load_dotenv('backend/.env')

def test_gemini_models():
    """Test with current available models"""
    api_key = os.getenv('GEMINI_API_KEY')
    
    # Test the main models
    models_to_test = [
        "models/gemini-2.5-flash",
        "models/gemini-2.5-pro",
        "models/gemini-flash-latest"
    ]
    
    for model_name in models_to_test:
        print(f"🧪 Testing {model_name}...")
        
        url = f"https://generativelanguage.googleapis.com/v1beta/{model_name}:generateContent?key={api_key}"
        
        data = {
            "contents": [{
                "parts": [{
                    "text": "Hello! Please respond with 'Gemini API is working correctly!'"
                }]
            }]
        }
        
        try:
            response = requests.post(url, json=data, timeout=30)
            
            if response.status_code == 200:
                result = response.json()
                if 'candidates' in result:
                    text = result['candidates'][0]['content']['parts'][0]['text']
                    print(f"✅ SUCCESS with {model_name}!")
                    print(f"Response: {text}")
                    print()
                    return model_name
                    
            print(f"❌ Failed: {response.status_code}")
            if response.status_code != 200:
                print(f"Error: {response.text[:200]}...")
            print()
            
        except Exception as e:
            print(f"❌ Error: {e}")
            print()
    
    return None

def test_with_sdk():
    """Test with the official SDK using correct model"""
    try:
        import google.generativeai as genai
        
        api_key = os.getenv('GEMINI_API_KEY')
        genai.configure(api_key=api_key)
        
        print("📦 Testing with SDK and correct model...")
        
        # Use the latest model
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content("Say 'SDK test successful!'")
        
        print("✅ SDK test successful!")
        print(f"Response: {response.text}")
        return True
        
    except ImportError:
        print("❌ google-generativeai not installed")
        return False
    except Exception as e:
        print(f"❌ SDK Error: {e}")
        return False

if __name__ == "__main__":
    print("🤖 Testing Gemini with Correct Models")
    print("=" * 50)
    
    working_model = test_gemini_models()
    
    if working_model:
        print("=" * 50)
        test_with_sdk()
        
        print("=" * 50)
        print("🎯 SOLUTION FOUND!")
        print(f"Your API key works perfectly!")
        print(f"Use model: {working_model}")
        print("Update your code to use 'gemini-2.5-flash' instead of 'gemini-pro'")
    else:
        print("❌ Still having issues")