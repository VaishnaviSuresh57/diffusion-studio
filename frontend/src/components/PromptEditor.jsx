
import { Sparkles } from "lucide-react";

function PromptEditor({
  prompt,
  setPrompt,
  negativePrompt,
  setNegativePrompt,
}) {
  return (
    <section className="prompt-section">
      <div className="section-heading">
        <div>
          <h2>Describe your image</h2>
          <p>Write a prompt to bring your idea to life.</p>
        </div>

        <span className="section-icon">
          <Sparkles size={18} />
        </span>
      </div>

      <div className="input-group">
        <label htmlFor="image-prompt">Prompt</label>

        <textarea
          id="image-prompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Describe the image you want to create..."
          rows={5}
          maxLength={1000}
        />

        <div className="input-footer">
          <span>Be descriptive for better results.</span>
          <span>{prompt.length}/1000</span>
        </div>
      </div>

      <div className="input-group negative-prompt-group">
        <label htmlFor="negative-prompt">
          Negative prompt <span>(Optional)</span>
        </label>

        <textarea
          id="negative-prompt"
          value={negativePrompt}
          onChange={(event) => setNegativePrompt(event.target.value)}
          placeholder="Elements you want to avoid, e.g. blurry, distorted..."
          rows={3}
          maxLength={500}
        />

        <div className="input-footer">
          <span>Specify what should not appear.</span>
          <span>{negativePrompt.length}/500</span>
        </div>
      </div>
    </section>
  );
}

export default PromptEditor;
