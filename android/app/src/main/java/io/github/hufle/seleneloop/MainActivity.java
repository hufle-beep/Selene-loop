package io.github.hufle.seleneloop;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Selene Loop for Android, adapted from Bone and Ash's wrapper (hufle-beep/bone-and-ash).
 * Hosts the game in a WebView. The game folder (index.html, js/, css/, icons/) is copied into the app's assets by
 * .github/workflows/android.yml and served from https://appassets.androidplatform.net/assets/, so it has a normal
 * web origin and localStorage (the saves) persists between launches.
 * The app's saves are apart from the browser's (move one with Copy this save and Load from text, under More).
 */
public class MainActivity extends Activity {
    private static final String START_URL = "https://appassets.androidplatform.net/assets/index.html";
    /** Runs the game's own save on leaving the page (js/app.js listens for 'pagehide'). */
    private static final String SAVE_JS = "try{window.dispatchEvent(new Event('pagehide'))}catch(e){}";
    /** Updates come from this repository only. */
    private static final String UPDATE_FROM = "https://github.com/hufle-beep/Selene-loop/releases/download/";
    /** How long the page may take to answer the back button, in ms. */
    private static final int BACK_WAIT = 700;
    /** No save is as large as this (js/app.js: FILE_MAX). */
    private static final int OPEN_MAX = 5000000;
    private static final int REQ_EXPORT = 41;
    private static final int REQ_IMPORT = 42;
    private static final int REQ_INSTALL_PERM = 43;
    private File pendingInstall;

    private WebView web;
    private String pendingExport;
    /** A picker result that came back after Android closed the app; told to the game once its page has loaded. */
    private String pendingReport;
    private ValueCallback<Uri[]> fileCallback;
    /** A save opened from the phone's files, kept until the page can take it. Empty: it could not be read. */
    private String pendingOpen;
    private boolean pageReady;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(0xFF1A140C);   // the game's background (css/style.css --bg)
        setContentView(web);

        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setAllowFileAccess(false);
        ws.setAllowContentAccess(false);
        ws.setTextZoom(100);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if ("appassets.androidplatform.net".equals(u.getHost())) return false;
                // Open outside links (GitHub) in the phone's browser
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
                handOver();
                if (pendingReport != null) { String m = pendingReport; pendingReport = null; report(false, m); }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                i.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "text/plain", "application/octet-stream"});
                try {
                    startActivityForResult(i, REQ_IMPORT);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(START_URL);
        if (savedInstanceState == null) opened(getIntent());
    }

    /** The app runs already: there is one window only (singleTask), so two games can never play the same slot. */
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        opened(intent);
    }

    /** A save tapped in the phone's files, or shared to the game. Read beside the screen: a file may have to come from the net first. */
    @SuppressWarnings("deprecation")
    private void opened(Intent i) {
        if (i == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;   // from the list of recent apps: that file was opened before
        final Uri uri = Intent.ACTION_VIEW.equals(i.getAction()) ? i.getData()
                : Intent.ACTION_SEND.equals(i.getAction()) ? (Uri) i.getParcelableExtra(Intent.EXTRA_STREAM) : null;
        if (uri == null || !"content".equals(uri.getScheme())) return;
        new Thread(() -> {
            String text = "";
            try (InputStream in = getContentResolver().openInputStream(uri); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] buf = new byte[32768];
                int n;
                while ((n = in.read(buf)) > 0 && out.size() <= OPEN_MAX) out.write(buf, 0, n);
                if (out.size() <= OPEN_MAX) text = out.toString("UTF-8");
            } catch (Exception ignored) { }   // the page says that it is no save
            final String t = text;
            runOnUiThread(() -> { pendingOpen = t; handOver(); });
        }).start();
    }

    private void handOver() {
        if (!pageReady || pendingOpen == null || web == null) return;
        String t = pendingOpen;
        pendingOpen = null;
        web.evaluateJavascript("window.onOpenFile && window.onOpenFile(" + JSONObject.quote(t) + ")", null);
    }

    /** Called from the game's "Export save file" button. */
    private class Bridge {
        @JavascriptInterface
        public void exportFile(final String name, final String content) {
            runOnUiThread(() -> {
                pendingExport = content;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("application/json");
                i.putExtra(Intent.EXTRA_TITLE, name);
                try {
                    startActivityForResult(i, REQ_EXPORT);
                } catch (Exception e) {
                    report(false, "no file picker available");
                }
            });
        }

        /** Called from the game's "Share as a file" button: hands the file to Android's share sheet. */
        @JavascriptInterface
        public void shareFile(final String name, final String content) {
            runOnUiThread(() -> {
                try {
                    File dir = new File(getCacheDir(), "shares");
                    if (!dir.exists()) dir.mkdirs();
                    File[] old = dir.listFiles();
                    if (old != null) for (File f : old) f.delete();   // only the latest shared file is kept
                    File f = new File(dir, name.replaceAll("[^A-Za-z0-9._-]", "_"));
                    try (FileOutputStream out = new FileOutputStream(f)) { out.write(content.getBytes(StandardCharsets.UTF_8)); }
                    Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f);
                    Intent s = new Intent(Intent.ACTION_SEND);
                    s.setType(name.endsWith(".json") ? "application/json" : "text/plain");
                    s.putExtra(Intent.EXTRA_STREAM, uri);
                    s.putExtra(Intent.EXTRA_SUBJECT, name);
                    s.setClipData(ClipData.newRawUri(name, uri));
                    s.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    Intent c = Intent.createChooser(s, "Share file");
                    c.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(c);
                } catch (Exception e) {
                    report(false, e.getMessage() == null ? "could not share the file" : e.getMessage());
                }
            });
        }

        @JavascriptInterface
        public boolean isApp() { return true; }

        /** Downloads the newest APK from GitHub and opens Android's installer. */
        @JavascriptInterface
        public void downloadUpdate(final String url) {
            if (!url.startsWith(UPDATE_FROM)) { post("error", "Not a Selene Loop download."); return; }
            new Thread(() -> {
                try {
                    File dir = new File(getCacheDir(), "updates");
                    dir.mkdirs();
                    File out = new File(dir, "SeleneLoop.apk");
                    HttpURLConnection c = null;
                    String target = url;
                    for (int hop = 0; hop < 6; hop++) {   // follow GitHub's redirects to its file host
                        c = (HttpURLConnection) new URL(target).openConnection();
                        c.setInstanceFollowRedirects(false);
                        c.setConnectTimeout(15000);
                        c.setReadTimeout(30000);
                        int code = c.getResponseCode();
                        if (code >= 300 && code < 400 && c.getHeaderField("Location") != null) {
                            target = new URL(new URL(target), c.getHeaderField("Location")).toString();
                            c.disconnect();
                            continue;
                        }
                        if (code != 200) throw new Exception("GitHub answered " + code);
                        break;
                    }
                    long total = c.getContentLengthLong(), done = 0;
                    int lastPct = -1;
                    try (InputStream in = c.getInputStream(); FileOutputStream fo = new FileOutputStream(out)) {
                        byte[] buf = new byte[32768];
                        int n;
                        while ((n = in.read(buf)) > 0) {
                            fo.write(buf, 0, n);
                            done += n;
                            if (total > 0) {
                                int pct = (int) (done * 100 / total);
                                if (pct / 5 != lastPct / 5) { lastPct = pct; post("progress", String.valueOf(pct)); }
                            }
                        }
                    }
                    runOnUiThread(() -> install(out));
                } catch (Exception e) {
                    post("error", "Download failed: " + (e.getMessage() == null ? "unknown error" : e.getMessage()));
                }
            }).start();
        }

        /** Build number of the installed app, used by the game to spot updates. */
        @JavascriptInterface
        public int versionCode() {
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                return Build.VERSION.SDK_INT >= 28 ? (int) pi.getLongVersionCode() : pi.versionCode;
            } catch (Exception e) {
                return 0;
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_EXPORT) {
            if (resultCode == RESULT_OK && data != null && data.getData() != null && pendingExport != null) {
                Uri uri = data.getData();
                try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                    out.write(pendingExport.getBytes(StandardCharsets.UTF_8));
                    String name = uri.getLastPathSegment() == null ? "save file" : uri.getLastPathSegment();
                    report(true, name.substring(name.lastIndexOf('/') + 1));
                } catch (Exception e) {
                    report(false, e.getMessage() == null ? "could not write the file" : e.getMessage());
                }
            } else if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                // Android closed the app while the picker was open, so the text to write is gone (the picker made an empty file)
                pendingReport = "the game was closed while the picker was open; try again";
            }
            pendingExport = null;
        } else if (requestCode == REQ_INSTALL_PERM) {
            if (pendingInstall != null && Build.VERSION.SDK_INT >= 26 && getPackageManager().canRequestPackageInstalls()) {
                File f = pendingInstall;
                pendingInstall = null;
                install(f);
            } else {
                post("error", "Install permission was not given. It can be tried again under More.");
            }
        } else if (requestCode == REQ_IMPORT && fileCallback != null) {
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) result = new Uri[]{data.getData()};
            fileCallback.onReceiveValue(result);
            fileCallback = null;
        }
    }

    private void install(File apk) {
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            pendingInstall = apk;
            post("permission", "Allow Selene Loop to install apps, then return here. The install will continue.");
            try {
                startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + getPackageName())), REQ_INSTALL_PERM);
            } catch (Exception e) {
                post("error", "Couldn't open the install permission screen.");
            }
            return;
        }
        try {
            Uri uri = FileProvider.getUriForFile(this, getPackageName() + ".files", apk);
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setDataAndType(uri, "application/vnd.android.package-archive");
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            post("ready", "Installer opened. Confirm the update; the saves are kept.");
        } catch (Exception e) {
            post("error", "Couldn't open the installer: " + e.getMessage());
        }
    }

    private void post(final String state, final String msg) {
        runOnUiThread(() -> web.evaluateJavascript("window.onAppUpdate && window.onAppUpdate("
                + JSONObject.quote(state) + "," + JSONObject.quote(msg) + ")", null));
    }

    private void report(boolean ok, String msg) {
        String js = "window.onAndroidExport && window.onAndroidExport(" + ok + "," + JSONObject.quote(msg) + ")";
        web.evaluateJavascript(js, null);
    }

    // True while the app is in the background: WebView timers are paused once the save has run
    private boolean inBackground = false;

    @Override
    protected void onPause() {
        // Make sure the game writes its save before Android may stop the app, then pause all
        // WebView timers (no wake-ups in the background). Skipped if the app came back meanwhile.
        inBackground = true;
        if (web != null) web.evaluateJavascript(SAVE_JS, v -> { if (inBackground && web != null) web.pauseTimers(); });
        super.onPause();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        inBackground = false;
        if (web != null) { web.resumeTimers(); web.onResume(); }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        // The page goes one step up (window.onBack in js/app.js). With no step left it says so, and the game goes to the
        // background instead of closing. A page that gives no answer in time is left the same way, so Back never gets stuck.
        // Android 16 no longer calls this for apps built for it (targetSdk 36): then OnBackInvokedCallback takes its place.
        final boolean[] settled = {false};
        final Runnable leave = () -> { if (!settled[0]) { settled[0] = true; moveTaskToBack(true); } };
        web.postDelayed(leave, BACK_WAIT);
        web.evaluateJavascript("window.onBack ? window.onBack() : false", v -> { if ("true".equals(v)) settled[0] = true; else leave.run(); });
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.evaluateJavascript(SAVE_JS, null);
            web.destroy();
        }
        super.onDestroy();
    }
}
