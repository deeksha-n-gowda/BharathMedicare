#!/usr/bin/env python3
"""
Check available Gemini models
"""

import os
import sys
sys.path.append('backend')

from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv('backend/.env')

def check_available_models():
    """Check what Gemini models are available"""
    
    api_key = os.getenv('GEMINI_API_KEY')
    
    if not api_key:
        print("❌ GEMINI_API_KEY not found")
        return
    
    try:
        genai.configure(api_key=api_key)
        
        print("🔍 Checking available Gemini models...")
        
        # List available models
        models = genai.list_models()
        
        print("\n📋 Available Models:")
        for model in models:
            print(f"  ✅ {model.name}")
            if hasattr(model, 'supported_generation_methods'):
                methods = model.supported_generation_methods
                if 'generateContent' in methods:
                    print(f"     🎯 Supports generateContent")
        
        # Test with common model names
        common_models = [
            'gemini-pro',
            'gemini-1.5-pro',
            'gemini-1.5-flash',
            'gemini-1.0-pro',
            'models/gemini-pro',
            'models/gemini-1.5-pro',
            'models/gemini-1.5-flash'
        ]
        
        print("\n🧪 Testing common model names:")
        for model_name in common_models:
            try:
                model = genai.GenerativeModel(model_name)
                response = model.generate_content("Hello")
                if response and response.text:
                    print(f"  ✅ {model_name} - WORKS!")
                    return model_name
            except Exception as e:
                print(f"  ❌ {model_name} - {str(e)[:50]}...")
        
        return None
        
    except Exception as e:
        print(f"❌ Error checking models: {str(e)}")
        return None

if __name__ == "__main__":
    working_model = check_available_models()
    
    if working_model:
        print(f"\n🎉 Use this model: {working_model}")
    else:
        print("\n❌ No working models found. Check your API key.")