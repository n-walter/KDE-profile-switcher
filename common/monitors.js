// Gives the performance monitors added by layout.js the profile's colours. Runs on every apply.
// Only widgets that layout.js marked are changed, not monitors you added yourself.
var COLORS = {
    "cpu/all/usage": "{{rgb:blue}}",
    "memory/physical/usedPercent": "{{rgb:purple}}",
    "gpu/all/usage": "{{rgb:orange}}",
    "network/all/download": "{{rgb:green}}",
    "network/all/upload": "{{rgb:yellow}}"
};
panels().concat(desktops()).forEach(function (place) {
    place.widgets().forEach(function (w) {
        if (w.type.indexOf("org.kde.plasma.systemmonitor") !== 0) return;
        w.currentConfigGroup = ["DesktopProfiles"];
        if (String(w.readConfig("monitor", "")) !== "true") return;
        w.currentConfigGroup = ["SensorColors"];
        for (var sensor in COLORS) w.writeConfig(sensor, COLORS[sensor]);
        w.reloadConfig();
    });
});
