export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center p-6">
      {/* Boarding Pass */}
      <section className="relative w-[980px] max-w-[95vw] rounded-[28px] shadow-2xl overflow-hidden">
        {/* notches */}
        <span className="pointer-events-none absolute -top-4 left-[25%] z-20 w-8 h-8 rounded-full bg-orange-500"></span>
        <span className="pointer-events-none absolute -bottom-4 left-[25%] z-20 w-8 h-8 rounded-full bg-orange-500"></span>

        <div className="grid grid-cols-12 rounded-[28px] bg-white">
          {/* LEFT (QR) */}
          <div className="col-span-3 p-8 pr-6 border-r-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-6">
            {/* QR (estático para la interfaz) */}
            <img
              src="/qr-code.png"
              className="w-60 h-60 object-contain"
            />
          </div>

          {/* MIDDLE (info principal) */}
          <div className="col-span-8 p-8 pl-10 flex flex-col justify-between gap-6">
            {/* TOP ROW: Origen / Destino */}
            <div className="grid grid-cols-2 items-start">
              {/* Origen */}
              <div className="flex flex-col">
                <p className="text-slate-500 text-sm">Mumbai, India</p>
                <h2 className="text-7xl font-extrabold tracking-tight text-indigo-950 leading-none">
                  BOM
                </h2>
                <p className="mt-2 text-slate-400 text-sm">
                  Wed, July 27<sup className="align-super text-[10px]">th</sup>
                </p>
                <p className="text-slate-400 text-sm">1:00 AM</p>
              </div>

              {/* Destino */}
              <div className="flex flex-col items-end">
                <p className="text-slate-500 text-right text-sm">
                  Amsterdam, Netherlands
                </p>
                <h2 className="text-7xl font-extrabold tracking-tight text-indigo-950 leading-none">
                  AMS
                </h2>
                <p className="mt-2 text-slate-400 text-sm">Thu, July 27<sup className="align-super text-[10px]">th</sup></p>
                <p className="text-slate-400 text-sm">8:30 AM</p>
              </div>
            </div>

            {/* Línea punteada con avión (posición independiente) */}
              <div className="flex justify-center">
                <div className="flex items-center gap-2 w-[45%] md:w-[30%] -translate-y-29">
                  <div className="flex-1 border-t-2 border-dashed border-slate-300" />
                  <img className="mx-2 w-6 h-6 relative"
              src="/plane.png"
                  />
                  <div className="flex-1 border-t-2 border-dashed border-slate-300" />
                </div>
              </div>


            {/* BOTTOM DETAILS */}
            <div className="grid grid-cols-5 gap-6">
              <div className="flex flex-col">
                <span className="text-slate-400 text-sm">Passenger</span>
                <span className="text-indigo-950 font-medium">Nikita Sharma</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-sm">Seat</span>
                <span className="text-indigo-950 font-medium">4A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-sm">Terminal</span>
                <span className="text-indigo-950 font-medium">D</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-sm">Gate</span>
                <span className="text-indigo-950 font-medium">32</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-400 text-sm">Boarding</span>
                <span className="text-indigo-950 font-medium">12:40 PM</span>
              </div>
            </div>
          </div>

          {/* RIGHT (cinta vertical) */}
          <div className="col-span-1 bg-[#0b1452] flex flex-col items-center justify-between py-4">
            <div className="rotate-270 text-white/90 tracking-widest text-xs font-semibold whitespace-nowrap py-15">
              BOARDING PASS
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="text-white/90 text-[10px] tracking-[0.25em] [writing-mode:vertical-rl] rotate-180">
                JET AIRWAYS
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
