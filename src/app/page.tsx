import { AgentNetwork } from "@/components/AgentNetwork";
import { ArchitectureMap } from "@/components/ArchitectureMap";
import { Contact } from "@/components/Contact";
import { ControlCenter } from "@/components/ControlCenter";
import { Ecosystem } from "@/components/Ecosystem";
import { Governance } from "@/components/Governance";
import { Hero } from "@/components/Hero";
import { PilotPlanner } from "@/components/PilotPlanner";
import { Principles } from "@/components/Principles";
import { Roadmap } from "@/components/Roadmap";
import { UseCase } from "@/components/UseCase";

export default function Home() {
  return (
    <>
      <Hero />
      <Principles />
      <Ecosystem />
      <ArchitectureMap />
      <AgentNetwork />
      <ControlCenter />
      <UseCase />
      <Governance />
      <PilotPlanner />
      <Roadmap />
      <Contact />
    </>
  );
}
