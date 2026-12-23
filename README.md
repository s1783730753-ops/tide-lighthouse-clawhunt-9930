# 潮汐灯塔 · Tidebound Lighthouse
**B1 Visual Coding｜网页游戏 · 困难 · 平台跳跃｜题号 01003**

**立即试玩**：解压整个文件夹，双击 `03-game/PLAY-OFFLINE.html`，点 **开始巡灯**。无需安装、登录、联网或准备素材。推荐近期支持 Canvas 2D、Pointer Events、requestAnimationFrame 的桌面或移动浏览器。另有可读的分文件源代码入口 `03-game/index.html`。单文件版是同一源码的离线展开，非另一款游戏。

| 交付件 | 从哪里看 | 用途 |
|---|---|---|
| 01 原始需求 | 01-brief/commission.zh-CN.md | 原创模拟展厅委托、目标用户与七组要求 |
| 02 输入素材 | 02-input/art-direction.svg、design-spec.md、level-map.json | 独立设计图、交互与色板规范、可复用的15个平台数据 |
| 03 参考成品 | 03-game/index.html、PLAY-OFFLINE.html 及 JS/CSS | 完整可运行解、逐层渲染与固定步长物理 |
| 04 验收标准 | 04-rubric/acceptance.md | 视觉、功能、定量与来源的二元核查 |
| 证据及授权 | evidence/、PROVENANCE-LICENSE.md | 实测结果、可重复的输入与训练/评测使用许可 |

## 怎么玩
向东依次点亮观测哨、潮汐闸和远望灯。人物需站在灯台上、靠近灯杆才会触发；前两站也是重生点。海面的浅色波纹是美术装饰；碰撞判定取画面上标明的平均潮线。水位高时等在高台，观察指标由“涨”变“退”再过低栈桥。移动平台会带着角色移动。
- 键盘：←→ / A D 移动；空格、↑ / W 起跳。P 或 Esc 暂停/继续，R 重开；暂停/通关卡片也可用 Tab 和 Enter 操作。按住跳不会连跳。
- 触控：按住左右之一，另一只手点跳跃。三灯全亮通关。失焦或切到别的标签页自动暂停。
- 游戏是单局制；重开和刷新清空当前局，不持久保存。

## 启动、构建与复验
1. **分文件入口**：保留目录结构，直接打开 `03-game/index.html`；或在本目录执行：
   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```
   在本机打开 `http://127.0.0.1:8000/03-game/index.html`。仅本地服务，不上传。
2. **零构建**：已附完整源码，没有需要安装的包。若修改后想更新一体版，执行 `python 03-game/qa/bundle.py`（标准库）。修改地图后，把 JSON 同步为 `level.js` 中的 `globalThis.TIDE_MAP`，测试 A 会检查一致性。
3. **自动核查**（Node 18+，无需 npm）：`node --test 03-game/qa/test.cjs`。固定路线 `03-game/qa/route.json` 含逐段输入和14次落台时间点；`node 03-game/qa/route.cjs` 通过搜索**正常按键**重建路线。约15.18秒是脚本范例，不是人类通关时间目标，也不声称最优。
4. **浏览器自动复验**：另打开 `03-game/qa/browser-smoke.html`。页面会列出 1000px 与 320px 的 DOM/Canvas/输入检查；不等同真机多点触控。修改源码后先重建一体版再运行 `python 03-game/qa/make-smoke.py` 更新夹具。
5. **真实游玩人工验收**：按 `04-rubric/acceptance.md` 的步骤检查视觉、控制、焦点与横屏/竖屏。不得用物理测试代替这些现象的直接观察。实测环境和未验证范围见 evidence/verification.md。

## 代码导览
`level.js` 内嵌输入关卡，双击也无跨域请求；`engine.js` 是独立于 DOM 的固定 60 Hz 模拟；`view.js` 用原生 Canvas 程序化绘图；`app.js` 将键盘/多点指针、状态机、HUD 和绘制连接起来；`style.css` 负责自适应与聚焦样式。数据/画面只在内存中运行，零外链。全部素材来源说明见授权文件。
