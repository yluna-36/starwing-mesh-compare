# 星翼 · 面雕与卷发

[把两版手办转到同一个角度 ↗](https://yluna-36.github.io/inner/lab/attempts/starwing/)

第三版的卷发绕得太整齐，转到侧面像两根弹簧。第四版里，两束头发从不同的高度起卷，发尾各拐了一个弯。

[![星翼第四版彩色面雕和卷发近景](poster.webp)](https://yluna-36.github.io/inner/lab/attempts/starwing/)

先点 **左卷发**，把画面转到侧面。切到 **滑动对照**，拖动中线，看同一束头发的轮廓怎么变。想看眼尾，就切到 **面雕**，隐藏刘海，换成白模。

## 两个版本，一台相机

[viewer.js](viewer.js) 只维护一台正交相机。并排时两边共享观察点、角度和缩放。滑动对照时让两个版本占满同一个视口，再用 WebGL 的裁剪矩形分别绘制中线左右的部分。这样拖动中线不会改变投影。

| 版本 | 部件数 | 顶点数 | 完整三角面 | 交互用三角面 |
| --- | ---: | ---: | ---: | ---: |
| 03 | 250 | 1,505,993 | 3,011,102 | 538,044 |
| 04 | 258 | 1,668,487 | 3,336,058 | 589,448 |

[mesh.js](mesh.js) 先解压两段 gzip 数据，再按字节平面还原差分值。[parts.js](parts.js) 记录每个部件的位置范围、拓扑和材质。规则网格可以跳行取样，小部件保留原索引。拖动时换索引，顶点数据留在原处。松手或交互停顿后恢复完整细节。表中统计的是索引里的三角面数，实际帧率还受设备与视口大小影响。

## 本地运行与核对

在仓库目录执行 `python3 -m http.server 8080 --bind 127.0.0.1`，打开 [本地页面](http://127.0.0.1:8080/)。浏览器需要 WebGL 2 和 DecompressionStream。两版共用的 24.52 MB 模型包从个人网站读取。Three.js 0.180.0 的 MIT 许可保留在 [three.js](three.js) 文件开头。

用 Node.js 22 或更新版本执行 `node test.mjs`，离线检查部件清单和简化索引。要核对原始模型的所有索引、包围球、白模与彩色切换，可再运行下面两条命令。

```sh
curl -fLO https://yluna-36.github.io/inner/lab/attempts/starwing/edition-03-04.bin
node test.mjs edition-03-04.bin
```

[另一个手办实验 · 看切片里消耗的材料](https://github.com/yluna-36/halo-print-study)
