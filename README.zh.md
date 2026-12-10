# dsh-opaque-surfaces

把 DeepSeek Harness 里**必须可读的两处界面表面**钉回实底：

1. **弹窗（含设置页）**：固定用当前主题的实底中性色，并去掉毛玻璃。
2. **右侧详情栏全屏时的标签页面板**：`[data-dockkit-host]` / `[data-dockkit-pane]` / `[data-dockkit-empty]` / `[data-dockkit-float]` 四个承载面保持填充。

其余表面——聊天、侧栏、输入框、面板外层、分栏格子、菜单——照旧跟随主题/壁纸插件保持透明。

## 解决什么

透明主题、壁纸插件（如 `dsh-wallpaper-bg`）、或任何把界面表面调透明的插件，会连承载文字的表面一起调透：

- **弹窗**透在壁纸或聊天内容上，细字被亮背景冲淡；
- **右侧详情栏**普通宽度下看不出问题，一旦点「⛶」把面板扩展至全屏（DSH 用的是纯 CSS 布局态 `[data-sidebar-right-panel="fullscreen"]`，不是 Fullscreen API），下方标签页、甚至面板后面的聊天内容，就会直接透到上层标签页上叠字。

本插件只处理这两处，其他透明效果原样保留。

## 安装

```sh
dsh plugin --profile <profile> add dsh-opaque-surfaces
```

桌面端也可以在 **设置 → 插件** 里搜索安装，装完刷新页面（或重启 DSH）即可。

## 生效范围

- 弹窗：`body [role="dialog"]` 及其深层令牌，浅色用 `--dsw-static-neutral-bluish-00`，深色用 `-950`。
- 全屏右栏：只在 `[data-sidebar-right-panel="fullscreen"]` 时生效，用「静态中性色打底 + 主题 `--dsw-alias-bg-layer-2` 着色覆盖」拼出实底，保留配色观感。
- 不改动任何主题令牌值，不发网络请求，不读其他插件源码。
- 与自带同一能力的旧版独立插件（如 `dsh-opaque-settings`）功能重叠，装一个即可；两者同时存在也不会互相破坏。

## 卸载

移除插件后刷新页面即可恢复原样，本插件不保存任何状态。

## 许可

MIT
