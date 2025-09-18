import React from 'react'

export default function VideoPlayer({ lang }: { lang: 'en' | 'zh' }) {
  return (
    <section>
      <h2>{lang === 'zh' ? '在线播放' : 'Online Player'}</h2>
      <p style={{ color: 'var(--muted)' }}>
        {lang === 'zh'
          ? '支持本地文件或 URL 播放，支持 HLS/MP4 等常见格式。'
          : 'Play local files or URLs. Supports HLS/MP4.'}
      </p>
      {/* 简单占位播放器 */}
      <div style={{ marginTop: 10 }}>
        <video controls style={{ maxWidth: '100%' }}>
          <source src="" />
          {lang === 'zh' ? '您的浏览器不支持 video 元素。' : 'Your browser does not support the video element.'}
        </video>
      </div>
    </section>
  )
}