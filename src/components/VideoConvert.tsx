import React from 'react'

export default function VideoConvert({ lang }: { lang: 'en' | 'zh' }) {
  return (
    <section>
      <h2>{lang === 'zh' ? '视频转换' : 'Video Convert'}</h2>
      <p style={{ color: 'var(--muted)' }}>
        {lang === 'zh'
          ? '在不同格式之间相互转换（例如 MP4 ↔ WebM），同时支持调整分辨率与码率。'
          : 'Convert between formats (e.g. MP4 ↔ WebM), adjust resolution and bitrate.'}
      </p>
      {/* TODO: 接入 ffmpeg.wasm 或后端转换接口 */}
    </section>
  )
}