export default function Ahc_method() {
     const handle_withdraw = async () => {
          const res = await fetch("/api/account/withdraw", {
               method: "POST",
               credentials: "include",
          });
          if (!res.ok) return console.error("Error in withdraw api");
          // later... //
     };

     return (
          <button
               onClick={handle_withdraw}
               className="wallet_methods-layer flex w-full items-center justify-center rounded-lg bg-[#daa2ff2e] px-6 py-3 text-base font-medium text-white transition-all duration-300 hover:bg-[#daa2ff55] hover:shadow-[0_0_16px_#daa2ff44] active:scale-95 sm:text-lg"
          >
               ACH
          </button>
     );
}
