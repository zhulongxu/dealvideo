import React from 'react'

export default function VideoTrim({ lang }: { lang: 'en' | 'zh' }) {
  return (
    <section>
      <h2>{lang === 'zh' ? '视频裁剪' : 'Video Trim'}</h2>
      <p style={{ color: 'var(--muted)' }}>
        {lang === 'zh'
          ? '设置起止时间，裁剪并导出片段。'
          : 'Set start/end time to trim and export clip.'}
      </p>
      {/* TODO: 添加时间轴与裁剪导出 */}
    </section>
  )
}