# 吃豆人 · 手机可玩版

基于 [mumuy/pacman](https://github.com/mumuy/pacman)（MIT），新增触屏支持。

## 文件说明

- **play.html** ← 用这个。干净的单页版本，无跳转、无外链统计脚本。
- index.html 原版包含防嵌套跳转脚本（3~18 秒后跳去作者网站，且会跳出 iframe），**不要直接嵌入**。
- static/ 游戏资源（脚本、样式、字体）。

## 手机适配做了什么

1. 底部虚拟方向键（上/下/左/右 + START/暂停），仅在触屏或窄屏显示。
2. 画布支持滑动手势（滑动方向即移动方向）。
3. 横屏时自动切换布局：画布顶满高度，方向键缩到右下角。
4. 禁用双击缩放、长按菜单、触摸高亮。
5. 屏幕安全区适配（iPhone 刘海/底部横条）。

虚拟按键通过合成 `keydown` 事件复用游戏原有逻辑，没有改游戏源码。

## 嵌入网站

静态托管整个 `pacman/` 目录后：

```html
<iframe
  src="/games/pacman/play.html"
  style="width:100%;aspect-ratio:3/2;border:0;border-radius:12px"
  loading="lazy"
  allow="fullscreen"
></iframe>
```

竖屏手机上 3:2 的游戏会偏小，建议：

- 页面里加一句"横屏体验更佳"，或用 `screen.orientation.lock('landscape')`（需全屏权限）；
- 或者直接给 iframe 一个接近全屏的高度（如 `height:100dvh`）。

## 许可

MIT，保留原仓库 LICENSE 与页脚版权即可。
