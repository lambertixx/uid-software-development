import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { BASE_OPEN_GRAPH, CNPJ, CONTACT, LEGAL_NAME } from "@/lib/site";
import styles from "./privacidade.module.css";

const title = "Política de Privacidade";
const UPDATED_AT = "29 de dezembro de 2026";
const description =
  "Política de Privacidade da UID Software Development: como tratamos as informações de quem usa nossos sites, apps e jogos.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...BASE_OPEN_GRAPH, title: `${title} · UID Software Development`, description },
};

export default function PrivacidadePage() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />

      <article className={`container ${styles.article}`} aria-labelledby="privacidade-titulo">
        <header className={styles.header}>
          <Reveal y={16}>
            <p className={styles.eyebrow}>
              <span className={styles.index}>(documento)</span>
              <span className={styles.line} aria-hidden="true" />
              Legal
            </p>
          </Reveal>

          <h1 id="privacidade-titulo" className={styles.title}>
            <SplitText text={title} by="words" delay={0.1} stagger={0.1} />
          </h1>
        </header>

        <Reveal delay={0.35}>
          <div className={styles.prose}>
            <p className={styles.updated}>Última atualização: {UPDATED_AT}</p>

            <p>
              Esta Política de Privacidade explica como a {LEGAL_NAME} (“UID”,
              “nós”), inscrita no CNPJ {CNPJ}, trata as informações de quem usa
              este site e os apps e jogos que publicamos na web e em lojas de
              aplicativos.
              Ela segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 —
              LGPD).
            </p>

            <h2>1. Resumo</h2>
            <ul>
              <li>Nossos apps e jogos não têm cadastro nem login.</li>
              <li>
                Não pedimos nome, e-mail, telefone, localização, contatos, fotos
                ou qualquer outro dado pessoal para você usar ou jogar.
              </li>
              <li>
                O progresso e as preferências ficam salvos no seu aparelho. Nós
                não recebemos nem acessamos esses dados.
              </li>
              <li>Não vendemos dados pessoais.</li>
            </ul>

            <h2>2. Informações que tratamos</h2>
            <p>
              <strong>Dados salvos no seu aparelho.</strong> Progresso de jogo,
              configurações e o conteúdo que você mesmo cadastra em um app ficam
              no armazenamento local do seu navegador ou do seu aparelho. Essas
              informações não são enviadas para os nossos servidores. Nos jogos
              para Android, se o backup do sistema estiver ligado, o Android pode
              guardar uma cópia desses dados na sua conta Google, para
              restaurá-los em outro aparelho ou ao reinstalar o jogo. Essa cópia
              segue as regras do Google, e nós não temos acesso a ela.
            </p>
            <p>
              <strong>Dados técnicos de acesso.</strong> Este site e nossos apps
              web são hospedados na Vercel. Como em qualquer site, o serviço de
              hospedagem pode registrar automaticamente dados técnicos — como
              endereço IP, tipo de navegador e data e hora do acesso — para
              manter o serviço funcionando e seguro.
            </p>
            <p>
              <strong>Mensagens que você nos envia.</strong> Se você escrever
              para o nosso e-mail, usamos seu endereço e o conteúdo da mensagem
              apenas para responder.
            </p>
            <p>
              <strong>Dados técnicos da cobrança do Google Play.</strong> Nos
              jogos para Android com compras, a biblioteca de cobrança do Google
              pode enviar ao Google dados técnicos sobre o aparelho (como modelo,
              versão do Android, idioma, país, operadora e tipo de rede) e sobre
              o funcionamento das compras. Nós não recebemos esses dados. O
              Google os trata conforme a política de privacidade dele.
            </p>

            <h2>3. Compras dentro dos jogos</h2>
            <p>
              Alguns jogos podem oferecer compras opcionais. Quando isso
              acontecer, o pagamento será processado inteiramente pela loja onde
              o jogo é distribuído (Google Play ou Steam). Não recebemos nem armazenamos dados de cartão ou de
              pagamento; recebemos apenas a confirmação de que a compra foi
              feita, para liberar o item no jogo. No Kitty Koffee, uma compra
              única opcional libera o restante da história. O jogo consulta o
              Google Play para confirmar ou restaurar essa compra.
            </p>

            <h2>4. Anúncios e medição de uso</h2>
            <p>
              Hoje nossos apps e jogos não exibem anúncios. Se algum deles passar
              a exibir anúncios ou a usar ferramentas de medição de uso de
              terceiros, esta política será atualizada antes, indicando quais
              dados são tratados e por quem, e isso também será informado na
              seção “Segurança dos dados” da página do app na Google Play.
            </p>

            <h2>5. Compartilhamento</h2>
            <p>
              Não vendemos nem alugamos dados pessoais. O tratamento por
              terceiros se limita aos serviços necessários para os produtos
              funcionarem — hospedagem (Vercel), distribuição e pagamentos
              (Google Play e Steam) e dados técnicos da cobrança, enviados ao
              Google pela biblioteca de pagamentos — ou ao cumprimento de
              obrigação legal.
            </p>

            <h2>6. Crianças</h2>
            <p>
              Nossos apps e jogos não são direcionados a crianças menores de 13
              anos e não coletamos conscientemente dados pessoais de crianças.
            </p>
            <p>
              No Brasil, a Play Store pode informar ao jogo a faixa etária do
              jogador. O jogo usa essa informação só no aparelho, enquanto está
              aberto, e não a guarda nem a envia.
            </p>

            <h2>7. Guarda e exclusão</h2>
            <p>
              Você pode apagar os dados dos apps a qualquer momento limpando os
              dados do app ou do site. Desinstalar o app também apaga os dados do
              aparelho, mas uma cópia pode continuar no backup da sua conta
              Google. Para apagá-la, use as configurações de backup da sua conta
              Google. Mensagens de e-mail são mantidas apenas pelo tempo
              necessário para o atendimento.
            </p>

            <h2>8. Seus direitos</h2>
            <p>
              A LGPD garante a você, entre outros, os direitos de confirmar se
              tratamos seus dados, acessá-los, corrigi-los e pedir a exclusão.
              Para exercer qualquer um deles, escreva para o e-mail abaixo.
            </p>

            <h2>9. Mudanças nesta política</h2>
            <p>
              Podemos atualizar esta política quando nossos produtos mudarem. A
              versão vigente fica sempre nesta página, com a data da última
              atualização no topo.
            </p>

            <h2>10. Contato</h2>
            <p>
              Dúvidas ou pedidos sobre privacidade e proteção de dados:{" "}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
            </p>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
