import ctypes
import io
import os
import sys
import threading
import time
import urllib.parse
import urllib.request
import webview
from PIL import Image

try:
    import win32con
    import win32gui
    import win32process
    HAS_WIN32 = True
except ImportError:
    HAS_WIN32 = False

START_URL = "https://appgeniushub.co.uk"
STORAGE_DIR = os.path.join(os.path.expanduser("~"), ".geniushub_data_v2")
ICON_CACHE = os.path.join(STORAGE_DIR, "icons")
os.makedirs(ICON_CACHE, exist_ok=True)


def resource_path(relative_path):
    base_path = getattr(sys, "_MEIPASS", os.path.abspath("."))
    return os.path.join(base_path, relative_path)


def get_home_ico():
    home_ico = os.path.join(ICON_CACHE, "geniushub_home_v2.ico")
    if not os.path.exists(home_ico):
        png_path = resource_path(os.path.join("icons", "geniushub-icon-512.png"))
        if os.path.exists(png_path):
            img = Image.open(png_path).convert("RGBA")
            img.save(home_ico, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    return home_ico


def get_own_hwnd():
    """Finds our exact pywebview window handle by Process ID (never fails on title changes)."""
    if not HAS_WIN32:
        return None
    my_pid = os.getpid()
    found = []

    def enum_cb(hwnd, _):
        if win32gui.IsWindowVisible(hwnd):
            _, pid = win32process.GetWindowThreadProcessId(hwnd)
            if pid == my_pid:
                found.append(hwnd)

    win32gui.EnumWindows(enum_cb, None)
    return found[0] if found else None


def set_windows_icon(ico_path):
    if not HAS_WIN32 or not os.path.exists(ico_path):
        return
    try:
        hwnd = get_own_hwnd()
        if not hwnd:
            return
        hicon_big = win32gui.LoadImage(
            0, ico_path, win32con.IMAGE_ICON, 32, 32, win32con.LR_LOADFROMFILE
        )
        hicon_small = win32gui.LoadImage(
            0, ico_path, win32con.IMAGE_ICON, 16, 16, win32con.LR_LOADFROMFILE
        )
        win32gui.SendMessage(hwnd, win32con.WM_SETICON, win32con.ICON_BIG, hicon_big)
        win32gui.SendMessage(hwnd, win32con.WM_SETICON, win32con.ICON_SMALL, hicon_small)
    except Exception:
        pass


def fetch_and_apply_favicon(page_url, icon_href):
    try:
        parsed = urllib.parse.urlparse(page_url)
        domain = parsed.netloc or "default"
        safe_name = "".join(c if c.isalnum() else "_" for c in domain)
        ico_path = os.path.join(ICON_CACHE, f"{safe_name}.ico")

        candidates = []
        if icon_href and not icon_href.lower().endswith(".svg"):
            candidates.append(urllib.parse.urljoin(page_url, icon_href))
        candidates.extend([
            urllib.parse.urljoin(page_url, "/favicon.ico"),
            f"https://google.com{domain}&sz=128",
        ])

        for url in candidates:
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=4) as resp:
                    raw_data = resp.read()
                img = Image.open(io.BytesIO(raw_data)).convert("RGBA")
                img.save(ico_path, format="ICO", sizes=[(16, 16), (32, 32)])
                set_windows_icon(ico_path)
                break
            except Exception:
                continue
    except Exception:
        pass


def on_page_loaded(window):
    current_url = window.get_current_url() or START_URL
    is_home = "appgeniushub.co.uk" in current_url

    if is_home:
        set_windows_icon(get_home_ico())

    meta = window.evaluate_js(f"""
        (function() {{
            window.open = function(url) {{
                if (url) window.location.href = url;
                return window;
            }};

            document.querySelectorAll('a[target="_blank"]').forEach(a => a.removeAttribute('target'));
            document.addEventListener('click', function(e) {{
                const a = e.target.closest('a');
                if (a) {{
                    a.removeAttribute('target');
                }}
            }}, true);

            const isHome = window.location.hostname.includes("appgeniushub.co.uk");

            if (!isHome && !document.getElementById('geniushub-float-btn')) {{
                const btn = document.createElement('button');
                btn.id = 'geniushub-float-btn';
                btn.innerHTML = '⬅ GeniusHub';
                Object.assign(btn.style, {{
                    position: 'fixed',
                    bottom: '18px',
                    right: '18px',
                    zIndex: '2147483647',
                    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '999px',
                    padding: '9px 16px',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.35)'
                }});
                btn.onclick = () => {{ window.location.href = "{START_URL}/?v=" + Date.now(); }};
                document.body.appendChild(btn);
            }}

            const iconEl = document.querySelector("link[rel*='icon']");
            return {{
                title: document.title || "GeniusHub",
                icon: iconEl ? iconEl.getAttribute('href') : ""
            }};
        }})();
    """)

    if isinstance(meta, dict):
        site_title = meta.get("title", "").strip()
        if site_title and "GeniusHub" not in site_title:
            new_title = f"{site_title} — GeniusHub"
        else:
            new_title = site_title or "GeniusHub"

        window.set_title(new_title)

        if is_home:
            set_windows_icon(get_home_ico())
        else:
            threading.Thread(
                target=fetch_and_apply_favicon,
                args=(current_url, meta.get("icon", "")),
                daemon=True,
            ).start()


if __name__ == "__main__":
    try:
        ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID("caleb.geniushub.desktop")
    except Exception:
        pass

    window = webview.create_window(
        title="GeniusHub",
        url=f"{START_URL}/?v={int(time.time())}",
        width=1240,
        height=820,
        min_size=(860, 600),
        background_color="#0b0f19",
    )

    window.events.loaded += lambda: on_page_loaded(window)
    webview.start(private_mode=False, storage_path=STORAGE_DIR)
