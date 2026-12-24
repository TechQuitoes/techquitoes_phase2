import React, { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  FileText,
  GitBranch,
  Lock,
  Mail,
  Send,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Video,
} from "lucide-react";
import api from "../api";
import { useSiteUI } from "../context/SiteUIContext";

const FOCUS_TOPICS = [
  "Web / eCommerce",
  "Mobile App",
  "AI / Automation",
  "SharePoint / SPFx",
  "Custom Software",
];

const BRIEF_SERVICES = [
  "Website / eCommerce",
  "Flutter Mobile App",
  "AI / Automation",
  "SharePoint / SPFx",
  "Custom Software",
];

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "07:00 PM",
];

const STATS_CARDS = [
  {
    value: "10+",
    label: "Flutter apps shipped",
    icon: Smartphone,
    iconBoxClass: "bg-brand-coral/20 text-brand-coral",
    valueClass: "text-white",
  },
  {
    value: "30+",
    label: "Projects delivered",
    icon: Code2,
    iconBoxClass: "bg-purple-500/25 text-purple-300",
    valueClass: "text-white",
  },
  {
    value: "24hr",
    label: "Response guarantee",
    icon: Clock,
    iconBoxClass: "bg-amber-500/20 text-amber-300",
    valueClass: "text-white",
  },
  {
    value: "Free",
    label: "Initial consultation",
    icon: CheckCircle2,
    iconBoxClass: "bg-emerald-500/20 text-emerald-300",
    valueClass: "text-brand-coral",
  },
];

const ContactSection = () => {
  const { contactMode, setContactMode, briefPrefill, prefillTick } =
    useSiteUI();
  const [loading, setLoading] = useState(false);

  const days = useMemo(() => {
    const list = [];
    const d = new Date();
    while (list.length < 6) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) {
        list.push(new Date(d));
      }
    }
    return list.map((dt) => ({
      wd: dt.toLocaleDateString("en-US", { weekday: "short" }),
      num: dt.getDate(),
      full: dt.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
    }));
  }, []);

  const [selectedDay, setSelectedDay] = useState(days[0]?.full || "");
  const [selectedSlot, setSelectedSlot] = useState("11:00 AM");
  const [timezone, setTimezone] = useState("IST");
  const [selectedTopic, setSelectedTopic] = useState(FOCUS_TOPICS[0]);

  const [callName, setCallName] = useState("");
  const [callEmail, setCallEmail] = useState("");
  const [callAgenda, setCallAgenda] = useState("");
  const [callError, setCallError] = useState("");

  const [selectedServices, setSelectedServices] = useState([
    "Website / eCommerce",
  ]);
  const [briefBudget, setBriefBudget] = useState("$5k – $15k (Standard Build)");
  const [briefTimeline, setBriefTimeline] = useState("1 – 3 Months");
  const [briefDetails, setBriefDetails] = useState("");
  const [briefName, setBriefName] = useState("");
  const [briefEmail, setBriefEmail] = useState("");
  const [briefError, setBriefError] = useState("");

  const [confirmation, setConfirmation] = useState(null);
  const [copied, setCopied] = useState(false);

  // Sync external prefill triggers (CareersMarquee, GlobalReach, Footer, Dock)
  useEffect(() => {
    if (prefillTick > 0 && briefPrefill) {
      setBriefDetails(briefPrefill);
      setConfirmation(null);
    }
  }, [prefillTick, briefPrefill]);

  const handleModeSwitch = (mode) => {
    setContactMode(mode);
    setConfirmation(null);
  };

  const handleToggleService = (svc) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@techquitoes.com");
      setCopied(true);
      toast.success("Copied hello@techquitoes.com to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.success("Email: hello@techquitoes.com");
    }
  };

  const handleCallSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const name = callName.trim();
    const email = callEmail.trim();

    if (!name || !email.includes("@")) {
      setCallError("Please enter your name and a valid work email address.");
      return;
    }

    setCallError("");
    setLoading(true);

    try {
      await api.post("/api/contact", {
        form_type: "discovery_call",
        name,
        email,
        date: selectedDay,
        time_slot: selectedSlot,
        timezone,
        topic: selectedTopic,
        agenda: callAgenda.trim() || undefined,
      });

      toast.success("Discovery Call Scheduled 🚀");
      setConfirmation({
        title: "Discovery Call Scheduled!",
        subtitle: `Calendar invite & Google Meet link sent to ${email}.`,
        rows: [
          { label: "Attendee", value: `${name} (${email})` },
          {
            label: "Date & Time",
            value: `${selectedDay} at ${selectedSlot} (${timezone})`,
          },
          { label: "Focus Area", value: selectedTopic },
        ],
      });
      setCallName("");
      setCallEmail("");
      setCallAgenda("");
    } catch (error) {
      console.error("Discovery call submit error:", error);
      const errMsg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Could not schedule discovery call. Please try again.";
      setCallError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleBriefSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const name = briefName.trim();
    const email = briefEmail.trim();
    const details = briefDetails.trim();

    if (!name || !email.includes("@") || !details) {
      setBriefError(
        "Please fill in your name, valid work email, and project requirements."
      );
      return;
    }

    setBriefError("");
    setLoading(true);

    const servicesArray =
      selectedServices.length > 0 ? selectedServices : ["Custom Software"];
    const servicesList = servicesArray.join(", ");

    try {
      await api.post("/api/contact", {
        form_type: "project_brief",
        name,
        email,
        services: servicesArray,
        budget: briefBudget,
        timeline: briefTimeline,
        details,
      });

      toast.success("Project Brief Received 🚀");
      setConfirmation({
        title: "Project Brief Received!",
        subtitle: `A Solution Architect will send your scope & estimate to ${email} within 24 hours.`,
        rows: [
          { label: "Client", value: `${name} (${email})` },
          { label: "Services", value: servicesList },
          {
            label: "Budget & Timeline",
            value: `${briefBudget} · ${briefTimeline}`,
          },
        ],
      });
      setBriefName("");
      setBriefEmail("");
      setBriefDetails("");
    } catch (error) {
      console.error("Project brief submit error:", error);
      const errMsg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Could not send project brief. Please try again.";
      setBriefError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      id="connect-section"
      className="relative z-20 mx-auto -mb-16 w-[94%] max-w-[1440px] pb-0 pt-4 sm:-mb-20"
    >
      {/* Alias anchor for existing #contact links */}
      <span id="contact" className="sr-only" />

      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#15224B] via-[#201F4D] to-[#2B1B4E] p-6 text-white shadow-card sm:rounded-[34px] sm:p-9 lg:p-11">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-brand-coral/15 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.12fr_0.98fr] lg:gap-12">
          {/* LEFT VALUE PROPOSITION & STATS */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-purple-200">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-coral" />
                READY TO GET STARTED
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[10.5px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
                Booking Discovery Slots
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
              Ready to Build Something That
              <span className="block text-brand-coral">Actually Works?</span>
            </h2>

            <p className="max-w-xl font-body text-xs leading-relaxed text-slate-200/90 sm:text-[14.5px]">
              Whether you need a high-converting website, eCommerce store,
              Flutter mobile app, AI-powered dashboard, workflow automation,
              SharePoint intranet, or custom business software—we build scalable
              digital solutions that help your business grow.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-xs font-bold text-brand-navy shadow-lg transition-all hover:bg-slate-100 sm:text-sm"
              >
                <span>Explore Our Capabilities</span>
                <ArrowUpRight className="h-4 w-4 text-brand-coral" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-xs font-medium text-white transition-all hover:bg-white/[0.14] sm:text-sm"
              >
                <Mail className="h-3.5 w-3.5 text-brand-coral" />
                <span>hello@techquitoes.com</span>
                <Copy className="h-3.5 w-3.5 text-slate-300" />
                {copied && (
                  <span className="text-[11px] font-bold text-emerald-300">
                    Copied!
                  </span>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
              {STATS_CARDS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur-sm"
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-lg ${stat.iconBoxClass}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span
                        className={`font-display text-lg font-extrabold sm:text-xl ${stat.valueClass}`}
                      >
                        {stat.value}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-2 text-[11px] text-slate-300/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Strict Mutual NDA Protection
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-purple-300" />
                Dedicated Solution Architect
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5 text-brand-coral" />
                Agile Sprint Milestones
              </span>
            </div>
          </div>

          {/* RIGHT INTERACTIVE FORM CARD */}
          <div className="rounded-3xl border border-white/15 bg-[#0D1530]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
            {/* MODE TABS */}
            <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch("call")}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  contactMode === "call"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Calendar
                  className={`h-3.5 w-3.5 ${
                    contactMode === "call" ? "text-brand-coral" : ""
                  }`}
                />
                <span>Book a Discovery Call</span>
              </button>

              <button
                type="button"
                onClick={() => handleModeSwitch("brief")}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  contactMode === "brief"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <FileText
                  className={`h-3.5 w-3.5 ${
                    contactMode === "brief" ? "text-brand-coral" : ""
                  }`}
                />
                <span>Send Project Brief</span>
              </button>
            </div>

            {confirmation ? (
              <div className="animate-card-enter space-y-4 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/20 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {confirmation.title}
                  </h3>
                  <p className="mx-auto max-w-sm text-xs leading-relaxed text-slate-300">
                    {confirmation.subtitle}
                  </p>
                </div>

                <div className="space-y-1.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-left text-xs text-slate-200">
                  {confirmation.rows.map((r) => (
                    <div key={r.label}>
                      <strong>{r.label}:</strong> {r.value}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-navy transition-colors hover:bg-slate-100"
                  >
                    Reschedule / Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleModeSwitch(
                        contactMode === "call" ? "brief" : "call"
                      )
                    }
                    className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    Switch Mode
                  </button>
                </div>
              </div>
            ) : contactMode === "call" ? (
              <form
                onSubmit={handleCallSubmit}
                className="space-y-4"
                noValidate
              >
                {/* DAY SELECTOR */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      1. Select Day
                    </label>
                    <span className="text-[11px] font-semibold text-brand-coral">
                      {selectedDay}
                    </span>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {days.map((dt) => {
                      const active = dt.full === selectedDay;
                      return (
                        <button
                          key={dt.full}
                          type="button"
                          onClick={() => setSelectedDay(dt.full)}
                          className={`rounded-xl border px-1 py-2 text-center transition-all ${
                            active
                              ? "border-brand-coral bg-brand-coral font-bold text-white shadow-sm"
                              : "border-white/15 bg-white/[0.05] text-slate-300 hover:border-white/35"
                          }`}
                        >
                          <span className="block text-[9.5px] uppercase opacity-80">
                            {dt.wd}
                          </span>
                          <span className="mt-0.5 block font-display text-xs font-bold">
                            {dt.num}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* TIME SLOT SELECTOR */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      2. Pick a 30-Min Slot
                    </label>
                    <select
                      aria-label="Timezone"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="rounded-lg border border-white/15 bg-white/[0.08] px-2 py-0.5 text-[10.5px] font-semibold text-slate-200 focus:border-brand-coral focus:outline-none"
                    >
                      <option value="IST" className="bg-slate-900">
                        IST (UTC+5:30)
                      </option>
                      <option value="EST" className="bg-slate-900">
                        EST (UTC-5:00)
                      </option>
                      <option value="GMT" className="bg-slate-900">
                        GMT (UTC+0:00)
                      </option>
                      <option value="GST" className="bg-slate-900">
                        GST (UTC+4:00)
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {TIME_SLOTS.map((slot) => {
                      const active = slot === selectedSlot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition-all ${
                            active
                              ? "border-white bg-white font-bold text-slate-900"
                              : "border-white/15 bg-white/[0.05] text-slate-300 hover:border-white/35"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* FOCUS TOPIC */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    3. Focus Area
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {FOCUS_TOPICS.map((topic) => {
                      const active = topic === selectedTopic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all ${
                            active
                              ? "border-brand-coral bg-brand-coral/20 text-white"
                              : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={callName}
                    onChange={(e) => setCallName(e.target.value)}
                    placeholder="Your Name *"
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
                  />
                  <input
                    type="email"
                    value={callEmail}
                    onChange={(e) => setCallEmail(e.target.value)}
                    placeholder="Work Email *"
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  value={callAgenda}
                  onChange={(e) => setCallAgenda(e.target.value)}
                  placeholder="Quick note or goal for our call (optional)"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
                />

                {callError && (
                  <p className="text-[11px] font-medium text-rose-300">
                    {callError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-display text-xs font-bold text-brand-navy shadow-lg transition-all hover:bg-slate-100 active:scale-[0.99] disabled:opacity-60 sm:text-sm"
                >
                  <span>
                    {loading
                      ? "Scheduling..."
                      : "Confirm 30-Min Discovery Call"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-brand-coral" />
                </button>

                <div className="flex items-center justify-center gap-4 pt-0.5 text-[10.5px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Video className="h-3 w-3 text-purple-300" /> Google Meet /
                    Zoom
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3 text-emerald-400" /> 100% Free
                    Consultation · NDA Available
                  </span>
                </div>
              </form>
            ) : (
              <form
                onSubmit={handleBriefSubmit}
                className="space-y-3.5"
                noValidate
              >
                <div>
                  <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Select Services Needed
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {BRIEF_SERVICES.map((svc) => {
                      const active = selectedServices.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => handleToggleService(svc)}
                          className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-all ${
                            active
                              ? "border-brand-coral bg-brand-coral/20 text-white"
                              : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30"
                          }`}
                        >
                          {svc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Budget Range
                    </label>
                    <select
                      value={briefBudget}
                      onChange={(e) => setBriefBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white focus:border-brand-coral focus:outline-none"
                    >
                      <option
                        value="$2k – $5k (MVP / Starter)"
                        className="bg-slate-900"
                      >
                        $2k – $5k (MVP / Starter)
                      </option>
                      <option
                        value="$5k – $15k (Standard Build)"
                        className="bg-slate-900"
                      >
                        $5k – $15k (Standard Build)
                      </option>
                      <option
                        value="$15k – $40k (Enterprise Scale)"
                        className="bg-slate-900"
                      >
                        $15k – $40k (Enterprise Scale)
                      </option>
                      <option
                        value="Dedicated Monthly Pod"
                        className="bg-slate-900"
                      >
                        Dedicated Monthly Pod
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Target Timeline
                    </label>
                    <select
                      value={briefTimeline}
                      onChange={(e) => setBriefTimeline(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white focus:border-brand-coral focus:outline-none"
                    >
                      <option
                        value="Immediate (< 2 Weeks)"
                        className="bg-slate-900"
                      >
                        Immediate (&lt; 2 Weeks)
                      </option>
                      <option value="1 – 3 Months" className="bg-slate-900">
                        1 – 3 Months
                      </option>
                      <option value="3 – 6 Months" className="bg-slate-900">
                        3 – 6 Months
                      </option>
                      <option
                        value="Flexible / Exploring"
                        className="bg-slate-900"
                      >
                        Flexible / Exploring
                      </option>
                    </select>
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={briefDetails}
                  onChange={(e) => setBriefDetails(e.target.value)}
                  placeholder="Briefly describe your project requirements, goals, or key features *"
                  required
                  className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
                />

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={briefName}
                    onChange={(e) => setBriefName(e.target.value)}
                    placeholder="Your Name *"
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
                  />
                  <input
                    type="email"
                    value={briefEmail}
                    onChange={(e) => setBriefEmail(e.target.value)}
                    placeholder="Work Email *"
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
                  />
                </div>

                {briefError && (
                  <p className="text-[11px] font-medium text-rose-300">
                    {briefError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="tq-btn-gradient w-full px-5 py-3 text-xs sm:text-sm"
                >
                  <span>
                    {loading
                      ? "Sending Brief..."
                      : "Submit Brief & Get 24hr Proposal"}
                  </span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactSection;
