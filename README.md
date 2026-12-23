# MOL · 分子实验室

高中化学纯前端 3D 教学网站，包含原有有机分子探索器、新增化学反应与工业工艺模式。原生 HTML / CSS / JavaScript，无运行时 npm 依赖、无后端、无 CDN，也不发送用户输入。

## 三种学习模式

| 模式 | 页面 | 能力 |
|---|---|---|
| 分子探索（原首页） | `index.html` | 13 类有机物结构及原有交互 |
| 化学反应 | `chemistry/index.html` | 90 条候选配平反应、定性宏观/微观演示、进度及计量图表 |
| 工业工艺 | `chemistry/process.html` | 10 个工业主题、49 个概念阶段、41 条阶段间连接、40 个 Three.js 组件 |

打开 `chemistry/bromine.html` 可直接进入海水提溴课堂。按 1–4 跳到相应阶段，方向键逐台浏览七台设备，页面未选中控件时空格播放或暂停。可拖动旋转、滚轮缩放和切换剖视。数据位于 `chemistry/src/data/bromine.mjs`。

工业工艺覆盖海水提溴、海水提镁、合成氨、工业制硫酸、工业制硝酸、氯碱工业、高炉炼铁、工业炼铝、石油分馏与裂化、CO₂ 加氢合成甲醇。来源及概念阶段见 [工业主题清单](chemistry/PROCESS-CATALOG.md)，反应列表见 [反应候选清单](chemistry/REACTION-CATALOG.md)。

分子探索原有静态结构数据与渲染维持不变。新模式在教学上采用定性、计量示意模型，非真实工业工况、动力学或平衡计算，不提供危险物质的现场制取操作指导。候选反应尚未逐页覆盖验证上海教材。

## 本地启动

分子探索模式仍然支持直接双击 **index.html**（`file://`），无需服务器。新增两个仿真模式使用 ES Module，请通过本地 HTTP 静态服务器或 GitHub Pages 打开；不需要互联网。

也可以在此目录运行：

```sh
python3 -m http.server 8080
```

在仓库根目录运行后，打开 http://localhost:8080/ ，使用顶部导航切换模式。

## GitHub Pages

继续使用原有仓库根目录作为静态发布目录（Settings → Pages → Deploy from a branch，main / root）。所有页面、模块和资源使用相对路径，支持项目子路径，不需要额外构建。原已配置 GitHub Pages 的仓库可沿用既有发布设置。

## 使用

- 输入中文名、英文名、分子式或内置的结构简式，回车显示第一个匹配项；左侧保留所有匹配项供选择。
- 示例：`C2H6O` / `C₂H₆O`、`CH3CH2OH`、`乙醇`、`ethanol`；`C4H10` 可选择正丁烷与异丁烷；`C6H12O6` 可比较葡萄糖与果糖。
- 13 类筛选：烷烃、烯烃、炔烃、卤代烃、苯环、醇、醛、酸、酯、酰胺、糖类、蛋白质、油脂。
- 鼠标拖动旋转，滚轮缩放，双击复位；支持触摸单指旋转及双指缩放。
- 聚焦画布后，方向键旋转、`+` / `-` 缩放、`0` 复位。
- 球棍、空间填充、棍状模型；氢原子、元素标签、自动旋转、全屏、PNG 导出。

## 科学范围

这是**内置代表性分子库**，不是任意化学式解析器或量子化学计算工具。一个分子式通常不能唯一确定连接关系、立体异构和构象；因此不会从未知分子式虚构三维结构。未收录的输入会明确提示。

小分子模型采用 PubChem 的计算三维构象（包含显式氢），不只是平面图旋转。三油酸甘油酯和三硬脂酸甘油酯因 PubChem 不提供三维记录，采用 PubChem 的连接结构，通过 RDKit ETKDGv3 嵌入、MMFF94 优化生成一个构象，界面单独标注。多重键以两根 / 三根棍显示，苯采用凯库勒键表示，实际芳香环碳碳键等长。空间填充采用范德华半径进行教学可视化；球棍模型的原子尺寸经过缩小。相对分子质量根据常用原子量计算，显示至两位小数。

糖类展示所收录的特定形式，并不代表溶液中的全部环链平衡、异头体或构象。油脂以三油酸甘油酯、三硬脂酸甘油酯等代表具体分子，不为混合物生成虚假的唯一分子式。

蛋白质类别包括甘氨酸、L-丙氨酸、甘氨酰甘氨酸和真实猪胰岛素。胰岛素来源为 RCSB PDB **4INS**，仅保留 A、B 链的重原子，排除水、锌离子和其他链，氢原子开关会禁用。PDB 共价连接按距离及共价半径推断，显示为单线，不区分羰基等键级；不是完整化学键级重建。分子式和相对分子质量针对完整中性分子，不是重原子子集。蛋白质通式不能确定蛋白质的序列或折叠。

## 文件

```text
index.html                 页面（双击打开）
styles.css                 响应式界面
app.js                     本地检索、3D 投影渲染、鼠标与触控交互
molecules.js               随站点内置的三维结构数据
data/*.sdf                 原始 PubChem 三维结构
data/4INS.pdb              原始晶体结构
scripts/prepare_data.py    开发用数据更新脚本（需要网络，非运行依赖）
scripts/check_data.js      数据一致性检查
```

仅分享原分子探索页面时仍可使用前四个文件；若需要全部三种模式，必须保留整个 `chemistry/` 及其内置 Three.js、MIT 许可证和数据文件。完整文件夹包含数据来源，便于核对。没有字体、图片或 JavaScript 的外部网络依赖。来源链接是用户主动打开时才访问的外部页面。

## 数据来源

- [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest)：`record_type=3d`，每条记录保留 PubChem CID 与来源链接。
- [RCSB PDB 4INS](https://www.rcsb.org/structure/4INS)：胰岛素晶体结构，原始文件包含论文与结构元数据。

开发时更新数据：`python3 scripts/prepare_data.py`。该脚本只下载缺失的源文件，日常运行不需要执行。两个长链油脂的三维源文件已附带；如果删除后需要重建，先在临时 Python 环境安装 `rdkit` 并执行 `python scripts/prepare_fats.py`，再执行主脚本。RDKit 仅用于准备数据，网站运行时不需要。添加结构时在脚本的 `SPECS` 列表增加中文名称、PubChem 标识、类别、结构简式和说明，重新生成 `molecules.js`。

数据检查：`node scripts/check_data.js`。不需要安装 Node 包。

## 仿真扩展开发

- `chemistry/src/data/reactions.tsv`：候选反应原始数据；运行 `python3 chemistry/tests/build_catalog.py` 生成并校验目录。
- `chemistry/src/data/processes.mjs`：工业工艺的主题、阶段、连接关系与来源；`chemistry/src/models/`：参数化模型。
- `chemistry/vendor/`：本地 Three.js 及 MIT 许可证；运行网站无需网络。

仿真开发测试需要 Node 可解析 Three.js（与内置版本一致，可在开发环境临时安装 `three@0.188.0`）。运行 `node chemistry/tests/test_models.mjs`、`node chemistry/tests/test_processes.mjs`；静态网站日常使用不需要安装依赖。

### 导出海水提溴单文件

在开发环境安装 `esbuild@0.28.2` 后，运行 `node scripts/export_bromine.mjs`。生成的 `bromine-classroom.html` 内含三维引擎、模型、样式与数据，可离线双击使用。完整站点仍可直接部署至 GitHub Pages。
