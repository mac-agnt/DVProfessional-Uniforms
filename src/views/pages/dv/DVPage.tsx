import ClientDesk from "./ClientDesk";
import Sales from "./Sales";
import Projects from "./Projects";
import Production from "./Production";
import Fittings from "./Fittings";
import Commercial from "./Commercial";

/* The six DVProfessional operations modules, routed by the page PulseLogic is on. */
export default function DVPage({ v }: { v: any }) {
  switch (v.dv?.page) {
    case "Desk":
      return <ClientDesk v={v} />;
    case "Sales":
      return <Sales v={v} />;
    case "Projects":
      return <Projects v={v} />;
    case "Production":
      return <Production v={v} />;
    case "Fittings":
      return <Fittings v={v} />;
    case "Commercial":
      return <Commercial v={v} />;
    default:
      return null;
  }
}
