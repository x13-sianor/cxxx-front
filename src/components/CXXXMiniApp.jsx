import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, HelpCircle, TimerReset, Trophy, Wallet, ShieldCheck } from "lucide-react";

import { apiService } from "../services/api";
import { mmss, last3, telegramUtils } from "../utils/helpers";
import StatCard from "./StatCard";
import PriceCard from "./PriceCard";
import DigitBox from "./DigitBox";
import ThemeToggle from "./ThemeToggle";

/**
 * CXXX Mini‑App (Frontend‑Only) — EN + LTR
 * HYPE / Glow / Glass style
 * No backend required; wire your APIs in the TODO sections
 */

// Neon/Glass utilities
const glass = "backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl";
const neon = "ring-1 ring-white/10";

// Format helpers
const pad2 = (n) => (n < 10 ? `0${n}` : String(n));

export default function CXXXMiniApp() {
  const [tgReady, setTgReady] = useState(false);
  const [pick, setPick] = useState(""); // 6 digits only
  const [focused, setFocused] = useState(false);
  const [live, setLive] = useState({ btc: 0, eth: 0, ts: 0 });
  const [loadingPrice, setLoadingPrice] = useState(false);
  const [last, setLast] = useState(null); // { combo, btc, eth, at }

  const [roundId, setRoundId] = useState(null);
  const [startedAt, setStartedAt] = useState(0);
  const [durationMs] = useState(15 * 60 * 1000); // 15:00
  const [now, setNow] = useState(Date.now());

  const inputRef = useRef(null);

  // Telegram WebApp theme bridge (optional)
  useEffect(() => {
    const isReady = telegramUtils.initTelegram();
    setTgReady(isReady);
  }, []);

  // Ticker for countdown + gentle live refresh
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);

  // Fetch initial live prices + last result
  useEffect(() => {
    (async () => {
      setLoadingPrice(true);
      try {
        const [p, r] = await Promise.all([
          apiService.getLivePrices(),
          apiService.getLastResult()
        ]);
        setLive(p);
        setLast(r);
      } catch (error) {
        console.error('Failed to load initial data:', error);
      } finally {
        setLoadingPrice(false);
      }
    })();
  }, []);

  // Soft refresh prices every 10s (idle)
  useEffect(() => {
    const iv = setInterval(async () => {
      try {
        const p = await apiService.getLivePrices();
        setLive(p);
      } catch (error) {
        console.warn('Failed to refresh prices:', error);
      }
    }, 10_000);
    return () => clearInterval(iv);
  }, []);

  const remaining = useMemo(() => {
    if (!startedAt) return 0;
    const end = startedAt + durationMs;
    return Math.max(0, end - now);
  }, [startedAt, durationMs, now]);

  const running = startedAt > 0 && remaining > 0;
  const canBet = pick.length === 6 && !running;

  // Handlers
  const handleStart = async () => {
    if (!canBet) return;
    try {
      const res = await apiService.createRound(pick);
      setRoundId(res.roundId);
      setStartedAt(res.startedAt);
    } catch (error) {
      console.error('Failed to start round:', error);
      // TODO: Show user-friendly error message
    }
  };

  const handleCancel = async () => {
    if (!roundId) return;
    try {
      await apiService.cancelRound(roundId);
      setRoundId(null);
      setStartedAt(0);
    } catch (error) {
      console.error('Failed to cancel round:', error);
      // TODO: Show user-friendly error message
    }
  };

  // Hidden numeric input captures digits
  const onHiddenInput = (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 6);
    setPick(v);
  };

  const boxes = useMemo(() => {
    const arr = new Array(6).fill("");
    for (let i = 0; i < pick.length; i++) arr[i] = pick[i];
    return arr;
  }, [pick]);

  // UI (LTR enforced)
  return (
    <div dir="ltr" className="min-h-screen w-full text-white dark:bg-dark-bg bg-[radial-gradient(1200px_800px_at_20%_-10%,rgba(76,0,255,0.35),transparent),radial-gradient(1000px_600px_at_80%_0%,rgba(0,250,255,0.25),transparent),#05060a]">
      <ThemeToggle />
      <div className="max-w-[560px] mx-auto px-4 pb-24 pt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className={`h-9 w-9 rounded-2xl ${glass} ${neon} grid place-items-center`}>
              ⚡
            </div>
            <div className="font-black tracking-tight text-xl">CXXX</div>
          </div>
          <button className={`flex items-center gap-2 px-3 py-2 rounded-xl ${glass} ${neon} hover:bg-white/10 transition`}>
            <HelpCircle size={16} /> <span className="text-sm">Support</span>
          </button>
        </div>

        {/* Live / Balance Row */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatCard
            icon={<Wallet size={18} />}
            title="Balance"
            value="—"
            hint="Connect wallet"
            dark
          />
          <StatCard
            icon={<ShieldCheck size={18} />}
            title="Provably Fair"
            value="BTC+ETH tail"
            hint="Auto‑sourced from market"
            dark
          />
        </div>

        {/* Prices & Last Result */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <PriceCard label="BTC" price={live.btc} loading={loadingPrice} dark />
          <PriceCard label="ETH" price={live.eth} loading={loadingPrice} dark />
        </div>

        {last && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 rounded-2xl p-4 ${glass} ${neon}`}
          >
            <div className="flex items-center gap-2 mb-1 text-sm/relaxed dark-text-secondary">
              <Trophy size={16} /> Last Result
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-extrabold tracking-[0.2em]">{last.combo}</div>
              <div className="text-xs dark-text-muted">
                {new Date(last.at).toLocaleString()}
              </div>
            </div>
            <div className="mt-2 text-xs dark-text-muted">
              BTC: {last3(last.btc)} • ETH: {last3(last.eth)}
            </div>
          </motion.div>
        )}

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`mb-6 rounded-3xl p-5 md:p-6 ${glass} ${neon}`}
        >
          <div className="flex items-center justify-between dark-text-secondary text-sm">
            <div className="flex items-center gap-2">
              <TimerReset size={16} /> 15‑Minute Round
            </div>
            <div className="dark-text-muted">{running ? "Running" : "Ready"}</div>
          </div>
          <div className="mt-3 text-center">
            <div className="text-6xl md:text-7xl font-black tracking-tight tabular-nums drop-shadow">
              {running ? mmss(remaining) : "15:00"}
            </div>
          </div>
        </motion.div>

        {/* 6‑Digit Picker */}
        <div className={`mb-5 rounded-3xl p-5 ${glass} ${neon}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm dark-text-secondary">Pick your 6‑digit number</div>
            <button
              onClick={() => setPick("")}
              className="text-xs dark-text-muted hover:dark-text-secondary transition"
            >
              Clear
            </button>
          </div>

          {/* Hidden input */}
          <input
            ref={inputRef}
            inputMode="numeric"
            pattern="[0-9]*"
            className="sr-only"
            value={pick}
            onChange={onHiddenInput}
          />

          <div
            onClick={() => inputRef.current?.focus()}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            tabIndex={0}
            className={`cursor-text select-none grid grid-cols-7 gap-2`}
          >
            {boxes.map((d, i) => (
              <DigitBox key={i} active={focused && pick.length === i} value={d} dark />
            ))}
            {/* visual dash slot between 3rd and 4th */}
            <div className="grid place-items-center dark-text-muted">—</div>
          </div>
          <div className="mt-3 text-xs dark-text-muted">
            Format: 3 digits + 3 digits (e.g., 123‑456)
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <button
            disabled={!canBet}
            onClick={handleStart}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-4 font-semibold transition
              ${canBet ? "bg-white text-black hover:opacity-90" : "bg-white/10 text-white/50 cursor-not-allowed"}
            `}
          >
            Start Round <ArrowRight size={18} />
          </button>
          <button
            disabled={!running}
            onClick={handleCancel}
            className={`rounded-2xl px-4 py-4 font-semibold ${glass} ${neon} transition disabled:opacity-40`}
          >
            Cancel
          </button>
        </div>

        {/* Proof Section */}
        <div className="mt-8 text-center text-xs dark-text-muted">
          Numbers = tail( BTC , ETH ) • Verify on CoinMarketCap at round end.
        </div>
      </div>
    </div>
  );
}
