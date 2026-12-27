package com.drdersh.pos;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.Settings;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.JsPromptResult;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;

import java.util.HashSet;
import java.util.Set;

public class MainActivity extends Activity {

    private static final String POS_URL =
            "https://ahmedyasta2008-netizen.github.io/dr-dersh-menu/admin.html";
    private static final int REQ_POST_NOTIF = 1001;

    private WebView webView;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            window.setStatusBarColor(Color.parseColor("#0B0B0E"));
            window.setNavigationBarColor(Color.parseColor("#0B0B0E"));
        }

        OrderMonitorService.ensureChannels(this);
        requestNotificationPermissionIfNeeded();
        // Auto-start background service immediately if staff PIN was previously saved
        OrderMonitorService.startMonitor(this);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0B0B0E"));
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidPosBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleExternalUrl(request.getUrl().toString());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleExternalUrl(url);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsAlert(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("كاشير دكتور درش")
                        .setMessage(message)
                        .setPositiveButton("حسناً", (d, w) -> result.confirm())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsPrompt(
                    WebView view,
                    String url,
                    String message,
                    String defaultValue,
                    final JsPromptResult result
            ) {
                final EditText input = new EditText(MainActivity.this);
                input.setText(defaultValue);
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("كاشير دكتور درش")
                        .setMessage(message)
                        .setView(input)
                        .setPositiveButton("حفظ", (d, w) -> result.confirm(input.getText().toString()))
                        .setNegativeButton("إلغاء", (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }
        });

        webView.loadUrl(POS_URL);
    }

    private void requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= 33) {
            if (checkSelfPermission("android.permission.POST_NOTIFICATIONS")
                    != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, REQ_POST_NOTIF);
            }
        }
    }

    private boolean isBatteryOptimizationIgnored() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            return pm != null && pm.isIgnoringBatteryOptimizations(getPackageName());
        }
        return true;
    }

    @SuppressLint("BatteryLife")
    private void promptIgnoreBatteryOptimization() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !isBatteryOptimizationIgnored()) {
            try {
                Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                intent.setData(Uri.parse("package:" + getPackageName()));
                startActivity(intent);
            } catch (Exception e) {
                try {
                    startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS));
                } catch (Exception ignored) {
                }
            }
        }
    }

    private boolean handleExternalUrl(String url) {
        if (url == null) return false;
        if (url.startsWith("tel:")
                || url.startsWith("whatsapp:")
                || url.contains("api.whatsapp.com")
                || url.contains("wa.me")) {
            try {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                startActivity(intent);
            } catch (Exception ignored) {
            }
            return true;
        }
        return false;
    }

    public class AndroidBridge {
        @JavascriptInterface
        public void startBackgroundMonitor(final String pin) {
            if (pin == null || pin.trim().isEmpty()) return;
            SharedPreferences prefs = getSharedPreferences(OrderMonitorService.PREFS_NAME, Context.MODE_PRIVATE);
            prefs.edit().putString(OrderMonitorService.KEY_PIN, pin.trim()).apply();
            runOnUiThread(() -> OrderMonitorService.startMonitor(getApplicationContext()));
        }

        @JavascriptInterface
        public void stopBackgroundMonitor() {
            SharedPreferences prefs = getSharedPreferences(OrderMonitorService.PREFS_NAME, Context.MODE_PRIVATE);
            prefs.edit().remove(OrderMonitorService.KEY_PIN).apply();
            runOnUiThread(() -> OrderMonitorService.stopMonitor(getApplicationContext()));
        }

        @JavascriptInterface
        public void markOrderSeen(final String orderCode) {
            if (orderCode == null || orderCode.trim().isEmpty()) return;
            SharedPreferences prefs = getSharedPreferences(OrderMonitorService.PREFS_NAME, Context.MODE_PRIVATE);
            Set<String> existing = prefs.getStringSet(OrderMonitorService.KEY_SEEN_IDS, null);
            Set<String> updated = existing != null ? new HashSet<>(existing) : new HashSet<>();
            updated.add(orderCode.trim());
            prefs.edit()
                    .putBoolean(OrderMonitorService.KEY_INITIALIZED, true)
                    .putStringSet(OrderMonitorService.KEY_SEEN_IDS, updated)
                    .apply();
        }

        @JavascriptInterface
        public boolean isBatteryIgnored() {
            return isBatteryOptimizationIgnored();
        }

        @JavascriptInterface
        public void requestIgnoreBatteryOptimization() {
            runOnUiThread(MainActivity.this::promptIgnoreBatteryOptimization);
        }

        @JavascriptInterface
        public void notifyNewOrder(final String title, final String body) {
            runOnUiThread(() -> OrderMonitorService.postOrderAlert(
                    getApplicationContext(),
                    String.valueOf(System.currentTimeMillis()),
                    title,
                    body
            ));
        }

        @JavascriptInterface
        public void notifyOrderWithCode(final String orderCode, final String title, final String body) {
            runOnUiThread(() -> OrderMonitorService.postOrderAlert(
                    getApplicationContext(),
                    orderCode != null && !orderCode.isEmpty() ? orderCode : String.valueOf(System.currentTimeMillis()),
                    title,
                    body
            ));
        }

        @JavascriptInterface
        public void playOrderSound() {
            runOnUiThread(() -> OrderMonitorService.playSoundAndVibrate(getApplicationContext()));
        }

        @JavascriptInterface
        public void requestNotifPermission() {
            runOnUiThread(MainActivity.this::requestNotificationPermissionIfNeeded);
        }

        @JavascriptInterface
        public void printReceipt() {
            runOnUiThread(() -> {
                try {
                    PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                    if (pm != null && webView != null) {
                        PrintDocumentAdapter adapter =
                                webView.createPrintDocumentAdapter("DrDershOrderReceipt");
                        pm.print("فاتورة طلب دكتور درش", adapter, new PrintAttributes.Builder().build());
                    }
                } catch (Exception ignored) {
                }
            });
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
