import React from 'react'

type Tab = 'compress' | 'play' | 'trim' | 'convert'

export default function Sidebar({
  lang,
  active,
  onChange
}: {
  lang: 'en' | 'zh'
  active: Tab
  onChange: (t: Tab) => void
}) {
  const labels = {
    zh: {
      compress: '视频压缩',
      play: '视频在线播放',
      trim: '视频裁剪',
      convert: '视频转换'
    },
    en: {
      compress: 'Compress',
      play: 'Play',
      trim: 'Trim',
      convert: 'Convert'
    }
  }[lang]

  return (
    <nav>
      <div className="side-list">
        <div
          className={`side-item ${active === 'compress' ? 'active' : ''}`}
          onClick={() => onChange('compress')}
        >
          {labels.compress}
        </div>
        <div
          className={`side-item ${active === 'play' ? 'active' : ''}`}
          onClick={() => onChange('play')}
        >
          {labels.play}
        </div>
        <div
          className={`side-item ${active === 'trim' ? 'active' : ''}`}
          onClick={() => onChange('trim')}
        >
          {labels.trim}
        </div>
        <div
          className={`side-item ${active === 'convert' ? 'active' : ''}`}
          onClick={() => onChange('convert')}
        >
          {labels.convert}
        </div>
      </div>
    </nav>
  )
}