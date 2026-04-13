#!/usr/bin/env python3
"""
Test language support in BharathMedicare backend
"""

import requests
import json

# Test the backend API with different language headers
def test_language_headers():
    """Test if backend responds to Accept-Language headers"""
    
    base_url = "http://localhost:5000"
    
    # Test different language headers
    languages = [
        ('en', 'English'),
        ('hi', 'Hindi'),
        ('te', 'Telugu'),
        ('kn', 'Kannada'),
        ('ta', 'Tamil')
    ]
    
    print("🧪 Testing backend language support...")
    
    for lang_code, lang_name in languages:
        try:
            headers = {
                'Accept-Language': lang_code,
                'Content-Type': 'application/json'
            }
            
            response = requests.get(f"{base_url}/api/health", headers=headers, timeout=5)
            
            if response.status_code == 200:
                print(f"✅ {lang_name} ({lang_code}): Backend responds OK")
            else:
                print(f"⚠️ {lang_name} ({lang_code}): Status {response.status_code}")
                
        except requests.exceptions.ConnectionError:
            print(f"❌ {lang_name} ({lang_code}): Backend not running")
        except Exception as e:
            print(f"❌ {lang_name} ({lang_code}): Error - {e}")

def test_frontend_files():
    """Check if frontend language files exist"""
    
    import os
    
    print("\n📁 Checking frontend language files...")
    
    files_to_check = [
        'frontend/js/config.js',
        'frontend/js/translations.js',
        'frontend/js/i18n.js',
        'frontend/js/language-selector.js'
    ]
    
    for file_path in files_to_check:
        if os.path.exists(file_path):
            print(f"✅ {file_path} - Found")
            
            # Check file size
            size = os.path.getsize(file_path)
            print(f"   Size: {size} bytes")
            
        else:
            print(f"❌ {file_path} - Missing")

def check_language_config():
    """Check language configuration in config.js"""
    
    print("\n⚙️ Checking language configuration...")
    
    try:
        with open('frontend/js/config.js', 'r', encoding='utf-8') as f:
            content = f.read()
            
        if 'SUPPORTED_LANGUAGES' in content:
            print("✅ SUPPORTED_LANGUAGES found in config.js")
            
            # Extract supported languages
            import re
            pattern = r'SUPPORTED_LANGUAGES.*?\[(.*?)\]'
            match = re.search(pattern, content, re.DOTALL)
            
            if match:
                print("✅ Language configuration detected")
            else:
                print("⚠️ Could not parse language configuration")
        else:
            print("❌ SUPPORTED_LANGUAGES not found in config.js")
            
    except FileNotFoundError:
        print("❌ config.js not found")
    except Exception as e:
        print(f"❌ Error reading config.js: {e}")

if __name__ == "__main__":
    print("🌐 BharathMedicare Language Support Test")
    print("=" * 50)
    
    test_frontend_files()
    check_language_config()
    test_language_headers()
    
    print("\n📝 Summary:")
    print("- Frontend files: Check above for missing files")
    print("- Backend API: Check if backend is running on localhost:5000")
    print("- Language selector: Test manually in browser")
    
    print("\n💡 To test language selector in browser:")
    print("1. Open http://localhost/pages/patient-dashboard.html")
    print("2. Press F12 → Console")
    print("3. Run: document.getElementById('languageSelector')")
    print("4. Click the language dropdown and select different languages")