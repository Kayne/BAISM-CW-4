/*
 * BAISM CW-4 — Hook #1: obejście detekcji roota
 * ------------------------------------------------------------
 * Cel        : com.mobilesec.lab.RootDetector.isDeviceRooted()
 * Problem    : metoda jest na sztywno zwraca `true` (patrz MainActivity.kt),
 *              przez co aplikacja zawsze twierdzi, ze urzadzenie jest zrootowane.
 * Dzialanie  : dynamicznie podmieniamy implementacje tak, aby zawsze
 *              zwracala `false` (TRUE -> FALSE).
 *
 * Uruchomienie:
 *   frida -U -f com.mobilesec.lab -l 01_root_bypass.js
 */

Java.perform(function () {
    // Pobieramy wrapper klasy (RootDetector to w Kotlinie `object`,
    // w bajtkodzie zwykla klasa com.mobilesec.lab.RootDetector).
    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");

    // Nadpisujemy implementacje metody bezargumentowej isDeviceRooted():Boolean
    RootDetector.isDeviceRooted.implementation = function () {
        // Z analizy statycznej wiemy, ze oryginal zawsze zwraca `true`.
        console.log("[Hook#1] isDeviceRooted() wywolane -> wymuszam FALSE (oryginalnie TRUE)");
        return false;
    };

    console.log("[Hook#1] Hook detekcji roota zainstalowany.");
});
