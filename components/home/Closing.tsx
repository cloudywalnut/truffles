import { homeText, questions } from "@/content/home";
import { company } from "@/content/site";
import { WhatsAppLink } from "../ui/WhatsAppLink";

export function Closing() {
  return (
    <section className="band">
      <div className="wrap closing">
        <div>
          <h2>{homeText.questions}</h2>
          <dl>
            {questions.map(({ question, answer }) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="dark">
          <h2>{homeText.contact.title}</h2>
          <p>{homeText.contact.text}</p>
          <WhatsAppLink>Message us on WhatsApp</WhatsAppLink>
          <p>
            Or call <a href={company.phone.link}>{company.phone.display}</a>
          </p>
        </aside>
      </div>
    </section>
  );
}
