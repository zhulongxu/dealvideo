import { useEffect, useState } from 'react'
import reactLogo from '/favicon.svg'
import './App.css'
import Sidebar from './components/Sidebar'
import VideoCompress from './components/VideoCompress'
import VideoPlayer from './components/VideoPlayer'
import VideoTrim from './components/VideoTrim'
import VideoConvert from './components/VideoConvert'

function App() {
  const [lang, setLang] = useState<'en' | 'zh'>('zh')
  const [dark, setDark] = useState(false)
  const [tab, setTab] = useState<'compress' | 'play' | 'trim' | 'convert'>('compress')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  const labels = {
    zh: {
      title: '在线视频处理',
      compress: '视频压缩',
      play: '视频在线播放',
      trim: '视频裁剪',
      convert: '视频转换',
      langSwitch: 'EN',
      themeDark: '深色',
      themeLight: '浅色'
    },
    en: {
      title: 'Online Video Tools',
      compress: 'Compress',
      play: 'Play',
      trim: 'Trim',
      convert: 'Convert',
      langSwitch: '中',
      themeDark: 'Dark',
      themeLight: 'Light'
    }
  }[lang]

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="top-left">
          <img src={reactLogo} className="logo" alt="logo" />
          <h1 className="title">{labels.title}</h1>
        </div>
        <div className="top-right">
          <button
            className="icon-btn"
            onClick={() => setLang(prev => (prev === 'zh' ? 'en' : 'zh'))}
            title="切换语言 / switch language"
          >
            {labels.langSwitch}
          </button>
          <button
            className="icon-btn"
            onClick={() => setDark(prev => !prev)}
            title="切换主题 / toggle theme"
          >
            {dark ? labels.themeLight : labels.themeDark}
          </button>
        </div>
      </header>

      <div className="content">
        <aside className="sidebar">
          <Sidebar
            lang={lang}
            active={tab}
            onChange={t => setTab(t)}
          />
        </aside>

        <main className="main">
          {tab === 'compress' && <VideoCompress lang={lang} />}
          {tab === 'play' && <VideoPlayer lang={lang} />}
          {tab === 'trim' && <VideoTrim lang={lang} />}
          {tab === 'convert' && <VideoConvert lang={lang} />}
        </main>
      </div>
    </div>
  )
}

export default App
