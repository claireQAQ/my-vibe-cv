"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef, ReactNode } from "react";
import Image from "next/image";

/* ================================================================
   Animation Variants
   ================================================================ */

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const dropIn: Variants = {
  hidden: { opacity: 0, y: -80, scale: 0.95 },
  visible: (rotate: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotate,
    transition: { type: "spring", stiffness: 280, damping: 22, mass: 0.8 },
  }),
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ================================================================
   Reusable Primitives
   ================================================================ */

function Animated({
  children,
  className = "",
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "footer";
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-10">
      <div className="h-7 w-2 rounded-full bg-morandi-green/70" />
      <h2 className="font-hand-cn text-2xl md:text-3xl text-morandi-green tracking-wide">
        {children}
      </h2>
      <div className="flex-1 h-px bg-morandi-green/20" />
    </motion.div>
  );
}

/* ================================================================
   Hero Section
   ================================================================ */

function HeroSection() {
  return (
    <Animated className="pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
        {/* Photo with tape */}
        <motion.div
          variants={dropIn}
          custom={-3}
          className="relative flex-shrink-0"
        >
          <div
            className="relative w-48 h-60 md:w-56 md:h-72 bg-white p-3 pb-10 shadow-lg"
            style={{ transform: "rotate(-3deg)" }}
          >
            {/* Top tape */}
            <div className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 rounded-sm z-10 rotate-2" />
            {/* Bottom-right tape */}
            <div className="tape-strip absolute -bottom-2 -right-3 w-16 h-5 rounded-sm z-10 -rotate-12" />

            <div className="w-full h-full rounded-sm overflow-hidden relative">
              <Image
                src="/photo.png"
                alt="叶子璇"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Name & Title */}
        <motion.div
          variants={dropIn}
          custom={1}
          className="text-center md:text-left"
        >
          <h1 className="font-hand-cn text-5xl md:text-6xl text-ink mb-2 tracking-wider">
            叶子璇
          </h1>
          <p className="font-hand text-2xl md:text-3xl text-ink-light mb-5">
            Software Product Manager
          </p>

          {/* Sticker tag */}
          <motion.span
            className="inline-block bg-morandi-blue-light text-morandi-blue border-2 border-morandi-blue/25 rounded-full px-5 py-1.5 text-sm font-medium shadow-sm mb-6"
            style={{ transform: "rotate(3deg)" }}
            whileHover={{ rotate: 0, scale: 1.05 }}
          >
            心理学硕士
          </motion.span>

          <p className="text-ink-light text-sm max-w-md leading-relaxed mt-2">
            3年软件产品经理经验，专注于跨境电商系统的产品规划与设计。
            具备应用心理学及软件技术双专业背景，擅长用户需求分析与跨部门协作。
          </p>

          <div className="flex flex-wrap gap-3 mt-5 justify-center md:justify-start">
            <a
              href="mailto:mustclaire@gmail.com"
              className="text-xs bg-white/60 border border-morandi-green/20 rounded-full px-4 py-1.5 text-ink-light hover:bg-white transition-colors"
            >
              mustclaire@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </Animated>
  );
}

/* ================================================================
   Work Experience Card
   ================================================================ */

function WorkSection() {
  return (
    <Animated className="pb-16">
      <SectionTitle>工作经历</SectionTitle>

      <motion.div
        variants={dropIn}
        custom={-1}
        whileHover={{
          rotate: 0,
          y: -3,
          transition: { duration: 0.2 },
        }}
        className="relative bg-white/70 border border-morandi-yellow/20 rounded-sm p-6 md:p-8 shadow-md max-w-3xl"
        style={{ transform: "rotate(-1deg)" }}
      >
        <div className="tape-strip absolute -top-3 left-8 w-16 h-5 rounded-sm rotate-1" />

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-4">
          <h3 className="font-hand-cn text-xl text-ink">美迈科技股份有限公司</h3>
          <span className="text-sm text-ink-light">产品经理 · 2023.07 - 2025.09</span>
        </div>

        <ul className="space-y-2 text-sm text-ink-light leading-relaxed">
          <li className="flex gap-2">
            <span className="text-morandi-green mt-0.5">●</span>
            <span>
              负责跨境电商 POS 系统的产品选型、功能设计优化及落地实施，成功推动多个版本迭代上线
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-morandi-blue mt-0.5">●</span>
            <span>
              整合 ERP、SCM/SRM、PDM、MDM 等核心供应链与数据管理系统，
              <span className="marker-highlight font-medium text-ink">提升业务运营效率超过 20%</span>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-morandi-yellow mt-0.5">●</span>
            <span>
              精准捕捉用户需求，完成高质量的需求文档编写及交互原型设计
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-morandi-green mt-0.5">●</span>
            <span>
              擅长跨部门沟通协调，促进研发、财务、运营等团队紧密合作
            </span>
          </li>
        </ul>
      </motion.div>
    </Animated>
  );
}

/* ================================================================
   Post-it Project Card
   ================================================================ */

interface PostItProps {
  title: string;
  period: string;
  role: string;
  children: ReactNode;
  color: string;
  rotate?: number;
  hoverRotate?: number;
}

function PostIt({
  title,
  period,
  role,
  children,
  color,
  rotate = 0,
  hoverRotate = 0,
}: PostItProps) {
  return (
    <motion.div
      custom={rotate}
      variants={dropIn}
      whileHover={{
        rotate: hoverRotate,
        y: -6,
        scale: 1.02,
        boxShadow: "5px 8px 22px rgba(0,0,0,0.13)",
        transition: { duration: 0.22 },
      }}
      className="relative p-5 md:p-6 rounded-sm shadow-md cursor-default break-inside-avoid"
      style={{ backgroundColor: color }}
    >
      {/* Tape */}
      <div
        className="tape-strip absolute -top-2.5 left-1/2 w-14 h-[18px] rounded-sm z-10"
        style={{
          transform: `translateX(-50%) rotate(${rotate > 0 ? -3 : 3}deg)`,
        }}
      />

      <h3 className="font-hand-cn text-lg text-ink mb-1">{title}</h3>
      <p className="text-[11px] text-ink-light/70 mb-0.5">{period}</p>
      <p className="text-xs text-ink-light font-medium mb-3">{role}</p>
      <div className="text-sm text-ink-light leading-relaxed space-y-1.5">
        {children}
      </div>
    </motion.div>
  );
}

/* ================================================================
   Projects Section (Post-it Notes Layout)
   ================================================================ */

function ProjectsSection() {
  return (
    <Animated className="pb-16">
      <SectionTitle>项目经历</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {/* MDM */}
        <PostIt
          title="MDM 主数据管理平台"
          period="2024.03 - 2025.06"
          role="项目经理 / 产品经理"
          color="#E8F0EC"
          rotate={-2}
          hoverRotate={1}
        >
          <p>构建统一的主数据管理平台，提升数据一致性和准确性。</p>
          <p>负责需求分析、系统设计以及与其他产品的协作，输出 UC 矩阵、实体模型及规则。</p>
          <p className="font-medium text-ink">
            成功建立首个 MDM 系统，
            <span className="marker-highlight">减少 25% 数据修改流程</span>
            ，实现跨部门数据共享。
          </p>
        </PostIt>

        {/* 美国门店 */}
        <PostIt
          title="美国线下门店项目"
          period="2023.07 - 2025.09"
          role="项目经理 / 产品经理"
          color="#DDE6EE"
          rotate={1.5}
          hoverRotate={-1}
        >
          <p>主导门店 POS 系统实施与优化，集成 RFID 技术优化供应链。</p>
          <p>成功保障 7 家新店顺利开业，规划多门店多价格的管理流程。</p>
          <p className="font-medium text-ink">
            <span className="red-circle">满意度从 7.5 提升至 9.5</span>
            <span className="ml-3">库存周转率提升 30%</span>
          </p>
          <p>
            <span className="marker-highlight">Vibe Coding 实现多个报表类优化需求</span>
          </p>
        </PostIt>

        {/* ERP */}
        <PostIt
          title="ERP 项目（TEMU / AMAZON）"
          period="2025.06 - 2025.09"
          role="项目经理 / 产品经理"
          color="#F2EBD5"
          rotate={-1}
          hoverRotate={2}
        >
          <p>
            开发 ERP 系统实现数据集中化和操作自动化，对接 TEMU 平台 API，
            集成亚马逊 Listing 管理功能。
          </p>
          <p>
            TEMU 促销操作时间减少 70%，亚马逊 Listing 管理效率提升 50% 以上，
            每天节省约 2 小时重复劳动。
          </p>
        </PostIt>

        {/* AI 黑客松 */}
        <PostIt
          title="智能调价黑客松（AI）"
          period="2025.07"
          role="项目经理 / 产品经理"
          color="#F0DBDB"
          rotate={2.5}
          hoverRotate={-2}
        >
          <p>48 小时内使用 Dify 开发智能调价工具 PriceStorm。</p>
          <p>构建从数据输入到飞书推送调价建议的完整流程。</p>
          <div className="mt-2">
            <span
              className="inline-block bg-amber-100/80 text-amber-800 border border-amber-300/50 rounded-lg px-3 py-1 text-xs font-bold shadow-sm"
              style={{ transform: "rotate(-2deg)" }}
            >
              黑客松二等奖
            </span>
          </div>
        </PostIt>

        {/* 抓趋势 AI */}
        <PostIt
          title="抓趋势项目（AI）"
          period="2023.10 - 2023.11"
          role="项目经理 / 产品经理"
          color="#E3E8D8"
          rotate={-1.5}
          hoverRotate={1.5}
        >
          <p>
            通过自动化技术捕捉海外社交媒体流行趋势，提升跨境电商选品效率。
          </p>
          <p>
            从 0 到 1 规划三层架构产品蓝图（数据接入层、处理层、应用输出层）。
            验证了 AI 在趋势洞察领域的潜力，为后续智能调价项目打下基础。
          </p>
        </PostIt>

        {/* AI 学习项目 */}
        <PostIt
          title="AI 学习项目"
          period="2025.10 - 2026.02"
          role="产品经理 / 开发"
          color="#E1DAE8"
          rotate={0.8}
          hoverRotate={-1.5}
        >
          <p>
            使用 Coze 平台搭建情感对话机器人（吵架模拟器），
            运用 Cursor 工具设计并实现个性化网站。
          </p>
          <p>情感对话机器人获得用户积极反馈，个性化网站已上线可查看。</p>
        </PostIt>
      </div>
    </Animated>
  );
}

/* ================================================================
   Education Section (Book Pages)
   ================================================================ */

function BookPage({
  school,
  degree,
  period,
  courses,
  summary,
  extra,
  rotate = 0,
}: {
  school: string;
  degree: string;
  period: string;
  courses: string;
  summary: string;
  extra?: string;
  rotate?: number;
}) {
  return (
    <motion.div
      variants={dropIn}
      custom={rotate}
      whileHover={{
        rotate: 0,
        y: -4,
        boxShadow: "4px 6px 18px rgba(0,0,0,0.1)",
        transition: { duration: 0.2 },
      }}
      className="relative p-6 md:p-8 rounded-sm cursor-default"
      style={{
        background: "linear-gradient(160deg, #F5F0E1 0%, #EDE4D0 100%)",
        boxShadow:
          "inset 0 0 40px rgba(0,0,0,0.03), 2px 3px 10px rgba(0,0,0,0.08)",
        border: "1px solid #D4C5A9",
      }}
    >
      {/* Dog-ear fold */}
      <div
        className="absolute top-0 right-0 w-10 h-10"
        style={{
          background: "linear-gradient(225deg, #FDF6E3 50%, #D4C5A9 50%)",
        }}
      />

      {/* Spine line */}
      <div className="absolute left-5 top-[10%] bottom-[10%] w-px bg-ink/8" />

      <div className="ml-4">
        <h3 className="font-hand-cn text-xl text-ink mb-1">{school}</h3>
        <p className="text-sm text-morandi-blue font-medium mb-0.5">{degree}</p>
        <p className="text-xs text-ink-light/60 mb-4">{period}</p>

        <div className="space-y-3 text-sm text-ink-light leading-relaxed">
          <div>
            <span className="text-xs font-semibold text-morandi-green uppercase tracking-wider">
              主修课程
            </span>
            <p className="mt-1">{courses}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-morandi-green uppercase tracking-wider">
              收获
            </span>
            <p className="mt-1">{summary}</p>
          </div>
          {extra && (
            <div>
              <span className="text-xs font-semibold text-morandi-yellow uppercase tracking-wider">
                毕业论文
              </span>
              <p className="mt-1">{extra}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function EducationSection() {
  return (
    <Animated className="pb-16">
      <SectionTitle>教育背景</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        <BookPage
          school="澳门科技大学"
          degree="软件技术及其应用 · 本科"
          period="2015.09 - 2019.07"
          courses="软件工程、数据库系统原理、计算机网络、操作系统、软件项目管理、用户界面设计"
          summary="熟悉软件开发全流程，了解数据库设计与优化，熟悉产品从需求分析到上线的全过程管理，运用设计工具进行 UI/UX 设计。"
          extra="AI 计算机视觉项目，自己训练过模型。"
          rotate={-1.5}
        />

        <BookPage
          school="湖南师范大学"
          degree="应用心理学 · 硕士"
          period="2021.09 - 2023.07"
          courses="认知心理学、用户行为分析、心理统计学、实验设计与研究方法、人机交互原理、消费心理学"
          summary="熟悉运用心理学理论进行用户需求分析，了解数据分析方法以及在产品设计中应用人机交互原则，使用科学研究方法评估软件产品用户体验。"
          rotate={1}
        />
      </div>
    </Animated>
  );
}

/* ================================================================
   Internship Section
   ================================================================ */

function InternshipSection() {
  return (
    <Animated className="pb-16">
      <SectionTitle>实习经历</SectionTitle>

      <motion.div
        variants={dropIn}
        custom={1.5}
        whileHover={{
          rotate: 0,
          y: -3,
          boxShadow: "4px 6px 16px rgba(0,0,0,0.1)",
          transition: { duration: 0.2 },
        }}
        className="relative bg-morandi-yellow-light/60 border border-morandi-yellow/15 rounded-sm p-6 md:p-8 shadow-md max-w-2xl"
        style={{ transform: "rotate(1.5deg)" }}
      >
        <div className="tape-strip absolute -top-2.5 right-10 w-14 h-[18px] rounded-sm -rotate-6" />

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-4">
          <h3 className="font-hand-cn text-xl text-ink">安克创新科技股份有限公司</h3>
          <span className="text-sm text-ink-light">产品实习生 · 2022.07 - 2023.01</span>
        </div>

        <ul className="space-y-2 text-sm text-ink-light leading-relaxed">
          <li className="flex gap-2">
            <span className="text-morandi-yellow mt-0.5">●</span>
            <span>优化运费方案，通过数据分析与成本效益评估确保财务一致性</span>
          </li>
          <li className="flex gap-2">
            <span className="text-morandi-yellow mt-0.5">●</span>
            <span>
              协助设计 CRM 系统新功能模块，
              <span className="marker-highlight">提升客户满意度 20%</span>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-morandi-yellow mt-0.5">●</span>
            <span>参与跨部门沟通会议，收集需求并转化为产品规格文档</span>
          </li>
        </ul>
      </motion.div>
    </Animated>
  );
}

/* ================================================================
   Skills & Self-evaluation
   ================================================================ */

function SkillsSection() {
  const tags = [
    { label: "产品需求分析", color: "bg-morandi-green-light text-morandi-green border-morandi-green/20" },
    { label: "原型设计", color: "bg-morandi-blue-light text-morandi-blue border-morandi-blue/20" },
    { label: "跨部门协作", color: "bg-morandi-yellow-light text-morandi-yellow border-morandi-yellow/20" },
    { label: "POS / ERP / MDM", color: "bg-morandi-green-light text-morandi-green border-morandi-green/20" },
    { label: "数据分析", color: "bg-morandi-blue-light text-morandi-blue border-morandi-blue/20" },
    { label: "AI 项目实践", color: "bg-[#F0DBDB] text-[#A05A5A] border-[#D4A0A0]/30" },
    { label: "Vibe Coding", color: "bg-[#E1DAE8] text-[#7A6B8A] border-[#B8A8C8]/30" },
    { label: "用户体验", color: "bg-morandi-yellow-light text-morandi-yellow border-morandi-yellow/20" },
  ];

  return (
    <Animated className="pb-16">
      <SectionTitle>技能标签</SectionTitle>

      <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mb-10">
        {tags.map((tag, i) => (
          <motion.span
            key={tag.label}
            className={`inline-block border-2 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm cursor-default ${tag.color}`}
            style={{ transform: `rotate(${(i % 3 - 1) * 2}deg)` }}
            whileHover={{ rotate: 0, scale: 1.08, y: -2 }}
          >
            {tag.label}
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        variants={dropIn}
        custom={-0.5}
        whileHover={{
          rotate: 0,
          y: -3,
          transition: { duration: 0.2 },
        }}
        className="relative bg-white/50 border border-ink/5 rounded-sm p-6 md:p-8 shadow-sm max-w-3xl"
      >
        <div className="tape-strip absolute -top-2.5 left-6 w-12 h-[16px] rounded-sm rotate-3" />
        <div className="tape-strip absolute -top-2.5 right-6 w-12 h-[16px] rounded-sm -rotate-2" />

        <div className="space-y-3 text-sm text-ink-light leading-relaxed">
          <p>
            <span className="font-medium text-ink">背景经历：</span>
            3年软件产品经理经验，专注于跨境电商各系统的产品规划、设计与优化。
            具备应用心理学及软件技术专业背景，通过整合 POS、ERP、SCM/SRM 等复杂系统资源，
            提升业务运营效率超过 20%。
          </p>
          <p>
            <span className="font-medium text-ink">专业技能：</span>
            擅长产品需求分析与原型设计，具备从 0 到 1 打造产品的经验，
            并在 AI 项目中有初步尝试。对业务负责，将门店业务满意度从 7.5 提升至 9.5。
          </p>
          <p>
            <span className="font-medium text-ink">综合素质：</span>
            拥有较强的逻辑思维和数据分析能力，善于跨部门沟通协调，
            能够有效促进研发、财务、运营团队间的紧密合作，确保项目按时高质量交付。
          </p>
        </div>
      </motion.div>
    </Animated>
  );
}

/* ================================================================
   Footer
   ================================================================ */

function Footer() {
  return (
    <Animated as="footer" className="pb-12 pt-4">
      <motion.div
        variants={fadeInUp}
        className="text-center text-xs text-ink-light/40"
      >
        <div className="w-16 h-px bg-ink/10 mx-auto mb-4" />
        <p className="font-hand text-sm text-ink-light/50">
          Made with Next.js, Tailwind CSS & Framer Motion
        </p>
      </motion.div>
    </Animated>
  );
}

/* ================================================================
   Page
   ================================================================ */

export default function Home() {
  return (
    <main className="min-h-screen py-6 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Decorative washi tape strips */}
      <div className="fixed top-0 left-[10%] w-28 h-6 tape-strip rotate-45 opacity-40 -z-0" />
      <div className="fixed top-[20%] right-0 w-20 h-5 tape-strip -rotate-12 opacity-30 -z-0" />
      <div className="fixed bottom-[15%] left-0 w-24 h-5 tape-strip rotate-6 opacity-25 -z-0" />

      <div className="relative z-10">
        <HeroSection />
        <WorkSection />
        <ProjectsSection />
        <EducationSection />
        <InternshipSection />
        <SkillsSection />
        <Footer />
      </div>
    </main>
  );
}
