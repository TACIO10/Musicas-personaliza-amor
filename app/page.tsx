const plans = [
  {
    name: "Essencial", price: "29,90", installments: "5", installmentValue: "6,63",
    checkout: "https://lastlink.com/p/C29D814DC/checkout-payment/", event: "checkout-plano-essencial-29-90", eventTitle: "Clique no Plano Essencial — R$ 29,90", eyebrow: "Para quem pode esperar", delivery: "ATÉ 5 DIAS",
    features: ["Música criada com a história de vocês", "Letra 100% exclusiva e personalizada", "Nome e momentos especiais na canção", "Arquivo em MP3 para ouvir e guardar"], cta: "ESCOLHER PLANO ESSENCIAL",
  },
  {
    name: "Emoção", price: "67,00", installments: "12", installmentValue: "6,80",
    checkout: "https://lastlink.com/p/C9DED944A/checkout-payment/", event: "checkout-plano-emocao-67", eventTitle: "Clique no Plano Emoção — R$ 67,00", eyebrow: "Para surpreender logo", delivery: "ATÉ 24 HORAS", popular: true,
    features: ["Todos os benefícios do Plano Essencial", "Produção prioritária da sua música", "Duas versões para você escolher", "Página exclusiva para compartilhar o presente", "Atendimento prioritário durante a criação"], cta: "QUERO SURPREENDER EM 24H",
  },
  {
    name: "Inesquecível", price: "97,00", installments: "12", installmentValue: "9,84",
    checkout: "https://lastlink.com/p/C55162329/checkout-payment/", event: "checkout-plano-inesquecivel-97", eventTitle: "Clique no Plano Inesquecível — R$ 97,00", eyebrow: "A experiência completa", delivery: "ATÉ 3 HORAS",
    features: ["Todos os benefícios do Plano Emoção", "Produção com prioridade máxima", "PDF premium com a letra da música", "Revisões previstas para ajustar os detalhes", "Atendimento prioritário do início à entrega", "Experiência completa, pronta para presentear"], cta: "QUERO A MELHOR EXPERIÊNCIA",
  },
];

const displayedPlans = [plans[0], plans[1], plans[2]];

const faqs = [
  ["A música é realmente personalizada?", "Sim. Cada música é criada com as informações compartilhadas no quiz: nomes, história, momentos especiais, emoções, mensagem e estilo musical."],
  ["Posso criar uma música para qualquer pessoa?", "Sim. Pode ser para marido, esposa, namorado(a), noivo(a) ou qualquer pessoa especial, em diferentes ocasiões."],
  ["Preciso saber escrever uma música?", "Não. Você conta a história e nossa equipe transforma os detalhes em uma música personalizada."],
  ["E se eu não souber exatamente o que colocar?", "Sem problema. As respostas do quiz nos ajudam a entender a história e, se necessário, nossa equipe poderá entrar em contato."],
  ["Posso escolher o estilo musical e a voz?", "Sim. Durante a personalização, você informa o estilo e a voz desejados."],
  ["Posso incluir nomes, datas e lugares na letra?", "Sim. Nomes, apelidos, datas, viagens, primeiro encontro e outras lembranças tornam a música ainda mais especial."],
  ["Quanto tempo demora para ficar pronta?", "O prazo depende do plano escolhido: até 5 dias, 24 horas ou 3 horas."],
  ["Preciso da música com urgência. É possível?", "Sim. Escolha um dos planos com produção prioritária disponíveis nesta página."],
  ["Como vou receber minha música?", "A música finalizada e revisada será enviada em formato digital dentro do prazo do plano adquirido."],
  ["Consigo ouvir a música pelo celular?", "Sim. Você receberá um arquivo digital compatível com celulares e outros dispositivos."],
  ["E se algum detalhe precisar ser alterado?", "As possibilidades de alteração ou revisão dependem do plano adquirido."],
  ["Minha música pode ficar igual à de outra pessoa?", "Não. Cada criação parte da combinação única de detalhes, momentos e emoções compartilhados por você."],
  ["Minhas informações ficam seguras?", "Os dados do pedido são utilizados para viabilizar a criação e entrega da música, conforme os termos e a política de privacidade do serviço."],
  ["O pagamento é único ou mensal?", "É uma compra única referente ao plano selecionado. Não existe cobrança mensal."],
  ["O pagamento é seguro?", "O pagamento é realizado pela plataforma de checkout, seguindo os recursos de segurança disponibilizados por ela."],
  ["Vou ter suporte depois da compra?", "Sim. Após a confirmação, você terá um canal de contato para questões sobre produção e entrega."],
  ["E se eu não souber se a pessoa vai gostar?", "A música nasce das lembranças e sentimentos de vocês, para que a pessoa se reconheça dentro do presente."],
];

export default function Home() {
  return (
    <main>
      <section className="plans-section" id="planos">
        <div className="plans-heading">
          <span className="heart">♥</span>
          <p>Falta só escolher como você quer receber</p>
          <h1>Escolha o plano da sua <em>música personalizada</em></h1>
          <small>Pagamento único • Produção exclusiva • Compra segura</small>
        </div>

        <div className="plans-grid">
          {displayedPlans.map((plan) => (
            <article className={`plan ${plan.popular ? "popular" : ""}`} key={plan.name}>
              {plan.popular && <div className="popular-tag">★ MAIS ESCOLHIDO</div>}
              <p className="plan-eyebrow">{plan.eyebrow}</p>
              <h2>Plano {plan.name}</h2>
              <div className="price">
                <div className="installment"><span>{plan.installments}x de</span><strong><small>R$</small>{plan.installmentValue}</strong></div>
                <p>ou <b>R$ {plan.price}</b> à vista</p>
              </div>
              <div className="delivery"><span>⚡</span><div><small>SUA MÚSICA FICA PRONTA EM</small><b>{plan.delivery}</b></div></div>
              <p className="benefits-title">Tudo o que você recebe:</p>
              <ul>{plan.features.map((feature) => <li key={feature}><span>✓</span><b>{feature}</b></li>)}</ul>
              <a
                className="checkout-button"
                href={plan.checkout}
                target="_blank"
                rel="noopener noreferrer"
                data-goatcounter-click={plan.event}
                data-goatcounter-title={plan.eventTitle}
                data-goatcounter-no-session="1"
              >{plan.cta}<span>→</span></a>
              <small className="secure">🔒 Pagamento seguro</small>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonials" aria-labelledby="depoimentos">
        <div className="section-heading">
          <p>Histórias reais</p>
          <h2 id="depoimentos">Veja quem já viveu <em>essa emoção</em></h2>
          <span>Mensagens de clientes depois de presentearem alguém especial com uma música personalizada.</span>
        </div>
        <p className="swipe-hint" aria-hidden="true">Arraste para o lado para ver mais <span>→</span></p>
        <div className="testimonials-track">
          <figure className="testimonial-card">
            <img src="depoimentos/depoimento-camila.png" alt="Depoimento de Camila sobre sua música personalizada" loading="lazy" />
            <figcaption>“Ficou muito mais linda do que eu imaginava.”</figcaption>
          </figure>
          <figure className="testimonial-card">
            <img src="depoimentos/depoimento-juliana.png" alt="Depoimento de Juliana sobre a música tocada em seu casamento" loading="lazy" />
            <figcaption>“Foi o momento mais especial do casamento.”</figcaption>
          </figure>
          <figure className="testimonial-card">
            <img src="depoimentos/depoimento-sabrina.png" alt="Depoimento de Sabrina sobre a reação ao receber a música" loading="lazy" />
            <figcaption>“Foi o presente mais emocionante que já dei.”</figcaption>
          </figure>
        </div>
      </section>

      <section className="guarantee">
        <div className="guarantee-seal"><b>30</b><span>DIAS</span></div>
        <div>
          <p>Compra sem risco</p>
          <h2>Garantia de satisfação de <em>30 dias</em></h2>
          <span>Você tem 30 dias de garantia para comprar com mais tranquilidade, conforme os termos aplicáveis ao serviço.</span>
        </div>
      </section>

      <section className="delivery-process" aria-labelledby="como-receber">
        <div className="section-heading">
          <p>Depois da compra</p>
          <h2 id="como-receber">Como você vai receber <em>sua música</em></h2>
          <span>Do primeiro contato até a entrega, acompanhamos cada detalhe para que a música conte a história de vocês.</span>
        </div>
        <div className="process-steps">
          <article>
            <b>01</b>
            <h3>Compra confirmada</h3>
            <p>Assim que o pagamento for confirmado, nosso time entrará em contato com você.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Confirmamos os detalhes</h3>
            <p>Vamos revisar as informações enviadas na avaliação anterior e perguntar se você deseja acrescentar mais algum detalhe especial.</p>
          </article>
          <article>
            <b>03</b>
            <h3>Criamos sua música</h3>
            <p>Com tudo confirmado, começamos o processo de criação da sua música personalizada.</p>
          </article>
          <article>
            <b>04</b>
            <h3>Entrega direta para você</h3>
            <p>Quando estiver pronta, sua música será enviada diretamente pelo WhatsApp ou pelo e-mail.</p>
          </article>
        </div>
      </section>

      <section className="faq" id="perguntas-frequentes">
        <div className="section-heading">
          <p>Tire suas dúvidas</p>
          <h2>Perguntas <em>frequentes</em></h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details className="faq-item" key={question} open={index === 0}>
              <summary><span>{question}</span><i aria-hidden="true">+</i></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
