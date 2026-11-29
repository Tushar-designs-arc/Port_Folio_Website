import { Send } from "lucide-react";
import { FiPhone } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function Top_Bar() {
    return (
        <section className="border-b border-[#242827]">
            <div className="flex justify-end items-center gap-[5rem] py-2 pr-[14rem] text-sm text-[#8b9290] top-bar">
                <p className="flex items-center gap-3">
                    <Send size={16} className="text-[#c7ea18]" />
                    {profile.email}
                </p>
                <p className="flex items-center gap-3">
                    <FiPhone size={16} className="text-[#c7ea18]" />
                    {profile.phone}
                </p>
            </div>
        </section>
    )
}