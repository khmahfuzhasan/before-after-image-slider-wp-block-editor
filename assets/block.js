(function (blocks, element, blockEditor, components, i18n) {
    const el = element.createElement;
    const { registerBlockType } = blocks;
    const { MediaUpload, MediaUploadCheck, InspectorControls } = blockEditor;
    const { Button, PanelBody, TextControl, RangeControl, SelectControl, ColorPalette } = components;
    const { __ } = i18n;

    const arrowSvg = el('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 30, height: 30, fill: 'currentColor', viewBox: '0 0 256 256', 'aria-hidden': true },
        el('path', { fill: 'none', d: 'M0 0h256v256H0z' }),
        el('path', { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 16, d: 'M128 40v176M96 128H16M48 160l-32-32 32-32M160 128h80M208 96l32 32-32 32' })
    );

    function handleIcon(type) {
        if (type === 'arrows') return arrowSvg;
        if (type === 'chevrons') return el('span', { className: 'bs-ba-icon-text' }, '‹ ›');
        return el('span', { className: 'bs-ba-icon-text' }, '↔');
    }

    function colorControl(label, value, onChange) {
        return el('div', { className: 'bs-ba-color-control' },
            el('p', { className: 'bs-ba-control-label' }, label),
            el(ColorPalette, { value: value, onChange: onChange })
        );
    }

    registerBlockType('bs/before-after-slider', {
        title: __('Before After Slider', 'bs-before-after-block'),
        icon: 'images-alt2',
        category: 'media',
        keywords: ['before', 'after', 'slider', 'comparison'],
        attributes: {
            beforeUrl: { type: 'string', default: '' },
            beforeAlt: { type: 'string', default: '' },
            afterUrl: { type: 'string', default: '' },
            afterAlt: { type: 'string', default: '' },
            beforeLabel: { type: 'string', default: 'Before' },
            afterLabel: { type: 'string', default: 'After' },
            position: { type: 'number', default: 50 },
            height: { type: 'number', default: 520 },
            radius: { type: 'number', default: 20 },
            labelBg: { type: 'string', default: 'rgba(0,0,0,.68)' },
            labelColor: { type: 'string', default: '#ffffff' },
            labelPosition: { type: 'string', default: 'top' },
            handleIcon: { type: 'string', default: 'arrows' },
            handleBg: { type: 'string', default: '#ffffff' },
            handleColor: { type: 'string', default: '#1E1445' },
            lineColor: { type: 'string', default: '#ffffff' }
        },

        edit: function (props) {
            const a = props.attributes;
            const set = props.setAttributes;

            function imageButton(type, label) {
                const urlKey = type + 'Url';
                const altKey = type + 'Alt';
                return el(MediaUploadCheck, {},
                    el(MediaUpload, {
                        onSelect: function (media) {
                            set({ [urlKey]: media.url, [altKey]: media.alt || '' });
                        },
                        allowedTypes: ['image'],
                        value: a[urlKey],
                        render: function (obj) {
                            return el(Button, { variant: 'secondary', onClick: obj.open }, a[urlKey] ? __('Change ' + label, 'bs-before-after-block') : __('Select ' + label, 'bs-before-after-block'));
                        }
                    })
                );
            }

            const beforeClip = 'inset(0 ' + (100 - a.position) + '% 0 0)';
            const labelClass = 'bs-ba-label-position-' + a.labelPosition;

            return el('div', {},
                el(InspectorControls, {},
                    el(PanelBody, { title: __('Images', 'bs-before-after-block'), initialOpen: true },
                        imageButton('before', 'Before Image'),
                        imageButton('after', 'After Image')
                    ),
                    el(PanelBody, { title: __('Slider Settings', 'bs-before-after-block'), initialOpen: true },
                        el(RangeControl, { label: __('Slider Position', 'bs-before-after-block'), value: a.position, onChange: function (v) { set({ position: v || 0 }); }, min: 0, max: 100 }),
                        el(RangeControl, { label: __('Height', 'bs-before-after-block'), value: a.height, onChange: function (v) { set({ height: v || 520 }); }, min: 250, max: 900 }),
                        el(RangeControl, { label: __('Border Radius', 'bs-before-after-block'), value: a.radius, onChange: function (v) { set({ radius: v || 0 }); }, min: 0, max: 50 })
                    ),
                    el(PanelBody, { title: __('Labels', 'bs-before-after-block'), initialOpen: false },
                        el(TextControl, { label: __('Before Label', 'bs-before-after-block'), value: a.beforeLabel, onChange: function (v) { set({ beforeLabel: v }); } }),
                        el(TextControl, { label: __('After Label', 'bs-before-after-block'), value: a.afterLabel, onChange: function (v) { set({ afterLabel: v }); } }),
                        el(SelectControl, { label: __('Label Position', 'bs-before-after-block'), value: a.labelPosition, options: [
                            { label: 'Top', value: 'top' },
                            { label: 'Bottom', value: 'bottom' },
                            { label: 'Center', value: 'center' }
                        ], onChange: function (v) { set({ labelPosition: v }); } }),
                        colorControl(__('Label Background Color', 'bs-before-after-block'), a.labelBg, function (v) { set({ labelBg: v || 'rgba(0,0,0,.68)' }); }),
                        colorControl(__('Label Text Color', 'bs-before-after-block'), a.labelColor, function (v) { set({ labelColor: v || '#ffffff' }); })
                    ),
                    el(PanelBody, { title: __('Handle / Arrow', 'bs-before-after-block'), initialOpen: false },
                        el(SelectControl, { label: __('Slider Button Icon', 'bs-before-after-block'), value: a.handleIcon, options: [
                            { label: 'Professional SVG arrows', value: 'arrows' },
                            { label: 'Chevron arrows', value: 'chevrons' },
                            { label: 'Simple double arrow', value: 'simple' }
                        ], onChange: function (v) { set({ handleIcon: v }); } }),
                        colorControl(__('Button Background Color', 'bs-before-after-block'), a.handleBg, function (v) { set({ handleBg: v || '#ffffff' }); }),
                        colorControl(__('Arrow / SVG Color', 'bs-before-after-block'), a.handleColor, function (v) { set({ handleColor: v || '#1E1445' }); }),
                        colorControl(__('Divider Line Color', 'bs-before-after-block'), a.lineColor, function (v) { set({ lineColor: v || '#ffffff' }); })
                    )
                ),
                el('div', { className: 'bs-ba-editor-controls' }, imageButton('before', 'Before Image'), imageButton('after', 'After Image')),
                el('div', { className: 'bs-ba-slider ' + labelClass, style: { height: a.height + 'px', borderRadius: a.radius + 'px', '--bs-ba-pos': a.position + '%' } },
                    el('div', { className: 'bs-ba-layer bs-ba-after-layer' },
                        a.afterUrl ? el('img', { className: 'bs-ba-img bs-ba-after', src: a.afterUrl, alt: a.afterAlt }) : el('div', { className: 'bs-ba-placeholder' }, 'Select after image'),
                        el('span', { className: 'bs-ba-label bs-ba-label-after', style: { background: a.labelBg, color: a.labelColor } }, a.afterLabel)
                    ),
                    el('div', { className: 'bs-ba-layer bs-ba-before-layer', style: { clipPath: beforeClip } },
                        a.beforeUrl ? el('img', { className: 'bs-ba-img bs-ba-before', src: a.beforeUrl, alt: a.beforeAlt }) : null,
                        el('span', { className: 'bs-ba-label bs-ba-label-before', style: { background: a.labelBg, color: a.labelColor } }, a.beforeLabel)
                    ),
                    el('input', { className: 'bs-ba-range', type: 'range', min: '0', max: '100', value: a.position, onInput: function (e) { set({ position: parseInt(e.target.value, 10) }); }, onChange: function (e) { set({ position: parseInt(e.target.value, 10) }); }, 'aria-label': 'Before after slider' }),
                    el('div', { className: 'bs-ba-line', style: { left: a.position + '%', background: a.lineColor } }),
                    el('div', { className: 'bs-ba-handle', style: { left: a.position + '%', background: a.handleBg, color: a.handleColor } }, handleIcon(a.handleIcon))
                )
            );
        },

        save: function (props) {
            const a = props.attributes;
            const beforeClip = 'inset(0 ' + (100 - a.position) + '% 0 0)';
            const labelClass = 'bs-ba-label-position-' + a.labelPosition;
            return el('div', { className: 'bs-ba-slider ' + labelClass, style: { height: a.height + 'px', borderRadius: a.radius + 'px', '--bs-ba-pos': a.position + '%' } },
                el('div', { className: 'bs-ba-layer bs-ba-after-layer' },
                    a.afterUrl ? el('img', { className: 'bs-ba-img bs-ba-after', src: a.afterUrl, alt: a.afterAlt }) : null,
                    el('span', { className: 'bs-ba-label bs-ba-label-after', style: { background: a.labelBg, color: a.labelColor } }, a.afterLabel)
                ),
                el('div', { className: 'bs-ba-layer bs-ba-before-layer', style: { clipPath: beforeClip } },
                    a.beforeUrl ? el('img', { className: 'bs-ba-img bs-ba-before', src: a.beforeUrl, alt: a.beforeAlt }) : null,
                    el('span', { className: 'bs-ba-label bs-ba-label-before', style: { background: a.labelBg, color: a.labelColor } }, a.beforeLabel)
                ),
                el('input', { className: 'bs-ba-range', type: 'range', min: '0', max: '100', defaultValue: a.position, 'aria-label': 'Before after slider' }),
                el('div', { className: 'bs-ba-line', style: { left: a.position + '%', background: a.lineColor } }),
                el('div', { className: 'bs-ba-handle', style: { left: a.position + '%', background: a.handleBg, color: a.handleColor } }, handleIcon(a.handleIcon))
            );
        }
    });
})(window.wp.blocks, window.wp.element, window.wp.blockEditor || window.wp.editor, window.wp.components, window.wp.i18n);
