# BAISM-CW-4 — Frida bypasses (MobileSecLab)

Rozwiązanie zadania 4 z przedmiotu **Bezpieczeństwo aplikacji i systemów mobilnych**.
Dynamiczna instrumentacja aplikacji Android `com.mobilesec.lab` (MobileSecLab) przy pomocy
frameworka **Frida** — bez modyfikacji pliku APK.

## Zawartość

| Plik | Opis |
|------|------|
| `01_root_bypass.js` | Hook #1 — obejście detekcji roota: `RootDetector.isDeviceRooted()` zwraca `TRUE` → wymuszamy `FALSE`. |
| `02_url_bypass.js`  | Hook #2 — podmiana URL z `securecopanyserver.pl` na `my.evil.tld`; sekret odczytany z prywatnego pola przez **refleksję**. |
| `bypass.js`         | Oba hooki w jednym skrypcie (zalecane — spełnia warunek wyświetlenia `hacked.jpg`). |

## Cele hooków

- `com.mobilesec.lab.RootDetector.isDeviceRooted() : Boolean`
- `com.mobilesec.lab.Networking.prepareUrlToSendDataToSecureServer() : String`

## Uruchomienie

```bash
# frida-server (17.4.1, arm64) na emulatorze
adb push frida-server-17.4.1-android-arm64 /data/local/tmp/frida-server
adb shell "chmod 755 /data/local/tmp/frida-server"
adb shell "su -c '/data/local/tmp/frida-server &'"

# tryb spawn (zalecany)
frida -U -f com.mobilesec.lab -l bypass.js

# lub attach do działającej aplikacji
frida -U -l bypass.js MobileSecLab
```

> Wersja klienta `frida` musi być zgodna z `frida-server` (17.4.1).

## Uwaga

Kod służy wyłącznie do celów edukacyjnych w ramach laboratorium z bezpieczeństwa
aplikacji mobilnych, na celowo podatnej aplikacji MobileSecLab.
