# Farm Words — 儿童英语启蒙微信小游戏

## 项目信息
- **引擎**: Cocos Creator 3.8.8
- **平台**: 微信小游戏
- **目标用户**: 2-6岁儿童
- **设计风格**: iOS 26 Liquid Glass（液态玻璃）

## 游戏概述
美式农场场景探索类英语启蒙游戏（Demo版）。孩子自由点击场景中6个物品（cow, pig, chicken, horse, barn, tractor），听英文发音后进入听音找图测验。

## 核心玩法
启动页 → 农场场景 → （点击物品 → 发音+动画 → 测验弹窗：听音找图3选1 → 答对反馈）× 6 → 结算弹窗

## 页面结构
1. **启动页** — Logo + Play按钮
2. **农场主场景** — 全屏农场 + 6个可点击物品 + 顶部进度条
3. **测验弹窗** — 毛玻璃遮罩 + 玻璃面板 + 3张图片选择
4. **结算弹窗** — 毛玻璃遮罩 + 星星 + Great Job + Play Again

## 设计资源
- Stitch PRD 导出: `docs/stitch_prd/`
- 启动页: `docs/stitch_prd/splash_screen/`
- 农场主场景: `docs/stitch_prd/farm_main_scene_unified_3d_assets/`
- 测验弹窗: `docs/stitch_prd/quiz_overlay_updated_assets/`
- 结算弹窗: `docs/stitch_prd/complete_overlay/`
- 动物/物品素材: `docs/stitch_prd/a_cute_friendly_*`

## 开发约定
- TypeScript 开发
- 场景文件放 `assets/scenes/`
- 脚本放 `assets/scripts/`
- 资源（图片/音频）放 `assets/resources/`

---

## 设计 Tokens（可执行规范）

以下 tokens 直接从 Stitch 设计稿提取，开发时必须严格遵循。

### 调色板

```yaml
colors:
  # 主色
  primary: '#2E6C00'           # 草地绿 — Play按钮、成功状态
  primary-container: '#7EC850' # 浅草绿容器
  on-primary: '#FFFFFF'

  # 辅助色
  secondary: '#0C6780'         # 天空蓝 — 背景环境、导航
  secondary-container: '#9AE1FF'
  on-secondary: '#FFFFFF'

  # 强调色
  tertiary: '#B02D21'          # 谷仓红 — 高冲击焦点、警告
  tertiary-container: '#FF9A8B'
  on-tertiary: '#FFFFFF'

  # 功能色
  sunlight-yellow: '#F4D03F'   # 仅用于星星奖励和庆祝反馈
  success-glow: '#A8E063'      # 答对发光

  # 玻璃系统
  glass-surface: 'rgba(255, 255, 255, 0.25)'  # 主玻璃面板
  glass-border: 'rgba(255, 255, 255, 0.50)'   # 1px高光描边
  glass-interactive: 'rgba(255, 255, 255, 0.35)' # 按钮/卡片（比面板略厚）
  scrim: 'rgba(0, 0, 0, 0.30)'                # 弹窗遮罩

  # 表面
  background: '#F8F9FA'
  on-background: '#191C1D'
  outline: '#717A68'
  outline-variant: '#C1CAB5'
```

### 字体系统

```yaml
typography:
  font-family: 'beVietnamPro'  # SF Pro Rounded 等效圆体
  
  display-lg:          # 启动页标题
    size: 56px (移动端 48px)
    weight: 800
    line-height: 64px (移动端 56px)
    letter-spacing: -0.02em

  headline-md:         # 弹窗标题 "Great Job!"
    size: 36px
    weight: 700
    line-height: 44px

  headline-sm:         # 次级标题
    size: 28px
    weight: 700
    line-height: 36px

  body-lg:             # 正文/提示文字
    size: 24px
    weight: 600
    line-height: 32px

  label-capsule:       # 按钮文字
    size: 20px
    weight: 700
    line-height: 24px
    letter-spacing: 0.05em

rules:
  - 所有文字必须 Bold/Semi-Bold（玻璃背景上保证可读性）
  - 白色文字必须加柔和投影: rgba(0,0,0,0.15) blur 4px
  - 按钮和标题使用 Title Case
```

### 间距与布局

```yaml
spacing:
  unit: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-margin: 32px   # 安全区距屏幕边缘
  gutter: 16px

layout:
  model: 'Fluid Safe-Area'  # 背景全出血，UI浮动层
  min-touch-target: 88px    # 儿童适配最小点击区域
  safe-zone: 32px           # 适配刘海/圆角屏
```

### 圆角

```yaml
rounded:
  sm: 8px       # 0.5rem
  DEFAULT: 16px # 1rem
  md: 24px      # 1.5rem
  lg: 32px      # 2rem — 主面板/卡片最小圆角 28px
  xl: 48px      # 3rem — 测验卡片
  full: 9999px  # 胶囊按钮
```

### 层级系统（光学厚度）

```yaml
elevation:
  level-0:  # 世界层 — 农场插画场景
    backdrop-filter: none
    background: full-bleed illustration

  level-1:  # 玻璃层 — 主UI面板
    backdrop-filter: blur(24px)
    background: rgba(255, 255, 255, 0.25)
    border: 1px solid rgba(255, 255, 255, 0.50)

  level-2:  # 交互层 — 按钮/卡片
    backdrop-filter: blur(24px)
    background: rgba(255, 255, 255, 0.35)
    shadow: 0 8px 32px rgba(46, 108, 0, 0.15)  # 主色发光

  level-3:  # 反馈层 — 按下状态
    transform: scale(0.96)
    background: rgba(255, 255, 255, 0.45)  # 玻璃加厚
```

### 组件规范

```yaml
components:

  glass-button:
    shape: capsule (full radius)
    border: 1px solid glass-border
    label: centered, bold, white + text-shadow
    idle-animation: Y轴浮动振荡
    press: scale(0.96) + backdrop-blur加强
    min-size: 88px height

  quiz-card:
    shape: rounded-xl (48px)
    surface: glass-interactive (比背景面板更厚)
    correct-state:
      border-color: sunlight-yellow
      shadow: 0 0 24px rgba(244, 208, 63, 0.4)
    min-size: 88px x 88px touch target

  progress-indicator:
    shape: 水平玻璃轨道
    dots: 小玻璃圆点
    completed-dot:
      fill: sunlight-yellow glow
      animation: gentle pulse
    total: 6 dots

  modal-overlay:
    backdrop: scrim + blur(16px)
    entrance: scale-in with spring overshoot
    panel: level-1 glass

  icons:
    style: soft-edged, mono-line or flat-vector
    color: white 或 primary 深色变体（永远不用黑色）
```

### 动画规范

```yaml
animations:
  spring-in:        # 弹窗入场
    type: spring
    overshoot: 1.2
    duration: 400ms

  float-idle:       # 按钮空闲浮动
    type: sine
    axis: Y
    amplitude: 4px
    period: 2000ms

  press-feedback:   # 按下反馈
    scale: 0.96
    duration: 100ms
    easing: ease-out

  dot-pulse:        # 进度点完成
    type: scale
    range: [1.0, 1.15]
    period: 1200ms

  success-glow:     # 答对发光
    border-color: sunlight-yellow
    shadow-expand: 0 → 24px
    duration: 300ms
```
