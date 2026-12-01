import "./funGlyphPattern.css";

// clothing pattern
const graphicsPatternHTML = '<svg width="0" height="0"><defs><pattern id="graphicsPattern" x="27" y="18" width="100" height="100" patternUnits="userSpaceOnUse"><polygon class="graphics-cls-1" points="4.97 72.92 32.59 25.08 60.21 72.92 4.97 72.92"/><line class="graphics-cls-1" x1="32.59" y1="72.92" x2="32.59" y2="4.58"/><polygon class="graphics-cls-2" points="29.94 0.5 32.59 5.09 35.24 0.5 35.24 6.29 32.59 10.88 29.94 6.29 29.94 0.5"/><circle class="graphics-cls-1" cx="32.59" cy="38.95" r="28.75" transform="translate(-17.99 34.45) rotate(-45)"/><polyline class="graphics-cls-1" points="35.24 12.03 32.59 16.62 29.94 12.03"/><polyline class="graphics-cls-1" points="35.24 15.86 32.59 20.45 29.94 15.86"/><polyline class="graphics-cls-1" points="35.24 67.7 32.59 72.28 29.94 67.7"/><line class="graphics-cls-1" x1="0.5" y1="24.54" x2="64.68" y2="24.54"/></pattern></defs></svg>';
const floralPatternHTML = '<svg width="0" height="0"><defs><pattern id="floralPattern" x="5" y="0" width="25" height="25" patternUnits="userSpaceOnUse"><path class="floral-cls-1" d="M0,4A2.16,2.16,0,0,0,1,5.11a3,3,0,0,0,3-.32A3.18,3.18,0,0,0,1.74,2.56a1.75,1.75,0,0,0-1.3.24l.7.94Z"/><path class="floral-cls-1" d="M1.85,8.92a2.07,2.07,0,0,0,1.37-.48,3,3,0,0,0,.91-2.86A3.18,3.18,0,0,0,1.19,6.73,1.78,1.78,0,0,0,.88,8L2,7.76Z"/><path class="floral-cls-1" d="M8.25,7.85a2.17,2.17,0,0,0-.48-1.38,3,3,0,0,0-2.86-.9A3.16,3.16,0,0,0,6.06,8.51a1.78,1.78,0,0,0,1.29.31L7.09,7.67Z"/><path class="floral-cls-1" d="M8.84,3.81A2.14,2.14,0,0,1,7.9,4.92a3,3,0,0,1-3-.18A3.17,3.17,0,0,1,7,2.41a1.77,1.77,0,0,1,1.31.17l-.65,1Z"/><path class="floral-cls-1" d="M3.69,0A2.09,2.09,0,0,0,3,1.33,3,3,0,0,0,4.39,4a3.18,3.18,0,0,0,1.3-2.89A1.77,1.77,0,0,0,5,0L4.38,1Z"/></pattern></defs></svg>';
const spottedPatternHTML = '<svg width="0" height="0"><defs><pattern id="spottedPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle class="spotted-cls-1" cx="10" cy="10" r="3"/></pattern></defs></svg>';
const stripedPatternHTML = '<svg width="0" height="0"><defs><pattern id="stripedPattern" x="0" y="0" width="100" height="20" patternUnits="userSpaceOnUse"><rect class="striped-cls-1" x="0" y="0" width="100" height="4"/></pattern></defs></svg>';
const plaidPatternHTML = '<svg width="0" height="0"><defs><pattern id="plaidPattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse"><rect class="plaid-cls-1" x="0" y="0" width="8" height="8"/><rect class="plaid-cls-2" x="8" y="0" width="8" height="8"/><rect class="plaid-cls-2" x="0" y="8" width="8" height="8"/><rect class="plaid-cls-1" x="8" y="8" width="8" height="8"/></pattern></defs></svg>';
const colorfulPatternHTML = '<svg width="0" height="0"><defs><linearGradient id="colorful" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color: #FCE5F6; stop-opacity: 1;"/><stop offset="10%" style="stop-color: #FCDD00; stop-opacity: 1;"/><stop offset="20%" style="stop-color: #F56E14; stop-opacity: 1;"/><stop offset="30%" style="stop-color: #ED71AB; stop-opacity: 1;"/><stop offset="40%" style="stop-color: #D42E00; stop-opacity: 1;"/><stop offset="50%" style="stop-color: #81BA00; stop-opacity: 1;"/><stop offset="60%" style="stop-color: #00A384; stop-opacity: 1;"/><stop offset="70%" style="stop-color: #8F74B4; stop-opacity: 1;"/><stop offset="80%" style="stop-color: #2DB2EB; stop-opacity: 1;"/><stop offset="90%" style="stop-color: #9B6A39; stop-opacity: 1;"/><stop offset="100%" style="stop-color: #58595B; stop-opacity: 1;"/></linearGradient></defs></svg>';


export default function FunGlyphPattern() {
    return (
        <>
            <div dangerouslySetInnerHTML={{ __html: graphicsPatternHTML }} />
            <div dangerouslySetInnerHTML={{ __html: floralPatternHTML }} />
            <div dangerouslySetInnerHTML={{ __html: spottedPatternHTML }} />
            <div dangerouslySetInnerHTML={{ __html: stripedPatternHTML }} />
            <div dangerouslySetInnerHTML={{ __html: plaidPatternHTML }} />
            <div dangerouslySetInnerHTML={{ __html: colorfulPatternHTML }} />
        </>
    );
}