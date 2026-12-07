import os
import json
import re
import hashlib
import time
from PIL import Image

PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))
SOURCE_LOGO_PATH = os.path.join(PROJECT_DIR, "logo.png")
APP_NAME = "NoorZikr Pro — Auto-Azkar & Tasbih"
SHORT_NAME = "NoorZikr Pro"
APP_DESCRIPTION = "Auto-Azkar, Durood, Subah & Shaam Adhkar, Tasbih Fatimah & Studio Voice Companion"
BACKGROUND_COLOR = "#081013"
THEME_COLOR = "#065F46"
VERSION = "1.1.0"

EXCLUDED_DIRS = {
    "node_modules",
    "dist",
    "android",
    "electron",
    "scripts",
    "signing",
    "azkar-logs",
    "__pycache__",
}

EXCLUDED_FILES = {
    "version.json",
    "sw.js",
    "package.json",
    "package-lock.json",
    "capacitor.config.json",
    "manifest.json",
    "logo.png",
}

EXCLUDED_EXTS = {".pyw", ".py", ".md", ".jks", ".keystore", ".properties", ".log"}


def get_file_hash(path):
    hasher = hashlib.md5()
    try:
        with open(path, "rb") as f:
            buf = f.read()
            hasher.update(buf)
        return hasher.hexdigest()
    except Exception as e:
        print(f"   ❌ Could not hash file {os.path.basename(path)}: {e}")
        return None


def generate_favicon(source_path, output_dir):
    print("--- 1A. Generating favicon.ico ---")
    favicon_path = os.path.join(output_dir, "favicon.ico")
    try:
        with Image.open(source_path) as logo:
            logo = logo.convert("RGBA")
            logo.thumbnail((64, 64))
            logo.save(favicon_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
        print("✅ Created: favicon.ico")
        file_hash = get_file_hash(favicon_path)
        return {"url": "favicon.ico", "revision": file_hash} if file_hash else None
    except Exception as e:
        print(f"❌ Error generating favicon.ico: {e}")
        return None


def generate_pwa_icons(source_path, output_dir):
    print("--- 1. Generating PWA Icons ---")
    if not os.path.exists(source_path):
        print(f"❌ Error: Source logo not found at '{source_path}'.")
        return [], []
    icon_sizes = [72, 96, 128, 144, 152, 192, 384, 512]
    generated_icons = []
    icon_metadata = []
    try:
        with Image.open(source_path) as logo:
            logo = logo.convert("RGBA")
            for size in icon_sizes:
                filename = f"icon-{size}.png"
                output_path = os.path.join(output_dir, filename)
                canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
                logo_copy = logo.copy()
                logo_copy.thumbnail((size, size))
                left = (size - logo_copy.width) // 2
                top = (size - logo_copy.height) // 2
                canvas.paste(logo_copy, (left, top))
                canvas.save(output_path, "PNG")
                print(f"✅ Created: {filename}")
                file_hash = get_file_hash(output_path)
                if file_hash:
                    generated_icons.append({"url": filename, "revision": file_hash})
                icon_metadata.append({
                    "src": filename,
                    "sizes": f"{size}x{size}",
                    "type": "image/png",
                    "purpose": "any",
                })
                if size in (192, 512):
                    icon_metadata.append({
                        "src": filename,
                        "sizes": f"{size}x{size}",
                        "type": "image/png",
                        "purpose": "maskable",
                    })
        return generated_icons, icon_metadata
    except Exception as e:
        print(f"❌ Error generating icons: {e}")
        return [], []


def discover_assets(project_dir, generated_icons):
    print("\n--- 2. Discovering App Files and Generating Hashes ---")
    precache_list = generated_icons[:]
    existing_urls = {entry["url"] for entry in precache_list}
    html_files = []

    for root, dirs, files in os.walk(project_dir):
        dirs[:] = [
            d for d in dirs
            if not d.startswith(".") and d not in EXCLUDED_DIRS
        ]
        for file in files:
            if file.startswith(".") or file in EXCLUDED_FILES:
                continue
            _, ext = os.path.splitext(file)
            if ext.lower() in EXCLUDED_EXTS:
                continue
            file_path = os.path.join(root, file)
            relative_path = os.path.relpath(file_path, project_dir).replace("\\", "/")
            if relative_path in existing_urls:
                continue
            if file.endswith(".html"):
                html_files.append(file_path)
            file_hash = get_file_hash(file_path)
            if file_hash:
                precache_list.append({"url": relative_path, "revision": file_hash})
                existing_urls.add(relative_path)

    if not html_files:
        print("❌ Error: No HTML files found.")
        return [], []
    print(f"✅ Discovered and hashed {len(precache_list)} local files.")
    return precache_list, html_files


def create_manifest(output_dir, icon_metadata, html_files):
    print("\n--- 3. Creating manifest.json ---")
    potential_mains = [f for f in html_files if os.path.basename(f).lower() == "index.html"] or html_files
    if not potential_mains:
        print("❌ Error: No suitable start file (like index.html) found.")
        return None
    start_file_path = potential_mains[0]
    start_url = "./" + os.path.relpath(start_file_path, output_dir).replace("\\", "/")
    app_title_from_html = None
    try:
        with open(start_file_path, "r", encoding="utf-8", errors="ignore") as f:
            match = re.search(r"<title>(.*?)</title>", f.read(), re.IGNORECASE | re.DOTALL)
            if match:
                app_title_from_html = re.sub(r"\s+", " ", match.group(1)).replace("&amp;", "&").strip()
                print(f"✅ Detected App Title: '{app_title_from_html}'")
    except Exception as e:
        print(f"⚠️ Could not read title from HTML: {e}")

    manifest = {
        "id": "./",
        "name": app_title_from_html or APP_NAME,
        "short_name": SHORT_NAME,
        "description": APP_DESCRIPTION,
        "start_url": start_url,
        "scope": "./",
        "display": "standalone",
        "background_color": BACKGROUND_COLOR,
        "theme_color": THEME_COLOR,
        "orientation": "portrait-primary",
        "categories": ["lifestyle", "books"],
        "icons": icon_metadata,
    }
    manifest_path = os.path.join(output_dir, "manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print("✅ Created: manifest.json")
    file_hash = get_file_hash(manifest_path)
    return {"url": "manifest.json", "revision": file_hash} if file_hash else None


def create_service_worker(output_dir, precache_list):
    print("\n--- 4. Creating sw.js (Service Worker) ---")
    sw_template = f"""importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');

if (workbox) {{
    workbox.core.clientsClaim();

    self.addEventListener('message', (event) => {{
      if (event.data && event.data.type === 'SKIP_WAITING') {{
        self.skipWaiting();
      }}
    }});

    workbox.precaching.precacheAndRoute({json.dumps(precache_list, indent=4)});

    workbox.routing.registerRoute(
        ({{url}}) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
        new workbox.strategies.CacheFirst({{
            cacheName: 'google-fonts-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({{ statuses: [0, 200] }}),
                new workbox.expiration.ExpirationPlugin({{ maxEntries: 40, maxAgeSeconds: 365 * 24 * 60 * 60 }})
            ]
        }})
    );

    workbox.routing.registerRoute(
        ({{url}}) => url.origin === 'https://cdn.islamic.network',
        new workbox.strategies.CacheFirst({{
            cacheName: 'qari-audio-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({{ statuses: [0, 200] }}),
                new workbox.expiration.ExpirationPlugin({{ maxEntries: 100, maxAgeSeconds: 365 * 24 * 60 * 60 }})
            ]
        }})
    );

    workbox.routing.registerRoute(
        ({{request, url}}) =>
            request.destination === 'style' ||
            request.destination === 'script' ||
            url.origin === 'https://cdn.tailwindcss.com' ||
            url.origin === 'https://cdn.jsdelivr.net' ||
            url.origin === 'https://unpkg.com',
        new workbox.strategies.StaleWhileRevalidate({{
            cacheName: 'asset-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({{ statuses: [0, 200] }})
            ]
        }})
    );

    workbox.routing.registerRoute(
        ({{request}}) => request.destination === 'image',
        new workbox.strategies.CacheFirst({{
            cacheName: 'image-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({{ statuses: [0, 200] }}),
                new workbox.expiration.ExpirationPlugin({{ maxEntries: 60, maxAgeSeconds: 30 * 24 * 60 * 60 }})
            ]
        }})
    );

    workbox.routing.setCatchHandler(async ({{event}}) => {{
        if (event.request.destination === 'document') {{
            return (await caches.match('offline.html')) || Response.error();
        }}
        return Response.error();
    }});
}}
"""
    with open(os.path.join(output_dir, "sw.js"), "w", encoding="utf-8") as f:
        f.write(sw_template.strip() + "\n")
    print("✅ Created: sw.js")


def create_pwa_register(output_dir):
    print("\n--- 5A. Creating pwa-register.js ---")
    register_content = """import { Workbox } from 'https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-window.prod.mjs';

function registerSW(swUrl) {
  if (!('serviceWorker' in navigator)) return;
  const wb = new Workbox(swUrl);
  wb.addEventListener('waiting', () => {
    wb.messageSW({ type: 'SKIP_WAITING' });
  });
  wb.addEventListener('controlling', () => {
    window.location.reload();
  });
  wb.register().catch(() => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

if ('serviceWorker' in navigator) {
  fetch('./version.json?t=' + Date.now())
    .then((r) => r.json())
    .then((data) => registerSW('./sw.js?v=' + data.version))
    .catch(() => registerSW('./sw.js'));
}
"""
    reg_path = os.path.join(output_dir, "pwa-register.js")
    with open(reg_path, "w", encoding="utf-8") as f:
        f.write(register_content)
    print("✅ Created: pwa-register.js")
    file_hash = get_file_hash(reg_path)
    return {"url": "pwa-register.js", "revision": file_hash} if file_hash else None


def ensure_head_tag(html_text, check_pattern, tag_line):
    if re.search(check_pattern, html_text, re.IGNORECASE):
        return html_text
    return re.sub(r"</head>", f"  {tag_line}\n</head>", html_text, count=1, flags=re.IGNORECASE)


def update_html_files(html_files):
    print("\n--- 5B. Updating HTML Files ---")
    version_data = {"version": int(time.time())}
    with open(os.path.join(PROJECT_DIR, "version.json"), "w", encoding="utf-8") as f:
        json.dump(version_data, f)

    sw_script_tag = '<script type="module" src="./pwa-register.js"></script>'
    for html_path in html_files:
        if os.path.basename(html_path).lower() == "offline.html":
            continue
        try:
            with open(html_path, "r", encoding="utf-8", errors="ignore") as f:
                content = f.read()

            content = re.sub(
                r'\s*<script[^>]*src=["\'][^"\']*pwa-register[^"\']*["\'][^>]*></script>',
                "",
                content,
                flags=re.IGNORECASE,
            )

            content = ensure_head_tag(content, r'rel=["\']manifest["\']', '<link rel="manifest" href="manifest.json" />')
            content = ensure_head_tag(content, r'rel=["\']icon["\']', '<link rel="icon" type="image/x-icon" href="favicon.ico" />')
            content = ensure_head_tag(content, r'rel=["\']apple-touch-icon["\']', '<link rel="apple-touch-icon" href="icon-192.png" />')
            content = ensure_head_tag(content, r'name=["\']theme-color["\']', f'<meta name="theme-color" content="{THEME_COLOR}" />')

            content = re.sub(r"</body>", f"  {sw_script_tag}\n</body>", content, count=1, flags=re.IGNORECASE)

            with open(html_path, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"   - Updated {os.path.basename(html_path)}")
        except Exception as e:
            print(f"   ❌ Could not update {os.path.basename(html_path)}: {e}")
    print("✅ HTML files updated.")


if __name__ == "__main__":
    print(f"🚀 Starting PWA Build Script [v{VERSION}]...")
    offline_page_path = os.path.join(PROJECT_DIR, "offline.html")
    if not os.path.exists(offline_page_path):
        with open(offline_page_path, "w", encoding="utf-8") as f:
            f.write(
                '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
                '<meta name="viewport" content="width=device-width,initial-scale=1">'
                '<title>NoorZikr Pro — Offline</title>'
                '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#081013;color:#ECFDF5;font-family:system-ui,sans-serif;text-align:center;padding:24px;}'
                '.card{max-width:420px;background:#101C21;border:1px solid rgba(167,243,208,.18);border-radius:20px;padding:28px;}'
                'h1{margin:0 0 8px;color:#10B981;font-size:1.35rem;}p{margin:0 0 18px;color:#A7C4B8;font-size:.92rem;}'
                'button{background:#065F46;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-weight:600;cursor:pointer;}</style></head>'
                '<body><div class="card"><h1>NoorZikr Pro is Offline</h1>'
                '<p>Reconnect briefly or reload your cached session.</p>'
                '<button onclick="location.reload()">Retry</button></div></body></html>'
            )
        print("✅ Created 'offline.html'.")

    favicon_entry = generate_favicon(SOURCE_LOGO_PATH, PROJECT_DIR)
    generated_icons, icon_metadata = generate_pwa_icons(SOURCE_LOGO_PATH, PROJECT_DIR)

    reg_entry = create_pwa_register(PROJECT_DIR)
    extra_entries = generated_icons + ([favicon_entry] if favicon_entry else []) + ([reg_entry] if reg_entry else [])
    precache_list, html_files = discover_assets(PROJECT_DIR, extra_entries)

    if html_files:
        manifest_entry = create_manifest(PROJECT_DIR, icon_metadata, html_files)
        if manifest_entry:
            precache_list.append(manifest_entry)
        update_html_files(html_files)
        for entry in precache_list:
            if entry["url"] == "index.html":
                updated_hash = get_file_hash(os.path.join(PROJECT_DIR, "index.html"))
                if updated_hash:
                    entry["revision"] = updated_hash
        create_service_worker(PROJECT_DIR, precache_list)
        print("\n🎉 PWA setup is complete!")
    else:
        print("\n❌ Script stopped: No HTML files were found.")
