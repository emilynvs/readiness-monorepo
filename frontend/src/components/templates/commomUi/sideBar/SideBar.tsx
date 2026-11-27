"use client";
import Button from "@/components/atoms/button/button";
import Modal from "@/components/organisms/modalAdicao";
import theme from "@/utils/theme";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SideBar() {
  const [openModal, setOpenModal] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <div>
        <Button
          props={"md:hidden fixed top-4 right-2 z-50"}
          backgroundColor={theme.colors.bgPrimary.slate900}
          borderColor={theme.border.color.slate600}
          onHover={theme.colors.bgHover.slate600}
          label={openModal ? "X " : "☰"}
          textSize={theme.font.size.xxLarge}
          paddingX={"px-2 py-0"}
          onClick={() => setOpenModal(!openModal)}
          radios={theme.border.radios.full}
        />
      </div>
      <div className="border-3 border-[#0b111e] border-r-slate-800">
        <aside
          className={`hidden md:block w-64 h-4 flex flex-col sticky top-1 rounded-r-lg`}
        >
          <span
            className={`font-medium ${theme.font.size.xLarge} flex sticky top-2 justify-start py-4 border-3 border-[#0b111e] border-b-slate-600 text-white p-3 rounded-r-lg`}
          >
            READINESS
          </span>

          <nav className="flex items-center w-full">
            <div className="flex flex-col w-full text-white">
              <Link
                href="/"
                className={`p-2 ${
                  pathname === "/" ? "bg-slate-700" : "hover:bg-slate-500"
                }`}
              >
                Home
              </Link>
              <Link
                href="/pomodoro"
                className={`p-2 ${
                  pathname === "/pomodoro"
                    ? "bg-slate-600"
                    : "hover:bg-slate-500"
                }`}
              >
                Modo Foco
              </Link>
              <Link
                href="/calendario"
                className={`p-2 ${
                  pathname === "/calendario"
                    ? "bg-slate-600"
                    : "hover:bg-slate-500"
                }`}
              >
                {" "}
                Calendário
              </Link>
            </div>
          </nav>
        </aside>
      </div>
      {openModal && (
        <div className="md:hidden fixed inset-0 z-40">
          <aside
            className={`absolute top-0 right-0 h-full w-72 ${theme.colors.bgPrimary.slate900}`}
          >
            <span
              className={`text-xl font-bold py-4 mb-4 border-b border-slate-600`}
            >
              READINESS
            </span>
            <nav className="flex flex-col py-4">
              <div className="flex flex-col gap-2 px-9 text-white">
                <Link
                  href="/"
                  className={`  ${
                    pathname === "/"
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Home
                </Link>
                <Link href="/pomodoro">Modo Foco</Link>
                <Link href="/calendario"> Calendário</Link>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
