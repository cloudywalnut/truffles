import { homeText, processProject, steps } from "@/content/home";
import { getProject } from "@/content/projects";
import { Comparison } from "../work/Comparison";

export function Process() {
  const { comparison } = getProject(processProject);
  return (
    <section className="band dark brown" id="process">
      <div className="wrap">
        <div className="process">
          <div>
            <h2>{homeText.process.title}</h2>
            <p>{homeText.process.text}</p>
          </div>
          {comparison && <Comparison comparison={comparison} />}
        </div>
        <div className="dots" aria-hidden="true" />
        <ol className="steps">
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <h3>
                {i + 1}. {title}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
