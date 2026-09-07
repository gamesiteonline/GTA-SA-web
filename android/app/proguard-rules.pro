# Keep WebView JavaScript bridge methods if the app adds one in the future.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
