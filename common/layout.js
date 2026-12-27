// Rebuilds the panels: the same one on every connected screen. Existing panels are removed.
// Widgets are listed left to right: [type, { config group: { key: value } }].
var PANEL = {
    location: "top", height: 40, floating: true,
    widgets: [
        ["org.kde.plasma.kickoff", {
            General: { icon: "start-here-kubuntu" }, Shortcuts: { global: "Alt+F1" }
        }],
        ["org.kde.plasma.pager", { General: { displayedText: "Number" } }],
        ["org.kde.plasma.icontasks", { General: {
            groupingStrategy: 0, indicateAudioStreams: false, launchers: "",
            sortingStrategy: 2, wheelEnabled: false
        } }],
        ["org.kde.plasma.marginsseparator"],
        ["org.kde.plasma.systemtray", { General: { shownItems: "org.kde.plasma.battery" } }],
        ["org.kde.plasma.digitalclock", { Appearance: { showSeconds: 2 } }],
        ["org.kde.plasma.showdesktop"]
    ]
};

function cfg(w, group, values) {
    w.currentConfigGroup = [group];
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
});
