import React from 'react'

export default function VideoCompress({ lang }: { lang: 'en' | 'zh' }) {
  return (
    <section>
      <h2>{lang === 'zh' ? '视频压缩' : 'Video Compress'}</h2>
      <p style={{ color: 'var(--muted)' }}>
        {lang === 'zh'
          ? '上传视频或拖拽到此处，选择压缩参数进行压缩。'
          : 'Upload or drag a video here, then choose compression settings.'}
      </p>
      {/* TODO: 在这里接入文件输入、参数、压缩任务队列等 */}
    </section>
  )
}