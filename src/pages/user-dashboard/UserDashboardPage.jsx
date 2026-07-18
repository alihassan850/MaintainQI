import React, { useState } from "react";
import {
  LayoutGrid,
  Box,
  ClipboardList,
  QrCode,
  History,
  Settings,
  HelpCircle,
  Bell,
  Search,
  ChevronLeft,
  Download,
  Printer,
  Link2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  UploadCloud,
  PlayCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";
 
/* ------------------------------------------------------------------ */
/*  Shared data                                                        */
/* ------------------------------------------------------------------ */
 
const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "assets", label: "Assets", icon: Box },
  { key: "maintenance", label: "Maintenance Form", icon: ClipboardList },
  { key: "qr", label: "QR Code Generator", icon: QrCode },
  { key: "history", label: "History", icon: History },
];
 
const chartData = [
  { month: "May", requests: 60 },
  { month: "Jun", requests: 95 },
  { month: "Jul", requests: 80 },
  { month: "Aug", requests: 140 },
  { month: "Sep", requests: 110 },
  { month: "Oct", requests: 175 },
];
 
const recentActivity = [
  {
    id: 1,
    title: "HVAC System - North Wing",
    subtitle: "Filter replacement and coil cleaning",
    status: "Completed",
    time: "2h ago",
    icon: Box,
  },
  {
    id: 2,
    title: "Backup Generator B-2",
    subtitle: "Emergency load test failure",
    status: "Overdue",
    time: "5h ago",
    icon: AlertTriangle,
  },
  {
    id: 3,
    title: "Fire Suppression System",
    subtitle: "Annual safety inspection",
    status: "Pending",
    time: "Yesterday",
    icon: ClipboardList,
  },
  {
    id: 4,
    title: "Main Water Valve #04",
    subtitle: "Seal lubrication and pressure check",
    status: "Completed",
    time: "Oct 22, 2023",
    icon: CheckCircle2,
  },
];
 
const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-600",
  Overdue: "bg-rose-50 text-rose-600",
  Pending: "bg-amber-50 text-amber-600",
};
 
const timeline = [
  {
    id: 1,
    title: "Maintenance Completed",
    meta: "Oct 12, 2023 • By Robert Chen",
    body: "Performed routine lubrication of blower motor and checked refrigerant levels. Pressure within specs.",
    icon: CheckCircle2,
    color: "text-blue-500 bg-blue-50",
  },
  {
    id: 2,
    title: "Anomalous Vibration Detected",
    meta: "Sep 28, 2023 • Automated Alert",
    body: "Sensor S-402 reported vibration levels exceeding 0.45 in/s. Maintenance ticket generated automatically.",
    icon: AlertTriangle,
    color: "text-amber-500 bg-amber-50",
  },
  {
    id: 3,
    title: "Commissioned",
    meta: "Mar 20, 2023 • By Main Installation",
    body: "Unit successfully installed and commissioned on Main Roof Sector B.",
    icon: Clock,
    color: "text-slate-400 bg-slate-100",
  },
];
 
/* ------------------------------------------------------------------ */
/*  Layout shell                                                       */
/* ------------------------------------------------------------------ */
 
function Sidebar({ active, onNavigate }) {
  return (
    <aside className="hidden md:flex md:w-60 shrink-0 flex-col bg-[#0B1220] text-slate-300 h-full">
      <div className="px-5 pt-6 pb-8">
        <div className="text-white font-semibold text-lg tracking-tight">
          MaintainIQ
        </div>
        <div className="text-[11px] text-slate-500 mt-0.5">
          Asset Management
        </div>
      </div>
 
      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <Icon size={17} strokeWidth={2} />
              {item.label}
            </button>
          );
        })}
      </nav>
 
      <div className="px-3 pb-6 space-y-1 border-t border-white/5 pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-white/5 hover:text-slate-200">
          <Settings size={17} />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-white/5 hover:text-slate-200">
          <HelpCircle size={17} />
          Support
        </button>
      </div>
    </aside>
  );
}
 
function Topbar({ title, breadcrumb, onBack }) {
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-100 bg-white">
      <div className="flex items-center gap-3 min-w-0">
        {onBack && (
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-slate-700 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <div className="min-w-0">
          {breadcrumb && (
            <div className="text-[11px] uppercase tracking-wide text-slate-400 font-medium">
              {breadcrumb}
            </div>
          )}
          <h1 className="text-lg font-semibold text-slate-800 truncate">
            {title}
          </h1>
        </div>
      </div>
 
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <div className="relative flex-1 hidden sm:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            placeholder="Search assets, issues..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-600 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
      </div>
 
      <div className="flex items-center gap-4 shrink-0">
        <button className="relative text-slate-400 hover:text-slate-600">
          <Bell size={19} />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600" />
      </div>
    </header>
  );
}
 
/* ------------------------------------------------------------------ */
/*  Dashboard view                                                     */
/* ------------------------------------------------------------------ */
 
function StatCard({ label, value, delta, deltaTone = "up", icon: Icon, iconTone }) {
  return (
    <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconTone}`}>
          <Icon size={17} />
        </div>
        {delta && (
          <span
            className={`text-xs font-medium ${
              deltaTone === "up" ? "text-emerald-600" : "text-slate-500"
            }`}
          >
            {delta}
          </span>
        )}
      </div>
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className="text-2xl font-semibold text-slate-800">{value}</div>
    </div>
  );
}
 
function DashboardView({ onNavigate }) {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Assets"
          value="1,284"
          delta="+4.2%"
          icon={Box}
          iconTone="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Pending Maintenance"
          value="24"
          delta="+12"
          deltaTone="down"
          icon={ClipboardList}
          iconTone="bg-rose-50 text-rose-500"
        />
        <StatCard
          label="Completed This Month"
          value="156"
          delta="On Track"
          icon={CheckCircle2}
          iconTone="bg-amber-50 text-amber-500"
        />
        <StatCard
          label="Active QR Codes"
          value="942"
          delta="100% Sync"
          icon={QrCode}
          iconTone="bg-slate-100 text-slate-500"
        />
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-800">
              Recent Maintenance Activity
            </h2>
            <button
              onClick={() => onNavigate("history")}
              className="text-xs text-blue-600 font-medium hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-1">
            {recentActivity.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 py-2.5 border-b border-slate-50 last:border-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500 shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-700 truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-400 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-medium px-2 py-1 rounded-full whitespace-nowrap ${
                      statusStyles[item.status]
                    }`}
                  >
                    {item.status}
                  </span>
                  <span className="text-[11px] text-slate-400 w-16 text-right shrink-0">
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
 
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
          <div className="mb-1">
            <h2 className="text-sm font-semibold text-slate-800">
              Maintenance Requests
            </h2>
            <p className="text-xs text-slate-400">Volume over the last 6 months</p>
          </div>
          <div className="h-40 -ml-2 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="reqFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#reqFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600" /> Scheduled
              Requests
            </span>
            <span className="font-semibold text-slate-700">1,120 Total</span>
          </div>
        </div>
      </div>
    </div>
  );
}
 
/* ------------------------------------------------------------------ */
/*  Asset details view                                                 */
/* ------------------------------------------------------------------ */
 
function AssetDetailsView({ onBack }) {
  const [tab, setTab] = useState("overview");
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-28 h-28 rounded-lg bg-slate-100 shrink-0 flex items-center justify-center text-slate-400">
                <Box size={30} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-800">
                    Industrial HVAC Unit 04
                  </h2>
                  <span className="text-[11px] font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 whitespace-nowrap">
                    Operational
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Asset Code: HV-2023-04
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  {[
                    ["Category", "Climate Control"],
                    ["Location", "Roof Sector B"],
                    ["Install Date", "Mar 15, 2023"],
                    ["Warranty", "Expires 2025"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="bg-slate-50 rounded-lg px-3 py-2"
                    >
                      <div className="text-[10px] uppercase tracking-wide text-slate-400">
                        {label}
                      </div>
                      <div className="text-xs font-medium text-slate-700 mt-0.5">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
 
          <div className="bg-white border border-slate-100 rounded-xl shadow-sm">
            <div className="flex border-b border-slate-100 px-5">
              {[
                ["overview", "Overview"],
                ["issues", "Issue History"],
                ["records", "Maintenance Records"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`px-3 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    tab === key
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
 
            <div className="p-5">
              {tab === "overview" && (
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 mb-3">
                      Technical Specifications
                    </h3>
                    <dl className="space-y-2.5 text-sm">
                      {[
                        ["Manufacturer", "Carrier Global Corp."],
                        ["Model Number", "50TC-D14-A-G"],
                        ["Power Supply", "460V / 3 Phase / 60Hz"],
                        ["Cooling Capacity", "12.5 Tons"],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4">
                          <dt className="text-slate-400">{k}</dt>
                          <dd className="text-slate-700 font-medium text-right">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 mb-3">
                      Active Alerts
                    </h3>
                    <div className="bg-rose-50 border border-rose-100 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-rose-600 text-sm font-medium">
                        <AlertTriangle size={15} />
                        Filter Replacement Due
                      </div>
                      <p className="text-xs text-rose-500/90 mt-1.5 leading-relaxed">
                        The high-efficiency MERV 13 filters are at 85%
                        capacity. Schedule replacement within 7 days.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              {tab === "issues" && (
                <p className="text-sm text-slate-400">
                  No open issues reported for this asset.
                </p>
              )}
              {tab === "records" && (
                <p className="text-sm text-slate-400">
                  Maintenance records will appear here once logged.
                </p>
              )}
            </div>
          </div>
        </div>
 
        <div className="space-y-5">
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm text-center">
            <h3 className="text-sm font-semibold text-slate-800">
              Asset QR Identifier
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 mb-4">
              Unique scan tag for rapid field access
            </p>
            <div className="w-full aspect-square max-w-[180px] mx-auto bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center">
              <QrCode size={72} className="text-slate-300" />
            </div>
            <button className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">
              <Download size={15} /> Download QR
            </button>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button className="flex items-center justify-center gap-1.5 border border-slate-200 text-slate-600 text-xs font-medium py-2 rounded-lg hover:bg-slate-50">
                <Printer size={13} /> Print
              </button>
              <button className="flex items-center justify-center gap-1.5 border border-slate-200 text-slate-600 text-xs font-medium py-2 rounded-lg hover:bg-slate-50">
                <Link2 size={13} /> Link
              </button>
            </div>
          </div>
 
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-800">
                Status Timeline
              </h3>
              <button className="text-xs text-blue-600 font-medium hover:underline">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {timeline.map((t, idx) => {
                const Icon = t.icon;
                return (
                  <div key={t.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${t.color}`}
                      >
                        <Icon size={13} />
                      </div>
                      {idx < timeline.length - 1 && (
                        <div className="w-px flex-1 bg-slate-100 mt-1" />
                      )}
                    </div>
                    <div className="pb-1 min-w-0">
                      <div className="text-sm font-medium text-slate-700">
                        {t.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mb-1">
                        {t.meta}
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {t.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
/* ------------------------------------------------------------------ */
/*  Maintenance form view                                              */
/* ------------------------------------------------------------------ */
 
function MaintenanceFormView({ onBack }) {
  const [priority, setPriority] = useState("Medium");
  const [issueType, setIssueType] = useState("Mechanical");
  const [description, setDescription] = useState("");
  const [assetId, setAssetId] = useState("");
  const [submitted, setSubmitted] = useState(false);
 
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
 
  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="text-xs text-blue-600 font-medium flex items-center gap-1 mb-3 hover:underline"
        >
          <ChevronLeft size={13} /> Back to Dashboard
        </button>
        <h1 className="text-xl font-semibold text-slate-800">
          Submit Maintenance Request
        </h1>
        <p className="text-sm text-slate-400 mt-1 mb-5">
          Provide the details below to alert our technicians. Accurate
          information helps us respond faster.
        </p>
 
        {submitted ? (
          <div className="bg-white border border-slate-100 rounded-xl p-8 text-center shadow-sm">
            <CheckCircle2 size={36} className="text-emerald-500 mx-auto mb-3" />
            <h2 className="text-base font-semibold text-slate-800">
              Request submitted
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Request ID #MR-{Math.floor(1000 + Math.random() * 9000)} has
              been created. A technician will follow up shortly.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setAssetId("");
                setDescription("");
                setIssueType("Mechanical");
                setPriority("Medium");
              }}
              className="mt-5 text-sm font-medium text-blue-600 hover:underline"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm space-y-5"
          >
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Asset Location / ID
              </label>
              <input
                value={assetId}
                onChange={(e) => setAssetId(e.target.value)}
                placeholder="Start typing Asset Name or Scan QR..."
                className="mt-1.5 w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
 
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  Issue Type
                </label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="mt-1.5 w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option>Mechanical</option>
                  <option>Electrical</option>
                  <option>Plumbing</option>
                  <option>Software / Sensor</option>
                  <option>Other</option>
                </select>
              </div>
 
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  Priority Level
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {["Low", "Medium", "High"].map((level) => (
                    <button
                      type="button"
                      key={level}
                      onClick={() => setPriority(level)}
                      className={`py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                        priority === level
                          ? level === "High"
                            ? "bg-rose-50 border-rose-200 text-rose-600"
                            : level === "Medium"
                            ? "bg-amber-50 border-amber-200 text-amber-600"
                            : "bg-emerald-50 border-emerald-200 text-emerald-600"
                          : "border-slate-200 text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
 
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Issue Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Please describe the problem in detail (e.g., HVAC unit in Room 204 is making a loud grinding noise and air is not cooling)..."
                className="mt-1.5 w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
 
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Photos &amp; Attachments
              </label>
              <div className="mt-1.5 border-2 border-dashed border-slate-200 rounded-lg py-8 flex flex-col items-center justify-center text-center hover:border-blue-300 transition-colors cursor-pointer">
                <UploadCloud size={26} className="text-blue-400 mb-2" />
                <div className="text-sm font-medium text-slate-600">
                  Drag and drop photos here
                </div>
                <div className="text-xs text-slate-400">
                  Or click to browse from your device
                </div>
                <div className="text-[11px] text-slate-300 mt-1">
                  Supported: JPG, PNG, HEIC (Max 10MB per file)
                </div>
              </div>
            </div>
 
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-lg transition-colors"
            >
              <PlayCircle size={16} /> Submit Maintenance Request
            </button>
            <p className="text-center text-[11px] text-slate-400">
              Request ID will be generated upon submission.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
 
/* ------------------------------------------------------------------ */
/*  App shell                                                          */
/* ------------------------------------------------------------------ */
 
const VIEW_META = {
  dashboard: { title: "Dashboard", breadcrumb: null },
  assets: { title: "HV-2023-04", breadcrumb: "Asset Details" },
  maintenance: { title: "Maintenance Form", breadcrumb: null },
};
 
export default function MaintainIQUserDashboard() {
  const [view, setView] = useState("dashboard");
 
  const meta = VIEW_META[view] || VIEW_META.dashboard;
 
  return (
    <div className="h-screen w-full flex bg-slate-50 font-sans text-slate-800">
      <Sidebar active={view} onNavigate={setView} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title={meta.title}
          breadcrumb={meta.breadcrumb}
          onBack={view === "assets" ? () => setView("dashboard") : null}
        />
        <main className="flex-1 overflow-y-auto">
          {view === "dashboard" && <DashboardView onNavigate={setView} />}
          {view === "assets" && (
            <AssetDetailsView onBack={() => setView("dashboard")} />
          )}
          {(view === "maintenance" ||
            view === "qr" ||
            view === "history") &&
            (view === "maintenance" ? (
              <MaintenanceFormView onBack={() => setView("dashboard")} />
            ) : (
              <div className="p-10 text-center text-slate-400 text-sm">
                {view === "qr" ? "QR Code Generator" : "History"} view coming
                soon.
              </div>
            ))}
        </main>
      </div>
 
      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around py-2">
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = view === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setView(item.key)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] ${
                isActive ? "text-blue-600" : "text-slate-400"
              }`}
            >
              <Icon size={18} />
              {item.label.split(" ")[0]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
 
