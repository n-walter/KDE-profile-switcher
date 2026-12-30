// Rebuilds the panels: the same one on every connected screen. Existing panels are removed.
// Widgets are listed left to right: [type, { config group: { key: value } }].
// A group inside a group is written "Outer|Inner".

// Plasma's own system monitor widgets, as line charts: small in the panels, large on the
// desktop with a title, legend and scale. monitors.js sets their colours.
function monitor(type, title, sensors, percent, large) {
    return [type, {
        Appearance: { chartFace: "org.kde.ksysguard.linechart", title: title },
        Sensors: {
            highPrioritySensorIds: JSON.stringify(sensors), totalSensors: JSON.stringify(sensors.slice(0, 1)),
            lowPrioritySensorIds: "[]"
        },
        "org.kde.ksysguard.linechart|General": {
            rangeAutoY: !percent, rangeFromY: 0, rangeToY: 100, lineChartFillOpacity: 30,
            showLegend: true, showGridLines: large, showYAxisLabels: large
        },
        SensorLabels: {
            "cpu/all/usage": "Usage", "memory/physical/usedPercent": "Used", "gpu/all/usage": "Usage",
            "network/all/download": "Down", "network/all/upload": "Up"
        },
        DesktopProfiles: { monitor: true }
    }];
}
function monitors(large) {
    var list = [
        monitor("org.kde.plasma.systemmonitor.cpu", "CPU", ["cpu/all/usage"], true, large),
        monitor("org.kde.plasma.systemmonitor.memory", "RAM", ["memory/physical/usedPercent"], true, large)
    ];
    if ({{has_gpu}}) list.push(monitor("org.kde.plasma.systemmonitor", "GPU", ["gpu/all/usage"], true, large));
    list.push(monitor("org.kde.plasma.systemmonitor.net", "Network",
        ["network/all/download", "network/all/upload"], false, large));
    return list;
}

var PANEL = {
    location: "top", height: 40, floating: true,
    widgets: [
        ["org.kde.plasma.kickoff", {
            General: { icon: "{{menu_icon}}" }, Shortcuts: { global: "Alt+F1" }
        }],
        ["org.kde.plasma.pager", { General: { displayedText: "Number" } }],
        ["org.kde.plasma.icontasks", { General: {
            groupingStrategy: 0, indicateAudioStreams: false, launchers: "",
            sortingStrategy: 2, wheelEnabled: false
        } }],
        ["org.kde.plasma.marginsseparator"]
    ].concat(monitors(false), [
        ["org.kde.plasma.systemtray", { General: { shownItems: "org.kde.plasma.battery" } }],
        ["org.kde.plasma.digitalclock", { Appearance: { showSeconds: 2 } }],
        ["org.kde.plasma.showdesktop"]
    ])
};

function cfg(w, group, values) {
    w.currentConfigGroup = group.split("|");
    for (var k in values) w.writeConfig(k, values[k]);
    w.reloadConfig();
}
panels().forEach(function (p) { p.remove(); });

for (var s = 0; s < screenCount; s++) {
    var p = new Panel;
    p.screen = s;
    p.location = PANEL.location;
    p.height = PANEL.height;
    p.floating = PANEL.floating;
    PANEL.widgets.forEach(function (entry) {
        var w = p.addWidget(entry[0]);
        if (!w) return;     // not installed
        for (var group in entry[1] || {}) cfg(w, group, entry[1][group]);
    });
}

// Large desktop clock on the primary screen, and one on a portrait screen.
// An existing clock is restyled in place, so it keeps its position.
desktops().forEach(function (d) {
    if (d.screen < 0) return;
    var g = screenGeometry(d.screen), portrait = g.height > g.width;
    if (d.screen !== 0 && !portrait) return;
    var w = Math.min(2224, g.width - 32), x = Math.round((g.width - w) / 2);
    var h = d.screen === 0 ? Math.min(576, Math.round(g.height * 0.4)) : 496;
    var y = d.screen === 0 ? g.height - h - 100 : 0;
    var clock = d.widgets("org.kde.plasma.digitalclock")[0]
        || d.addWidget("org.kde.plasma.digitalclock", x, y, w, h);
    cfg(clock, "Appearance", d.screen === 0 ? {
        autoFontAndSize: false, boldText: true, fontFamily: "FiraCode Nerd Font Mono SemBd",
        fontSize: 72, fontStyleName: "Regular", fontWeight: 600,
        showDate: false, showSeconds: 2, use24hFormat: 2
    } : { showDate: false, showSeconds: 2, dateDisplayFormat: "BelowTime" });

    if (d.screen === 0) addCharts(d, g, clock);
});

// A row of large charts, as wide as the clock: above it, or below it if there is no room.
// Charts from an earlier run are updated in place, so they keep their position.
function addCharts(d, g, clock) {
    var list = monitors(true), c = clock.geometry, gap = 16, top = PANEL.height + 24;
    var w = Math.floor((c.width - gap * (list.length - 1)) / list.length);
    var h = Math.max(160, Math.min(272, Math.round(g.height * 0.19)));
    var y = c.y - gap - h;
    if (y < top) y = c.y + c.height + gap;
    if (y + h > g.height) y = top;
    list.forEach(function (entry, i) {
        var chart = d.widgets(entry[0]).filter(function (old) {
            old.currentConfigGroup = ["DesktopProfiles"];
            return String(old.readConfig("monitor", "")) === "true";
        })[0];
        if (!chart) {
            chart = d.addWidget(entry[0], c.x + i * (w + gap), y, w, h);
            if (!chart) return;     // not installed
            print("NEW_CHARTS\n");  // desktop-profile restarts Plasma's shell: they stay blank until then
        }
        for (var group in entry[1]) cfg(chart, group, entry[1][group]);
    });
}
