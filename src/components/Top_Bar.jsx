import { Send } from "lucide-react";
import { IoRocketSharp } from "react-icons/io5";
import { BiSolidBriefcaseAlt2 } from "react-icons/bi";
import { FiPhone } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function Top_Bar() {
    return (
        <section className="sticky border-b border-[#242827]">
            <div className="top-bar flex flex-wrap justify-center lg:justify-end items-center gap-x-6 gap-y-2 px-4 sm:px-6 lg:px-10 xl:px-16 py-2 text-xs sm:text-sm text-[#8b9290]">
                <p className="flex items-center gap-2 whitespace-nowrap">
                    {/* <span className="v2-pulse-dot" /> */}

                    <BiSolidBriefcaseAlt2 size={17} className="text-[#c7ea18]" />
                    {profile.status}
                </p>
                <p className="flex items-center gap-2 min-w-0">
                    <Send size={16} className="text-[#c7ea18]" />
                    <span className="break-all sm:break-normal">{profile.email}</span>
                </p>
                <p className="flex items-center gap-2 whitespace-nowrap">
                    <FiPhone size={16} className="text-[#c7ea18]" />
                    {profile.phone}
                </p>
            </div>
        </section>
    )
}
