"use client";

import { useState } from "react";

const plans = [
  {
    name: "Essencial",
    price: "29,90",
    eyebrow: "Para quem pode esperar",
    delivery: "até 5 dias",
    features: ["Música personalizada", "Letra exclusiva", "Download em MP3"],
    cta: "Quero este plano",
  },
  {
    name: "Emoção",
    price: "67",
    eyebrow: "Para surpreender logo",
    delivery: "até 24 horas",
    popular: true,
    features: [
      "Tudo do Plano Essencial",
      "Prioridade na produção",
      "Duas versões da música",
      "Página exclusiva para compartilhar",
      "Atendimento prioritário",
    ],
    cta: "Quero surpreender em 24h",
  },
  {
    name: "Inesquecível",
    price: "97",
    eyebrow: "A experiência completa",
    delivery: "até 3 horas",
    features: [
      "Tudo do Plano Emoção",
      "PDF premium da letra",
      "Revisões previstas no plano",
      "Atendimento prioritário",
      "Experiência completa para presentear",
    ],
    cta: "Quero a melhor experiência",
  },
];

const ingredients = [
  ["♡", "O nome de vocês"],
  ["✎", "A história que compartilharam"],
  ["✦", "Os momentos mais marcantes"],
  ["◌", "As emoções que você descreveu"],
  ["◉", "A voz escolhida"],
  ["♪", "O estilo musical selecionado"],
  ["✉", "A sua mensagem especial"],
];

const steps = [
  ["01", "A gente recebe", "Todas as respostas do seu quiz chegam para nossa equipe."],
  ["02", "Sua história vira letra", "Transformamos cada detalhe em versos que só poderiam ser de vocês."],
  ["03", "A música ganha vida", "Produzimos no estilo e na voz que você escolheu."],
  ["04", "Revisamos com carinho", "Tudo passa por uma última revisão de qualidade."],
  ["05", "Você recebe", "A sua música chega pronta dentro do prazo escolhido."],
];

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState("Emoção");

  function choosePlan(name: string) {
    setSelectedPlan(name);
    document.getElementById("finalizar")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="status-pill"><span /> Sua história já está em nossas mãos</div>
          <p className="kicker">Um presente que ninguém mais poderia dar</p>
          <h1>Transforme a história de vocês em uma <em>música exclusiva</em>, criada para emocionar desde o primeiro verso.</h1>
          <p className="hero-text">
            Cada detalhe que você compartilhou vai se transformar em uma canção única — feita para arrepiar, emocionar e ser ouvida para sempre.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#exemplo">Ouvir música de exemplo <span>▶</span></a>
            <a className="text-link" href="#imagine"><span className="play">▶</span> Imagine esse momento</a>
          </div>
          <div className="trust-row">
            <div className="avatars" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>+</span></div>
            <div><strong>★★★★★</strong><small>Histórias reais. Emoções inesquecíveis.</small></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Uma lembrança de amor transformada em música">
          <div className="vinyl vinyl-one" />
          <div className="vinyl vinyl-two" />
          <div className="album-card">
            <div className="album-shine" />
            <span className="album-label">NOSSA HISTÓRIA EM MÚSICA</span>
            <div className="cover-heart">♥</div>
            <h2>Uma canção<br /><i>só de vocês</i></h2>
            <div className="waveform"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
            <p>FEITA COM CADA DETALHE DA SUA HISTÓRIA</p>
          </div>
          <div className="floating-note">♫</div>
          <div className="floating-card"><span>♡</span><div><b>Criada do zero</b><small>Exclusiva para vocês</small></div></div>
        </div>
      </section>

      <section className="audio-example section-pad" id="exemplo">
        <div className="audio-disc" aria-hidden="true"><span>♪</span></div>
        <div className="audio-content">
          <p className="kicker">Uma história real transformada em canção</p>
          <h2>História de Luara e Gabriel</h2>
          <p>Este é um exemplo de como lembranças, detalhes e sentimentos podem ganhar vida em uma música criada especialmente para contar uma história.</p>
          <audio controls preload="metadata" aria-label="Ouvir a história de Luara e Gabriel">
            <source src="/o-cafe-que-tudo-mudou.mp3" type="audio/mpeg" />
            Seu navegador não consegue reproduzir este áudio.
          </audio>
        </div>
      </section>

      <section className="audio-example audio-example-alt section-pad">
        <div className="audio-disc" aria-hidden="true"><span>♫</span></div>
        <div className="audio-content">
          <p className="kicker">Mais uma história transformada em canção</p>
          <h2>História de Jéssica e Matheus</h2>
          <p>Uma música exclusiva criada a partir dos momentos, sentimentos e detalhes que tornaram essa história única.</p>
          <audio controls preload="metadata" aria-label="Ouvir a história de Jéssica e Matheus">
            <source src="/escolheria-voce-de-novo.mp3" type="audio/mpeg" />
            Seu navegador não consegue reproduzir este áudio.
          </audio>
        </div>
      </section>

      <section className="already-done">
        <p>Enquanto você chegou até aqui...</p>
        <div className="done-grid">
          <div><span>✓</span><b>A história foi analisada</b></div>
          <div><span>✓</span><b>Os momentos especiais foram identificados</b></div>
          <div><span>✓</span><b>As emoções já fazem parte da criação</b></div>
        </div>
      </section>

      <section className="ingredients-section section-pad">
        <div className="section-intro">
          <p className="kicker">Feita de detalhes que só vocês conhecem</p>
          <h2>Tudo o que torna essa história <em>única</em></h2>
          <p>A gente não cria uma música qualquer. A gente costura lembranças, palavras e sentimentos em uma canção que tem a identidade de vocês.</p>
        </div>
        <div className="ingredients-grid">
          {ingredients.map(([icon, text]) => <div className="ingredient" key={text}><span>{icon}</span><p>{text}</p></div>)}
        </div>
      </section>

      <section className="imagine section-pad" id="imagine">
        <div className="imagine-number">01:47</div>
        <div className="imagine-copy">
          <p className="kicker light">Feche os olhos por um instante</p>
          <h2>Imagine quando ela perceber que a música conta <em>a história de vocês.</em></h2>
          <div className="story-lines">
            <p>A pessoa recebe o seu presente. Coloca os fones. A música começa.</p>
            <p>Nos primeiros versos, uma lembrança. Depois outra. Cada palavra encontra um momento que só vocês viveram.</p>
            <p>E antes mesmo da música terminar, a emoção toma conta.</p>
          </div>
          <blockquote>Você não estará entregando apenas uma música. Estará entregando uma lembrança que poderá ser ouvida para sempre.</blockquote>
        </div>
        <div className="sound-orbit"><span>♪</span><i/><i/><i/></div>
      </section>

      <section className="testimonials section-pad">
        <div className="section-intro centered">
          <p className="kicker">Palavras de quem já viveu esse momento</p>
          <h2>Quando a história toca, <em>o coração responde</em></h2>
        </div>
        <div className="quotes-grid">
          <blockquote className="quote featured"><span className="stars">★★★★★</span><p>“Nunca imaginei que uma música pudesse representar nossa história de forma tão perfeita.”</p><footer><b>Mariana R.</b><small>Presente de aniversário de namoro</small></footer></blockquote>
          <blockquote className="quote"><span className="stars">★★★★★</span><p>“Foi o presente mais emocionante que já consegui dar.”</p><footer><b>Lucas F.</b><small>Surpresa para a esposa</small></footer></blockquote>
          <blockquote className="quote"><span className="stars">★★★★★</span><p>“A reação foi muito além do que eu imaginava.”</p><footer><b>Ana C.</b><small>Presente de casamento</small></footer></blockquote>
        </div>
      </section>

      <section className="pricing section-pad" id="planos">
        <div className="section-intro centered">
          <p className="kicker">Agora só falta escolher</p>
          <h2>Como você quer receber <em>sua música?</em></h2>
          <p>Todos os planos entregam uma música criada exclusivamente a partir da história de vocês.</p>
        </div>
        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan ${plan.popular ? "popular" : ""}`} key={plan.name}>
              {plan.popular && <div className="popular-tag">★ MAIS ESCOLHIDO</div>}
              <p className="plan-eyebrow">{plan.eyebrow}</p>
              <h3>Plano {plan.name}</h3>
              <div className="price"><sup>R$</sup><strong>{plan.price}</strong><small>pagamento único</small></div>
              <div className="delivery"><span>⚡</span><div><small>Entrega</small><b>{plan.delivery}</b></div></div>
              <ul>{plan.features.map(feature => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              <button className="button plan-button" onClick={() => choosePlan(plan.name)}>{plan.cta} <span>→</span></button>
              <small className="secure">⌾ Compra segura • Música exclusiva</small>
            </article>
          ))}
        </div>
      </section>

      <section className="process section-pad" id="como-funciona">
        <div className="section-intro">
          <p className="kicker">Depois da compra</p>
          <h2>Da sua história<br />até os seus <em>fones</em></h2>
          <p>Você já fez a parte mais importante: contou o que torna essa relação especial. Agora, deixa o resto com a gente.</p>
        </div>
        <div className="timeline">
          {steps.map(([number, title, text]) => <div className="timeline-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
        </div>
      </section>

      <section className="originality section-pad">
        <div className="seal">♡<span>100%</span><small>EXCLUSIVA</small></div>
        <div><p className="kicker light">Feito do zero. Feito para vocês.</p><h2>Impossível existir<br />outra música igual.</h2></div>
        <p>Cada verso nasce das informações que você compartilhou. Nenhuma fórmula pronta, nenhum texto genérico — apenas a história de vocês transformada em música.</p>
      </section>

      <section className="final-cta section-pad" id="finalizar">
        <div className="music-line">♪ <i/> ♫ <i/> ♪</div>
        <p className="kicker">Sua música personalizada vai ficar pronta</p>
        <h2>Uma história como a de vocês<br />merece ser <em>ouvida para sempre.</em></h2>
        <p>Você escolheu o <strong>Plano {selectedPlan}</strong>. Clique abaixo para seguir para a finalização do seu presente.</p>
        <a className="button primary large" href="#planos">Finalizar meu pedido <span>→</span></a>
        <small>♡ Feito com carinho para emocionar alguém especial</small>
      </section>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark">♪</span><span>Nossa Canção</span></a>
        <p>Histórias reais transformadas em músicas inesquecíveis.</p>
        <p>© 2026 Nossa Canção</p>
      </footer>
    </main>
  );
}
