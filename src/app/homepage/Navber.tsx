
"use client";

import Image from "next/image";
import Logo from "/public/logo.png";
import Link from "next/link";
import { usePlan } from "../context/PlanContext";

const Navber = () => {
  const { plan, saved } = usePlan();

  return (
    <section className="flex items-center justify-between border-b border-white/5 bg-[#0B0C0F] px-5 py-5 text-white sm:px-10">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <Image src={Logo} alt="FitLog Logo" width={35} height={35} />
        <p className="text-xl font-extrabold uppercase">FitLog</p>
      </Link>

      {/* Navigation */}
      <div>
        <ul className="flex items-center gap-3 sm:gap-5">

          <li>
            <Link
              href="/"
              className="rounded-3xl px-3 py-2 text-sm text-gray-300 transition hover:bg-[#43492c] hover:text-[#C2F800] sm:px-4"
            >
              Workouts
            </Link>
          </li>

          <li>
            <Link
              href="/my-plan"
              className="rounded-3xl bg-[#43492c] px-3 py-2 text-sm text-[#C2F800] sm:px-4"
            >
              My Plan
            </Link>
          </li>

        </ul>
      </div>

      {/* Plan and Saved Counter */}
      <div>
        <ul className="flex items-center gap-3 sm:gap-5">

          <li>
            <Link
              href="/my-plan"
              className="flex items-center gap-2 text-xs text-gray-300 transition hover:text-white sm:text-sm"
            >
              Plan

              <span className="rounded-full bg-[#C2F800] px-2 py-1 text-xs font-extrabold text-black">
                {plan.length}
              </span>
            </Link>
          </li>

          <li>
            <Link
              href="/my-plan?tab=saved"
              className="flex items-center gap-2 text-xs text-gray-300 transition hover:text-white sm:text-sm"
            >
              Saved

              <span className="rounded-full border border-gray-500 px-2 py-1 text-xs text-white">
                {saved.length}
              </span>
            </Link>
          </li>

        </ul>
      </div>

    </section>
  );
};

export default Navber;
;