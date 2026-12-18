import { useState, useEffect } from "react";
import History_card from "./history-card";
import Ahc_method from "./ahc";

function StatCard({ label, value, accent, pulse, children }) {
     return (
          <div className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a2036] to-[#17121d] p-5 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-[#daa2ff66] hover:shadow-[0_0_30px_#c371f544] sm:p-6">
               <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl opacity-40 transition-opacity duration-300 group-hover:opacity-70 ${accent}`}
               />
               <div className="relative flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 sm:text-sm">
                    <span
                         className={`h-2 w-2 rounded-full ${accent} ${pulse ? "animate-pulse" : ""}`}
                    />
                    {label}
               </div>
               <div className="relative mt-3 flex items-baseline gap-2 font-['Roboto']">
                    <span className="bg-gradient-to-r from-white to-[#e9b8ff] bg-clip-text text-[clamp(2rem,7vw,3rem)] font-bold leading-none text-transparent">
                         {value || "0.00"}
                    </span>
                    <span className="text-sm uppercase text-white/40">usd</span>
               </div>
               {children}
          </div>
     );
}

export default function Wallet({ LoadingScene }) {
     const [loading, setloadings] = useState(true);
     const [balance, setbalance] = useState("");
     const [pending, setpending] = useState("");
     const [viewoptions, setview] = useState(false);

     const withdraw_balance = () => setview((v) => !v);

     useEffect(() => {
          (async () => {
               const res = await fetch("/api/account/count", {
                    credentials: "include",
               });
               if (!res.ok) return console.error("Error getting account count");
               const data = await res.json();
               setbalance(data.available);
               setpending(data.pending);
          })().finally(() => setloadings(false));
     }, []);

     if (loading) return <LoadingScene />;

     return (
          <div className="text-suboption wallet-content min-h-full w-full bg-[#131016] bg-[radial-gradient(ellipse_at_top,#2b1a3a_0%,transparent_60%)] px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
               <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-8">
                    <div className="wallet-info flex flex-col gap-5">
                         <StatCard
                              label="Balance"
                              value={balance}
                              accent="bg-[#c371f5]"
                         >
                              <button
                                   onClick={withdraw_balance}
                                   aria-expanded={viewoptions}
                                   className="relative mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#e879f9] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-[#a855f755] transition-all duration-300 hover:scale-[1.02] hover:shadow-[#e879f980] active:scale-95 sm:text-lg"
                              >
                                   Withdraw
                                   <svg
                                        className={`h-4 w-4 transition-transform duration-300 ${viewoptions ? "rotate-180" : ""}`}
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                   >
                                        <path
                                             d="M5.5 7.5 10 12l4.5-4.5"
                                             stroke="currentColor"
                                             strokeWidth="2"
                                             fill="none"
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                        />
                                   </svg>
                              </button>

                              <div
                                   className={`relative grid transition-all duration-500 ease-in-out ${viewoptions ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                              >
                                   <div className="wallet-methods overflow-hidden">
                                        <div className="flex flex-col gap-2 rounded-xl bg-black/20 p-2">
                                             <Ahc_method />
                                        </div>
                                   </div>
                              </div>
                         </StatCard>

                         <StatCard
                              label="Pending"
                              value={pending}
                              accent="bg-amber-400"
                              pulse
                         />
                    </div>

                    <div className="wallet-history flex min-h-[18rem] w-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur sm:p-6 lg:max-h-[34rem]">
                         <div className="wallet-history-text mb-4 flex items-center justify-between font-['Roboto'] text-base font-medium text-white/90 sm:text-lg">
                              Recent Transitions
                              <span className="rounded-full bg-[#c371f533] px-3 py-1 text-xs text-[#e9b8ff]">
                                   Latest
                              </span>
                         </div>
                         <div className="wallet-history-content flex flex-1 flex-col gap-3 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                              <History_card />
                              <History_card />
                         </div>
                    </div>
               </div>
          </div>
     );
}
