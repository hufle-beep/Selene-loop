package io.github.hufle.seleneloop;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.robolectric.Shadows.shadowOf;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;

import androidx.core.content.FileProvider;

import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;
import org.robolectric.annotation.Implementation;
import org.robolectric.annotation.Implements;
import org.robolectric.shadows.ShadowActivity;
import org.robolectric.shadows.ShadowLooper;
import org.robolectric.shadows.ShadowWebView;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.lang.reflect.Proxy;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLConnection;
import java.net.URLStreamHandler;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * The app's own code on a simulated Android 14 (Robolectric), without a phone (0.87.0). The page is not there: a test looks at what the
 * app asks of it, and answers in its place. The page's side of it is tested in tests/browser.js (groups "back" and "opened").
 * GitHub runs these for every pull request (.github/workflows/tests.yml, job "app").
 */
@RunWith(RobolectricTestRunner.class)
@Config(sdk = 34, shadows = MainActivityTest.Timers.class)
public class MainActivityTest {
    private static final String RELEASES = "https://github.com/hufle-beep/Selene-loop/releases/download/";
    private static final String JSON = "{\"v\":9}";

    /** The activity as it is, but it remembers being sent to the background. */
    public static class Watched extends MainActivity {
        int left = 0;
        @Override public boolean moveTaskToBack(boolean nonRoot) { left++; return true; }
    }

    /** The WebView, which also remembers whether its timers rest. */
    @Implements(WebView.class)
    public static class Timers extends ShadowWebView {
        static boolean rest;
        @Implementation protected void pauseTimers() { rest = true; }
        @Implementation protected void resumeTimers() { rest = false; }
    }

    /** Stands in for the net: address -> {code, where it leads or what it holds}. Nothing in these tests goes out. */
    private static final Map<String, Object[]> NET = new HashMap<>();
    private static final List<String> ASKED = new ArrayList<>();

    @BeforeClass
    public static void noNet() {
        try {
            URL.setURLStreamHandlerFactory(p -> !p.startsWith("http") ? null : new URLStreamHandler() {
                @Override protected URLConnection openConnection(URL u) {
                    final Object[] a = NET.getOrDefault(u.toString(), new Object[]{404, ""});
                    ASKED.add(u.toString());
                    return new HttpURLConnection(u) {
                        @Override public int getResponseCode() { return (Integer) a[0]; }
                        @Override public String getHeaderField(String k) { return "Location".equals(k) && (Integer) a[0] / 100 == 3 ? (String) a[1] : null; }
                        @Override public long getContentLengthLong() { return ((String) a[1]).length(); }
                        @Override public InputStream getInputStream() { return new ByteArrayInputStream(((String) a[1]).getBytes(StandardCharsets.UTF_8)); }
                        @Override public void disconnect() { }
                        @Override public boolean usingProxy() { return false; }
                        @Override public void connect() { }
                    };
                }
            });
        } catch (Error alreadyThere) { }
    }

    /** FileProvider keeps the app's folder for as long as the program runs. On a phone it never changes; here every test has a new one. */
    @Before public void newFolder() throws Exception {
        for (Field f : FileProvider.class.getDeclaredFields()) {
            if (!Modifier.isStatic(f.getModifiers()) || !Map.class.isAssignableFrom(f.getType())) continue;
            f.setAccessible(true);
            ((Map<?, ?>) f.get(null)).clear();
        }
    }

    private ActivityController<Watched> c;
    private Watched a;
    private WebView w;

    private void start(Intent i) {
        c = Robolectric.buildActivity(Watched.class, i).setup();
        a = c.get();
        w = (WebView) ((ViewGroup) a.findViewById(android.R.id.content)).getChildAt(0);
    }

    private void pageLoaded() { shadowOf(w).getWebViewClient().onPageFinished(w, ""); }

    private String asked() { return String.valueOf(shadowOf(w).getLastEvaluatedJavascript()); }

    private void answer(String s) { shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue(s); }

    private void bridge(String name, String... x) throws Exception {
        Object b = shadowOf(w).getJavascriptInterface("AndroidBridge");
        Class<?>[] t = new Class<?>[x.length];
        Arrays.fill(t, String.class);
        Method m = b.getClass().getDeclaredMethod(name, t);
        m.setAccessible(true);
        m.invoke(b, (Object[]) x);
        ShadowLooper.idleMainLooper();
    }

    /** Waits for work done beside the screen. */
    private void until(java.util.concurrent.Callable<Boolean> ok) throws Exception {
        for (int i = 0; i < 500 && !ok.call(); i++) { Thread.sleep(10); ShadowLooper.idleMainLooper(); }
        assertTrue("nothing came; last asked of the page: " + asked(), ok.call());
    }

    private ShadowActivity.IntentForResult picker() { return shadowOf(a).getNextStartedActivityForResult(); }

    // ----- the back button -----

    @Test public void backAsksThePageAndStaysWhenItTookAStep() {
        start(null);
        a.onBackPressed();
        assertTrue(asked(), asked().contains("window.onBack()"));
        answer("true");
        ShadowLooper.runUiThreadTasksIncludingDelayedTasks();
        assertEquals(0, a.left);
    }

    @Test public void backLeavesOnceWhenThePageHasNoStepLeft() {
        for (String no : new String[]{"false", "null"}) {   // null: the page could not answer
            start(null);
            a.onBackPressed();
            assertEquals(0, a.left);
            answer(no);
            assertEquals(1, a.left);
            ShadowLooper.runUiThreadTasksIncludingDelayedTasks();
            assertEquals(1, a.left);
            assertFalse(a.isFinishing());
        }
    }

    @Test public void backLeavesWhenThePageHangs() {
        start(null);
        a.onBackPressed();
        ShadowLooper.idleMainLooper(300, java.util.concurrent.TimeUnit.MILLISECONDS);
        assertEquals(0, a.left);
        ShadowLooper.idleMainLooper(700, java.util.concurrent.TimeUnit.MILLISECONDS);
        assertEquals(1, a.left);
        answer("false");
        assertEquals(1, a.left);
    }

    // ----- a save opened from the phone's files -----

    private Intent file(String action, String text) {
        Uri u = Uri.parse("content://files/" + Math.abs(text.hashCode()));
        shadowOf(RuntimeEnvironment.getApplication().getContentResolver()).registerInputStreamSupplier(u, () -> new ByteArrayInputStream(text.getBytes(StandardCharsets.UTF_8)));
        return Intent.ACTION_SEND.equals(action) ? new Intent(action).putExtra(Intent.EXTRA_STREAM, u) : new Intent(action).setData(u);
    }

    private static final String OPENED = "window.onOpenFile(\"{\\\"v\\\":9}\")";

    @Test public void aSaveThatStartsTheAppWaitsForThePage() throws Exception {
        start(file(Intent.ACTION_VIEW, JSON));
        Thread.sleep(200);
        ShadowLooper.idleMainLooper();
        assertFalse(asked(), asked().contains("onOpenFile"));
        pageLoaded();
        until(() -> asked().contains(OPENED));
        c.pause();
        String last = asked();
        pageLoaded();   // the page is loaded anew: the file was handed over before
        assertEquals(last, asked());
    }

    @Test public void aSaveOpensInTheRunningApp() throws Exception {
        start(null);
        pageLoaded();
        c.newIntent(file(Intent.ACTION_VIEW, JSON));
        until(() -> asked().contains(OPENED));
    }

    @Test public void aSaveCanBeShared() throws Exception {
        start(null);
        pageLoaded();
        c.newIntent(file(Intent.ACTION_SEND, JSON));
        until(() -> asked().contains(OPENED));
    }

    @Test public void aFileTooLargeOrUnreadableArrivesEmpty() throws Exception {
        char[] much = new char[5100000];
        Arrays.fill(much, 'x');
        start(null);
        pageLoaded();
        c.newIntent(file(Intent.ACTION_VIEW, new String(much)));
        until(() -> asked().contains("onOpenFile(\"\")"));
        Uri u = Uri.parse("content://files/broken");
        shadowOf(RuntimeEnvironment.getApplication().getContentResolver()).registerInputStreamSupplier(u, () -> new InputStream() {
            @Override public int read() throws IOException { throw new IOException("gone"); }
        });
        c.pause();
        assertFalse(asked().contains("onOpenFile"));
        c.newIntent(new Intent(Intent.ACTION_VIEW, u));
        until(() -> asked().contains("onOpenFile(\"\")"));
    }

    @Test public void otherWaysInOpenNothing() throws Exception {
        Intent old = file(Intent.ACTION_VIEW, JSON).addFlags(Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY);
        start(null);
        pageLoaded();
        for (Intent i : new Intent[]{old, new Intent(Intent.ACTION_MAIN), new Intent(Intent.ACTION_VIEW), new Intent(Intent.ACTION_SEND), new Intent(Intent.ACTION_VIEW, Uri.parse("file:///data/x.json"))}) {
            c.newIntent(i);
            Thread.sleep(60);
            ShadowLooper.idleMainLooper();
            assertFalse(i + ": " + asked(), asked().contains("onOpenFile"));
        }
    }

    // ----- what the app did before -----

    @Test public void itLoadsTheGameAndNoFilesOfThePhone() {
        start(null);
        assertEquals("https://appassets.androidplatform.net/assets/index.html", shadowOf(w).getLastLoadedUrl());
        assertFalse(w.getSettings().getAllowFileAccess());
        assertFalse(w.getSettings().getAllowContentAccess());
        assertTrue(w.getSettings().getDomStorageEnabled());
    }

    @Test public void leavingSavesTheGame() {
        start(null);
        c.pause();
        assertEquals("try{window.dispatchEvent(new Event('pagehide'))}catch(e){}", asked());
    }

    @Test public void theClockRestsInTheBackgroundOnceTheGameIsSaved() {
        start(null);
        assertFalse(Timers.rest);
        c.pause();
        assertFalse("not before the save", Timers.rest);
        answer("null");
        assertTrue(Timers.rest);
        c.resume();
        assertFalse(Timers.rest);
        c.pause();
        ValueCallback<String> late = shadowOf(w).getLastEvaluatedJavascriptCallback();
        c.resume();
        late.onReceiveValue("null");
        assertFalse("back before the save was done", Timers.rest);
    }

    @Test public void aSaveIsWrittenWhereTheOwnerChose() throws Exception {
        start(null);
        bridge("exportFile", "a.json", JSON);
        ShadowActivity.IntentForResult r = picker();
        assertEquals(Intent.ACTION_CREATE_DOCUMENT, r.intent.getAction());
        assertEquals("a.json", r.intent.getStringExtra(Intent.EXTRA_TITLE));
        Uri u = Uri.parse("content://files/a.json");
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        shadowOf(a.getContentResolver()).registerOutputStream(u, out);
        shadowOf(a).receiveResult(r.intent, Activity.RESULT_OK, new Intent().setData(u));
        assertEquals(JSON, out.toString("UTF-8"));
        assertTrue(asked(), asked().contains("onAndroidExport(true,\"a.json\")"));
    }

    @Test public void aSaveNotWrittenIsTold() throws Exception {
        start(null);
        bridge("exportFile", "a.json", JSON);
        ShadowActivity.IntentForResult r = picker();
        String was = asked();
        shadowOf(a).receiveResult(r.intent, Activity.RESULT_CANCELED, null);
        assertEquals(was, asked());
    }

    @Test public void onlyTheNewestSharedFileIsKept() throws Exception {
        start(null);
        bridge("shareFile", "a.json", "1");
        assertEquals(Intent.ACTION_CHOOSER, shadowOf(a).getNextStartedActivity().getAction());
        bridge("shareFile", "b/../c.json", "2");
        assertEquals(Intent.ACTION_CHOOSER, shadowOf(a).getNextStartedActivity().getAction());
        File[] f = new File(a.getCacheDir(), "shares").listFiles();
        assertNotNull(f);
        assertEquals(1, f.length);
        assertEquals("b_.._c.json", f[0].getName());
    }

    @Test public void aChosenFileReachesThePage() {
        start(null);
        Uri[][] got = new Uri[1][];
        assertTrue(shadowOf(w).getWebChromeClient().onShowFileChooser(w, (ValueCallback<Uri[]>) x -> got[0] = x, null));
        shadowOf(a).receiveResult(picker().intent, Activity.RESULT_OK, new Intent().setData(Uri.parse("content://files/s")));
        assertEquals("content://files/s", got[0][0].toString());
        got[0] = new Uri[0];
        shadowOf(w).getWebChromeClient().onShowFileChooser(w, (ValueCallback<Uri[]>) x -> got[0] = x, null);
        shadowOf(a).receiveResult(picker().intent, Activity.RESULT_CANCELED, null);
        assertNull("the page hears of it, or it would never ask again", got[0]);
    }

    @Test public void linksLeaveForTheBrowserAndTheGameStays() {
        start(null);
        for (String[] x : new String[][]{{"https://github.com/x", "true"}, {"https://appassets.androidplatform.net/assets/index.html", "false"}}) {
            WebResourceRequest q = (WebResourceRequest) Proxy.newProxyInstance(getClass().getClassLoader(), new Class<?>[]{WebResourceRequest.class}, (p, m, v) -> "getUrl".equals(m.getName()) ? Uri.parse(x[0]) : null);
            assertEquals(x[1], String.valueOf(shadowOf(w).getWebViewClient().shouldOverrideUrlLoading(w, q)));
        }
        assertEquals("https://github.com/x", shadowOf(a).getNextStartedActivity().getDataString());
        assertNull(shadowOf(a).getNextStartedActivity());
    }

    // ----- updates -----

    @Test public void updatesComeFromThisRepositoryOnly() throws Exception {
        start(null);
        ASKED.clear();
        for (String u : new String[]{"https://github.com/x.apk", "https://github.com/someone/else/releases/download/x.apk"}) {
            bridge("downloadUpdate", u);
            assertTrue(asked(), asked().contains("Not a Selene Loop download"));
        }
        Thread.sleep(100);
        assertTrue(ASKED.toString(), ASKED.isEmpty());
    }

    @Test public void anUpdateFollowsGitHubToItsFileAndInstalls() throws Exception {
        start(null);
        shadowOf(a.getPackageManager()).setCanRequestPackageInstalls(true);
        NET.put(RELEASES + "a.apk", new Object[]{302, "https://github.com/1"});
        NET.put("https://github.com/1", new Object[]{301, "/2"});
        NET.put("https://github.com/2", new Object[]{200, "the app"});
        bridge("downloadUpdate", RELEASES + "a.apk");
        until(() -> asked().contains("Installer opened"));
        Intent i = shadowOf(a).getNextStartedActivity();
        assertEquals("application/vnd.android.package-archive", i.getType());
        assertEquals("the app", new String(java.nio.file.Files.readAllBytes(new File(a.getCacheDir(), "updates/SeleneLoop.apk").toPath()), StandardCharsets.UTF_8));
    }

    @Test public void aMissingUpdateIsNotInstalled() throws Exception {
        start(null);
        bridge("downloadUpdate", RELEASES + "none.apk");
        until(() -> asked().contains("answered 404"));   // js/app.js looks for these words and tries again
        assertNull(shadowOf(a).getNextStartedActivity());
    }

    @Test public void installingAsksForThePermissionFirst() throws Exception {
        start(null);
        shadowOf(a.getPackageManager()).setCanRequestPackageInstalls(false);
        NET.put(RELEASES + "b.apk", new Object[]{200, "the app"});
        bridge("downloadUpdate", RELEASES + "b.apk");
        until(() -> asked().contains("\"permission\""));
        ShadowActivity.IntentForResult r = picker();
        assertEquals(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, r.intent.getAction());
        shadowOf(a.getPackageManager()).setCanRequestPackageInstalls(true);
        shadowOf(a).receiveResult(r.intent, 0, null);
        assertEquals("application/vnd.android.package-archive", shadowOf(a).getNextStartedActivity().getType());
    }

    @Test public void aStateKeptByAndroidOpensNoFileAgain() throws Exception {
        Bundle kept = new Bundle();
        c = Robolectric.buildActivity(Watched.class, file(Intent.ACTION_VIEW, JSON)).create(kept).start().resume();
        a = c.get();
        w = (WebView) ((ViewGroup) a.findViewById(android.R.id.content)).getChildAt(0);
        pageLoaded();
        Thread.sleep(100);
        ShadowLooper.idleMainLooper();
        assertFalse(asked(), asked().contains("onOpenFile"));
    }
}
