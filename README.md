# LIMARC.SITE

在线预览：<https://liaofanchengzhen.github.io/limarc-site/>

Limarc 的个人网站：暗色街机风 + 吃豆人小游戏。

## 预览

```bash
cd limarc-site
python3 -m http.server 8080 --bind 127.0.0.1
```

打开 <http://127.0.0.1:8080>。

## 结构

```
limarc-site/
├── index.html          页面结构
├── assets/
│   ├── styles.css      全部样式（手写，无框架）
│   ├── app.js          滚动动画、年份、limarc 彩蛋
│   └── fonts/          PressStart2P 像素字体
└── game/               吃豆人（基于 mumuy/pacman，MIT）
    └── play.html       手机可玩版入口
```

## 改成你自己的

1. 文案：直接改 `index.html` 里的中文，搜索 `Limarc` 全部替换。
2. 邮箱：搜索 `hello@limarc.dev`，换成你的邮箱（`mailto:` 已接好）。
3. 配色：`assets/styles.css` 顶部 `:root` 里的 `--yellow`、`--blue`、`--pink` 等。
4. 项目卡片：改 `#projects` 里的三张 `.project`。
5. 彩蛋：在页面里连续输入 `limarc`，底部会跑过一只吃豆人。

## 部署

纯静态，把整个 `limarc-site/` 丢到 Vercel / Netlify / GitHub Pages / 任意静态服务器即可，不需要构建。

如果只想嵌游戏到已有网站：

```html
<iframe src="/game/play.html"
        style="width:100%;aspect-ratio:3/2;border:0"
        loading="lazy"></iframe>
```

## 许可

吃豆人基于 [mumuy/pacman](https://github.com/mumuy/pacman)，MIT License，保留 `game/LICENSE` 即可。
