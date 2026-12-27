package com.drdersh.pos;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class OrderMonitorService extends Service {

    public static final String PREFS_NAME = "drdersh_pos_prefs";
    public static final String KEY_PIN = "staff_pin";
    public static final String KEY_SEEN_IDS = "seen_order_ids";
    public static final String KEY_INITIALIZED = "orders_initialized";

    public static final String ACTION_START = "com.drdersh.pos.ACTION_START";
    public static final String ACTION_STOP = "com.drdersh.pos.ACTION_STOP";

    public static final String CHANNEL_ALERTS = "dr_dersh_new_orders_v2";
    public static final String CHANNEL_BG = "dr_dersh_bg_service";
    private static final int FG_NOTIFICATION_ID = 1;

    private static final String SUPABASE_RPC_URL =
            "https://kohnhmnbsgkvynhkqhva.supabase.co/rest/v1/rpc/pos_get_orders";
    private static final String SUPABASE_PUBLISHABLE_KEY =
            "sb_publishable_n2bmKYTI59yhpIJF_07SpA_RXwTJPcv";

    private static final long POLL_INTERVAL_SECONDS = 8L;

    private ScheduledExecutorService scheduler;
    private volatile boolean isRunning = false;
    private PowerManager.WakeLock wakeLock;

    public static void ensureChannels(Context ctx) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;

            Uri soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            AudioAttributes audioAttrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();

            NotificationChannel alertChannel = new NotificationChannel(
                    CHANNEL_ALERTS,
                    "طلبات دكتور درش الجديدة",
                    NotificationManager.IMPORTANCE_HIGH
            );
            alertChannel.setDescription("تنبيه فوري بصوت واهتزاز عند وصول أي طلب جديد حتى عند إغلاق التطبيق");
            alertChannel.enableLights(true);
            alertChannel.setLightColor(Color.parseColor("#F7941D"));
            alertChannel.enableVibration(true);
            alertChannel.setVibrationPattern(new long[]{0, 400, 150, 400, 150, 400});
            alertChannel.setSound(soundUri, audioAttrs);
            alertChannel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(alertChannel);

            NotificationChannel bgChannel = new NotificationChannel(
                    CHANNEL_BG,
                    "خدمة استقبال الطلبات بالخلفية",
                    NotificationManager.IMPORTANCE_LOW
            );
            bgChannel.setDescription("تُبقي التطبيق متصلاً لاستقبال إشعارات الطلبات الجديدة");
            bgChannel.setSound(null, null);
            bgChannel.enableVibration(false);
            bgChannel.setShowBadge(false);
            nm.createNotificationChannel(bgChannel);
        }
    }

    public static void startMonitor(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String pin = prefs.getString(KEY_PIN, "");
        if (pin == null || pin.trim().isEmpty()) {
            return;
        }
        Intent intent = new Intent(ctx, OrderMonitorService.class);
        intent.setAction(ACTION_START);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                ctx.startForegroundService(intent);
            } else {
                ctx.startService(intent);
            }
        } catch (Exception ignored) {
        }
    }

    public static void stopMonitor(Context ctx) {
        Intent intent = new Intent(ctx, OrderMonitorService.class);
        intent.setAction(ACTION_STOP);
        try {
            ctx.startService(intent);
        } catch (Exception ignored) {
            ctx.stopService(new Intent(ctx, OrderMonitorService.class));
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        ensureChannels(this);
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (pm != null) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "DrDershPOS:OrderMonitor");
                wakeLock.setReferenceCounted(false);
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            stopPolling();
            stopForeground(true);
            stopSelf();
            return START_NOT_STICKY;
        }

        ensureChannels(this);
        Notification fgNotif = buildForegroundNotification();
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(FG_NOTIFICATION_ID, fgNotif, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC);
            } else {
                startForeground(FG_NOTIFICATION_ID, fgNotif);
            }
        } catch (Exception e) {
            try {
                startForeground(FG_NOTIFICATION_ID, fgNotif);
            } catch (Exception ignored) {
            }
        }

        startPolling();
        return START_STICKY;
    }

    private void startPolling() {
        if (isRunning && scheduler != null && !scheduler.isShutdown()) {
            return;
        }
        isRunning = true;
        try {
            if (wakeLock != null && !wakeLock.isHeld()) {
                wakeLock.acquire(10 * 60 * 1000L);
            }
        } catch (Exception ignored) {
        }

        scheduler = Executors.newSingleThreadScheduledExecutor();
        scheduler.scheduleWithFixedDelay(this::checkForNewOrdersSafely, 1, POLL_INTERVAL_SECONDS, TimeUnit.SECONDS);
    }

    private void stopPolling() {
        isRunning = false;
        if (scheduler != null) {
            scheduler.shutdownNow();
            scheduler = null;
        }
        try {
            if (wakeLock != null && wakeLock.isHeld()) {
                wakeLock.release();
            }
        } catch (Exception ignored) {
        }
    }

    private void checkForNewOrdersSafely() {
        HttpURLConnection conn = null;
        try {
            // Keep wake lock renewed gently while service is alive
            if (wakeLock != null && !wakeLock.isHeld()) {
                wakeLock.acquire(10 * 60 * 1000L);
            }

            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            String pin = prefs.getString(KEY_PIN, "");
            if (pin == null || pin.trim().isEmpty()) {
                return;
            }

            URL url = new URL(SUPABASE_RPC_URL);
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("POST");
            conn.setConnectTimeout(7000);
            conn.setReadTimeout(7000);
            conn.setDoOutput(true);
            conn.setRequestProperty("Content-Type", "application/json");
            conn.setRequestProperty("apikey", SUPABASE_PUBLISHABLE_KEY);

            JSONObject payload = new JSONObject();
            payload.put("p_pin", pin.trim());
            byte[] outBytes = payload.toString().getBytes(StandardCharsets.UTF_8);
            try (OutputStream os = conn.getOutputStream()) {
                os.write(outBytes);
                os.flush();
            }

            int code = conn.getResponseCode();
            if (code == 401 || code == 403) {
                return;
            }
            if (code < 200 || code >= 300) {
                return;
            }

            StringBuilder sb = new StringBuilder();
            try (BufferedReader br = new BufferedReader(
                    new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                String line;
                while ((line = br.readLine()) != null) {
                    sb.append(line);
                }
            }

            JSONArray rows = new JSONArray(sb.toString());
            boolean initialized = prefs.getBoolean(KEY_INITIALIZED, false);
            Set<String> savedSeen = prefs.getStringSet(KEY_SEEN_IDS, null);
            Set<String> seen = savedSeen != null ? new HashSet<>(savedSeen) : new HashSet<>();

            boolean changed = false;

            if (!initialized) {
                for (int i = 0; i < rows.length(); i++) {
                    JSONObject o = rows.optJSONObject(i);
                    if (o == null) continue;
                    String orderCode = o.optString("order_code", "");
                    if (!orderCode.isEmpty()) {
                        seen.add(orderCode);
                    }
                }
                prefs.edit()
                        .putBoolean(KEY_INITIALIZED, true)
                        .putStringSet(KEY_SEEN_IDS, seen)
                        .apply();
                return;
            }

            for (int i = 0; i < rows.length(); i++) {
                JSONObject o = rows.optJSONObject(i);
                if (o == null) continue;
                String orderCode = o.optString("order_code", "");
                if (orderCode.isEmpty()) continue;

                if (!seen.contains(orderCode)) {
                    seen.add(orderCode);
                    changed = true;

                    String status = o.optString("status", "new");
                    if ("new".equals(status)) {
                        String custName = o.optString("customer_name", "عميل جديد");
                        String custPhone = o.optString("customer_phone", "");
                        String mode = o.optString("order_mode", "delivery");
                        int total = o.optInt("total", 0);
                        String modeAr = "delivery".equals(mode) ? "توصيل" : "استلام من الفرع";
                        String title = "🍔 طلب جديد #" + orderCode + " — " + total + " ج.م";
                        String body = custName + " (" + modeAr + ")"
                                + (custPhone.isEmpty() ? "" : " • " + custPhone);
                        postOrderAlert(this, orderCode, title, body);
                    }
                }
            }

            if (changed) {
                // Keep set bounded to latest 300 IDs
                if (seen.size() > 300) {
                    Set<String> trimmed = new HashSet<>();
                    for (int i = 0; i < rows.length(); i++) {
                        JSONObject o = rows.optJSONObject(i);
                        if (o != null) {
                            String oc = o.optString("order_code", "");
                            if (!oc.isEmpty()) trimmed.add(oc);
                        }
                    }
                    seen = trimmed;
                }
                prefs.edit().putStringSet(KEY_SEEN_IDS, seen).apply();
            }
        } catch (Exception ignored) {
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
    }

    private Notification buildForegroundNotification() {
        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pi = PendingIntent.getActivity(this, 0, openIntent, piFlags);

        Notification.Builder builder;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            builder = new Notification.Builder(this, CHANNEL_BG);
        } else {
            builder = new Notification.Builder(this);
            builder.setPriority(Notification.PRIORITY_LOW);
        }

        return builder
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("كاشير درش يعمل في الخلفية")
                .setContentText("متصل الآن لإرسال صوت وإشعار مع كل طلب جديد")
                .setOngoing(true)
                .setContentIntent(pi)
                .build();
    }

    public static void postOrderAlert(Context ctx, String tag, String title, String body) {
        try {
            ensureChannels(ctx);
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;

            Intent openIntent = new Intent(ctx, MainActivity.class);
            openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
            PendingIntent pendingIntent = PendingIntent.getActivity(ctx, tag.hashCode(), openIntent, piFlags);

            Notification.Builder builder;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                builder = new Notification.Builder(ctx, CHANNEL_ALERTS);
            } else {
                builder = new Notification.Builder(ctx);
                builder.setDefaults(Notification.DEFAULT_ALL);
                builder.setPriority(Notification.PRIORITY_MAX);
            }

            builder.setSmallIcon(R.mipmap.ic_launcher)
                    .setContentTitle(title)
                    .setContentText(body)
                    .setStyle(new Notification.BigTextStyle().bigText(body))
                    .setAutoCancel(true)
                    .setCategory(Notification.CATEGORY_EVENT)
                    .setVisibility(Notification.VISIBILITY_PUBLIC)
                    .setContentIntent(pendingIntent);

            int notifId = Math.abs(tag.hashCode() % 100000) + 10;
            nm.notify(tag, notifId, builder.build());
            playSoundAndVibrate(ctx);
        } catch (Exception ignored) {
        }
    }

    public static void playSoundAndVibrate(Context ctx) {
        try {
            Uri soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            if (soundUri != null) {
                Ringtone ringtone = RingtoneManager.getRingtone(ctx.getApplicationContext(), soundUri);
                if (ringtone != null) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                        ringtone.setVolume(1.0f);
                    }
                    ringtone.play();
                }
            }
        } catch (Exception ignored) {
        }
        try {
            Vibrator vib = (Vibrator) ctx.getSystemService(Context.VIBRATOR_SERVICE);
            if (vib != null && vib.hasVibrator()) {
                long[] pattern = new long[]{0, 400, 150, 400, 150, 400};
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    vib.vibrate(VibrationEffect.createWaveform(pattern, -1));
                } else {
                    vib.vibrate(pattern, -1);
                }
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        // Schedule automatic service restart if cashier swipes the app away
        try {
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            String pin = prefs.getString(KEY_PIN, "");
            if (pin != null && !pin.trim().isEmpty()) {
                Intent restartIntent = new Intent(getApplicationContext(), BootReceiver.class);
                restartIntent.setAction("com.drdersh.pos.RESTART_MONITOR");
                int flags = PendingIntent.FLAG_ONE_SHOT;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    flags |= PendingIntent.FLAG_IMMUTABLE;
                }
                PendingIntent pi = PendingIntent.getBroadcast(getApplicationContext(), 99, restartIntent, flags);
                AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                if (am != null) {
                    long triggerAt = SystemClock.elapsedRealtime() + 2500L;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
                    } else {
                        am.set(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
                    }
                }
            }
        } catch (Exception ignored) {
        }
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        stopPolling();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
