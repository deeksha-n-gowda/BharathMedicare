#!/usr/bin/env python3
"""
Simple Gemini API test to verify API is working
"""
import os
import sys
from dotenv import load_dotenv

# Load environment variables
load_dotenv('backend/.env')

try:
    import google.generativeai as genai
    
    # Configure Gemini
    api_key = os.getenv('GEMINI_API_KEY')
    if not api_key:
        print("❌ No GEMINI_API_KEY found in backend/.env")
        sys.exit(1)
    
    print(f"🔑 Using API Key: {api_key[:10]}...{api_key[-4:]}")
    
    genai.configure(api_key=api_key)
    
    # Test with the simplest model
    model = genai.GenerativeModel('gemini-pro')
    
    print("🤖 Testing Gemini API...")
    response = model.generate_content("Say 'Hello, API is working!'")
    
    print("✅ Success!")
    print(f"Response: {response.text}")
    
except ImportError:
    print("❌ google-generativeai not installed")
    print("Run: pip install google-generativeai")
except Exception as e:
    print(f"❌ Error: {e}")
    print("\n🔧 Troubleshooting:")
    print("1. Enable Generative Language API at:")
    print("   https://console.developers.google.com/apis/api/generativelanguage.googleapis.com/overview?project=941276997289")
    print("2. Or get a new API key from:")
    print("   https://makersuite.google.com/app/apikey")