// ============================================
// FOROUGH FARROKHZAD - Legacy Screen
// Legacy and Influence Display
// ============================================

const Legacy = {
    // Render Legacy
    render() {
        const legacyText = document.getElementById('legacy-text');
        if (!legacyText) return;

        legacyText.innerHTML = Content.legacy;
    }
};
