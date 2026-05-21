(function () {
    function updateSlider(wrap, value) {
        var before = wrap.querySelector('.bs-ba-before');
        var line = wrap.querySelector('.bs-ba-line');
        var handle = wrap.querySelector('.bs-ba-handle');
        value = Math.max(0, Math.min(100, parseFloat(value) || 0));
        if (before) before.style.clipPath = 'inset(0 ' + (100 - value) + '% 0 0)';
        var beforeLayer = wrap.querySelector('.bs-ba-before-layer');
        if (beforeLayer) beforeLayer.style.clipPath = 'inset(0 ' + (100 - value) + '% 0 0)';
        wrap.style.setProperty('--bs-ba-pos', value + '%');
        if (line) line.style.left = value + '%';
        if (handle) handle.style.left = value + '%';
    }

    function init() {
        document.querySelectorAll('.bs-ba-slider').forEach(function (wrap) {
            var range = wrap.querySelector('.bs-ba-range');
            if (!range || range.dataset.bsBaReady === '1') return;
            range.dataset.bsBaReady = '1';
            updateSlider(wrap, range.value);
            range.addEventListener('input', function () { updateSlider(wrap, range.value); });
            range.addEventListener('change', function () { updateSlider(wrap, range.value); });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
