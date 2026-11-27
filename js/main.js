/* Tiago Ribeiro — interações do site
   Seções: utilitários, resumo, trajetória, apps, projetos, pipeline interativa */
"use strict";
(() => {
  // ---------------------------------------------------------
  // Utilitários: escape de texto e ícones SVG
  // ---------------------------------------------------------
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const ic = {
    edu: '<path d="M2 8l9-4 9 4-9 4zM6 10v4.5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V10M20 8v5"/>',
    db: '<ellipse cx="11" cy="5" rx="7" ry="3"/><path d="M4 5v12c0 1.7 3.1 3 7 3s7-1.3 7-3V5M4 11c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    plug: '<path d="M8 2v5M14 2v5M5 7h12v4a6 6 0 0 1-12 0zM11 17v4"/>',
    chart: '<path d="M3 20h17M6 16v-5M11 16V6M16 16v-8"/>',
    spark: '<path d="M11 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  };
  const svgI = (k, c) =>
    `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="${c || "currentColor"}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[k]}</svg>`;

  // ---------------------------------------------------------
  // Resumo profissional: frentes de atuação (a primeira em destaque)
  // ---------------------------------------------------------
  const pillars = [
    [
      "plug",
      "Engenharia de soluções",
      "Levantamento de necessidades com as áreas de negócio, desenho de arquitetura e entrega de ponta a ponta. Integro sistemas via APIs REST (FastAPI, Django, Node.js), conectando plataformas de mídia e educação, SharePoint e SDKs de terceiros, sempre pensando em quem vai usar no dia a dia. Acompanho o ciclo completo: apoio técnico na venda, implantação, treinamento e suporte.",
      1,
    ],
    [
      "edu",
      "Tecnologia educacional",
      "Seis anos como professor de química, física e matemática, além da atuação em soluções digitais para escolas. Entendo a rotina de alunos, professores, coordenação e direção, e as plataformas de ensino e gestão que sustentam essa rotina.",
    ],
    [
      "db",
      "Engenharia de dados",
      "Pipelines ETL/ELT para data warehouse e lakehouse em Snowflake, Databricks, Azure, Microsoft Fabric e AWS, com transformação e modelagem em dbt e SQL.",
    ],
    [
      "chart",
      "BI e analytics",
      "Dashboards em Streamlit, Power BI e Looker Studio para KPIs de negócio, campanhas e indicadores de gestão.",
    ],
    [
      "spark",
      "IA aplicada",
      "LLMs e LangChain para automatizar processos e ampliar a análise, com projetos usando OpenAI e embeddings do Gemini.",
    ],
  ];
  document.getElementById("pillars").innerHTML = pillars
    .map(
      (p) =>
        `<div class="pill${p[3] ? " big" : ""}"><h3>${svgI(p[0], "var(--mag)")}${esc(p[1])}</h3><p>${esc(p[2])}</p></div>`,
    )
    .join("");

  // ---------------------------------------------------------
  // Trajetória: linha do tempo de 2013 a 2027
  // ---------------------------------------------------------
  const Y0 = 2013,
    Y1 = 2027,
    pos = (d) => ((d - Y0) / (Y1 - Y0)) * 100;
  const jobs = [
    ["Professor de ciências exatas", "Química, física e matemática", 2013, 2019 + 11 / 12, "2013–2019"],
    ["Analista de tecnologia", "Colégio Bento Benedini", 2017, 2020 + 2 / 12, "2017–2020"],
    [
      "Analista de Soluções Digitais",
      "Conexia Educação",
      2020 + 3 / 12,
      2021 + 11 / 12,
      "2020–2021",
    ],
    ["Analista de Dados", "Dronecenter Tecnologia", 2022, 2023 + 10 / 12, "2022–2023"],
    [
      "Analista de Soluções Digitais",
      "Conexia Educação",
      2024 + 3 / 12,
      2025 + 8 / 12,
      "2024–2025",
    ],
    ["Analista de Dados", "Ideatore Americas", 2025 + 8 / 12, 2026 + 9 / 12, "2025–2026"],
    ["Analista de Dados", "TD SYNNEX", 2026 + 9 / 12, 2026 + 11 / 12, "atual", 1],
  ];
  document.getElementById("ticks").innerHTML = [2013, 2015, 2017, 2019, 2021, 2023, 2025, 2027]
    .map((y) => `<span style="left:${pos(y)}%">${y}</span>`)
    .join("");
  document.getElementById("rows").innerHTML = jobs
    .map((j) => {
      const l = pos(j[2]),
        w = Math.max(pos(j[3]) - l, 1.4),
        r = l + w > 80;
      return `<div class="row"><div class="who"><b>${esc(j[0])}</b><span>${esc(j[1])}</span></div><div class="track"><div class="bar${j[5] ? " now" : ""}${r ? " r" : ""}" style="left:${l}%;width:${w}%"><em>${esc(j[4])}</em></div></div></div>`;
    })
    .join("");

  // ---------------------------------------------------------
  // Apps de dados publicados no Streamlit
  // ---------------------------------------------------------
  const appIcon =
    '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="var(--band)"/><path d="M9 25h18M12 21v-5M17 21v-9M22 21v-6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="27" cy="10" r="3" fill="var(--mag)"/></svg>';
  const apps = [
    [
      "TD SYNNEX Brasil e Sucos Spres",
      "grid3",
      [
        [
          "TD SYNNEX",
          "TD SYNNEX Dashboard",
          "Quarterly Business Review com análise de performance por trimestre e ano fiscal (FY25 e FY26).",
          "https://tdsqbr.streamlit.app",
          ["Streamlit", "Plotly", "QBR"],
        ],
        [
          "TD SYNNEX",
          "Investment Calculator",
          "Calculadora de investimento para planejamento de verba junto a parceiros.",
          "https://calculatortds.streamlit.app",
          ["Streamlit", "Planejamento"],
        ],
        [
          "Sucos Spres",
          "Gestão Mídia Pro",
          "Portal com login para gestão de mídia e acompanhamento do orçamento de campanhas.",
          "https://spres-dashboard-midia.streamlit.app",
          ["Streamlit", "Mídia", "Orçamento"],
        ],
      ],
    ],
    [
      "Sicoob Cocred",
      "grid4",
      [
        [
          "Sicoob Cocred",
          "Cocred Campanhas",
          "Análise consolidada de campanhas de mídia ON, OFF e orgânica, com carga de planilha e edição.",
          "https://relatorio-campanhas-cocred-6txrz7sa5tz8kwav6vfire.streamlit.app",
          ["Streamlit", "Campanhas"],
        ],
        [
          "Sicoob Cocred",
          "Dashboard de Campanhas",
          "Painel conectado ao Excel Online do SharePoint com autenticação Microsoft.",
          "https://dashcampcocred.streamlit.app",
          ["Streamlit", "SharePoint", "MSAL"],
        ],
        [
          "Sicoob Cocred",
          "Dashboard de Demandas",
          "Acompanhamento das demandas de produção entre cliente e agência.",
          "https://dashcampnew.streamlit.app",
          ["Streamlit", "Operação"],
        ],
        [
          "Sicoob Cocred",
          "Login Cocred Dashboard",
          "Versão do painel com controle de acesso por usuário.",
          "https://dashboard-cocred-mbefdsn3dkfyxvvfzvle3v.streamlit.app",
          ["Streamlit", "Autenticação"],
        ],
      ],
    ],
  ];
  document.getElementById("appgroups").innerHTML = apps
    .map(
      (g) =>
        `<div class="app-group"><h3>${esc(g[0])}</h3><div class="${g[1]}">${g[2].map((a) => `<div class="card"><div class="mini">${appIcon}<div><span class="k">${esc(a[0])}</span><h3>${esc(a[1])}</h3></div></div><p>${esc(a[2])}</p><div class="tags">${a[4].map((t) => `<span>${esc(t)}</span>`).join("")}</div><a class="go" href="${esc(a[3])}">Abrir app</a></div>`).join("")}</div></div>`,
    )
    .join("");

  // ---------------------------------------------------------
  // Projetos do GitHub (destaques e outros estudos)
  // ---------------------------------------------------------
  const gh = "https://github.com/Tiagoribeirorp/";
  const repos = [
    [
      "Async Report Generator",
      "Arquitetura de microsserviços",
      "Geração de relatórios assíncrona: API, workers em background, fila no RabbitMQ, cache no Redis e painel em tempo real.",
      ["Node.js", "React", "MongoDB", "Redis", "RabbitMQ", "Docker"],
      "Async-Report-Generator",
    ],
    [
      "Gerador de Conteúdo com IA",
      "IA aplicada ao marketing",
      "App que gera textos otimizados para SEO e para cada rede social, com tom, público, CTA e hashtags configuráveis e login.",
      ["Python", "Streamlit", "OpenAI API"],
      "Gerador-de-Conteudo-com-IA",
    ],
    [
      "Desmatamento em Minas Gerais",
      "Análise geoespacial",
      "ETL e análise espacial dos municípios mineiros e dos focos de desmatamento, com reprojeção, cálculo de áreas e mapa de calor.",
      ["Python", "GeoPandas", "Shapely", "Jupyter"],
      "Analise_Desmatamento_MG",
    ],
    [
      "Dashboard de Campanhas Cocred",
      "Integração com Microsoft 365",
      "Painel em Streamlit que lê planilhas do SharePoint com autenticação MSAL para acompanhar campanhas.",
      ["Python", "Streamlit", "MSAL", "Pandas"],
      "dashcamp_cocred",
    ],
    [
      "T.E.C.H. Digital",
      "Arquitetura de software",
      "RPG narrativo com motores próprios de regras, narrativa e mundo. A IA entra só como camada opcional, nunca como dona do jogo.",
      ["Godot", "Arquitetura", "Game design"],
      "TECH-Digital",
    ],
    [
      "FarmSystem",
      "Produto web",
      "Site para uma empresa de agricultura de precisão com drones, com cliente e servidor em TypeScript.",
      ["React", "TypeScript", "Vite"],
      "farmsystem",
    ],
  ];
  document.getElementById("repos").innerHTML = repos
    .map(
      (r) =>
        `<div class="card"><span class="k">${esc(r[1])}</span><h3>${esc(r[0])}</h3><p>${esc(r[2])}</p><div class="tags">${r[3].map((t) => `<span>${esc(t)}</span>`).join("")}</div><a class="go" href="${gh + esc(r[4])}">Ver no GitHub</a></div>`,
    )
    .join("");
  const more = [
    ["Embeddings com Gemini", "Python", "Gemini-API-study-case"],
    ["Carteira HD Bitcoin (testnet)", "Node.js", "Carteira-BTC"],
    ["Modelagem de dados e-commerce", "SQL", "Modelagem"],
    ["Data Site", "React + Vite", "Data_Site"],
    ["Testes e QA ágil", "QA", "QADio1"],
    ["Desafio Elixir", "Elixir", "Desafio-Elixir"],
  ];
  document.getElementById("more").innerHTML = more
    .map((m) => `<a href="${gh + esc(m[2])}"><b>${esc(m[0])}</b><span>${esc(m[1])}</span></a>`)
    .join("");

  // ---------------------------------------------------------
  // Pipeline interativa: fluxos, desenho em SVG, bolinha animada e popup
  // ---------------------------------------------------------
  const groups = [
    { t: "Fontes", items: ["APIs de mídia", "SharePoint e Excel", "Plataformas de ensino", "Bancos SQL"] },
    {
      t: "Processamento",
      items: ["Python e Pandas", "Pipelines ETL/ELT", "Azure e Fabric", "Snowflake e Databricks"],
    },
    { t: "Entrega", items: ["Dashboards", "APIs REST", "Automação com IA", "Relatórios"] },
  ];
  const flows = [
    [
      "Soluções para escolas",
      [2, 0, 1],
      "Acompanho a escola do começo ao fim: entendo as necessidades na pré-venda, implanto e integro a solução aos sistemas que ela já usa e sigo no suporte técnico, resolvendo problemas até tudo funcionar no dia a dia.",
      [
        "Demonstrações e provas de conceito para escolas e redes de ensino",
        "Integração entre plataforma de ensino, sistema acadêmico e login único",
        "Treinamento de professores e equipe para o uso no dia a dia",
        "Suporte técnico e solução de problemas depois da implantação",
      ],
    ],
    [
      "Engenharia de dados",
      [3, 3, 0],
      "Dados de várias fontes chegam ao Snowflake e ao Databricks, são modelados em camadas com dbt e viram tabelas confiáveis, testadas e documentadas, prontas para BI e análise.",
      [
        "Modelagem em camadas com dbt: staging, intermediária e marts",
        "Data warehouse no Snowflake e lakehouse no Databricks",
        "Testes de qualidade e documentação dos dados",
        "Cargas incrementais agendadas e monitoradas",
      ],
    ],
    [
      "Gestão escolar",
      [2, 1, 3],
      "Dados das plataformas de ensino e dos sistemas da escola integrados em indicadores para professores, coordenação e direção.",
      [
        "Indicadores de engajamento por turma e aluno",
        "Relatórios de gestão para coordenação e direção",
        "Integração entre plataforma de ensino e sistema acadêmico",
      ],
    ],
    [
      "Campanhas de mídia",
      [0, 1, 0],
      "Dados das plataformas de mídia viram painéis de performance de campanhas para agência e clientes.",
      [
        "Painel de performance por canal e campanha",
        "Comparativo de investimento e resultado",
        "Visão consolidada de mídia ON, OFF e orgânica",
      ],
    ],
    [
      "Planilhas do cliente",
      [1, 0, 0],
      "Planilhas no SharePoint lidas com autenticação Microsoft e transformadas em dashboards que o cliente atualiza sozinho.",
      [
        "Dashboard que se atualiza quando a planilha muda",
        "Controle de demandas entre cliente e agência",
        "Acesso seguro com login Microsoft",
      ],
    ],
    [
      "Data warehouse",
      [3, 2, 3],
      "Bases relacionais integradas em pipelines no Azure e Microsoft Fabric, alimentando relatórios de BI.",
      [
        "Modelo de dados único para toda a empresa",
        "Relatórios de BI no Power BI",
        "Cargas agendadas e monitoradas",
      ],
    ],
    [
      "Automação com IA",
      [0, 0, 2],
      "Dados e parâmetros de campanha usados por LLMs para gerar conteúdo e automatizar tarefas repetitivas.",
      [
        "Conteúdo para redes sociais e SEO",
        "Resumos automáticos de resultados",
        "Rotinas que eliminam trabalho manual",
      ],
    ],
  ];
  const byOut = [
    ["Painéis interativos de KPIs", "Portal com login por cliente", "Monitoramento em tempo real"],
    [
      "API para integrar sistemas e plataformas",
      "Extração automática de dados de terceiros",
      "Endpoints que alimentam apps e painéis",
    ],
    [
      "Geração de conteúdo com LLMs",
      "Classificação e resumo de dados",
      "Rotinas que eliminam trabalho manual",
    ],
    [
      "Relatórios de BI no Power BI",
      "Fechamentos e QBRs periódicos",
      "Exportações automáticas para Excel",
    ],
  ];
  const DUR = 3600,
    SHOW = 5200;
  let dn = null,
    tm = [];
  let hot = [0, 1, 0],
    cur = 0,
    auto = null,
    focusK = null;
  const pop = document.getElementById("pop"),
    s = document.getElementById("pipesvg"),
    chips = document.getElementById("chips"),
    cap = document.getElementById("cap");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  chips.innerHTML = flows
    .map((f, i) => `<button type="button" class="chip" data-f="${i}">${esc(f[0])}</button>`)
    .join("");
  const label = () => hot.map((h, g) => groups[g].items[h]).join(" → ");
  const setCap = () => {
    const f = cur >= 0 ? flows[cur] : null;
    cap.innerHTML = f
      ? `<b>${esc(f[0])}.</b> ${esc(f[2])}`
      : `<b>Rota montada por você:</b> ${esc(label())}. <span>Clique em outra etapa para mudar o fluxo.</span>`;
    chips
      .querySelectorAll(".chip")
      .forEach((c) => c.setAttribute("aria-pressed", String(+c.dataset.f === cur)));
  };
  let t0 = performance.now(),
    raf = 0;
  const moveTok = () => {
    const p = s.querySelector("#hotp"),
      c = s.querySelector("#tok");
    if (!p || !c) return 1;
    const f = Math.min(1, (performance.now() - t0) / DUR),
      e = f < 0.5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2,
      pt = p.getPointAtLength(p.getTotalLength() * e);
    c.setAttribute("cx", pt.x);
    c.setAttribute("cy", pt.y);
    c.setAttribute("visibility", "visible");
    return f;
  };
  const loop = () => {
    cancelAnimationFrame(raf);
    const step = () => {
      if (moveTok() < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const draw = () => {
    const W = s.clientWidth,
      H = s.clientHeight;
    if (!W || !H) return;
    const vert = W < 600;
    const nodes = [];
    let out = "";
    if (!vert) {
      const gap = Math.max(56, W * 0.09),
        cw = (W - 2 - 2 * gap) / 3,
        top = 34,
        nh = Math.min(54, (H - top - 3 * 14) / 4),
        sp = (H - top - 4 * nh) / 3;
      groups.forEach((g, gi) => {
        const x = 1 + gi * (cw + gap);
        out += `<text x="${x}" y="16" fill="#b9c3dd" font-size="14" font-weight="600">${esc(g.t)}</text>`;
        g.items.forEach((it, i) =>
          nodes.push({ gi, i, x, y: top + i * (nh + sp), w: cw, h: nh, t: it }),
        );
      });
    } else {
      const cw = (W - 14) / 2,
        nh = 46,
        gh = 24,
        blk = gh + 2 * nh + 12,
        sp = (H - 3 * blk) / 2;
      groups.forEach((g, gi) => {
        const y0 = gi * (blk + sp);
        out += `<text x="0" y="${y0 + 15}" fill="#b9c3dd" font-size="14" font-weight="600">${esc(g.t)}</text>`;
        g.items.forEach((it, i) =>
          nodes.push({
            gi,
            i,
            x: 1 + (i % 2) * (cw + 12),
            y: y0 + gh + Math.floor(i / 2) * (nh + 12),
            w: cw,
            h: nh,
            t: it,
          }),
        );
      });
    }
    const N = (gi, i) => nodes.find((n) => n.gi === gi && n.i === i);
    dn = Object.assign({ W, H, vert }, N(2, hot[2]));
    const link = (a, b) => {
      if (!vert) {
        const x1 = a.x + a.w,
          y1 = a.y + a.h / 2,
          x2 = b.x,
          y2 = b.y + b.h / 2,
          m = (x1 + x2) / 2;
        return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
      }
      const x1 = a.x + a.w / 2,
        y1 = a.y + a.h,
        x2 = b.x + b.w / 2,
        y2 = b.y,
        m = (y1 + y2) / 2;
      return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
    };
    let lines = "";
    for (let gi = 0; gi < 2; gi++)
      for (let a = 0; a < 4; a++)
        for (let b = 0; b < 4; b++) {
          if (vert && !(a >= 2 && b < 2)) continue;
          const near = hot[gi] === a || hot[gi + 1] === b;
          lines += `<path d="${link(N(gi, a), N(gi + 1, b))}" fill="none" stroke="#8ea0d6" stroke-opacity="${near ? 0.38 : 0.16}" stroke-width="1.2"/>`;
        }
    const p1 = link(N(0, hot[0]), N(1, hot[1])),
      p2 = link(N(1, hot[1]), N(2, hot[2]));
    lines += `<path d="${p1}" fill="none" stroke="var(--mag)" stroke-width="2.6"/><path d="${p2}" fill="none" stroke="var(--mag)" stroke-width="2.6"/><path id="hotp" d="${p1} ${p2.replace("M", "L")}" fill="none" stroke="none"/>`;
    const fs = W < 420 ? 13 : W < 760 ? 14 : 15;
    const boxes = nodes
      .map((n) => {
        const on = hot[n.gi] === n.i,
          k = n.gi + "-" + n.i;
        return `<g class="nd" data-k="${k}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(groups[n.gi].t + ": " + n.t)}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" fill="${on ? "#1b2f66" : "#13285a"}" stroke="${on ? "var(--mag)" : "#3d5294"}" stroke-width="${on ? 2 : 1}"/><circle cx="${n.x + 16}" cy="${n.y + n.h / 2}" r="4" fill="${on ? "var(--mag)" : "#6f86c9"}"/><text x="${n.x + 30}" y="${n.y + n.h / 2 + 5}" fill="#fff" font-size="${fs}" font-weight="${on ? 600 : 500}" pointer-events="none">${esc(n.t)}</text></g>`;
      })
      .join("");
    const tok = reduce
      ? ""
      : `<circle id="tok" class="tok" r="6" fill="#fff" stroke="var(--mag)" stroke-width="3" pointer-events="none" visibility="hidden"/>`;
    s.innerHTML = out + lines + tok + boxes;
    moveTok();
    if (focusK) {
      const el = s.querySelector(`[data-k="${focusK}"]`);
      el && el.focus({ preventScroll: true });
      focusK = null;
    }
  };
  const clear = () => {
    tm.forEach(clearTimeout);
    tm = [];
  };
  const hidePop = () => {
    pop.classList.remove("on");
    tm.push(
      setTimeout(() => {
        pop.hidden = true;
      }, 360),
    );
  };
  const place = () => {
    if (!dn || pop.hidden) return;
    const g = 12,
      w = dn.vert ? dn.W : Math.max(dn.w, 280),
      x = dn.vert ? 0 : Math.min(dn.x, dn.W - w);
    // define a largura antes de medir a altura, senão a medida sai errada
    pop.style.width = w + "px";
    const ph = pop.offsetHeight;
    let y = dn.y + dn.h + g; // abaixo da etapa de entrega
    if (y + ph > dn.H + 8) y = dn.y - ph - g; // senão, acima
    if (y < 0) y = Math.max(0, dn.H - ph); // senão, encostado no fim do diagrama
    pop.style.left = x + "px";
    pop.style.top = y + "px";
  };
  const showPop = () => {
    const f = cur >= 0 ? flows[cur] : null,
      items = f ? f[3] : byOut[hot[2]];
    pop.innerHTML = `<button type="button" class="x" aria-label="Fechar">×</button><h4>O que dá para construir</h4><div class="rt">${esc(f ? f[0] : label())}</div><ul>${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><div class="tm"></div>`;
    pop.style.setProperty("--t", SHOW + "ms");
    pop.hidden = false;
    place();
    requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add("on")));
  };
  const run = (isAuto) => {
    clear();
    pop.classList.remove("on");
    pop.hidden = true;
    t0 = performance.now();
    draw();
    if (!reduce) loop();
    tm.push(
      setTimeout(
        () => {
          showPop();
          tm.push(
            setTimeout(() => {
              hidePop();
              if (isAuto) tm.push(setTimeout(() => pick((cur + 1) % flows.length, true), 700));
            }, SHOW),
          );
        },
        reduce ? 300 : DUR,
      ),
    );
  };
  let autoOn = !reduce;
  const stopAuto = () => {
    autoOn = false;
  };
  const pick = (i, isAuto) => {
    cur = i;
    hot = flows[i][1].slice();
    setCap();
    run(isAuto && autoOn);
  };
  chips.addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (!c) return;
    stopAuto();
    pick(+c.dataset.f, false);
  });
  const choose = (g) => {
    const [gi, i] = g.dataset.k.split("-").map(Number);
    stopAuto();
    hot[gi] = i;
    const m = flows.findIndex((f) => f[1].every((v, j) => v === hot[j]));
    cur = m;
    setCap();
    run(false);
  };
  s.addEventListener("click", (e) => {
    const g = e.target.closest(".nd");
    if (g) choose(g);
  });
  s.addEventListener("keydown", (e) => {
    const g = e.target.closest(".nd");
    if (g && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      focusK = g.dataset.k;
      choose(g);
    }
  });
  pop.addEventListener("click", (e) => {
    if (e.target.closest(".x")) {
      clear();
      stopAuto();
      hidePop();
    }
  });
  pick(0, true);
  const ro = new ResizeObserver(() => {
    draw();
    place();
  });
  ro.observe(s);
  document.fonts && document.fonts.ready.then(draw);
})();
