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
import { OrquestacionN4 } from "@/components/OrquestacionN4";
import { DualidadN4 } from "@/components/DualidadN4";
import { VentureN4 } from "@/components/VentureN4";

export default function Home() {
  return (
    <>
      <VentureN4 venture="03" />
      <OrquestacionN4 sitio="Pay Mex Open Bank" modulo="Open banking y red de agentes" />
      <DualidadN4 sitio="Pay Mex Open Bank" modulo="Open banking y red de agentes" />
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
