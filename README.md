# joye-g4s1

《佳宜时光》四年级上学期（G4-S1），35 篇原创儿童校园成长故事。骨架来自 joye-g3s2。

## 这一册讲什么

- 九月一日，全校搬进了对面的新楼。佳宜坐在北楼三层，窗外守着一棵从九月绿到一月的大樟树。
- 中年级有中年级的功课：作业自己抄，错题自己补，陈老师说，“最需要自己看着自己”。
- 家里的弟弟于清华从三个多月长到七个半月：十月翻身，十一月“啊咕”，十二月冒出第一颗牙，一月满屋子爬。
- 小队一起管图书角、排影子戏、在义卖上卖出五十六个故事；中秋的月亮、立冬的饺子、消寒图上的八十一瓣，一样没落下。
- 期末语文 95、数学 92、英语 96；结业日拿到陈老师的纸条：“楼换了，树没换。”

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5179
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4179
```
