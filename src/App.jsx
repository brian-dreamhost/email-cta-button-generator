import { useState } from 'react'

const PRESETS = [
  { name: 'Shop Now', text: 'Shop Now', bg: '#0073EC', color: '#ffffff', radius: 6, paddingV: 14, paddingH: 28, fontSize: 16 },
  { name: 'Get Started', text: 'Get Started', bg: '#00CAAA', color: '#ffffff', radius: 8, paddingV: 16, paddingH: 32, fontSize: 16 },
  { name: 'Learn More', text: 'Learn More', bg: '#ffffff', color: '#0073EC', radius: 6, paddingV: 12, paddingH: 24, fontSize: 14, border: '#0073EC' },
  { name: 'Download', text: 'Download Free Guide', bg: '#A644E5', color: '#ffffff', radius: 25, paddingV: 14, paddingH: 32, fontSize: 16 },
  { name: 'Register', text: 'Register Now', bg: '#FF4A48', color: '#ffffff', radius: 4, paddingV: 14, paddingH: 28, fontSize: 16 },
  { name: 'Claim Offer', text: 'Claim Your Offer', bg: '#F59D00', color: '#ffffff', radius: 6, paddingV: 14, paddingH: 28, fontSize: 16 },
]

function generateButtonHTML(config) {
  const { text, url, bgColor, textColor, borderRadius, paddingV, paddingH, fontSize, fontFamily, bold, borderColor, align } = config

  const hasBorder = borderColor && borderColor !== bgColor
  const borderStyle = hasBorder ? `border:1px solid ${borderColor};` : ''
  const arcSize = `${borderRadius}px`

  // VML for Outlook
  const vml = `<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${url || '#'}" style="height:${paddingV * 2 + fontSize + 4}px;v-text-anchor:middle;width:${paddingH * 2 + text.length * fontSize * 0.6}px;" arcsize="${Math.round((borderRadius / ((paddingV * 2 + fontSize + 4))) * 100)}%" ${hasBorder ? `strokecolor="${borderColor}" strokeweight="1px"` : 'stroke="f"'} fillcolor="${bgColor}">
  <w:anchorlock/>
  <center style="color:${textColor};font-family:${fontFamily};font-size:${fontSize}px;${bold ? 'font-weight:bold;' : ''}">${text}</center>
</v:roundrect>
<![endif]-->`

  const htmlButton = `<!--[if !mso]><!-->
<a href="${url || '#'}" target="_blank" style="background-color:${bgColor};${borderStyle}border-radius:${arcSize};color:${textColor};display:inline-block;font-family:${fontFamily};font-size:${fontSize}px;${bold ? 'font-weight:bold;' : ''}line-height:1;padding:${paddingV}px ${paddingH}px;text-align:center;text-decoration:none;-webkit-text-size-adjust:none;mso-hide:all;">${text}</a>
<!--<![endif]-->`

  const wrapper = align === 'center'
    ? `<div style="text-align:center;">\n${vml}\n${htmlButton}\n</div>`
    : align === 'right'
    ? `<div style="text-align:right;">\n${vml}\n${htmlButton}\n</div>`
    : `${vml}\n${htmlButton}`

  return wrapper
}

export default function App() {
  const [config, setConfig] = useState({
    text: 'Get Started',
    url: 'https://example.com',
    bgColor: '#0073EC',
    textColor: '#ffffff',
    borderRadius: 6,
    paddingV: 14,
    paddingH: 28,
    fontSize: 16,
    fontFamily: 'Arial, Helvetica, sans-serif',
    bold: true,
    borderColor: '',
    align: 'center',
  })
  const [copied, setCopied] = useState(false)

  const update = (key, value) => setConfig(prev => ({ ...prev, [key]: value }))

  const fillTestData = () => {
    setConfig({
      text: 'Start Your Free Trial',
      url: 'https://www.dreamhost.com/hosting/shared/',
      bgColor: '#0073EC',
      textColor: '#ffffff',
      borderRadius: 8,
      paddingV: 16,
      paddingH: 36,
      fontSize: 18,
      fontFamily: 'Arial, Helvetica, sans-serif',
      bold: true,
      borderColor: '',
      align: 'center',
    })
  }

  const html = generateButtonHTML(config)

  const applyPreset = (preset) => {
    setConfig(prev => ({
      ...prev,
      text: preset.text,
      bgColor: preset.bg,
      textColor: preset.color,
      borderRadius: preset.radius,
      paddingV: preset.paddingV,
      paddingH: preset.paddingH,
      fontSize: preset.fontSize,
      borderColor: preset.border || '',
      bold: true,
    }))
  }

  const copyHTML = async () => {
    await navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-abyss bg-glow bg-grid">
      <div className="max-w-[1600px] mx-auto px-4 py-12 animate-fadeIn">
        <nav className="mb-8 text-sm text-galactic">
          <a href="https://seo-tools-tau.vercel.app/" className="text-azure hover:text-white transition-colors">Free Tools</a>
          <span className="mx-2 text-metal">/</span>
          <a href="https://seo-tools-tau.vercel.app/email-marketing/" className="text-azure hover:text-white transition-colors">Email Marketing</a>
          <span className="mx-2 text-metal">/</span>
          <span className="text-cloudy">Email CTA Button Generator</span>
        </nav>

        <div className="text-center mb-10">
          <div className="inline-flex items-center px-4 py-2 border border-turtle text-turtle rounded-full text-sm font-medium mb-6">Free Tool</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Email CTA Button Generator</h1>
          <p className="text-cloudy text-lg max-w-2xl mx-auto">Create bulletproof HTML email buttons that work in every client — including Outlook. Copy-paste ready with VML fallback.</p>
        </div>

        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={fillTestData}
            className="px-3 py-1.5 text-xs font-mono bg-prince/20 text-prince border border-prince/30 rounded hover:bg-prince/30 transition-colors focus:outline-none focus:ring-2 focus:ring-prince focus:ring-offset-2 focus:ring-offset-abyss"
          >
            Fill Test Data
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            {/* Presets */}
            <div className="card-gradient border border-metal/20 rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-cloudy mb-3">Quick Presets</h2>
              <div className="grid grid-cols-3 gap-2">
                {PRESETS.map((p, index) => (
                  <button key={p.name} onClick={() => applyPreset(p)} className="text-left p-2.5 rounded-lg border border-metal/20 hover:border-azure/40 transition-colors hover-lift animate-slideUp" style={{ animationDelay: `${index * 0.08}s` }}>
                    <div className="text-center mb-2">
                      <span className="inline-block px-3 py-1 rounded text-xs font-medium" style={{ background: p.bg, color: p.color, borderRadius: `${p.radius}px`, border: p.border ? `1px solid ${p.border}` : 'none' }}>{p.text}</span>
                    </div>
                    <p className="text-xs text-galactic text-center">{p.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="card-gradient border border-metal/20 rounded-2xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-cloudy">Button Content</h2>
              <div>
                <label className="text-xs text-galactic block mb-1">Button Text</label>
                <input type="text" value={config.text} onChange={(e) => update('text', e.target.value)} className="w-full bg-midnight border border-metal/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-azure transition-colors" />
              </div>
              <div>
                <label className="text-xs text-galactic block mb-1">Link URL</label>
                <input type="text" value={config.url} onChange={(e) => update('url', e.target.value)} placeholder="https://..." className="w-full bg-midnight border border-metal/30 rounded-lg px-3 py-2 text-sm text-white placeholder-galactic focus:outline-none focus:border-azure transition-colors" />
              </div>
            </div>

            {/* Styling */}
            <div className="card-gradient border border-metal/20 rounded-2xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-cloudy">Styling</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-galactic block mb-1">Background Color</label>
                  <div className="flex gap-2">
                    <input type="color" value={config.bgColor} onChange={(e) => update('bgColor', e.target.value)} className="w-10 h-10 rounded border border-metal/30 cursor-pointer bg-transparent shrink-0" />
                    <input type="text" value={config.bgColor} onChange={(e) => update('bgColor', e.target.value)} className="flex-1 bg-midnight border border-metal/30 rounded-lg px-2 py-1 text-xs text-white font-mono focus:outline-none focus:border-azure" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-galactic block mb-1">Text Color</label>
                  <div className="flex gap-2">
                    <input type="color" value={config.textColor} onChange={(e) => update('textColor', e.target.value)} className="w-10 h-10 rounded border border-metal/30 cursor-pointer bg-transparent shrink-0" />
                    <input type="text" value={config.textColor} onChange={(e) => update('textColor', e.target.value)} className="flex-1 bg-midnight border border-metal/30 rounded-lg px-2 py-1 text-xs text-white font-mono focus:outline-none focus:border-azure" />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs text-galactic block mb-1">Border Color (optional — leave empty for no border)</label>
                <div className="flex gap-2">
                  <input type="color" value={config.borderColor || '#0073EC'} onChange={(e) => update('borderColor', e.target.value)} className="w-10 h-10 rounded border border-metal/30 cursor-pointer bg-transparent shrink-0" />
                  <input type="text" value={config.borderColor} onChange={(e) => update('borderColor', e.target.value)} placeholder="No border" className="flex-1 bg-midnight border border-metal/30 rounded-lg px-2 py-1 text-xs text-white font-mono placeholder-galactic focus:outline-none focus:border-azure" />
                  {config.borderColor && <button onClick={() => update('borderColor', '')} className="text-xs text-coral hover:text-white transition-colors">Clear</button>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-galactic block mb-1">Border Radius: {config.borderRadius}px</label>
                  <input type="range" min={0} max={40} value={config.borderRadius} onChange={(e) => update('borderRadius', Number(e.target.value))} className="w-full accent-azure" />
                </div>
                <div>
                  <label className="text-xs text-galactic block mb-1">Font Size: {config.fontSize}px</label>
                  <input type="range" min={12} max={24} value={config.fontSize} onChange={(e) => update('fontSize', Number(e.target.value))} className="w-full accent-azure" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-galactic block mb-1">Padding V: {config.paddingV}px</label>
                  <input type="range" min={6} max={30} value={config.paddingV} onChange={(e) => update('paddingV', Number(e.target.value))} className="w-full accent-azure" />
                </div>
                <div>
                  <label className="text-xs text-galactic block mb-1">Padding H: {config.paddingH}px</label>
                  <input type="range" min={12} max={60} value={config.paddingH} onChange={(e) => update('paddingH', Number(e.target.value))} className="w-full accent-azure" />
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <div>
                  <label className="text-xs text-galactic block mb-1">Font</label>
                  <select value={config.fontFamily} onChange={(e) => update('fontFamily', e.target.value)} className="bg-midnight border border-metal/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-azure">
                    <option value="Arial, Helvetica, sans-serif">Arial</option>
                    <option value="Helvetica, Arial, sans-serif">Helvetica</option>
                    <option value="Georgia, serif">Georgia</option>
                    <option value="Verdana, sans-serif">Verdana</option>
                    <option value="Tahoma, sans-serif">Tahoma</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-galactic block mb-1">Alignment</label>
                  <select value={config.align} onChange={(e) => update('align', e.target.value)} className="bg-midnight border border-metal/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-azure">
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 cursor-pointer mt-auto">
                  <input type="checkbox" checked={config.bold} onChange={(e) => update('bold', e.target.checked)} className="rounded border-metal/30 accent-azure" />
                  <span className="text-sm text-cloudy">Bold text</span>
                </label>
              </div>
            </div>
          </div>

          {/* Preview & Code */}
          <div className="space-y-6">
            {/* Live Preview */}
            <div className="card-gradient border border-metal/20 rounded-2xl p-5 sticky top-6">
              <h2 className="text-sm font-semibold text-cloudy mb-4">Live Preview</h2>
              <div className="bg-white rounded-lg p-8" style={{ textAlign: config.align }}>
                <a href="#" onClick={(e) => e.preventDefault()} style={{
                  backgroundColor: config.bgColor,
                  color: config.textColor,
                  borderRadius: `${config.borderRadius}px`,
                  padding: `${config.paddingV}px ${config.paddingH}px`,
                  fontSize: `${config.fontSize}px`,
                  fontFamily: config.fontFamily,
                  fontWeight: config.bold ? 'bold' : 'normal',
                  textDecoration: 'none',
                  display: 'inline-block',
                  border: config.borderColor ? `1px solid ${config.borderColor}` : 'none',
                  lineHeight: 1,
                  cursor: 'pointer',
                }}>{config.text}</a>
              </div>

              <div className="flex gap-3 mt-4">
                <button onClick={copyHTML} className="flex-1 bg-azure text-white rounded-lg py-2.5 px-4 text-sm font-medium hover:bg-azure-hover transition-colors focus:outline-none focus:ring-2 focus:ring-azure focus:ring-offset-2 focus:ring-offset-abyss">
                  {copied ? '✓ Copied!' : 'Copy HTML'}
                </button>
              </div>

              <div className="mt-4">
                <h3 className="text-xs font-semibold text-galactic mb-2">HTML Code</h3>
                <pre className="bg-midnight border border-metal/20 rounded-lg p-4 text-xs text-cloudy overflow-x-auto max-h-64 overflow-y-auto font-mono whitespace-pre-wrap break-all">{html}</pre>
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="text-xs font-semibold text-galactic">Compatibility</h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    ['Gmail', true], ['Outlook (VML)', true], ['Apple Mail', true], ['Yahoo Mail', true],
                    ['Outlook.com', true], ['Thunderbird', true], ['Samsung Mail', true], ['AOL Mail', true],
                  ].map(([client, supported], index) => (
                    <div key={client} className="flex items-center gap-1.5 animate-slideUp" style={{ animationDelay: `${index * 0.08}s` }}>
                      <span className={supported ? 'text-turtle' : 'text-coral'}>{supported ? '✓' : '✗'}</span>
                      <span className="text-galactic">{client}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-midnight/50 border border-metal/10">
                <p className="text-xs text-galactic">
                  <strong className="text-cloudy">Why VML?</strong> Outlook desktop uses Microsoft Word's rendering engine, which doesn't support many CSS properties. The VML (Vector Markup Language) code ensures your button renders with background color and rounded corners in Outlook. Other clients use the standard HTML version.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-metal/30 mt-16">
        <div className="max-w-[1600px] mx-auto px-4 py-6 text-center text-sm text-galactic">
          Free marketing tools by <a href="https://www.dreamhost.com" target="_blank" rel="noopener" className="text-azure hover:text-white transition-colors">DreamHost</a>
        </div>
      </footer>
    </div>
  )
}
