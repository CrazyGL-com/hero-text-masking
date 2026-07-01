import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextMaskingHero(props) {
    const { rootRef, reducedMotion, pointer, interactivity, heading = 'wild', subheading = '', image = 'https://crazygl.com/samples/nature1.avif', driftSpeed = 0.4, driftAmount = 8, parallaxStrength = 0.5, fontSize = 320, headingFontFamily = 'Inter', headingFontWeight = '900', letterSpacing = -0.04, subColor = '#9aa1ad', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '900';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const bgRef = React.useRef(null);
    const wrapRef = React.useRef(null);
    const t = React.useRef(0);
    const smooth = React.useRef({ x: 0.5, y: 0.5 });
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (!reducedMotion) {
            t.current += delta * Math.max(0.05, driftSpeed);
        }
        const amp = driftAmount;
        const dx = Math.cos(t.current * 0.7) * amp;
        const dy = Math.sin(t.current * 0.9) * amp * 0.6;
        const pointerActive = interactivity === 'pointer' && pointer && pointer.active;
        const targetX = pointerActive ? pointer.x : 0.5;
        const targetY = pointerActive ? pointer.y : 0.5;
        const k = Math.min(1, delta * 8);
        smooth.current.x += (targetX - smooth.current.x) * k;
        smooth.current.y += (targetY - smooth.current.y) * k;
        const pStrength = Math.max(0, Math.min(1, parallaxStrength));
        const px = (smooth.current.x - 0.5) * 30 * pStrength;
        const py = (smooth.current.y - 0.5) * 30 * pStrength;
        const x = 50 + dx - px;
        const y = 50 + dy - py;
        if (bgRef.current)
            bgRef.current.style.backgroundPosition = `${x}% ${y}%`;
        if (wrapRef.current) {
            const tx = (smooth.current.x - 0.5) * 18 * pStrength;
            const ty = (smooth.current.y - 0.5) * 14 * pStrength;
            wrapRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsxs("div", { ref: wrapRef, className: "crazygl-tmsk-wrap", children: [_jsx("div", { ref: bgRef, className: "crazygl-tmsk-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(40, fontSize)}px`, letterSpacing: `${letterSpacing}em`, backgroundImage: `url(${image})` }, children: heading }), String(subheading).trim() ? _jsx("div", { className: "crazygl-tmsk-sub", style: { color: subColor }, children: subheading }) : null] }) })] }));
}
export default function TextMasking(props) { return _jsx(CrazyGLWrapper, { hero: TextMaskingHero, metadata: metadata, ...props }); }
export { metadata };
