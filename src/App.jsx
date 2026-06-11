import React from "react";
import {
  AlertTriangle,
  Archive,
  ArrowDownUp,
  BarChart3,
  BatteryCharging,
  Boxes,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  DatabaseBackup,
  Layers,
  LayoutGrid,
  PackagePlus,
  Plus,
  QrCode,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Tag,
  TrendingUp,
  UserRound,
} from "lucide-react";

const tabs = [
  { id: "dashboard", label: "总览", icon: LayoutGrid },
  { id: "stockIn", label: "入库", icon: PackagePlus },
  { id: "products", label: "商品", icon: Boxes },
  { id: "audit", label: "盘点", icon: ClipboardCheck },
  { id: "reports", label: "报表", icon: BarChart3 },
];

const stats = [
  { label: "配件总数", value: "1,248", icon: Archive },
  { label: "库存总量", value: "45,902", icon: TrendingUp },
];

const actions = [
  { label: "入库", icon: PackagePlus, view: "stockIn" },
  { label: "出库", icon: ArrowDownUp, view: "products" },
  { label: "批量出库", icon: Layers, view: "audit" },
  { label: "商品管理", icon: Boxes, view: "products" },
  { label: "分类管理", icon: Tag, view: "categories" },
  { label: "数据统计", icon: BarChart3, view: "reports" },
];

const products = [
  {
    name: "透明硅胶保护壳",
    meta: "iPhone 15 Pro • Apple",
    count: 142,
    state: "在库充足",
    tone: "success",
    color: "from-sky-100 to-cyan-50",
  },
  {
    name: "快充电池模组",
    meta: "iPhone 14 • 南方科技",
    count: 18,
    state: "低库存",
    tone: "danger",
    color: "from-amber-100 to-orange-50",
  },
  {
    name: "OLED 屏幕总成",
    meta: "iPhone 13 • 全新原装",
    count: 76,
    state: "在库充足",
    tone: "success",
    color: "from-violet-100 to-fuchsia-50",
  },
  {
    name: "后壳总成 午夜色",
    meta: "iPhone 15 • 后壳报价",
    count: 31,
    state: "待复核",
    tone: "warning",
    color: "from-slate-100 to-zinc-50",
  },
];

const categories = [
  { name: "屏幕报价", count: 356, icon: Smartphone, accent: "bg-blue-50 text-primary" },
  { name: "电池报价", count: 214, icon: BatteryCharging, accent: "bg-green-50 text-success" },
  { name: "后壳报价", count: 168, icon: ShieldCheck, accent: "bg-purple-50 text-tertiary" },
  { name: "颜色与报价", count: 96, icon: CircleDollarSign, accent: "bg-orange-50 text-warning" },
];

const audits = [
  { title: "A区 03号架", detail: "待盘点 58 件", progress: 78 },
  { title: "屏幕报价分类", detail: "差异 3 件", progress: 42 },
  { title: "电池数据管理", detail: "待复核 12 件", progress: 61 },
];

const reportRows = [
  ["今日入库", "326", "+18%"],
  ["今日出库", "284", "+7%"],
  ["库存预警", "14", "-3"],
];

function IconButton({ children, label, onClick }) {
  return (
    <button
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-text-secondary transition active:scale-95 hover:bg-surface-high/70"
      onClick={onClick}
      title={label}
    >
      {children}
    </button>
  );
}

function TopBar({ title, subtitle, back, onBack }) {
  return (
    <header className="glass sticky top-0 z-20 border-b border-outline-soft/40 px-4 pb-3 pt-4">
      <div className="flex items-center justify-between">
        {back ? (
          <button className="flex items-center gap-1 text-primary active:opacity-70" onClick={onBack}>
            <ChevronLeft size={24} />
            <span className="text-[17px]">返回</span>
          </button>
        ) : (
          <IconButton label="设置">
            <Settings size={21} />
          </IconButton>
        )}
        <div className="text-center">
          <p className="text-[13px] leading-[18px] text-text-secondary">{subtitle}</p>
          <h1 className="text-[17px] font-semibold leading-[22px]">{title}</h1>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-surface-high text-[12px] font-semibold text-primary">
          <UserRound size={19} />
        </div>
      </div>
    </header>
  );
}

function Section({ title, children, action }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[17px] font-semibold leading-[22px]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl bg-surface-primary shadow-soft ${className}`}>{children}</div>;
}

function SearchBar({ placeholder = "搜索配件、型号或条码" }) {
  return (
    <label className="relative block">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={19} />
      <input
        className="h-10 w-full rounded-xl border-0 bg-surface-high py-2 pl-10 pr-3 text-[15px] outline-none ring-0 placeholder:text-text-secondary focus:ring-2 focus:ring-primary/45"
        placeholder={placeholder}
      />
    </label>
  );
}

function ProductRow({ item }) {
  const tone = {
    success: "text-success",
    warning: "text-warning",
    danger: "text-danger",
  }[item.tone];
  return (
    <div className="flex min-h-[68px] items-center gap-3 border-b border-outline-soft/35 px-4 py-3 last:border-b-0">
      <div className={`h-11 w-11 rounded-lg bg-gradient-to-br ${item.color}`} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[17px] font-semibold leading-[22px]">{item.name}</p>
        <p className="truncate text-[15px] leading-[20px] text-text-secondary">{item.meta}</p>
      </div>
      <div className="text-right">
        <p className="text-[17px] font-semibold leading-[22px]">{item.count}</p>
        <p className={`text-[13px] leading-[18px] ${tone}`}>{item.state}</p>
      </div>
      <ChevronRight className="text-outline-soft" size={18} />
    </div>
  );
}

function Dashboard({ setView }) {
  return (
    <>
      <TopBar title="Inventory" subtitle="Smart Inventory" />
      <main className="space-y-6 px-4 pb-28 pt-6">
        <div>
          <h2 className="text-[34px] font-bold leading-[41px]">库存总览</h2>
          <p className="mt-1 text-[15px] leading-[20px] text-text-secondary">手机配件、报价、库存和盘点集中管理</p>
        </div>
        <section className="grid grid-cols-2 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card className="flex h-32 flex-col justify-between p-4" key={stat.label}>
                <Icon className="text-text-secondary" size={24} />
                <div>
                  <p className="text-[15px] leading-[20px] text-text-secondary">{stat.label}</p>
                  <p className="text-[28px] font-bold leading-[34px]">{stat.value}</p>
                </div>
              </Card>
            );
          })}
          <Card className="col-span-2 flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-danger">
                <AlertTriangle size={23} />
              </div>
              <div>
                <p className="text-[15px] leading-[20px] text-text-secondary">低库存配件数量</p>
                <p className="text-[17px] font-semibold leading-[22px] text-danger">14 项亟需补货</p>
              </div>
            </div>
            <ChevronRight className="text-outline-soft" size={20} />
          </Card>
        </section>
        <Section title="快捷操作">
          <Card className="grid grid-cols-3 gap-y-6 p-4">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <button className="flex flex-col items-center gap-2 active:opacity-70" key={action.label} onClick={() => setView(action.view)}>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-primary">
                    <Icon size={22} />
                  </span>
                  <span className="text-[13px] leading-[18px]">{action.label}</span>
                </button>
              );
            })}
          </Card>
        </Section>
        <Section title="库存动态" action={<button className="text-[15px] text-primary">查看全部</button>}>
          <Card className="divide-y divide-outline-soft/35">
            {["iPhone 15 Pro 透明壳入库 +32", "OLED 屏幕总成出库 -8", "A区 03号架完成盘点"].map((event, index) => (
              <div className="flex items-center gap-3 px-4 py-3" key={event}>
                <CheckCircle2 className={index === 1 ? "text-warning" : "text-success"} size={22} />
                <p className="flex-1 text-[15px] leading-[20px]">{event}</p>
                <span className="text-[13px] text-text-secondary">{index + 1}h</span>
              </div>
            ))}
          </Card>
        </Section>
      </main>
    </>
  );
}

function StockIn({ setView }) {
  return (
    <>
      <TopBar title="入库操作" subtitle="库存事务" back onBack={() => setView("dashboard")} />
      <main className="space-y-6 px-4 pb-28 pt-6">
        <Card className="overflow-hidden">
          {[
            ["选择配件", "点击选择或扫描条码...", QrCode],
            ["入库数量", "128", Plus],
            ["存放货架", "A区 - 03号架", ChevronRight],
            ["入库时间", "2026-06-11 11:30", ChevronRight],
            ["操作人", "张三 (当前用户)", UserRound],
          ].map(([label, value, Icon], index) => (
            <div className="flex min-h-[62px] items-center justify-between border-b border-outline-soft/35 px-4 py-3 last:border-b-0" key={label}>
              <div>
                <p className="text-[13px] leading-[18px] text-text-secondary">{label}{index < 2 && <span className="text-danger"> *</span>}</p>
                <p className="text-[17px] leading-[22px]">{value}</p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-primary">
                <Icon size={20} />
              </span>
            </div>
          ))}
        </Card>
        <Card className="p-4">
          <p className="mb-2 text-[13px] leading-[18px] text-text-secondary">备注</p>
          <textarea className="h-28 w-full resize-none rounded-xl border-0 bg-surface-secondary p-3 text-[15px] outline-none focus:ring-2 focus:ring-primary/45" placeholder="添加本次入库说明" />
        </Card>
        <button className="h-[50px] w-full rounded-xl bg-primary text-[17px] font-semibold text-white shadow-soft active:scale-[0.99]">
          确认入库
        </button>
      </main>
    </>
  );
}

function Products({ setView }) {
  return (
    <>
      <TopBar title="商品管理" subtitle="库存主数据" />
      <main className="space-y-5 px-4 pb-28 pt-4">
        <SearchBar placeholder="搜索商品、品牌、型号" />
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {["全部", "分类", "品牌", "型号", "低库存"].map((chip, index) => (
            <button className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[15px] ${index === 0 ? "bg-primary text-white" : "bg-surface-high text-text-secondary"}`} key={chip}>
              {chip}
            </button>
          ))}
        </div>
        <Card className="overflow-hidden">
          {products.map((item) => <ProductRow item={item} key={item.name} />)}
        </Card>
        <button className="fixed bottom-24 right-[calc(50%-178px)] grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-lift active:scale-95" onClick={() => setView("stockIn")} aria-label="新增商品">
          <Plus size={28} />
        </button>
      </main>
    </>
  );
}

function Categories() {
  return (
    <>
      <TopBar title="分类管理" subtitle="报价与配件类型" />
      <main className="space-y-5 px-4 pb-28 pt-5">
        <SearchBar placeholder="搜索分类或子类型" />
        <Card className="overflow-hidden">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div className="flex min-h-[68px] items-center gap-3 border-b border-outline-soft/35 px-4 py-3 last:border-b-0" key={category.name}>
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${category.accent}`}>
                  <Icon size={22} />
                </span>
                <div className="flex-1">
                  <p className="text-[17px] font-semibold leading-[22px]">{category.name}</p>
                  <p className="text-[15px] leading-[20px] text-text-secondary">{category.count} 个型号 / 子类型</p>
                </div>
                <ChevronRight className="text-outline-soft" size={20} />
              </div>
            );
          })}
        </Card>
      </main>
    </>
  );
}

function Audit() {
  return (
    <>
      <TopBar title="库存盘点" subtitle="任务列表" />
      <main className="space-y-5 px-4 pb-28 pt-5">
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <p className="text-[15px] text-text-secondary">进行中</p>
            <p className="mt-2 text-[28px] font-bold leading-[34px]">3</p>
          </Card>
          <Card className="p-4">
            <p className="text-[15px] text-text-secondary">今日完成</p>
            <p className="mt-2 text-[28px] font-bold leading-[34px]">9</p>
          </Card>
        </div>
        <Section title="盘点任务">
          <div className="space-y-3">
            {audits.map((task) => (
              <Card className="p-4" key={task.title}>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[17px] font-semibold leading-[22px]">{task.title}</p>
                    <p className="text-[15px] leading-[20px] text-text-secondary">{task.detail}</p>
                  </div>
                  <Camera className="text-primary" size={22} />
                </div>
                <div className="h-2 rounded-full bg-surface-high">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${task.progress}%` }} />
                </div>
              </Card>
            ))}
          </div>
        </Section>
      </main>
    </>
  );
}

function Reports() {
  return (
    <>
      <TopBar title="数据统计" subtitle="运营报表" />
      <main className="space-y-5 px-4 pb-28 pt-5">
        <Card className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[15px] text-text-secondary">本月库存周转</p>
              <p className="mt-1 text-[34px] font-bold leading-[41px]">86.4%</p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-green-50 text-success">
              <TrendingUp size={24} />
            </span>
          </div>
          <div className="flex h-32 items-end gap-2">
            {[42, 64, 51, 78, 58, 92, 86].map((height, index) => (
              <div className="flex flex-1 flex-col items-center gap-2" key={height}>
                <div className="w-full rounded-t-lg bg-primary/80" style={{ height: `${height}%` }} />
                <span className="text-[11px] text-text-secondary">{index + 5}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="overflow-hidden">
          {reportRows.map(([label, value, delta]) => (
            <div className="flex items-center justify-between border-b border-outline-soft/35 px-4 py-3 last:border-b-0" key={label}>
              <p className="text-[17px] leading-[22px]">{label}</p>
              <div className="text-right">
                <p className="text-[17px] font-semibold leading-[22px]">{value}</p>
                <p className="text-[13px] leading-[18px] text-success">{delta}</p>
              </div>
            </div>
          ))}
        </Card>
        <Card className="flex items-center gap-3 p-4">
          <DatabaseBackup className="text-secondary" size={24} />
          <div className="flex-1">
            <p className="text-[17px] font-semibold leading-[22px]">数据备份与恢复</p>
            <p className="text-[15px] leading-[20px] text-text-secondary">最后备份：今天 10:42</p>
          </div>
          <ChevronRight className="text-outline-soft" size={20} />
        </Card>
      </main>
    </>
  );
}

function TabBar({ view, setView }) {
  return (
    <nav className="glass absolute bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-outline-soft/40 px-2 pb-5 pt-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = tab.id === view;
        return (
          <button className={`flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-semibold ${active ? "text-primary" : "text-text-secondary"}`} key={tab.id} onClick={() => setView(tab.id)}>
            <Icon size={21} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default function App() {
  const [view, setView] = React.useState("dashboard");

  const screens = {
    dashboard: <Dashboard setView={setView} />,
    stockIn: <StockIn setView={setView} />,
    products: <Products setView={setView} />,
    categories: <Categories />,
    audit: <Audit />,
    reports: <Reports />,
  };

  return (
    <div className="min-h-screen px-0 py-0 sm:grid sm:place-items-center sm:p-6">
      <div className="relative mx-auto min-h-screen w-full max-w-[390px] overflow-hidden bg-surface-secondary shadow-lift sm:min-h-[844px] sm:rounded-[34px] sm:ring-8 sm:ring-black/5">
        {screens[view]}
        <TabBar view={view} setView={setView} />
      </div>
    </div>
  );
}
