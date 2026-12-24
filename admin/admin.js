/* Painel de reservas — acesso protegido pelo Cloudflare Access (login por e-mail) */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var STATUS = {
    solicitacao: "Nova solicitação", pagamento_pendente: "Pagamento pendente", aprovado: "Pagamento aprovado",
    aguardando_confirmacao: "Aguardando confirmação", confirmada: "Confirmada", concluida: "Concluída", cancelada: "Cancelada",
  };
  var CATS = { comum: "Comum", exec: "Executivo", suv: "Executivo SUV", sete: "7 Lugares", luxo: "Executivo Luxo", van: "Van" };
  var filtro = { status: "", periodo: "proximos", q: "" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function brl(v) { return "R$ " + Number(v || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function quando(iso) {
    if (!iso) return "";
    var d = new Date(new Date(iso).getTime() - 3 * 3600e3); // horário de Foz
    return d.toISOString().slice(8, 10) + "/" + d.toISOString().slice(5, 7) + " " + d.toISOString().slice(11, 16);
  }
  function dataBr(d) { return String(d).split("-").reverse().join("/"); }
  var SEM = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  function diaSem(d) { return SEM[new Date(String(d) + "T12:00:00Z").getUTCDay()] || ""; }
  // data da viagem na lista: dia da semana e ano, para não confundir 11/02 com 11/12
  function quandoViagem(iso) {
    if (!iso) return "";
    var d = new Date(new Date(iso).getTime() - 3 * 3600e3), s = d.toISOString();
    return SEM[d.getUTCDay()] + " " + s.slice(8, 10) + "/" + s.slice(5, 7) + "/" + s.slice(2, 4) + " " + s.slice(11, 16);
  }
  function diasAte(d) { var hj = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); return Math.round((Date.parse(d + "T12:00:00Z") - Date.parse(hj + "T12:00:00Z")) / 864e5); }
  function api(path, body) {
    return fetch(path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), credentials: "same-origin" } : { credentials: "same-origin" })
      .then(function (r) { if (r.status === 401) throw new Error("401"); return r.json(); });
  }
  function semAcesso() {
    document.querySelector("main").innerHTML = '<p class="msg">Acesso não autorizado. Entre com um e-mail liberado para o painel.</p>';
  }
  function badge(st) { return '<span class="st st-' + esc(st) + '">' + esc(STATUS[st] || st) + "</span>"; }

  /* lista agrupada por mês da viagem + etiqueta da categoria (só visual, não altera dados) */
  var CATN = { comum: "Comum", exec: "Executivo", suv: "SUV", sete: "7 Lugares", luxo: "Luxo", van: "Van" };
  var MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  function catChips(x) {
    var cs = String(x.categorias || "").split(",").filter(Boolean);
    var s = cs.map(function (c) { return '<span class="cat cat-' + esc(c) + '">' + esc(CATN[c] || c) + "</span>"; }).join("");
    if (x.pax_max) s += '<span class="cat cat-pax">' + Number(x.pax_max) + " pax</span>";
    return s ? '<span class="cats">' + s + "</span>" : "";
  }
  function mesDe(iso) { return iso ? new Date(new Date(iso).getTime() - 3 * 3600e3).toISOString().slice(0, 7) : ""; }
  function lucroDe(x) { return x.custo_motorista == null ? null : Math.round(((x.liquido != null ? Number(x.liquido) : Number(x.total) || 0) - Number(x.custo_motorista)) * 100) / 100; }
  function lucroTag(x) { var l = lucroDe(x); return l == null ? "" : '<small class="luc' + (l < 0 ? " neg" : "") + '">Lucro ' + brl(l) + "</small>"; }
  function listaAgrupada(lista, linha) {
    if (!(filtro.periodo === "proximos" && !filtro.status && !filtro.q)) return lista.map(linha).join("");
    var hoje = mesDe(new Date().toISOString()), grupos = {}, out = "";
    lista.forEach(function (x) { var m = mesDe(x.primeiro_inicio); (grupos[m] = grupos[m] || []).push(x); });
    Object.keys(grupos).sort().forEach(function (m) {
      var g = grupos[m], soma = g.reduce(function (t, x) { return t + (Number(x.total) || 0); }, 0);
      var nome = m ? MESES[Number(m.slice(5, 7)) - 1] + " " + m.slice(0, 4) : "Sem data";
      out += '<h3 class="mes' + (m === hoje ? " mes-atual" : "") + '"><span>' + esc(nome) + (m === hoje ? " <em>este mês</em>" : "") + "</span><small>" + g.length + (g.length === 1 ? " viagem" : " viagens") + " · " + brl(soma) + (function () { var c = g.filter(function (x) { return x.custo_motorista != null; }); if (!c.length) return ""; var l = c.reduce(function (t, x) { return t + lucroDe(x); }, 0); return " · <b class=\"luc-m\">lucro " + brl(l) + "</b>" + (c.length < g.length ? " (" + (g.length - c.length) + " sem custo)" : ""); })() + "</small></h3>" + g.map(function (x) { return linha(x); }).join("");
    });
    return out;
  }

  function carregar() {
    var p = new URLSearchParams({ periodo: filtro.periodo }); if (filtro.status) p.set("status", filtro.status); if (filtro.q) p.set("q", filtro.q);
    $("#rows").innerHTML = '<p class="msg">Carregando…</p>';
    api("/api/admin/pedidos?" + p).then(function (r) {
      var cont = r.contagem || {}, tot = Object.keys(cont).reduce(function (a, k) { return k === "cancelada" ? a : a + cont[k]; }, 0);
      // em "Todos", as canceladas somem da lista (continuam no filtro "Cancelada" e aparecem na busca)
      if (!filtro.status && !filtro.q) r.pedidos = r.pedidos.filter(function (x) { return x.status !== "cancelada"; });
      $("#chips").innerHTML = ['<button class="chip' + (filtro.status ? "" : " on") + '" data-st="">Todos<i>' + tot + "</i></button>"].concat(Object.keys(STATUS).map(function (k) {
        return '<button class="chip' + (filtro.status === k ? " on" : "") + '" data-st="' + k + '">' + esc(STATUS[k]) + "<i>" + (cont[k] || 0) + "</i></button>";
      })).join("");
      if (!r.pedidos.length) { $("#rows").innerHTML = '<p class="empty">Nenhum pedido aqui.' + (filtro.periodo === "proximos" ? ' <a href="#" id="ver-todos" style="color:var(--gold)">Ver também as viagens passadas</a>' : "") + "</p>"; var vt = $("#ver-todos"); if (vt) vt.onclick = function (e) { e.preventDefault(); filtro.periodo = "todos"; $("#periodo").value = "todos"; carregar(); }; return; }
      // soma da lista que está na tela (canceladas só entram quando o filtro é "Cancelada")
      var somaLista = r.pedidos.reduce(function (a, x) { return a + (Number(x.total) || 0); }, 0);
      var somaLiq = r.pedidos.reduce(function (a, x) { return a + (x.liquido != null ? Number(x.liquido) : Number(x.total) || 0); }, 0);
      var semTaxa = r.pedidos.some(function (x) { return x.semTaxa; });
      var rotulo = filtro.status ? STATUS[filtro.status] : "Todos";
      var periodoTxt = filtro.q ? "na busca" : filtro.periodo === "proximos" && !filtro.status ? "nas próximas viagens" : "em todas as datas";
      $("#rows").innerHTML = '<div class="soma"><span>' + esc(rotulo) + " · " + r.pedidos.length + " pedido" + (r.pedidos.length === 1 ? "" : "s") + " " + periodoTxt + '</span><span class="soma-v"><span>Bruto <b>' + brl(somaLista) + '</b></span><span>Líquido <b class="liq">' + brl(somaLiq) + "</b>" + (semTaxa ? ' <a href="/admin/ganhos.html#taxas" class="aviso" title="Falta informar a taxa de alguma forma de pagamento">*</a>' : "") + "</span></span></div>" + listaAgrupada(r.pedidos, function (x) {
        // vários trechos: mostra o primeiro e quantos mais (o resumo completo fica no detalhe do pedido)
        var partes = String(x.servicos || "").split(" + ").filter(Boolean), resumo = partes[0] || "";
        if (partes.length > 1) resumo += " + " + (partes.length - 1) + " trecho" + (partes.length > 2 ? "s" : "");
        return '<div class="row" data-cod="' + esc(x.codigo) + '"><div class="when"><b>' + esc(quandoViagem(x.primeiro_inicio)) + "</b><small>" + esc(x.codigo) + "</small></div>" +
          "<div><b>" + esc(x.nome) + "</b>" + catChips(x) + '<div class="svc" title="' + esc(x.servicos) + '">' + (x.parceiro ? "Parceiro: " + esc(x.parceiro) + " · " : "") + esc(resumo) + '</div></div><div class="tel">' + esc(x.telefone) + '</div><div class="val"><b>' + brl(x.total) + "</b>" + lucroTag(x) + '</div><div class="stc">' + badge(x.status) + tagNoDia(x) + "</div></div>";
      });
    }).catch(function (e) { if (e.message === "401") semAcesso(); else $("#rows").innerHTML = '<p class="msg">Erro ao carregar. Tente de novo.</p>'; });
  }

  function waCliente(p, texto) {
    var n = String(p.telefone || "").replace(/\D/g, "");
    if (n.length >= 10 && n.length <= 11 && String(p.telefone || "").trim().charAt(0) !== "+") n = "55" + n;
    return "https://wa.me/" + n + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  var CST = { ofertada: "Aguardando resposta", aceita: "Aceita", recusada: "Recusada", cancelada: "Retirada" };
  // links para falar com o cliente: WhatsApp, Telegram e SMS (o cliente escolhe o canal na reserva)
  function contatoLinks(t) { var n = tel55(t); if (n.length < 10) return ""; var a = function (h, x) { return ' · <a style="color:var(--gold)" target="_blank" rel="noopener" href="' + h + '">' + x + "</a>"; };
    return a("https://wa.me/" + n, "WhatsApp") + a("https://t.me/+" + n, "Telegram") + a("sms:+" + n, "SMS"); }
  function tel55(t) { var n = String(t || "").replace(/\D/g, ""); return n.length >= 10 && n.length <= 11 && String(t || "").trim().charAt(0) !== "+" ? "55" + n : n; }
  function blocoMotorista(it, corridas, mots, p) {
    var cs = corridas.filter(function (c) { return c.item_id === it.id; });
    var ativa = cs.filter(function (c) { return c.status === "ofertada" || c.status === "aceita"; })[0];
    var h = '<div class="mot"><b style="color:var(--gold)">Motorista parceiro</b>';
    h += cs.map(function (c) {
      return '<div class="ev">' + esc(c.nome) + " (" + esc(c.codigo) + ') · <span class="cst cst-' + esc(c.status) + '">' + esc(CST[c.status] || c.status) + "</span>" +
        (c.repasse != null ? " · repasse " + brl(c.repasse) : "") + (c.motivo ? " · " + esc(c.motivo) : "") +
        (c.status === "ofertada" || c.status === "aceita" ? ' <a class="btn wa mini" target="_blank" rel="noopener" href="https://wa.me/' + tel55(c.telefone) + '">WhatsApp</a> <button class="btn gh mini" data-cancelar="' + c.id + '" type="button">Retirar</button>' : "") + "</div>";
    }).join("");
    if (!ativa && p.status !== "cancelada") {
      var aptos = mots.filter(function (m) { return m.tem_acesso; });
      h += aptos.length ? '<div class="ofr"><select data-mot="' + it.id + '">' + aptos.map(function (m) { return '<option value="' + esc(m.codigo) + '">' + esc(m.nome) + " · " + esc(m.veiculo || m.categoria) + "</option>"; }).join("") +
        '</select> <input data-rep="' + it.id + '" inputmode="decimal" placeholder="Repasse R$ (opcional)" style="width:170px"> <input data-obs="' + it.id + '" placeholder="Recado para o motorista (opcional)" style="width:240px"> <button class="btn mini" data-ofertar="' + it.id + '" type="button">Oferecer corrida</button></div><div data-res="' + it.id + '"></div>'
        : '<p class="svc">' + (mots.length ? "Gere o link de acesso do motorista em Parceiros antes de oferecer corridas." : "Nenhum motorista parceiro aprovado ainda.") + "</p>";
    }
    return h + "</div>";
  }
  var PST = { aguardando: "Aguardando pagamento", pago: "Pago" };
  var FORMAS_DIA = { dinheiro: "Dinheiro", pix: "Pix", cartao: "Cartão na maquininha" };
  // etiqueta na lista: quanto o motorista ainda tem que receber no dia
  function tagNoDia(x) {
    if (!x.pagar_no_dia || x.status === "cancelada") return "";
    var falta = Math.round((Number(x.total) - Number(x.pago || 0)) * 100) / 100;
    return falta >= 1 ? '<div style="margin-top:4px"><span class="st" style="background:#2e7d32;color:#fff">' + esc(FORMAS_DIA[x.pagar_no_dia] || "") + " no dia · " + brl(falta) + "</span></div>" : "";
  }
  function blocoCusto(r) {
    var p = r.pedido, liq = p.liquido != null ? Number(p.liquido) : Number(p.total) || 0, c = p.custo_motorista;
    var h = "<h3>Custo do motorista e lucro</h3>";
    if (c != null) { var l = Math.round((liq - c) * 100) / 100; h += '<p class="tot">Recebido ' + brl(liq) + " − motorista " + brl(c) + ' = <b style="color:' + (l < 0 ? "#e57373" : "#81c784") + '">lucro ' + brl(l) + "</b></p>"; }
    h += '<div class="ofr">Paguei ao motorista: <input id="cmValor" inputmode="decimal" style="width:110px" placeholder="ex.: 80" value="' + (c != null ? esc(String(c).replace(".", ",")) : "") + '"> <input id="cmObs" style="width:200px" placeholder="Quem fez (opcional)" value="' + esc(p.custo_motorista_obs || "") + '"> <button class="btn mini" id="cmSalvar" type="button">Salvar</button></div>';
    return h + '<p class="svc">Digite quanto você paga ao motorista por este serviço. O lucro é o valor recebido (já sem as taxas) menos esse custo. Deixe vazio para apagar.</p><div id="cmRes"></div>';
  }
  function blocoNoDia(r) {
    var p = r.pedido, pago = (r.pagamentos || []).filter(function (x) { return x.status === "pago"; }).reduce(function (a, x) { return a + x.valor; }, 0);
    var falta = Math.round((p.total - pago) * 100) / 100;
    var h = "<h3>Pagamento no dia</h3>";
    if (p.pagar_no_dia && falta >= 1) h += '<p class="tot" style="color:#81c784">Motorista recebe no dia: <b>' + brl(falta) + "</b> em " + esc((FORMAS_DIA[p.pagar_no_dia] || "").toLowerCase()) + "</p>";
    else if (p.pagar_no_dia) h += '<p class="svc">Combinado: ' + esc(FORMAS_DIA[p.pagar_no_dia]) + " no dia · já está tudo pago.</p>";
    h += '<div class="ofr"><select id="ndForma"><option value="">Não (pagamento online)</option>' + Object.keys(FORMAS_DIA).map(function (k) { return '<option value="' + k + '"' + (p.pagar_no_dia === k ? " selected" : "") + ">" + esc(FORMAS_DIA[k]) + " no dia</option>"; }).join("") +
      '</select> <input id="ndTotal" inputmode="decimal" style="width:130px" value="' + esc(String(p.total).replace(".", ",")) + '" title="Valor total combinado"> <button class="btn mini" id="ndSalvar" type="button">Salvar combinado</button></div>' +
      '<p class="svc">Escolha a forma combinada com o cliente e, se mudou, o valor total (ex.: sem a taxa do PayPal). A reserva passa para Confirmada.</p>';
    if (falta >= 1 && p.status !== "cancelada") h += '<div class="ofr">Recebido no dia: <input id="ndValor" inputmode="decimal" style="width:120px" value="' + esc(String(falta).replace(".", ",")) + '"> <select id="ndMetodo">' + Object.keys(FORMAS_DIA).map(function (k) { return '<option value="' + k + '"' + ((p.pagar_no_dia || "dinheiro") === k ? " selected" : "") + ">" + esc(FORMAS_DIA[k]) + "</option>"; }).join("") + '</select> <button class="btn gh mini" id="ndReceber" type="button">Registrar recebido</button></div>';
    return h + '<div id="ndRes"></div>';
  }
  function blocoPagamento(r) {
    var p = r.pedido, pgs = r.pagamentos || [];
    var pago = pgs.filter(function (x) { return x.status === "pago"; }).reduce(function (a, x) { return a + x.valor; }, 0);
    var rest = Math.round((p.total - pago) * 100) / 100;
    var h = "<h3>Pagamento online</h3>";
    h += pgs.map(function (x) {
      return '<div class="ev"><b>' + esc(x.descricao) + " " + brl(x.valor) + '</b> · <span class="cst cst-' + (x.status === "pago" ? "aceita" : "ofertada") + '">' + esc(PST[x.status] || x.status) + "</span>" +
        (x.status === "pago" ? " em " + esc(quando(x.pago_em)) + " · " + esc(({ pix: "Pix", paypal: "PayPal", link_infinitepay: "link InfinitePay", dinheiro: "dinheiro", transferencia: "transferência" })[x.metodo] || "cartão" + (x.parcelas > 1 ? " " + x.parcelas + "x" : "")) + (x.recibo_url ? ' · <a style="color:var(--gold)" href="' + esc(x.recibo_url) + '" target="_blank" rel="noopener">recibo</a>' : "")
          : ' <a class="btn wa mini" target="_blank" rel="noopener" href="' + esc(waCliente(p, msgPag(p, x.descricao, x.valor, x.url))) + '">Enviar no WhatsApp</a> <button class="btn gh mini" type="button" data-copiar="' + esc(x.url) + '">Copiar link</button>') + "</div>";
    }).join("");
    h += '<p class="svc">Pago: <b>' + brl(pago) + "</b> · Falta: <b>" + brl(rest) + "</b></p>";
    if (!r.pagamentoOnline) return h + '<p class="svc">Pagamento online ainda não configurado.</p>';
    if (p.status === "cancelada" || rest < 1) return h;
    var opts = [["sinal", "Sinal · " + brl(p.valor_agora)], ["total", "Total · " + brl(p.total)]];
    if (pago > 0) opts = [["restante", "Restante · " + brl(rest)]];
    opts.push(["outro", "Outro valor"]);
    h += '<div class="ofr"><select id="pgTipo">' + opts.filter(function (o) { return o[0] !== "sinal" || p.valor_agora < p.total; }).map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + "</option>"; }).join("") +
      '</select>' + (r.paypal && r.infinitepay ? ' <select id="pgProv"><option value="infinitepay"' + (p.idioma === "pt" ? " selected" : "") + '>InfinitePay (Pix e cartão)</option><option value="paypal"' + (p.idioma !== "pt" ? " selected" : "") + ">PayPal (exterior)</option></select>" : "") +
      ' <input id="pgValor" inputmode="decimal" placeholder="Valor R$" style="width:120px" hidden> <button class="btn mini" id="pgGerar" type="button">Gerar link de pagamento</button></div><div id="pgRes"></div>';
    return h;
  }
  function msgPag(p, desc, valor, link) {
    var n = p.nome.split(" ")[0];
    if (p.idioma === "en") return "Hello, " + n + "! Here is the payment link for your booking " + p.codigo + " (" + brl(valor) + "). You can pay with PayPal or card:\n" + link;
    if (p.idioma === "es") return "¡Hola, " + n + "! Aquí está el link de pago de su reserva " + p.codigo + " (" + brl(valor) + "). Puede pagar con PayPal o tarjeta:\n" + link;
    return "Olá, " + p.nome.split(" ")[0] + "! Segue o link para pagamento da sua reserva " + p.codigo + " (" + desc.toLowerCase() + ": " + brl(valor) + "). Você pode pagar por Pix ou cartão:\n" + link;
  }
  function abrir(cod) {
    Promise.all([api("/api/admin/pedidos/" + encodeURIComponent(cod)), api("/api/admin/motoristas").catch(function () { return { motoristas: [] }; })]).then(function (rr) {
      var r = rr[0], mots = rr[1].motoristas || [];
      if (!r.ok) { alertMsg("Pedido não encontrado."); return; }
      var p = r.pedido, h = "";
      h += '<p><button class="btn gh" id="voltar" type="button">← Voltar</button></p><div class="det">';
      h += "<h2>" + esc(p.codigo) + " · " + esc(p.nome) + "</h2><p>" + badge(p.status) + ' <small style="color:var(--mut)">feito em ' + esc(quando(p.criado_em)) + " · idioma " + esc(p.idioma) + "</small></p>";
      h += '<div class="grid2"><div><h3>Cliente</h3><div class="kv"><span>Celular</span><span>' + esc(p.telefone) + contatoLinks(p.telefone) + "</span>" + (p.contato ? "<span>Prefere</span><span><b>" + esc({ whatsapp: "WhatsApp", telegram: "Telegram", sms: "SMS", email: "E-mail" }[p.contato] || p.contato) + "</b></span>" : "") + "<span>E-mail</span><span>" + esc(p.email) + "</span>" +
        (p.pais ? "<span>País</span><span>" + esc(p.pais) + "</span>" : "") + (r.parceiro ? '<span>Parceiro</span><span><a style="color:var(--gold)" href="/admin/parceiros.html#' + esc(r.parceiro.codigo) + '">' + esc(r.parceiro.empresa || r.parceiro.responsavel) + "</a> · comissão " + String(r.parceiro.comissao_pct || 0).replace(".", ",") + "% = " + brl(p.total * (r.parceiro.comissao_pct || 0) / 100) + "</span>" : "") + (p.observacoes ? "<span>Observações</span><span>" + esc(p.observacoes) + "</span>" : "") + "</div>" +
        '<p style="margin-top:12px"><a class="btn wa" target="_blank" rel="noopener" href="' + esc(waCliente(p, "Olá, " + p.nome.split(" ")[0] + "! Aqui é da Iguaçu Executive Transfer, sobre o seu pedido " + p.codigo + ".")) + '">Falar no WhatsApp</a> ' +
        '<a class="btn gh" href="mailto:' + esc(p.email) + "?subject=" + encodeURIComponent("Seu pedido " + p.codigo + " — Iguaçu Executive Transfer") + '">E-mail</a></p></div>';
      h += '<div><h3>Valores</h3><p class="tot">Total <b>' + brl(p.total) + "</b></p>" + (p.cupom ? '<p style="color:#a5d6a7">Cupom ' + esc(p.cupom) + ": − " + brl(p.desconto || 0) + "</p>" : "") + "<p>A pagar na reserva: <b>" + brl(p.valor_agora) + "</b><br>Restante no dia: <b>" + brl(p.total - p.valor_agora) + "</b></p>";
      h += '<h3>Mudar status</h3><p><select id="novoSt">' + Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (k === p.status ? " selected" : "") + ">" + esc(STATUS[k]) + "</option>"; }).join("") +
        '</select></p><p><input id="notaSt" placeholder="Observação (opcional)" style="width:100%"></p><p><button class="btn" id="salvarSt" type="button">Salvar status</button></p></div></div>';
      h += "<h3>Serviços</h3>" + r.itens.map(function (it) {
        return '<div class="item"><b>' + esc(it.servico_nome) + " — " + esc(CATS[it.categoria] || it.categoria) + '</b><div class="kv">' +
          "<span>Data e hora</span><span><b>" + esc(diaSem(it.data)) + ", " + esc(dataBr(it.data)) + "</b> às " + esc(it.hora) + (function (n) { return n >= 0 && n <= 7 ? ' <b style="color:#ffb74d">(' + (n === 0 ? "hoje" : n === 1 ? "amanhã" : "daqui a " + n + " dias") + ")</b>" : ""; })(diasAte(it.data)) + (it.sentido ? " (" + (it.sentido === "saida" ? "saída: hotel → aeroporto" : "chegada: aeroporto → hotel") + ")" : "") + "</span>" +
          (it.voo ? "<span>Voo</span><span>" + esc(it.voo) + "</span>" : "") + "<span>Buscar em</span><span>" + esc(it.origem) + "</span>" +
          (it.destino ? "<span>Levar para</span><span>" + esc(it.destino) + "</span>" : "") +
          "<span>Passageiros / bagagens</span><span>" + esc(it.pax) + " / " + esc(it.malas) + " grande(s)" + (it.malas_bordo ? " · " + esc(it.malas_bordo) + " de bordo" : "") + (it.mochilas ? " · " + esc(it.mochilas) + " mochila(s)" : "") + (it.malas > ({ luxo: 4, van: 15, sete: it.pax > 4 ? 3 : 5 }[it.categoria] || 3) ? ' <b style="color:#ff8a80">⚠ acima do porta-malas</b>' : "") + (it.cadeirinhas ? " · " + it.cadeirinhas + " cadeirinha(s)" : "") + (it.pet ? " · com pet" : "") + "</span>" +
          (it.obs ? "<span>Obs. do cliente</span><span>" + esc(it.obs) + "</span>" : "") + (it.horas_extras ? "<span>Horas extras</span><span>" + esc(it.horas_extras) + "</span>" : "") + (it.horas ? "<span>Horas</span><span>" + esc(it.horas) + "</span>" : "") +
          (it.dias ? "<span>Diárias</span><span>" + esc(it.dias) + "</span>" : "") + (it.data_especial ? "<span>Data especial</span><span>sim (+5%)</span>" : "") +
          "<span>Valor</span><span><b>" + brl(it.valor) + "</b> · " + (it.modo === "total" ? "100% na reserva" : "sinal: " + brl(it.valor_agora)) + "</span></div>" + blocoEditar(it) + blocoMotorista(it, r.corridas || [], mots, p) + "</div>";
      }).join("");
      h += blocoCusto(r) + blocoNoDia(r) + blocoPagamento(r);
      h += '<h3>Histórico</h3>' + r.eventos.map(function (e) {
        return '<div class="ev"><b>' + esc(quando(e.em)) + "</b> · " + esc(e.autor || "") + " · " + (e.tipo === "status" ? esc(STATUS[e.status_de] || e.status_de) + " → " + esc(STATUS[e.status_para] || e.status_para) : esc(e.tipo === "criado" ? "Pedido criado" : e.tipo === "corrida" ? "Motorista" : e.tipo === "pagamento" ? "Pagamento" : "Nota")) +
          (e.texto ? "<br>" + esc(e.texto) : "") + "</div>";
      }).join("") + '<p><input id="nota" placeholder="Adicionar nota interna" style="width:70%"> <button class="btn gh" id="salvarNota" type="button">Adicionar</button></p></div>';
      $("#lista").hidden = true; var d = $("#detalhe"); d.hidden = false; d.innerHTML = h; scrollTo(0, 0);
      $("#voltar").onclick = function () { history.replaceState(null, "", location.pathname); fechar(); };
      $("#salvarSt").onclick = function () {
        this.disabled = true;
        api("/api/admin/pedidos/" + p.codigo + "/status", { status: $("#novoSt").value, nota: $("#notaSt").value }).then(function () { abrir(p.codigo); });
      };
      var pt = d.querySelector("#pgTipo");
      if (pt) {
        pt.onchange = function () { d.querySelector("#pgValor").hidden = pt.value !== "outro"; };
        d.querySelector("#pgGerar").onclick = function () {
          var b = this; b.disabled = true;
          var pv = d.querySelector("#pgProv");
          api("/api/admin/pedidos/" + p.codigo + "/pagamento", { tipo: pt.value, valor: d.querySelector("#pgValor").value, provedor: pv ? pv.value : (r.infinitepay ? "infinitepay" : "paypal") }).then(function (x) {
            b.disabled = false;
            if (!x.ok) { d.querySelector("#pgRes").innerHTML = '<p class="msg">' + esc({ valor: "Valor inválido. Falta pagar " + brl(x.restante || 0) + ".", sem_infinitepay: "Pagamento online não configurado.", infinitepay: "O InfinitePay recusou: " + (x.detalhe || "") + ". Confira se o checkout está ativado no app InfinitePay.", paypal: "O PayPal recusou: " + (x.detalhe || "") + ".", sem_paypal: "PayPal não configurado." }[x.erro] || "Erro: " + x.erro) + "</p>"; return; }
            abrir(p.codigo);
          });
        };
      }
      d.querySelectorAll("[data-copiar]").forEach(function (b) {
        b.onclick = function () { try { navigator.clipboard.writeText(b.dataset.copiar); b.textContent = "Copiado"; } catch (e) { prompt("Copie o link:", b.dataset.copiar); } };
      });
      d.querySelectorAll("[data-ofertar]").forEach(function (b) {
        b.onclick = function () {
          var id = b.dataset.ofertar, q = function (a) { return d.querySelector("[" + a + '="' + id + '"]'); };
          var it = r.itens.filter(function (x) { return String(x.id) === id; })[0];
          b.disabled = true;
          api("/api/admin/pedidos/" + p.codigo + "/corrida", { item_id: +id, motorista: q("data-mot").value, repasse: q("data-rep").value.trim(), obs: q("data-obs").value }).then(function (x) {
            b.disabled = false;
            if (!x.ok) { q("data-res").innerHTML = '<p class="msg">' + esc({ ja_ofertada: "Este serviço já está com um motorista.", motorista_sem_link: "Esse motorista ainda não tem link de acesso.", repasse: "Valor de repasse inválido.", pedido_cancelado: "Pedido cancelado." }[x.erro] || "Erro: " + x.erro) + "</p>"; return; }
            var falta = Math.round((p.total - (r.pagamentos || []).filter(function (g) { return g.status === "pago"; }).reduce(function (a, g) { return a + g.valor; }, 0)) * 100) / 100;
            var msg = "Olá, " + String(x.nome || "").split(" ")[0] + "! Tem uma corrida para você na Iguaçu Executive Transfer: " + it.servico_nome + ", dia " + dataBr(it.data) + " às " + it.hora + "." + (p.pagar_no_dia && falta >= 1 ? " Atenção: cobrar do cliente " + brl(falta) + " em " + FORMAS_DIA[p.pagar_no_dia].toLowerCase() + "." : "") + " Veja os detalhes e aceite ou recuse por aqui:\n" + x.link;
            q("data-res").innerHTML = '<p><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/' + tel55(x.telefone) + "?text=" + encodeURIComponent(msg) + '">Avisar motorista no WhatsApp</a> <button class="btn gh" type="button" data-recarregar>Atualizar</button></p>';
            q("data-res").querySelector("[data-recarregar]").onclick = function () { abrir(p.codigo); };
          });
        };
      });
      var ndRes = function (x) { if (!x.ok) { d.querySelector("#ndRes").innerHTML = '<p class="msg">' + esc({ valor: "Valor inválido" + (x.restante != null ? ". Falta receber " + brl(x.restante) : "") + "." }[x.erro] || "Erro: " + x.erro) + "</p>"; return false; } abrir(p.codigo); return true; };
      d.querySelector("#cmSalvar").onclick = function () {
        var b = this; b.disabled = true;
        api("/api/admin/pedidos/" + p.codigo + "/custo", { valor: d.querySelector("#cmValor").value.trim(), obs: d.querySelector("#cmObs").value.trim() }).then(function (x) { b.disabled = false; if (!x.ok) { d.querySelector("#cmRes").innerHTML = '<p class="msg">' + (x.erro === "valor" ? "Valor inválido." : "Erro: " + esc(x.erro)) + "</p>"; return; } abrir(p.codigo); });
      };
      d.querySelector("#ndSalvar").onclick = function () {
        var b = this; b.disabled = true;
        api("/api/admin/pedidos/" + p.codigo + "/no-dia", { acao: "combinar", forma: d.querySelector("#ndForma").value, total: d.querySelector("#ndTotal").value.trim() }).then(function (x) { b.disabled = false; ndRes(x); });
      };
      var ndr = d.querySelector("#ndReceber");
      if (ndr) ndr.onclick = function () {
        var v = d.querySelector("#ndValor").value.trim(), m = d.querySelector("#ndMetodo").value;
        if (!confirm("Registrar R$ " + v + " recebido em " + FORMAS_DIA[m].toLowerCase() + "?")) return;
        ndr.disabled = true;
        api("/api/admin/pedidos/" + p.codigo + "/no-dia", { acao: "recebido", valor: v, metodo: m }).then(function (x) { ndr.disabled = false; ndRes(x); });
      };
      d.querySelectorAll("[data-editar]").forEach(function (b) {
        b.onclick = function () {
          var id = b.dataset.editar, q = function (k) { return d.querySelector('[data-ed="' + id + '"][name="' + k + '"]'); }, res = d.querySelector('[data-ed-res="' + id + '"]');
          var it = r.itens.filter(function (x) { return String(x.id) === id; })[0], nd = q("data").value, nh = q("hora").value;
          if (!nd || !nh) { res.innerHTML = '<p class="msg">Preencha data e horário.</p>'; return; }
          if ((nd !== it.data || nh !== it.hora) && !confirm("Mudar " + it.servico_nome + "\nde " + diaSem(it.data) + ", " + dataBr(it.data) + " às " + it.hora + "\npara " + diaSem(nd) + ", " + dataBr(nd) + " às " + nh + "?")) return;
          b.disabled = true;
          api("/api/admin/pedidos/" + p.codigo + "/item", { item_id: +id, data: nd, hora: nh, voo: q("voo").value, origem: q("origem").value, destino: q("destino").value }).then(function (x) {
            b.disabled = false;
            if (!x.ok) { res.innerHTML = '<p class="msg">' + esc({ data_hora: "Data ou horário inválido." }[x.erro] || "Erro: " + x.erro) + "</p>"; return; }
            if (x.avisar_motorista) alert("Alterado. Esse serviço já foi passado a um motorista: avise ele da mudança.");
            abrir(p.codigo);
          });
        };
      });
      d.querySelectorAll("[data-cancelar]").forEach(function (b) {
        b.onclick = function () {
          if (!confirm("Retirar esta corrida do motorista?")) return;
          api("/api/admin/corridas/" + b.dataset.cancelar + "/cancelar", {}).then(function (x) { if (x.ok && x.avisar) alert("O motorista já tinha aceitado. Avise ele pelo WhatsApp."); abrir(p.codigo); });
        };
      });
      $("#salvarNota").onclick = function () {
        var v = $("#nota").value.trim(); if (!v) return;
        api("/api/admin/pedidos/" + p.codigo + "/nota", { texto: v }).then(function () { abrir(p.codigo); });
      };
    }).catch(function (e) { if (e.message === "401") semAcesso(); });
  }
  function blocoEditar(it) {
    var id = esc(it.id), inp = function (k, tipo, v, ph) { return '<input data-ed="' + id + '" name="' + k + '" type="' + tipo + '" value="' + esc(v || "") + '"' + (ph ? ' placeholder="' + ph + '"' : "") + ' style="width:100%">'; };
    return '<details class="ed" style="margin:10px 0"><summary style="cursor:pointer;color:var(--gold)">Editar data, horário, voo ou endereço</summary><div class="kv" style="margin-top:8px">' +
      "<span>Data</span><span>" + inp("data", "date", it.data) + "</span><span>Horário</span><span>" + inp("hora", "time", it.hora) + "</span>" +
      "<span>Voo</span><span>" + inp("voo", "text", it.voo, "opcional") + "</span><span>Buscar em</span><span>" + inp("origem", "text", it.origem) + "</span>" +
      "<span>Levar para</span><span>" + inp("destino", "text", it.destino) + "</span></div>" +
      '<p><button class="btn" type="button" data-editar="' + id + '">Salvar alteração</button> <small style="color:var(--mut)">O valor não muda. A alteração fica registrada no histórico.</small></p><div data-ed-res="' + id + '"></div></details>';
  }
  function alertMsg(m) { $("#rows").insertAdjacentHTML("afterbegin", '<p class="msg">' + esc(m) + "</p>"); }
  function fechar() { $("#detalhe").hidden = true; $("#lista").hidden = false; carregar(); }

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-st]"); if (c) { filtro.status = c.dataset.st; carregar(); return; }
    var r = e.target.closest(".row"); if (r) { location.hash = r.dataset.cod; }
  });
  $("#periodo").onchange = function () { filtro.periodo = this.value; carregar(); };
  var qt; $("#q").oninput = function () { clearTimeout(qt); var v = this.value; qt = setTimeout(function () { filtro.q = v.trim(); carregar(); }, 300); };
  $("#recarregar").onclick = carregar;
  addEventListener("hashchange", function () { var h = location.hash.slice(1); if (h) abrir(h); else fechar(); });

  api("/api/admin/eu").then(function (r) { $("#who").textContent = r.email || ""; }).catch(function (e) { if (e.message === "401") semAcesso(); });
  if (location.hash.length > 1) abrir(location.hash.slice(1)); else carregar();
})();
