import { useMemo, useState, type CSSProperties } from "react";
import { useFetcher } from "react-router";

import {
  canRequestBrochure,
  mallFloors,
  type BrochureRequestResponse,
  type MallMapUnit,
} from "~/data/moaDeck";

function formatArea(area: number) {
  return `${area.toLocaleString()} sq ft`;
}

function getUnitStyle(unit: MallMapUnit) {
  return {
    "--unit-x": `${unit.x}%`,
    "--unit-y": `${unit.y}%`,
    "--unit-w": `${unit.width}%`,
    "--unit-h": `${unit.height}%`,
  } as CSSProperties;
}

export function MallMap() {
  const brochureFetcher = useFetcher<BrochureRequestResponse>();
  const [activeLevel, setActiveLevel] = useState(mallFloors[0].level);
  const activeFloor = mallFloors.find((floor) => floor.level === activeLevel) ?? mallFloors[0];
  const [selectedUnitId, setSelectedUnitId] = useState(activeFloor.units[0].id);

  const selectedUnit =
    activeFloor.units.find((unit) => unit.id === selectedUnitId) ?? activeFloor.units[0];
  const canEnquire = canRequestBrochure(selectedUnit);
  const isSubmitting = brochureFetcher.state !== "idle";

  const mapTotals = useMemo(() => {
    return mallFloors.reduce(
      (totals, floor) => {
        totals.available += floor.availableSpaces;
        totals.modeled += floor.units.length;
        return totals;
      },
      { available: 0, modeled: 0 },
    );
  }, []);

  const selectFloor = (level: number) => {
    const nextFloor = mallFloors.find((floor) => floor.level === level);

    if (!nextFloor) {
      return;
    }

    setActiveLevel(level);
    setSelectedUnitId(nextFloor.units[0].id);
  };

  return (
    <section className="mall-map-section" id="map" aria-labelledby="mall-map-title">
      <div className="map-heading">
        <div>
          <p className="section-eyebrow">Mall map module</p>
          <h2 id="mall-map-title">A leasing map that makes availability visible.</h2>
          <p>
            The deck now shows four public levels, a nearly 500-shop opportunity
            story, representative tenant details, and grayed-out spaces for lease.
          </p>
        </div>
        <div className="map-summary" aria-label="Mall map summary">
          <div>
            <strong>{mallFloors.length}</strong>
            <span>floors</span>
          </div>
          <div>
            <strong>Nearly 500</strong>
            <span>shops</span>
          </div>
          <div>
            <strong>{mapTotals.available}</strong>
            <span>lease spaces</span>
          </div>
          <div>
            <strong>{mapTotals.modeled}</strong>
            <span>modeled suites</span>
          </div>
        </div>
      </div>

      <div className="floor-tabs" aria-label="Select mall floor">
        {mallFloors.map((floor) => (
          <button
            type="button"
            key={floor.level}
            className={floor.level === activeLevel ? "is-active" : ""}
            onClick={() => selectFloor(floor.level)}
            aria-pressed={floor.level === activeLevel}
          >
            <span>{floor.name}</span>
            <strong>{floor.totalShops} shops</strong>
          </button>
        ))}
      </div>

      <div className="map-workspace">
        <div className="floor-map" aria-label={`${activeFloor.name} tenant map`}>
          <div className="map-spine map-spine-horizontal" />
          <div className="map-spine map-spine-vertical" />
          <div className="map-atrium">
            <span>Central atrium</span>
          </div>

          {activeFloor.units.map((unit) => (
            <button
              type="button"
              key={unit.id}
              className={`map-unit status-${unit.status} ${
                selectedUnit.id === unit.id ? "is-selected" : ""
              }`}
              style={getUnitStyle(unit)}
              onClick={() => setSelectedUnitId(unit.id)}
              aria-pressed={selectedUnit.id === unit.id}
            >
              <span>{unit.brandName}</span>
            </button>
          ))}
        </div>

        <aside className={`unit-detail status-${selectedUnit.status}`}>
          <p className="section-eyebrow">{activeFloor.name}</p>
          <h3>{selectedUnit.brandName}</h3>
          <div className="status-row">
            <span>{selectedUnit.status}</span>
            <strong>{selectedUnit.category}</strong>
          </div>
          <dl>
            <div>
              <dt>Suite</dt>
              <dd>{selectedUnit.suite}</dd>
            </div>
            <div>
              <dt>Wing</dt>
              <dd>{selectedUnit.wing}</dd>
            </div>
            <div>
              <dt>Space</dt>
              <dd>{formatArea(selectedUnit.spaceSqFt)}</dd>
            </div>
            <div>
              <dt>Timing</dt>
              <dd>{selectedUnit.timing}</dd>
            </div>
          </dl>
          <p>{selectedUnit.description}</p>

          <div className="brochure-panel">
            <p className="section-eyebrow">
              {canEnquire ? "Brochure request" : "Leasing enquiry"}
            </p>
            {canEnquire ? (
              <brochureFetcher.Form method="post" action="/?index" className="brochure-form">
                <input type="hidden" name="intent" value="brochure-request" />
                <input type="hidden" name="unitId" value={selectedUnit.id} />
                <label htmlFor={`email-${selectedUnit.id}`}>Email address</label>
                <div>
                  <input
                    id={`email-${selectedUnit.id}`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                  <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send brochures"}
                  </button>
                </div>
              </brochureFetcher.Form>
            ) : (
              <span className="brochure-note">
                Select a grayed available block or final-floor concept to request
                brochures by email.
              </span>
            )}
            {brochureFetcher.data ? (
              <span
                className={`brochure-message ${
                  brochureFetcher.data.ok ? "is-success" : "is-error"
                }`}
                role="status"
              >
                {brochureFetcher.data.message}
              </span>
            ) : null}
          </div>
        </aside>
      </div>

      <div className="map-legend">
        <span className="legend-open">Existing shop</span>
        <span className="legend-available">Available for lease</span>
        <span className="legend-concept">Turf / indoor garden concept</span>
        <p>Representative visualization. Suite sizes are demo planning values.</p>
      </div>
    </section>
  );
}
