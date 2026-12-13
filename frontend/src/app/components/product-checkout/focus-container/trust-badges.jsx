export default function Trust_badges({className = ""}){
     return(
          <ul className={`flex-col gap-2 text-[0.9rem] leading-tight text-[hsl(0_0%_80%)] max-[65.0625rem]:gap-3 max-[65.0625rem]:text-[0.95rem] max-[38rem]:gap-2 max-[38rem]:text-[0.78rem] ${className}`} aria-label="Purchase guarantees">
               <li className="flex items-center gap-2 max-[38rem]:gap-[0.4rem]">
                    <svg className="w-[1.15rem] h-[1.15rem] shrink-0 text-[#7ddc6b] max-[38rem]:w-4 max-[38rem]:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                         <path d="M12 3l7 3v5c0 4.6-3 8.3-7 9.8C8 19.3 5 15.6 5 11V6l7-3z" />
                         <path d="M9 12l2.2 2.2L15 10.4" />
                    </svg>
                    <span><strong className="font-semibold text-[#7ddc6b]">Safe</strong> purchase</span>
               </li>
               <li className="flex items-center gap-2 max-[38rem]:gap-[0.4rem]">
                    <svg className="w-[1.15rem] h-[1.15rem] shrink-0 text-[#ffe14d] max-[38rem]:w-4 max-[38rem]:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                         <path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z" />
                    </svg>
                    <span><strong className="font-semibold text-[#ffe14d]">Fast</strong> delivery</span>
               </li>
               <li className="flex items-center gap-2 max-[38rem]:gap-[0.4rem]">
                    <svg className="w-[1.15rem] h-[1.15rem] shrink-0 text-[#7ddc6b] max-[38rem]:w-4 max-[38rem]:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                         <circle cx="12" cy="12" r="9" />
                         <path d="M8.5 12.2l2.4 2.4 4.6-4.9" />
                    </svg>
                    <span>Warranty <strong className="font-semibold text-[#7ddc6b]">guaranteed</strong></span>
               </li>
          </ul>
     )
}
