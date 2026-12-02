import { useState } from "react";
import { IMG } from "../../dv/media";

/** DVProfessional's own logo, with a wordmark if the image cannot load. */
export function PortalBrand({ small }: { small?: boolean }) {
  const [bad, setBad] = useState(false);
  return (
    <span className={small ? "pt-brand is-small" : "pt-brand"}>
      {bad ? <span className="pt-brand-word">DVProfessional</span> : <img src={IMG.logo} alt="DVProfessional Uniforms" onError={() => setBad(true)} />}
    </span>
  );
}
