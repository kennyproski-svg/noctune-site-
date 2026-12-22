# Noctune para Android

Este proyecto empaqueta la versión web de Noctune en una aplicación Android usando Capacitor.

## Generar APK desde GitHub

1. Abre la pestaña **Actions** del repositorio.
2. Selecciona **Build Noctune Android APK**.
3. Pulsa **Run workflow** en la rama `android-app`.
4. Cuando termine correctamente, abre la ejecución y descarga el artefacto **Noctune-debug-apk**.
5. Dentro del ZIP encontrarás `app-debug.apk`.

También se ejecuta automáticamente cuando cambian los archivos de la app en la rama `android-app`.

## Generar localmente

Requisitos: Node.js 20, Android Studio y JDK 17.

```bash
npm install
npm run prepare:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

El APK de depuración queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Importante

- La rama `main` y la web publicada se mantienen separadas de esta preparación Android.
- Este flujo genera un APK de depuración para pruebas, no una versión firmada de distribución.
- La app usa el mismo código web; las funciones que requieren servicios externos o modelos descargables siguen teniendo esos requisitos.
- La compilación correcta no sustituye las pruebas en un teléfono Android real. Antes de distribuir, hay que probar selección de archivos, audio, permisos, reproducción en segundo plano, letras y funcionamiento sin conexión.
