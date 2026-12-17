
import { Settings2 } from "lucide-react";

function GenerationSettings({ settings, setSettings }) {
  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  return (
    <section className="settings-section">
      <div className="section-heading">
        <div>
          <h2>Generation settings</h2>
          <p>Adjust the output and model behavior.</p>
        </div>

        <span className="section-icon">
          <Settings2 size={18} />
        </span>
      </div>

      <div className="settings-grid">
        <div className="input-group">
          <label htmlFor="resolution">Resolution</label>

          <select
            id="resolution"
            value={`${settings.width}x${settings.height}`}
            onChange={(event) => {
              const [width, height] = event.target.value
                .split("x")
                .map(Number);

              updateSetting("width", width);
              updateSetting("height", height);
            }}
          >
            <option value="512x512">Square · 512 × 512</option>
            <option value="512x768">Portrait · 512 × 768</option>
            <option value="768x512">Landscape · 768 × 512</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="steps">
            Inference steps <strong>{settings.steps}</strong>
          </label>

          <input
            id="steps"
            type="range"
            min="5"
            max="50"
            step="1"
            value={settings.steps}
            onChange={(event) =>
              updateSetting("steps", Number(event.target.value))
            }
          />
          <div className="range-labels">
            <span>5</span>
            <span>50</span>
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="guidance">
            Guidance scale <strong>{settings.guidanceScale}</strong>
          </label>

          <input
            id="guidance"
            type="range"
            min="1"
            max="15"
            step="0.5"
            value={settings.guidanceScale}
            onChange={(event) =>
              updateSetting("guidanceScale", Number(event.target.value))
            }
          />
          <div className="range-labels">
            <span>1</span>
            <span>15</span>
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="seed">Seed <span>(Optional)</span></label>

          <input
            id="seed"
            type="number"
            min="0"
            max="2147483647"
            placeholder="Random seed"
            value={settings.seed}
            onChange={(event) =>
              updateSetting("seed", event.target.value)
            }
          />
        </div>
      </div>

      <p className="settings-note">
        Higher inference steps may improve detail but increase generation time.
        Large resolutions require more GPU memory.
      </p>
    </section>
  );
}

export default GenerationSettings;
