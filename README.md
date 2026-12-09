# Arink-paper-view · 科研文献日报归档站

> 在线访问：https://arink-neko.github.io/Arink-paper-view/

**Arink-paper-view** 是一个面向**植物科学、保护基因组学、植物逆境适应与进化生信方向**的每日科研文献跟踪与归档站，自动聚合前沿期刊论文、预印本与开源分析工具，支持按日浏览与跨日全文检索。

---

## 一、收录期刊与数据来源

站点围绕 58 本定向追踪期刊，结合预印本平台、文献数据库与开源社区进行每日多源聚合：

- **全学科综合顶刊（13 本）**：*Nature*、*Science*、*Cell*、*PNAS*、*Nature Communications*、*Science Advances*、*Current Biology*、*PLOS Biology*、*National Science Review*、*Science Bulletin*、*Nature Genetics*、*Nature Reviews Genetics*、*Genome Research*（按领域关键词定向筛选）。
- **植物科学、生态与进化旗舰刊（26 本）**：*Nature Plants*、*Nature Ecology & Evolution*、*Annual Review of Plant Biology*、*Annual Review of Ecology, Evolution, and Systematics*、*Trends in Plant Science*、*Trends in Ecology & Evolution*、*Molecular Plant*、*The Plant Cell*、*New Phytologist*、*Plant Communications*、*Journal of Integrative Plant Biology*、*Plant, Cell & Environment*、*Molecular Biology and Evolution*、*Molecular Ecology*、*Genome Biology*、*Plant Biotechnology Journal*、*Ecology Letters*、*Global Change Biology*、*Global Ecology and Biogeography*、*Journal of Ecology*、*Journal of Applied Ecology*、*Ecography*、*Diversity and Distributions*、*Systematic Biology*、*Biological Reviews*、*Frontiers in Ecology and the Environment*。
- **保护生物学与植物领域专业刊（16 本）**：*Conservation Biology*、*Conservation Letters*、*Biological Conservation*、*Conservation Genetics*、*Evolutionary Applications*、*Plant Diversity*、*Journal of Systematics and Evolution*、*The Plant Journal*、*Plant Physiology*、*Theoretical and Applied Genetics*、*The Crop Journal*、*Horticultural Plant Journal*、*Horticulture Research*、*Agricultural and Forest Meteorology*、*BMC Genomics*、*Frontiers in Plant Science*。
- **生信与生态进化方法学刊（3 本）**：*Molecular Ecology Resources*、*Methods in Ecology and Evolution*、*Bioinformatics*。
- **预印本、数据库与开源工具**：同步覆盖 **bioRxiv**（`plant_biology`、`evolutionary_biology`、`genomics`、`ecology`）、**PubMed / PMC** 文献检索，以及 **GitHub** 上群体基因组、泛基因组/泛转录组、选择性消除与保护基因组相关的活跃开源工具。

---

## 二、覆盖的论文类型与栏目结构

### 重点关注的研究主题

- **濒危与荒漠植物保护基因组学**：群体结构与基因流、群体动态历史、遗传多样性与遗传负荷、选择性消除、局部适应及保护单元划分。
- **迁地与就地保护分子评估**：植物园迁地保育有效性、环境适应下的表达分化、转录可塑性与种质资源保护。
- **植物逆境胁迫与抗寒机制**：抗冻蛋白与极端低温适应、耐盐/抗病等逆境分子调控、信号通路与共表达网络。
- **比较基因组与泛组学演化**：全基因组复制、共线性与基因家族扩张收缩、泛基因组/泛转录组构建及系统发育分析。
- **干旱区生物地理与生信方法**：干旱区及高原植物演化与生态响应，以及群体遗传与比较基因组相关的新算法和开源软件。

### 每日分级阅读形态（1 精读 + 5 速览 + 10 动态）

- **精读（1 篇 / 日）**：优先选取方向最契合且可获取开放正文与配图的文章，围绕科学问题、样本数据、分析方法、主要结果、研究局限与研究参考展开深度拆解。
- **速览（5 篇 / 日）**：提炼中英文标题、完成单位、核心摘要、亮点与研究启发，并附规范中文引文，方便快速筛选值得深入阅读的论文。
- **动态（10 项 / 日）**：汇总当日其余值得留意的期刊论文、预印本进展与近期更新的开源生信工具。
- **周度沉淀**：定期整理当周高价值研究与相关进展，便于阶段性回顾。

---

## 三、核心思路

1. **先抓真实文献，再做语义解析**：所有条目均来自学术索引与开源平台的真实元数据，先经过跨学科噪音排除、去重与主题相关性评分，再交由模型整理摘要与深度解读，减少漏检和幻觉引用。
2. **按投入产出比分层阅读**：每天固定拆分为「1 篇精读 + 5 篇速览 + 10 条动态」，在保证信息覆盖面的同时控制阅读负担；遇到发文冷清日会自动从高分候选中择优补位，维持内容质量稳定。
3. **纯静态归档与即时检索**：本仓库仅保存生成的静态页面与轻量索引数据，既能按日期回看往期日报，也能在归档页直接按关键词和栏目类型快速检索历史文献。

---

## 四、目录说明

```text
.
├── index.html          # 最新一期文献日报
├── archive.html        # 历史归档与关键词检索页
├── weekly.html         # 周度沉淀汇总页
├── days/               # 每日归档页面
├── weekly/             # 周报归档页面
├── assets/             # 样式与前端交互脚本
└── data/               # 归档检索索引与站点元数据
```
