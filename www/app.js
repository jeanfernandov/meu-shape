"use strict";
/* Meu Shape — app standalone (Capacitor/Android). Dados em localStorage. */

const EX = (id, name, sets, reps, equipment, steps) => ({ id, name, sets, reps, equipment, steps });

const DEFAULT_PLANS = {
  superiorA: { id: "superiorA", name: "Superior A", muscles: "Peito, costas, ombros e braços", duration: "60–75 min", exercises: [
    EX("supino-reto","Supino reto",3,"6–10","Banco reto com barra (suporte de supino)",["Deite no banco com os pés firmes no chão e segure a barra um pouco mais aberta que os ombros.","Desça a barra controlada até perto do peito, cotovelos a cerca de 45°.","Empurre a barra para cima até quase estender os braços e repita."]),
    EX("remada-apoio-peito","Remada com apoio no peito",3,"8–12","Banco inclinado ou máquina de remada com apoio de peito",["Apoie o peito no banco e segure os halteres/barra com os braços estendidos.","Puxe levando os cotovelos para trás, apertando as costas.","Desça devagar até estender os braços e repita."]),
    EX("supino-inclinado-halteres","Supino inclinado com halteres",3,"8–12","Banco inclinado (30–45°) e um par de halteres",["Deite no banco inclinado com um halter em cada mão na altura do peito.","Empurre os halteres para cima até quase se tocarem.","Desça controlado até a altura do peito e repita."]),
    EX("puxada-alta-polia","Puxada alta na polia",3,"8–12","Polia alta com barra larga (máquina de puxada)",["Sente-se, trave as coxas no apoio e segure a barra bem aberta.","Puxe a barra até a altura do queixo/peito, cotovelos para baixo.","Suba devagar até estender os braços e repita."]),
    EX("elevacao-lateral","Elevação lateral",3,"12–20","Um par de halteres leves",["Em pé, halteres ao lado do corpo, cotovelos levemente dobrados.","Eleve os braços para os lados até a altura dos ombros.","Desça devagar, sem balançar o tronco, e repita."]),
    EX("triceps-polia","Tríceps na polia",2,"10–15","Polia alta com corda ou barra reta",["Segure a corda/barra com os cotovelos colados ao corpo.","Estenda os braços para baixo até travar levemente.","Volte devagar até o antebraço passar de 90° e repita."]),
    EX("rosca-direta","Rosca direta",2,"10–15","Barra reta ou barra W",["Em pé, segure a barra na largura dos ombros, palmas para cima.","Flexione os cotovelos levando a barra até a altura do peito.","Desça devagar até estender os braços e repita."])
  ]},
  inferiorA: { id: "inferiorA", name: "Inferior A", muscles: "Quadríceps, posteriores, glúteos e panturrilhas", duration: "60–75 min", exercises: [
    EX("agachamento-livre","Agachamento livre",3,"6–10","Gaiola/suporte de agachamento com barra",["Barra apoiada nas costas, pés na largura dos ombros.","Desça flexionando quadril e joelhos, tronco firme, até onde conseguir com boa forma.","Empurre o chão e suba até ficar em pé; repita."]),
    EX("leg-press-45","Leg press 45°",3,"8–12","Máquina leg press 45° (plataforma inclinada)",["Sente-se e apoie os pés na plataforma na largura dos ombros.","Destrave e desça a plataforma flexionando os joelhos sem tirar o quadril do banco.","Empurre a plataforma até quase estender as pernas e repita."]),
    EX("cadeira-extensora","Cadeira extensora",3,"10–15","Cadeira extensora — a cadeira com rolo acolchoado na frente das canelas",["Sente-se e ajuste o rolo logo acima dos pés.","Estenda as pernas até quase travar os joelhos.","Desça devagar sem deixar o peso bater e repita."]),
    EX("mesa-flexora","Mesa flexora",3,"8–12","Mesa flexora — aparelho de deitar de bruços com rolo atrás das pernas",["Deite de bruços e encaixe o rolo atrás dos tornozelos.","Flexione os joelhos levando os calcanhares em direção ao glúteo.","Desça devagar até quase estender e repita."]),
    EX("stiff-halteres","Stiff com halteres",3,"8–12","Um par de halteres",["Em pé, halteres na frente das coxas, joelhos levemente dobrados.","Empurre o quadril para trás descendo os halteres rente às pernas, costas retas.","Volte apertando o glúteo até ficar em pé e repita."]),
    EX("elevacao-pelvica","Elevação pélvica",3,"8–12","Banco baixo e barra ou halter (hip thrust)",["Costas apoiadas no banco, pés firmes no chão, peso sobre o quadril.","Eleve o quadril até o tronco ficar alinhado com as coxas, apertando o glúteo.","Desça devagar e repita."]),
    EX("panturrilha-em-pe","Panturrilha em pé",4,"10–15","Máquina de panturrilha em pé ou degrau com halteres",["Apoie a ponta dos pés na borda, calcanhares livres.","Suba o máximo que conseguir na ponta dos pés.","Desça devagar alongando a panturrilha e repita."])
  ]},
  superiorB: { id: "superiorB", name: "Superior B", muscles: "Costas, peito, deltoides e braços", duration: "60–75 min", exercises: [
    EX("remada-baixa-polia","Remada baixa na polia",3,"8–12","Polia baixa com triângulo (remada sentada)",["Sente-se com os pés no apoio e segure o triângulo.","Puxe até a barriga levando os cotovelos para trás, peito aberto.","Estenda os braços devagar e repita."]),
    EX("crucifixo-maquina","Crucifixo na máquina",3,"10–15","Peck deck — máquina de crucifixo com almofadas/braços laterais",["Sente-se com as costas no encosto e antebraços/mãos nos apoios.","Feche os braços na frente do peito apertando o peitoral.","Abra devagar até alongar e repita."]),
    EX("desenvolvimento-halteres","Desenvolvimento com halteres",3,"8–12","Banco com encosto e um par de halteres",["Sentado, halteres na altura dos ombros, palmas para frente.","Empurre para cima até quase estender os braços.","Desça controlado até a altura das orelhas e repita."]),
    EX("encolhimento-halteres","Encolhimento com halteres",3,"12–20","Um par de halteres pesados",["Em pé, halteres ao lado do corpo, braços estendidos.","Encolha os ombros em direção às orelhas, sem dobrar os cotovelos.","Desça devagar e repita."]),
    EX("rosca-martelo","Rosca martelo",2,"10–15","Um par de halteres",["Em pé, halteres ao lado do corpo com as palmas viradas uma para a outra.","Flexione os cotovelos mantendo essa pegada neutra.","Desça devagar e repita."]),
    EX("triceps-testa","Tríceps testa",2,"10–15","Banco reto e barra W (ou halteres)",["Deite no banco segurando a barra acima do peito.","Flexione só os cotovelos, descendo a barra em direção à testa.","Estenda os braços de volta e repita."])
  ]},
  inferiorB: { id: "inferiorB", name: "Inferior B", muscles: "Pernas completas e abdômen", duration: "60–75 min", exercises: [
    EX("agachamento-bulgaro","Agachamento búlgaro",3,"8–12","Banco baixo e halteres (um pé apoiado atrás)",["Um pé no chão e o outro apoiado no banco atrás de você.","Desça flexionando o joelho da frente, tronco levemente inclinado.","Empurre o chão e suba; faça todas as repetições e troque a perna."]),
    EX("terra-romeno","Levantamento terra romeno",3,"6–10","Barra (no chão ou no suporte baixo)",["Segure a barra na frente das coxas, joelhos levemente dobrados.","Empurre o quadril para trás descendo a barra rente às pernas, costas retas.","Volte apertando o glúteo até ficar em pé e repita."]),
    EX("cadeira-flexora","Cadeira flexora",3,"10–15","Cadeira flexora sentada — rolo atrás das pernas, sentado",["Sente-se e ajuste o rolo atrás dos tornozelos, trava sobre as coxas.","Flexione os joelhos levando o rolo para baixo/atrás.","Volte devagar até quase estender e repita."]),
    EX("cadeira-abdutora","Cadeira abdutora",3,"12–20","Cadeira abdutora — aparelho de abrir as pernas sentado",["Sente-se com as almofadas na parte externa das coxas.","Abra as pernas o máximo que conseguir apertando o glúteo.","Feche devagar sem deixar o peso bater e repita."]),
    EX("panturrilha-sentado","Panturrilha sentado",4,"12–20","Máquina de panturrilha sentado (peso sobre os joelhos)",["Sente-se com a ponta dos pés na plataforma e o apoio sobre os joelhos.","Eleve os calcanhares o máximo que conseguir.","Desça devagar alongando e repita."]),
    EX("abdominal-polia","Abdominal na polia",3,"10–15","Polia alta com corda, ajoelhado de frente para a máquina",["Ajoelhe-se segurando a corda ao lado da cabeça.","Flexione o tronco levando os cotovelos em direção aos joelhos.","Volte devagar sem relaxar totalmente e repita."]),
    EX("prancha","Prancha",3,"40–60s","Colchonete (sem aparelho)",["Apoie antebraços e pontas dos pés no chão.","Mantenha o corpo reto, abdômen e glúteo contraídos.","Segure pelo tempo da série respirando normalmente."])
  ]}
};

/* CATALOGO-INICIO — catálogo amplo de exercícios para trocar/adicionar no editor.
   Formato de cada item: [nome, séries, repetições, aparelho, "passo 1|passo 2|passo 3"] */
const CATALOG_RAW = {
"Peito": [
["Supino reto",3,"6–10","Banco reto com barra (suporte de supino)","Deite no banco, pés firmes no chão, segure a barra um pouco mais aberta que os ombros.|Desça a barra controlada até perto do peito, cotovelos a cerca de 45°.|Empurre para cima até quase estender os braços."],
["Supino inclinado com barra",3,"8–12","Banco inclinado (30–45°) com barra","Deite no banco inclinado e segure a barra na largura dos ombros.|Desça até a parte alta do peito, controlado.|Empurre para cima até quase estender os braços."],
["Supino declinado com barra",3,"8–12","Banco declinado com barra","Prenda as pernas no apoio e deite no banco declinado.|Desça a barra até a parte baixa do peito.|Empurre para cima até quase estender os braços."],
["Supino reto com halteres",3,"8–12","Banco reto e um par de halteres","Deite com um halter em cada mão na altura do peito.|Empurre os halteres para cima até quase se tocarem.|Desça controlado até alongar o peito."],
["Supino inclinado com halteres",3,"8–12","Banco inclinado (30–45°) e um par de halteres","Deite no banco inclinado, halteres na altura do peito.|Empurre para cima até quase se tocarem.|Desça controlado e repita."],
["Supino declinado com halteres",3,"8–12","Banco declinado e um par de halteres","Deite no banco declinado com os halteres na altura do peito.|Empurre para cima até quase estender os braços.|Desça controlado e repita."],
["Supino com pegada neutra",3,"8–12","Banco reto e halteres (palmas viradas uma para a outra)","Deite segurando os halteres com as palmas viradas uma para a outra.|Empurre para cima mantendo os cotovelos perto do corpo.|Desça controlado até a altura do peito."],
["Crucifixo reto com halteres",3,"10–15","Banco reto e halteres leves","Deite com os halteres acima do peito, cotovelos levemente dobrados.|Abra os braços para os lados até alongar o peito.|Feche de volta como se abraçasse uma árvore."],
["Crucifixo inclinado com halteres",3,"10–15","Banco inclinado e halteres leves","Deite no banco inclinado, halteres acima do peito.|Abra os braços para os lados até alongar.|Feche apertando a parte alta do peito."],
["Crucifixo na máquina",3,"10–15","Peck deck — máquina de crucifixo com almofadas/braços laterais","Sente-se com as costas no encosto e mãos/antebraços nos apoios.|Feche os braços na frente do peito apertando o peitoral.|Abra devagar até alongar e repita."],
["Crossover na polia alta",3,"12–15","Polia alta dos dois lados (crossover)","Segure as alças altas, um pé à frente, tronco levemente inclinado.|Cruze as mãos na frente da barriga apertando o peito.|Volte devagar até alongar."],
["Crossover na polia baixa",3,"12–15","Polia baixa dos dois lados (crossover)","Segure as alças baixas ao lado do corpo.|Eleve e cruze as mãos na frente do peito.|Desça devagar até alongar."],
["Crucifixo unilateral na polia",3,"12–15","Polia na altura do ombro, uma alça","De lado para a polia, segure a alça com o braço aberto.|Feche o braço na frente do peito apertando.|Volte devagar; faça todas e troque o lado."],
["Press de peito na polia",3,"10–15","Polia dos dois lados na altura do peito","Segure as alças na altura do peito, um pé à frente.|Empurre as mãos para frente até quase estender.|Volte controlado até alongar."],
["Supino na máquina articulada",3,"8–12","Máquina de supino sentado (chest press)","Sente-se e ajuste o banco para as alças ficarem na altura do peito.|Empurre para frente até quase estender os braços.|Volte devagar sem deixar o peso bater."],
["Supino na máquina guiada (Smith)",3,"8–12","Máquina Smith com banco reto","Deite no banco sob a barra guiada, pegada na largura dos ombros.|Destrave e desça até perto do peito.|Empurre para cima e trave no final da série."],
["Flexão de braços",3,"10–20","Sem aparelho (chão)","Mãos no chão na largura dos ombros, corpo reto.|Desça até o peito quase tocar o chão.|Empurre o chão até estender os braços."],
["Flexão com pés elevados",3,"8–15","Banco baixo para apoiar os pés","Pés no banco, mãos no chão, corpo reto.|Desça controlado até perto do chão.|Empurre até estender os braços."],
["Mergulho nas paralelas (peito)",3,"8–12","Barras paralelas","Segure as barras e incline o tronco um pouco para frente.|Desça flexionando os cotovelos até alongar o peito.|Empurre para cima até quase estender."],
["Pullover com halter",3,"10–15","Banco reto e um halter","Deite e segure um halter com as duas mãos acima do peito.|Desça o halter para trás da cabeça alongando peito e costas.|Volte até acima do peito e repita."]
],
"Costas": [
["Barra fixa (pegada aberta)",3,"6–10","Barra fixa alta","Segure a barra bem aberta, palmas para frente.|Puxe o corpo até o queixo passar da barra.|Desça devagar até estender os braços."],
["Barra fixa supinada",3,"6–10","Barra fixa alta","Segure a barra na largura dos ombros, palmas viradas para você.|Puxe até o queixo passar da barra.|Desça controlado e repita."],
["Puxada alta na polia",3,"8–12","Polia alta com barra larga (máquina de puxada)","Sente-se, trave as coxas e segure a barra bem aberta.|Puxe até a altura do queixo/peito, cotovelos para baixo.|Suba devagar até estender os braços."],
["Puxada fechada com triângulo",3,"8–12","Polia alta com triângulo","Sente-se e segure o triângulo com as duas mãos.|Puxe até o peito apertando as costas.|Volte devagar até estender os braços."],
["Puxada supinada na polia",3,"8–12","Polia alta com barra reta","Segure a barra na largura dos ombros, palmas para você.|Puxe até a parte alta do peito.|Suba controlado e repita."],
["Puxada unilateral na polia",3,"10–12","Polia alta com uma alça","Ajoelhe-se ou sente-se de frente para a polia, segure a alça.|Puxe o cotovelo para baixo e para trás.|Volte devagar; faça todas e troque o lado."],
["Puxada na máquina articulada",3,"8–12","Máquina de puxada articulada (lat pulldown de alavanca)","Sente-se e segure as alças acima da cabeça.|Puxe os cotovelos para baixo apertando as costas.|Volte devagar até alongar."],
["Remada curvada com barra",3,"8–12","Barra livre","Incline o tronco a cerca de 45°, costas retas, barra nas mãos.|Puxe a barra até a barriga levando os cotovelos para trás.|Desça devagar até estender os braços."],
["Remada curvada supinada",3,"8–12","Barra livre (palmas para cima)","Tronco inclinado, segure a barra com as palmas para cima.|Puxe até a parte baixa da barriga.|Desça controlado e repita."],
["Remada cavalinho (T-bar)",3,"8–12","Barra T / cavalinho com apoio de peito ou livre","Incline o tronco e segure a alça do cavalinho.|Puxe até o peito/barriga apertando as costas.|Desça devagar até estender os braços."],
["Remada baixa na polia",3,"8–12","Polia baixa com triângulo (remada sentada)","Sente-se com os pés no apoio e segure o triângulo.|Puxe até a barriga, peito aberto, cotovelos para trás.|Estenda os braços devagar e repita."],
["Remada com corda na polia alta",3,"10–15","Polia alta com corda","Segure a corda e incline levemente o tronco.|Puxe a corda em direção ao rosto/peito abrindo os cotovelos.|Volte devagar até estender os braços."],
["Remada unilateral com halter",3,"8–12","Banco reto e um halter (remada serrote)","Um joelho e uma mão no banco, halter na outra mão.|Puxe o halter até a lateral da barriga.|Desça devagar; faça todas e troque o lado."],
["Remada Meadows",3,"8–12","Ponta de uma barra livre (cavalinho improvisado)","De lado para a ponta da barra, segure com uma mão, tronco inclinado.|Puxe o cotovelo para cima e para trás.|Desça devagar; troque o lado depois."],
["Remada com apoio no peito",3,"8–12","Banco inclinado ou máquina de remada com apoio de peito","Apoie o peito no banco, braços estendidos com halteres/barra.|Puxe levando os cotovelos para trás, apertando as costas.|Desça devagar e repita."],
["Remada na máquina articulada",3,"8–12","Máquina de remada sentado (alavanca)","Sente-se com o peito no apoio e segure as alças.|Puxe os cotovelos para trás apertando as costas.|Volte devagar até alongar."],
["Remada no Smith",3,"8–12","Máquina Smith","Tronco inclinado, segure a barra guiada na largura dos ombros.|Puxe até a barriga.|Desça controlado e repita."],
["Remada invertida",3,"10–15","Barra baixa fixa ou Smith baixo","Deite sob a barra, corpo reto, segure a barra.|Puxe o peito até a barra.|Desça devagar até estender os braços."],
["Levantamento terra",3,"5–8","Barra no chão","Pés sob a barra, costas retas, segure a barra fora das pernas.|Empurre o chão e fique em pé apertando o glúteo.|Desça empurrando o quadril para trás."],
["Pulldown com braços estendidos",3,"12–15","Polia alta com barra reta ou corda","Em pé, tronco levemente inclinado, braços estendidos na barra.|Desça a barra até as coxas sem dobrar os cotovelos.|Suba devagar até alongar as costas."],
["Hiperextensão lombar",3,"12–15","Banco romano / hiperextensão 45°","Quadril apoiado no banco, pés presos.|Desça o tronco controlado mantendo as costas retas.|Suba apertando glúteo e lombar até alinhar."],
["Remada sentado na máquina (pegada aberta)",3,"10–12","Máquina de remada com pegada aberta","Sente-se, peito no apoio, segure as alças abertas.|Puxe os cotovelos para trás na altura dos ombros.|Volte devagar até alongar."]
],
"Ombros": [
["Desenvolvimento com barra",3,"6–10","Barra livre ou suporte (em pé ou sentado)","Barra na altura dos ombros, pegada um pouco mais aberta.|Empurre para cima até quase estender os braços.|Desça controlado até a altura do queixo."],
["Desenvolvimento com halteres",3,"8–12","Banco com encosto e um par de halteres","Sentado, halteres na altura dos ombros, palmas para frente.|Empurre para cima até quase estender.|Desça até a altura das orelhas e repita."],
["Desenvolvimento Arnold",3,"8–12","Banco com encosto e halteres","Halteres na frente do rosto, palmas viradas para você.|Empurre girando as palmas para frente até o topo.|Volte girando ao contrário, controlado."],
["Desenvolvimento na máquina",3,"8–12","Máquina de desenvolvimento de ombros","Sente-se e segure as alças na altura dos ombros.|Empurre para cima até quase estender.|Desça devagar sem deixar o peso bater."],
["Desenvolvimento no Smith",3,"8–12","Máquina Smith com banco","Sentado sob a barra guiada, pegada na largura dos ombros.|Empurre para cima até quase estender.|Desça até a altura do queixo."],
["Desenvolvimento unilateral com halter",3,"8–12","Um halter (em pé ou sentado)","Halter na altura do ombro, tronco firme.|Empurre para cima até quase estender.|Desça devagar; faça todas e troque o lado."],
["Elevação lateral",3,"12–20","Um par de halteres leves","Em pé, halteres ao lado do corpo, cotovelos levemente dobrados.|Eleve os braços para os lados até a altura dos ombros.|Desça devagar, sem balançar o tronco."],
["Elevação lateral na polia",3,"12–15","Polia baixa com uma alça","De lado para a polia, segure a alça com a mão mais distante.|Eleve o braço para o lado até a altura do ombro.|Desça devagar; troque o lado depois."],
["Elevação lateral na máquina",3,"12–15","Máquina de elevação lateral","Sente-se com os braços nos apoios laterais.|Eleve os cotovelos até a altura dos ombros.|Desça devagar sem deixar o peso bater."],
["Elevação lateral inclinado",3,"12–15","Banco inclinado e um halter","Deite de lado no banco inclinado, halter na mão de cima.|Eleve o braço para o lado até a altura do ombro.|Desça devagar; troque o lado depois."],
["Elevação frontal com halteres",3,"10–15","Um par de halteres","Halteres na frente das coxas.|Eleve um braço (ou os dois) até a altura dos ombros.|Desça devagar e repita."],
["Elevação frontal com barra",3,"10–12","Barra reta ou barra W","Segure a barra na frente das coxas, pegada na largura dos ombros.|Eleve até a altura dos ombros, braços quase estendidos.|Desça controlado e repita."],
["Elevação frontal na polia",3,"12–15","Polia baixa com barra ou corda","De costas para a polia, segure a barra/corda entre as pernas.|Eleve até a altura dos ombros.|Desça devagar sem relaxar."],
["Crucifixo invertido na máquina",3,"12–15","Peck deck invertido (de frente para o encosto)","Sente-se de frente para o encosto e segure as alças.|Abra os braços para trás apertando a parte de trás dos ombros.|Volte devagar até alongar."],
["Crucifixo invertido com halteres",3,"12–15","Banco inclinado e halteres leves","Peito apoiado no banco inclinado, halteres pendurados.|Abra os braços para os lados apertando atrás dos ombros.|Desça devagar e repita."],
["Face pull",3,"12–20","Polia alta com corda","Segure a corda na altura do rosto, um pé à frente.|Puxe a corda em direção à testa abrindo as mãos.|Volte devagar até estender os braços."],
["Remada alta com barra",3,"10–12","Barra reta ou barra W","Segure a barra na frente das coxas, pegada fechada.|Puxe a barra rente ao corpo até a altura do peito, cotovelos altos.|Desça controlado e repita."],
["Remada alta na polia",3,"12–15","Polia baixa com corda","Segure a corda na frente das coxas.|Puxe até a altura do peito, cotovelos para cima e para os lados.|Desça devagar e repita."]
],
"Bíceps": [
["Rosca direta",2,"10–15","Barra reta ou barra W","Em pé, segure a barra na largura dos ombros, palmas para cima.|Flexione os cotovelos levando a barra até a altura do peito.|Desça devagar até estender os braços."],
["Rosca com barra W",2,"10–15","Barra W","Segure a barra W nas curvas, palmas para cima.|Flexione os cotovelos até a altura do peito.|Desça controlado e repita."],
["Rosca alternada com halteres",2,"10–12","Um par de halteres","Halteres ao lado do corpo.|Flexione um braço girando a palma para cima; depois o outro.|Desça devagar alternando os lados."],
["Rosca simultânea com halteres",2,"10–12","Um par de halteres","Halteres ao lado do corpo, palmas para frente.|Flexione os dois braços juntos até a altura dos ombros.|Desça devagar e repita."],
["Rosca martelo",2,"10–15","Um par de halteres","Halteres ao lado do corpo, palmas viradas uma para a outra.|Flexione os cotovelos mantendo a pegada neutra.|Desça devagar e repita."],
["Rosca martelo na polia",2,"10–15","Polia baixa com corda","Segure a corda com as palmas viradas uma para a outra.|Flexione os cotovelos até a altura do peito.|Desça controlado e repita."],
["Rosca concentrada",2,"10–12","Um halter e banco","Sentado, cotovelo apoiado na parte interna da coxa.|Flexione levando o halter até o ombro, apertando o bíceps.|Desça devagar; troque o lado depois."],
["Rosca Scott com barra W",2,"10–12","Banco Scott e barra W","Braços apoiados no banco Scott, segure a barra W.|Flexione até quase encostar nos ombros.|Desça devagar sem estender totalmente."],
["Rosca Scott na máquina",2,"10–12","Máquina de rosca Scott","Sente-se com os braços no apoio e segure as alças.|Flexione até o topo apertando o bíceps.|Desça devagar sem deixar o peso bater."],
["Rosca inclinada com halteres",2,"10–12","Banco inclinado (45–60°) e halteres","Deite no banco inclinado, braços pendurados.|Flexione os cotovelos sem mover os ombros.|Desça devagar até alongar bem."],
["Rosca na polia baixa",2,"10–15","Polia baixa com barra reta ou W","De frente para a polia, segure a barra, cotovelos colados ao corpo.|Flexione até a altura do peito.|Desça controlado e repita."],
["Rosca na polia alta",2,"12–15","Polia alta dos dois lados (pose de bíceps)","No meio do crossover, segure as alças altas com os braços abertos.|Flexione levando as mãos em direção às orelhas.|Volte devagar até alongar."],
["Rosca spider",2,"10–12","Banco inclinado (peito apoiado) e barra W/halteres","Peito apoiado no banco inclinado, braços pendurados.|Flexione sem balançar os ombros.|Desça devagar e repita."],
["Rosca 21",2,"21","Barra reta ou barra W","Faça 7 repetições da metade de baixo.|Depois 7 da metade de cima.|Termine com 7 completas, sem descansar."],
["Rosca arrastada (drag curl)",2,"10–12","Barra reta","Segure a barra na frente das coxas.|Arraste a barra rente ao corpo levando os cotovelos para trás.|Desça pelo mesmo caminho, controlado."],
["Rosca Zottman",2,"10–12","Um par de halteres","Suba como rosca normal, palmas para cima.|No topo, gire as palmas para baixo.|Desça devagar nessa pegada e repita."]
],
"Tríceps": [
["Tríceps na polia",2,"10–15","Polia alta com corda ou barra reta","Segure a corda/barra com os cotovelos colados ao corpo.|Estenda os braços para baixo até travar levemente.|Volte devagar até o antebraço passar de 90°."],
["Tríceps na polia com barra V",2,"10–15","Polia alta com barra V","Segure a barra V, cotovelos colados ao corpo.|Empurre para baixo até estender os braços.|Volte controlado e repita."],
["Tríceps testa",2,"10–15","Banco reto e barra W (ou halteres)","Deite segurando a barra acima do peito.|Flexione só os cotovelos, descendo a barra em direção à testa.|Estenda os braços de volta e repita."],
["Tríceps testa com halteres",2,"10–12","Banco reto e halteres","Deite com os halteres acima do peito, palmas viradas uma para a outra.|Desça os halteres ao lado da cabeça flexionando os cotovelos.|Estenda de volta e repita."],
["Tríceps francês com halter",2,"10–12","Um halter (sentado ou em pé)","Segure um halter com as duas mãos atrás da cabeça.|Estenda os braços para cima até quase travar.|Desça devagar atrás da cabeça e repita."],
["Tríceps francês na polia",2,"10–15","Polia baixa com corda (de costas para a máquina)","De costas para a polia, corda atrás da cabeça, tronco inclinado.|Estenda os braços para frente/cima.|Volte devagar até alongar o tríceps."],
["Extensão de tríceps acima da cabeça",2,"10–15","Polia baixa com corda, de frente ou de costas","Corda atrás da cabeça, cotovelos apontando para frente.|Estenda os braços para cima.|Desça controlado e repita."],
["Tríceps coice com halter",2,"12–15","Um halter e banco","Tronco inclinado, uma mão no banco, cotovelo colado ao corpo.|Estenda o braço para trás até travar levemente.|Volte devagar; troque o lado depois."],
["Tríceps coice na polia",2,"12–15","Polia baixa com uma alça","De frente para a polia, tronco inclinado, cotovelo colado ao corpo.|Estenda o braço para trás.|Volte controlado; troque o lado depois."],
["Mergulho no banco",2,"10–15","Banco baixo (mãos na borda)","Mãos na borda do banco, pernas estendidas à frente.|Desça flexionando os cotovelos até cerca de 90°.|Empurre para cima até estender os braços."],
["Mergulho nas paralelas (tríceps)",2,"8–12","Barras paralelas","Segure as barras com o tronco reto.|Desça flexionando os cotovelos perto do corpo.|Empurre até quase estender os braços."],
["Supino fechado",3,"8–12","Banco reto com barra (pegada fechada)","Deite e segure a barra na largura dos ombros ou um pouco menos.|Desça a barra até a parte baixa do peito, cotovelos perto do corpo.|Empurre para cima até estender."],
["Tríceps na máquina",2,"10–15","Máquina de tríceps (dip machine)","Sente-se e segure as alças ao lado do corpo.|Empurre para baixo até estender os braços.|Volte devagar sem deixar o peso bater."],
["Tríceps unilateral supinado na polia",2,"12–15","Polia alta com uma alça","Segure a alça com a palma para cima, cotovelo colado ao corpo.|Estenda o braço para baixo.|Volte devagar; troque o lado depois."],
["Flexão diamante",2,"10–15","Sem aparelho (chão)","Mãos juntas sob o peito formando um diamante.|Desça até o peito quase tocar as mãos.|Empurre até estender os braços."],
["Tríceps testa na polia",2,"10–15","Polia baixa com corda ou barra, banco ou em pé inclinado","Tronco inclinado, segure a corda/barra acima da cabeça.|Flexione os cotovelos levando as mãos atrás da cabeça.|Estenda de volta e repita."]
],
"Trapézio": [
["Encolhimento com halteres",3,"12–20","Um par de halteres pesados","Em pé, halteres ao lado do corpo, braços estendidos.|Encolha os ombros em direção às orelhas, sem dobrar os cotovelos.|Desça devagar e repita."],
["Encolhimento com barra",3,"10–15","Barra livre na frente das coxas","Segure a barra na frente das coxas, pegada na largura dos ombros.|Encolha os ombros o máximo que conseguir.|Desça controlado e repita."],
["Encolhimento no Smith",3,"10–15","Máquina Smith","Segure a barra guiada na frente das coxas.|Encolha os ombros em direção às orelhas.|Desça devagar e repita."],
["Encolhimento na polia",3,"12–15","Polia baixa com barra reta","De frente para a polia, segure a barra na frente das coxas.|Encolha os ombros apertando o trapézio.|Desça devagar e repita."],
["Encolhimento na máquina",3,"12–15","Máquina de encolhimento / panturrilha em pé adaptada","Segure as alças ao lado do corpo.|Encolha os ombros o máximo que conseguir.|Desça controlado e repita."],
["Encolhimento atrás das costas",3,"10–12","Barra livre atrás das coxas","Segure a barra atrás do corpo, palmas para trás.|Encolha os ombros apertando o trapézio.|Desça devagar e repita."],
["Remada alta pegada aberta",3,"10–12","Barra reta (pegada bem aberta)","Segure a barra bem aberta na frente das coxas.|Puxe até a altura do peito, cotovelos altos e abertos.|Desça controlado e repita."],
["Caminhada do fazendeiro",3,"40–60s","Um par de halteres bem pesados","Segure um halter pesado em cada mão, postura ereta.|Caminhe em linha reta com passos curtos e firmes.|Pare, descanse e repita."]
],
"Quadríceps": [
["Agachamento livre",3,"6–10","Gaiola/suporte de agachamento com barra","Barra apoiada nas costas, pés na largura dos ombros.|Desça flexionando quadril e joelhos, tronco firme.|Empurre o chão e suba até ficar em pé."],
["Agachamento no Smith",3,"8–12","Máquina Smith","Barra guiada nas costas, pés um pouco à frente.|Desça controlado até as coxas paralelas ou onde conseguir.|Empurre até quase estender as pernas."],
["Agachamento hack",3,"8–12","Máquina hack squat (plataforma inclinada com apoio de ombros)","Costas no encosto, ombros sob os apoios, pés na plataforma.|Destrave e desça flexionando os joelhos.|Empurre a plataforma até quase estender."],
["Agachamento frontal",3,"6–10","Barra apoiada na frente dos ombros (gaiola)","Barra na frente dos ombros, cotovelos altos, tronco ereto.|Desça mantendo o tronco o mais ereto possível.|Empurre o chão e suba."],
["Agachamento goblet",3,"10–15","Um halter ou kettlebell junto ao peito","Segure o peso junto ao peito, pés na largura dos ombros.|Desça entre as pernas, cotovelos por dentro dos joelhos.|Suba apertando o glúteo."],
["Agachamento sumô com halter",3,"10–15","Um halter pesado, pernas bem abertas","Pés bem abertos, pontas para fora, halter entre as pernas.|Desça mantendo o tronco ereto e joelhos alinhados aos pés.|Suba apertando glúteo e parte interna das coxas."],
["Agachamento pendular",3,"8–12","Máquina pendulum squat","Costas no encosto, ombros sob os apoios.|Desça flexionando bem os joelhos.|Empurre até quase estender as pernas."],
["Agachamento belt squat",3,"8–12","Máquina belt squat (cinto no quadril)","Prenda o cinto no quadril e segure os apoios.|Desça flexionando quadril e joelhos.|Suba empurrando o chão."],
["Sissy squat",3,"10–15","Sem aparelho ou apoio para equilíbrio","Segure num apoio, corpo inclinado para trás, na ponta dos pés.|Flexione os joelhos descendo o corpo em linha reta.|Volte apertando a frente das coxas."],
["Leg press 45°",3,"8–12","Máquina leg press 45° (plataforma inclinada)","Pés na plataforma na largura dos ombros.|Destrave e desça flexionando os joelhos sem tirar o quadril do banco.|Empurre até quase estender as pernas."],
["Leg press horizontal",3,"10–15","Máquina leg press sentado/horizontal","Sente-se com os pés na plataforma.|Empurre a plataforma até quase estender as pernas.|Volte devagar flexionando os joelhos."],
["Cadeira extensora",3,"10–15","Cadeira extensora — rolo acolchoado na frente das canelas","Sente-se e ajuste o rolo logo acima dos pés.|Estenda as pernas até quase travar os joelhos.|Desça devagar sem deixar o peso bater."],
["Cadeira extensora unilateral",3,"12–15","Cadeira extensora, uma perna de cada vez","Sente-se e encaixe uma perna no rolo.|Estenda até quase travar o joelho, apertando a coxa.|Desça devagar; troque a perna depois."],
["Afundo com halteres",3,"8–12","Um par de halteres","Dê um passo à frente e desça flexionando os dois joelhos.|Joelho de trás quase toca o chão, tronco ereto.|Empurre o pé da frente e volte; alterne ou faça todas de um lado."],
["Afundo com barra",3,"8–10","Barra nas costas (gaiola)","Barra nas costas, dê um passo à frente.|Desça controlado mantendo o tronco ereto.|Empurre e volte à posição inicial."],
["Afundo reverso",3,"8–12","Halteres ou peso do corpo","Dê um passo para trás e desça flexionando os joelhos.|Tronco ereto, joelho da frente alinhado ao pé.|Empurre o pé da frente e volte; alterne."],
["Passada caminhando",3,"10–12","Halteres e espaço livre","Segure os halteres e dê passos largos alternando as pernas.|Desça a cada passo flexionando os joelhos.|Continue caminhando até completar as repetições."],
["Agachamento búlgaro",3,"8–12","Banco baixo e halteres (um pé apoiado atrás)","Um pé no chão e o outro apoiado no banco atrás.|Desça flexionando o joelho da frente.|Empurre o chão e suba; troque a perna depois."],
["Step-up no banco",3,"8–12","Banco/caixa firme e halteres","Um pé inteiro sobre o banco, halteres nas mãos.|Suba empurrando com a perna de cima até ficar em pé no banco.|Desça devagar; faça todas e troque a perna."],
["Agachamento com salto",3,"10–15","Sem aparelho","Agache até cerca de metade do caminho.|Salte o mais alto que conseguir.|Aterrisse suave já descendo para a próxima repetição."]
],
"Posteriores": [
["Mesa flexora",3,"8–12","Mesa flexora — deitar de bruços com rolo atrás das pernas","Deite de bruços e encaixe o rolo atrás dos tornozelos.|Flexione os joelhos levando os calcanhares em direção ao glúteo.|Desça devagar até quase estender."],
["Cadeira flexora",3,"10–15","Cadeira flexora sentada — rolo atrás das pernas","Sente-se, rolo atrás dos tornozelos, trava sobre as coxas.|Flexione os joelhos levando o rolo para baixo.|Volte devagar até quase estender."],
["Flexora em pé na máquina",3,"10–12","Máquina flexora em pé (uma perna de cada vez)","Apoie o peito e encaixe uma perna no rolo.|Flexione o joelho levando o calcanhar ao glúteo.|Desça devagar; troque a perna depois."],
["Flexora unilateral na polia",3,"12–15","Polia baixa com tornozeleira","Prenda a tornozeleira, segure num apoio, tronco firme.|Flexione o joelho levando o calcanhar ao glúteo.|Volte devagar; troque a perna depois."],
["Stiff com barra",3,"8–12","Barra livre","Barra na frente das coxas, joelhos levemente dobrados.|Empurre o quadril para trás descendo a barra rente às pernas, costas retas.|Volte apertando o glúteo até ficar em pé."],
["Stiff com halteres",3,"8–12","Um par de halteres","Halteres na frente das coxas, joelhos levemente dobrados.|Quadril para trás, halteres rente às pernas, costas retas.|Volte apertando o glúteo."],
["Stiff unilateral com halter",3,"8–12","Um halter","Em uma perna só, halter na mão oposta.|Incline o tronco empurrando o quadril para trás, perna livre estende atrás.|Volte apertando o glúteo; troque o lado depois."],
["Levantamento terra romeno",3,"6–10","Barra livre","Barra na frente das coxas, joelhos levemente dobrados.|Quadril para trás, barra rente às pernas, costas retas.|Volte apertando o glúteo até ficar em pé."],
["Terra romeno com halteres",3,"8–12","Um par de halteres","Halteres na frente das coxas.|Quadril para trás descendo os halteres rente às pernas.|Volte apertando o glúteo."],
["Terra romeno no Smith",3,"8–12","Máquina Smith","Segure a barra guiada na frente das coxas.|Quadril para trás, barra rente às pernas, costas retas.|Volte apertando o glúteo."],
["Terra sumô",3,"6–10","Barra no chão, pernas bem abertas","Pés bem abertos, pontas para fora, segure a barra entre as pernas.|Empurre o chão e fique em pé apertando o glúteo.|Desça empurrando o quadril para trás."],
["Bom dia (good morning)",3,"8–12","Barra nas costas (leve)","Barra nas costas, joelhos levemente dobrados.|Incline o tronco empurrando o quadril para trás, costas retas.|Volte apertando glúteo e posteriores."],
["Flexão nórdica assistida",3,"6–10","Banco/colchonete e apoio para os pés (ou parceiro)","Ajoelhado, pés presos, corpo reto da cabeça aos joelhos.|Desça o corpo devagar segurando com a parte de trás das coxas.|Empurre com as mãos no chão para ajudar a voltar."],
["Hiperextensão 45° (posterior)",3,"12–15","Banco romano / hiperextensão 45°","Quadril no apoio, desça o tronco arredondando levemente as costas.|Suba apertando glúteo e parte de trás das coxas.|Pare ao alinhar o corpo, sem passar do ponto."],
["Flexora com bola suíça",3,"10–15","Bola suíça e colchonete","Deitado, calcanhares sobre a bola, quadril elevado.|Role a bola em direção ao glúteo flexionando os joelhos.|Estenda as pernas devagar mantendo o quadril alto."],
["Deslizamento de calcanhar",3,"10–15","Colchonete e meias/sliders (chão liso)","Deitado, quadril elevado, calcanhares no chão.|Deslize os pés para longe estendendo as pernas devagar.|Puxe os calcanhares de volta apertando os posteriores."]
],
"Glúteos": [
["Elevação pélvica com barra",3,"8–12","Banco baixo e barra (hip thrust)","Costas apoiadas no banco, pés firmes, barra sobre o quadril.|Eleve o quadril até alinhar tronco e coxas, apertando o glúteo.|Desça devagar e repita."],
["Hip thrust na máquina",3,"8–12","Máquina de hip thrust / elevação pélvica","Sente-se e ajuste o cinto/apoio sobre o quadril.|Eleve o quadril apertando o glúteo no topo.|Desça controlado e repita."],
["Elevação pélvica unilateral",3,"10–12","Banco baixo, uma perna de cada vez","Costas no banco, um pé no chão e a outra perna estendida.|Eleve o quadril apertando o glúteo da perna de apoio.|Desça devagar; troque a perna depois."],
["Ponte de glúteo",3,"12–20","Colchonete (haltere opcional sobre o quadril)","Deitado, joelhos dobrados, pés no chão.|Eleve o quadril apertando o glúteo por 1–2 segundos.|Desça devagar e repita."],
["Frog pump",3,"15–20","Colchonete","Deitado, plantas dos pés juntas e joelhos abertos.|Eleve o quadril apertando bem o glúteo.|Desça devagar e repita."],
["Coice na polia",3,"12–15","Polia baixa com tornozeleira","Prenda a tornozeleira, segure num apoio, tronco levemente inclinado.|Chute a perna para trás apertando o glúteo, sem arquear as costas.|Volte devagar; troque a perna depois."],
["Coice diagonal na polia",3,"12–15","Polia baixa com tornozeleira","De frente para a polia, tornozeleira na perna de trabalho.|Chute para trás e para fora, na diagonal, apertando o glúteo.|Volte controlado; troque o lado depois."],
["Coice na máquina",3,"10–15","Máquina de glúteo/coice","Apoie o peito e encaixe um pé na plataforma.|Empurre a plataforma para trás apertando o glúteo.|Volte devagar; troque a perna depois."],
["Cadeira abdutora",3,"12–20","Cadeira abdutora — abrir as pernas sentado","Sente-se com as almofadas na parte externa das coxas.|Abra as pernas o máximo que conseguir apertando o glúteo.|Feche devagar sem deixar o peso bater."],
["Abdução na polia em pé",3,"12–15","Polia baixa com tornozeleira","De lado para a polia, tornozeleira na perna de fora.|Abra a perna para o lado apertando o glúteo.|Volte devagar; troque o lado depois."],
["Abdução com mini band",3,"15–20","Mini band acima dos joelhos","Em pé ou sentado, band acima dos joelhos.|Abra as pernas contra a band apertando o glúteo.|Feche devagar e repita."],
["Clamshell com band",3,"15–20","Mini band e colchonete (deitado de lado)","Deitado de lado, joelhos dobrados, band acima dos joelhos.|Abra o joelho de cima como uma concha, pés juntos.|Feche devagar; troque o lado depois."],
["Agachamento sumô (glúteo)",3,"10–15","Halter pesado, pernas bem abertas","Pés bem abertos, pontas para fora, halter entre as pernas.|Desça com tronco ereto e joelhos alinhados aos pés.|Suba apertando bem o glúteo."],
["Step-up alto (glúteo)",3,"8–12","Banco/caixa alta e halteres","Um pé inteiro no banco alto, tronco levemente inclinado.|Suba empurrando com a perna de cima, sem impulso da de baixo.|Desça devagar; troque a perna depois."],
["Hiperextensão reversa",3,"12–15","Banco de hiperextensão reversa ou banco reto","Quadril na borda do banco, pernas penduradas.|Eleve as pernas para trás apertando o glúteo.|Desça devagar sem balançar."],
["Afundo reverso (glúteo)",3,"8–12","Halteres","Passo para trás, tronco levemente inclinado à frente.|Desça flexionando os joelhos, peso no pé da frente.|Empurre o pé da frente e volte; alterne."]
],
"Panturrilhas": [
["Panturrilha em pé na máquina",4,"10–15","Máquina de panturrilha em pé","Ombros sob os apoios, ponta dos pés na plataforma.|Suba o máximo que conseguir na ponta dos pés.|Desça devagar alongando a panturrilha."],
["Panturrilha sentado",4,"12–20","Máquina de panturrilha sentado (peso sobre os joelhos)","Ponta dos pés na plataforma, apoio sobre os joelhos.|Eleve os calcanhares o máximo que conseguir.|Desça devagar alongando."],
["Panturrilha no leg press",4,"12–15","Leg press 45° (ponta dos pés na borda da plataforma)","Pés na borda inferior da plataforma, pernas quase estendidas.|Empurre a plataforma só com a ponta dos pés.|Volte devagar alongando a panturrilha."],
["Panturrilha no Smith",4,"10–15","Máquina Smith e degrau/bloco","Barra nas costas, ponta dos pés no degrau.|Suba o máximo na ponta dos pés.|Desça devagar abaixo do nível do degrau."],
["Panturrilha unilateral com halter",3,"12–15","Um halter e degrau","Um pé no degrau, halter na mão do mesmo lado.|Suba na ponta do pé o máximo que conseguir.|Desça devagar; troque a perna depois."],
["Panturrilha burro (donkey)",4,"12–15","Máquina donkey ou parceiro nas costas","Tronco inclinado, quadril apoiado, ponta dos pés no degrau.|Eleve os calcanhares o máximo que conseguir.|Desça devagar alongando."],
["Panturrilha no hack",4,"10–15","Máquina hack squat","Ombros sob os apoios, ponta dos pés na plataforma, pernas estendidas.|Suba na ponta dos pés empurrando a plataforma.|Desça controlado e repita."],
["Panturrilha em pé com halteres",4,"15–20","Halteres e degrau","Halteres nas mãos, ponta dos pés no degrau.|Suba o máximo na ponta dos pés.|Desça devagar alongando bem."],
["Elevação da ponta dos pés (tibial)",3,"15–20","Parede ou banco para apoiar as costas","Costas na parede, calcanhares no chão afastados da parede.|Eleve a ponta dos pés em direção às canelas.|Desça devagar e repita."],
["Pular corda",3,"40–60s","Corda de pular","Segure a corda e pule baixo, na ponta dos pés.|Mantenha ritmo constante e pouso suave.|Descanse entre as séries."]
],
"Abdômen": [
["Abdominal supra",3,"15–20","Colchonete","Deitado, joelhos dobrados, mãos atrás da cabeça ou cruzadas no peito.|Eleve os ombros do chão contraindo o abdômen.|Desça devagar sem relaxar totalmente."],
["Abdominal infra (elevação de pernas)",3,"12–15","Colchonete ou banco","Deitado, mãos sob o glúteo, pernas estendidas ou levemente dobradas.|Eleve as pernas até cerca de 90° tirando o quadril do chão no final.|Desça devagar sem encostar os pés."],
["Elevação de pernas na barra fixa",3,"8–12","Barra fixa","Pendurado na barra, corpo firme.|Eleve as pernas estendidas ou dobradas até a altura do quadril.|Desça devagar sem balançar."],
["Elevação de joelhos nas paralelas",3,"10–15","Barras paralelas ou cadeira romana","Apoie os antebraços e costas no encosto, pernas penduradas.|Eleve os joelhos em direção ao peito.|Desça devagar e repita."],
["Abdominal na polia",3,"10–15","Polia alta com corda, ajoelhado","Ajoelhe-se segurando a corda ao lado da cabeça.|Flexione o tronco levando os cotovelos em direção aos joelhos.|Volte devagar sem relaxar totalmente."],
["Abdominal na máquina",3,"12–15","Máquina de abdominal sentado","Sente-se e segure as alças, costas no encosto.|Flexione o tronco contraindo o abdômen.|Volte devagar sem deixar o peso bater."],
["Prancha",3,"40–60s","Colchonete (sem aparelho)","Apoie antebraços e pontas dos pés no chão.|Corpo reto, abdômen e glúteo contraídos.|Segure pelo tempo da série respirando normalmente."],
["Prancha lateral",3,"30–45s","Colchonete","Deitado de lado, antebraço no chão sob o ombro.|Eleve o quadril deixando o corpo reto.|Segure pelo tempo; troque o lado depois."],
["Abdominal bicicleta",3,"15–20","Colchonete","Deitado, mãos atrás da cabeça, pernas elevadas.|Leve o cotovelo ao joelho oposto alternando os lados, como pedalar.|Mantenha o ritmo controlado."],
["Abdominal oblíquo na polia",3,"12–15","Polia na altura do ombro com alça (woodchopper)","De lado para a polia, segure a alça com as duas mãos.|Gire o tronco puxando a alça na diagonal para baixo.|Volte devagar; faça todas e troque o lado."],
["Rotação russa",3,"15–20","Colchonete, com ou sem peso","Sentado, tronco inclinado para trás, pés elevados ou no chão.|Gire o tronco tocando as mãos (ou o peso) de um lado e do outro.|Mantenha o abdômen contraído o tempo todo."],
["Abdominal canivete",3,"12–15","Colchonete","Deitado, braços estendidos atrás da cabeça.|Eleve tronco e pernas ao mesmo tempo, mãos em direção aos pés.|Desça devagar e repita."],
["Mountain climber",3,"30–45s","Sem aparelho (chão)","Posição de flexão, corpo reto.|Alterne levando os joelhos ao peito em ritmo rápido.|Mantenha o quadril baixo e o abdômen firme."],
["Abdominal infra no banco inclinado",3,"12–15","Banco inclinado/declinado","Deite no banco segurando o apoio atrás da cabeça.|Eleve as pernas e o quadril contraindo o abdômen.|Desça devagar sem relaxar."],
["Dead bug",3,"10–12","Colchonete","Deitado, braços para cima e joelhos dobrados a 90°.|Estenda um braço e a perna oposta sem tirar as costas do chão.|Volte e alterne os lados."],
["Pallof press",3,"10–12","Polia na altura do peito com alça","De lado para a polia, segure a alça junto ao peito.|Estenda os braços para frente sem deixar o tronco girar.|Volte devagar; troque o lado depois."],
["Abdominal com roda",3,"8–12","Roda abdominal e colchonete","Ajoelhado, segure a roda sob os ombros.|Role para frente estendendo o corpo até onde conseguir sem arquear.|Puxe de volta contraindo o abdômen."],
["Toque de calcanhar (oblíquos)",3,"15–20","Colchonete","Deitado, joelhos dobrados, ombros levemente elevados.|Incline o tronco tocando a mão no calcanhar de um lado e do outro.|Alterne sem relaxar o abdômen."]
]
};
const CATALOG_GROUPS = Object.keys(CATALOG_RAW);
const SUPERIOR_GROUPS = ["Peito", "Costas", "Ombros", "Bíceps", "Tríceps", "Trapézio", "Abdômen"];
const INFERIOR_GROUPS = ["Quadríceps", "Posteriores", "Glúteos", "Panturrilhas", "Abdômen"];
const CATALOG = CATALOG_GROUPS.flatMap(group => CATALOG_RAW[group].map(([name, sets, reps, equipment, steps]) =>
  ({ name, group, sets, reps, equipment, steps: steps.split("|") })));
function catalogGroupsForPlan(planId) {
  return String(planId).startsWith("superior") ? SUPERIOR_GROUPS.slice() : INFERIOR_GROUPS.slice();
}
function normalizeCatalogText(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
/* group: "compativeis" (padrão), "todos" ou o nome de um grupo. query: busca por nome/aparelho/grupo. */
function filterCatalog(planId, group, query) {
  const compat = catalogGroupsForPlan(planId);
  let list = CATALOG;
  if (!group || group === "compativeis") list = list.filter(e => compat.includes(e.group));
  else if (group !== "todos") list = list.filter(e => e.group === group);
  const q = normalizeCatalogText(query);
  if (q) list = list.filter(e => normalizeCatalogText(e.name + " " + e.group + " " + e.equipment).includes(q));
  return list;
}
function catalogCounts() {
  const counts = {};
  CATALOG.forEach(e => { counts[e.group] = (counts[e.group] || 0) + 1; });
  return counts;
}
/* CATALOGO-FIM */


/* ---------- Treinos femininos (perfil "Ela") ----------
   Montados a partir do catálogo, então já vêm com foto, aparelho e passo a passo.
   Foco em glúteos/pernas 2x na semana, superiores leves 2x e abdômen.
   Editáveis pelo mesmo editor/catálogo dos treinos do Jean. */
function catalogExercise(name, sets, reps) {
  const item = CATALOG.find(e => e.name === name);
  if (!item) throw new Error("Exercício fora do catálogo: " + name);
  return { id: slugifyName(item.name), name: item.name, sets: sets || item.sets,
           reps: reps || item.reps, equipment: item.equipment, steps: item.steps.slice() };
}
const DEFAULT_PLANS_FEMALE = {
  superiorA: { id: "superiorA", name: "Superior leve A", muscles: "Costas, ombros, braços e postura", duration: "45–60 min", exercises: [
    catalogExercise("Puxada alta na polia", 3, "10–12"),
    catalogExercise("Remada baixa na polia", 3, "10–12"),
    catalogExercise("Desenvolvimento com halteres", 3, "10–12"),
    catalogExercise("Elevação lateral", 3, "12–15"),
    catalogExercise("Face pull", 2, "12–15"),
    catalogExercise("Rosca alternada com halteres", 2, "10–12"),
    catalogExercise("Tríceps na polia", 2, "10–15")
  ]},
  inferiorA: { id: "inferiorA", name: "Glúteos e Pernas A", muscles: "Glúteos, quadríceps e panturrilhas", duration: "50–65 min", exercises: [
    catalogExercise("Elevação pélvica com barra", 4, "8–12"),
    catalogExercise("Agachamento sumô (glúteo)", 3, "10–12"),
    catalogExercise("Leg press 45°", 3, "10–12"),
    catalogExercise("Cadeira extensora", 3, "12–15"),
    catalogExercise("Cadeira abdutora", 3, "12–20"),
    catalogExercise("Panturrilha em pé na máquina", 3, "12–15")
  ]},
  superiorB: { id: "superiorB", name: "Superior leve B + Abdômen", muscles: "Peito, costas, ombros, braços e abdômen", duration: "45–60 min", exercises: [
    catalogExercise("Supino reto com halteres", 3, "10–12"),
    catalogExercise("Crucifixo na máquina", 2, "12–15"),
    catalogExercise("Remada com apoio no peito", 3, "10–12"),
    catalogExercise("Crucifixo invertido na máquina", 3, "12–15"),
    catalogExercise("Rosca martelo", 2, "10–12"),
    catalogExercise("Tríceps testa com halteres", 2, "10–12"),
    catalogExercise("Prancha", 3, "30–45s")
  ]},
  inferiorB: { id: "inferiorB", name: "Glúteos e Posteriores B", muscles: "Glúteos, posteriores, panturrilhas e abdômen", duration: "50–65 min", exercises: [
    catalogExercise("Levantamento terra romeno", 3, "8–12"),
    catalogExercise("Mesa flexora", 3, "10–12"),
    catalogExercise("Afundo reverso (glúteo)", 3, "10–12"),
    catalogExercise("Coice na polia", 3, "12–15"),
    catalogExercise("Abdução na polia em pé", 3, "12–15"),
    catalogExercise("Panturrilha sentado", 3, "12–20"),
    catalogExercise("Abdominal infra (elevação de pernas)", 3, "12–15")
  ]}
};
function defaultPlansFor(profileId) {
  return profileId === "ela" ? DEFAULT_PLANS_FEMALE : DEFAULT_PLANS;
}

const WEEK_PLAN = [null, "superiorA", "inferiorA", null, "superiorB", "inferiorB", null]; // Dom..Sáb
const MEALS = [
  { id: "cafe", time: "07h", name: "Café da manhã", kcalLabel: "750 kcal", kcal: 750 },
  { id: "lanche1", time: "10h", name: "Lanche", kcalLabel: "400–500 kcal", kcal: 450 },
  { id: "almoco", time: "13h", name: "Almoço", kcalLabel: "700–800 kcal", kcal: 750 },
  { id: "pretreino", time: "16h30", name: "Pré-treino / Lanche", kcalLabel: "450 kcal", kcal: 450 },
  { id: "jantar", time: "20h", name: "Jantar", kcalLabel: "450–550 kcal", kcal: 500 }
];
/* Cardápio inicial do perfil feminino (metas e horários editáveis no app). */
const MEALS_FEMALE = [
  { id: "cafe", time: "07h", name: "Café da manhã", kcalLabel: "450 kcal", kcal: 450 },
  { id: "lanche1", time: "10h", name: "Lanche", kcalLabel: "250 kcal", kcal: 250 },
  { id: "almoco", time: "13h", name: "Almoço", kcalLabel: "500 kcal", kcal: 500 },
  { id: "pretreino", time: "16h30", name: "Pré-treino / Lanche", kcalLabel: "250 kcal", kcal: 250 },
  { id: "jantar", time: "20h", name: "Jantar", kcalLabel: "400 kcal", kcal: 400 }
];
function mealsForProfile() { return activeProfileId === "ela" ? MEALS_FEMALE : MEALS; }

/* Perfis separados: os dados do Jean continuam na chave original (meushape_v1),
   sem migração e sem apagar nada. O perfil feminino usa outra chave, então
   histórico, peso, medidas, nutrição e treinos editados nunca se misturam. */
const PROFILE_KEY = "meushape_active_profile";
const PROFILE_IDS = ["jean", "ela"];
function storageKeyFor(profileId) {
  return profileId === "ela" ? "meushape_v1_ela" : "meushape_v1";
}
let activeProfileId = "jean";
let profileChosen = false;
try {
  const savedProfile = localStorage.getItem(PROFILE_KEY);
  if (PROFILE_IDS.includes(savedProfile)) { activeProfileId = savedProfile; profileChosen = true; }
} catch (e) { /* localStorage indisponível: começa no Jean */ }
function profileDisplayName(profileId) {
  try {
    const raw = localStorage.getItem(storageKeyFor(profileId));
    if (raw) {
      const name = JSON.parse(raw)?.profile?.name;
      if (name) return name;
    }
  } catch (e) { /* usa o rótulo padrão abaixo */ }
  return profileId === "ela" ? "Ela" : "Jean";
}
const today = new Date();
const pad = n => String(n).padStart(2, "0");
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y,m,dd] = k.split("-").map(Number); return new Date(y, m-1, dd); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const fmtDate = d => d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function defaultState(profileId) {
  const id = profileId || activeProfileId;
  if (id === "ela") {
    return {
      profile: { name: "Ela", age: 30, height: 1.65, focus: "Glúteos, pernas e definição", daysPerWeek: 4, weeks: 24,
                 initialWeight: 60, goalWeight: 60, startDate: dateKey(today) },
      weights: [], measures: [], workouts: {}, meals: {},
      nutrition: { kcal: 1850, protein: 110, carbs: 210, fat: 60 },
      restSeconds: 90,
      plans: JSON.parse(JSON.stringify(DEFAULT_PLANS_FEMALE))
    };
  }
  return {
    profile: { name: "Jean", age: 35, height: 1.85, focus: "Ganho de massa muscular", daysPerWeek: 4, weeks: 24,
               initialWeight: 68, goalWeight: 74, startDate: dateKey(today) },
    weights: [], measures: [], workouts: {}, meals: {},
    nutrition: { kcal: 2800, protein: 140, carbs: 380, fat: 80 },
    restSeconds: 90,
    plans: JSON.parse(JSON.stringify(DEFAULT_PLANS))
  };
}
let state = load(activeProfileId);
function load(profileId) {
  const id = profileId || activeProfileId;
  try {
    const raw = localStorage.getItem(storageKeyFor(id));
    if (!raw) return defaultState(id);
    const s = Object.assign(defaultState(id), JSON.parse(raw));
    if (!s.plans || !s.plans.superiorA) s.plans = JSON.parse(JSON.stringify(defaultPlansFor(id)));
    if (![60, 90, 120].includes(s.restSeconds)) s.restSeconds = 90;
    return s;
  } catch (e) { return defaultState(id); }
}
function save() { localStorage.setItem(storageKeyFor(activeProfileId), JSON.stringify(state)); }

let view = "inicio";
let calCursor = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedKey = dateKey(today);
let progressTab = "peso";

function planForDate(d) { const id = WEEK_PLAN[d.getDay()]; return id ? state.plans[id] : null; }
function workoutFor(key) { return state.workouts[key] || null; }
function ensureWorkout(key) {
  const plan = planForDate(parseKey(key));
  if (!plan) return null;
  if (!state.workouts[key]) {
    state.workouts[key] = { planId: plan.id, done: false, finishedAt: null,
      exercises: plan.exercises.map(e => ({ id: e.id, done: false, sets: e.sets, reps: e.reps, load: "" })) };
    save();
  }
  return state.workouts[key];
}
function currentWeight() {
  if (state.weights.length) return state.weights[state.weights.length-1].kg;
  return state.profile.initialWeight;
}
function weekNumber() {
  const start = parseKey(state.profile.startDate || dateKey(today));
  const diff = Math.floor((today - start) / 86400000);
  return Math.min(state.profile.weeks, Math.max(1, Math.floor(diff/7)+1));
}
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
function slugifyName(name) {
  return String(name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
/* Tenta achar foto pelo nome do exercício (novo ou renomeado). */
function matchImageId(name) {
  const images = window.EXERCISE_IMAGES || {};
  const slug = slugifyName(name);
  if (!slug) return null;
  if (images[slug]) return slug;
  const tokens = slug.split("-").filter(t => t.length > 1 && !["com","na","no","de","do","da","em"].includes(t));
  let best = null, bestScore = 0;
  for (const key of Object.keys(images)) {
    const keyTokens = key.split("-");
    const hits = keyTokens.filter(t => tokens.includes(t)).length;
    const score = hits / Math.max(keyTokens.length, tokens.length);
    if (hits >= 2 && score > bestScore) { best = key; bestScore = score; }
  }
  return bestScore >= 0.6 ? best : null;
}
function exerciseImageSrc(ex) {
  const images = window.EXERCISE_IMAGES || {};
  if (ex.imageId && images[ex.imageId]) return images[ex.imageId];
  if (!("imageId" in ex) && images[ex.id]) return images[ex.id];
  const matched = matchImageId(ex.name);
  return matched ? images[matched] : "";
}
function imgTag(ex, cls) {
  const src = exerciseImageSrc(ex);
  if (!src) return `<div class="ex-placeholder ${cls||""}" data-ex="${ex.id}" role="img" aria-label="Sem foto de ${esc(ex.name)}">🏋<span>Sem foto</span></div>`;
  return `<img class="${cls||""}" alt="${esc(ex.name)}" src="${src}" data-ex="${ex.id}">`;
}
function findExercise(id) {
  for (const p of Object.values(state.plans)) {
    const e = p.exercises.find(x => x.id === id);
    if (e) return e;
  }
  return null;
}


/* ---------- Timer de descanso entre séries ----------
   Barra flutuante acima do menu inferior: continua visível ao trocar de tela.
   Ao terminar, vibra (plugin Haptics no Android / navigator.vibrate) e apita. */
const restTimer = { total: 90, remaining: 0, endAt: 0, interval: null, paused: false, running: false };
function restSelectedSeconds() {
  return [60, 90, 120].includes(state.restSeconds) ? state.restSeconds : 90;
}
function formatRestTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return Math.floor(sec / 60) + ":" + pad(sec % 60);
}
function ensureRestTimerEl() {
  let el = document.getElementById("restTimer");
  if (el) return el;
  el = document.createElement("div");
  el.id = "restTimer";
  el.className = "rest-timer hidden";
  el.innerHTML = `
    <div class="rest-timer-main">
      <div class="rest-timer-label">⏱ Descanso</div>
      <div class="rest-timer-time" id="restTimerTime" role="timer">1:30</div>
      <div class="rest-timer-bar"><div id="restTimerBar"></div></div>
    </div>
    <div class="rest-timer-actions">
      <button class="btn secondary" id="restTimerPause">Pausar</button>
      <button class="btn secondary" id="restTimerPlus">+30s</button>
      <button class="btn danger" id="restTimerCancel">Cancelar</button>
    </div>`;
  document.body.appendChild(el);
  document.getElementById("restTimerPause").onclick = toggleRestTimerPause;
  document.getElementById("restTimerPlus").onclick = () => addRestTimerSeconds(30);
  document.getElementById("restTimerCancel").onclick = () => stopRestTimer(true);
  return el;
}
function updateRestTimerUI() {
  const el = ensureRestTimerEl();
  el.classList.toggle("hidden", !restTimer.running);
  if (!restTimer.running) return;
  document.getElementById("restTimerTime").textContent = formatRestTime(restTimer.remaining);
  const pct = restTimer.total > 0 ? Math.max(0, Math.min(100, restTimer.remaining / restTimer.total * 100)) : 0;
  document.getElementById("restTimerBar").style.width = pct + "%";
  document.getElementById("restTimerPause").textContent = restTimer.paused ? "Continuar" : "Pausar";
}
function tickRestTimer() {
  if (!restTimer.running || restTimer.paused) return;
  restTimer.remaining = Math.max(0, (restTimer.endAt - Date.now()) / 1000);
  if (restTimer.remaining <= 0) { finishRestTimer(); return; }
  updateRestTimerUI();
}
function startRestTimer(seconds) {
  const total = [60, 90, 120].includes(seconds) ? seconds : restSelectedSeconds();
  restTimer.total = total;
  restTimer.remaining = total;
  restTimer.endAt = Date.now() + total * 1000;
  restTimer.paused = false;
  restTimer.running = true;
  clearInterval(restTimer.interval);
  restTimer.interval = setInterval(tickRestTimer, 250);
  updateRestTimerUI();
  toast("Descanso de " + formatRestTime(total) + " ⏱");
}
function toggleRestTimerPause() {
  if (!restTimer.running) return;
  if (restTimer.paused) {
    restTimer.endAt = Date.now() + restTimer.remaining * 1000;
    restTimer.paused = false;
  } else {
    restTimer.remaining = Math.max(0, (restTimer.endAt - Date.now()) / 1000);
    restTimer.paused = true;
  }
  updateRestTimerUI();
}
function addRestTimerSeconds(extra) {
  if (!restTimer.running) return;
  restTimer.total += extra;
  restTimer.remaining += extra;
  if (!restTimer.paused) restTimer.endAt += extra * 1000;
  updateRestTimerUI();
}
function stopRestTimer(announce) {
  clearInterval(restTimer.interval);
  restTimer.interval = null;
  restTimer.running = false;
  restTimer.paused = false;
  restTimer.remaining = 0;
  updateRestTimerUI();
  if (announce) toast("Descanso cancelado");
}
function finishRestTimer() {
  stopRestTimer(false);
  /* Vibração: Haptics nativo quando disponível, senão navigator.vibrate. */
  try {
    const haptics = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
    if (haptics && haptics.vibrate) {
      haptics.vibrate({ duration: 700 });
      setTimeout(() => { try { haptics.vibrate({ duration: 700 }); } catch (e) {} }, 900);
    } else if (navigator.vibrate) {
      navigator.vibrate([400, 150, 400, 150, 700]);
    }
  } catch (e) { /* sem vibração neste aparelho */ }
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      [0, 0.35, 0.7].forEach(delay => {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.18, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.3);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay); osc.stop(ctx.currentTime + delay + 0.32);
      });
    }
  } catch (e) { /* sem som neste aparelho */ }
  toast("Descanso acabou — bora pra próxima série! 💪");
}

/* ---------- Telas ---------- */
function statusBadge(key) {
  const plan = planForDate(parseKey(key));
  if (!plan) return `<span class="badge rest">Descanso</span>`;
  const w = workoutFor(key);
  if (w && w.done) return `<span class="badge done">Concluído</span>`;
  if (w && w.exercises.some(e => e.done)) return `<span class="badge pending">Em andamento</span>`;
  return `<span class="badge pending">Pendente</span>`;
}
function workoutCard(key) {
  const d = parseKey(key), plan = planForDate(d);
  if (!plan) return `<div class="card"><div class="row"><div class="grow"><h3>${fmtDate(d)} — Descanso</h3><div class="muted">Recuperação</div></div>${statusBadge(key)}</div></div>`;
  return `<div class="card"><div class="row"><div class="grow"><h3>${fmtDate(d)} — ${esc(plan.name)}</h3>
    <div class="muted">${esc(plan.muscles)} · ${esc(plan.duration)}</div></div>${statusBadge(key)}</div>
    <button class="btn block" style="margin-top:12px" data-open-workout="${key}">Abrir treino</button></div>`;
}


function profileSwitcherHtml() {
  const btn = id => `<button class="profile-choice ${activeProfileId===id?"active":""}" data-choose-profile="${id}">
      <span class="profile-choice-icon">${id==="ela" ? "🌸" : "🏋️"}</span>
      <span class="grow"><b>${esc(profileDisplayName(id))}</b>
      <span class="muted" style="display:block">${id==="ela" ? "Treinos femininos · glúteos e pernas" : "Treinos do Jean · hipertrofia"}</span></span>
      ${activeProfileId===id && profileChosen ? '<span class="badge done">Usando agora</span>' : ""}
    </button>`;
  return `<div class="profile-choices">${btn("jean")}${btn("ela")}</div>`;
}
function viewProfileChooser() {
  return `<div class="card profile-chooser">
    <div style="font-size:44px;text-align:center">👋</div>
    <h1 style="text-align:center">Quem vai usar agora?</h1>
    <div class="muted" style="text-align:center;margin-bottom:16px">Cada perfil tem seus próprios treinos, histórico, peso, medidas e nutrição. Dá para trocar depois na tela Perfil.</div>
    ${profileSwitcherHtml()}
  </div>`;
}
function chooseProfile(profileId) {
  if (!PROFILE_IDS.includes(profileId)) return;
  stopRestTimer(false);
  activeProfileId = profileId;
  profileChosen = true;
  try { localStorage.setItem(PROFILE_KEY, profileId); } catch (e) {}
  state = load(profileId);
  view = "inicio"; detailKey = null; editingPlans = false; catalogState = null;
  navHistory.length = 0;
  toast("Olá, " + profileDisplayName(profileId) + "! 👋");
  render();
}

function viewInicio() {
  const p = state.profile, cur = currentWeight();
  const total = p.goalWeight - p.initialWeight;
  const pct = total !== 0 ? Math.max(0, Math.min(100, Math.round((cur - p.initialWeight) / total * 100))) : 0;
  const goalDelta = total === 0 ? "manter o peso"
    : (total > 0 ? "+" : "−") + Math.abs(total).toFixed(1).replace(".", ",") + " kg";
  const last = state.weights[state.weights.length-1];
  const next = [];
  for (let i = 0; next.length < 4 && i < 14; i++) {
    const d = addDays(today, i);
    if (planForDate(d)) next.push(dateKey(d));
  }
  return `
  <div class="card">
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><div class="label">⚖ Peso atual</div><div class="big">${cur.toFixed(1).replace(".",",")} <small>kg</small></div>
      <div class="muted">${last ? "Registrado em " + fmtDate(parseKey(last.date)) : "Peso inicial do plano"}</div></div>
      <div style="text-align:right"><div class="label">◎ Meta</div><div class="big" style="font-size:30px">${p.goalWeight.toFixed(1).replace(".",",")} <small>kg</small></div>
      <div style="color:var(--accent);font-weight:700">${goalDelta}</div></div>
    </div>
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="row muted" style="justify-content:space-between"><span>${p.initialWeight} kg</span><span>${pct}% do caminho</span><span>${p.goalWeight} kg</span></div>
    <div class="row" style="margin-top:14px">
      <input id="weightInput" type="number" step="0.1" min="30" max="300" placeholder="Peso de hoje (kg)" inputmode="decimal">
      <button class="btn" id="weightBtn">Registrar</button>
    </div>
  </div>
  <div class="grid3">
    <div class="stat"><b>${weekNumber()}/${p.weeks}</b><span>Semana do plano</span></div>
    <div class="stat"><b>🔥 ${state.nutrition.kcal.toLocaleString("pt-BR")}</b><span>kcal / dia</span></div>
    <div class="stat"><b>${state.nutrition.protein}g</b><span>Proteína / dia</span></div>
  </div>
  <h2>Hoje</h2>${workoutCard(dateKey(today))}
  <h2>Próximos treinos</h2>${next.filter(k => k !== dateKey(today)).map(workoutCard).join("") || '<div class="card muted">Sem treinos próximos.</div>'}`;
}

function viewCalendario() {
  const y = calCursor.getFullYear(), m = calCursor.getMonth();
  const first = new Date(y, m, 1);
  const start = addDays(first, -first.getDay()); // domingo
  const monthName = first.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  let cells = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].map(d => `<div class="cal-dow">${d}</div>`).join("");
  for (let i = 0; i < 42; i++) {
    const d = addDays(start, i), k = dateKey(d), plan = planForDate(d), w = workoutFor(k);
    let dot = "rest";
    if (w && w.done) dot = "done";
    else if (plan) dot = plan.id.startsWith("superior") ? "sup" : "inf";
    cells += `<button class="cal-day ${d.getMonth()!==m?"out":""} ${k===dateKey(today)?"today":""} ${k===selectedKey?"selected":""}" data-cal-day="${k}">${d.getDate()}<span class="dot ${dot}"></span></button>`;
  }
  const weekStart = addDays(today, -today.getDay());
  let doneWeek = 0, totalWeek = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(weekStart, i);
    if (planForDate(d)) { totalWeek++; const w = workoutFor(dateKey(d)); if (w && w.done) doneWeek++; }
  }
  return `<h1>Calendário</h1>
  <div class="cal-head"><button id="calPrev">‹</button><b style="text-transform:capitalize">${monthName}</b><button id="calNext">›</button></div>
  <div class="cal-grid">${cells}</div>
  <div class="legend"><span><i style="background:var(--accent2)"></i>Superior</span><span><i style="background:var(--purple)"></i>Inferior</span><span><i style="background:var(--accent)"></i>Concluído</span><span><i style="background:#475569"></i>Descanso</span></div>
  <div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between"><b>Esta semana</b><span>${doneWeek}/${totalWeek} treinos</span></div>
  <div class="progress"><div style="width:${totalWeek?doneWeek/totalWeek*100:0}%"></div></div></div>
  <h2>${selectedKey === dateKey(today) ? "Hoje" : fmtDate(parseKey(selectedKey))}</h2>${workoutCard(selectedKey)}`;
}

function viewTreinos() {
  const weekStart = addDays(today, -today.getDay());
  let cards = "";
  for (let i = 0; i < 7; i++) cards += workoutCard(dateKey(addDays(weekStart, i)));
  const history = Object.keys(state.workouts).filter(k => state.workouts[k].done).sort().reverse().slice(0, 20);
  const histHtml = history.length ? history.map(k => {
    const w = state.workouts[k], plan = state.plans[w.planId];
    const doneCount = w.exercises.filter(e => e.done).length;
    return `<div class="card"><div class="row"><div class="grow"><b>${fmtDate(parseKey(k))} — ${esc(plan ? plan.name : w.planId)}</b>
      <div class="muted">${doneCount}/${w.exercises.length} exercícios</div></div><span class="badge done">Concluído</span></div></div>`;
  }).join("") : `<div class="card muted">Nenhum treino concluído ainda. Finalize um treino para ele aparecer aqui.</div>`;
  return `<h1>Treinos</h1>
  <button class="btn block" id="editPlansBtn">✏️ Editar treinos</button>
  <div class="muted" style="margin:8px 0 4px">Troque exercícios, séries e repetições de todos os treinos, sem precisar de app novo.</div>
  <h2>Plano da semana</h2>${cards}<h2>Histórico de treinos</h2>${histHtml}`;
}

function viewWorkoutDetail(key) {
  const d = parseKey(key), plan = planForDate(d);
  if (!plan) return `<button class="btn secondary" data-back="treinos">← Voltar</button><h1>Descanso</h1><div class="card muted">${fmtDate(d)} é dia de descanso e recuperação.</div>`;
  const w = ensureWorkout(key);
  const doneCount = w.exercises.filter(e => e.done).length;
  const pct = w.exercises.length ? Math.round(doneCount / w.exercises.length * 100) : 0;
  const items = w.exercises.map((we, idx) => {
    const ex = plan.exercises.find(e => e.id === we.id) || findExercise(we.id) || { id: we.id, name: we.id };
    return `<div class="exercise ${we.done?"done":""}">
      ${imgTag(ex)}
      <div class="grow">
        <div class="row" style="align-items:flex-start"><div class="grow"><div class="ex-name">${esc(ex.name)}</div>
        <div class="ex-meta">Toque na foto para ver o aparelho e como faz</div></div>
        <input type="checkbox" data-ex-done="${idx}" ${we.done?"checked":""} aria-label="Marcar ${esc(ex.name)}"></div>
        <div class="ex-inputs">
          <label>Séries<input type="number" min="1" max="10" value="${we.sets}" data-ex-field="sets" data-idx="${idx}"></label>
          <label>Reps<input type="text" value="${esc(we.reps)}" data-ex-field="reps" data-idx="${idx}"></label>
          <label>Carga (kg)<input type="number" step="0.5" min="0" value="${esc(we.load)}" placeholder="—" data-ex-field="load" data-idx="${idx}" inputmode="decimal"></label>
        </div>
        <button class="btn secondary rest-ex-btn" data-rest-start="${idx}">⏱ Iniciar descanso</button>
      </div></div>`;
  }).join("");
  return `<button class="btn secondary" data-back="treinos">← Voltar</button>
  <h1 style="margin-top:14px">${esc(plan.name)}</h1>
  <div class="muted" style="margin-bottom:12px">${fmtDate(d)} · ${esc(plan.muscles)} · ${esc(plan.duration)}</div>
  <div class="card"><div class="row" style="justify-content:space-between"><b>Progresso</b><span>${doneCount}/${w.exercises.length} exercícios · ${pct}%</span></div>
  <div class="progress"><div style="width:${pct}%"></div></div></div>
  <div class="card rest-card">
    <div class="row" style="justify-content:space-between"><b>⏱ Descanso entre séries</b><span class="muted">vibra no fim</span></div>
    <div class="muted" style="margin:6px 0 10px">Escolha o tempo e toque em iniciar — ou marque um exercício como feito que a contagem começa sozinha.</div>
    <div class="chips" style="margin:0 0 12px">${[60,90,120].map(sec =>
      `<button class="chip ${restSelectedSeconds()===sec?"active":""}" data-rest-seconds="${sec}">${sec}s</button>`).join("")}</div>
    <button class="btn block" id="restStartBtn">Iniciar descanso de ${restSelectedSeconds()}s</button>
  </div>
  ${items}
  <button class="btn block" id="finishBtn">${w.done ? "Treino concluído ✓ (toque para reabrir)" : "Finalizar treino"}</button>`;
}

/* ---------- Editor de treinos ---------- */
let editingPlans = false;
let editorPlanId = "superiorA";
const PLAN_ORDER = ["superiorA", "inferiorA", "superiorB", "inferiorB"];

/* Atualiza treinos de hoje/futuros ainda não concluídos, sem tocar no histórico. */
function syncWorkoutsWithPlan(planId) {
  const plan = state.plans[planId], todayK = dateKey(today);
  Object.keys(state.workouts).forEach(k => {
    const w = state.workouts[k];
    if (w.planId !== planId || w.done || k < todayK) return;
    const old = {};
    w.exercises.forEach(e => { old[e.id] = e; });
    w.exercises = plan.exercises.map(e => ({
      id: e.id,
      done: !!(old[e.id] && old[e.id].done),
      sets: e.sets, reps: e.reps,
      load: old[e.id] ? old[e.id].load : ""
    }));
  });
}
function afterPlanEdit(planId) { syncWorkoutsWithPlan(planId); save(); }

function viewEditor() {
  const plan = state.plans[editorPlanId];
  const tabs = PLAN_ORDER.map(id =>
    `<button data-editor-plan="${id}" class="${editorPlanId===id?"active":""}">${esc(state.plans[id].name)}</button>`).join("");
  const items = plan.exercises.map((ex, idx) => `
    <div class="card editor-ex">
      <div class="row" style="align-items:flex-start">
        ${imgTag(ex)}
        <div class="grow">
          <label class="editor-label">Nome do exercício
            <input type="text" value="${esc(ex.name)}" data-edit-field="name" data-idx="${idx}" placeholder="Ex.: Crucifixo na máquina"></label>
          <div class="ex-inputs" style="grid-template-columns:1fr 1fr;margin-top:10px">
            <label>Séries<input type="number" min="1" max="10" value="${ex.sets}" data-edit-field="sets" data-idx="${idx}"></label>
            <label>Repetições<input type="text" value="${esc(ex.reps)}" data-edit-field="reps" data-idx="${idx}" placeholder="8–12"></label>
          </div>
        </div>
      </div>
      <label class="editor-label" style="margin-top:12px">Aparelho para procurar na academia
        <input type="text" value="${esc(ex.equipment)}" data-edit-field="equipment" data-idx="${idx}" placeholder="Ex.: Peck deck, polia alta, banco inclinado…"></label>
      <label class="editor-label" style="margin-top:12px">Como faz (um passo por linha)
        <textarea rows="3" data-edit-field="steps" data-idx="${idx}" placeholder="Passo 1&#10;Passo 2&#10;Passo 3">${esc((ex.steps||[]).join("\n"))}</textarea></label>
      <div class="editor-actions">
        <button class="btn" data-swap-ex="${idx}">🔁 Trocar exercício</button>
        <button class="btn danger" data-remove-ex="${idx}">🗑 Remover</button>
      </div>
      <div class="editor-actions" style="margin-top:8px">
        <button class="btn secondary" data-move-ex="-1" data-idx="${idx}" ${idx===0?"disabled":""} aria-label="Mover para cima">↑ Subir</button>
        <button class="btn secondary" data-move-ex="1" data-idx="${idx}" ${idx===plan.exercises.length-1?"disabled":""} aria-label="Mover para baixo">↓ Descer</button>
      </div>
    </div>`).join("");
  return `<button class="btn secondary" data-editor-back="1">← Voltar</button>
  <h1 style="margin-top:14px">Editar treinos</h1>
  <div class="muted" style="margin-bottom:14px">Troque os exercícios quando quiser — por exemplo, depois de uns 3 meses. Tudo salva sozinho neste aparelho, sem apagar seu histórico, peso e medidas.</div>
  <div class="tabs editor-tabs">${tabs}</div>
  <div class="muted" style="margin-bottom:12px">${esc(plan.muscles)} · ${esc(plan.duration)} · ${plan.exercises.length} exercícios</div>
  ${items || '<div class="card muted">Nenhum exercício neste treino. Adicione o primeiro abaixo.</div>'}
  <button class="btn block" id="addExerciseBtn">＋ Adicionar exercício (ver catálogo)</button>
  <button class="btn secondary block" id="restorePlanBtn" style="margin-top:10px">↺ Restaurar ${esc(plan.name)} original</button>`;
}

/* ---------- Catálogo de exercícios (trocar/adicionar) ---------- */
let catalogState = null; // { mode: "swap"|"add", planId, index, group, query }
function openCatalog(mode, index) {
  catalogState = { mode, planId: editorPlanId, index: (index == null ? null : index), group: "compativeis", query: "" };
  render();
}
function catalogThumb(item) {
  const images = window.EXERCISE_IMAGES || {};
  const matched = matchImageId(item.name);
  if (matched && images[matched]) return `<img class="catalog-thumb" alt="${esc(item.name)}" src="${images[matched]}">`;
  return `<div class="catalog-thumb catalog-placeholder" aria-hidden="true">🏋</div>`;
}
function catalogListHtml() {
  const plan = state.plans[catalogState.planId];
  const list = filterCatalog(catalogState.planId, catalogState.group, catalogState.query);
  if (!list.length) return `<div class="card muted">Nenhum exercício encontrado para essa busca. Tente outro nome ou toque em “Todos os grupos”.</div>`;
  let html = "", lastGroup = null;
  list.forEach(item => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      const count = list.filter(e => e.group === item.group).length;
      html += `<h2 class="catalog-group">${esc(item.group)} <span class="muted">(${count})</span></h2>`;
    }
    const already = plan.exercises.some(e => normalizeCatalogText(e.name) === normalizeCatalogText(item.name));
    html += `<button class="catalog-item" data-catalog-pick="${esc(item.name)}">
      ${catalogThumb(item)}
      <span class="grow">
        <span class="catalog-name">${esc(item.name)}${already ? ' <span class="badge pending">já está no treino</span>' : ""}</span>
        <span class="catalog-meta">${esc(item.group)} · ${item.sets} séries × ${esc(item.reps)} reps</span>
        <span class="catalog-meta">🏋 ${esc(item.equipment)}</span>
      </span>
      <span class="catalog-pick">${catalogState.mode === "swap" ? "Trocar" : "Adicionar"}</span>
    </button>`;
  });
  return html;
}
function viewCatalog() {
  const plan = state.plans[catalogState.planId];
  const compat = catalogGroupsForPlan(catalogState.planId);
  const current = catalogState.mode === "swap" ? plan.exercises[catalogState.index] : null;
  const chip = (value, label) =>
    `<button class="chip ${catalogState.group===value?"active":""}" data-catalog-group="${esc(value)}">${esc(label)}</button>`;
  const chips = chip("compativeis", plan.id.startsWith("superior") ? "Superior + abdômen" : "Inferior + abdômen")
    + compat.map(g => chip(g, g)).join("")
    + chip("todos", "Todos os grupos");
  const total = filterCatalog(catalogState.planId, catalogState.group, catalogState.query).length;
  return `<button class="btn secondary" data-catalog-back="1">← Voltar ao editor</button>
  <h1 style="margin-top:14px">${catalogState.mode === "swap" ? "Trocar exercício" : "Adicionar exercício"}</h1>
  <div class="muted" style="margin-bottom:12px">${catalogState.mode === "swap" && current
    ? `Você está trocando “${esc(current.name)}” do ${esc(plan.name)}. Toque num exercício da lista para colocar no lugar dele — séries e repetições atuais são mantidas e continuam editáveis.`
    : `Escolha um exercício para entrar no ${esc(plan.name)}. Ele entra com séries e repetições sugeridas, editáveis depois.`}</div>
  <input id="catalogSearch" type="search" placeholder="🔎 Buscar exercício ou aparelho…" value="${esc(catalogState.query)}" autocomplete="off">
  <div class="chips">${chips}</div>
  <div class="muted" id="catalogCount">${total} exercício(s) na lista</div>
  <div id="catalogList">${catalogListHtml()}</div>
  <button class="btn secondary block" id="catalogCustomBtn" style="margin-top:16px">✏️ Criar exercício personalizado</button>`;
}
function applyCatalogPick(item) {
  const plan = state.plans[catalogState.planId];
  const exercise = {
    id: slugifyName(item.name) + "-" + Date.now().toString(36),
    name: item.name,
    sets: item.sets, reps: item.reps,
    equipment: item.equipment, steps: item.steps.slice(),
    imageId: matchImageId(item.name)
  };
  if (catalogState.mode === "swap" && plan.exercises[catalogState.index]) {
    const old = plan.exercises[catalogState.index];
    exercise.sets = old.sets; exercise.reps = old.reps; // mantém o esquema atual, editável depois
    plan.exercises[catalogState.index] = exercise;
    toast(`Trocado para ${item.name} ✓`);
  } else {
    plan.exercises.push(exercise);
    toast(`${item.name} adicionado ao ${plan.name} ✓`);
  }
  afterPlanEdit(catalogState.planId);
  catalogState = null;
  render();
}
function bindCatalog() {
  document.querySelectorAll("[data-catalog-back]").forEach(b => b.onclick = () => { catalogState = null; render(); });
  document.querySelectorAll("[data-catalog-group]").forEach(b => b.onclick = () => {
    catalogState.group = b.dataset.catalogGroup; render();
  });
  const search = document.getElementById("catalogSearch");
  if (search) search.oninput = () => {
    catalogState.query = search.value;
    const listEl = document.getElementById("catalogList");
    const countEl = document.getElementById("catalogCount");
    if (listEl) listEl.innerHTML = catalogListHtml();
    if (countEl) countEl.textContent =
      filterCatalog(catalogState.planId, catalogState.group, catalogState.query).length + " exercício(s) na lista";
    bindCatalogPicks();
  };
  bindCatalogPicks();
  const custom = document.getElementById("catalogCustomBtn");
  if (custom) custom.onclick = () => {
    const plan = state.plans[catalogState.planId];
    const blank = { id: "custom-" + Date.now(), name: "Novo exercício", sets: 3, reps: "8–12",
      equipment: "", steps: [], imageId: null };
    if (catalogState.mode === "swap" && plan.exercises[catalogState.index]) {
      blank.sets = plan.exercises[catalogState.index].sets;
      blank.reps = plan.exercises[catalogState.index].reps;
      plan.exercises[catalogState.index] = blank;
    } else {
      plan.exercises.push(blank);
    }
    afterPlanEdit(catalogState.planId);
    catalogState = null;
    toast("Exercício personalizado criado — edite o nome dele");
    render();
  };
}
function bindCatalogPicks() {
  document.querySelectorAll("[data-catalog-pick]").forEach(b => b.onclick = () => {
    const item = CATALOG.find(e => e.name === b.dataset.catalogPick);
    if (item) applyCatalogPick(item);
  });
}

function viewNutricao() {
  const n = state.nutrition, k = dateKey(today);
  const eaten = mealsForProfile().filter(m => state.meals[k] && state.meals[k][m.id]).reduce((s,m) => s+m.kcal, 0);
  const bar = (label, val, max, unit) => `<div class="bar-row"><div class="row"><span>${label}</span><span class="muted">${val}${unit} / ${max}${unit}</span></div>
    <div class="progress"><div style="width:${Math.min(100, max?val/max*100:0)}%"></div></div></div>`;
  const meals = mealsForProfile().map(m => {
    const done = !!(state.meals[k] && state.meals[k][m.id]);
    return `<div class="meal ${done?"done":""}"><input type="checkbox" data-meal="${m.id}" ${done?"checked":""}>
      <div class="grow"><div class="meal-name"><b>${m.time}</b> — ${esc(m.name)}</div><div class="muted">${m.kcalLabel}</div></div></div>`;
  }).join("");
  return `<h1>Nutrição</h1>
  <div class="card"><h3>Metas diárias</h3>
    ${bar("Calorias (estimado pelo cardápio)", eaten, n.kcal, " kcal")}
    ${bar("Proteína", Math.round(eaten/n.kcal*n.protein)||0, n.protein, "g")}
    ${bar("Carboidratos", Math.round(eaten/n.kcal*n.carbs)||0, n.carbs, "g")}
    ${bar("Gorduras", Math.round(eaten/n.kcal*n.fat)||0, n.fat, "g")}
  </div>
  <h2>Cardápio do dia</h2>${meals}
  <h2>Ajustar metas</h2>
  <div class="card"><div class="form-grid">
    <label>Calorias (kcal)<input type="number" id="nKcal" value="${n.kcal}"></label>
    <label>Proteína (g)<input type="number" id="nProtein" value="${n.protein}"></label>
    <label>Carboidratos (g)<input type="number" id="nCarbs" value="${n.carbs}"></label>
    <label>Gorduras (g)<input type="number" id="nFat" value="${n.fat}"></label>
  </div><button class="btn block" id="nSave" style="margin-top:14px">Salvar metas</button></div>`;
}

function chartHtml(points, unit) {
  if (!points.length) return `<div class="muted">Nenhum registro ainda.</div>`;
  const vals = points.map(p => p.v), min = Math.min(...vals), max = Math.max(...vals);
  const range = (max - min) || 1;
  return `<div class="chart">${points.map(p =>
    `<div class="col"><span>${p.v}${unit}</span><div class="bar" style="height:${20 + (p.v-min)/range*70}%"></div><span>${p.label}</span></div>`).join("")}</div>`;
}
function viewProgresso() {
  const tabs = [["peso","Peso"],["cargas","Cargas"],["medidas","Medidas"]]
    .map(([id,label]) => `<button data-ptab="${id}" class="${progressTab===id?"active":""}">${label}</button>`).join("");
  let body = "";
  if (progressTab === "peso") {
    const pts = state.weights.slice(-10).map(w => ({ v: w.kg, label: fmtDate(parseKey(w.date)).split(",")[1] || w.date.slice(5) }));
    const first = state.weights[0], last = state.weights[state.weights.length-1];
    body = `<div class="card"><h3>Evolução do peso</h3>${chartHtml(pts,"kg")}
      <div class="muted" style="margin-top:10px">${first && last && first !== last ? `Variação: ${(last.kg-first.kg>=0?"+":"")}${(last.kg-first.kg).toFixed(1).replace(".",",")} kg desde o primeiro registro.` : "Registre seu peso na tela Início para ver a evolução."}</div></div>`;
  } else if (progressTab === "cargas") {
    const best = {};
    Object.values(state.workouts).forEach(w => w.exercises.forEach(e => {
      const load = parseFloat(e.load);
      if (!isNaN(load) && load > 0 && (!best[e.id] || load > best[e.id])) best[e.id] = load;
    }));
    const rows = Object.entries(best).sort((a,b) => b[1]-a[1]).map(([id,load]) => {
      const ex = findExercise(id);
      return `<div class="row" style="justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border)"><span>${esc(ex?ex.name:id)}</span><b>${load} kg</b></div>`;
    }).join("");
    body = `<div class="card"><h3>Maior carga registrada</h3>${rows || '<div class="muted">Preencha a carga nos exercícios do treino para acompanhar aqui.</div>'}</div>`;
  } else {
    const last = state.measures[state.measures.length-1];
    const pts = state.measures.filter(m => m.waist).slice(-10).map(m => ({ v: m.waist, label: m.date.slice(5) }));
    body = `<div class="card"><h3>Cintura (cm)</h3>${chartHtml(pts,"")}
      ${last ? `<div class="muted" style="margin-top:10px">Último registro (${fmtDate(parseKey(last.date))}): cintura ${last.waist||"—"} cm · braço ${last.arm||"—"} cm · peito ${last.chest||"—"} cm · coxa ${last.thigh||"—"} cm</div>` : ""}</div>
    <div class="card"><h3>Registrar medidas</h3><div class="form-grid">
      <label>Cintura (cm)<input type="number" step="0.5" id="mWaist"></label>
      <label>Braço (cm)<input type="number" step="0.5" id="mArm"></label>
      <label>Peito (cm)<input type="number" step="0.5" id="mChest"></label>
      <label>Coxa (cm)<input type="number" step="0.5" id="mThigh"></label>
    </div><button class="btn block" id="mSave" style="margin-top:14px">Salvar medidas</button></div>`;
  }
  return `<h2>Progresso</h2><div class="tabs">${tabs}</div>${body}`;
}

function viewPerfil() {
  const p = state.profile;
  return `<h1>Perfil</h1>
  <div class="card"><h3>Quem está usando?</h3>
    <div class="muted" style="margin-bottom:12px">Troque de perfil sem misturar os dados: treinos, histórico, peso, medidas e nutrição são separados.</div>
    ${profileSwitcherHtml()}
  </div>
  <div class="card"><div class="row"><div style="font-size:44px">${activeProfileId==="ela" ? "🌸" : "👤"}</div><div>
    <h3>${esc(p.name)}</h3><div class="muted">${p.age} anos · ${String(p.height).replace(".",",")} m · ${esc(p.focus)}</div>
    <div class="muted">${p.daysPerWeek} dias/semana · plano de ${p.weeks} semanas · semana ${weekNumber()}</div></div></div></div>
  <div class="card"><h3>Editar perfil e metas</h3><div class="form-grid">
    <label>Nome<input id="pName" value="${esc(p.name)}"></label>
    <label>Idade<input type="number" id="pAge" value="${p.age}"></label>
    <label>Altura (m)<input type="number" step="0.01" id="pHeight" value="${p.height}"></label>
    <label>Foco<input id="pFocus" value="${esc(p.focus)}"></label>
    <label>Peso inicial (kg)<input type="number" step="0.1" id="pInitial" value="${p.initialWeight}"></label>
    <label>Peso desejado (kg)<input type="number" step="0.1" id="pGoal" value="${p.goalWeight}"></label>
    <label>Dias de treino/semana<input type="number" id="pDays" value="${p.daysPerWeek}"></label>
    <label>Duração do plano (semanas)<input type="number" id="pWeeks" value="${p.weeks}"></label>
  </div><button class="btn block" id="pSave" style="margin-top:14px">Salvar perfil</button></div>
  ${viewProgresso()}
  <h2>Backup</h2>
  <div class="card"><div class="muted" style="margin-bottom:12px">Exporte seus dados em JSON para guardar ou levar para outro aparelho. Importar substitui os dados atuais.</div>
    <div class="row"><button class="btn grow" id="exportBtn">Exportar backup</button>
    <label class="btn secondary grow" style="text-align:center">Importar backup<input type="file" id="importFile" accept="application/json" class="hidden"></label></div></div>`;
}

/* ---------- Render e eventos ---------- */
let detailKey = null;
function render() {
  const app = document.getElementById("app");
  document.getElementById("todayLabel").textContent =
    today.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
  document.querySelectorAll("#bottomnav button").forEach(b =>
    b.classList.toggle("active", b.dataset.view === view && !detailKey));
  app.innerHTML = !profileChosen ? viewProfileChooser()
    : editingPlans ? (catalogState ? viewCatalog() : viewEditor())
    : detailKey ? viewWorkoutDetail(detailKey)
    : view === "inicio" ? viewInicio()
    : view === "calendario" ? viewCalendario()
    : view === "treinos" ? viewTreinos()
    : view === "nutricao" ? viewNutricao()
    : viewPerfil();
  window.scrollTo(0, 0);
  bind();
  updateRestTimerUI();
}
function openExerciseModal(id) {
  const ex = findExercise(id);
  if (!ex) return;
  document.getElementById("modalContent").innerHTML = `
    ${imgTag(ex)}
    <h2 style="margin-top:14px">${esc(ex.name)}</h2>
    <div class="equipment"><b>Aparelho para procurar:</b><br>${esc(ex.equipment) || "Não informado — você pode preencher em Treinos → Editar treinos."}</div>
    <h3>Como faz</h3>
    ${(ex.steps && ex.steps.length)
      ? `<ol class="steps">${ex.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`
      : `<div class="muted" style="margin-bottom:14px">Sem instruções ainda — adicione em Treinos → Editar treinos.</div>`}
    <button class="btn block" id="modalOk">Entendi, bora treinar</button>`;
  document.getElementById("modal").classList.remove("hidden");
  document.getElementById("modalOk").onclick = closeModal;
}
function closeModal() { document.getElementById("modal").classList.add("hidden"); }
document.getElementById("modalClose").onclick = closeModal;
document.getElementById("modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
/* Histórico interno de abas para o botão voltar do Android:
   Treinos -> Nutrição -> voltar = Treinos (em vez de sair do app). */
const navHistory = [];
document.querySelectorAll("#bottomnav button").forEach(b => b.onclick = () => {
  const next = b.dataset.view;
  const current = editingPlans || detailKey ? "treinos" : view;
  if (next !== current) navHistory.push(current);
  view = next; detailKey = null; editingPlans = false; catalogState = null; render();
});

function bind() {
  document.querySelectorAll("[data-choose-profile]").forEach(b => b.onclick = () => chooseProfile(b.dataset.chooseProfile));
  document.querySelectorAll("[data-open-workout]").forEach(b => b.onclick = () => { detailKey = b.dataset.openWorkout; render(); });
  document.querySelectorAll("[data-back]").forEach(b => b.onclick = () => { detailKey = null; view = b.dataset.back; render(); });
  document.querySelectorAll("[data-ex]").forEach(el => el.onclick = () => openExerciseModal(el.dataset.ex));

  const editBtn = document.getElementById("editPlansBtn");
  if (editBtn) editBtn.onclick = () => { editingPlans = true; detailKey = null; render(); };
  document.querySelectorAll("[data-editor-back]").forEach(b => b.onclick = () => { editingPlans = false; catalogState = null; view = "treinos"; render(); });
  if (editingPlans && catalogState) bindCatalog();
  document.querySelectorAll("[data-editor-plan]").forEach(b => b.onclick = () => { editorPlanId = b.dataset.editorPlan; render(); });
  if (editingPlans) {
    const plan = state.plans[editorPlanId];
    document.querySelectorAll("[data-edit-field]").forEach(inp => inp.onchange = () => {
      const ex = plan.exercises[+inp.dataset.idx], field = inp.dataset.editField;
      if (!ex) return;
      if (field === "name") {
        ex.name = inp.value.trim() || ex.name;
        ex.imageId = matchImageId(ex.name); // foto nova pelo nome, ou placeholder
        afterPlanEdit(editorPlanId); toast("Exercício atualizado ✓"); render();
      } else if (field === "sets") {
        ex.sets = Math.max(1, Math.min(10, parseInt(inp.value, 10) || ex.sets));
        inp.value = ex.sets; afterPlanEdit(editorPlanId);
      } else if (field === "steps") {
        ex.steps = inp.value.split("\n").map(s => s.trim()).filter(Boolean);
        afterPlanEdit(editorPlanId);
      } else {
        ex[field] = inp.value; afterPlanEdit(editorPlanId);
      }
    });
    document.querySelectorAll("[data-move-ex]").forEach(b => b.onclick = () => {
      const i = +b.dataset.idx, j = i + (+b.dataset.moveEx);
      if (j < 0 || j >= plan.exercises.length) return;
      [plan.exercises[i], plan.exercises[j]] = [plan.exercises[j], plan.exercises[i]];
      afterPlanEdit(editorPlanId); render();
    });
    document.querySelectorAll("[data-remove-ex]").forEach(b => b.onclick = () => {
      const ex = plan.exercises[+b.dataset.removeEx];
      if (plan.exercises.length <= 1) return toast("O treino precisa de pelo menos 1 exercício");
      if (!confirm(`Remover "${ex.name}" do ${plan.name}? Seu histórico continua salvo.`)) return;
      plan.exercises.splice(+b.dataset.removeEx, 1);
      afterPlanEdit(editorPlanId); toast("Exercício removido"); render();
    });
    document.querySelectorAll("[data-swap-ex]").forEach(b => b.onclick = () => openCatalog("swap", +b.dataset.swapEx));
    const addBtn = document.getElementById("addExerciseBtn");
    if (addBtn) addBtn.onclick = () => openCatalog("add", null);
    const restoreBtn = document.getElementById("restorePlanBtn");
    if (restoreBtn) restoreBtn.onclick = () => {
      if (!confirm(`Restaurar o ${plan.name} original? As suas edições neste treino serão substituídas. Histórico, peso e medidas continuam salvos.`)) return;
      state.plans[editorPlanId] = JSON.parse(JSON.stringify(defaultPlansFor(activeProfileId)[editorPlanId]));
      afterPlanEdit(editorPlanId); toast(`${plan.name} restaurado ✓`); render();
    };
  }

  const wBtn = document.getElementById("weightBtn");
  if (wBtn) wBtn.onclick = () => {
    const v = parseFloat(document.getElementById("weightInput").value);
    if (!v || v < 30 || v > 300) return toast("Informe um peso válido");
    const k = dateKey(today);
    state.weights = state.weights.filter(w => w.date !== k);
    state.weights.push({ date: k, kg: v });
    state.weights.sort((a,b) => a.date.localeCompare(b.date));
    save(); toast("Peso registrado ✓"); render();
  };

  const prev = document.getElementById("calPrev"), next = document.getElementById("calNext");
  if (prev) prev.onclick = () => { calCursor.setMonth(calCursor.getMonth()-1); render(); };
  if (next) next.onclick = () => { calCursor.setMonth(calCursor.getMonth()+1); render(); };
  document.querySelectorAll("[data-cal-day]").forEach(b => b.onclick = () => { selectedKey = b.dataset.calDay; render(); });

  if (detailKey) {
    const w = ensureWorkout(detailKey);
    document.querySelectorAll("[data-ex-done]").forEach(cb => cb.onchange = () => {
      w.exercises[+cb.dataset.exDone].done = cb.checked; save(); render();
      if (cb.checked) startRestTimer(restSelectedSeconds());
    });
    document.querySelectorAll("[data-rest-seconds]").forEach(b => b.onclick = () => {
      state.restSeconds = +b.dataset.restSeconds; save(); render();
    });
    const restStart = document.getElementById("restStartBtn");
    if (restStart) restStart.onclick = () => startRestTimer(restSelectedSeconds());
    document.querySelectorAll("[data-rest-start]").forEach(b => b.onclick = () => startRestTimer(restSelectedSeconds()));
    document.querySelectorAll("[data-ex-field]").forEach(inp => inp.onchange = () => {
      w.exercises[+inp.dataset.idx][inp.dataset.exField] = inp.value; save();
    });
    const fin = document.getElementById("finishBtn");
    if (fin) fin.onclick = () => {
      w.done = !w.done;
      w.finishedAt = w.done ? new Date().toISOString() : null;
      save(); toast(w.done ? "Treino salvo no histórico 💪" : "Treino reaberto"); render();
    };
  }

  document.querySelectorAll("[data-meal]").forEach(cb => cb.onchange = () => {
    const k = dateKey(today);
    state.meals[k] = state.meals[k] || {};
    state.meals[k][cb.dataset.meal] = cb.checked; save(); render();
  });
  const nSave = document.getElementById("nSave");
  if (nSave) nSave.onclick = () => {
    state.nutrition = { kcal: +document.getElementById("nKcal").value || 2800,
      protein: +document.getElementById("nProtein").value || 140,
      carbs: +document.getElementById("nCarbs").value || 380,
      fat: +document.getElementById("nFat").value || 80 };
    save(); toast("Metas salvas ✓"); render();
  };

  document.querySelectorAll("[data-ptab]").forEach(b => b.onclick = () => { progressTab = b.dataset.ptab; render(); });
  const mSave = document.getElementById("mSave");
  if (mSave) mSave.onclick = () => {
    const num = id => { const v = parseFloat(document.getElementById(id).value); return isNaN(v) ? null : v; };
    const entry = { date: dateKey(today), waist: num("mWaist"), arm: num("mArm"), chest: num("mChest"), thigh: num("mThigh") };
    if (!entry.waist && !entry.arm && !entry.chest && !entry.thigh) return toast("Informe ao menos uma medida");
    state.measures = state.measures.filter(m => m.date !== entry.date);
    state.measures.push(entry); save(); toast("Medidas salvas ✓"); render();
  };

  const pSave = document.getElementById("pSave");
  if (pSave) pSave.onclick = () => {
    const p = state.profile;
    p.name = document.getElementById("pName").value || p.name;
    p.age = +document.getElementById("pAge").value || p.age;
    p.height = +document.getElementById("pHeight").value || p.height;
    p.focus = document.getElementById("pFocus").value || p.focus;
    p.initialWeight = +document.getElementById("pInitial").value || p.initialWeight;
    p.goalWeight = +document.getElementById("pGoal").value || p.goalWeight;
    p.daysPerWeek = +document.getElementById("pDays").value || p.daysPerWeek;
    p.weeks = +document.getElementById("pWeeks").value || p.weeks;
    save(); toast("Perfil salvo ✓"); render();
  };

  const exp = document.getElementById("exportBtn");
  if (exp) exp.onclick = () => {
    const payload = Object.assign({}, state, { _profileId: activeProfileId });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `meu-shape-backup-${activeProfileId}-${dateKey(today)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
  };
  const imp = document.getElementById("importFile");
  if (imp) imp.onchange = () => {
    const file = imp.files[0]; if (!file) return;
    file.text().then(text => {
      try {
        const data = JSON.parse(text);
        if (!data || typeof data !== "object" || !data.profile) throw new Error("inválido");
        const backupProfile = data._profileId;
        delete data._profileId;
        if (backupProfile && backupProfile !== activeProfileId &&
            !confirm("Este backup é do perfil " + profileDisplayName(backupProfile) +
                     ". Importar mesmo assim no perfil " + profileDisplayName(activeProfileId) +
                     "? Os dados atuais deste perfil serão substituídos.")) return;
        state = Object.assign(defaultState(activeProfileId), data);
        save(); toast("Backup importado ✓"); render();
      } catch (e) { toast("Arquivo de backup inválido"); }
    });
  };
}

/* ---------- Android nativo (Capacitor): barras escuras + botão voltar ---------- */
function modalOpen() {
  const m = document.getElementById("modal");
  return m && !m.classList.contains("hidden");
}
/* Retorna true se tratou o voltar dentro do app; false = pode sair. */
function handleBackButton() {
  if (modalOpen()) { closeModal(); return true; }
  if (catalogState) { catalogState = null; render(); return true; }
  if (editingPlans) { editingPlans = false; view = "treinos"; render(); return true; }
  if (detailKey) { detailKey = null; render(); return true; }
  while (navHistory.length) {
    const prev = navHistory.pop();
    if (prev && prev !== view) { view = prev; render(); return true; }
  }
  if (view !== "inicio") { view = "inicio"; render(); return true; }
  return false;
}
(function setupNative() {
  const plugins = (window.Capacitor && window.Capacitor.Plugins) || {};
  try {
    if (plugins.StatusBar) {
      plugins.StatusBar.setStyle({ style: "DARK" }); // texto claro sobre fundo escuro
      plugins.StatusBar.setBackgroundColor({ color: "#0b1220" });
      plugins.StatusBar.setOverlaysWebView({ overlay: false });
    }
  } catch (e) { /* fora do Android, ignora */ }
  try {
    if (plugins.App && plugins.App.addListener) {
      plugins.App.addListener("backButton", () => {
        if (!handleBackButton() && plugins.App.exitApp) plugins.App.exitApp();
      });
    }
  } catch (e) { /* fora do Android, ignora */ }
})();
render();
