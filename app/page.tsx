"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BellRing,
  Check,
  ChevronDown,
  CircleHelp,
  Cpu,
  Download,
  Eye,
  Gauge,
  Info,
  LayoutDashboard,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
  WalletCards,
  X,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";

type RangeKey = "1M" | "3M" | "1Y" | "3Y";

type Stock = {
  symbol: string;
  exchange: string;
  name: string;
  enName: string;
  sector: string;
  price: string;
  change: number;
  score: number;
  rating: string;
  marketCap: string;
  pe: string;
  roe: string;
  dividend: string;
  alpha: string;
  sharpe: string;
  drawdown: string;
  winRate: string;
  summary: string;
  thesis: string;
  risk: string;
  spark: number[];
  benchmark: number[];
  factors: {
    quality: number;
    growth: number;
    momentum: number;
    value: number;
    risk: number;
  };
};

const stocks: Stock[] = [
  {
    symbol: "600519",
    exchange: "SH",
    name: "贵州茅台",
    enName: "Kweichow Moutai",
    sector: "消费 · 白酒",
    price: "1,438.20",
    change: 1.86,
    score: 89,
    rating: "核心持有",
    marketCap: "1.81万亿",
    pe: "21.8×",
    roe: "31.6%",
    dividend: "3.42%",
    alpha: "+8.7%",
    sharpe: "1.42",
    drawdown: "-11.8%",
    winRate: "63.4%",
    summary: "高现金流与强品牌壁垒构成质量底仓，盈利确定性在五股组合中居首。",
    thesis: "渠道库存趋于健康，分红能力稳定，估值处于历史中枢偏下区间。",
    risk: "需求恢复节奏、渠道价格波动及消费税政策预期。",
    spark: [
      100, 101, 99, 104, 106, 105, 110, 112, 109, 114, 118, 121, 119, 124, 128,
      131, 129, 136,
    ],
    benchmark: [
      100, 99, 101, 102, 100, 103, 105, 104, 106, 107, 106, 109, 111, 110, 113,
      114, 116, 117,
    ],
    factors: { quality: 96, growth: 78, momentum: 84, value: 79, risk: 88 },
  },
  {
    symbol: "300750",
    exchange: "SZ",
    name: "宁德时代",
    enName: "CATL",
    sector: "新能源 · 电池",
    price: "276.64",
    change: 2.34,
    score: 87,
    rating: "积极增配",
    marketCap: "1.22万亿",
    pe: "19.6×",
    roe: "24.1%",
    dividend: "1.61%",
    alpha: "+12.4%",
    sharpe: "1.36",
    drawdown: "-17.5%",
    winRate: "60.8%",
    summary: "全球电池龙头，技术、规模与海外扩张形成增长弹性，动量信号转强。",
    thesis: "储能需求与海外产能爬坡打开第二增长曲线，单位盈利韧性优于行业。",
    risk: "价格竞争、海外贸易政策与新技术路线替代。",
    spark: [
      100, 96, 99, 103, 101, 107, 111, 108, 115, 119, 117, 123, 128, 124, 132,
      139, 136, 145,
    ],
    benchmark: [
      100, 101, 99, 102, 103, 102, 105, 106, 104, 108, 110, 109, 112, 115, 114,
      117, 119, 120,
    ],
    factors: { quality: 91, growth: 94, momentum: 88, value: 76, risk: 72 },
  },
  {
    symbol: "601728",
    exchange: "SH",
    name: "中国电信",
    enName: "China Telecom",
    sector: "通信 · 算力",
    price: "7.41",
    change: 0.82,
    score: 83,
    rating: "稳健增配",
    marketCap: "6,781亿",
    pe: "17.3×",
    roe: "7.4%",
    dividend: "4.29%",
    alpha: "+5.9%",
    sharpe: "1.28",
    drawdown: "-9.6%",
    winRate: "61.2%",
    summary: "高股息防御属性叠加云与算力增长，能有效降低组合波动。",
    thesis: "资本开支趋稳释放现金流，产业数字化收入提升业务结构质量。",
    risk: "传统业务增长有限、算力投入回报期较长。",
    spark: [
      100, 102, 103, 101, 104, 106, 107, 109, 108, 111, 113, 112, 115, 117, 116,
      120, 121, 123,
    ],
    benchmark: [
      100, 99, 101, 102, 103, 102, 104, 105, 104, 107, 109, 108, 111, 112, 113,
      115, 114, 117,
    ],
    factors: { quality: 84, growth: 75, momentum: 81, value: 88, risk: 93 },
  },
  {
    symbol: "000333",
    exchange: "SZ",
    name: "美的集团",
    enName: "Midea Group",
    sector: "制造 · 家电",
    price: "78.92",
    change: -0.36,
    score: 85,
    rating: "稳健持有",
    marketCap: "6,043亿",
    pe: "14.7×",
    roe: "21.9%",
    dividend: "4.51%",
    alpha: "+7.1%",
    sharpe: "1.31",
    drawdown: "-12.7%",
    winRate: "62.1%",
    summary: "全球化制造平台兼具价值与质量，现金流和分红提供安全边际。",
    thesis: "海外自有品牌增长、ToB业务扩张与供应链效率改善驱动盈利。",
    risk: "海外汇率、原材料价格与地产链需求波动。",
    spark: [
      100, 103, 102, 105, 107, 106, 109, 112, 111, 115, 113, 117, 120, 118, 122,
      125, 123, 127,
    ],
    benchmark: [
      100, 101, 100, 102, 104, 103, 105, 106, 105, 108, 107, 110, 112, 111, 114,
      115, 116, 118,
    ],
    factors: { quality: 92, growth: 80, momentum: 76, value: 90, risk: 86 },
  },
  {
    symbol: "002594",
    exchange: "SZ",
    name: "比亚迪",
    enName: "BYD",
    sector: "汽车 · 新能源",
    price: "328.15",
    change: -1.12,
    score: 81,
    rating: "均衡持有",
    marketCap: "9,548亿",
    pe: "24.2×",
    roe: "23.6%",
    dividend: "1.18%",
    alpha: "+9.6%",
    sharpe: "1.14",
    drawdown: "-21.2%",
    winRate: "58.7%",
    summary: "垂直整合与规模优势支撑全球化扩张，高增长伴随更高波动。",
    thesis: "海外销量、智能化产品周期与成本控制仍是中期核心变量。",
    risk: "行业价格战、海外政策、产品结构与毛利率波动。",
    spark: [
      100, 98, 95, 101, 105, 102, 109, 113, 110, 117, 121, 118, 126, 123, 130,
      127, 134, 139,
    ],
    benchmark: [
      100, 99, 98, 101, 102, 101, 104, 106, 105, 108, 110, 109, 112, 114, 113,
      116, 117, 119,
    ],
    factors: { quality: 86, growth: 92, momentum: 79, value: 72, risk: 66 },
  },
];

const allocations = [
  { symbol: "600519", name: "贵州茅台", weight: 26, color: "#d6b875" },
  { symbol: "300750", name: "宁德时代", weight: 22, color: "#2dd4a8" },
  { symbol: "601728", name: "中国电信", weight: 20, color: "#7aa7ff" },
  { symbol: "000333", name: "美的集团", weight: 18, color: "#b99aff" },
  { symbol: "002594", name: "比亚迪", weight: 14, color: "#ff8f70" },
];

const rangeScale: Record<RangeKey, number> = {
  "1M": 0.28,
  "3M": 0.5,
  "1Y": 1,
  "3Y": 1.45,
};

function scaledSeries(values: number[], range: RangeKey) {
  const factor = rangeScale[range];
  return values.map((value) => 100 + (value - 100) * factor);
}

function chartPath(values: number[]) {
  const width = 760;
  const height = 238;
  const min = Math.min(...values) - 4;
  const max = Math.max(...values) + 4;
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / (max - min)) * height;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

function MiniSparkline({
  values,
  positive,
}: {
  values: number[];
  positive: boolean;
}) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return (
    <div className="mini-spark" aria-hidden="true">
      {values.slice(-10).map((value, index) => (
        <span
          key={`${value}-${index}`}
          className={positive ? "positive" : "negative"}
          style={{ height: `${24 + ((value - min) / range) * 76}%` }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [selectedSymbol, setSelectedSymbol] = useState("600519");
  const [range, setRange] = useState<RangeKey>("1Y");
  const [compare, setCompare] = useState(true);
  const [search, setSearch] = useState("");
  const [alerts, setAlerts] = useState<string[]>(["300750"]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [labOpen, setLabOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [weights, setWeights] = useState({
    quality: 30,
    growth: 25,
    momentum: 20,
    value: 15,
    risk: 10,
  });

  const selected =
    stocks.find((stock) => stock.symbol === selectedSymbol) ?? stocks[0];
  const filteredStocks = stocks.filter((stock) =>
    `${stock.name}${stock.enName}${stock.symbol}${stock.sector}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const stockSeries = useMemo(
    () => scaledSeries(selected.spark, range),
    [selected, range],
  );
  const benchmarkSeries = useMemo(
    () => scaledSeries(selected.benchmark, range),
    [selected, range],
  );
  const combinedScore = useMemo(() => {
    const total =
      Object.values(weights).reduce((sum, value) => sum + value, 0) || 1;
    return Math.round(
      (selected.factors.quality * weights.quality +
        selected.factors.growth * weights.growth +
        selected.factors.momentum * weights.momentum +
        selected.factors.value * weights.value +
        selected.factors.risk * weights.risk) /
        total,
    );
  }, [selected, weights]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function toggleAlert(symbol: string) {
    setAlerts((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol],
    );
    showToast(
      alerts.includes(symbol) ? "已关闭价格信号提醒" : "已加入价格信号提醒",
    );
  }

  function exportReport() {
    const rows = [
      ["RuyiDailyStockAnalysis / 如意金股"],
      ["作者", "王宇晨"],
      ["标的", `${selected.name} (${selected.exchange}.${selected.symbol})`],
      ["量化评分", `${combinedScore}/100`],
      ["模型观点", selected.rating],
      ["年化Alpha", selected.alpha],
      ["夏普比率", selected.sharpe],
      ["最大回撤", selected.drawdown],
      ["投资逻辑", selected.thesis],
      ["核心风险", selected.risk],
      ["说明", "课程演示数据，不构成任何投资建议"],
    ];
    const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `如意金股_${selected.symbol}_分析摘要.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("分析摘要已导出");
  }

  const factorItems = [
    {
      key: "quality",
      label: "质量",
      value: selected.factors.quality,
      tone: "gold",
    },
    {
      key: "growth",
      label: "成长",
      value: selected.factors.growth,
      tone: "green",
    },
    {
      key: "momentum",
      label: "动量",
      value: selected.factors.momentum,
      tone: "blue",
    },
    {
      key: "value",
      label: "估值",
      value: selected.factors.value,
      tone: "purple",
    },
    {
      key: "risk",
      label: "风控",
      value: selected.factors.risk,
      tone: "orange",
    },
  ] as const;

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#overview" aria-label="如意金股首页">
          <span className="brand-mark">如</span>
          <span>
            <strong>如意金股</strong>
            <small>RuyiDailyStockAnalysis</small>
          </span>
        </a>
        <nav
          className={`nav-links ${mobileOpen ? "is-open" : ""}`}
          aria-label="主导航"
        >
          <a
            className="active"
            href="#overview"
            onClick={() => setMobileOpen(false)}
          >
            <LayoutDashboard size={16} /> 市场总览
          </a>
          <a href="#portfolio" onClick={() => setMobileOpen(false)}>
            <WalletCards size={16} /> 智能组合
          </a>
          <a href="#research" onClick={() => setMobileOpen(false)}>
            <BarChart3 size={16} /> 量化研究
          </a>
          <a href="#method" onClick={() => setMobileOpen(false)}>
            <CircleHelp size={16} /> 方法说明
          </a>
        </nav>
        <div className="top-actions">
          <div className="market-status">
            <span /> 模型已更新 · 15:00 CST
          </div>
          <button
            className="icon-button"
            aria-label="通知"
            onClick={() => showToast("暂无新的模型预警")}
          >
            <Bell size={18} />
          </button>
          <button className="avatar" aria-label="作者：王宇晨">
            WY
          </button>
          <button
            className="menu-button"
            aria-label="打开菜单"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero" id="overview">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> AI MULTI-FACTOR ENGINE · V2.6
          </div>
          <h1>
            从市场噪声中，
            <br />
            <span>筛出真正的好公司。</span>
          </h1>
          <p>
            融合基本面、估值、动量与风险约束，以可解释的量化框架追踪 5
            家中国核心资产。
          </p>
          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() =>
                document
                  .querySelector("#research")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              查看今日金股 <ArrowRight size={17} />
            </button>
            <button
              className="secondary-button"
              onClick={() => setLabOpen(true)}
            >
              <SlidersHorizontal size={16} /> 自定义策略
            </button>
          </div>
          <div className="trust-row">
            <span>
              <ShieldCheck size={15} /> 风险预算约束
            </span>
            <span>
              <Cpu size={15} /> 五因子模型
            </span>
            <span>
              <Eye size={15} /> 全过程可解释
            </span>
          </div>
        </div>
        <div className="hero-score-card">
          <div className="card-grid-glow" />
          <div className="score-card-head">
            <span>如意精选组合</span>
            <span className="live-pill">
              <i /> DAILY SIGNAL
            </span>
          </div>
          <div className="score-main">
            <div
              className="score-ring"
              style={{ "--score": "82.6%" } as React.CSSProperties}
            >
              <div>
                <strong>82.6</strong>
                <small>综合评分</small>
              </div>
            </div>
            <div className="score-copy">
              <span className="signal-badge">
                <TrendingUp size={14} /> 信号偏多
              </span>
              <h3>优质资产占优</h3>
              <p>质量与股息因子贡献上升，组合风险处于目标区间。</p>
            </div>
          </div>
          <div className="score-stats">
            <div>
              <span>模拟年化</span>
              <strong>18.7%</strong>
              <small>+4.2% vs 沪深300</small>
            </div>
            <div>
              <span>夏普比率</span>
              <strong>1.36</strong>
              <small>近 36 个月</small>
            </div>
            <div>
              <span>最大回撤</span>
              <strong>-13.8%</strong>
              <small>风险预算内</small>
            </div>
          </div>
          <div className="data-note">
            <Info size={13} /> 课程演示模型 · 非实时行情 · 不构成投资建议
          </div>
        </div>
      </section>

      <section className="ticker-strip" aria-label="五只股票行情摘要">
        {stocks.map((stock) => (
          <button
            key={stock.symbol}
            className={selectedSymbol === stock.symbol ? "active" : ""}
            onClick={() => setSelectedSymbol(stock.symbol)}
          >
            <div>
              <strong>{stock.name}</strong>
              <small>
                {stock.exchange}.{stock.symbol}
              </small>
            </div>
            <span>¥{stock.price}</span>
            <em className={stock.change >= 0 ? "up" : "down"}>
              {stock.change >= 0 ? (
                <ArrowUpRight size={13} />
              ) : (
                <ArrowDownRight size={13} />
              )}
              {Math.abs(stock.change).toFixed(2)}%
            </em>
          </button>
        ))}
      </section>

      <section className="dashboard-section" id="research">
        <div className="section-heading">
          <div>
            <span className="section-kicker">TODAY&apos;S QUANT SELECTION</span>
            <h2>今日量化金股</h2>
            <p>基于 2026 Q2 课程演示数据的截面打分与风险调整结果</p>
          </div>
          <div className="section-tools">
            <label className="search-box">
              <Search size={16} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="搜索股票 / 代码"
                aria-label="搜索股票"
              />
            </label>
            <button className="outline-button" onClick={exportReport}>
              <Download size={16} /> 导出分析
            </button>
          </div>
        </div>

        <div className="workspace-grid">
          <aside className="stock-panel">
            <div className="panel-title">
              <span>精选标的 · {filteredStocks.length}</span>
              <button
                aria-label="筛选设置"
                onClick={() => showToast("当前显示全部 5 个核心标的")}
              >
                <Settings2 size={16} />
              </button>
            </div>
            <div className="stock-list">
              {filteredStocks.map((stock, index) => (
                <button
                  key={stock.symbol}
                  className={`stock-row ${selectedSymbol === stock.symbol ? "selected" : ""}`}
                  onClick={() => setSelectedSymbol(stock.symbol)}
                >
                  <span className="rank">0{index + 1}</span>
                  <span className="stock-identity">
                    <span className="stock-logo">{stock.name.slice(0, 1)}</span>
                    <span>
                      <strong>{stock.name}</strong>
                      <small>
                        {stock.exchange}.{stock.symbol} ·{" "}
                        {stock.sector.split(" · ")[1]}
                      </small>
                    </span>
                  </span>
                  <MiniSparkline
                    values={stock.spark}
                    positive={stock.change >= 0}
                  />
                  <span className="stock-price">
                    <strong>¥{stock.price}</strong>
                    <small className={stock.change >= 0 ? "up" : "down"}>
                      {stock.change > 0 ? "+" : ""}
                      {stock.change.toFixed(2)}%
                    </small>
                  </span>
                  <span className="stock-score">
                    <strong>{stock.score}</strong>
                    <small>量化分</small>
                  </span>
                </button>
              ))}
              {filteredStocks.length === 0 && (
                <div className="empty-state">没有匹配的标的</div>
              )}
            </div>
          </aside>

          <article className="analysis-panel">
            <div className="analysis-head">
              <div className="selected-company">
                <span className="company-logo">
                  {selected.name.slice(0, 1)}
                </span>
                <div>
                  <div>
                    <h3>{selected.name}</h3>
                    <span className="rating-pill">{selected.rating}</span>
                  </div>
                  <p>
                    {selected.enName} · {selected.exchange}.{selected.symbol} ·{" "}
                    {selected.sector}
                  </p>
                </div>
              </div>
              <div className="selected-price">
                <span>
                  <strong>¥{selected.price}</strong>
                  <em className={selected.change >= 0 ? "up" : "down"}>
                    {selected.change >= 0 ? "+" : ""}
                    {selected.change.toFixed(2)}%
                  </em>
                </span>
                <div>
                  <button
                    className={
                      alerts.includes(selected.symbol) ? "alert-active" : ""
                    }
                    aria-label="切换提醒"
                    onClick={() => toggleAlert(selected.symbol)}
                  >
                    {alerts.includes(selected.symbol) ? (
                      <BellRing size={16} />
                    ) : (
                      <Bell size={16} />
                    )}
                  </button>
                  <button
                    aria-label="收藏"
                    onClick={() => showToast("已加入自选观察")}
                  >
                    <Star size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="metrics-row">
              <div>
                <span>总市值</span>
                <strong>{selected.marketCap}</strong>
              </div>
              <div>
                <span>滚动市盈率</span>
                <strong>{selected.pe}</strong>
              </div>
              <div>
                <span>净资产收益率</span>
                <strong>{selected.roe}</strong>
              </div>
              <div>
                <span>股息率</span>
                <strong>{selected.dividend}</strong>
              </div>
            </div>

            <div className="chart-block">
              <div className="chart-toolbar">
                <div>
                  <span className="legend stock">
                    <i /> {selected.name}
                  </span>
                  <button
                    className={`legend benchmark ${compare ? "enabled" : ""}`}
                    onClick={() => setCompare(!compare)}
                  >
                    <i /> 沪深300
                  </button>
                </div>
                <div className="range-switcher">
                  {(["1M", "3M", "1Y", "3Y"] as RangeKey[]).map((item) => (
                    <button
                      key={item}
                      className={range === item ? "active" : ""}
                      onClick={() => setRange(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="chart-canvas">
                <div className="axis-labels">
                  <span>150</span>
                  <span>125</span>
                  <span>100</span>
                  <span>75</span>
                </div>
                <svg
                  viewBox="0 0 760 270"
                  role="img"
                  aria-label={`${selected.name}${range}区间累计收益曲线`}
                >
                  <defs>
                    <linearGradient
                      id="areaGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#d6b875"
                        stopOpacity="0.28"
                      />
                      <stop offset="100%" stopColor="#d6b875" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[34, 93, 152, 211].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="760"
                      y2={y}
                      className="grid-line"
                    />
                  ))}
                  <path
                    d={`${chartPath(stockSeries)} L 760 270 L 0 270 Z`}
                    fill="url(#areaGradient)"
                  />
                  <path d={chartPath(stockSeries)} className="stock-line" />
                  {compare && (
                    <path
                      d={chartPath(benchmarkSeries)}
                      className="benchmark-line"
                    />
                  )}
                  <circle
                    cx="760"
                    cy={Math.max(
                      10,
                      Math.min(
                        252,
                        238 -
                          ((stockSeries.at(-1)! -
                            (Math.min(...stockSeries) - 4)) /
                            (Math.max(...stockSeries) +
                              4 -
                              (Math.min(...stockSeries) - 4))) *
                            238,
                      ),
                    )}
                    r="5"
                    className="end-point"
                  />
                </svg>
                <div className="x-labels">
                  <span>起点</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>最新</span>
                </div>
              </div>
            </div>

            <div className="risk-strip">
              <div>
                <span>模拟年化 Alpha</span>
                <strong className="up">{selected.alpha}</strong>
                <small>
                  <TrendingUp size={13} /> 优于基准
                </small>
              </div>
              <div>
                <span>夏普比率</span>
                <strong>{selected.sharpe}</strong>
                <small>
                  <Gauge size={13} /> 风险收益良好
                </small>
              </div>
              <div>
                <span>最大回撤</span>
                <strong>{selected.drawdown}</strong>
                <small>
                  <TrendingDown size={13} /> 历史压力区间
                </small>
              </div>
              <div>
                <span>月度胜率</span>
                <strong>{selected.winRate}</strong>
                <small>
                  <Target size={13} /> 滚动 36 个月
                </small>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="insight-grid" id="portfolio">
        <article className="factor-card">
          <div className="card-heading">
            <div>
              <span className="section-kicker">FACTOR EXPOSURE</span>
              <h3>五因子信号透视</h3>
            </div>
            <div className="model-score">
              <span>模型评分</span>
              <strong>{combinedScore}</strong>
              <small>/ 100</small>
            </div>
          </div>
          <p className="card-intro">{selected.summary}</p>
          <div className="factor-list">
            {factorItems.map((factor) => (
              <div className="factor-item" key={factor.key}>
                <div>
                  <span>{factor.label}</span>
                  <em>{factor.value}</em>
                </div>
                <div className="progress-track">
                  <span
                    className={factor.tone}
                    style={{ width: `${factor.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="text-button" onClick={() => setLabOpen(true)}>
            调整因子权重 <ArrowRight size={15} />
          </button>
        </article>

        <article className="allocation-card">
          <div className="card-heading">
            <div>
              <span className="section-kicker">SMART ALLOCATION</span>
              <h3>建议组合配置</h3>
            </div>
            <span className="risk-level">
              <ShieldCheck size={14} /> 中等风险
            </span>
          </div>
          <div className="allocation-content">
            <div
              className="donut"
              aria-label="五股权重分配：贵州茅台26%，宁德时代22%，中国电信20%，美的集团18%，比亚迪14%"
            >
              <div>
                <strong>5</strong>
                <small>核心持仓</small>
              </div>
            </div>
            <div className="allocation-list">
              {allocations.map((item) => (
                <button
                  key={item.symbol}
                  onClick={() => {
                    setSelectedSymbol(item.symbol);
                    document
                      .querySelector("#research")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span>
                    <i style={{ background: item.color }} />
                    {item.name}
                  </span>
                  <strong>{item.weight}%</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="portfolio-footer">
            <span>
              <i /> 目标波动率 14.0%
            </span>
            <button onClick={() => showToast("组合配置已按当前模型刷新")}>
              重新优化 <Zap size={14} />
            </button>
          </div>
        </article>

        <article className="thesis-card">
          <div className="card-heading">
            <div>
              <span className="section-kicker">AI RESEARCH NOTE</span>
              <h3>模型观点</h3>
            </div>
            <span className="ai-chip">
              <Cpu size={14} /> 可解释 AI
            </span>
          </div>
          <div className="thesis-block positive-thesis">
            <span>
              <Check size={15} />
            </span>
            <div>
              <strong>核心逻辑</strong>
              <p>{selected.thesis}</p>
            </div>
          </div>
          <div className="thesis-block risk-thesis">
            <span>!</span>
            <div>
              <strong>主要风险</strong>
              <p>{selected.risk}</p>
            </div>
          </div>
          <div className="confidence">
            <span>模型置信度</span>
            <div>
              <i style={{ width: `${Math.min(96, selected.score + 3)}%` }} />
            </div>
            <strong>{Math.min(96, selected.score + 3)}%</strong>
          </div>
        </article>
      </section>

      <section className="method-section" id="method">
        <div className="method-copy">
          <span className="section-kicker">METHODOLOGY</span>
          <h2>让每一个信号，都有迹可循。</h2>
          <p>
            如意金股不是“黑箱荐股”。模型先评估公司质量与成长，再检查估值和价格趋势，最后通过风险预算决定组合权重。
          </p>
        </div>
        <div className="method-steps">
          <div>
            <span>01</span>
            <i>
              <BarChart3 size={20} />
            </i>
            <strong>数据清洗</strong>
            <small>财务 · 价格 · 行业</small>
          </div>
          <ArrowRight className="step-arrow" size={18} />
          <div>
            <span>02</span>
            <i>
              <Cpu size={20} />
            </i>
            <strong>因子打分</strong>
            <small>质量 · 成长 · 估值</small>
          </div>
          <ArrowRight className="step-arrow" size={18} />
          <div>
            <span>03</span>
            <i>
              <SlidersHorizontal size={20} />
            </i>
            <strong>风险约束</strong>
            <small>波动 · 回撤 · 相关性</small>
          </div>
          <ArrowRight className="step-arrow" size={18} />
          <div>
            <span>04</span>
            <i>
              <Target size={20} />
            </i>
            <strong>组合输出</strong>
            <small>权重 · 信号 · 解释</small>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">如</span>
          <div>
            <strong>如意金股</strong>
            <small>RuyiDailyStockAnalysis</small>
          </div>
        </div>
        <p>
          本网站仅用于 AI
          量化课程实践。所有行情、指标与回测结果均为演示数据，不构成证券研究报告或任何投资建议。
        </p>
        <div>
          <span>
            Designed &amp; Built by <strong>王宇晨</strong>
          </span>
          <span>© 2026 RuyiDailyStockAnalysis</span>
        </div>
      </footer>

      {labOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLabOpen(false);
          }}
        >
          <section
            className="strategy-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="strategy-title"
          >
            <div className="modal-head">
              <div>
                <span className="eyebrow">
                  <SlidersHorizontal size={13} /> STRATEGY LAB
                </span>
                <h2 id="strategy-title">自定义五因子策略</h2>
                <p>调整权重，实时观察 {selected.name} 的综合评分变化。</p>
              </div>
              <button
                aria-label="关闭策略面板"
                onClick={() => setLabOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-score">
              <span>当前模型评分</span>
              <strong>{combinedScore}</strong>
              <small>/ 100</small>
              <em className={combinedScore >= 82 ? "up" : ""}>
                {combinedScore >= 82 ? "信号偏多" : "信号中性"}
              </em>
            </div>
            <div className="weight-controls">
              {factorItems.map((factor) => (
                <label key={factor.key}>
                  <span>
                    {factor.label}
                    <small>因子得分 {factor.value}</small>
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={weights[factor.key]}
                    onChange={(event) =>
                      setWeights({
                        ...weights,
                        [factor.key]: Number(event.target.value),
                      })
                    }
                  />
                  <strong>{weights[factor.key]}%</strong>
                </label>
              ))}
            </div>
            <div className="weight-total">
              <span>权重合计</span>
              <strong
                className={
                  Object.values(weights).reduce(
                    (sum, value) => sum + value,
                    0,
                  ) === 100
                    ? "valid"
                    : ""
                }
              >
                {Object.values(weights).reduce((sum, value) => sum + value, 0)}%
              </strong>
            </div>
            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() =>
                  setWeights({
                    quality: 30,
                    growth: 25,
                    momentum: 20,
                    value: 15,
                    risk: 10,
                  })
                }
              >
                恢复默认
              </button>
              <button
                className="primary-button"
                onClick={() => {
                  setLabOpen(false);
                  showToast("新策略权重已应用到分析面板");
                }}
              >
                <Check size={16} /> 应用策略
              </button>
            </div>
          </section>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <Check size={15} /> {toast}
        </div>
      )}
    </main>
  );
}
