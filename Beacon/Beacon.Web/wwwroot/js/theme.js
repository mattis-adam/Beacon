window.beaconTheme = {
    get: () => document.documentElement.dataset.theme || "nuit",
    set: (theme) => {
        document.documentElement.dataset.theme = theme;
        try { localStorage.setItem("beacon-theme", theme); } catch { }
    },
    apply: () => {
        let t = null;
        try { t = localStorage.getItem("beacon-theme"); } catch { }
        document.documentElement.dataset.theme = (t === "jour" || t === "nuit") ? t : "nuit";
    }
};

if (window.Blazor) {
    Blazor.addEventListener("enhancedload", window.beaconTheme.apply);
}