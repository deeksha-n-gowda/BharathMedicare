#!/usr/bin/env python3
"""
Check available Gemini models
"""
import os
import requests
from dotenv import load_dotenv

load_dotenv('backend/.env')

def list_models():
    """List available models"""
    api_key = os.getenv('GEMINI_API_KEY')
    
    url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
    
    print("🔍 Checking available models...")
    
    try:
        response = requests.get(url, timeout=30)
        
        if response.status_code == 200:
            result = response.json()
            
            if 'models' in result:
                print("✅ Available models:")
                for model in result['models']:
                    name = model.get('name', 'Unknown')
                    display_name = model.get('displayName', 'Unknown')
                    supported_methods = model.get('supportedGenerationMethods', [])
                    
                    print(f"  - {name}")
                    print(f"    Display: {display_name}")
                    print(f"    Methods: {', '.join(supported_methods)}")
                    print()
                
                return result['models']
            else:
                print(f"❌ Unexpected response: {result}")
        else:
            print(f"❌ Error {response.status_code}: {response.text}")
            
    except Exception as e:
        print(f"❌ Error: {e}")
    
    return []

def test_working_model():
    """Test with a working model"""
    api_key = os.getenv('GEMINI_API_KEY')
    
    # Try different model names
    models_to_try = [
        "models/gemini-1.5-flash",
        "models/gemini-1.5-pro", 
        "models/gemini-pro",
        "gemini-1.5-flash",
        "gemini-1.5-pro",
        "gemini-pro"
    ]
    
    for model_name in models_to_try:
        print(f"🧪 Testing model: {model_name}")
        
        url = f"https://generativelanguage.googleapis.com/v1beta/{model_name}:generateContent?key={api_key}"
        
        data = {
            "contents": [{
                "parts": [{
                    "text": "Say 'Hello from Gemini!'"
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
                    return model_name
                    
            print(f"❌ Failed: {response.status_code} - {response.text[:100]}...")
            
        except Exception as e:
            print(f"❌ Error with {model_name}: {e}")
    
    return None

if __name__ == "__main__":
    print("🤖 Gemini Model Discovery")
    print("=" * 40)
    
    models = list_models()
    
    print("=" * 40)
    
    working_model = test_working_model()
    
    if working_model:
        print(f"\n🎯 Use this model in your code: {working_model}")
    else:
        print("\n❌ No working models found")