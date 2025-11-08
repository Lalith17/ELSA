import ssl
import benepar

"""
Workaround script for downloading benepar models with SSL certificate issues.
Works on Windows, Mac, and Linux.
"""

print("Attempting to download benepar_en3...")

try:
    # Try normal download first
    benepar.download('benepar_en3')
    print("✅ Successfully downloaded benepar_en3!")
except Exception as e:
    print(f"⚠️  First attempt failed: {e}")
    print("Trying with SSL workaround...")
    
    try:
        # Disable SSL verification as a workaround
        _create_unverified_https_context = ssl._create_unverified_context
    except AttributeError:
        print("❌ SSL workaround not available")
        raise
    else:
        ssl._create_default_https_context = _create_unverified_https_context
        
    try:
        benepar.download('benepar_en3')
        print("✅ Successfully downloaded benepar_en3 with SSL workaround!")
    except Exception as e2:
        print(f"❌ Download failed even with workaround: {e2}")
        print("\nTroubleshooting steps:")
        print("1. Install Visual C++ Redistributables: https://aka.ms/vs/17/release/vc_redist.x64.exe")
        print("2. Try: pip install torch==2.2.0 --index-url https://download.pytorch.org/whl/cpu")
        print("3. Restart your terminal and try again")
        raise
