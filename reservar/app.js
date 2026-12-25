/* Iguaçu Executive Transfer — página de reservas.
   Os preços exibidos vêm da API. O valor final é SEMPRE recalculado no servidor ao enviar o pedido. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var T = {
    pt: {
      eyebrow: "Reserva online · Preço fechado na hora",
      passos: ["Escolha o serviço", "Data, passageiros e categoria", "Envie e confirmamos no WhatsApp"],
      benef: [["Preço fechado", "Você vê o valor antes de reservar. Sem taxímetro e sem surpresa."], ["Motorista profissional", "Atendimento discreto, carro limpo e pontualidade combinada."], ["Cancelamento grátis", "Até {h} h antes da viagem, sem custo."], ["3 países", "Brasil, Argentina e Paraguai com travessia de fronteira."]],
      busca: "Buscar serviço, cidade ou passeio", ordem: "Ordenar", o_rec: "Recomendados", o_menor: "Menor preço", o_maior: "Maior preço", o_az: "Nome (A–Z)",
      paxF: "Pessoas", p_any: "Qualquer", p_4: "Até 4", p_6: "5 ou 6", p_7: "7 ou mais",
      nRes: "{n} serviços", nada: "Nenhum serviço encontrado com esses filtros.", limpar: "Limpar filtros",
      arTit: "Este endereço fica na Argentina.", arTxt: "Para Puerto Iguazú o serviço é outro, com travessia da fronteira.", arBtn: "Trocar para o serviço certo", e_destino_argentina: "O endereço fica na Argentina: escolha o serviço para Puerto Iguazú.", b_top: "Mais procurado", b_espera: "Espera {n} h", b_fronteira: "Fronteira", b_hora: "Pacote 5 h", b_dia: "Dia inteiro", b_ida: "Só ida", b_iv: "Ida e volta",
      calcTit: "Não achou seu trajeto?", calcDesc: "Em breve: calcule pelo endereço de saída e destino. Por enquanto, peça a cotação no WhatsApp.", calcBtn: "Cotar no WhatsApp", calcDesc2: "Digite de onde sai e para onde vai: o preço fechado de cada categoria aparece na hora.", calcBtn2: "Calcular preço", ctaKm: "Outro destino? Veja o preço na hora", ctaKmSub: "Qualquer cidade no Brasil, Argentina ou Paraguai, saindo ou chegando em Foz do Iguaçu.", kmDe: "Saindo de", kmPara: "Indo para", kmDataVolta: "Data da volta", kmHoraVolta: "Horário da volta", kmVoltaDica: "Volta no mesmo dia: o motorista espera até {h} h no destino. Volta em outro dia: buscamos você na data e horário marcados.", kmCalc: "Calculando o preço…", kmOk: "Trajeto confirmado", kmOkIV: "Trajeto confirmado · ida e volta", kmPorTrecho: "km por trecho", kmTotal: "km", e_volta_falta: "Informe a data e o horário da volta", e_volta_antes: "A volta precisa ser depois da ida", voltaTxt: "Volta", kmPh: "Cidade, hotel ou endereço", kmIdaVolta: "Ida e volta (com até {h} h de espera no destino)", kmInfo: "{km} km pela estrada · cerca de {t}", kmInfoIV: "{km} km por trecho (ida e volta) · cerca de {t} cada", kmFora: "Inclui a travessia da fronteira.", kmRegras: "Preço fechado por veículo, com pedágios. Saída ou destino na região de Foz do Iguaçu.", kmBusca: "Buscando…", kmNada: "Nenhum lugar encontrado. Tente o nome da cidade.", e_rota_falta: "Escolha a origem e o destino na lista", e_fora_regiao: "Saída ou destino precisa ser na região de Foz do Iguaçu. Para outros trajetos, fale no WhatsApp.", e_pais_nao_atende: "Atendemos destinos no Brasil, Argentina e Paraguai.", e_km_max: "Acima de {max} km: peça a cotação no WhatsApp.", e_km_min: "Trajeto muito curto. Veja os serviços da lista.", e_rota_sem_estrada: "Não encontramos rota por estrada entre esses pontos.", e_calc_indisponivel: "Calculadora indisponível agora. Peça a cotação no WhatsApp.",
      comoTit: "Como funciona", faqTit: "Perguntas frequentes",
      faq: [["Como pago a reserva?", "Depois que confirmamos a disponibilidade, enviamos o link de pagamento pelo WhatsApp: Pix, cartão em até 3x sem juros (de 4x a 12x, com juros da operadora) ou PayPal. Categoria Comum e 7 lugares pagam 100% na reserva; Executivo e SUV podem pagar 50% de sinal."], ["Com quanta antecedência posso reservar?", "Pelo site, a partir de 1 hora antes na categoria Comum e 5 horas antes nas demais. Para viagens a outras cidades, 5 horas."], ["E se meu voo atrasar?", "Informe o número do voo na reserva: acompanhamos o horário de chegada. A primeira hora de espera após o pouso é grátis."], ["Posso cancelar?", "Sim. O cancelamento é grátis até {h} horas antes. Depois disso, devolvemos {d}% do valor pago."], ["Que documento preciso para Argentina ou Paraguai?", "Brasileiros: RG original (com menos de 10 anos) ou passaporte. Estrangeiros: passaporte. Menores de idade precisam de documentação própria."], ["O preço é por pessoa?", "Não. Todos os valores são por veículo, para o grupo inteiro, dentro da capacidade da categoria."]],
      waAjuda: "Prefere falar com a gente?", waBtn: "Chamar no WhatsApp", seg: "Preço fechado calculado na hora · dados protegidos", cob: "Valores em reais (R$), por veículo.",
      h1: "Reserve seu transfer em Foz do Iguaçu", sub: "Escolha o trajeto e a categoria do veículo. Preço fechado, calculado na hora, sem taxímetro.",
      trust: ["Preço fechado", "Cancelamento grátis até {h} h antes", "Transfer 24h com agendamento", "Argentina e Paraguai"],
      paisTit: "Para onde você vai?", p_todos: "Todos", p_br: "Brasil", p_ar: "Argentina", p_py: "Paraguai", g_todos: "Todos", g_aeroporto: "Aeroportos", g_passeios: "Cataratas e passeios", g_motorista: "Motorista à disposição", g_viagens: "Outras cidades",
      comboPasso: "Passo {i} de {n}", apartir: "a partir de", porveiculo: "por veículo", escolher: "Escolher", consulta: "Sob consulta", pedir: "Pedir cotação no WhatsApp",
      consTit: "Grupos e experiências", consDesc: "Atendimento personalizado pelo WhatsApp:",
      data: "Data", hora: "Horário", horaVoo: "Horário do voo", sentido: "Sentido", chegada: "Chegada (aeroporto → hotel)", saida: "Saída (hotel → aeroporto)", chegadaF: "Aeroporto de Foz → {d}", saidaF: "{d} → Aeroporto de Foz",
      voo: "Número do voo", localCheg: "Levar para (hotel ou endereço)", localSai: "Buscar em (hotel ou endereço)", obsItem: "Observações (opcional)", stQuando: "Quando", stOnde: "Trajeto", stQuem: "Passageiros e bagagem", stCarro: "Escolha o veículo", footSel: "Escolha o veículo", footTot: "Total deste serviço", cupom: "Cupom de desconto", cupomBtn: "Aplicar", cupomOk: "Cupom {c} aplicado: {p}% de desconto", cupomRem: "remover", desconto: "Desconto", e_cupom_invalido: "Cupom inválido", e_cupom_expirado: "Este cupom expirou", e_cupom_esgotado: "Este cupom esgotou", obsPh: "Ex.: placa com nome, parada no caminho, criança de colo", origem: "Buscar em (hotel ou endereço)", destino: "Levar para", destinoOpc: "Levar para (opcional)",
      pax: "Passageiros", malas: "Malas grandes (despachadas)", malasBordo: "Malas de bordo", mochilas: "Mochilas / bolsas", bagagens: "Bagagens", bagagensNota: "Mochilas e bolsas cabem à vontade.", malasAviso: "Atenção: são {n} malas grandes{pc}. Sedan e SUV levam até 3 com folga. Com essa bagagem, cabem melhor: {ok}. Se preferir, adicione mais um carro. Você pode reservar normalmente; nossa equipe confirma com você antes da viagem.", malasAvisoNenhum: "Atenção: são {n} malas grandes{pc}, mais do que cabe com folga em um carro. Recomendamos adicionar mais um carro. Você pode reservar normalmente; nossa equipe confirma com você antes da viagem.", pcSuf: " em cada carro", malasCard: "⚠ {n} malas: acima do porta-malas", malasTxt7: "até {n} malas grandes com até {p} passageiros ({c} com o carro cheio)", carros: "Quantidade de carros", carrosNota: "Grupo grande ou muita bagagem? Reserve mais de um carro do mesmo serviço; dividimos passageiros e malas entre eles.", maisCarro: "+ Adicionar mais 1 carro", porCarro: "{v} por carro × {n}", carroDe: "Carro {i} de {n}", e_itens_demais: "Máximo de 6 itens por reserva. Para mais carros, fale com a gente pelo WhatsApp.", cadeirinhas: "Cadeirinhas infantis (R$ {v} cada, só do Executivo para cima)", pet: "Vou levar um pet", cadNota: "Cadeirinha ou assento de elevação: recomendado para crianças até 10 anos (em transfer e táxi não é exigido por lei). Disponível do Executivo para cima, sujeito à disponibilidade na data.", incl: "Incluído: carro exclusivo para você, motorista profissional, pedágios e cancelamento grátis até 48 h antes.", inclFr: "Incluído: carro exclusivo para você, motorista profissional, travessia da fronteira com o motorista, pedágios e cancelamento grátis até 48 h antes. Ingressos dos atrativos são pagos à parte.", duvidas: "Dúvidas antes de reservar",
      horasExtras: "Horas extras de espera", horas: "Quantas horas (o pacote inclui 5 h)", dias: "Quantas diárias",
      categoria: "Categoria do veículo", ate: "até {n} passageiros", malasTxt: "{n} malas grandes + mochilas", malasMao: " + {n} de mão",
      ref: "Ex.: {m}. Modelos de referência; a categoria é garantida, o modelo não.",
      inclui: "Espera incluída: {n} h", fronteira: "Leve documento original (RG ou passaporte) para cruzar a fronteira.",
      espAero: "1 hora de espera grátis após o pouso. Depois, R$ {v} por hora.",
      add: "Adicionar à reserva", cancelar: "Cancelar", calculando: "Calculando…",
      carrinho: "Sua reserva", vazio: "Nenhum serviço adicionado ainda.", detalhes: "Ver detalhes do pacote", compartilhar: "Compartilhar este pacote", shareTit: "Link do seu pacote", shareWa: "Enviar no WhatsApp", shareEq: "Mandar para a nossa equipe", shareCopy: "Copiar link", shareCopiado: "Copiado!", shareMais: "Mais opções", shareTxt: "Montei este pacote de transfer em Foz do Iguaçu: {u}", shareEqTxt: "Olá! Montei este pacote no site e quero reservar: {u}", shareDica: "Quem abrir o link vê o mesmo pacote, com o preço recalculado na hora.", shareGerando: "Gerando link…", pacoteOk: "Pacote compartilhado: {n} serviço(s) no seu carrinho. Confira e finalize a reserva.", pacoteFalha: "Precisa de nova data ou ajuste: {l}", pacoteDesfazer: "Desfazer", pacoteErro: "Não foi possível abrir este pacote. O link pode ter expirado.", diariaNota: "Cada dia inclui {h} horas e {km} km, com combustível, pedágio, estacionamento e alimentação do motorista. Km além de {km} no dia: {v} por km nesta categoria, acertado no fim do dia.", moedaTit: "Ver também em:", moedaBrl: "Só R$", fxPag: "A cobrança é em reais. No PayPal ou no cartão internacional, o seu banco converte pela cotação do dia.", vazioTit: "Seu carrinho está vazio", vazioTxt: "Clique em Escolher num serviço e ele aparece aqui, com o preço.", vazioDica: "Dá para juntar vários num pedido só: chegada do aeroporto, passeios e a volta.", total: "Total", remover: "Remover", continuar: "Continuar", verReserva: "Finalizar →",
      dados: "Seus dados", nome: "Nome completo", email: "E-mail", tel: "Celular (WhatsApp)", pais: "País", telDica: "Escolha o país e digite o número com DDD.", telOutro: "Outro país", contatoPor: "Como prefere que a gente fale com você?", e_telefone_pais: "Confira o celular: escolha o país e digite o número completo, com DDD.", obs: "Observações (opcional)",
      pagar: "Pagamento na reserva", pSinal: "Pagar {p}% de sinal na reserva e o restante ao motorista no dia",
      pTotal: "Pagar 100% na reserva", aPagar: "A pagar na reserva", restante: "Restante no dia",
      regraPag: "Categoria Comum e 7 lugares: 100% na reserva. Executivo Luxo e viagens para outras cidades: {p}% de sinal.", regraTotal: "Nesta reserva, o pagamento é de 100% no momento da reserva.", regraSinal: "Nesta reserva, você paga o sinal agora e o restante ao motorista no dia.", regraEscolha: "Nesta reserva, você pode pagar {p}% de sinal agora e o restante ao motorista no dia, ou pagar o total.",
      pagInfo: "Depois que confirmarmos a disponibilidade, enviamos o link de pagamento (Pix, cartão em até 3x sem juros (de 4x a 12x, com juros da operadora) ou PayPal) pelo WhatsApp.",
      aceito: "Li e aceito os <a href=\"/termos.html\" target=\"_blank\">Termos de Uso</a> e a <a href=\"/privacidade.html\" target=\"_blank\">Política de Privacidade</a>. Cancelamento grátis até {h} h antes; depois disso, devolvemos {d}%.",
      enviar: "Enviar pedido de reserva", enviando: "Enviando…", enviarPagar: "Reservar e pagar", pagInfoOn: "Ao reservar, você vai para a página segura do InfinitePay para pagar por Pix ou cartão em até 3x sem juros (de 4x a 12x, com juros da operadora). A confirmação chega na hora.", okPagTit: "Reserva feita! Falta só o pagamento", okPagTxt: "Código: {c}. Estamos levando você para a página de pagamento. Se não abrir, toque no botão abaixo.", okPagBtn: "Pagar {v} agora",
      pagCom: "Como você quer pagar?", provBr: "Pix ou cartão brasileiro", provBrS: "Pix na hora ou cartão emitido no Brasil, em até 12x (InfinitePay).",
      provInt: "Cartão internacional ou PayPal", provIntS: "Para cartões emitidos fora do Brasil, sem precisar de conta PayPal. Cobrado em reais; o PayPal converte para a sua moeda.", taxaPP: "Taxa do PayPal ({p}%)",
      pagInfoInt: "Ao reservar, você vai para a página segura do PayPal. Não precisa ter conta: escolha \"Pagar com cartão de débito ou crédito\" e, no primeiro campo, selecione o país do seu cartão. Cobrado em reais (BRL); o PayPal converte para a sua moeda.",
      pendTit: "Sua reserva {c} está aguardando o pagamento", pendTxt: "Se o pagamento não deu certo, escolha uma forma de pagar:", pendX: "Fechar", pendAbrindo: "Abrindo a página de pagamento…", e_ja_pago: "Esta reserva já está paga. Obrigado!",
      okTit: "Pedido recebido!", okTxt: "Código do pedido: {c}. Vamos confirmar a disponibilidade e enviar o link de pagamento pelo WhatsApp.",
      okWa: "Enviar o pedido no WhatsApp", okNovo: "Fazer outra reserva",
      especial: "Data especial (+{p}%)", lin_base: "Serviço", lin_hora_extra: "Horas extras ({q} × {u})", lin_cadeirinha: "Cadeirinhas ({q} × {u})",
      lin_horas: "{q} horas × {u}", lin_diarias: "{q} diárias × {u}", lin_data_especial: "Data especial (+{p}%)",
      e_antecedencia: "Para esta categoria, reserve com pelo menos {horas} h de antecedência.", e_lotacao: "Até {max} passageiros",
      e_malas: "Até {max} malas grandes", e_sob_consulta: "Sob consulta", e_cadeirinha_categoria: "Cadeirinha só do Executivo para cima",
      e_pet_consulta: "Pet: consulte pelo WhatsApp", e_data_hora: "Escolha data e horário", e_categoria_nao_atende: "Indisponível",
      e_horas: "De {min} a {max} horas", e_dias: "Até {max} diárias", e_horas_extras: "Até {max} horas extras", e_data_longe: "Data muito distante",
      e_campos: "Preencha os campos obrigatórios.", dlHoje: "hoje", dlAmanha: "amanhã", dlDias: "daqui a {n} dias", dlConfira: "Confira a data:", e_cat: "Escolha a categoria do veículo.", e_nome: "Informe seu nome completo.",
      e_email: "Informe um e-mail válido.", e_telefone: "Informe um WhatsApp válido.", e_consentimento: "É preciso aceitar os termos.",
      e_verificacao: "Não conseguimos confirmar que você não é um robô. Tente de novo.", e_muitas_tentativas: "Muitos pedidos em pouco tempo. Aguarde alguns minutos.",
      e_item_invalido: "Um dos serviços ficou inválido ({m}). Remova e adicione de novo.", e_rede: "Falha de conexão. Tente de novo.",
      e_generico: "Não foi possível enviar. Tente de novo ou fale no WhatsApp.",
    },
    en: {
      eyebrow: "Online booking · Fixed price, instantly",
      passos: ["Choose the service", "Date, passengers and vehicle", "Send it and we confirm on WhatsApp"],
      benef: [["Fixed price", "See the price before you book. No meter, no surprises."], ["Professional driver", "Discreet service, clean car and agreed punctuality."], ["Free cancellation", "Up to {h} h before the trip, at no cost."], ["3 countries", "Brazil, Argentina and Paraguay, border crossing included."]],
      busca: "Search service, city or tour", ordem: "Sort", o_rec: "Recommended", o_menor: "Lowest price", o_maior: "Highest price", o_az: "Name (A–Z)",
      paxF: "People", p_any: "Any", p_4: "Up to 4", p_6: "5 or 6", p_7: "7 or more",
      nRes: "{n} services", nada: "No services match these filters.", limpar: "Clear filters",
      arTit: "This address is in Argentina.", arTxt: "Puerto Iguazú needs a different service, with the border crossing included.", arBtn: "Switch to the right service", e_destino_argentina: "This address is in Argentina: please choose the Puerto Iguazú service.", b_top: "Most popular", b_espera: "{n} h waiting", b_fronteira: "Border", b_hora: "5-hour package", b_dia: "Full day", b_ida: "One way", b_iv: "Round trip",
      calcTit: "Can't find your route?", calcDesc: "Coming soon: price by pick-up and drop-off address. For now, ask for a quote on WhatsApp.", calcBtn: "Quote on WhatsApp", calcDesc2: "Enter pick-up and destination: the fixed price of each vehicle shows up instantly.", calcBtn2: "Get price", ctaKm: "Another destination? See the price instantly", ctaKmSub: "Any city in Brazil, Argentina or Paraguay, to or from Foz do Iguaçu.", kmDe: "From", kmPara: "To", kmDataVolta: "Return date", kmHoraVolta: "Return time", kmVoltaDica: "Same-day return: the driver waits up to {h} h at the destination. Return on another day: we pick you up on the date and time chosen.", kmCalc: "Calculating the price…", kmOk: "Route confirmed", kmOkIV: "Route confirmed · round trip", kmPorTrecho: "km each way", kmTotal: "km", e_volta_falta: "Enter the return date and time", e_volta_antes: "The return must be after the outbound trip", voltaTxt: "Return", kmPh: "City, hotel or address", kmIdaVolta: "Round trip (up to {h} h waiting at destination)", kmInfo: "{km} km by road · about {t}", kmInfoIV: "{km} km each way (round trip) · about {t} each", kmFora: "Border crossing included.", kmRegras: "Fixed price per vehicle, tolls included. Pick-up or destination in the Foz do Iguaçu area.", kmBusca: "Searching…", kmNada: "No place found. Try the city name.", e_rota_falta: "Choose pick-up and destination from the list", e_fora_regiao: "Pick-up or destination must be in the Foz do Iguaçu area. For other routes, contact us on WhatsApp.", e_pais_nao_atende: "We serve Brazil, Argentina and Paraguay.", e_km_max: "Over {max} km: ask for a quote on WhatsApp.", e_km_min: "Route too short. See the services listed.", e_rota_sem_estrada: "No road route found between these points.", e_calc_indisponivel: "Calculator unavailable right now. Ask for a quote on WhatsApp.",
      comoTit: "How it works", faqTit: "FAQ",
      faq: [["How do I pay?", "Once we confirm availability, we send a payment link on WhatsApp: Pix, card or PayPal. Standard and 7-seater pay 100% at booking; Executive and SUV can pay a 50% deposit."], ["How far in advance can I book?", "Online, from 1 hour before (Standard) and 5 hours before (other vehicles). Trips to other cities: 5 hours."], ["What if my flight is delayed?", "Add your flight number: we follow the arrival time. The first hour of waiting after landing is free."], ["Can I cancel?", "Yes. Cancellation is free up to {h} hours before. After that, {d}% is refunded."], ["Which document do I need for Argentina or Paraguay?", "Foreign visitors: passport. Brazilians: original ID card (issued less than 10 years ago) or passport. Minors need their own documents."], ["Is the price per person?", "No. All prices are per vehicle, for the whole group, within the vehicle capacity."]],
      waAjuda: "Rather talk to us?", waBtn: "Chat on WhatsApp", seg: "Fixed price calculated instantly · data protected", cob: "Prices in Brazilian reais (R$), per vehicle. US$ and € amounts are approximate, at today's rate.",
      h1: "Book your transfer in Foz do Iguaçu", sub: "Choose your route and vehicle. Fixed price calculated instantly, no meter.",
      trust: ["Fixed price", "Free cancellation up to {h} h before", "24h transfers with advance booking", "Argentina & Paraguay"],
      paisTit: "Where are you going?", p_todos: "All", p_br: "Brazil", p_ar: "Argentina", p_py: "Paraguay", g_todos: "All", g_aeroporto: "Airports", g_passeios: "Falls & tours", g_motorista: "Driver at your disposal", g_viagens: "Other cities",
      comboPasso: "Step {i} of {n}", apartir: "from", porveiculo: "per vehicle", escolher: "Select", consulta: "On request", pedir: "Request a quote on WhatsApp",
      consTit: "Groups & experiences", consDesc: "Personal service via WhatsApp:",
      data: "Date", hora: "Time", horaVoo: "Flight time", sentido: "Direction", chegada: "Arrival (airport → hotel)", saida: "Departure (hotel → airport)", chegadaF: "Foz Airport → {d}", saidaF: "{d} → Foz Airport",
      voo: "Flight number", localCheg: "Drop-off (hotel or address)", localSai: "Pick-up (hotel or address)", obsItem: "Notes (optional)", stQuando: "When", stOnde: "Route", stQuem: "Passengers and luggage", stCarro: "Choose your vehicle", footSel: "Choose a vehicle", footTot: "Total for this service", cupom: "Discount code", cupomBtn: "Apply", cupomOk: "Code {c} applied: {p}% off", cupomRem: "remove", desconto: "Discount", e_cupom_invalido: "Invalid code", e_cupom_expirado: "This code has expired", e_cupom_esgotado: "This code is no longer available", obsPh: "E.g.: name sign, stop on the way, infant", origem: "Pick-up (hotel or address)", destino: "Drop-off", destinoOpc: "Drop-off (optional)",
      pax: "Passengers", malas: "Large suitcases (checked)", malasBordo: "Carry-on suitcases", mochilas: "Backpacks / bags", bagagens: "Luggage", bagagensNota: "Backpacks and bags are no problem.", malasAviso: "Please note: {n} large suitcases{pc}. Sedans and SUVs fit up to 3 comfortably. For this luggage, these fit better: {ok}. You can also add another car. You can still book; our team will confirm with you before the trip.", malasAvisoNenhum: "Please note: {n} large suitcases{pc}, more than one car fits comfortably. We recommend adding another car. You can still book; our team will confirm with you before the trip.", pcSuf: " per car", malasCard: "⚠ {n} suitcases: more than the trunk fits", malasTxt7: "up to {n} large suitcases with up to {p} passengers ({c} when full)", carros: "Number of cars", carrosNota: "Large group or lots of luggage? Book more than one car for the same service; we split passengers and luggage between them.", maisCarro: "+ Add 1 more car", porCarro: "{v} per car × {n}", carroDe: "Car {i} of {n}", e_itens_demais: "Up to 6 items per booking. For more cars, message us on WhatsApp.", cadeirinhas: "Child car seats (R$ {v} each, Executive and above only)", pet: "I'm bringing a pet", cadNota: "Child seat or booster: recommended for children up to 10 years old (not required by law in transfers and taxis). Available from Executive upwards, subject to availability on the date.", incl: "Included: private car just for you, professional driver, tolls and free cancellation up to 48 h before.", inclFr: "Included: private car just for you, professional driver, border crossing with the driver, tolls and free cancellation up to 48 h before. Attraction tickets are paid separately.", duvidas: "Questions before booking",
      horasExtras: "Extra waiting hours", horas: "How many hours (package includes 5 h)", dias: "How many days",
      categoria: "Vehicle category", ate: "up to {n} passengers", malasTxt: "{n} large suitcases + backpacks", malasMao: " + {n} carry-on",
      ref: "E.g. {m}. Reference models; the category is guaranteed, the model is not.",
      inclui: "Waiting included: {n} h", fronteira: "Bring your original passport or ID to cross the border.",
      espAero: "1 hour free waiting after landing. After that, R$ {v} per hour.",
      add: "Add to booking", cancelar: "Cancel", calculando: "Calculating…",
      carrinho: "Your booking", vazio: "No services added yet.", detalhes: "See package details", compartilhar: "Share this package", shareTit: "Your package link", shareWa: "Send on WhatsApp", shareEq: "Send to our team", shareCopy: "Copy link", shareCopiado: "Copied!", shareMais: "More options", shareTxt: "I put together this transfer package in Foz do Iguaçu: {u}", shareEqTxt: "Hello! I put together this package on the website and want to book it: {u}", shareDica: "Anyone who opens the link sees the same package, with the price recalculated instantly.", shareGerando: "Creating link…", pacoteOk: "Shared package: {n} service(s) in your cart. Review and complete your booking.", pacoteFalha: "Needs a new date or a change: {l}", pacoteDesfazer: "Undo", pacoteErro: "This package could not be opened. The link may have expired.", diariaNota: "Each day includes {h} hours and {km} km, with fuel, tolls, parking and the driver's meals. Km beyond {km} in a day: {v} per km in this vehicle, settled at the end of the day.", moedaTit: "Also show in:", moedaBrl: "R$ only", fxPag: "You are charged in Brazilian reais. With PayPal or an international card, your bank converts at the day's rate.", vazioTit: "Your cart is empty", vazioTxt: "Click Choose on a service and it shows up here, with the price.", vazioDica: "You can combine several in one booking: airport arrival, tours and the return.", total: "Total", remover: "Remove", continuar: "Continue", verReserva: "Checkout →",
      dados: "Your details", nome: "Full name", email: "Email", tel: "Mobile phone", pais: "Country", telDica: "Choose your country and type your number. No need for the + code.", telOutro: "Other country", contatoPor: "How should we contact you?", e_telefone_pais: "Please check your phone: choose the country and type the full number, including area code.", obs: "Notes (optional)",
      pagar: "Payment at booking", pSinal: "Pay a {p}% deposit at booking and the rest to the driver on the day",
      pTotal: "Pay 100% at booking", aPagar: "Due at booking", restante: "Due on the day",
      regraPag: "Standard and 7-seater: 100% at booking. Luxury and trips to other cities: {p}% deposit.", regraTotal: "For this booking, 100% is paid when you book.", regraSinal: "For this booking, you pay a deposit now and the rest to the driver on the day.", regraEscolha: "For this booking, you can pay a {p}% deposit now and the rest to the driver on the day, or pay in full.",
      pagInfo: "Once we confirm availability, we'll send you a payment link (Pix, card or PayPal) on WhatsApp.",
      aceito: "I have read and accept the <a href=\"/termos.html\" target=\"_blank\">Terms</a> and the <a href=\"/privacidade.html\" target=\"_blank\">Privacy Policy</a>. Free cancellation up to {h} h before; after that, {d}% is refunded.",
      enviar: "Send booking request", enviando: "Sending…", enviarPagar: "Book and pay", pagInfoOn: "When you book, you go to PayPal's secure page. No PayPal account needed: choose \"Pay with debit or credit card\" and select your country in the first field (it may show Brazil). Charged in Brazilian reais (BRL); PayPal converts to your currency.", okPagTit: "Booked! Only the payment is left", okPagTxt: "Code: {c}. Taking you to the payment page. If it does not open, tap the button below.", okPagBtn: "Pay {v} now",
      pagCom: "How would you like to pay?", provBr: "Pix or Brazilian card", provBrS: "Pix or a card issued in Brazil, up to 3 interest-free installments (InfinitePay).",
      provInt: "International card or PayPal", provIntS: "Any international card, no PayPal account needed. Charged in BRL; PayPal converts to your currency.", taxaPP: "PayPal fee ({p}%)",
      pagInfoBr: "When you book, you go to InfinitePay's secure page to pay by Pix or a Brazilian card. Confirmation is instant.",
      pendTit: "Your booking {c} is waiting for payment", pendTxt: "If the payment did not go through, choose how to pay:", pendX: "Close", pendAbrindo: "Opening the payment page…", e_ja_pago: "This booking is already paid. Thank you!",
      okTit: "Request received!", okTxt: "Booking code: {c}. We'll confirm availability and send the payment link on WhatsApp.",
      okWa: "Send the booking on WhatsApp", okNovo: "Make another booking",
      especial: "Special date (+{p}%)", lin_base: "Service", lin_hora_extra: "Extra hours ({q} × {u})", lin_cadeirinha: "Car seats ({q} × {u})",
      lin_horas: "{q} hours × {u}", lin_diarias: "{q} days × {u}", lin_data_especial: "Special date (+{p}%)",
      e_antecedencia: "For this category, book at least {horas} h in advance.", e_lotacao: "Up to {max} passengers",
      e_malas: "Up to {max} large suitcases", e_sob_consulta: "On request", e_cadeirinha_categoria: "Car seats from Executive upwards",
      e_pet_consulta: "Pets: ask us on WhatsApp", e_data_hora: "Choose date and time", e_categoria_nao_atende: "Not available",
      e_horas: "{min} to {max} hours", e_dias: "Up to {max} days", e_horas_extras: "Up to {max} extra hours", e_data_longe: "Date too far ahead",
      e_campos: "Please fill in the required fields.", dlHoje: "today", dlAmanha: "tomorrow", dlDias: "in {n} days", dlConfira: "Please check the date:", e_cat: "Please choose a vehicle category.", e_nome: "Please enter your full name.",
      e_email: "Please enter a valid email.", e_telefone: "Please enter a valid WhatsApp number.", e_consentimento: "Please accept the terms.",
      e_verificacao: "We couldn't verify you're not a robot. Please try again.", e_muitas_tentativas: "Too many requests. Please wait a few minutes.",
      e_item_invalido: "One of the services is no longer valid ({m}). Remove it and add it again.", e_rede: "Connection error. Please try again.",
      e_generico: "Could not send. Please try again or contact us on WhatsApp.",
    },
    es: {
      eyebrow: "Reserva online · Precio cerrado al instante",
      passos: ["Elija el servicio", "Fecha, pasajeros y vehículo", "Envíe y confirmamos por WhatsApp"],
      benef: [["Precio cerrado", "Ve el valor antes de reservar. Sin taxímetro ni sorpresas."], ["Chofer profesional", "Atención discreta, auto limpio y puntualidad acordada."], ["Cancelación gratis", "Hasta {h} h antes del viaje, sin costo."], ["3 países", "Brasil, Argentina y Paraguay con cruce de frontera."]],
      busca: "Buscar servicio, ciudad o paseo", ordem: "Ordenar", o_rec: "Recomendados", o_menor: "Menor precio", o_maior: "Mayor precio", o_az: "Nombre (A–Z)",
      paxF: "Personas", p_any: "Cualquiera", p_4: "Hasta 4", p_6: "5 o 6", p_7: "7 o más",
      nRes: "{n} servicios", nada: "Ningún servicio coincide con estos filtros.", limpar: "Limpiar filtros",
      arTit: "Esta dirección está en Argentina.", arTxt: "Para Puerto Iguazú el servicio es otro, con cruce de frontera.", arBtn: "Cambiar al servicio correcto", e_destino_argentina: "La dirección está en Argentina: elija el servicio a Puerto Iguazú.", b_top: "Más pedido", b_espera: "Espera {n} h", b_fronteira: "Frontera", b_hora: "Paquete 5 h", b_dia: "Día completo", b_ida: "Solo ida", b_iv: "Ida y vuelta",
      calcTit: "¿No encontró su trayecto?", calcDesc: "Próximamente: precio por dirección de salida y destino. Por ahora, pida la cotización por WhatsApp.", calcBtn: "Cotizar por WhatsApp", calcDesc2: "Ingrese origen y destino: el precio cerrado de cada vehículo aparece al instante.", calcBtn2: "Calcular precio", ctaKm: "¿Otro destino? Vea el precio al instante", ctaKmSub: "Cualquier ciudad de Brasil, Argentina o Paraguay, desde o hacia Foz do Iguaçu.", kmDe: "Desde", kmPara: "Hasta", kmDataVolta: "Fecha de regreso", kmHoraVolta: "Hora de regreso", kmVoltaDica: "Regreso el mismo día: el chofer espera hasta {h} h en destino. Regreso otro día: lo buscamos en la fecha y hora elegidas.", kmCalc: "Calculando el precio…", kmOk: "Trayecto confirmado", kmOkIV: "Trayecto confirmado · ida y vuelta", kmPorTrecho: "km por tramo", kmTotal: "km", e_volta_falta: "Indique la fecha y hora de regreso", e_volta_antes: "El regreso debe ser después de la ida", voltaTxt: "Regreso", kmPh: "Ciudad, hotel o dirección", kmIdaVolta: "Ida y vuelta (hasta {h} h de espera en destino)", kmInfo: "{km} km por ruta · unas {t}", kmInfoIV: "{km} km por tramo (ida y vuelta) · unas {t} cada uno", kmFora: "Incluye el cruce de frontera.", kmRegras: "Precio cerrado por vehículo, con peajes. Origen o destino en la región de Foz do Iguaçu.", kmBusca: "Buscando…", kmNada: "No encontramos el lugar. Pruebe con el nombre de la ciudad.", e_rota_falta: "Elija origen y destino de la lista", e_fora_regiao: "El origen o el destino debe estar en la región de Foz do Iguaçu. Para otros trayectos, escríbanos por WhatsApp.", e_pais_nao_atende: "Atendemos Brasil, Argentina y Paraguay.", e_km_max: "Más de {max} km: pida la cotización por WhatsApp.", e_km_min: "Trayecto muy corto. Vea los servicios de la lista.", e_rota_sem_estrada: "No encontramos ruta por carretera entre esos puntos.", e_calc_indisponivel: "Calculadora no disponible ahora. Pida la cotización por WhatsApp.",
      comoTit: "Cómo funciona", faqTit: "Preguntas frecuentes",
      faq: [["¿Cómo pago?", "Cuando confirmamos la disponibilidad, enviamos el link de pago por WhatsApp: Pix, tarjeta o PayPal. Estándar y 7 plazas pagan el 100% al reservar; Ejecutivo y SUV pueden pagar una seña del 50%."], ["¿Con cuánta anticipación puedo reservar?", "Online, desde 1 hora antes (Estándar) y 5 horas antes (demás vehículos). Viajes a otras ciudades: 5 horas."], ["¿Y si mi vuelo se atrasa?", "Indique el número de vuelo: seguimos el horario de llegada. La primera hora de espera tras el aterrizaje es gratis."], ["¿Puedo cancelar?", "Sí. La cancelación es gratis hasta {h} horas antes. Después, devolvemos el {d}% del valor."], ["¿Qué documento necesito para Argentina o Paraguay?", "Argentinos: DNI físico vigente o pasaporte. Otros extranjeros: pasaporte. Los menores necesitan documentación propia."], ["¿El precio es por persona?", "No. Todos los valores son por vehículo, para todo el grupo, dentro de la capacidad del vehículo."]],
      waAjuda: "¿Prefiere hablar con nosotros?", waBtn: "Escribir por WhatsApp", seg: "Precio cerrado calculado al instante · datos protegidos", cob: "Valores en reales (R$), por vehículo. US$ y € aproximados, a la cotización del día.",
      h1: "Reserve su traslado en Foz do Iguaçu", sub: "Elija el trayecto y la categoría del vehículo. Precio cerrado al instante, sin taxímetro.",
      trust: ["Precio cerrado", "Cancelación gratis hasta {h} h antes", "Traslados 24 h con reserva", "Argentina y Paraguay"],
      paisTit: "¿A dónde va?", p_todos: "Todos", p_br: "Brasil", p_ar: "Argentina", p_py: "Paraguay", g_todos: "Todos", g_aeroporto: "Aeropuertos", g_passeios: "Cataratas y paseos", g_motorista: "Chofer a disposición", g_viagens: "Otras ciudades",
      comboPasso: "Paso {i} de {n}", apartir: "desde", porveiculo: "por vehículo", escolher: "Elegir", consulta: "A consultar", pedir: "Pedir cotización por WhatsApp",
      consTit: "Grupos y experiencias", consDesc: "Atención personalizada por WhatsApp:",
      data: "Fecha", hora: "Horario", horaVoo: "Horario del vuelo", sentido: "Sentido", chegada: "Llegada (aeropuerto → hotel)", saida: "Salida (hotel → aeropuerto)", chegadaF: "Aeropuerto de Foz → {d}", saidaF: "{d} → Aeropuerto de Foz",
      voo: "Número de vuelo", localCheg: "Llevar a (hotel o dirección)", localSai: "Buscar en (hotel o dirección)", obsItem: "Observaciones (opcional)", stQuando: "Cuándo", stOnde: "Trayecto", stQuem: "Pasajeros y equipaje", stCarro: "Elija el vehículo", footSel: "Elija el vehículo", footTot: "Total de este servicio", cupom: "Cupón de descuento", cupomBtn: "Aplicar", cupomOk: "Cupón {c} aplicado: {p}% de descuento", cupomRem: "quitar", desconto: "Descuento", e_cupom_invalido: "Cupón inválido", e_cupom_expirado: "Este cupón expiró", e_cupom_esgotado: "Este cupón se agotó", obsPh: "Ej.: cartel con nombre, parada en el camino, bebé", origem: "Buscar en (hotel o dirección)", destino: "Llevar a", destinoOpc: "Llevar a (opcional)",
      pax: "Pasajeros", malas: "Valijas grandes (despachadas)", malasBordo: "Valijas de cabina", mochilas: "Mochilas / bolsos", bagagens: "Equipaje", bagagensNota: "Mochilas y bolsos entran sin problema.", malasAviso: "Atención: son {n} valijas grandes{pc}. Sedán y SUV llevan hasta 3 con holgura. Con este equipaje, entran mejor: {ok}. También puede agregar otro auto. Puede reservar igual; nuestro equipo lo confirma con usted antes del viaje.", malasAvisoNenhum: "Atención: son {n} valijas grandes{pc}, más de lo que entra con holgura en un auto. Recomendamos agregar otro auto. Puede reservar igual; nuestro equipo lo confirma con usted antes del viaje.", pcSuf: " por auto", malasCard: "⚠ {n} valijas: más de lo que entra en el baúl", malasTxt7: "hasta {n} valijas grandes con hasta {p} pasajeros ({c} con el auto lleno)", carros: "Cantidad de autos", carrosNota: "¿Grupo grande o mucho equipaje? Reserve más de un auto para el mismo servicio; dividimos pasajeros y valijas entre ellos.", maisCarro: "+ Agregar 1 auto más", porCarro: "{v} por auto × {n}", carroDe: "Auto {i} de {n}", e_itens_demais: "Máximo 6 ítems por reserva. Para más autos, escríbanos por WhatsApp.", cadeirinhas: "Sillas para niños (R$ {v} c/u, solo desde Ejecutivo)", pet: "Voy con mascota", cadNota: "Silla o elevador infantil: recomendado para niños de hasta 10 años (en traslados y taxis no es obligatorio por ley). Disponible desde Ejecutivo, sujeto a disponibilidad en la fecha.", incl: "Incluido: auto exclusivo para usted, chofer profesional, peajes y cancelación gratis hasta 48 h antes.", inclFr: "Incluido: auto exclusivo para usted, chofer profesional, cruce de frontera con el chofer, peajes y cancelación gratis hasta 48 h antes. Las entradas de los atractivos se pagan aparte.", duvidas: "Dudas antes de reservar",
      horasExtras: "Horas extra de espera", horas: "Cuántas horas (el paquete incluye 5 h)", dias: "Cuántos días",
      categoria: "Categoría del vehículo", ate: "hasta {n} pasajeros", malasTxt: "{n} valijas grandes + mochilas", malasMao: " + {n} de mano",
      ref: "Ej.: {m}. Modelos de referencia; la categoría está garantizada, el modelo no.",
      inclui: "Espera incluida: {n} h", fronteira: "Lleve su documento original (DNI o pasaporte) para cruzar la frontera.",
      espAero: "1 hora de espera gratis tras el aterrizaje. Después, R$ {v} por hora.",
      add: "Agregar a la reserva", cancelar: "Cancelar", calculando: "Calculando…",
      carrinho: "Su reserva", vazio: "Todavía no agregó servicios.", detalhes: "Ver detalles del paquete", compartilhar: "Compartir este paquete", shareTit: "Link de su paquete", shareWa: "Enviar por WhatsApp", shareEq: "Enviar a nuestro equipo", shareCopy: "Copiar link", shareCopiado: "¡Copiado!", shareMais: "Más opciones", shareTxt: "Armé este paquete de traslados en Foz do Iguaçu: {u}", shareEqTxt: "¡Hola! Armé este paquete en el sitio y quiero reservarlo: {u}", shareDica: "Quien abra el link ve el mismo paquete, con el precio recalculado al instante.", shareGerando: "Generando link…", pacoteOk: "Paquete compartido: {n} servicio(s) en su carrito. Revise y finalice la reserva.", pacoteFalha: "Necesita nueva fecha o ajuste: {l}", pacoteDesfazer: "Deshacer", pacoteErro: "No se pudo abrir este paquete. El link puede haber expirado.", diariaNota: "Cada día incluye {h} horas y {km} km, con combustible, peajes, estacionamiento y comidas del chofer. Km por encima de {km} en el día: {v} por km en este vehículo, se paga al final del día.", moedaTit: "Ver también en:", moedaBrl: "Solo R$", fxPag: "El cobro es en reales. Con PayPal o tarjeta internacional, su banco convierte a la cotización del día.", vazioTit: "Su carrito está vacío", vazioTxt: "Haga clic en Elegir en un servicio y aparece aquí, con el precio.", vazioDica: "Puede juntar varios en un solo pedido: llegada al aeropuerto, paseos y el regreso.", total: "Total", remover: "Quitar", continuar: "Continuar", verReserva: "Finalizar →",
      dados: "Sus datos", nome: "Nombre completo", email: "Email", tel: "Celular", pais: "País", telDica: "Elija el país y escriba su número con código de área.", telOutro: "Otro país", contatoPor: "¿Cómo prefiere que lo contactemos?", e_telefone_pais: "Revise el celular: elija el país y escriba el número completo, con código de área.", obs: "Observaciones (opcional)",
      pagar: "Pago en la reserva", pSinal: "Pagar una seña del {p}% en la reserva y el resto al chofer el día del viaje",
      pTotal: "Pagar el 100% en la reserva", aPagar: "A pagar en la reserva", restante: "Resto el día del viaje",
      regraPag: "Estándar y 7 plazas: 100% en la reserva. Lujo y viajes a otras ciudades: seña del {p}%.", regraTotal: "En esta reserva, se paga el 100% al reservar.", regraSinal: "En esta reserva, paga la seña ahora y el resto al chofer el día del viaje.", regraEscolha: "En esta reserva, puede pagar una seña del {p}% ahora y el resto al chofer el día del viaje, o pagar el total.",
      pagInfo: "Cuando confirmemos la disponibilidad, le enviamos el link de pago (Pix, tarjeta o PayPal) por WhatsApp.",
      aceito: "Leí y acepto los <a href=\"/termos.html\" target=\"_blank\">Términos</a> y la <a href=\"/privacidade.html\" target=\"_blank\">Política de Privacidad</a>. Cancelación gratis hasta {h} h antes; después, devolvemos el {d}%.",
      enviar: "Enviar pedido de reserva", enviando: "Enviando…", enviarPagar: "Reservar y pagar", pagInfoOn: "Al reservar, va a la página segura de PayPal. No necesita cuenta PayPal: elija \"Pagar con tarjeta de débito o crédito\" y seleccione su país en el primer campo (puede aparecer Brasil). Se cobra en reales (BRL); PayPal convierte a su moneda.", okPagTit: "¡Reserva hecha! Solo falta el pago", okPagTxt: "Código: {c}. Lo estamos llevando a la página de pago. Si no se abre, toque el botón de abajo.", okPagBtn: "Pagar {v} ahora",
      pagCom: "¿Cómo quiere pagar?", provBr: "Pix o tarjeta brasileña", provBrS: "Pix o tarjeta emitida en Brasil, hasta 3 cuotas sin interés (InfinitePay).",
      provInt: "Tarjeta internacional o PayPal", provIntS: "Cualquier tarjeta internacional, sin necesidad de cuenta PayPal. Se cobra en reales; PayPal convierte a su moneda.", taxaPP: "Comisión de PayPal ({p}%)",
      pagInfoBr: "Al reservar, va a la página segura de InfinitePay para pagar con Pix o tarjeta brasileña. La confirmación llega al instante.",
      pendTit: "Su reserva {c} está esperando el pago", pendTxt: "Si el pago no funcionó, elija cómo pagar:", pendX: "Cerrar", pendAbrindo: "Abriendo la página de pago…", e_ja_pago: "Esta reserva ya está pagada. ¡Gracias!",
      okTit: "¡Pedido recibido!", okTxt: "Código del pedido: {c}. Confirmaremos la disponibilidad y enviaremos el link de pago por WhatsApp.",
      okWa: "Enviar el pedido por WhatsApp", okNovo: "Hacer otra reserva",
      especial: "Fecha especial (+{p}%)", lin_base: "Servicio", lin_hora_extra: "Horas extra ({q} × {u})", lin_cadeirinha: "Sillas ({q} × {u})",
      lin_horas: "{q} horas × {u}", lin_diarias: "{q} días × {u}", lin_data_especial: "Fecha especial (+{p}%)",
      e_antecedencia: "Para esta categoría, reserve con al menos {horas} h de anticipación.", e_lotacao: "Hasta {max} pasajeros",
      e_malas: "Hasta {max} valijas grandes", e_sob_consulta: "A consultar", e_cadeirinha_categoria: "Sillas desde Ejecutivo",
      e_pet_consulta: "Mascotas: consulte por WhatsApp", e_data_hora: "Elija fecha y horario", e_categoria_nao_atende: "No disponible",
      e_horas: "De {min} a {max} horas", e_dias: "Hasta {max} días", e_horas_extras: "Hasta {max} horas extra", e_data_longe: "Fecha muy lejana",
      e_campos: "Complete los campos obligatorios.", dlHoje: "hoy", dlAmanha: "mañana", dlDias: "en {n} días", dlConfira: "Verifique la fecha:", e_cat: "Elija la categoría del vehículo.", e_nome: "Ingrese su nombre completo.",
      e_email: "Ingrese un email válido.", e_telefone: "Ingrese un WhatsApp válido.", e_consentimento: "Debe aceptar los términos.",
      e_verificacao: "No pudimos verificar que no es un robot. Intente de nuevo.", e_muitas_tentativas: "Demasiados pedidos. Espere unos minutos.",
      e_item_invalido: "Uno de los servicios ya no es válido ({m}). Quítelo y agréguelo de nuevo.", e_rede: "Error de conexión. Intente de nuevo.",
      e_generico: "No se pudo enviar. Intente de nuevo o escríbanos por WhatsApp.",
    },
  };

  /* ---------- estado ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("iet_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("iet_" + k, JSON.stringify(v)); } catch (e) {} },
  };
  var qs = new URLSearchParams(location.search);
  var htmlLang = (document.documentElement.lang || "pt").slice(0, 2);
  var S = { lang: qs.get("lang") || store.get("lang", htmlLang), grupo: qs.get("g") || "todos", pais: /^(br|ar|py)$/.test(qs.get("p") || "") ? qs.get("p") : "todos", cart: store.get("cart2", []), q: "", sort: "rec", pax: "any" };
  if (!T[S.lang]) S.lang = "pt";
  function moedaPadrao() { return S.lang === "pt" ? "brl" : "usd"; }
  S.moeda = /^(brl|usd|eur)$/.test(store.get("moeda", "")) ? store.get("moeda", "") : moedaPadrao();
  var CAT = null; // catálogo vindo da API
  function t(k, v) {
    var s = T[S.lang][k]; if (s === undefined) s = T.pt[k]; if (s === undefined) return k;
    if (v) Object.keys(v).forEach(function (x) { s = String(s).split("{" + x + "}").join(v[x]); });
    return s;
  }
  function L(o) { return o ? (o[S.lang] || o.pt) : ""; }
  function svc(id) { return CAT.servicos.filter(function (s) { return s.id === id; })[0]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function brl(v) { return "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function track(ev, p) { try { if (typeof gtag === "function") gtag("event", ev, p || {}); } catch (e) {} }
  function tgLink() { return "https://t.me/" + (CAT && CAT.config.telegram ? CAT.config.telegram : "+" + CAT.config.whatsapp); }
  function waLink(text) { return "https://wa.me/" + CAT.config.whatsapp + "?text=" + encodeURIComponent(text); }
  function api(path, body) {
    var h = body ? { "content-type": "application/json" } : {};
    var pc = parceiroAtual(); if (pc && (path === "/api/pedidos" || path.indexOf("/api/parceiro/") === 0)) h["x-parceiro"] = pc.chave;
    return fetch(path, body ? { method: "POST", headers: h, body: JSON.stringify(body) } : { headers: h })
      .then(function (r) { return r.json(); });
  }
  /* parceiro (hotel, agência, guia): a chave fica no navegador depois que ele abre o link de acesso em /parceiro/ */
  function parceiroAtual() { var p = store.get("parceiro", null); return p && /^[a-f0-9]{32}$/.test(p.chave || "") ? p : null; }
  function errTxt(r) {
    if (!r || !r.erro) return t("e_generico");
    var k = "e_" + r.erro; var s = T[S.lang][k] || T.pt[k];
    return s ? t(k, r) : t("e_generico");
  }

  /* ---------- textos fixos ---------- */
  var ICO = {
    preco: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>',
    motorista: '<circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0113 0"/>',
    cancel: '<path d="M21 12a9 9 0 11-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    mundo: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20"/>',
  };
  function ico(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + "</svg>"; }
  function txt(sel, v) { var el = $(sel); if (el) el.textContent = v; }
  function renderStatic() {
    var cfg = CAT.config, h = cfg.cancelamento.gratisAteHoras, d = cfg.cancelamento.devolveDepoisPct;
    document.documentElement.lang = S.lang === "pt" ? "pt-BR" : S.lang;
    txt("#r-eyebrow", t("eyebrow")); txt("#r-h1", t("h1")); txt("#r-sub", t("sub"));
    $("#r-steps").innerHTML = t("passos").map(function (x, i) { return '<li><b>' + (i + 1) + "</b><span>" + esc(x) + "</span></li>"; }).join("");
    var ik = ["preco", "motorista", "cancel", "mundo"];
    $("#r-benef").innerHTML = t("benef").map(function (x, i) {
      return '<div class="r-bf reveal"><i>' + ico(ik[i]) + "</i><div><b>" + esc(x[0]) + "</b><span>" + esc(x[1].replace("{h}", h)) + "</span></div></div>";
    }).join("");
    $("#r-q").placeholder = t("busca"); txt("#r-sort-l", t("ordem")); txt("#r-pax-l", t("paxF"));
    $("#r-sort").innerHTML = ["rec", "menor", "maior", "az"].map(function (k) { return '<option value="' + k + '"' + (S.sort === k ? " selected" : "") + ">" + esc(t("o_" + k)) + "</option>"; }).join("");
    $("#r-pax").innerHTML = [["any", "p_any"], ["4", "p_4"], ["6", "p_6"], ["7", "p_7"]].map(function (k) { return '<option value="' + k[0] + '"' + (S.pax === k[0] ? " selected" : "") + ">" + esc(t(k[1])) + "</option>"; }).join("");
    txt("#r-como-t", t("comoTit")); txt("#r-faq-t", t("faqTit"));
    $("#r-como").innerHTML = t("passos").map(function (x, i) { return '<li class="reveal"><b>' + (i + 1) + "</b><span>" + esc(x) + "</span></li>"; }).join("");
    $("#r-faq").innerHTML = t("faq").map(function (x) {
      return '<details class="reveal"><summary>' + esc(x[0]) + "</summary><p>" + esc(x[1].replace("{h}", h).replace("{d}", d)) + "</p></details>";
    }).join("");
    txt("#r-wa-t", t("waAjuda")); txt("#r-seg", t("seg")); txt("#r-cob", t("cob")); var wb = $("#r-wa-b"); if (wb) { wb.textContent = t("waBtn"); wb.href = waLink(t("waAjuda")); } var tb = $("#r-tg-b"); if (tb && CAT) tb.href = tgLink();
    $$("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === S.lang); });
    var mo = $("#r-moedas");
    if (mo) {
      mo.hidden = !FX;
      mo.innerHTML = "<span>" + esc(t("moedaTit")) + "</span>" + [["brl", t("moedaBrl")], ["usd", "US$"], ["eur", "€"]].map(function (x) {
        return '<button type="button" data-moeda="' + x[0] + '" class="' + (S.moeda === x[0] ? "on" : "") + '" aria-pressed="' + (S.moeda === x[0]) + '">' + esc(x[1]) + "</button>";
      }).join("");
    }
    observe();
  }

  /* ---------- lista ---------- */
  function paxMin() { return S.pax === "any" ? 1 : S.pax === "4" ? 1 : S.pax === "6" ? 5 : 7; }
  function minPrice(s, pmin) {
    pmin = pmin || 1;
    var v = Object.keys(s.precos).filter(function (k) { return s.precos[k] != null && CAT.categorias[k] && CAT.categorias[k].pax >= pmin; })
      .map(function (k) { return s.precos[k]; });
    if (!v.length) return null;
    var m = Math.min.apply(null, v);
    return s.tipo === "hora" ? m * (CAT.config.porHora.pacoteMult || CAT.config.porHora.minimoHoras) : m;
  }
  function norm(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function badges(s) {
    var b = [];
    if (s.tipo === "transfer" || s.tipo === "viagem") b.push(t("b_ida"));
    if (s.tipo === "passeio") b.push(t("b_iv"));
    if (s.tipo === "hora") b.push(t("b_hora"));
    if (s.tipo === "diaria") b.push(t("b_dia"));
    if (s.espera) b.push(t("b_espera", { n: s.espera }));
    if (s.fronteira) b.push(t("b_fronteira"));
    return (s.top && s.top <= 3 ? '<span class="r-top">' + esc(t("b_top")) + "</span>" : "") + b.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("");
  }
  function noPais(s, p) { p = p || S.pais; return p === "todos" || (s.paises || ["br"]).indexOf(p) >= 0; }
  var FLAG = {
    br: '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="3" fill="#169b3c"/><path d="M14 3l10 7-10 7L4 10z" fill="#fedf00"/><circle cx="14" cy="10" r="3.9" fill="#002776"/><path d="M10.3 9.2c2.5-.6 5.1-.3 7.4.9" stroke="#fff" stroke-width=".8" fill="none"/></svg>',
    ar: '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="3" fill="#74acdf"/><rect y="6.67" width="28" height="6.66" fill="#fff"/><circle cx="14" cy="10" r="2.1" fill="#f6b40e"/></svg>',
    py: '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="3" fill="#0038a8"/><path d="M0 3a3 3 0 013-3h22a3 3 0 013 3v3.67H0z" fill="#d52b1e"/><rect y="6.67" width="28" height="6.66" fill="#fff"/><circle cx="14" cy="10" r="2" fill="none" stroke="#0038a8" stroke-width=".7"/></svg>',
    todos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14 14 0 010 19 14 14 0 010-19"/></svg>'
  };
  function renderPaises() {
    var el = $("#r-paises"); if (!el) return;
    txt("#r-paises-t", t("paisTit"));
    el.innerHTML = ["todos", "br", "ar", "py"].map(function (p) {
      var n = CAT.servicos.filter(function (s) { return !s.oculto && (S.grupo === "todos" || s.grupo === S.grupo) && noPais(s, p); }).length;
      return '<button type="button" class="r-pais' + (S.pais === p ? " on" : "") + '" data-p="' + p + '" aria-pressed="' + (S.pais === p) + '">' + FLAG[p] + "<b>" + esc(t("p_" + p)) + "</b><i>" + n + "</i></button>";
    }).join("");
  }
  function pagUrl(s) { return s.pagina ? (s.pagina[S.lang] || s.pagina.pt) : ""; }
  function kmAtivo() { return !!(CAT && CAT.config.porKm && CAT.config.porKm.ativo && svc("km")); }
  function filtered() {
    var q = norm(S.q), pm = paxMin();
    var list = CAT.servicos.filter(function (s) {
      if (s.oculto) return false;
      if (S.grupo !== "todos" && s.grupo !== S.grupo) return false;
      if (!noPais(s)) return false;
      if (q && norm(L(s.nome) + " " + L(s.desc)).indexOf(q) < 0) return false;
      if (S.pax !== "any" && minPrice(s, pm) == null) return false;
      return true;
    });
    // recomendados: os mais procurados (campo "top" no catálogo) vêm primeiro, o resto na ordem do catálogo
    if (S.sort === "rec") list = list.map(function (s, i) { return [s, i]; }).sort(function (a, b) { return ((a[0].top || 99) - (b[0].top || 99)) || (a[1] - b[1]); }).map(function (x) { return x[0]; });
    if (S.sort !== "rec") {
      list = list.slice().sort(function (a, b) {
        if (S.sort === "az") return L(a.nome).localeCompare(L(b.nome));
        var pa = minPrice(a, pm), pb = minPrice(b, pm);
        if (pa == null) return 1; if (pb == null) return -1;
        return S.sort === "menor" ? pa - pb : pb - pa;
      });
    }
    return list;
  }
  function renderList() {
    var grupos = ["todos", "aeroporto", "passeios", "motorista", "viagens"];
    $("#r-chips").innerHTML = grupos.map(function (g) {
      var n = CAT.servicos.filter(function (s) { return !s.oculto && (g === "todos" || s.grupo === g) && noPais(s); }).length;
      return '<button type="button" class="r-chip' + (S.grupo === g ? " on" : "") + '" data-g="' + g + '">' + esc(t("g_" + g)) + " <i>" + n + "</i></button>";
    }).join("");
    renderPaises();
    var cta = $("#r-calc-cta");
    if (cta) cta.innerHTML = kmAtivo() ? '<div class="r-cta-km"><span class="r-cta-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 000-6H9a3 3 0 010-6h6.5"/></svg></span><div><b>' + esc(t("ctaKm")) + "</b><small>" + esc(t("ctaKmSub")) + '</small></div><button type="button" class="r-btn" data-sel="km">' + esc(t("calcBtn2")) + ' <span aria-hidden="true">→</span></button></div>' : "";
    var list = filtered(), pm = paxMin();
    txt("#r-count", t("nRes", { n: list.length }));
    var html = list.map(function (s, i) {
      var mp = minPrice(s, pm);
      return '<article class="r-card reveal" style="--d:' + Math.min(i, 8) * 40 + 'ms"><div class="r-img"><img src="/img/' + s.foto + '-900.webp" alt="' + esc(L(s.fotoAlt) || L(s.nome)) + '" loading="lazy" width="900" height="506">' +
        '<div class="r-badges">' + badges(s) + "</div></div>" +
        '<div class="r-card-b"><span class="r-grp">' + esc(t("g_" + s.grupo)) + '<span class="r-flags">' + (s.paises || ["br"]).map(function (p) { return '<span title="' + esc(t("p_" + p)) + '">' + FLAG[p] + "</span>"; }).join("") + "</span></span><h3>" + (pagUrl(s) ? '<a href="' + pagUrl(s) + '">' + esc(L(s.nome)) + "</a>" : esc(L(s.nome))) + "</h3><p>" + esc(L(s.desc)) + "</p>" +
        (pagUrl(s) ? '<a class="r-det" href="' + pagUrl(s) + '">' + esc(t("detalhes")) + ' <span aria-hidden="true">→</span></a>' : "") +
        '<div class="r-card-f"><span><small>' + esc(t("apartir")) + "</small> <b>" + (mp == null ? esc(t("consulta")) : brl(mp)) + "</b> <small>" + esc(t("porveiculo")) + "</small>" + fxTxt(mp) + parcTxt(mp) + "</span>" +
        '<button type="button" class="r-btn" data-sel="' + s.id + '">' + esc(t("escolher")) + ' <span aria-hidden="true">→</span></button></div></div></article>';
    }).join("");
    if (!list.length) html = '<div class="r-none"><p>' + esc(t("nada")) + '</p><button type="button" class="r-btn r-ghost" id="r-clear">' + esc(t("limpar")) + "</button></div>";
    if (S.grupo === "todos" || S.grupo === "viagens") {
      html += '<article class="r-card r-card-calc reveal"><div class="r-card-b"><span class="r-grp">' + esc(t("g_viagens")) + "</span><h3>" + esc(t("calcTit")) + "</h3><p>" + esc(t(kmAtivo() ? "calcDesc2" : "calcDesc")) + "</p>" +
        (kmAtivo() ? '<button type="button" class="r-btn" data-sel="km">' + esc(t("calcBtn2")) + ' <span aria-hidden="true">→</span></button>'
          : '<a class="r-btn r-btn-wa" target="_blank" rel="noopener" href="' + waLink(t("calcTit")) + '">' + esc(t("calcBtn")) + "</a>") + "</div></article>";
    }
    if (S.grupo === "todos" && S.pais === "todos") {
      html += '<article class="r-card r-card-cons reveal"><div class="r-card-b"><span class="r-grp">' + esc(t("consulta")) + "</span><h3>" + esc(t("consTit")) + "</h3><p>" + esc(t("consDesc")) + "</p><ul>" +
        CAT.consulta.map(function (c) { return "<li>" + esc(L(c.nome)) + "</li>"; }).join("") + "</ul>" +
        '<a class="r-btn r-btn-wa" target="_blank" rel="noopener" href="' + waLink(t("pedir") + ": " + CAT.consulta.map(function (c) { return L(c.nome); }).join(" / ")) + '">' + esc(t("pedir")) + "</a></div></article>";
    }
    $("#r-grid").innerHTML = html;
    observe();
  }
  var io = null;
  function observe() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- modal ---------- */
  var cur = null, quotes = {}, qTimer = null, qSeq = 0;
  /* combo (ex.: chegada por Foz + saída pelo aeroporto argentino): abre um trecho depois do outro, cada um com seu preço */
  var COMBO = null;
  function openSvc(id, pre) {
    var s = svc(id); if (!s) return;
    if (s.tipo === "combo") { COMBO = { id: id, ids: s.combo, i: 0 }; track("select_content", { content_type: "combo", item_id: id }); return openSvc(s.combo[0], { sentido: "chegada", data: pre && pre.data, pax: pre && pre.pax }); }
    if (!pre || !pre.doCombo) { if (COMBO && COMBO.ids[COMBO.i] !== id) COMBO = null; }
    cur = { servico: id, categoria: null, pax: 2, malas: 0, malasBordo: 0, mochilas: 0, carros: 1, cadeirinhas: 0, pet: false, horasExtras: 0, horas: CAT.config.porHora.minimoHoras, dias: 1, sentido: "chegada", data: "", hora: "", voo: "", origem: "", destino: "" };
    if (pre) { if (pre.data) cur.data = pre.data; if (pre.pax) cur.pax = pre.pax; if (pre.sentido) cur.sentido = pre.sentido; if (pre.local) cur.local = pre.local; if (pre.categoria) cur.categoria = pre.categoria; if (pre.malas != null) cur.malas = pre.malas; if (pre.hora) cur.hora = pre.hora; if (pre.voo) cur.voo = pre.voo; if (pre.malasBordo) cur.malasBordo = pre.malasBordo; if (pre.mochilas) cur.mochilas = pre.mochilas; if (pre.obs) cur.obs = pre.obs; }
    quotes = {};
    track("view_item", { item_id: id, item_name: s.nome.pt });
    renderModal();
    if (COMBO && COMBO.ids[COMBO.i] === id) {
      var h = $("#r-modal-b h3"), cs = svc(COMBO.id);
      if (h) h.insertAdjacentHTML("beforebegin", '<p class="r-combo">' + esc(t("comboPasso", { i: COMBO.i + 1, n: COMBO.ids.length })) + " · " + esc(L(cs.nome)) + "</p>");
    }
    var m = $("#r-modal"); if (m.showModal) m.showModal(); else m.setAttribute("open", "");
  }
  function field(l, input, cls) { return '<label class="r-f' + (cls ? " " + cls : "") + '"><span>' + esc(l) + "</span>" + input + "</label>"; }
  /* bagagem nunca bloqueia: acima da referência dos carros (4 malas grandes) só mostra um aviso forte */
  // vários carros do mesmo serviço: passageiros e malas divididos entre eles (o preço é por carro)
  function nCarros() { return Math.min(5, Math.max(1, (cur && cur.carros) || 1)); }
  function divisao() { var n = nCarros(); return { n: n, pax: Math.ceil(cur.pax / n), malas: Math.ceil((cur.malas || 0) / n) }; }
  function refCat(k, pax) { var c = CAT.categorias[k]; return c.malasCheio != null && pax > (c.paxFolga || 0) ? c.malasCheio : c.malas; }
  function avisoMalas() {
    if (!cur || !cur.malas) return "";
    var s = svc(cur.servico), d = divisao();
    var cats = Object.keys(s.precos).filter(function (k) { return s.precos[k] != null && CAT.categorias[k] && d.pax <= CAT.categorias[k].pax; });
    if (!cats.length) return "";
    var cabe = cats.filter(function (k) { return refCat(k, d.pax) >= d.malas; });
    if (cur.categoria && cats.indexOf(cur.categoria) >= 0 ? cabe.indexOf(cur.categoria) >= 0 : cabe.length === cats.length) return "";
    var v = { n: d.malas, pc: d.n > 1 ? t("pcSuf") : "", ok: cabe.map(function (k) { return L(CAT.categorias[k].nome); }).join(", ") };
    return t(cabe.length ? "malasAviso" : "malasAvisoNenhum", v);
  }
  function mostrarAvisoMalas() {
    var av = $("#r-malas-av"); if (!av) return; var tx = avisoMalas();
    av.hidden = !tx; av.innerHTML = tx ? esc(tx) + (nCarros() < 5 ? ' <button type="button" class="r-maiscarro" data-maiscarro>' + esc(t("maisCarro")) + "</button>" : "") : "";
  }
  function semCad(q) { var l = (q.linhas || []).filter(function (x) { return x.k === "cadeirinha"; })[0]; return q.valor - (l ? l.valor : 0); }
  function totalQ(q) { return q.valor + semCad(q) * (nCarros() - 1); } // cadeirinhas vão no 1º carro
  function bagTxt(it) {
    var p = [it.malas + " " + t("malas").replace(/\s*\(.*\)/, "").toLowerCase()];
    if (it.malasBordo) p.push(it.malasBordo + " " + t("malasBordo").toLowerCase());
    if (it.mochilas) p.push(it.mochilas + " " + t("mochilas").toLowerCase());
    return p.join(", ");
  }
  function num(n, v, mi, ma) { return '<input type="number" inputmode="numeric" name="' + n + '" value="' + v + '" min="' + mi + '" max="' + ma + '">'; }
  function hoje() { var d = new Date(Date.now() - 3 * 3600e3); return d.toISOString().slice(0, 10); } // horário de Foz (UTC-3)
  /* forma de pagamento: o cliente escolhe (Pix/cartão brasileiro no InfinitePay ou cartão internacional/PayPal).
     A sugestão inicial vem do país digitado, do idioma da página/navegador e do tradutor automático. */
  function provsDisp() { var c = CAT.config, a = []; if (c.pagamentoOnline) a.push("infinitepay"); if (c.paypal) a.push("paypal"); return a; }
  function traduzido() { var h = document.documentElement; return /translated/.test(h.className || "") || !!document.querySelector("html.translated-ltr,html.translated-rtl,body.translated-ltr"); }
  function paisDigitado() {
    var el = document.querySelector('#r-checkout-f [name="ddi"]'); if (!el) return null;
    return el.value === "BR" ? "br" : "fora";
  }
  function provPadrao() {
    var d = provsDisp(); if (d.length < 2) return d[0] || null;
    var p = paisDigitado(); if (p) return p === "br" ? "infinitepay" : "paypal";
    var nl = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
    return S.lang !== "pt" || traduzido() || (nl && nl.indexOf("pt") !== 0) ? "paypal" : "infinitepay";
  }
  function provAtual() { var d = provsDisp(); if (S.prov && d.indexOf(S.prov) >= 0) return S.prov; return provPadrao(); }
  function pagOnline() { return !!provAtual(); }
  // taxa do PayPal (repassada ao cliente): o servidor recalcula e cobra o mesmo valor
  function taxaPayPal(agora) { var pct = CAT.config.paypalTaxaPct || 0; return pct && provAtual() === "paypal" && !parceiroAtual() && agora >= 1 ? Math.round(agora * pct) / 100 : 0; }
  function provInfo() { return t(provAtual() === "paypal" ? (S.lang === "pt" ? "pagInfoInt" : "pagInfoOn") : (S.lang === "pt" ? "pagInfoOn" : "pagInfoBr")); }
  function atualizarProv() {
    var f = $("#r-checkout-f"); if (!f || !CAT) return;
    var pv = provAtual();
    f.querySelectorAll('[name="provedor"]').forEach(function (r) { r.checked = r.value === pv; r.closest(".r-opt").classList.toggle("on", r.checked); });
    var inf = $("#r-paginfo"); if (inf && pv) inf.textContent = provInfo();
    var b = $("#r-send"); if (b && !b.disabled) b.textContent = t(pv ? "enviarPagar" : "enviar");
    updatePay();
  }
  /* destino na Argentina digitado num serviço do lado brasileiro: sugere o serviço certo (com travessia da fronteira) */
  var ALT_AR = { "igu-foz": "igu-pi", "igr-foz": "igr-pi" };
  function ehArgentina(v) { try { v = String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {} return /puerto\s*iguaz|pto\.?\s*iguaz|argentin|lado argentino|\barama?ic?\b|loi\s*suites|gran\s*melia|melia\s*iguaz|iguazu\s*grand|mercure\s*iguaz|hotel\s*iru\b|amerian|panoramic|awasi|la\s*cantera|selvaje|\byvy\b|esturion|saint\s*george|jardin\s*de\s*iguaz|jungle\s*lodge|pirayu|grand\s*crucero|marcopolo|hostel\s*inn\s*iguaz|aldea\s*de\s*la\s*selva|falls\s*iguaz|virgin\s*lodge|21\s*oranges|\bmisiones\b|\bigr\b/i.test(v || ""); }
  function avisoAr() {
    var el = $("#r-arwarn"); if (!el || !cur) return false;
    var alt = ALT_AR[cur.servico], ruim = !!alt && ehArgentina(cur.local);
    el.hidden = !ruim;
    // só redesenha se mudou: o "change" do campo (ao tocar no botão) não pode trocar o botão embaixo do dedo
    if (ruim && el.dataset.alt !== alt) el.dataset.alt = alt, el.innerHTML = "<b>" + esc(t("arTit")) + "</b> " + esc(t("arTxt")) + ' <button type="button" class="r-btn" data-trocar="' + alt + '">' + esc(t("arBtn")) + "</button>";
    return ruim;
  }
  function aeroNome(id) { return /^igr/.test(id) ? "Aeroporto de Puerto Iguazú (IGR)" : "Aeroporto de Foz do Iguaçu (IGU)"; }
  function renderModal() {
    var s = svc(cur.servico), m = $("#r-modal-b"), cfg = CAT.config;
    var f = '<button type="button" class="r-x" data-close aria-label="' + esc(t("cancelar")) + '">×</button><h3>' + esc(L(s.nome)) + "</h3><p class=\"r-sm\">" + esc(L(s.desc)) + "</p>";
    var ok = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var step = function (n, tit) { return '<section class="r-step"><h4><i>' + n + "</i>" + esc(t(tit)) + "</h4>"; };
    // no computador: formulário à esquerda e escolha do carro à direita (no celular fica tudo em uma coluna)
    f += '<div class="r-mgrid"><div class="r-mcol">' + step(1, "stQuando");
    if (s.sentido) f += field(t("sentido"), '<select name="sentido"><option value="chegada">' + esc(s.fixo ? t("chegadaF", { d: L(s.fixo) }) : t("chegada")) + '</option><option value="saida"' + (cur.sentido === "saida" ? " selected" : "") + '>' + esc(s.fixo ? t("saidaF", { d: L(s.fixo) }) : t("saida")) + "</option></select>");
    f += '<div class="r-row">' + field(t("data") + " *", '<input type="date" name="data" min="' + hoje() + '"' + (cur.data ? ' value="' + esc(cur.data) + '"' : "") + ' required>' + dlTag("data")) +
      field((s.voo ? t("horaVoo") : t("hora")) + " *", '<input type="time" name="hora" required' + (cur.hora ? ' value="' + esc(cur.hora) + '"' : "") + '>') + "</div>";
    if (s.voo) f += field(t("voo"), '<input name="voo" placeholder="G3 1234" maxlength="20"' + (cur.voo ? ' value="' + esc(cur.voo) + '"' : "") + '>');
    f += "</section>" + step(2, "stOnde");
    if (s.tipo === "km") {
      var pk = cfg.porKm;
      f += acField("de", t("kmDe") + " *") + acField("para", t("kmPara") + " *") +
        '<label class="r-chk"><input type="checkbox" name="idaVolta"' + (cur.idaVolta ? " checked" : "") + "> <span>" + esc(t("kmIdaVolta", { h: pk.idaVoltaEsperaHoras })) + "</span></label>" +
        '<div class="r-volta" id="r-volta"' + (cur.idaVolta ? "" : " hidden") + '><div class="r-row">' + field(t("kmDataVolta") + " *", '<input type="date" name="dataVolta" min="' + hoje() + '"' + (cur.dataVolta ? ' value="' + esc(cur.dataVolta) + '"' : "") + ">" + dlTag("dataVolta")) +
        field(t("kmHoraVolta") + " *", '<input type="time" name="horaVolta"' + (cur.horaVolta ? ' value="' + esc(cur.horaVolta) + '"' : "") + ">") + '</div><p class="r-sm">' + esc(t("kmVoltaDica", { h: pk.idaVoltaEsperaHoras })) + "</p></div>" +
        '<div class="r-kminfo" id="r-kminfo" aria-live="polite"></div>' +
        '<p class="r-note">' + esc(t("kmRegras", { a: pk.acrescimoAcimaKm, p: pk.acrescimoPct })) + "</p>";
    } else if (s.sentido)
    f += '<label class="r-f"><span id="r-local-l">' + esc(t(cur.sentido === "saida" ? "localSai" : "localCheg") + " *") + '</span><input name="local" required maxlength="160" autocomplete="street-address"' + (s.fixo ? ' value="' + esc(L(s.fixo)) + '"' : cur.local ? ' value="' + esc(cur.local) + '"' : "") + "></label>" + (ALT_AR[cur.servico] ? '<p class="r-arwarn" id="r-arwarn" role="alert" hidden></p>' : "");
    else
    f += '<div class="r-row">' + field(t("origem") + " *", '<input name="origem" required maxlength="160" autocomplete="street-address">') +
      field(s.tipo === "transfer" || s.tipo === "viagem" ? t("destino") : t("destinoOpc"), '<input name="destino" maxlength="160">') + "</div>";
    f += "</section>" + step(3, "stQuem");
    f += field(t("pax"), num("pax", cur.pax, 1, 15));
    f += '<p class="r-lbl">' + esc(t("bagagens")) + '</p><div class="r-row r-row3">' + field(t("malas"), num("malas", cur.malas, 0, 30)) + field(t("malasBordo"), num("malasBordo", cur.malasBordo || 0, 0, 30)) +
      field(t("mochilas"), num("mochilas", cur.mochilas || 0, 0, 30)) + '</div><div class="r-malas-av" id="r-malas-av" role="status" hidden></div>' +
      field(t("carros"), num("carros", nCarros(), 1, 5)) + '<p class="r-sm r-carros-n">' + esc(t("carrosNota")) + "</p>";
    if (s.tipo === "hora") f += field(t("horas"), num("horas", cur.horas, cfg.porHora.minimoHoras, cfg.porHora.maximoHoras));
    if (s.tipo === "diaria") f += field(t("dias"), num("dias", cur.dias, 1, 15));
    if (s.espera || s.tipo === "diaria") f += field(t("horasExtras"), num("horasExtras", cur.horasExtras, 0, 8));
    f += '<div class="r-row">' + field(t("cadeirinhas", { v: cfg.cadeirinha.valor }), num("cadeirinhas", cur.cadeirinhas, 0, 3)) +
      '<label class="r-chk r-chk-in"><input type="checkbox" name="pet"> <span>' + esc(t("pet")) + "</span></label></div>";
    f += field(t("obsItem"), '<textarea name="obs" rows="3" maxlength="1000" placeholder="' + esc(t("obsPh")) + '">' + esc(cur.obs || "") + '</textarea>');
    f += "</section>";
    var info = [];
    info.push(esc(t("cadNota")));
    info.unshift(esc(t(s.fronteira || s.tipo === "km" ? "inclFr" : "incl")) + (S.lang === "pt" ? ' <a href="/pt/duvidas-transfer-foz-do-iguacu.html" target="_blank" rel="noopener">' + esc(t("duvidas")) + "</a>" : ""));
    if (s.espera) info.push(esc(t("inclui", { n: s.espera })));
    if (s.voo) info.push(esc(t("espAero", { v: cfg.esperaAeroporto.valorHora })));
    if (s.tipo === "diaria" && cfg.diaria) info.push('<span id="r-dianota">' + esc(t("diariaNota", { h: cfg.diaria.horas, km: cfg.diaria.km, v: brl(cfg.porKm.valorKm[cur.categoria || "comum"]) })) + "</span>");
    if (s.fronteira) info.push(esc(t("fronteira")));
    f += '</div><div class="r-mcol r-mcol-car">' + step(4, "stCarro") + '<div class="r-cats" id="r-cats"></div></section>';
    f += '<ul class="r-info">' + info.map(function (x) { return "<li>" + ok + "<span>" + x + "</span></li>"; }).join("") + "</ul></div></div>";
    f += '<div class="r-foot"><div class="r-foot-p"><small id="r-foot-l">' + esc(t("footSel")) + '</small><b id="r-foot-v"></b></div><p class="r-err" id="r-merr" role="alert"></p>' +
      '<div class="r-actions"><button type="button" class="r-btn r-ghost" data-close>' + esc(t("cancelar")) + '</button><button type="submit" class="r-btn">' + esc(t("add")) + "</button></div></div>";
    m.innerHTML = f; dlAtualiza(m);
    renderCats(); requestQuotes(); mostrarAvisoMalas();
  }
  /* ---------- busca de lugares (viagem por km) ---------- */
  function acField(n, label) {
    var v = cur[n] ? cur[n].label : "";
    return '<div class="r-f r-ac"><label for="r-ac-' + n + '"><span>' + esc(label) + '</span></label><input id="r-ac-' + n + '" data-ac="' + n + '" value="' + esc(v) + '" placeholder="' + esc(t("kmPh")) +
      '" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="r-acl-' + n + '"><ul class="r-acl" id="r-acl-' + n + '" role="listbox" hidden></ul></div>';
  }
  var acT = null, acSeq = 0, acRes = {};
  function acSearch(inp) {
    var n = inp.dataset.ac, q = inp.value.trim(), ul = $("#r-acl-" + n);
    cur[n] = null; quotes = {}; requestQuotes();
    clearTimeout(acT);
    if (q.length < 3) { ul.hidden = true; inp.setAttribute("aria-expanded", "false"); return; }
    acT = setTimeout(function () {
      var seq = ++acSeq;
      ul.innerHTML = '<li class="r-acm">' + esc(t("kmBusca")) + "</li>"; ul.hidden = false;
      fetch("/api/lugares?q=" + encodeURIComponent(q) + "&lang=" + S.lang).then(function (r) { return r.json(); }).then(function (r) {
        if (seq !== acSeq || !cur) return;
        var L2 = (r && r.lugares) || []; acRes[n] = L2;
        ul.innerHTML = !r.ok ? '<li class="r-acm">' + esc(errTxt(r)) + "</li>" : !L2.length ? '<li class="r-acm">' + esc(t("kmNada")) + "</li>" :
          L2.map(function (x, i) { return '<li role="option" data-aci="' + i + '" data-acn="' + n + '">' + esc(x.label) + "</li>"; }).join("");
        inp.setAttribute("aria-expanded", "true");
      }).catch(function () { ul.innerHTML = '<li class="r-acm">' + esc(t("e_rede")) + "</li>"; });
    }, 280);
  }
  function acPick(n, i) {
    var x = acRes[n] && acRes[n][i]; if (!x || !cur) return;
    cur[n] = { lat: x.lat, lon: x.lon, label: x.label };
    if (n === "de") cur.origem = x.label; else cur.destino = x.label;
    var inp = $("#r-ac-" + n); inp.value = x.label; inp.setAttribute("aria-expanded", "false");
    $("#r-acl-" + n).hidden = true;
    if (n === "de" && !cur.para) { var o = $("#r-ac-para"); if (o) o.focus(); }
    requestQuotes();
  }
  function fmtMin(m) { var h = Math.floor(m / 60), mm = m % 60; return h ? h + " h" + (mm ? " " + (mm < 10 ? "0" : "") + mm : "") : mm + " min"; }
  function renderKmInfo(r) {
    var el = $("#r-kminfo"); if (!el) return;
    if (!r) { el.innerHTML = ""; el.className = "r-kminfo"; return; }
    if (!r.ok) { el.className = "r-kminfo r-kmerr"; el.innerHTML = esc(errTxt(r)) + (r.erro !== "rota_falta" ? ' <a target="_blank" rel="noopener" href="' + waLink(t("calcTit") + " " + (cur.origem || "") + " → " + (cur.destino || "")) + '">WhatsApp →</a>' : ""); return; }
    if (r.carregando) {
      if (el.classList.contains("r-kmload")) return;
      el.className = "r-kminfo r-kmload";
      el.innerHTML = '<span class="r-kmtxt"><span class="r-spin" aria-hidden="true"></span>' + esc(t("kmCalc")) + "</span>";
      return;
    }
    var chave = r.km + "|" + cur.idaVolta + "|" + r.fora;
    if (el.dataset.k === chave && el.classList.contains("r-kmok")) return;
    el.dataset.k = chave;
    el.className = "r-kminfo r-kmok";
    el.innerHTML = '<b class="r-kmok-t"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' + esc(t(cur.idaVolta ? "kmOkIV" : "kmOk")) + "</b>" +
      "<span>" + esc((cur.origem || "") + " → " + (cur.destino || "")) + "</span>" + (r.fora ? "<span>" + esc(t("kmFora")) + "</span>" : "");
  }
  var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function contar(node, alvo, ms, fmt) {
    if (!node) return;
    if (reduz) { node.textContent = fmt(alvo); return; }
    var t0 = null;
    requestAnimationFrame(function passo(ts) {
      if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / ms), e = 1 - Math.pow(1 - p, 3);
      node.textContent = fmt(alvo * e);
      if (p < 1 && node.isConnected) requestAnimationFrame(passo);
    });
  }
  var precosVistos = {};
  function animarPrecos() {
    if (!cur) return;
    $$("#r-cats .r-cat").forEach(function (l) {
      var i = l.querySelector('input[name="categoria"]'), em = l.querySelector(".r-price");
      if (!i || !em || em.classList.contains("r-pmsg")) return;
      var q = quotes[i.value]; if (!q || !q.ok) return;
      var chave = cur.servico + ":" + i.value, antes = precosVistos[chave];
      var tot = totalQ(q); precosVistos[chave] = tot;
      if (antes === tot) return;
      var txt = em.firstChild; if (!txt || txt.nodeType !== 3) return;
      em.classList.remove("r-flash"); void em.offsetWidth; em.classList.add("r-flash");
      contar({ set textContent(v) { txt.nodeValue = v; }, isConnected: true }, tot, 700, function (v) { return brl(Math.round(v)); });
    });
  }
  /* desenho lateral de cada categoria (silhueta genérica em linha dourada, sem marca) */
  // foto real quando houver; sem foto, fica o desenho
  var CARRO_FOTO = { comum: "/img/transfer-carro-comum-prata-foz-do-iguacu-560.webp", exec: "/img/sedan-executivo-corolla-preto-avenida-560.webp", suv: "/img/suv-executivo-corolla-cross-preto-560.webp",
    luxo: "/img/motorista-executivo-suv-preto-560.webp", sete: "/img/transfer-carro-7-lugares-preto-foz-do-iguacu-560.webp", van: "/img/van-executiva-preta-transfer-foz-do-iguacu-560.webp" };
  // texto alternativo das fotos (SEO e acessibilidade), nos 3 idiomas
  var CARRO_ALT = {
    comum: { pt: "Carro comum prata para transfer em Foz do Iguaçu, com motorista em frente ao hotel", en: "Silver standard car for transfers in Foz do Iguaçu, with the driver at the hotel", es: "Auto estándar plateado para traslados en Foz do Iguaçu, con el chofer frente al hotel" },
    exec: { pt: "Sedan executivo preto para transfer em Foz do Iguaçu", en: "Black executive sedan for transfers in Foz do Iguaçu", es: "Sedán ejecutivo negro para traslados en Foz do Iguaçu" },
    suv: { pt: "SUV executivo preto com motorista de terno em hotel de Foz do Iguaçu", en: "Black executive SUV with a suited driver at a hotel in Foz do Iguaçu", es: "SUV ejecutivo negro con chofer de traje en un hotel de Foz do Iguaçu" },
    luxo: { pt: "Executivo Luxo: carro premium preto com motorista recebendo passageiros em Foz do Iguaçu", en: "Luxury: black premium car with the driver welcoming passengers in Foz do Iguaçu", es: "Lujo: auto premium negro con el chofer recibiendo pasajeros en Foz do Iguaçu" },
    sete: { pt: "Carro de 7 lugares preto com motorista colocando as malas, transfer em Foz do Iguaçu", en: "Black 7-seater with the driver loading luggage, transfer in Foz do Iguaçu", es: "Auto de 7 plazas negro con el chofer cargando las valijas, traslado en Foz do Iguaçu" },
    van: { pt: "Van executiva preta com motorista de terno, transfer para grupos em Foz do Iguaçu", en: "Black executive van with a suited driver, group transfer in Foz do Iguaçu", es: "Van ejecutiva negra con chofer de traje, traslado para grupos en Foz do Iguaçu" } };
  var CARRO_SVG = {"comum":"<svg class=\"cv\" viewBox=\"0 0 244 84\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"122\" cy=\"80\" rx=\"104\" ry=\"3.2\" class=\"cv-s\"/><path d=\"M22,64 L22,56 Q24,50 36,48 L66,46 L90,32 Q97,28 108,28 L140,28 Q151,28 161,35 L176,46 L204,49 Q216,51 216,60 L216,66 Q216,70 210,70 L193,70 A15,15 0 0 0 163,70 L82,70 A15,15 0 0 0 52,70 L28,70 Q22,70 22,64 Z\" class=\"cv-b\"/><path d=\"M93,34 Q99,31 108,31 L122,31 L122,45 L74,46 Z\" class=\"cv-g\"/><path d=\"M126,31 L139,31 Q149,31 157,37 L167,45 L126,45 Z\" class=\"cv-g\"/><circle cx=\"67\" cy=\"70\" r=\"12\" class=\"cv-w\"/><circle cx=\"67\" cy=\"70\" r=\"5.4\" class=\"cv-h\"/><circle cx=\"178\" cy=\"70\" r=\"12\" class=\"cv-w\"/><circle cx=\"178\" cy=\"70\" r=\"5.4\" class=\"cv-h\"/></svg>","exec":"<svg class=\"cv\" viewBox=\"0 0 244 84\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"122\" cy=\"78\" rx=\"104\" ry=\"3.2\" class=\"cv-s\"/><path d=\"M12,62 L12,54 Q14,47 28,45 L62,43 L90,27 Q98,22 112,22 L148,22 Q160,22 172,30 L190,43 L220,47 Q232,49 232,58 L232,64 Q232,68 226,68 L206,68 A16,16 0 0 0 174,68 L80,68 A16,16 0 0 0 48,68 L18,68 Q12,68 12,62 Z\" class=\"cv-b\"/><path d=\"M94,29 Q101,25 112,25 L128,25 L128,42 L72,43 Z\" class=\"cv-g\"/><path d=\"M132,25 L147,25 Q158,25 168,32 L178,42 L132,42 Z\" class=\"cv-g\"/><circle cx=\"64\" cy=\"68\" r=\"13\" class=\"cv-w\"/><circle cx=\"64\" cy=\"68\" r=\"5.9\" class=\"cv-h\"/><circle cx=\"190\" cy=\"68\" r=\"13\" class=\"cv-w\"/><circle cx=\"190\" cy=\"68\" r=\"5.9\" class=\"cv-h\"/></svg>","suv":"<svg class=\"cv\" viewBox=\"0 0 244 84\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"122\" cy=\"76\" rx=\"104\" ry=\"3.2\" class=\"cv-s\"/><path d=\"M12,60 L12,42 Q13,35 24,34 L50,32 L68,14 Q72,10 80,10 L172,10 Q180,10 186,16 L202,32 L222,35 Q232,37 232,48 L232,62 Q232,66 226,66 L206,66 A18,18 0 0 0 170,66 L82,66 A18,18 0 0 0 46,66 L18,66 Q12,66 12,60 Z\" class=\"cv-b\"/><path d=\"M72,16 Q75,13 81,13 L120,13 L120,31 L56,31 Z\" class=\"cv-g\"/><path d=\"M124,13 L170,13 Q176,13 180,18 L194,31 L124,31 Z\" class=\"cv-g\"/><circle cx=\"64\" cy=\"66\" r=\"15\" class=\"cv-w\"/><circle cx=\"64\" cy=\"66\" r=\"6.8\" class=\"cv-h\"/><circle cx=\"188\" cy=\"66\" r=\"15\" class=\"cv-w\"/><circle cx=\"188\" cy=\"66\" r=\"6.8\" class=\"cv-h\"/></svg>","sete":"<svg class=\"cv\" viewBox=\"0 0 244 84\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"122\" cy=\"78\" rx=\"104\" ry=\"3.2\" class=\"cv-s\"/><path d=\"M12,62 L12,38 Q13,30 22,28 L40,26 L54,11 Q57,8 64,8 L178,8 Q186,8 192,15 L206,31 L222,35 Q232,37 232,50 L232,64 Q232,68 226,68 L206,68 A17,17 0 0 0 172,68 L82,68 A17,17 0 0 0 48,68 L18,68 Q12,68 12,62 Z\" class=\"cv-b\"/><path d=\"M58,13 Q60,11 65,11 L98,11 L98,28 L44,28 Z\" class=\"cv-g\"/><path d=\"M102,11 L140,11 L140,28 L102,28 Z\" class=\"cv-g\"/><path d=\"M144,11 L176,11 Q183,11 187,16 L198,28 L144,28 Z\" class=\"cv-g\"/><circle cx=\"65\" cy=\"68\" r=\"14\" class=\"cv-w\"/><circle cx=\"65\" cy=\"68\" r=\"6.3\" class=\"cv-h\"/><circle cx=\"189\" cy=\"68\" r=\"14\" class=\"cv-w\"/><circle cx=\"189\" cy=\"68\" r=\"6.3\" class=\"cv-h\"/></svg>","luxo":"<svg class=\"cv\" viewBox=\"0 0 244 84\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"122\" cy=\"78\" rx=\"104\" ry=\"3.2\" class=\"cv-s\"/><path d=\"M8,62 L8,54 Q10,46 26,44 L66,42 L98,25 Q106,20 122,20 L156,20 Q170,20 184,29 L204,42 L226,46 Q236,48 236,57 L236,64 Q236,68 230,68 L212,68 A16,16 0 0 0 180,68 L78,68 A16,16 0 0 0 46,68 L14,68 Q8,68 8,62 Z\" class=\"cv-b\"/><path d=\"M102,27 Q110,23 122,23 L138,23 L138,40 L76,41 Z\" class=\"cv-g\"/><path d=\"M142,23 L155,23 Q168,23 180,31 L190,40 L142,40 Z\" class=\"cv-g\"/><circle cx=\"62\" cy=\"68\" r=\"13\" class=\"cv-w\"/><circle cx=\"62\" cy=\"68\" r=\"5.9\" class=\"cv-h\"/><circle cx=\"196\" cy=\"68\" r=\"13\" class=\"cv-w\"/><circle cx=\"196\" cy=\"68\" r=\"5.9\" class=\"cv-h\"/></svg>","van":"<svg class=\"cv\" viewBox=\"0 0 244 84\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"122\" cy=\"80\" rx=\"104\" ry=\"3.2\" class=\"cv-s\"/><path d=\"M8,64 L8,14 Q8,6 18,6 L176,6 Q188,6 196,16 L212,34 Q230,38 232,50 L232,66 Q232,70 226,70 L208,70 A16,16 0 0 0 176,70 L76,70 A16,16 0 0 0 44,70 L14,70 Q8,70 8,64 Z\" class=\"cv-b\"/><path d=\"M18,14 L50,14 L50,32 L18,32 Z\" class=\"cv-g\"/><path d=\"M56,14 L96,14 L96,32 L56,32 Z\" class=\"cv-g\"/><path d=\"M102,14 L142,14 L142,32 L102,32 Z\" class=\"cv-g\"/><path d=\"M148,14 L178,14 Q186,14 192,21 L202,32 L148,32 Z\" class=\"cv-g\"/><circle cx=\"60\" cy=\"70\" r=\"13\" class=\"cv-w\"/><circle cx=\"60\" cy=\"70\" r=\"5.9\" class=\"cv-h\"/><circle cx=\"192\" cy=\"70\" r=\"13\" class=\"cv-w\"/><circle cx=\"192\" cy=\"70\" r=\"5.9\" class=\"cv-h\"/></svg>"};
  function catsHtml() {
    var s = svc(cur.servico), out = "", dv = divisao();
    Object.keys(CAT.categorias).forEach(function (k) {
      if (!(k in s.precos)) return;
      var c = CAT.categorias[k], q = quotes[k];
      var info = (CARRO_FOTO[k] ? '<span class="r-foto"><img src="' + CARRO_FOTO[k] + '" width="560" height="315" loading="lazy" alt="' + esc(CARRO_ALT[k] ? L(CARRO_ALT[k]) : L(c.nome)) + '"></span>' : CARRO_SVG[k] ? '<span class="r-cv">' + CARRO_SVG[k] + "</span>" : "") + (c.destaque ? '<i class="r-dest">' + esc(L(c.destaque)) + "</i>" : "") + "<b>" + esc(L(c.nome)) + "</b><span>" + esc(L(c.desc)) + "</span><span>" + esc(t("ate", { n: c.pax })) + " · " +
        esc(c.malasCheio != null ? t("malasTxt7", { n: c.malas, p: c.paxFolga, c: c.malasCheio }) : t("malasTxt", { n: c.malas }) + (c.malasMao ? t("malasMao", { n: c.malasMao }) : "")) + "</span>" +
        (dv.malas > refCat(k, dv.pax) ? '<span class="r-malas-x">' + esc(t("malasCard", { n: dv.malas })) + "</span>" : "") +
        (c.benef ? '<ul class="r-bf">' + c.benef.filter(function (x) { return !x.fr || s.fronteira; }).map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join("") + "</ul>" : "") +
        '<span class="r-ref">' + esc(t("ref", { m: c.ref })) + "</span>";
      if (s.precos[k] == null || (q && q.consulta)) {
        out += '<div class="r-cat r-cat-q">' + info + '<a target="_blank" rel="noopener" href="' + waLink(t("pedir") + ": " + L(s.nome) + " — " + L(c.nome)) + '">' + esc(t("consulta")) + " →</a></div>";
        return;
      }
      var ok = q && q.ok, price = !q ? t("calculando") : ok ? brl(totalQ(q)) : errTxt(q);
      out += '<label class="r-cat' + (c.destaque ? " r-cat-dest" : "") + (ok ? "" : " r-off") + (cur.categoria === k && ok ? " on" : "") + '"><input type="radio" name="categoria" value="' + k + '"' +
        (cur.categoria === k && ok ? " checked" : "") + (ok ? "" : " disabled") + ">" + info + '<em class="r-price' + (ok ? "" : " r-pmsg") + '">' + esc(price) +
        (ok && q.dataEspecial ? ' <small class="r-esp">' + esc(t("especial", { p: CAT.config.feriadoAcrescimoPct })) + "</small>" : "") + (ok && dv.n > 1 ? '<small class="r-pcarro">' + esc(t("porCarro", { v: brl(semCad(q)), n: dv.n })) + "</small>" : "") + (ok ? fxTxt(totalQ(q)) + parcTxt(totalQ(q)) : "") + "</em></label>";
    });
    return out;
  }
  function renderCats() { var el = $("#r-cats"); if (el) el.innerHTML = catsHtml(); updateFoot(); }
  function updateFoot() {
    var v = $("#r-foot-v"), l = $("#r-foot-l"); if (!v) return;
    var q = cur && cur.categoria && quotes[cur.categoria];
    if (q && q.ok) { l.textContent = t("footTot"); v.textContent = brl(totalQ(q)); } else { l.textContent = t("footSel"); v.textContent = ""; }
  }
  function readModal() {
    var fm = $("#r-modal-b"), g = function (n) { var el = fm.querySelector('[name="' + n + '"]'); return el ? (el.type === "checkbox" ? el.checked : el.value) : undefined; };
    ["sentido", "data", "hora", "voo", "origem", "destino", "obs"].forEach(function (k) { var v = g(k); if (v !== undefined) cur[k] = String(v).trim(); });
    if (g("local") !== undefined) {
      var loc = String(g("local")).trim(), ae = aeroNome(cur.servico);
      if (cur.sentido === "saida") { cur.origem = loc; cur.destino = ae; } else { cur.origem = ae; cur.destino = loc; }
      cur.local = loc; avisoAr();
      var ll = $("#r-local-l"); if (ll) ll.textContent = t(cur.sentido === "saida" ? "localSai" : "localCheg") + " *";
    }
    ["pax", "malas", "malasBordo", "mochilas", "carros", "cadeirinhas", "horasExtras", "horas", "dias"].forEach(function (k) { var v = g(k); if (v !== undefined) cur[k] = Math.max(0, parseInt(v, 10) || 0); });
    cur.carros = Math.min(5, Math.max(1, cur.carros || 1));
    if (cur.pax < 1) cur.pax = 1;
    cur.pet = !!g("pet");
    if (g("idaVolta") !== undefined) {
      cur.idaVolta = !!g("idaVolta");
      var vb = $("#r-volta"); if (vb) vb.hidden = !cur.idaVolta;
      cur.dataVolta = String(g("dataVolta") || ""); cur.horaVolta = String(g("horaVolta") || "");
      var dv = fm.querySelector('[name="dataVolta"]');
      if (cur.idaVolta && dv && !cur.dataVolta && cur.data) { dv.value = cur.data; cur.dataVolta = cur.data; }
      if (dv && cur.data) dv.min = cur.data;
    }
    var r = fm.querySelector('[name="categoria"]:checked'); cur.categoria = r ? r.value : cur.categoria;
    dlAtualiza(fm);
  }
  function requestQuotes() {
    clearTimeout(qTimer);
    qTimer = setTimeout(function () {
      if (!cur) return;
      var seq = ++qSeq, body = JSON.parse(JSON.stringify(cur)), dv = divisao(); delete body.categoria; delete body.carros;
      body.pax = dv.pax; body.malas = dv.malas;
      var ehKm = svc(cur.servico).tipo === "km";
      function todas(e) { quotes = {}; Object.keys(svc(cur.servico).precos).forEach(function (k) { quotes[k] = { ok: false, erro: e }; }); renderCats(); }
      if (ehKm && (!cur.de || !cur.para)) { renderKmInfo(null); todas("rota_falta"); return; }
      if (!cur.data || !cur.hora) { if (!ehKm) { todas("data_hora"); return; } body.data = hoje(); body.hora = "23:58"; body.dataVolta = body.data; body.horaVolta = "23:59"; body._soRota = true; }
      if (ehKm) renderKmInfo({ carregando: true });
      api("/api/cotacao", body).then(function (r) {
        if (seq !== qSeq || !cur) return;
        if (ehKm) { renderKmInfo(r && (r.rota || r)); if (!r || !r.ok) { todas(r && r.erro || "calc_indisponivel"); return; } }
        quotes = (r && r.categorias) || {};
        if (body._soRota) Object.keys(quotes).forEach(function (k) { if (quotes[k] && (quotes[k].ok || quotes[k].erro === "antecedencia")) quotes[k] = { ok: false, erro: "data_hora" }; });
        if (body._soRota) Object.keys(quotes).forEach(function (k) { if (quotes[k] && /^volta_/.test(quotes[k].erro)) quotes[k] = { ok: false, erro: "data_hora" }; });
        if (cur.categoria && !(quotes[cur.categoria] && quotes[cur.categoria].ok)) cur.categoria = null;
        renderCats(); animarPrecos();
      }).catch(function () { if (seq === qSeq) { $("#r-merr").textContent = t("e_rede"); } });
    }, 250);
  }
  function closeModal() { var m = $("#r-modal"); if (m.close) m.close(); else m.removeAttribute("open"); cur = null; }

  /* ---------- carrinho ---------- */
  function saveCart() { store.set("cart2", S.cart); var bx = $("#r-sharebox"); if (bx) bx.hidden = true; renderCart(); }
  function fmtDate(d) { var p = String(d).split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  /* data por extenso, com dia da semana e mês escrito, para o cliente não trocar dia e mês (ex.: 11/02 virar 11/12) */
  function locale() { return S.lang === "pt" ? "pt-BR" : S.lang; }
  function dataLonga(d, curta) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d || "")) return "";
    try { return new Intl.DateTimeFormat(locale(), curta ? { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" } : { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z")); }
    catch (e) { return fmtDate(d); }
  }
  function diasAte(d) { return Math.round((Date.parse(d + "T12:00:00Z") - Date.parse(hoje() + "T12:00:00Z")) / 864e5); }
  function dlTag(n) { return '<small class="r-dl" data-dl="' + n + '"></small>'; }
  function dlAtualiza(fm) {
    (fm || document).querySelectorAll("[data-dl]").forEach(function (el) {
      var d = cur && cur[el.dataset.dl], n = d ? diasAte(d) : NaN;
      if (!d || !isFinite(n) || n < 0) { el.textContent = ""; el.className = "r-dl"; return; }
      var rel = n === 0 ? t("dlHoje") : n === 1 ? t("dlAmanha") : t("dlDias").replace("{n}", n);
      el.textContent = (n <= 7 ? t("dlConfira") + " " : "") + dataLonga(d) + " · " + rel;
      el.className = "r-dl" + (n <= 7 ? " perto" : "");
    });
  }
  function itemDesc(it) {
    var s = svc(it.servico), c = CAT.categorias[it.categoria], parts = [L(c.nome) + " · " + dataLonga(it.data, true) + " " + it.hora];
    if (s.sentido) parts.push(t(it.sentido));
    if (it.voo) parts.push(t("voo") + ": " + it.voo);
    if (it.origem) parts.push(t("origem").replace(/ \(.*\)/, "") + ": " + it.origem);
    if (it.destino) parts.push(t("destino") + ": " + it.destino);
    if (it.obs) parts.push(t("obsItem").replace(/ \(.*\)/, "") + ": " + it.obs);
    if (it.idaVolta && it.dataVolta) parts.push(t("voltaTxt") + ": " + dataLonga(it.dataVolta, true) + " " + it.horaVolta);
    parts.push(t("pax") + ": " + it.pax + " · " + t("bagagens") + ": " + bagTxt(it));
    return parts;
  }
  function modosDe(it) { return (it.cot && it.cot.modos) || ["total"]; }
  function pagamento(escolha) {
    var tot = 0, agora = 0, cheio = 0, pct = S.cupom ? S.cupom.pct : 0;
    S.cart.forEach(function (it) {
      var m = modosDe(it), modo = m.indexOf(escolha) > -1 ? escolha : m[0];
      var v = pct ? Math.round(it.cot.valor * (1 - pct / 100) * 100) / 100 : it.cot.valor;
      cheio += it.cot.valor; tot += v; agora += modo === "total" ? v : Math.round(v * CAT.config.sinalPct / 100);
    });
    return { total: Math.round(tot * 100) / 100, agora: Math.round(agora * 100) / 100, desconto: Math.round((cheio - tot) * 100) / 100 };
  }
  function renderCart() {
    $("#r-cart-tit").textContent = t("carrinho");
    var box = $("#r-cart-items");
    if (!S.cart.length) box.innerHTML = '<div class="r-empty"><span class="r-empty-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.4 11.2a1.6 1.6 0 001.6 1.3h8.6a1.6 1.6 0 001.6-1.2L21 8H6.1"/></svg></span><b>' + esc(t("vazioTit")) + "</b><p>" + esc(t("vazioTxt")) + '</p><p class="r-empty-dica">' + esc(t("vazioDica")) + "</p></div>";
    else box.innerHTML = S.cart.map(function (it, i) {
      var s = svc(it.servico); if (!s) return "";
      return '<div class="r-ci"><b>' + esc(L(s.nome)) + "</b><span>" + itemDesc(it).map(esc).join("<br>") + '</span><div class="r-ci-f"><em>' + brl(it.cot.valor) + fxTxt(it.cot.valor) +
        '</em><button type="button" class="r-link" data-rm="' + i + '">' + esc(t("remover")) + "</button></div></div>";
    }).join("");
    var tot = S.cart.reduce(function (a, it) { return a + it.cot.valor; }, 0);
    $("#r-cart-tot").innerHTML = S.cart.length ? "<div><span>" + esc(t("total")) + "</span><b>" + brl(tot) + fxTxt(tot) + "</b></div>" : "";
    $("#r-go").disabled = !S.cart.length; $("#r-go").hidden = !S.cart.length; $("#r-go").textContent = t("continuar");
    var sb = $("#r-share"); if (sb) { sb.hidden = !S.cart.length; sb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>' + esc(t("compartilhar")); }
    if (!S.cart.length) { var bx = $("#r-sharebox"); if (bx) bx.hidden = true; }
    $("#r-bar-n").textContent = S.cart.length; $("#r-bar-v").textContent = S.cart.length ? brl(tot) + (fxStr(tot) ? " (" + fxStr(tot) + ")" : "") : "";
    $("#r-bar").hidden = !S.cart.length; $("#r-bar-go").textContent = t("verReserva");
    if (!$("#r-checkout").hidden) updatePay();
  }

  /* ---------- telefone: país (código) + número, e canal de contato preferido ----------
     O cliente escolhe o país numa lista (com bandeira e código) e digita só o número.
     Se colar o número com "+", o país é trocado sozinho. Validação de tamanho por país. */
  // [ISO, código, mín, máx dígitos do número nacional, exemplo]
  var PAISES_TEL = [["BR", "55", 10, 11, "45 99999-9999"], ["AR", "54", 10, 11, "11 2345-6789"], ["PY", "595", 9, 9, "981 123456"], ["UY", "598", 8, 8, "94 123 456"],
    ["CL", "56", 9, 9, "9 1234 5678"], ["US", "1", 10, 10, "909 913 4545"], ["CA", "1", 10, 10, "416 555 0123"], ["MX", "52", 10, 10, "55 1234 5678"],
    ["CO", "57", 10, 10, "300 123 4567"], ["PE", "51", 9, 9, "912 345 678"], ["BO", "591", 8, 8, "7123 4567"], ["EC", "593", 9, 9, "99 123 4567"],
    ["VE", "58", 10, 10, "412 123 4567"], ["PT", "351", 9, 9, "912 345 678"], ["ES", "34", 9, 9, "612 34 56 78"], ["FR", "33", 9, 9, "6 12 34 56 78"],
    ["DE", "49", 10, 11, "1512 3456789"], ["IT", "39", 9, 10, "312 345 6789"], ["GB", "44", 10, 10, "7400 123456"], ["IE", "353", 9, 9, "85 123 4567"],
    ["NL", "31", 9, 9, "6 12345678"], ["BE", "32", 9, 9, "470 12 34 56"], ["CH", "41", 9, 9, "78 123 45 67"], ["AT", "43", 10, 13, "664 123456"],
    ["PL", "48", 9, 9, "512 345 678"], ["SE", "46", 9, 9, "70 123 45 67"], ["NO", "47", 8, 8, "406 12 345"], ["DK", "45", 8, 8, "20 12 34 56"],
    ["FI", "358", 9, 10, "41 2345678"], ["IL", "972", 9, 9, "50 123 4567"], ["RU", "7", 10, 10, "912 345 6789"], ["ZA", "27", 9, 9, "71 123 4567"],
    ["AU", "61", 9, 9, "412 345 678"], ["NZ", "64", 8, 10, "21 123 4567"], ["JP", "81", 10, 10, "90 1234 5678"], ["KR", "82", 9, 10, "10 1234 5678"],
    ["CN", "86", 11, 11, "131 2345 6789"], ["IN", "91", 10, 10, "81234 56789"], ["AE", "971", 9, 9, "50 123 4567"]];
  var TEL_POR_ISO = {}; PAISES_TEL.forEach(function (p) { TEL_POR_ISO[p[0]] = p; });
  function nomePais(iso, lg) { try { return new Intl.DisplayNames([lg || (S.lang === "pt" ? "pt-BR" : S.lang)], { type: "region" }).of(iso) || iso; } catch (e) { return iso; } }
  function bandeira(iso) { try { return String.fromCodePoint.apply(null, iso.split("").map(function (c) { return 127397 + c.charCodeAt(0); })); } catch (e) { return ""; } }
  function paisInicial() {
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]);
    for (var i = 0; i < langs.length; i++) { var m = /-([A-Za-z]{2})$/.exec(langs[i] || ""); if (m && TEL_POR_ISO[m[1].toUpperCase()]) { var iso = m[1].toUpperCase();
      // navegador em português do Brasil numa página em inglês/espanhol (tradutor) não decide o país
      if (!(iso === "BR" && S.lang !== "pt")) return iso; } }
    return S.lang === "en" ? "US" : S.lang === "es" ? "AR" : "BR";
  }
  function telOpcoes(sel) {
    var l = PAISES_TEL.map(function (p) { return { iso: p[0], ddi: p[1], nome: nomePais(p[0]) }; });
    var fixos = ["BR", "AR", "PY", "US"], topo = l.filter(function (x) { return fixos.indexOf(x.iso) >= 0; }).sort(function (a, b) { return fixos.indexOf(a.iso) - fixos.indexOf(b.iso); });
    var resto = l.filter(function (x) { return fixos.indexOf(x.iso) < 0; }).sort(function (a, b) { return a.nome.localeCompare(b.nome); });
    var op = function (x) { return '<option value="' + x.iso + '"' + (x.iso === sel ? " selected" : "") + ">" + bandeira(x.iso) + " +" + x.ddi + " " + esc(x.nome) + "</option>"; };
    return topo.map(op).join("") + '<option disabled>──────────</option>' + resto.map(op).join("") + '<option value="XX"' + (sel === "XX" ? " selected" : "") + ">🌐 " + esc(t("telOutro")) + "</option>";
  }
  function telIso() { var el = $('#r-checkout-f [name="ddi"]'); return el ? el.value : "BR"; }
  function telAtualizarDica() {
    var p = TEL_POR_ISO[telIso()], i = $('#r-checkout-f [name="telefone"]'), c = $("#r-ddi-cod");
    if (i) i.placeholder = p ? p[4] : "+00 000 000 000";
    if (c) c.textContent = p ? "+" + p[1] : "+";
  }
  // número colado com "+" ou com o código do país: troca o país e deixa só o número nacional
  function telColado(el) {
    var v = el.value.trim(); if (v.charAt(0) !== "+" && v.indexOf("00") !== 0) return;
    var d = v.replace(/\D/g, "").replace(/^00/, ""), melhor = null;
    PAISES_TEL.forEach(function (p) { if (d.indexOf(p[1]) === 0 && (!melhor || p[1].length > melhor[1].length)) melhor = p; });
    if (!melhor) return;
    if (melhor[1] === "1") { var at = TEL_POR_ISO[telIso()]; if (at && at[1] === "1") melhor = at; } // EUA e Canadá têm o mesmo código
    var s = $('#r-checkout-f [name="ddi"]'); if (s) s.value = melhor[0];
    el.value = d.slice(melhor[1].length); telAtualizarDica(); atualizarProv();
  }
  // telefone completo no formato internacional (+código número) ou erro
  function telMontar() {
    var iso = telIso(), bruto = g0("telefone"), d = bruto.replace(/\D/g, ""), p = TEL_POR_ISO[iso];
    if (iso === "XX" || !p) { if (d.length < 8 || d.length > 15) return { erro: true }; return { tel: "+" + d, pais: "" }; }
    if (d.indexOf(p[1]) === 0 && d.length > p[3]) d = d.slice(p[1].length); // digitou o código de novo
    if (d.length > p[3] && d.charAt(0) === "0") d = d.slice(1); // 0 de discagem nacional
    if (iso === "AR" && d.length === 10 && d.charAt(0) !== "9") d = "9" + d; // celular argentino no WhatsApp: +54 9
    if (iso === "AR" && d.length === 11 && d.charAt(0) === "9") { /* ok */ } else if (d.length < p[2] || d.length > p[3]) return { erro: true };
    return { tel: "+" + p[1] + " " + d, pais: nomePais(iso, "pt-BR") };
  }
  function g0(n) { var el = $('#r-checkout-f [name="' + n + '"]'); return el ? String(el.value || "").trim() : ""; }
  function contatoHtml() {
    var ops = [["whatsapp", "WhatsApp"], ["telegram", "Telegram"], ["sms", "SMS"], ["email", t("email")]];
    return '<p class="r-lbl">' + esc(t("contatoPor")) + '</p><div class="r-opts r-contato">' + ops.map(function (o, i) {
      return '<label class="r-opt' + (i === 0 ? " on" : "") + '"><input type="radio" name="contato" value="' + o[0] + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(o[1]) + "</span></label>"; }).join("") + "</div>";
  }

  /* ---------- checkout ---------- */
  var tsId = null;
  function renderCheckout() {
    var temEscolha = S.cart.some(function (it) { return modosDe(it).length > 1; });
    var cfg = CAT.config;
    var pc = parceiroAtual();
    var h = (pc ? '<div class="r-parc"><b>Reserva de parceiro: ' + esc(pc.nome || "") + '</b><span>Preencha os dados do passageiro. A reserva aparece na sua <a href="/parceiro/">área de parceiro</a> com a comissão.</span></div>' : "") +
      "<h2>" + esc(pc ? "Dados do passageiro" : t("dados")) + '</h2><div class="r-row">' + field(t("nome") + " *", '<input name="nome" required autocomplete="name" maxlength="120">') +
      field(t("email") + " *", '<input name="email" type="email" required autocomplete="email" maxlength="160">') + "</div>" +
      '<div class="r-f"><span>' + esc(t("tel")) + ' *</span><div class="r-telbox"><select name="ddi" aria-label="' + esc(t("pais")) + '">' + telOpcoes(paisInicial()) + '</select>' +
      '<span class="r-ddi" id="r-ddi-cod" aria-hidden="true"></span><input name="telefone" type="tel" inputmode="tel" required autocomplete="tel-national" maxlength="25" aria-label="' + esc(t("tel")) + '"></div>' +
      '<small class="r-sm" id="r-tel-dica">' + esc(t("telDica")) + "</small></div>" + contatoHtml() +
      field(t("obs"), '<textarea name="observacoes" rows="2" maxlength="1000"></textarea>') +
      '<input type="text" name="website" tabindex="-1" autocomplete="off" class="r-hp" aria-hidden="true">' +
      (pc ? "" : '<div class="r-cupom" id="r-cupom"></div>') +
      '<p class="r-lbl">' + esc(t("pagar")) + "</p>" +
      (temEscolha ? '<div class="r-opts">' + opt("modo", "sinal", t("pSinal", { p: cfg.sinalPct }), true) + opt("modo", "total", t("pTotal"), false) + "</div>" : "") +
      '<div class="r-paybox" id="r-paybox"></div><p class="r-sm" id="r-regra"></p>' +
      (provsDisp().length > 1 && !pc ? '<p class="r-lbl">' + esc(t("pagCom")) + '</p><div class="r-opts r-provs">' +
        ["infinitepay", "paypal"].map(function (v) { var k = v === "paypal" ? "provInt" : "provBr";
          return '<label class="r-opt"><input type="radio" name="provedor" value="' + v + '"><span><b>' + esc(t(k)) + "</b><small>" + esc(t(k + "S", { p: CAT.config.paypalTaxaPct || 0 })) + "</small></span></label>"; }).join("") + "</div>" : "") +
      '<p class="r-sm" id="r-paginfo">' + esc(pagOnline() ? provInfo() : t("pagInfo")) + "</p>" +
      '<label class="r-chk"><input type="checkbox" name="consentimento" required> <span>' + t("aceito", { h: cfg.cancelamento.gratisAteHoras, d: cfg.cancelamento.devolveDepoisPct }) + "</span></label>" +
      (cfg.turnstileSiteKey ? '<div id="r-ts"></div>' : "") +
      '<p class="r-err" id="r-cerr" role="alert"></p><button type="submit" class="r-btn r-big" id="r-send">' + esc(t(pagOnline() ? "enviarPagar" : "enviar")) + '</button><div id="r-done"></div>';
    $("#r-checkout-f").innerHTML = h;
    if (pc) api("/api/parceiro/eu").then(function (r) { if (!r || !r.ok) { store.set("parceiro", null); var b = $(".r-parc"); if (b) b.remove(); } }).catch(function () {});
    telAtualizarDica(); renderCupom(); updatePay(); atualizarProv();
    if (cfg.turnstileSiteKey) loadTurnstile();
  }
  function loadTurnstile() {
    function render() { try { tsId = window.turnstile.render("#r-ts", { sitekey: CAT.config.turnstileSiteKey, language: S.lang === "pt" ? "pt-br" : S.lang }); } catch (e) {} }
    if (window.turnstile) return render();
    var sc = document.createElement("script"); sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; sc.async = true; sc.onload = render; document.head.appendChild(sc);
  }
  function opt(n, v, label, checked) {
    return '<label class="r-opt"><input type="radio" name="' + n + '" value="' + v + '"' + (checked ? " checked" : "") + "><span>" + esc(label) + "</span></label>";
  }
  function escolhaAtual() { var r = $('#r-checkout-f [name="modo"]:checked'); return r ? r.value : "sinal"; }
  function renderCupom() {
    var el = $("#r-cupom"); if (!el) return;
    if (S.cupom) { el.innerHTML = '<p class="r-cupok">' + esc(t("cupomOk", { c: S.cupom.codigo, p: String(S.cupom.pct).replace(".", ",") })) + ' <button type="button" class="r-link" id="r-cupom-x">' + esc(t("cupomRem")) + "</button></p>"; $("#r-cupom-x").onclick = function () { S.cupom = null; renderCupom(); updatePay(); }; return; }
    el.innerHTML = '<label class="r-f"><span>' + esc(t("cupom")) + '</span><div class="r-cupin"><input id="r-cupom-i" maxlength="30" autocomplete="off" style="text-transform:uppercase"><button type="button" class="r-btn r-ghost" id="r-cupom-b">' + esc(t("cupomBtn")) + '</button></div></label><p class="r-err" id="r-cupom-e"></p>';
    var aplicar = function () {
      var c = $("#r-cupom-i").value.trim(); if (!c) return;
      api("/api/cupom", { codigo: c }).then(function (r) {
        if (r && r.ok) { S.cupom = { codigo: r.codigo, pct: r.pct }; renderCupom(); updatePay(); }
        else $("#r-cupom-e").textContent = t("e_" + ((r && r.erro) || "cupom_invalido"));
      });
    };
    $("#r-cupom-b").onclick = aplicar;
    // veio pelo link de um parceiro/influenciador: aplica o cupom dele uma vez (o cliente pode remover)
    if (!S.refTentado) { S.refTentado = true; try { var rf = JSON.parse(localStorage.getItem("iet_ref") || "null"); if (rf && rf.ate > Date.now() && rf.c) { $("#r-cupom-i").value = rf.c; aplicar(); } } catch (e) {} }
    $("#r-cupom-i").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); aplicar(); } });
  }
  function updatePay() {
    var box = $("#r-paybox"); if (!box) return;
    // regra de pagamento só desta reserva (evita o cliente ler "sinal" quando o carrinho é 100%)
    var rg = $("#r-regra");
    if (rg) {
      var temEsc = S.cart.some(function (it) { return modosDe(it).length > 1; }), temSinal = S.cart.some(function (it) { return modosDe(it).indexOf("sinal") > -1; });
      rg.textContent = t(temEsc ? "regraEscolha" : temSinal ? "regraSinal" : "regraTotal", { p: CAT.config.sinalPct });
    }
    var p = pagamento(escolhaAtual()), taxa = taxaPayPal(p.agora);
    if (taxa) { p.total = Math.round((p.total + taxa) * 100) / 100; p.agora = Math.round((p.agora + taxa) * 100) / 100; }
    // a taxa do PayPal entra no valor (sem linha separada): o cliente vê o total da forma de pagamento escolhida
    box.innerHTML = (p.desconto > 0 ? '<div class="r-desc"><span>' + esc(t("desconto")) + " (" + esc(S.cupom.codigo) + ")</span><b>− " + brl(p.desconto) + "</b></div>" : "") + "<div><span>" + esc(t("total")) + "</span><b>" + brl(p.total) + fxTxt(p.total) + "</b></div><div><span>" + esc(t("aPagar")) + "</span><b>" + brl(p.agora) + fxTxt(p.agora) + "</b></div>" +
      (provAtual() === "infinitepay" && parcStr(p.agora) ? '<p class="r-parcpag">' + esc(parcStr(p.agora)) + " no cartão</p>" : "") +
      (p.total - p.agora > 0.001 ? '<div class="r-sm"><span>' + esc(t("restante")) + "</span><span>" + brl(p.total - p.agora) + "</span></div>" : "") +
      (fxStr(p.total) ? '<p class="r-fxpag">' + esc(t("fxPag")) + "</p>" : "");
  }
  /* campo obrigatório vazio: destaca em vermelho e rola até ele (no celular o erro aparecia longe do campo) */
  function apontarFalta(form, nomes) {
    if (!form) return;
    for (var i = 0; i < nomes.length; i++) {
      var el = form.querySelector('[name="' + nomes[i] + '"]');
      if (!el || !el.offsetParent || String(el.value || "").trim()) continue;
      el.classList.add("r-falta");
      el.addEventListener("input", function () { this.classList.remove("r-falta"); }, { once: true });
      el.addEventListener("change", function () { this.classList.remove("r-falta"); }, { once: true });
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      if (el.type !== "date" && el.type !== "time") { try { el.focus({ preventScroll: true }); } catch (x) {} }
      return;
    }
  }
  function submitCheckout(e) {
    e.preventDefault();
    var f = $("#r-checkout-f"), g = function (n) { var el = f.querySelector('[name="' + n + '"]'); return el ? (el.type === "checkbox" ? el.checked : el.value.trim()) : ""; };
    var err = $("#r-cerr");
    if (!g("nome") || !g("telefone") || !g("email")) { err.textContent = t("e_campos"); apontarFalta(f, ["nome", "telefone", "email"]); return; }
    var tm = telMontar();
    if (tm.erro) { err.textContent = t("e_telefone_pais"); var ti = f.querySelector('[name="telefone"]'); if (ti) { ti.classList.add("r-falta"); ti.addEventListener("input", function () { this.classList.remove("r-falta"); }, { once: true }); ti.scrollIntoView({ behavior: "smooth", block: "center" }); try { ti.focus({ preventScroll: true }); } catch (x) {} } return; }
    if (!g("consentimento")) { err.textContent = t("e_consentimento"); return; }
    err.textContent = "";
    var btn = $("#r-send"); btn.disabled = true; btn.textContent = t("enviando");
    var body = {
      idioma: S.lang, consentimento: true, modoPagamento: escolhaAtual(), provedor: provAtual() || undefined, website: g("website"), cupom: S.cupom ? S.cupom.codigo : undefined,
      turnstile: tsId != null && window.turnstile ? window.turnstile.getResponse(tsId) : "",
      cliente: { nome: g("nome"), email: g("email"), telefone: tm.tel, pais: tm.pais, contato: (f.querySelector('[name="contato"]:checked') || {}).value || "whatsapp", observacoes: g("observacoes") },
      itens: S.cart.map(function (it) { var x = JSON.parse(JSON.stringify(it)); delete x.cot; return x; }),
    };
    track("begin_checkout", { value: pagamento(body.modoPagamento).total, currency: "BRL" });
    api("/api/pedidos", body).then(function (r) {
      if (!r || !r.ok) {
        btn.disabled = false; btn.textContent = t(pagOnline() ? "enviarPagar" : "enviar");
        if (tsId != null && window.turnstile) try { window.turnstile.reset(tsId); } catch (x) {}
        err.textContent = r && r.erro === "item_invalido" ? t("e_item_invalido", { m: errTxt({ erro: r.motivo, horas: r.detalhe && r.detalhe.horas, max: r.detalhe && r.detalhe.max }) }) : errTxt(r);
        return;
      }
      track("generate_lead", { value: r.total, currency: "BRL", transaction_id: r.codigo });
      store.set("ultimoPedido", { codigo: r.codigo, token: r.token, em: Date.now() });
      S.cart = []; saveCart();
      btn.hidden = true;
      if (r.pagamento && r.pagamento.url) {
        $("#r-done").innerHTML = '<div class="r-ok"><h3>' + esc(t("okPagTit")) + "</h3><p>" + esc(t("okPagTxt", { c: r.codigo })) + "</p>" +
          '<div class="r-actions r-center"><a class="r-btn r-big" href="' + esc(r.pagamento.url) + '">' + esc(t("okPagBtn", { v: brl(r.pagamento.valor) })) + "</a></div></div>";
        $("#r-done").scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () { location.href = r.pagamento.url; }, 1200);
        return;
      }
      $("#r-done").innerHTML = '<div class="r-ok"><h3>' + esc(t("okTit")) + "</h3><p>" + esc(t("okTxt", { c: r.codigo })) + "</p>" +
        '<div class="r-actions r-center"><a class="r-btn r-btn-wa" target="_blank" rel="noopener" href="' + esc(r.whatsapp) + '">' + esc(t("okWa")) +
        '</a><a class="r-btn r-btn-tg" target="_blank" rel="noopener" href="' + esc(tgLink()) + '">Telegram</a><button type="button" class="r-btn r-ghost" id="r-novo">' + esc(t("okNovo")) + "</button></div></div>";
      $("#r-done").scrollIntoView({ behavior: "smooth", block: "center" });
    }).catch(function () { btn.disabled = false; btn.textContent = t(pagOnline() ? "enviarPagar" : "enviar"); err.textContent = t("e_rede"); });
  }

  /* ---------- pacote compartilhado ---------- */
  var pacoteLink = null, cartAntes = null;
  function itensParaEnvio() { return S.cart.map(function (it) { var x = JSON.parse(JSON.stringify(it)); delete x.cot; return x; }); }
  function abrirShare() {
    var box = $("#r-sharebox"); if (!box) return;
    box.hidden = false; box.innerHTML = "<b>" + esc(t("shareGerando")) + "</b>";
    api("/api/pacotes", { itens: itensParaEnvio(), idioma: S.lang }).then(function (r) {
      if (!r || !r.ok) { box.innerHTML = "<b>" + esc(errTxt(r)) + "</b>"; return; }
      pacoteLink = r.url;
      var wa = "https://wa.me/?text=" + encodeURIComponent(t("shareTxt", { u: r.url }));
      var waEq = "https://wa.me/" + CAT.config.whatsapp + "?text=" + encodeURIComponent(t("shareEqTxt", { u: r.url }));
      box.innerHTML = "<b>" + esc(t("shareTit")) + '</b><input id="r-sh-url" readonly value="' + esc(r.url) + '"><div class="r-sh-acts">' +
        '<a class="r-sh-wa" target="_blank" rel="noopener" href="' + esc(wa) + '">' + esc(t("shareWa")) + "</a>" +
        '<button type="button" id="r-sh-copy">' + esc(t("shareCopy")) + "</button>" +
        (navigator.share ? '<button type="button" id="r-sh-nat">' + esc(t("shareMais")) + "</button>" : "") +
        '<a class="r-sh-eq" target="_blank" rel="noopener" href="' + esc(waEq) + '">' + esc(t("shareEq")) + "</a></div><small>" + esc(t("shareDica")) + "</small>";
      track("share", { method: "link", content_type: "pacote", item_id: r.codigo });
    }).catch(function () { box.innerHTML = "<b>" + esc(t("e_rede")) + "</b>"; });
  }
  function copiarLink(btn) {
    var i = $("#r-sh-url"); if (!i) return;
    var ok = function () { btn.textContent = t("shareCopiado"); setTimeout(function () { btn.textContent = t("shareCopy"); }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(i.value).then(ok, function () { i.select(); try { document.execCommand("copy"); ok(); } catch (e) {} });
    else { i.select(); try { document.execCommand("copy"); ok(); } catch (e) {} }
  }
  var ICO_PAC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>';
  function carregarPacote(codigo) {
    var el = $("#r-pacote");
    fetch("/api/pacotes/" + encodeURIComponent(codigo)).then(function (r) { return r.json(); }).then(function (r) {
      if (!r || !r.ok) throw new Error("pacote");
      if (r.idioma && !store.get("lang", "") && T[r.idioma] && r.idioma !== S.lang) { S.lang = r.idioma; if (!store.get("moeda", "")) S.moeda = moedaPadrao(); all(); }
      return Promise.all(r.itens.map(function (it) {
        return api("/api/cotacao", it).then(function (q) { return { it: it, q: q }; }).catch(function () { return { it: it, q: null }; });
      }));
    }).then(function (res) {
      var bons = [], ruins = [];
      res.forEach(function (x) {
        var s2 = svc(x.it.servico); if (!s2) return;
        if (x.q && x.q.ok) { var item = JSON.parse(JSON.stringify(x.it)); item.cot = { valor: x.q.valor, modos: x.q.modos, km: x.q.km }; bons.push(item); }
        else ruins.push(L(s2.nome) + (x.q ? " (" + errTxt(x.q) + ")" : ""));
      });
      cartAntes = S.cart.slice();
      if (bons.length) { S.cart = bons; saveCart(); }
      el.className = "r-pacote" + (bons.length ? "" : " r-pac-err"); el.hidden = false;
      el.innerHTML = ICO_PAC + "<div>" + (bons.length ? esc(t("pacoteOk", { n: bons.length })) : "") + (ruins.length ? "<small>" + esc(t("pacoteFalha", { l: ruins.join("; ") })) + "</small>" : "") + "</div>" +
        (bons.length && cartAntes.length ? '<button type="button" id="r-pac-undo">' + esc(t("pacoteDesfazer")) + "</button>" : "");
      track("view_promotion", { promotion_name: "pacote_compartilhado", items: bons.length });
      setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 250);
      var c = $("#r-cart"); if (c && bons.length) setTimeout(function () { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }, 300);
    }).catch(function () {
      el.className = "r-pacote r-pac-err"; el.hidden = false; el.innerHTML = ICO_PAC + "<div>" + esc(t("pacoteErro")) + "</div>";
    });
    try { var u = new URL(location.href); u.searchParams.delete("pacote"); history.replaceState(null, "", u); } catch (e) {}
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (e) {
    var li = e.target.closest("[data-aci]"); if (li) { acPick(li.dataset.acn, +li.dataset.aci); return; }
    if (!e.target.closest(".r-ac")) $$(".r-acl").forEach(function (u) { u.hidden = true; });
    var b = e.target.closest("button, a"); if (!b || !CAT) return;
    if (b.dataset.g) { S.grupo = b.dataset.g; renderList(); }
    else if (b.dataset.p) {
      S.pais = b.dataset.p; renderList();
      try { var u = new URL(location.href); if (S.pais === "todos") u.searchParams.delete("p"); else u.searchParams.set("p", S.pais); history.replaceState(null, "", u); } catch (x) {}
      track("select_content", { content_type: "pais", item_id: S.pais });
    }
    else if (b.dataset.sel) openSvc(b.dataset.sel);
    else if (b.hasAttribute("data-close")) closeModal();
    else if (b.dataset.rm !== undefined) { S.cart.splice(+b.dataset.rm, 1); saveCart(); }
    else if (b.dataset.lang) { S.lang = b.dataset.lang; store.set("lang", S.lang); if (!store.get("moeda", "")) S.moeda = moedaPadrao(); all(); }
    else if (b.dataset.moeda) {
      S.moeda = b.dataset.moeda; store.set("moeda", S.moeda); renderStatic(); renderList(); renderCart();
      if (cur) renderCats();
      track("select_content", { content_type: "moeda", item_id: S.moeda });
    }
    else if (b.id === "r-share") abrirShare();
    else if (b.id === "r-sh-copy") copiarLink(b);
    else if (b.id === "r-sh-nat") { try { navigator.share({ title: document.title, text: t("shareTxt", { u: "" }).trim(), url: pacoteLink }); } catch (x) {} }
    else if (b.id === "r-pac-undo") { S.cart = cartAntes || []; saveCart(); $("#r-pacote").hidden = true; }
    else if (b.id === "r-go" || b.id === "r-bar-go") { $("#r-checkout").hidden = false; renderCheckout(); $("#r-checkout").scrollIntoView({ behavior: "smooth" }); }
    else if (b.id === "r-novo") { $("#r-checkout").hidden = true; scrollTo({ top: 0, behavior: "smooth" }); }
    else if (b.id === "r-clear") { S.grupo = "todos"; S.pais = "todos"; S.q = ""; S.pax = "any"; S.sort = "rec"; $("#r-q").value = ""; renderStatic(); renderList(); }
  });
  var qT; $("#r-q").addEventListener("input", function () { var v = this.value; clearTimeout(qT); qT = setTimeout(function () { S.q = v; renderList(); }, 150); });
  $("#r-sort").addEventListener("change", function () { S.sort = this.value; renderList(); });
  $("#r-pax").addEventListener("change", function () { S.pax = this.value; renderList(); });
  $("#r-modal-b").addEventListener("change", function (e) {
    if (e.target.name === "categoria") {
      cur.categoria = e.target.value;
      var dn = $("#r-dianota"); if (dn && CAT.config.diaria) dn.textContent = t("diariaNota", { h: CAT.config.diaria.horas, km: CAT.config.diaria.km, v: brl(CAT.config.porKm.valorKm[cur.categoria]) });
      $$("#r-cats .r-cat").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("on", !!(i && i.checked)); });
      updateFoot();
      return;
    }
    readModal(); requestQuotes();
  });
  $("#r-modal-b").addEventListener("input", function (e) {
    if (e.target.dataset.ac) { acSearch(e.target); return; }
    if (e.target.name === "local" && cur) { cur.local = e.target.value.trim(); avisoAr(); }
    if (["pax", "malas", "malasBordo", "mochilas", "carros", "horas", "dias", "horasExtras", "cadeirinhas"].indexOf(e.target.name) > -1) { readModal(); requestQuotes(); mostrarAvisoMalas(); }
  });
  $("#r-modal-b").addEventListener("click", function (e) {
    var tr = e.target.closest && e.target.closest("[data-trocar]");
    if (tr && cur) { readModal(); var c0 = cur; track("select_content", { content_type: "troca_argentina", item_id: tr.dataset.trocar });
      openSvc(tr.dataset.trocar, { data: c0.data, hora: c0.hora, voo: c0.voo, pax: c0.pax, sentido: c0.sentido, local: c0.local, malas: c0.malas, malasBordo: c0.malasBordo, mochilas: c0.mochilas, obs: c0.obs }); return; }
    if (!e.target.closest || !e.target.closest("[data-maiscarro]") || !cur) return;
    var i = $('#r-modal-b [name="carros"]'); if (!i) return;
    i.value = Math.min(5, nCarros() + 1); readModal(); requestQuotes(); mostrarAvisoMalas();
    i.scrollIntoView({ behavior: "smooth", block: "center" }); track("select_content", { content_type: "mais_carro", item_id: cur.servico });
  });
  $("#r-modal").addEventListener("close", function () { cur = null; });
  $("#r-modal-b").addEventListener("submit", function (e) {
    e.preventDefault(); readModal();
    var er = $("#r-merr");
    if (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.ac) { var ul0 = $("#r-acl-" + document.activeElement.dataset.ac); if (ul0 && !ul0.hidden && acRes[document.activeElement.dataset.ac] && acRes[document.activeElement.dataset.ac].length) { acPick(document.activeElement.dataset.ac, 0); return; } }
    if (svc(cur.servico).tipo === "km" && (!cur.de || !cur.para)) { er.textContent = t("e_rota_falta"); return; }
    if (svc(cur.servico).tipo === "km" && cur.idaVolta && (!cur.dataVolta || !cur.horaVolta)) { er.textContent = t("e_volta_falta"); return; }
    if (avisoAr()) { er.textContent = t("arTxt"); $("#r-arwarn").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    if (!cur.origem || !cur.data || !cur.hora || (svc(cur.servico).sentido && !cur.local)) { er.textContent = t("e_campos"); apontarFalta($("#r-modal-b"), ["data", "hora", "local", "origem"]); return; }
    var q = cur.categoria && quotes[cur.categoria];
    if (!q || !q.ok) { er.textContent = t("e_cat"); return; }
    var n = nCarros();
    if (S.cart.length + n > 6) { er.textContent = t("e_itens_demais"); return; }
    for (var ci = 0; ci < n; ci++) {
      var item = JSON.parse(JSON.stringify(cur)); delete item.carros; item.cot = { valor: ci === 0 ? q.valor : semCad(q), modos: q.modos, km: q.km };
      if (n > 1) {
        var rep = function (tot) { return Math.floor(tot / n) + (ci < tot % n ? 1 : 0); };
        item.pax = Math.max(1, rep(cur.pax)); item.malas = rep(cur.malas || 0); item.malasBordo = rep(cur.malasBordo || 0); item.mochilas = rep(cur.mochilas || 0);
        item.cadeirinhas = ci === 0 ? cur.cadeirinhas : 0;
        item.obs = (t("carroDe", { i: ci + 1, n: n }) + (cur.obs ? " · " + cur.obs : "")).slice(0, 300);
      }
      S.cart.push(item);
    }
    var prox = null;
    if (COMBO && COMBO.ids[COMBO.i] === cur.servico) {
      COMBO.i++;
      if (COMBO.i < COMBO.ids.length) prox = { id: COMBO.ids[COMBO.i], pre: { doCombo: true, sentido: "saida", local: cur.local, pax: cur.pax, malas: cur.malas, categoria: cur.categoria } };
      else COMBO = null;
    }
    saveCart(); closeModal();
    if (prox) { setTimeout(function () { openSvc(prox.id, prox.pre); }, 350); return; }
    ["#r-cart", "#r-bar"].forEach(function (sel) { var el = $(sel); if (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } });
    track("add_to_cart", { value: q.valor, currency: "BRL", items: [{ item_id: item.servico, item_variant: item.categoria }] });
    $("#r-cart").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  $("#r-checkout-f").addEventListener("submit", submitCheckout);
  $("#r-checkout-f").addEventListener("change", function (e) {
    if (e.target.name === "modo") updatePay();
    if (e.target.name === "ddi") { telAtualizarDica(); if (!S.prov) atualizarProv(); }
    if (e.target.name === "contato") $$('#r-checkout-f .r-contato .r-opt').forEach(function (l) { l.classList.toggle("on", l.querySelector("input").checked); });
    if (e.target.name === "provedor") { S.prov = e.target.value; atualizarProv(); track("select_content", { content_type: "pagamento", item_id: S.prov }); }
  });
  // país digitado ou tradutor automático ligado: ajusta a sugestão enquanto o cliente não escolheu sozinho
  $("#r-checkout-f").addEventListener("input", function (e) { if (e.target.name === "telefone") telColado(e.target); });
  try { new MutationObserver(function () { if (!S.prov && !$("#r-checkout").hidden) atualizarProv(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "lang"] }); } catch (e) {}

  /* reserva feita aqui que ficou sem pagamento (fechou a página do pagamento, cartão recusado...):
     mostra um aviso com as duas formas de pagar */
  function verPendente() {
    var u = store.get("ultimoPedido", null);
    if (!u || !u.codigo || !u.token || u.oculto || Date.now() - (u.em || 0) > 4 * 864e5 || !provsDisp().length) return;
    fetch("/api/pedidos/" + encodeURIComponent(u.codigo) + "?t=" + encodeURIComponent(u.token)).then(function (r) { return r.json(); }).then(function (r) {
      if (!r || !r.ok || !r.pedido || r.pedido.status !== "pagamento_pendente") return;
      var box = document.createElement("div"); box.className = "r-pend"; box.id = "r-pend";
      var botoes = provsDisp().map(function (v) { return '<button type="button" class="r-btn' + (v === provPadrao() ? "" : " r-ghost") + '" data-pagar="' + v + '">' + esc(t(v === "paypal" ? "provInt" : "provBr")) + "</button>"; }).join("");
      box.innerHTML = "<b>" + esc(t("pendTit", { c: u.codigo })) + "</b><span>" + esc(t("pendTxt")) + '</span><div class="r-actions">' + botoes +
        '</div><p class="r-err" id="r-pend-e"></p><button type="button" class="r-link" id="r-pend-x">' + esc(t("pendX")) + "</button>";
      var alvo = $("#r-lista"); alvo.parentNode.insertBefore(box, alvo);
      box.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        if (b.id === "r-pend-x") { u.oculto = true; store.set("ultimoPedido", u); box.remove(); return; }
        var pv = b.getAttribute("data-pagar"); if (!pv) return;
        box.querySelectorAll("button").forEach(function (x) { x.disabled = true; }); $("#r-pend-e").textContent = t("pendAbrindo");
        api("/api/pedidos/pagar", { codigo: u.codigo, token: u.token, provedor: pv, idioma: S.lang }).then(function (r2) {
          if (r2 && r2.ok && r2.url) { track("select_content", { content_type: "pagamento_retomado", item_id: pv }); location.href = r2.url; return; }
          box.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); $("#r-pend-e").textContent = errTxt(r2);
        }).catch(function () { box.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); $("#r-pend-e").textContent = t("e_rede"); });
      });
    }).catch(function () {});
  }

  function all() { renderStatic(); renderList(); renderCart(); if (!$("#r-checkout").hidden) renderCheckout(); }

  var FX = null;
  /* "ou 3x de R$ X sem juros": só em português (cartão brasileiro via InfinitePay) */
  function parcStr(v) {
    var n = CAT && CAT.config.parcelasSemJuros; if (!n || n < 2 || v == null || v < 100 || S.lang !== "pt" || !CAT.config.pagamentoOnline || parceiroAtual()) return "";
    return "ou " + n + "x de " + brl(Math.floor(v / n * 100) / 100) + " sem juros";
  }
  function parcTxt(v) { var s2 = parcStr(v); return s2 ? '<small class="r-parc">' + esc(s2) + "</small>" : ""; }
  function fxTxt(v) {
    var s2 = fxStr(v); return s2 ? '<small class="r-fx">' + s2 + "</small>" : "";
  }
  function fxStr(v) {
    if (!FX || S.moeda === "brl" || v == null) return "";
    var n = Math.round(v * (S.moeda === "eur" ? FX.eur : FX.usd)).toLocaleString("en-US");
    return "≈ " + (S.moeda === "eur" ? "€ " : "US$ ") + n;
  }
  fetch("/api/cambio").then(function (r) { return r.json(); }).then(function (r) { if (r && r.ok) { FX = r; if (CAT) { renderStatic(); renderList(); renderCart(); } } }).catch(function () {});
  api("/api/catalogo").then(function (c) {
    CAT = c; $("#r-grid").classList.remove("loading");
    S.cart = S.cart.filter(function (it) { return it && it.cot && svc(it.servico) && CAT.categorias[it.categoria]; });
    all(); track("view_item_list", { item_list_name: "reservas" });
    if (qs.get("s") && svc(qs.get("s"))) {
      /* vindo da barra de busca da página inicial: data (d) e pessoas (pax) já preenchidas */
      var dq = qs.get("d") || "", hoje = new Date().toISOString().slice(0, 10), pq = parseInt(qs.get("pax"), 10);
      openSvc(qs.get("s"), { data: /^\d{4}-\d{2}-\d{2}$/.test(dq) && dq >= hoje ? dq : "", pax: pq >= 1 && pq <= 15 ? pq : 0 });
    }
    if (/^[A-Z0-9]{7}$/.test(qs.get("pacote") || "")) carregarPacote(qs.get("pacote"));
    verPendente();
  }).catch(function () {
    $("#r-grid").classList.remove("loading"); $("#r-grid").innerHTML = '<p class="r-err">' + esc(T[S.lang].e_rede) + ' <a class="r-btn r-btn-wa" href="https://wa.me/5545991185798">WhatsApp</a></p>';
  });
})();

/* Data e horário: no celular e no tablet, um toque em qualquer parte do campo já abre o calendário/relógio
   (em alguns aparelhos o seletor só abria tocando no ícone). */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var el = e.target;
    if (!el || el.tagName !== "INPUT" || (el.type !== "date" && el.type !== "time") || el.disabled || el.readOnly) return;
    if (typeof el.showPicker === "function") { try { el.showPicker(); } catch (_) { /* já aberto ou sem permissão: segue o padrão do navegador */ } }
  }, true);
})();
