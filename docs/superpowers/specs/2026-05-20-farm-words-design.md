# Farm Words — 儿童英语启蒙微信小游戏设计文档

## 项目概述

- **游戏名称**：Farm Words
- **平台**：微信小游戏
- **引擎**：Cocos Creator 3.8.8
- **目标用户**：2-6岁儿童
- **游戏目标**：通过美式农场场景探索，学习6个英文单词
- **核心玩法**：自由点击场景物品 → 听英文发音 → 听音找图测验
- **文化主题**：美国农场文化（红色谷仓、拖拉机、牧场动物）

## 视觉风格规范

### 整体风格
- Apple iOS 26 Liquid Glass 设计语言
- 半透明毛玻璃质感界面，背景模糊透光，层次分明
- UI元素具有玻璃折射感、柔和光晕边缘、微妙渐变
- 场景插画保持色彩丰富（吸引幼儿），UI层叠加液态玻璃质感
- 圆润流体形状，轻盈通透，光影自然

### 配色方案
| 用途 | 色值 | 说明 |
|------|------|------|
| 主色-草地 | #7EC850 | 嫩绿，大面积草地 |
| 主色-天空 | #87CEEB | 浅蓝，天空背景 |
| 强调色-谷仓 | #C0392B | 砖红，谷仓和强调元素 |
| 强调色-阳光 | #F4D03F | 暖黄，星星和高光 |
| 玻璃底色 | rgba(255,255,255,0.25) | 半透明白，玻璃面板 |
| 玻璃边框 | rgba(255,255,255,0.5) | 高光边缘，折射感 |
| 遮罩层 | rgba(0,0,0,0.3) | 轻薄暗色遮罩 |

### 字体规范
- 英文：SF Pro Rounded 或类似圆体无衬线字体，粗体
- 字号：标题48px+，正文36px+，适配幼儿辨认
- 文字带轻微投影，确保在玻璃背景上可读

### 按钮规范
- 液态玻璃质感按钮（background: rgba(255,255,255,0.3), backdrop-filter: blur(20px)）
- 圆角胶囊形（border-radius: 28px+）
- 边缘有1px高光描边（rgba(255,255,255,0.6)），模拟玻璃折射
- 轻微内发光 + 底部柔和投影
- 点击区域大于视觉区域（四周扩展12px，适配小手指）
- 按下状态：玻璃变深（opacity增加）+ 轻微缩小（scale: 0.96）

---

## 页面结构

共2个页面 + 2个弹窗层：

1. **启动页（Splash）**
2. **农场主场景（Farm Scene）**
3. **测验弹窗（Quiz Overlay）**
4. **结算弹窗（Complete Overlay）**

交互流程：启动页 → 农场场景 → （点击物品 → 发音 → 测验弹窗 → 答对反馈）× 6 → 结算弹窗

---

## 页面1：启动页（Splash）

### 布局
- **背景**：农场远景插画（色彩鲜明），上层覆盖轻微毛玻璃渐变（底部渐浓）
- **中央偏上**：游戏Logo "Farm Words"，SF Pro Rounded粗体，白色带柔和光晕投影，字母上点缀小动物元素
- **中央偏下**：液态玻璃质感胶囊按钮 "Play!"，半透明白底 + 高光边缘，有轻微上下浮动动效
- **左下角**：玻璃质感圆形音量开关图标

### 尺寸参考（基于750×1334设计稿）
- Logo区域：宽500px，居中
- Play按钮：宽280px × 高96px，居中，距底部约400px
- 音量图标：48×48px，左下角margin 32px

---

## 页面2：农场主场景（Farm Scene）

### 布局
- **全屏背景**：色彩丰富的农场全景——蓝天白云、绿色草地、远处红色谷仓、木栅栏、一棵大树
- **顶部UI栏**：液态玻璃条（圆角横条，半透明模糊），内含6个小圆点进度指示，完成一个点亮一个（半透明白 → 金色发光）
- **场景物品分布**：
  - 左侧草地：**cow**（奶牛，黑白花纹）、**pig**（粉色小猪，泥坑旁）
  - 中间区域：**chicken**（母鸡，啄食中）、**horse**（棕色马，栅栏旁）
  - 右侧/远处：**barn**（红色谷仓，白色十字门）、**tractor**（绿色拖拉机，谷仓旁）

### 物品交互状态
- **未点击**：微弱呼吸动效（轻微缩放0.98-1.02，周期2秒）
- **点击中**：物品播放特征动画 + 周围泛起柔和光圈
- **已完成**：右上角显示玻璃质感小圆标✓，带微光边缘

### 尺寸参考
- 进度圆点：直径24px，间距16px，顶部居中，距顶32px
- 物品点击区域：每个物品约150×150px ~ 200×200px（根据物品大小调整）

---

## 弹窗1：测验弹窗（Quiz Overlay）

### 触发流程
点击物品 → 物品播放动画 + 英文发音 → 延迟1秒 → 弹出测验

### 布局
- **遮罩层**：半透明模糊背景（backdrop-filter: blur(16px), background: rgba(0,0,0,0.3)）
- **弹窗卡片**：液态玻璃面板，居中，宽650px × 高500px
  - 半透明白底（rgba(255,255,255,0.25)）+ 强模糊（blur 24px）
  - 1px高光描边 + 柔和外发光
  - **顶部**：提示文字 "Find the cow!" + 玻璃质感喇叭图标（点击重听发音）
  - **中间**：横排3张图片卡片（每张180×180px，玻璃质感圆角边框，间距24px）
  - 正确答案 + 2个干扰项（从其余5个物品中随机抽取），位置随机打乱

### 答题反馈
- **答对**：
  - 正确卡片放大至1.2倍 + 金色边框
  - 星星从卡片上方飘落（5-8颗，随机轨迹）
  - 播放 "Good job!" 语音 + 欢快音效
  - 1.5秒后弹窗自动关闭，回到农场场景
- **答错**：
  - 错误卡片左右抖动（幅度5px，持续0.3秒）
  - 短促低沉提示音（不刺耳）
  - 弹窗不关闭，可继续选择（鼓励试错，不惩罚）

---

## 弹窗2：结算弹窗（Complete Overlay）

### 触发条件
6个物品全部完成后自动弹出

### 布局
- **遮罩层**：半透明模糊背景（同测验弹窗）
- **弹窗卡片**：液态玻璃面板，居中，宽550px × 高450px
  - 半透明白底 + 强模糊 + 高光描边
  - **顶部**：3颗大星星（金色发光，带光晕扩散动效），旋转出现
  - **中间**："Great Job!" 大字（48px，白色带光晕），撒花/彩带粒子动效
  - **底部**：液态玻璃胶囊按钮 "Play Again!"（宽240px × 高80px）

---

## 学习内容清单

| 序号 | 英文单词 | 物品 | 场景位置 | 特征动画 |
|------|----------|------|----------|----------|
| 1 | cow | 奶牛 | 左侧草地 | 摇头 + "Moo"音效 |
| 2 | pig | 小猪 | 左侧泥坑旁 | 摇尾巴 + "Oink"音效 |
| 3 | chicken | 母鸡 | 中间草地 | 扇翅膀 + "Cluck"音效 |
| 4 | horse | 马 | 中间栅栏旁 | 抬前蹄 + "Neigh"音效 |
| 5 | barn | 谷仓 | 右侧 | 门打开再关上 |
| 6 | tractor | 拖拉机 | 右侧谷仓旁 | 轮子转动 + 引擎声 |

---

## 音频资源清单

| 类型 | 内容 | 说明 |
|------|------|------|
| 单词发音 | cow, pig, chicken, horse, barn, tractor | 美式发音，语速慢，清晰 |
| 动物音效 | Moo, Oink, Cluck, Neigh | 真实但卡通化 |
| 机械音效 | 拖拉机引擎、谷仓门 | 轻柔不刺耳 |
| 提示语音 | "Find the ___!", "Good job!" | 美式女声，温柔鼓励 |
| 背景音乐 | 轻快乡村风BGM | 循环播放，音量低 |
| UI音效 | 按钮点击、星星飘落、答错提示 | 短促清脆 |

---

## Stitch 设计提示词参考

以下提示词可直接用于Stitch生成各页面UI：

### 启动页提示词
> A children's mobile game splash screen in Apple iOS 26 Liquid Glass design style. Background is a colorful American farm landscape with blue sky, green meadows, a red barn. UI elements use frosted glass / translucent panels with light refraction edges and soft glowing borders. Center: game logo "Farm Words" in SF Pro Rounded bold white font with soft luminous drop shadow, a small cartoon chicken perched on a letter. Below: a liquid glass capsule button labeled "Play!" — semi-transparent white (rgba 255,255,255,0.3) with backdrop blur, 1px highlight border, subtle inner glow, floating animation. Bottom-left: glass-morphism circular volume icon. 750x1334px mobile portrait.

### 农场主场景提示词
> A full-screen interactive American farm scene for a children's educational game. Vivid colorful illustration: blue sky with fluffy clouds, bright green meadow, wooden fence, oak tree. Left: friendly black-and-white cow, pink pig near mud puddle. Center: brown hen pecking, brown horse by fence. Right: classic red barn with white cross door, green tractor. All animals cute with big eyes, rounded proportions. Top: a frosted liquid glass horizontal bar (iOS 26 style, semi-transparent blur, highlight edge) containing 6 small progress dots. Glass-morphism UI overlay on rich illustrated background. 750x1334px mobile portrait.

### 测验弹窗提示词
> A quiz popup overlay for a children's game in Apple iOS 26 Liquid Glass style. Background: blurred farm scene (backdrop-filter blur 16px) with dark translucent overlay (rgba 0,0,0,0.3). Center: a liquid glass panel card (frosted translucent white, strong backdrop blur, 1px glowing highlight border, soft outer glow). Inside card — top: "Find the cow!" text in white SF Pro Rounded bold with speaker icon in glass style. Middle: three animal picture cards in a row, each with glass-morphism rounded border and subtle refraction edge. Clean, minimal, child-friendly. 750x1334px.

### 结算弹窗提示词
> A completion celebration popup for a children's game in Apple iOS 26 Liquid Glass style. Blurred background with translucent overlay. Center: liquid glass frosted panel card with glowing edges. Top: three large golden stars with radiant glow halos and sparkle effects. Middle: "Great Job!" in large white SF Pro Rounded bold with luminous text shadow, confetti and ribbon particles. Bottom: liquid glass capsule button "Play Again!" with highlight border and inner glow. Celebratory, joyful, modern glass-morphism aesthetic. 750x1334px.
