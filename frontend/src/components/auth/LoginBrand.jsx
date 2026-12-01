// src/components/auth/LoginBrand.jsx
export default function LoginBrand() {
  return (
    <div className="relative w-full lg:w-1/2 min-h-[600px] lg:h-screen flex flex-col justify-between p-6 lg:p-10 text-white bg-gray-900 overflow-hidden">
      {/* Sharp background image matching reference */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('/banner.jpg')" }}
      />

      {/* Light dark overlay with subtle bottom/mid gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/50 z-0" />

      {/* Top + Middle together so gap between logo and heading stays compact */}
      <div className="relative z-10 flex flex-col">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/logoicon.png"
            alt="Niger today TV"
            className="h-32 sm:h-36 w-auto object-contain drop-shadow-sm"
          />
        </div>

        {/* Main Heading, Subtitle & Stat Cards */}
        <div className="flex flex-col mt-5 sm:mt-6">
          <div className="mb-3">
            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold leading-tight tracking-tight lg:whitespace-nowrap drop-shadow-sm">
              Know who to call today.
            </h1>
          </div>

          <div className="w-full max-w-[460px] mb-5 rounded-l  backdrop-blur-[2px] px-3 py-2">
            <p className="text-gray-100 text-sm leading-relaxed">
              Track every customer subscription, see who is expiring, and
              <br />
              send renewal reminders in one place.
            </p>
          </div>

          {/* Stat Cards Section */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 bg-white text-gray-900 px-4 py-2 rounded-full shadow-md w-fit">
              <span className="text-emerald-600 font-bold text-base">24</span>
              <span className="text-xs font-medium text-gray-600">
                customers active
              </span>
            </div>

            <div className="flex items-center gap-2.5 bg-white text-gray-900 px-4 py-2 rounded-full shadow-md w-fit">
              <span className="text-amber-600 font-bold text-base">4</span>
              <span className="text-xs font-medium text-gray-600">
                expiring this month
              </span>
            </div>

            <div className="flex items-center gap-2.5 bg-white text-gray-900 px-4 py-2 rounded-full shadow-md w-fit">
              <span className="text-red-600 font-bold text-base">2</span>
              <span className="text-xs font-medium text-gray-600">
                expired — follow up
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Text */}
      <div className="relative z-10 text-xs text-gray-100 w-full drop-shadow-sm">
        Private owner dashboard · Works on phone and computer
      </div>
    </div>
  );
}