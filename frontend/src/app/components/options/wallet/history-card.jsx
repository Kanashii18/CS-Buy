export default function History_card({
     product = "example product-name",
     date = "fecha-selled",
     amount,
}) {
     return (
          <div className="history-value group flex w-full items-center gap-3 rounded-xl border border-transparent bg-black/30 px-3 py-3 transition-all duration-300 hover:translate-x-1 hover:border-[#daa2ff40] hover:bg-[#c371f51f]">
               <div className="circle-style-history h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] transition-transform group-hover:scale-125" />
               <h4 className="min-w-0 flex-1 truncate font-['Roboto'] text-sm font-medium text-white/70 sm:text-base">
                    {product}
                    <span className="ml-2 text-xs text-white/40 sm:text-sm">
                         {date}
                    </span>
               </h4>
               {amount && (
                    <span className="shrink-0 text-sm font-semibold text-emerald-300">
                         +{amount}
                    </span>
               )}
          </div>
     );
}
