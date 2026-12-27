// Portrait screens get "portrait", ultrawide ones "ultrawide" if the profile has it.
// Otherwise the primary screen gets "main" and the rest "secondary".
var W = {{wallpapers_json}};
desktops().forEach(function (d) {
    if (d.screen < 0) return;
    var g = screenGeometry(d.screen);
    var img = g.height > g.width ? W.portrait
        : W.ultrawide && g.width > 2 * g.height ? W.ultrawide
        : (d.screen === 0 ? W.main : W.secondary);
    d.wallpaperPlugin = "org.kde.image";
    d.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    d.writeConfig("Image", "file://" + img);
    d.reloadConfig();
});
