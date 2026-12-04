"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, Phone, ShieldCheck, MapPin } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/shared/Eyebrow";

export interface LeadershipMember {
  id: string;
  name: string;
  credentials?: string;
  role: string;
  category: "executive" | "zonal" | "advisory";
  badge: string;
  badgeVariant?: "president" | "executive" | "zonal" | "advisory";
  office: string;
  portfolio: string;
  email: string;
  phone?: string;
  image: string;
  isNationalPresident?: boolean;
}

export const ALL_LEADERSHIP_MEMBERS: LeadershipMember[] = [
  // ==========================================
  // INTERIM NATIONAL EXECUTIVE COUNCIL (INEC)
  // ==========================================
  {
    id: "exec-1",
    name: "Saminu Abdu",
    credentials: "I-SSCP, F-ESCP",
    role: "Interim National President",
    category: "executive",
    badge: "NATIONAL PRESIDENT",
    badgeVariant: "president",
    office: "ATBU Bauchi",
    portfolio: "Strategic Governance, Institutional Engagement & National Leadership",
    email: "president@cesspa.org.ng",
    phone: "+2348036984923",
    image: "/images/executives/saminu-abdu.jpg",
    isNationalPresident: true,
  },
  {
    id: "exec-2",
    name: "Jessica Dazang Tanzamado",
    credentials: "I-ESCP, I-SSCP",
    role: "Vice President (Environmental Standards)",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "FCT Primary Health Care Board, Area 3 Garki, Abuja",
    portfolio: "Environmental Standards Governance, Ecological Safeguards & Regulatory Compliance",
    email: "vp.environmental@cesspa.org.ng",
    phone: "+2348037870082",
    image: "/images/executives/jessica-dazang-tanzamado.jpg",
  },
  {
    id: "exec-3",
    name: "Dr. Damilola Emmanuel Adesina",
    role: "Vice President (Social Standards)",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "Ecosphere Consulting Ltd, 47, Ahmed Joda Crescent, Kado Estate, Kado Abuja",
    portfolio: "Social Standards Enhancement, Community Inclusion & Safeguards",
    email: "vp.social@cesspa.org.ng",
    phone: "+2348068974305",
    image: "/images/executives/dr-damilola-emmanuel-adesina.jpg",
  },
  {
    id: "exec-4",
    name: "Orga Joseph Terfa",
    credentials: "I-ESCP, I-SSCP",
    role: "Secretary General",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "Results Area 3 NG-CARES, Ministry of Industry Trade and Investment, Benue State",
    portfolio: "Secretariat Operations, Council Records & Official Communications",
    email: "secgen@cesspa.org.ng",
    phone: "+2348064612084",
    image: "/images/executives/orga-joseph-terfa.jpg",
  },
  {
    id: "exec-5",
    name: "Lawrence Chinagorom Ekeh",
    credentials: "I-ESCP",
    role: "Assistant Secretary General",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "HSE 222 First Avenue, FHA Estate, Lugbe, Abuja",
    portfolio: "Administrative Coordination, Secretariat Archives & Documentation",
    email: "asst.sec@cesspa.org.ng",
    phone: "+2348069121837",
    image: "/images/executives/lawrence-chinagorom-ekeh.jpg",
  },
  {
    id: "exec-6",
    name: "Musa Muhammad Dandikko",
    credentials: "F-ESCP, F-SSCP, T3-NPCP",
    role: "Treasurer",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "Procurement Department, Federal College of Education, Katsina, Katsina State",
    portfolio: "Treasury Management, Fiduciary Oversight & Fund Stewardship",
    email: "treasurer@cesspa.org.ng",
    phone: "+2347086378638",
    image: "/images/executives/musa-muhammad-dandikko.jpg",
  },
  {
    id: "exec-7",
    name: "Amos Ibrahim Agwom",
    credentials: "I-SSCP",
    role: "Financial Secretary",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "Development Exchange Centre (DEC), No. 5 Kaduna Road G.R.A Off Ahmadu Bello Way, Bauchi",
    portfolio: "Financial Records, Accounts Management & Dues Verification",
    email: "finance@cesspa.org.ng",
    phone: "+2348097642510",
    image: "/images/executives/amos-ibrahim-agwom.jpg",
  },
  {
    id: "exec-8",
    name: "Risikat Bukola Mustapha",
    credentials: "I-ESCP, I-SSCP",
    role: "Assistant Financial Secretary",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "Shehu Idris College of Health Sciences and Technology, Makarfi, Kaduna State",
    portfolio: "Financial Administration Support, Member Dues & Ledger Reconciliation",
    email: "asst.finance@cesspa.org.ng",
    phone: "+2348057744602",
    image: "/images/executives/risikat-bukola-mustapha.jpg",
  },
  {
    id: "exec-9",
    name: "Aminu Mai'adua Suleiman",
    credentials: "I-ESCP, I-SSCP",
    role: "Publicity Secretary",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "National Steel Raw Materials Exploration Agency, Kaduna",
    portfolio: "Media Strategy, Public Relations, Press Releases & Information Dissemination",
    email: "aminumaiaduas@gmail.com",
    phone: "+2348036350750",
    image: "/images/executives/aminu-maiadua-suleiman.jpg",
  },
  {
    id: "exec-10",
    name: "Nelson Sunday Nwonu",
    credentials: "I-ESCP",
    role: "Internal Auditor",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "Ministry of Environment, Block 11, Centenary City, Abakaliki",
    portfolio: "Internal Controls, Financial Compliance & Audit Verification",
    email: "auditor@cesspa.org.ng",
    phone: "+2348037794040",
    image: "/images/executives/nelson-sunday-nwonu.jpg",
  },
  {
    id: "exec-11",
    name: "Osarodion Ighodaro",
    credentials: "I-ESCP, I-SSCP",
    role: "Legal Advisor",
    category: "executive",
    badge: "EXECUTIVE COUNCIL",
    badgeVariant: "executive",
    office: "5th Floor, Block D, Secretariat Building, Sapele Road, Benin City, Edo State",
    portfolio: "Constitutional Compliance, Legal Counsel & Regulatory Governance",
    email: "legal@cesspa.org.ng",
    phone: "+2348102166412",
    image: "/images/executives/osarodion-ighodaro.jpg",
  },

  // ==========================================
  // ZONAL LEADERSHIP
  // ==========================================
  {
    id: "zonal-1",
    name: "Oluwafemi Adedoyin Florence",
    credentials: "F-ESCP",
    role: "South-West Coordinator",
    category: "zonal",
    badge: "ZONAL COORDINATOR",
    badgeVariant: "zonal",
    office: "2 Unity Estate, 3rd GRA Extension, Ado-Ekiti",
    portfolio: "South-West Zonal Chapter Mobilization, State Liaison & Member Coordination",
    email: "southwest@cesspa.org.ng",
    phone: "+2348032246850",
    image: "/images/coordinators/oluwafemi-adedoyin-florence.jpg",
  },
  {
    id: "zonal-2",
    name: "Dr. Samuel Chukwuemeka Nwamini",
    credentials: "I-ESCP, I-SSCP",
    role: "South-East Coordinator",
    category: "zonal",
    badge: "ZONAL COORDINATOR",
    badgeVariant: "zonal",
    office: "Ebonyi State University, Abakaliki, Ebonyi State, Nigeria",
    portfolio: "South-East Zonal Chapter Mobilization, State Liaison & Member Coordination",
    email: "samnwamini@ebsu.edu.ng",
    phone: "+2348060904655",
    image: "/images/coordinators/dr-samuel-chukwuemeka-nwamini.jpg",
  },
  {
    id: "zonal-3",
    name: "Aiguokun Deborah Abieyuwa",
    credentials: "I-ESCP",
    role: "South-South Coordinator",
    category: "zonal",
    badge: "ZONAL COORDINATOR",
    badgeVariant: "zonal",
    office: "Apex Chord Innovations (Red Plaza, 3rd Floor), Ekae Bus Stop Junction, Sapele Road, Benin City",
    portfolio: "South-South Zonal Chapter Mobilization, State Liaison & Member Coordination",
    email: "southsouth@cesspa.org.ng",
    phone: "+2348145235057",
    image: "/images/coordinators/aiguokun-deborah-abieyuwa.jpg",
  },
  {
    id: "zonal-4",
    name: "Nkom Achi Emmanuel",
    role: "North-Central Coordinator",
    category: "zonal",
    badge: "ZONAL COORDINATOR",
    badgeVariant: "zonal",
    office: "NESREA, North Central Zonal Headquarters, Jos",
    portfolio: "North-Central Zonal Chapter Mobilization, Grassroots Engagement & Middle Belt Coordination",
    email: "northcentral@cesspa.org.ng",
    phone: "+2348081657336",
    image: "/images/coordinators/nkom-achi-emmanuel.jpg",
  },
  {
    id: "zonal-5",
    name: "Yunusa Yakubu Galadima",
    role: "North-East Coordinator",
    category: "zonal",
    badge: "ZONAL COORDINATOR",
    badgeVariant: "zonal",
    office: "Federal Ministry of Environment, Plot 444, Aguiyi Ironsi Street, Green Building, Maitama, Abuja",
    portfolio: "North-East Zonal Chapter Mobilization, State Liaison & Member Coordination",
    email: "northeast@cesspa.org.ng",
    phone: "+2348062732323",
    image: "/images/coordinators/yunusa-yakubu-galadima.jpg",
  },
  {
    id: "zonal-6",
    name: "Dalhat Maitama Garba",
    credentials: "F-SSCP, F-ESCP",
    role: "North-West Coordinator",
    category: "zonal",
    badge: "ZONAL COORDINATOR",
    badgeVariant: "zonal",
    office: "Ecobalance Consult Ltd, Kano",
    portfolio: "North-West Zonal Chapter Mobilization, State Liaison & Member Coordination",
    email: "dgmaitama@gmail.com",
    phone: "+2348035667385",
    image: "/images/coordinators/dalhat-maitama-garba.jpg",
  },

  // ==========================================
  // NATIONAL ADVISORY COMMITTEE
  // ==========================================
  {
    id: "adv-1",
    name: "Prof. Ibrahim Kolawole Muritala",
    credentials: "A-ESCP, I-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "Pioneer academic and safeguard practitioner harmonizing national and global frameworks",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/prof-ibrahim-kolawole-muritala.jpg",
  },
  {
    id: "adv-2",
    name: "Prof. John Gushit",
    credentials: "S-ESCP, F-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "Specialist standards researcher and senior environmental scientist advancing applied research",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/prof-john-gushit.jpg",
  },
  {
    id: "adv-3",
    name: "Leonell Elijah Echa",
    credentials: "I-ESCP, I-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "Practicing E&S standards leader focusing on project safeguard integration and risk screening",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/leonell-elijah-echa.jpg",
  },
  {
    id: "adv-4",
    name: "Dr. Ogechukwu Onyebueke",
    credentials: "I-ESCP, F-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "Environmental professional championing baseline auditing and ecological conservation",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/dr-ogechukwu-onyebueke.jpg",
  },
  {
    id: "adv-5",
    name: "Fatima Adekemi Ajala",
    credentials: "I-ESCP, I-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "E&S practitioner with dedicated leadership in social standards enhancement and gender inclusion",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/fatima-adekemi-ajala.jpg",
  },
  {
    id: "adv-6",
    name: "Assoc. Prof. Adamu Jibir",
    credentials: "F-ESCP, F-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "Development economist advising on responsible development, socioeconomic impacts, and policy",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/assoc-prof-adamu-jibir.jpg",
  },
  {
    id: "adv-7",
    name: "Agomoh, Okechi Ketandu",
    credentials: "F-ESCP, F-SSCP",
    role: "National Advisory Committee Member",
    category: "advisory",
    badge: "ADVISORY MEMBER",
    badgeVariant: "advisory",
    office: "National Advisory Committee",
    portfolio: "Certified practitioner advancing grassroots compliance, safeguards auditing and capacity development",
    email: "advisory@cesspa.org.ng",
    image: "/images/advisory/agomoh-okechi-ketandu.jpg",
  },
];

export function ExecutivesClient() {
  const [filter, setFilter] = useState<"all" | "executive" | "zonal" | "advisory">("all");

  const executiveCount = ALL_LEADERSHIP_MEMBERS.filter((m) => m.category === "executive").length;
  const zonalCount = ALL_LEADERSHIP_MEMBERS.filter((m) => m.category === "zonal").length;
  const advisoryCount = ALL_LEADERSHIP_MEMBERS.filter((m) => m.category === "advisory").length;

  const filteredMembers =
    filter === "all"
      ? ALL_LEADERSHIP_MEMBERS
      : ALL_LEADERSHIP_MEMBERS.filter((m) => m.category === filter);

  return (
    <div className="w-full">
      {/* Header Banner */}
      <section className="bg-forest-green text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Eyebrow chip="NATIONAL LEADERSHIP DIRECTORY" lightMode={true}>
            GOVERNANCE, EXECUTIVE &amp; ZONAL LEADERSHIP
          </Eyebrow>
          <h1 className="font-montserrat font-extrabold text-3xl sm:text-4xl md:text-5xl text-white uppercase mt-2 max-w-3xl">
            National Executives &amp; Leadership
          </h1>
          <p className="text-sm sm:text-base text-sage-mist/90 max-w-2xl mt-4 leading-relaxed">
            The accredited leadership driving the operational delivery, regulatory engagement, geopolitical expansion,
            and ethical governance of the Certified Environmental and Social Standards Professionals Association across Nigeria.
          </p>
        </div>
      </section>

      <Section variant="ivory">
        {/* Interactive Filter Chips */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl font-montserrat font-bold text-xs uppercase tracking-wider transition-all ${
              filter === "all"
                ? "bg-forest-green text-white shadow-md ring-2 ring-heritage-gold"
                : "bg-white text-ink-body border border-brand-border hover:border-forest-green"
            }`}
          >
            All Leadership ({ALL_LEADERSHIP_MEMBERS.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("executive")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl font-montserrat font-bold text-xs uppercase tracking-wider transition-all ${
              filter === "executive"
                ? "bg-forest-green text-white shadow-md ring-2 ring-heritage-gold"
                : "bg-white text-ink-body border border-brand-border hover:border-forest-green"
            }`}
          >
            Executive Council ({executiveCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("zonal")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl font-montserrat font-bold text-xs uppercase tracking-wider transition-all ${
              filter === "zonal"
                ? "bg-forest-green text-white shadow-md ring-2 ring-heritage-gold"
                : "bg-white text-ink-body border border-brand-border hover:border-forest-green"
            }`}
          >
            Zonal Leadership ({zonalCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("advisory")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl font-montserrat font-bold text-xs uppercase tracking-wider transition-all ${
              filter === "advisory"
                ? "bg-forest-green text-white shadow-md ring-2 ring-heritage-gold"
                : "bg-white text-ink-body border border-brand-border hover:border-forest-green"
            }`}
          >
            National Advisory Committee ({advisoryCount})
          </button>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className={`rounded-3xl overflow-hidden bg-white border shadow-sm card-hover flex flex-col justify-between ${
                member.isNationalPresident
                  ? "border-heritage-gold ring-2 ring-heritage-gold/20"
                  : "border-brand-border"
              }`}
            >
              <div>
                {/* Image Container with 4:3 Aspect Ratio and Top-Right Badge */}
                <div className="relative aspect-4/3 w-full bg-sage-mist overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                  <div
                    className={`absolute top-3 right-3 font-montserrat font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded shadow-xs ${
                      member.badgeVariant === "president"
                        ? "bg-forest-green text-white"
                        : "bg-forest-green text-white"
                    }`}
                  >
                    {member.badge}
                  </div>
                </div>

                {/* Card Content with Name & Gold Credentials Pill */}
                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-ink-dark">
                      {member.name}
                    </h3>
                    {member.credentials && (
                      <div className="inline-block px-2.5 py-0.5 mt-1 rounded bg-heritage-gold/15 text-forest-dark font-mono font-bold text-xs">
                        {member.credentials}
                      </div>
                    )}
                    <p className="text-xs font-bold text-forest-green uppercase tracking-wide mt-1.5">
                      {member.role}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-sage-mist/50 border border-brand-border/60 text-xs space-y-1">
                    <span className="font-montserrat font-bold text-[10px] text-heritage-gold uppercase tracking-wider block">
                      Portfolio Responsibilities:
                    </span>
                    <p className="text-ink-body font-medium leading-relaxed">
                      {member.portfolio}
                    </p>
                  </div>

                  <div className="space-y-1.5 text-xs text-ink-muted">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-forest-green shrink-0 mt-0.5" />
                      <span>{member.office}</span>
                    </div>
                    {member.phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-forest-green shrink-0" />
                        <a
                          href={`tel:${member.phone}`}
                          className="hover:text-forest-green transition-colors"
                        >
                          {member.phone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-brand-border/60 flex items-center justify-between text-xs">
                <a
                  href={`mailto:${member.email}`}
                  className="font-montserrat font-bold text-forest-green hover:text-heritage-gold flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Contact Portfolio
                </a>
                <span className="flex items-center gap-1 text-[11px] text-leaf-green font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" /> Certified
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
