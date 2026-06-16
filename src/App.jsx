import { useState, useMemo } from "react";

const OCOL  = {GA:"#0288D1",SC:"#C62828",ECOSOC:"#2E7D32",SEC:"#6A1B9A",ICJ:"#E65100",TC:"#607D8B"};
const ONAME = {GA:"General Assembly",SC:"Security Council",ECOSOC:"Economic & Social Council",SEC:"Secretariat",ICJ:"Int'l Court of Justice",TC:"Trusteeship Council"};

const AGENCIES = [
  {id:"undp",organ:"GA",label:"UNDP",cat:"Funds",full:"UN Development Programme"},
  {id:"uncdf",organ:"GA",label:"UNCDF",cat:"Funds",full:"UN Capital Development Fund"},
  {id:"unv",organ:"GA",label:"UNV",cat:"Funds",full:"UN Volunteers"},
  {id:"unep",organ:"GA",label:"UNEP",cat:"Funds",full:"UN Environment Programme"},
  {id:"unfpa",organ:"GA",label:"UNFPA",cat:"Funds",full:"UN Population Fund"},
  {id:"unhabitat",organ:"GA",label:"Habitat",cat:"Funds",full:"UN Human Settlements Programme"},
  {id:"unicef",organ:"GA",label:"UNICEF",cat:"Funds",full:"UN Children's Fund"},
  {id:"wfp",organ:"GA",label:"WFP",cat:"Funds",full:"World Food Programme"},
  {id:"unidir",organ:"GA",label:"UNIDIR",cat:"Research",full:"UN Institute for Disarmament Research"},
  {id:"unitar",organ:"GA",label:"UNITAR",cat:"Research",full:"UN Institute for Training & Research"},
  {id:"unssc",organ:"GA",label:"UNSSC",cat:"Research",full:"UN System Staff College"},
  {id:"unu",organ:"GA",label:"UNU",cat:"Research",full:"United Nations University"},
  {id:"itc",organ:"GA",label:"ITC",cat:"Entity",full:"International Trade Centre (UN/WTO)"},
  {id:"unctad",organ:"GA",label:"UNCTAD",cat:"Entity",full:"UN Conference on Trade and Development"},
  {id:"unhcr",organ:"GA",label:"UNHCR",cat:"Entity",full:"UN High Commissioner for Refugees"},
  {id:"unops",organ:"GA",label:"UNOPS",cat:"Entity",full:"UN Office for Project Services"},
  {id:"unrwa",organ:"GA",label:"UNRWA",cat:"Entity",full:"UN Relief and Works Agency"},
  {id:"unwomen",organ:"GA",label:"Women",cat:"Entity",full:"UN Entity for Gender Equality (UN Women)"},
  {id:"ctbto",organ:"GA",label:"CTBTO",cat:"Related",full:"CTBTO Preparatory Commission"},
  {id:"iaea",organ:"GA",label:"IAEA",cat:"Related",full:"International Atomic Energy Agency"},
  {id:"icc",organ:"GA",label:"ICC",cat:"Related",full:"International Criminal Court"},
  {id:"iom",organ:"GA",label:"IOM",cat:"Related",full:"International Organization for Migration"},
  {id:"isa",organ:"GA",label:"ISA",cat:"Related",full:"International Seabed Authority"},
  {id:"itlos",organ:"GA",label:"ITLOS",cat:"Related",full:"International Tribunal for the Law of the Sea"},
  {id:"opcw",organ:"GA",label:"OPCW",cat:"Related",full:"Organisation for Prohibition of Chemical Weapons"},
  {id:"wto",organ:"GA",label:"WTO",cat:"Related",full:"World Trade Organization"},
  {id:"pbc",organ:"GA",label:"PBC",cat:"Special",full:"Peacebuilding Commission"},
  {id:"hlpf",organ:"GA",label:"HLPF",cat:"Special",full:"High-level Political Forum on Sustainable Dev."},
  {id:"hrc",organ:"GA",label:"HRC",cat:"IGO Body",full:"Human Rights Council"},
  {id:"ilc",organ:"GA",label:"ILC",cat:"IGO Body",full:"International Law Commission"},
  {id:"uncitral",organ:"GA",label:"UNCITRL",cat:"IGO Body",full:"UN Commission on International Trade Law"},
  {id:"jiu",organ:"GA",label:"JIU",cat:"IGO Body",full:"Joint Inspection Unit"},
  {id:"ctcsc",organ:"SC",label:"CTC",cat:"Subsidiary",full:"Counter-Terrorism Committee"},
  {id:"irmct",organ:"SC",label:"IRMCT",cat:"Subsidiary",full:"Int'l Residual Mechanism for Criminal Tribunals"},
  {id:"msc",organ:"SC",label:"MSC",cat:"Subsidiary",full:"Military Staff Committee"},
  {id:"pkops",organ:"SC",label:"PK Ops",cat:"Subsidiary",full:"Peacekeeping Operations & Special Political Missions"},
  {id:"sanctcomm",organ:"SC",label:"Sanctions",cat:"Subsidiary",full:"Sanctions Committees"},
  {id:"sccomm",organ:"SC",label:"SC-Cmts",cat:"Subsidiary",full:"Standing Committees & Ad Hoc Bodies (SC)"},
  {id:"fao",organ:"ECOSOC",label:"FAO",cat:"Spec.Agency",full:"Food and Agriculture Organization"},
  {id:"icao",organ:"ECOSOC",label:"ICAO",cat:"Spec.Agency",full:"International Civil Aviation Organization"},
  {id:"ifad",organ:"ECOSOC",label:"IFAD",cat:"Spec.Agency",full:"International Fund for Agricultural Development"},
  {id:"ilo",organ:"ECOSOC",label:"ILO",cat:"Spec.Agency",full:"International Labour Organization"},
  {id:"imf",organ:"ECOSOC",label:"IMF",cat:"Spec.Agency",full:"International Monetary Fund"},
  {id:"imo",organ:"ECOSOC",label:"IMO",cat:"Spec.Agency",full:"International Maritime Organization"},
  {id:"itu",organ:"ECOSOC",label:"ITU",cat:"Spec.Agency",full:"International Telecommunication Union"},
  {id:"unesco",organ:"ECOSOC",label:"UNESCO",cat:"Spec.Agency",full:"UN Educational, Scientific and Cultural Organization"},
  {id:"unido",organ:"ECOSOC",label:"UNIDO",cat:"Spec.Agency",full:"UN Industrial Development Organization"},
  {id:"untourism",organ:"ECOSOC",label:"Tourism",cat:"Spec.Agency",full:"World Tourism Organization"},
  {id:"upu",organ:"ECOSOC",label:"UPU",cat:"Spec.Agency",full:"Universal Postal Union"},
  {id:"who",organ:"ECOSOC",label:"WHO",cat:"Spec.Agency",full:"World Health Organization"},
  {id:"wipo",organ:"ECOSOC",label:"WIPO",cat:"Spec.Agency",full:"World Intellectual Property Organization"},
  {id:"wmo",organ:"ECOSOC",label:"WMO",cat:"Spec.Agency",full:"World Meteorological Organization"},
  {id:"worldbank",organ:"ECOSOC",label:"W.Bank",cat:"Spec.Agency",full:"World Bank Group (IBRD, IDA, IFC)"},
  {id:"eca",organ:"ECOSOC",label:"ECA",cat:"Regional",full:"Economic Commission for Africa"},
  {id:"ece",organ:"ECOSOC",label:"ECE",cat:"Regional",full:"Economic Commission for Europe"},
  {id:"eclac",organ:"ECOSOC",label:"ECLAC",cat:"Regional",full:"Economic Commission for Latin America & Caribbean"},
  {id:"escap",organ:"ECOSOC",label:"ESCAP",cat:"Regional",full:"Economic & Social Commission for Asia-Pacific"},
  {id:"escwa",organ:"ECOSOC",label:"ESCWA",cat:"Regional",full:"Economic & Social Commission for Western Asia"},
  {id:"ccpcj",organ:"ECOSOC",label:"CCPCJ",cat:"Functional",full:"Commission on Crime Prevention & Criminal Justice"},
  {id:"cnd",organ:"ECOSOC",label:"CND",cat:"Functional",full:"Commission on Narcotic Drugs"},
  {id:"cpd",organ:"ECOSOC",label:"CPD",cat:"Functional",full:"Commission on Population and Development"},
  {id:"cstd",organ:"ECOSOC",label:"CSTD",cat:"Functional",full:"Commission on Science & Technology for Development"},
  {id:"csocd",organ:"ECOSOC",label:"CSocD",cat:"Functional",full:"Commission for Social Development"},
  {id:"statcomm",organ:"ECOSOC",label:"StatCom",cat:"Functional",full:"Statistical Commission"},
  {id:"csw",organ:"ECOSOC",label:"CSW",cat:"Functional",full:"Commission on the Status of Women"},
  {id:"unff",organ:"ECOSOC",label:"UNFF",cat:"Functional",full:"UN Forum on Forests"},
  {id:"unaids",organ:"ECOSOC",label:"UNAIDS",cat:"Body",full:"Joint UN Programme on HIV/AIDS"},
  {id:"unicri",organ:"ECOSOC",label:"UNICRI",cat:"Body",full:"UN Interregional Crime & Justice Research Institute"},
  {id:"unrisd",organ:"ECOSOC",label:"UNRISD",cat:"Body",full:"UN Research Institute for Social Development"},
  {id:"eosg",organ:"SEC",label:"EOSG",cat:"Executive",full:"Executive Office of the Secretary-General"},
  {id:"dco",organ:"SEC",label:"DCO",cat:"Core",full:"Development Coordination Office"},
  {id:"desa",organ:"SEC",label:"DESA",cat:"Core",full:"Dept of Economic and Social Affairs"},
  {id:"dgacm",organ:"SEC",label:"DGACM",cat:"Core",full:"Dept for General Assembly & Conference Management"},
  {id:"dgc",organ:"SEC",label:"DGC",cat:"Core",full:"Dept of Global Communications"},
  {id:"dmspc",organ:"SEC",label:"DMSPC",cat:"Core",full:"Dept of Management Strategy, Policy & Compliance"},
  {id:"dos",organ:"SEC",label:"DOS",cat:"Core",full:"Dept of Operational Support"},
  {id:"dpo",organ:"SEC",label:"DPO",cat:"Peace",full:"Dept of Peace Operations"},
  {id:"dppa",organ:"SEC",label:"DPPA",cat:"Peace",full:"Dept of Political and Peacebuilding Affairs"},
  {id:"dss",organ:"SEC",label:"DSS",cat:"Peace",full:"Dept of Safety and Security"},
  {id:"ocha",organ:"SEC",label:"OCHA",cat:"Humanit.",full:"Office for Coordination of Humanitarian Affairs"},
  {id:"oct",organ:"SEC",label:"OCT",cat:"Peace",full:"Office of Counter-Terrorism"},
  {id:"oda",organ:"SEC",label:"ODA",cat:"Core",full:"Office for Disarmament Affairs"},
  {id:"odet",organ:"SEC",label:"ODET",cat:"Tech",full:"Office for Digital & Emerging Technologies"},
  {id:"ohchr",organ:"SEC",label:"OHCHR",cat:"Rights",full:"Office of the High Commissioner for Human Rights"},
  {id:"oios",organ:"SEC",label:"OIOS",cat:"Oversight",full:"Office of Internal Oversight Services"},
  {id:"ola",organ:"SEC",label:"OLA",cat:"Legal",full:"Office of Legal Affairs"},
  {id:"oosa",organ:"SEC",label:"OOSA",cat:"Tech",full:"Office for Outer Space Affairs"},
  {id:"osaa",organ:"SEC",label:"OSAA",cat:"Field",full:"Office of the Special Adviser on Africa"},
  {id:"unohrlls",organ:"SEC",label:"OHRLLS",cat:"Field",full:"Office for Least Developed Countries"},
  {id:"unon",organ:"SEC",label:"UNON",cat:"Field",full:"UN Office at Nairobi"},
  {id:"unop",organ:"SEC",label:"UNOP",cat:"Field",full:"UN Office for Partnerships"},
  {id:"unov",organ:"SEC",label:"UNOV",cat:"Field",full:"UN Office at Vienna"},
  {id:"unyouth",organ:"SEC",label:"Youth",cat:"Other",full:"UN Youth Office"},
  {id:"undrr",organ:"SEC",label:"UNDRR",cat:"Humanit.",full:"UN Office for Disaster Risk Reduction"},
  {id:"unodc",organ:"SEC",label:"UNODC",cat:"Peace",full:"UN Office on Drugs and Crime"},
  {id:"unog",organ:"SEC",label:"UNOG",cat:"Field",full:"UN Office at Geneva"},
];

const OHEX={GA:{x:225,y:128,a:-Math.PI/2},SC:{x:338,y:200,a:-Math.PI/6},ECOSOC:{x:338,y:340,a:Math.PI/3},SEC:{x:225,y:412,a:Math.PI/2},ICJ:{x:112,y:340,a:Math.PI*5/6},TC:{x:112,y:200,a:-Math.PI*5/6}};

function computeLayout(){
  const by={};
  AGENCIES.forEach(a=>{(by[a.organ]=by[a.organ]||[]).push(a);});
  const out=[];
  Object.entries(by).forEach(([org,list])=>{
    const{x:cx,y:cy,a:base}=OHEX[org];
    let idx=0,ring=0;
    while(idx<list.length&&ring<8){
      const r=42+ring*20,arc=r*2.58;
      const n=Math.min(Math.max(1,Math.floor(arc/20)),list.length-idx);
      for(let i=0;i<n;i++){
        const t=n===1?0:i/(n-1)-0.5,a=base+2.58*t;
        out.push({...list[idx],x:cx+r*Math.cos(a),y:cy+r*Math.sin(a)});
        idx++;
      }
      ring++;
    }
  });
  return out;
}

const LAYOUT=computeLayout();
const NMAP=Object.fromEntries(LAYOUT.map(n=>[n.id,n]));

function mkF(id,emoji,label,accent,tagline,nodes,rawE,rawD){
  return{id,emoji,label,accent,tagline,nodes,
    edges:rawE.map(([f,t,v,c])=>({from:f,to:t,verb:v,color:c})),
    desc:Object.fromEntries(rawD)};
}

function arc(x1,y1,x2,y2,k=0.28){
  const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
  return{d:`M${x1} ${y1} Q${mx-dy/len*k*len} ${my+dx/len*k*len} ${x2} ${y2}`,lx:mx-dy/len*k*len,ly:my+dx/len*k*len};
}
const NR=9;

/* ── THEMES ─────────────────────────────────────────────────────── */
const THEMES=[
  mkF("ai","🤖","AI & Tech","#00BCD4","How the UN governs artificial intelligence",
    ["unesco","unicef","unwomen","itu","ilo","undp","unep","odet","wipo","unido","iaea","cstd"],
    [["unesco","itu","guides","#F7B731"],["unesco","unicef","trains","#4FC3F7"],["unesco","unwomen","shapes","#F48FB1"],
     ["unicef","unwomen","connects","#CE93D8"],["itu","undp","enables","#81C784"],["itu","ilo","impacts","#FFD54F"],
     ["undp","unwomen","empowers","#F48FB1"],["odet","itu","coordinates","#80CBC4"],["wipo","unesco","IP rights","#FFAB91"]],
    [["unesco→itu","UNESCO's AI ethics framework guides ITU's global AI technical standards."],
     ["unesco→unicef","UNESCO's education policy drives UNICEF's AI literacy for children."],
     ["unesco→unwomen","UNESCO shapes UN Women's push for gender-inclusive AI design."],
     ["unicef→unwomen","Both agencies jointly protect girls' digital rights and online safety."],
     ["itu→undp","ITU's connectivity standards enable UNDP's AI-for-development projects."],
     ["itu→ilo","ITU automation data informs ILO's labor-protection and reskilling policies."],
     ["undp→unwomen","UNDP integrates UN Women's gender lens into all AI programs."],
     ["odet→itu","The Secretariat's digital office coordinates UN policy with ITU standards."],
     ["wipo→unesco","WIPO and UNESCO jointly address AI-generated content and IP rights."]]),
  mkF("climate","🌡️","Climate","#43A047","Coordinating the global climate response",
    ["unep","wmo","fao","who","undp","undrr","ocha","imo","icao","escap","eca","desa"],
    [["unep","wmo","co-leads IPCC","#80DEEA"],["unep","fao","aligns","#A5D6A7"],["unep","undp","funds","#C5E1A5"],
     ["wmo","who","warns","#FFCC02"],["fao","undp","partners","#81C784"],["undp","undrr","deploys","#4FC3F7"],
     ["ocha","undrr","responds","#FFD54F"],["imo","unep","shipping","#B2EBF2"],["icao","unep","aviation","#B2DFDB"]],
    [["unep→wmo","UNEP and WMO co-lead the IPCC — producing authoritative climate science."],
     ["unep→fao","UNEP ecosystem data aligns with FAO's climate-resilient agriculture work."],
     ["unep→undp","UNEP channels Green Climate Fund resources to UNDP's country programs."],
     ["wmo→who","WMO extreme-weather warnings give WHO lead time for health responses."],
     ["fao→undp","FAO and UNDP partner on climate-resilient food systems in vulnerable nations."],
     ["undp→undrr","UNDP deploys resources for UNDRR disaster risk reduction initiatives."],
     ["ocha→undrr","OCHA humanitarian machine coordinates with UNDRR's disaster planning."],
     ["imo→unep","IMO regulates shipping emissions to support UNEP's climate targets."],
     ["icao→unep","ICAO's aviation carbon offsetting scheme serves UNEP's climate goals."]]),
  mkF("health","⚕️","Health","#E53935","A coordinated multi-agency global health system",
    ["who","unicef","unfpa","wfp","unaids","undp","unhcr","ocha","ilo","worldbank"],
    [["who","unicef","guides","#4FC3F7"],["who","unfpa","standards","#F48FB1"],["who","unaids","leads","#FF80AB"],
     ["unicef","wfp","nourishes","#FFCC02"],["unaids","undp","integrates","#CE93D8"],["wfp","undp","informs","#81C784"],
     ["unfpa","unaids","connects","#FF80AB"],["ocha","who","deploys","#FFD54F"],["unhcr","who","partners","#B3E5FC"]],
    [["who→unicef","WHO clinical guidelines shape UNICEF's vaccines and child health delivery."],
     ["who→unfpa","WHO sets reproductive health standards that UNFPA implements globally."],
     ["who→unaids","WHO leads the clinical strategy within UNAIDS's HIV response."],
     ["unicef→wfp","UNICEF and WFP coordinate therapeutic feeding for malnourished children."],
     ["unaids→undp","UNAIDS integrates HIV data into UNDP's development programming."],
     ["wfp→undp","WFP hunger data informs UNDP's social-protection strategies."],
     ["unfpa→unaids","UNFPA reproductive health services are a critical HIV-prevention front line."],
     ["ocha→who","OCHA deploys WHO emergency medical teams in humanitarian crises."],
     ["unhcr→who","UNHCR and WHO partner on health services for refugees."]]),
  mkF("gender","♀️","Gender","#E91E63","Gender equality runs through the entire UN system",
    ["unwomen","unicef","unfpa","ilo","who","undp","unesco","csw","ohchr","desa","escwa"],
    [["csw","unwomen","mandates","#F8BBD9"],["unwomen","unicef","guides","#F48FB1"],["unwomen","unfpa","coordinates","#CE93D8"],
     ["unwomen","undp","mainstreams","#81C784"],["unicef","ilo","ensures","#FFCC02"],["unfpa","who","aligns","#EF9A9A"],
     ["ilo","undp","advances","#A5D6A7"],["ohchr","unwomen","rights basis","#CFD8DC"],["who","undp","informs","#F48FB1"]],
    [["csw→unwomen","The CSW provides the intergovernmental mandate underpinning UN Women's work."],
     ["unwomen→unicef","UN Women guides UNICEF on girls' education and ending child marriage."],
     ["unwomen→unfpa","UN Women aligns UNFPA's reproductive rights with gender equality goals."],
     ["unwomen→undp","UN Women mainstreams gender across UNDP's entire SDG portfolio globally."],
     ["unicef→ilo","UNICEF education ensures girls transition to decent work under ILO standards."],
     ["unfpa→who","UNFPA's maternal health work aligns with WHO's clinical care standards."],
     ["ilo→undp","ILO's women's labour-rights agenda advances UNDP's gender equality indexes."],
     ["ohchr→unwomen","OHCHR's human rights framework underpins all of UN Women's advocacy."],
     ["who→undp","WHO's gender-based violence data informs UNDP's community safety programs."]]),
  mkF("peace","🕊️","Peace","#546E7A","Maintaining international peace and security",
    ["dppa","dpo","undp","ohchr","unodc","unhcr","iom","pbc","hrc","oct","pkops","icc"],
    [["dpo","dppa","coordinates","#90A4AE"],["dppa","undp","peacebuilding","#80CBC4"],["dppa","pbc","links","#B0BEC5"],
     ["ohchr","undp","rights+dev","#EF9A9A"],["unodc","oct","crime+terror","#FFCC02"],["unhcr","undp","protection","#4FC3F7"],
     ["iom","undp","migration","#A5D6A7"],["icc","ohchr","accountability","#F48FB1"],["hrc","ohchr","monitors","#CFD8DC"]],
    [["dpo→dppa","DPO manages UN peacekeeping; DPPA handles the political peacebuilding side."],
     ["dppa→undp","DPPA's political missions transition to UNDP's long-term peacebuilding programs."],
     ["dppa→pbc","DPPA feeds conflict analysis into the Peacebuilding Commission's strategy."],
     ["ohchr→undp","OHCHR's human rights monitoring feeds into UNDP's rule-of-law programs."],
     ["unodc→oct","UNODC's crime data directly informs OCT's counter-terrorism strategies."],
     ["unhcr→undp","UNHCR and UNDP partner on durable solutions for displaced populations."],
     ["iom→undp","IOM and UNDP collaborate on safe, orderly migration and development links."],
     ["icc→ohchr","ICC accountability decisions reinforce OHCHR's human rights monitoring."],
     ["hrc→ohchr","The Human Rights Council mandates OHCHR to investigate and report."]]),
  mkF("food","🌾","Food Security","#FF8F00","Ending hunger through coordinated action",
    ["fao","wfp","ifad","unicef","who","undp","unep","unctad","escap","eca"],
    [["fao","wfp","supplies","#FFCC02"],["fao","ifad","rural dev","#A5D6A7"],["fao","undp","food policy","#81C784"],
     ["wfp","unicef","child nutrition","#4FC3F7"],["wfp","undp","hunger→poverty","#C5E1A5"],
     ["who","unicef","nutrition","#80DEEA"],["unep","fao","ecosystems","#A5D6A7"],["ifad","undp","smallholder","#FFAB91"]],
    [["fao→wfp","FAO provides food system expertise to WFP's emergency and school-feeding operations."],
     ["fao→ifad","FAO and IFAD jointly drive rural agricultural development for smallholder farmers."],
     ["fao→undp","FAO's food-security data shapes UNDP's integrated rural development programs."],
     ["wfp→unicef","WFP's school meals programs directly improve UNICEF's child nutrition outcomes."],
     ["wfp→undp","WFP's hunger data is a primary input to UNDP's poverty-reduction strategies."],
     ["who→unicef","WHO's nutrition standards guide UNICEF's therapeutic-feeding programs."],
     ["unep→fao","UNEP's ecosystem science aligns with FAO's sustainable agriculture guidelines."],
     ["ifad→undp","IFAD's rural finance for smallholders feeds directly into UNDP development."]]),
  mkF("finance","💹","Finance & Trade","#1565C0","Global economic governance and trade rules",
    ["imf","worldbank","unctad","wto","ilo","undp","unido","itc","desa","escap"],
    [["imf","worldbank","macro policy","#90CAF9"],["worldbank","undp","dev finance","#4FC3F7"],
     ["unctad","wto","trade rules","#FFCC02"],["ilo","undp","decent work","#81C784"],
     ["unido","unctad","industrial trade","#FFAB91"],["itc","unctad","trade data","#A5D6A7"],
     ["worldbank","ilo","labor standards","#80DEEA"],["imf","desa","economic data","#B3E5FC"]],
    [["imf→worldbank","IMF macroeconomic analysis directly informs World Bank's lending decisions."],
     ["worldbank→undp","World Bank development finance scales up UNDP's country-level programs."],
     ["unctad→wto","UNCTAD's trade data informs WTO's rule-making and dispute resolution."],
     ["ilo→undp","ILO's decent-work agenda is a core pillar of UNDP's human development index."],
     ["unido→unctad","UNIDO's industrial development data feeds into UNCTAD's trade-and-development reports."],
     ["itc→unctad","ITC's practical trade-facilitation work is grounded in UNCTAD's policy research."],
     ["worldbank→ilo","World Bank finances ILO-aligned labor-market programs in developing countries."],
     ["imf→desa","IMF economic data is a key input to DESA's global economic monitoring and reports."]]),
  mkF("cities","🏙️","Cities & Habitat","#FF6F00","Building sustainable and resilient cities",
    ["unhabitat","unep","undp","undrr","who","itu","ocha","desa","eca","escap"],
    [["unhabitat","undp","urban programs","#FFA726"],["unhabitat","unenv","green cities","#A5D6A7"],
     ["undrr","unhabitat","disaster cities","#4FC3F7"],["who","unhabitat","healthy cities","#EF9A9A"],
     ["itu","unhabitat","smart cities","#80CBC4"],["unenv","undp","green finance","#C5E1A5"],
     ["ocha","undrr","emergency","#FFD54F"],["eca","undp","Africa urban","#FFAB91"]],
    [["unhabitat→undp","UN-Habitat's urban programs are co-funded and implemented with UNDP."],
     ["unhabitat→unenv","UN-Habitat and UNEP jointly develop green-city and urban-ecology standards."],
     ["undrr→unhabitat","UNDRR's disaster-resilience frameworks are embedded in UN-Habitat city planning."],
     ["who→unhabitat","WHO's healthy-cities initiative is a core pillar of UN-Habitat's urban strategy."],
     ["itu→unhabitat","ITU's smart-city standards help UN-Habitat design connected, resilient cities."],
     ["unenv→undp","UNEP channels environment finance through UNDP's urban sustainability programs."],
     ["ocha→undrr","OCHA's humanitarian response coordinates with UNDRR disaster risk reduction."],
     ["eca→undp","ECA provides Africa-specific urban data to UNDP's sustainable city programs."]]),
  mkF("ocean","🌊","Ocean & Marine","#0288D1","Protecting life below water",
    ["unep","imo","fao","isa","itlos","escap","iaea","undp","ocha"],
    [["unep","imo","ocean policy","#80DEEA"],["imo","fao","fishing ships","#A5D6A7"],["fao","undp","fisheries","#81C784"],
     ["isa","unep","seabed mining","#4FC3F7"],["itlos","isa","legal rulings","#B3E5FC"],
     ["iaea","unep","nuclear+ocean","#FFD54F"],["escap","undp","Pacific fisheries","#80CBC4"],["ocha","undp","maritime aid","#FFAB91"]],
    [["unep→imo","UNEP's marine pollution standards guide IMO's shipping regulation framework."],
     ["imo→fao","IMO regulates fishing vessels and shipping that FAO monitors for sustainable use."],
     ["fao→undp","FAO's fisheries data informs UNDP's ocean-economy development programs."],
     ["isa→unep","ISA regulates deep-seabed mining under UNEP's environmental impact standards."],
     ["itlos→isa","The International Tribunal (ITLOS) issues binding legal rulings on ISA mining disputes."],
     ["iaea→unep","IAEA monitors ocean radioactivity and nuclear-waste disposal under UNEP oversight."],
     ["escap→undp","ESCAP provides Pacific and Asian ocean-economy data to UNDP development programs."],
     ["ocha→undp","OCHA coordinates humanitarian aid for maritime disasters linked to UNDP programs."]]),
  mkF("biodiversity","🌿","Biodiversity","#388E3C","Protecting life on land and ecosystems",
    ["unep","fao","undp","unesco","unff","eca","eclac","escap","iaea"],
    [["unep","fao","land ecosystems","#A5D6A7"],["fao","unff","forest policy","#C5E1A5"],["unff","undp","forest programs","#81C784"],
     ["unesco","unep","biosphere reserves","#B2EBF2"],["unep","undp","GEF biodiversity","#4FC3F7"],
     ["eca","undp","Africa biodiversity","#FFAB91"],["escap","undp","Asia ecosystems","#80DEEA"],["eclac","undp","Amazon forests","#A5D6A7"]],
    [["unep→fao","UNEP's biodiversity science guides FAO's ecosystem-based agricultural practices."],
     ["fao→unff","FAO's forest assessment data is the primary input to UNFF's policy deliberations."],
     ["unff→undp","UNFF's forest-financing decisions are implemented through UNDP country programs."],
     ["unesco→unep","UNESCO's biosphere reserve designations complement UNEP's ecosystem monitoring."],
     ["unep→undp","UNEP channels GEF biodiversity finance through UNDP's protected-area programs."],
     ["eca→undp","ECA provides African biodiversity data for UNDP's continental conservation programs."],
     ["escap→undp","ESCAP's Asia-Pacific ecosystem data informs UNDP's regional biodiversity projects."],
     ["eclac→undp","ECLAC provides Amazon and Latin American forest data to UNDP climate programs."]]),
];

/* ── 17 SDGs ─────────────────────────────────────────────────────── */
const SDG_COLORS=["#E5243B","#DDA63A","#4C9F38","#C5192D","#FF3A21","#26BDE2","#FCC30B","#A21942","#FD6925","#DD1367","#FD9D24","#BF8B2E","#3F7E44","#0A97D9","#56C02B","#00689D","#19486A"];
const SDG_EMOJIS=["💰","🌾","❤️","📚","♀️","💧","⚡","💼","🏭","⚖️","🏙️","♻️","🌡️","🌊","🌿","☮️","🤝"];

const SDGS=[
  mkF("sdg1","💰","No Poverty","#E5243B","SDG 1 · Eradicate poverty in all its forms",
    ["undp","worldbank","ilo","ifad","wfp","unhcr","unctad","desa","iom","unhabitat"],
    [["undp","worldbank","fund programs","#EF9A9A"],["ilo","undp","decent work","#FFCC02"],
     ["wfp","undp","hunger→poverty","#81C784"],["ifad","undp","rural finance","#FFAB91"],
     ["unhcr","undp","refugee inclusion","#4FC3F7"],["unctad","undp","trade equity","#A5D6A7"],["iom","undp","remittances","#B3E5FC"]],
    [["undp→worldbank","UNDP and World Bank co-fund social-protection programs for the extreme poor."],
     ["ilo→undp","ILO's decent-work standards are the foundation of UNDP's poverty-reduction approach."],
     ["wfp→undp","WFP food assistance directly addresses hunger as the root cause of extreme poverty."],
     ["ifad→undp","IFAD's rural microfinance programs extend UNDP's reach to smallholder farmers."],
     ["unhcr→undp","UNHCR and UNDP partner to include refugees in national development plans."],
     ["unctad→undp","UNCTAD trade-policy recommendations feed UNDP's inclusive growth programs."],
     ["iom→undp","IOM's migration data helps UNDP account for remittances in poverty assessments."]]),
  mkF("sdg2","🌾","Zero Hunger","#DDA63A","SDG 2 · End hunger and promote sustainable agriculture",
    ["fao","wfp","ifad","unicef","who","undp","unep","unctad","escap","eca"],
    [["fao","wfp","supplies","#FFCC02"],["fao","ifad","rural dev","#A5D6A7"],["wfp","unicef","child nutrition","#4FC3F7"],
     ["who","unicef","nutrition standards","#80DEEA"],["unep","fao","ecosystems","#C5E1A5"],
     ["ifad","undp","smallholder","#FFAB91"],["unctad","fao","trade+food","#FFD54F"]],
    [["fao→wfp","FAO provides food-system expertise and supply analysis to WFP operations."],
     ["fao→ifad","FAO and IFAD jointly drive rural agricultural investment for food security."],
     ["wfp→unicef","WFP's school meals programs directly improve child nutrition and attendance."],
     ["who→unicef","WHO nutrition standards guide UNICEF's therapeutic feeding interventions."],
     ["unep→fao","UNEP's ecosystem science informs FAO's sustainable food-system guidelines."],
     ["ifad→undp","IFAD's rural investment feeds into UNDP's integrated development programs."],
     ["unctad→fao","UNCTAD trade data helps FAO identify food-insecure countries and supply gaps."]]),
  mkF("sdg3","❤️","Good Health","#4C9F38","SDG 3 · Ensure healthy lives for all ages",
    ["who","unicef","unfpa","unaids","wfp","undp","ocha","unhcr","ilo","worldbank"],
    [["who","unicef","child health","#4FC3F7"],["who","unfpa","repro health","#F48FB1"],["who","unaids","HIV strategy","#FF80AB"],
     ["unicef","wfp","nutrition","#FFCC02"],["unaids","undp","HIV+dev","#CE93D8"],
     ["ocha","who","emergency deploy","#FFD54F"],["unhcr","who","refugee health","#B3E5FC"],["worldbank","who","health finance","#80DEEA"]],
    [["who→unicef","WHO clinical guidelines directly shape UNICEF's child-health and vaccine programs."],
     ["who→unfpa","WHO sets the reproductive health standards UNFPA delivers on the ground."],
     ["who→unaids","WHO leads clinical and epidemiological strategy within UNAIDS's HIV response."],
     ["unicef→wfp","UNICEF and WFP coordinate therapeutic nutrition for severely malnourished children."],
     ["unaids→undp","UNAIDS integrates HIV impact data into UNDP's human development programs."],
     ["ocha→who","OCHA deploys WHO emergency medical teams in disasters and conflicts."],
     ["unhcr→who","UNHCR and WHO partner on primary health care for refugees and displaced persons."],
     ["worldbank→who","World Bank health financing scales up WHO-designed national health systems."]]),
  mkF("sdg4","📚","Quality Education","#C5192D","SDG 4 · Inclusive, equitable quality education for all",
    ["unesco","unicef","undp","ilo","unwomen","unhcr","wfp","unu","unitar"],
    [["unesco","unicef","curriculum","#EF5350"],["unicef","wfp","school meals","#FFCC02"],["unwomen","unicef","girls' education","#F48FB1"],
     ["ilo","unesco","skills training","#A5D6A7"],["unhcr","unicef","refugee children","#4FC3F7"],
     ["undp","unesco","development fund","#81C784"],["unu","unitar","research→training","#B3E5FC"]],
    [["unesco→unicef","UNESCO provides the curriculum and quality standards that UNICEF implements globally."],
     ["unicef→wfp","WFP school meals make UNICEF's education programs more attractive to poor families."],
     ["unwomen→unicef","UN Women guides UNICEF on girls' enrollment, retention, and safety in schools."],
     ["ilo→unesco","ILO's vocational skills data informs UNESCO's technical and secondary education agenda."],
     ["unhcr→unicef","UNHCR and UNICEF jointly ensure that refugee and displaced children access education."],
     ["undp→unesco","UNDP channels education finance and provides country-level implementation support."],
     ["unu→unitar","UNU's research on education innovation feeds into UNITAR's training programs."]]),
  mkF("sdg5","♀️","Gender Equality","#FF3A21","SDG 5 · Achieve gender equality and empower all women",
    ["unwomen","csw","unicef","unfpa","ilo","who","ohchr","undp","desa","unrwa"],
    [["csw","unwomen","mandates","#F8BBD9"],["unwomen","unicef","girls' rights","#F48FB1"],
     ["unwomen","unfpa","repro rights","#CE93D8"],["unwomen","undp","mainstreams","#81C784"],
     ["ohchr","unwomen","rights framework","#CFD8DC"],["ilo","undp","equal pay","#FFCC02"],
     ["unfpa","who","maternal health","#EF9A9A"],["unicef","ilo","no child labour","#A5D6A7"]],
    [["csw→unwomen","The Commission on the Status of Women provides the normative mandate for UN Women."],
     ["unwomen→unicef","UN Women guides UNICEF on girls' education, protection, and ending child marriage."],
     ["unwomen→unfpa","UN Women aligns UNFPA's reproductive rights work with gender equality goals."],
     ["unwomen→undp","UN Women mainstreams gender equality across UNDP's entire SDG portfolio."],
     ["ohchr→unwomen","OHCHR's international human rights law underpins all UN Women advocacy."],
     ["ilo→undp","ILO's equal-pay and decent-work standards advance UNDP's gender equality indexes."],
     ["unfpa→who","UNFPA maternal-health programs align with WHO's clinical care and GBV standards."],
     ["unicef→ilo","UNICEF's girl-education programs ensure safe school-to-decent-work transitions."]]),
  mkF("sdg6","💧","Clean Water","#26BDE2","SDG 6 · Clean water and sanitation for all",
    ["unep","who","unicef","unhabitat","fao","undrr","escap","desa"],
    [["unep","who","water quality","#80DEEA"],["who","unicef","WASH programs","#4FC3F7"],
     ["unicef","unhabitat","urban WASH","#B3E5FC"],["fao","unep","agri water use","#A5D6A7"],
     ["undrr","unhabitat","flood risk","#FFCC02"],["escap","undp","Asia water","#80CBC4"],["undp","unhabitat","finance","#81C784"]],
    [["unep→who","UNEP's water-quality standards inform WHO's drinking-water guidelines and monitoring."],
     ["who→unicef","WHO's WASH standards drive UNICEF's water, sanitation, and hygiene programs."],
     ["unicef→unhabitat","UNICEF's urban-WASH work is integrated into UN-Habitat's city water plans."],
     ["fao→unep","FAO's agricultural water-use data feeds UNEP's freshwater ecosystem assessments."],
     ["undrr→unhabitat","UNDRR's flood-risk frameworks help UN-Habitat design flood-resilient cities."],
     ["escap→undp","ESCAP provides Asia-Pacific water data to UNDP's sustainable development programs."],
     ["undp→unhabitat","UNDP co-finances UN-Habitat's urban water and sanitation infrastructure."]]),
  mkF("sdg7","⚡","Clean Energy","#FCC30B","SDG 7 · Affordable and clean energy for all",
    ["unep","iaea","undp","unido","itu","worldbank","eca","escap","desa"],
    [["unep","undp","GEF energy","#FFF176"],["iaea","unep","nuclear power","#80DEEA"],["unido","undp","industrial energy","#FFAB91"],
     ["itu","undp","smart grids","#80CBC4"],["worldbank","undp","energy finance","#4FC3F7"],
     ["eca","undp","Africa energy","#A5D6A7"],["escap","undp","Asia energy","#81C784"]],
    [["unep→undp","UNEP channels GEF clean-energy finance through UNDP's country programs."],
     ["iaea→unep","IAEA provides nuclear-energy safety data to UNEP's low-carbon transition work."],
     ["unido→undp","UNIDO's industrial energy efficiency programs are co-implemented with UNDP."],
     ["itu→undp","ITU's smart-grid and energy-data standards enable UNDP's energy-access programs."],
     ["worldbank→undp","World Bank energy-sector financing complements UNDP's renewable energy projects."],
     ["eca→undp","ECA's African energy data informs UNDP's clean-energy deployment strategies."],
     ["escap→undp","ESCAP's Asia-Pacific energy assessments guide UNDP's regional energy programs."]]),
  mkF("sdg8","💼","Decent Work","#A21942","SDG 8 · Inclusive economic growth and decent work",
    ["ilo","undp","unctad","worldbank","imf","iom","unwomen","unicef","unido"],
    [["ilo","undp","labour standards","#FFAB91"],["ilo","unwomen","equal pay","#F48FB1"],
     ["ilo","unicef","end child labour","#4FC3F7"],["unctad","undp","trade jobs","#FFCC02"],
     ["worldbank","ilo","labour finance","#80DEEA"],["iom","ilo","migrant workers","#A5D6A7"],
     ["unido","ilo","industrial jobs","#81C784"],["imf","worldbank","macro stability","#B3E5FC"]],
    [["ilo→undp","ILO's decent-work standards are the foundation of UNDP's human development approach."],
     ["ilo→unwomen","ILO and UN Women jointly promote equal pay, maternity rights, and safe workplaces."],
     ["ilo→unicef","ILO's child-labour conventions are implemented through UNICEF education programs."],
     ["unctad→undp","UNCTAD trade-policy analysis informs UNDP's job-creation development programs."],
     ["worldbank→ilo","World Bank labor-market programs are aligned with ILO's decent-work standards."],
     ["iom→ilo","IOM's migration data helps ILO set protections for international migrant workers."],
     ["unido→ilo","UNIDO's industrial development programs are designed around ILO labor standards."],
     ["imf→worldbank","IMF macro-stability work creates the economic environment for World Bank job programs."]]),
  mkF("sdg9","🏭","Industry & Innovation","#FD6925","SDG 9 · Resilient infrastructure and innovation",
    ["unido","itu","unctad","undp","wipo","worldbank","odet","iaea","escap"],
    [["unido","itu","industrial tech","#FFAB91"],["itu","undp","digital infra","#80CBC4"],
     ["unctad","undp","trade tech","#FFCC02"],["wipo","unesco","IP & innovation","#EF9A9A"],
     ["worldbank","unido","industry finance","#81C784"],["odet","itu","digital policy","#B2EBF2"],
     ["iaea","unido","nuclear industry","#FFD54F"],["escap","undp","Asia infra","#A5D6A7"]],
    [["unido→itu","UNIDO's industrial digitization programs are built on ITU's connectivity standards."],
     ["itu→undp","ITU's digital-infrastructure standards enable UNDP's technology-for-development programs."],
     ["unctad→undp","UNCTAD's e-commerce and digital-trade research informs UNDP development programs."],
     ["wipo→unesco","WIPO and UNESCO jointly address IP rights for innovations in culture and education."],
     ["worldbank→unido","World Bank industrial-sector lending is aligned with UNIDO's technical standards."],
     ["odet→itu","The Secretariat's digital office coordinates UN-wide tech policy with ITU's global work."],
     ["iaea→unido","IAEA provides nuclear-technology expertise for UNIDO's industrial applications."],
     ["escap→undp","ESCAP's Asia-Pacific infrastructure data guides UNDP's regional connectivity projects."]]),
  mkF("sdg10","⚖️","Reduced Inequalities","#DD1367","SDG 10 · Reduce inequality within and among countries",
    ["undp","worldbank","imf","unhcr","iom","ilo","unwomen","unctad","desa","escwa"],
    [["undp","worldbank","joint programs","#F48FB1"],["worldbank","imf","macro policy","#EF9A9A"],
     ["unhcr","undp","refugee rights","#4FC3F7"],["iom","undp","migration equity","#A5D6A7"],
     ["unwomen","undp","gender gap","#CE93D8"],["unctad","undp","trade equity","#FFCC02"],
     ["ilo","undp","wage equity","#81C784"],["escwa","undp","Arab region equity","#80DEEA"]],
    [["undp→worldbank","UNDP and World Bank co-design social-protection programs targeting inequality."],
     ["worldbank→imf","World Bank and IMF coordinate on macroeconomic policies that affect inequality."],
     ["unhcr→undp","UNHCR and UNDP partner to include refugees in host countries' development plans."],
     ["iom→undp","IOM's migration data helps UNDP account for migrant workers in inequality assessments."],
     ["unwomen→undp","UN Women's gender-gap data is integrated into UNDP's human development reports."],
     ["unctad→undp","UNCTAD trade analysis identifies structural inequalities between nations for UNDP."],
     ["ilo→undp","ILO's wage and labour data feeds UNDP's inequality measurement and policy."],
     ["escwa→undp","ESCWA provides Arab-region inequality data for UNDP's targeted development programs."]]),
  mkF("sdg11","🏙️","Sustainable Cities","#FD9D24","SDG 11 · Inclusive, safe, resilient and sustainable cities",
    ["unhabitat","unep","undp","undrr","who","itu","ocha","eca","escap","desa"],
    [["unhabitat","undp","urban dev","#FFA726"],["unhabitat","unenv","green cities","#A5D6A7"],
     ["undrr","unhabitat","disaster-proof","#4FC3F7"],["who","unhabitat","healthy cities","#EF9A9A"],
     ["itu","unhabitat","smart cities","#80CBC4"],["ocha","undrr","urban emergency","#FFD54F"],
     ["eca","undp","African cities","#FFAB91"],["escap","undp","Asian cities","#81C784"]],
    [["unhabitat→undp","UN-Habitat's urban programs are co-funded and co-implemented with UNDP."],
     ["unhabitat→unenv","UN-Habitat and UNEP jointly develop green-city and urban-ecology standards."],
     ["undrr→unhabitat","UNDRR's disaster-resilience frameworks are embedded in UN-Habitat city plans."],
     ["who→unhabitat","WHO's healthy-cities initiative is a pillar of UN-Habitat's urban strategy."],
     ["itu→unhabitat","ITU's smart-city standards help UN-Habitat design connected, resilient urban spaces."],
     ["ocha→undrr","OCHA coordinates humanitarian response with UNDRR's urban disaster plans."],
     ["eca→undp","ECA provides African urbanization data for UNDP's sustainable-city programs."],
     ["escap→undp","ESCAP's Asian urban data informs UNDP's city-development programs in the region."]]),
  mkF("sdg12","♻️","Responsible Consumption","#BF8B2E","SDG 12 · Sustainable consumption and production patterns",
    ["unep","fao","unctad","unido","wto","undp","desa","escap"],
    [["unep","fao","sustainable food","#A5D6A7"],["unep","unido","clean production","#C5E1A5"],
     ["unctad","wto","trade standards","#FFCC02"],["fao","undp","food waste","#81C784"],
     ["unido","undp","circular economy","#FFAB91"],["wto","unctad","sustainable trade","#FFD54F"],
     ["desa","unep","SDG12 reporting","#B3E5FC"],["escap","undp","Asia circularity","#80DEEA"]],
    [["unep→fao","UNEP's sustainable-consumption science guides FAO's food-system recommendations."],
     ["unep→unido","UNEP and UNIDO jointly drive cleaner industrial production in developing countries."],
     ["unctad→wto","UNCTAD research on trade and sustainability informs WTO's green-trade rules."],
     ["fao→undp","FAO food-waste reduction targets are integrated into UNDP's development programs."],
     ["unido→undp","UNIDO's circular-economy programs are co-implemented with UNDP country offices."],
     ["wto→unctad","WTO's environmental-goods negotiations are grounded in UNCTAD's trade analysis."],
     ["desa→unep","DESA's SDG monitoring tracks UNEP-defined consumption and production indicators."],
     ["escap→undp","ESCAP provides Asia-Pacific circularity data for UNDP's sustainable production work."]]),
  mkF("sdg13","🌡️","Climate Action","#3F7E44","SDG 13 · Take urgent action to combat climate change",
    ["unep","wmo","undp","fao","ocha","imo","icao","undrr","who","escap","eca"],
    [["unep","wmo","co-leads IPCC","#80DEEA"],["wmo","who","heat health","#FFCC02"],
     ["undp","undrr","build resilience","#4FC3F7"],["fao","undp","food climate","#A5D6A7"],
     ["ocha","undrr","crisis response","#FFD54F"],["imo","unep","shipping emissions","#B2EBF2"],
     ["icao","unep","aviation carbon","#B2DFDB"],["eca","undp","Africa climate","#C5E1A5"]],
    [["unep→wmo","UNEP and WMO co-lead the IPCC, producing the world's authoritative climate reports."],
     ["wmo→who","WMO's extreme-weather alerts give WHO advance time to prepare health responses."],
     ["undp→undrr","UNDP deploys community resilience funding aligned with UNDRR's disaster frameworks."],
     ["fao→undp","FAO climate-smart agriculture data feeds UNDP's food-security development programs."],
     ["ocha→undrr","OCHA's humanitarian response machine works hand-in-hand with UNDRR's preparedness."],
     ["imo→unep","IMO's shipping decarbonization rules serve UNEP's climate-action targets."],
     ["icao→unep","ICAO's CORSIA carbon-offsetting scheme is a key instrument in UNEP's aviation work."],
     ["eca→undp","ECA provides African vulnerability data for UNDP's climate-adaptation programs."]]),
  mkF("sdg14","🌊","Life Below Water","#0A97D9","SDG 14 · Conserve and sustainably use the oceans",
    ["unep","imo","fao","isa","itlos","escap","iaea","undp","ocha"],
    [["unep","imo","marine policy","#80DEEA"],["imo","fao","fishing vessel rules","#A5D6A7"],
     ["fao","undp","fisheries dev","#81C784"],["isa","unep","seabed mining rules","#4FC3F7"],
     ["itlos","isa","legal rulings","#B3E5FC"],["iaea","unep","ocean radioactivity","#FFD54F"],
     ["escap","undp","Pacific fisheries","#80CBC4"],["ocha","undp","maritime disasters","#FFAB91"]],
    [["unep→imo","UNEP's marine pollution framework guides IMO's MARPOL shipping regulations."],
     ["imo→fao","IMO fishing-vessel safety rules complement FAO's sustainable fisheries management."],
     ["fao→undp","FAO's fisheries data informs UNDP's ocean-economy and blue-economy programs."],
     ["isa→unep","ISA regulates deep-seabed mining under UNEP's environmental-impact standards."],
     ["itlos→isa","ITLOS issues binding legal rulings on seabed mining disputes adjudicating ISA decisions."],
     ["iaea→unep","IAEA monitors ocean radioactivity from nuclear activities under UNEP oversight."],
     ["escap→undp","ESCAP Pacific fisheries data informs UNDP's Small Island Developing States programs."],
     ["ocha→undp","OCHA coordinates humanitarian response for maritime disasters with UNDP recovery."]]),
  mkF("sdg15","🌿","Life on Land","#56C02B","SDG 15 · Sustainably manage forests, combat desertification",
    ["unep","fao","undp","unesco","unff","eca","eclac","escap","iaea"],
    [["unep","fao","land ecosystems","#A5D6A7"],["fao","unff","forest governance","#C5E1A5"],
     ["unff","undp","forest funding","#81C784"],["unesco","unep","biosphere reserves","#B2EBF2"],
     ["unep","undp","GEF biodiversity","#4FC3F7"],["eca","undp","Africa drylands","#FFAB91"],
     ["escap","undp","Asia-Pacific forests","#80DEEA"],["eclac","undp","Amazon forests","#A5D6A7"]],
    [["unep→fao","UNEP's biodiversity science guides FAO's ecosystem-based agriculture approach."],
     ["fao→unff","FAO's global forest assessment is the primary data source for UN Forum on Forests."],
     ["unff→undp","UNFF's forest-financing decisions are implemented through UNDP country programs."],
     ["unesco→unep","UNESCO's biosphere reserve network complements UNEP's global ecosystem monitoring."],
     ["unep→undp","UNEP channels GEF biodiversity finance through UNDP's protected-area programs."],
     ["eca→undp","ECA provides African dryland and desertification data for UNDP interventions."],
     ["escap→undp","ESCAP's Asia-Pacific forest data informs UNDP's regional conservation programs."],
     ["eclac→undp","ECLAC tracks Amazon and Latin American deforestation for UNDP's climate programs."]]),
  mkF("sdg16","☮️","Peace & Justice","#00689D","SDG 16 · Peaceful, just and inclusive societies",
    ["undp","ohchr","icc","unodc","dpo","dppa","unhcr","iom","pbc","hrc","oct"],
    [["dpo","dppa","peace operations","#90A4AE"],["dppa","undp","peacebuilding","#80CBC4"],
     ["ohchr","undp","rights+development","#EF9A9A"],["unodc","oct","crime+terror","#FFCC02"],
     ["icc","ohchr","accountability","#B3E5FC"],["unhcr","undp","displaced persons","#4FC3F7"],
     ["hrc","ohchr","monitors violations","#CFD8DC"],["pbc","dppa","conflict prevention","#A5D6A7"]],
    [["dpo→dppa","DPO manages UN peacekeeping; DPPA leads the political peacebuilding strategy."],
     ["dppa→undp","DPPA's peace missions transition to UNDP's long-term stabilisation programs."],
     ["ohchr→undp","OHCHR's human rights monitoring informs UNDP's rule-of-law and justice programs."],
     ["unodc→oct","UNODC's drug and crime expertise directly supports OCT's counter-terrorism work."],
     ["icc→ohchr","ICC accountability rulings reinforce OHCHR's monitoring and reporting work."],
     ["unhcr→undp","UNHCR and UNDP partner on durable solutions for the world's displaced populations."],
     ["hrc→ohchr","The Human Rights Council mandates OHCHR to conduct country investigations."],
     ["pbc→dppa","The Peacebuilding Commission provides political guidance to DPPA's field missions."]]),
  mkF("sdg17","🤝","Partnerships","#19486A","SDG 17 · Revitalize the global partnership for sustainable development",
    ["undp","unctad","wto","worldbank","imf","itu","unop","dco","desa","eclac","eca"],
    [["dco","undp","UN coordination","#4FC3F7"],["unctad","wto","trade finance","#FFCC02"],
     ["worldbank","imf","bretton woods","#80DEEA"],["itu","undp","tech transfer","#80CBC4"],
     ["unop","undp","private sector","#A5D6A7"],["eca","eclac","South-South","#81C784"],
     ["desa","undp","SDG monitoring","#B3E5FC"],["worldbank","undp","development data","#4FC3F7"]],
    [["dco→undp","DCO coordinates the entire UN development system to support UNDP's country programs."],
     ["unctad→wto","UNCTAD's trade-and-development research feeds into WTO's Aid for Trade framework."],
     ["worldbank→imf","World Bank and IMF coordinate on debt relief and development finance for SDG17."],
     ["itu→undp","ITU's digital-technology transfer supports UNDP's capacity-building in poorer nations."],
     ["unop→undp","UNOP mobilises private-sector and philanthropy partnerships for UNDP programs."],
     ["eca→eclac","ECA and ECLAC lead South-South cooperation between Africa and Latin America."],
     ["desa→undp","DESA monitors global SDG financing and provides data to UNDP development programs."],
     ["worldbank→undp","World Bank development data and lending complement UNDP's technical assistance."]]),
];

export default function App(){
  const[mode,setMode]=useState("theme"); // "theme" | "sdg"
  const[filtIdx,setFiltIdx]=useState(null);
  const[selId,setSelId]=useState(null);
  const[search,setSearch]=useState("");
  const[showList,setShowList]=useState(false);

  const filters=mode==="theme"?THEMES:SDGS;
  const active=filtIdx!==null?filters[filtIdx]:null;
  const activeSet=useMemo(()=>active?new Set(active.nodes):null,[active]);

  const connSet=useMemo(()=>{
    if(!selId||!active)return new Set();
    const s=new Set([selId]);
    active.edges.forEach(e=>{if(e.from===selId)s.add(e.to);if(e.to===selId)s.add(e.from);});
    return s;
  },[selId,active]);

  const selNode=selId?NMAP[selId]:null;
  const selEdges=active?active.edges.filter(e=>e.from===selId||e.to===selId):[];

  const searchRes=useMemo(()=>{
    if(!search.trim())return[];
    const q=search.toLowerCase();
    return LAYOUT.filter(n=>n.label.toLowerCase().includes(q)||n.full.toLowerCase().includes(q)||n.cat.toLowerCase().includes(q)).slice(0,10);
  },[search]);
  const searchSet=useMemo(()=>new Set(searchRes.map(n=>n.id)),[searchRes]);

  const switchMode=m=>{setMode(m);setFiltIdx(null);setSelId(null);};
  const switchFilter=i=>{setFiltIdx(filtIdx===i?null:i);setSelId(null);};
  const tap=id=>{setSelId(selId===id?null:id);setSearch("");};
  const ff="-apple-system,BlinkMacSystemFont,sans-serif";

  return(
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh",background:"#040608",fontFamily:ff}}>
      <div style={{width:390,height:844,background:"#080C14",borderRadius:54,overflow:"hidden",display:"flex",flexDirection:"column",
        boxShadow:"0 0 0 12px #1A1A1E,0 0 0 14px #2C2C2E,0 40px 120px rgba(0,0,0,0.9)"}}>

        {/* status bar */}
        <div style={{background:"#080C14",padding:"14px 22px 4px",display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0,position:"relative"}}>
          <span style={{fontSize:13,fontWeight:600,color:"#fff"}}>9:41</span>
          <div style={{width:120,height:28,background:"#000",borderRadius:20,position:"absolute",left:"50%",top:8,transform:"translateX(-50%)"}}/>
          <span style={{fontSize:11,color:"rgba(255,255,255,0.6)"}}>●●● 🔋</span>
        </div>

        {/* header */}
        <div style={{padding:"0 18px 2px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:9,color:"#1E2840",letterSpacing:1.2,textTransform:"uppercase"}}>{AGENCIES.length} agencies · 6 principal organs</div>
            <div style={{fontSize:18,fontWeight:700,color:"#C8D4E8",letterSpacing:-0.3}}>UN System Network</div>
          </div>
          <button onClick={()=>{setShowList(!showList);setSelId(null);setSearch("");}}
            style={{background:showList?"#0E2A44":"#0E1525",border:"none",color:showList?"#4FC3F7":"#2E3A52",
              fontSize:11,fontWeight:700,borderRadius:8,padding:"5px 12px",cursor:"pointer",fontFamily:ff}}>
            {showList?"Network":"List ≡"}
          </button>
        </div>

        {/* search */}
        <div style={{padding:"4px 16px 2px",flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",background:"#0D1422",borderRadius:10,padding:"5px 10px",gap:7,border:"1px solid #182030"}}>
            <span style={{fontSize:12,opacity:0.3}}>🔍</span>
            <input value={search} onChange={e=>{setSearch(e.target.value);setSelId(null);setShowList(false);}} placeholder="Search any agency…"
              style={{border:"none",outline:"none",flex:1,fontSize:12,background:"transparent",color:"#C8D4E8",fontFamily:ff}}/>
            {search&&<span onClick={()=>setSearch("")} style={{fontSize:11,opacity:0.3,cursor:"pointer"}}>✕</span>}
          </div>
        </div>

        {/* mode toggle */}
        <div style={{display:"flex",gap:4,padding:"5px 16px 2px",flexShrink:0}}>
          {[["theme","🎯 Themes"],["sdg","🌍 SDGs"]].map(([m,lbl])=>(
            <button key={m} onClick={()=>switchMode(m)} style={{
              flex:1,background:mode===m?"#1E3A5A":"#0D1422",border:"none",
              color:mode===m?"#4FC3F7":"#2A3848",fontSize:12,fontWeight:700,
              borderRadius:8,padding:"6px 0",cursor:"pointer",fontFamily:ff}}>
              {lbl}
            </button>
          ))}
        </div>

        {/* filter selector */}
        {mode==="theme"?(
          <div style={{display:"flex",gap:5,padding:"3px 16px 4px",overflowX:"auto",scrollbarWidth:"none",flexShrink:0}}>
            {THEMES.map((t,i)=>(
              <button key={t.id} onClick={()=>switchFilter(i)} style={{
                flexShrink:0,cursor:"pointer",border:"none",borderRadius:16,padding:"4px 10px",
                background:filtIdx===i?t.accent:"#0D1422",color:filtIdx===i?"#000":"#2A3848",
                fontSize:10,fontWeight:700,display:"flex",alignItems:"center",gap:3,fontFamily:ff,
                boxShadow:filtIdx===i?`0 0 10px ${t.accent}55`:"none"}}>
                {t.emoji} {t.label}
              </button>
            ))}
          </div>
        ):(
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:2,padding:"3px 16px 4px",flexShrink:0}}>
            {SDGS.map((sdg,i)=>(
              <button key={sdg.id} onClick={()=>switchFilter(i)} style={{
                background:filtIdx===i?sdg.accent:sdg.accent+"22",
                border:`1.5px solid ${filtIdx===i?sdg.accent:sdg.accent+"44"}`,
                borderRadius:7,padding:"4px 2px",cursor:"pointer",fontFamily:ff,
                display:"flex",flexDirection:"column",alignItems:"center",gap:1,
                boxShadow:filtIdx===i?`0 0 8px ${sdg.accent}66`:"none"}}>
                <span style={{fontSize:12}}>{SDG_EMOJIS[i]}</span>
                <span style={{fontSize:6.5,fontWeight:700,color:filtIdx===i?"#000":sdg.accent,lineHeight:1.1,textAlign:"center",letterSpacing:0}}>
                  SDG {i+1}
                </span>
                <span style={{fontSize:5.5,color:filtIdx===i?"#000":sdg.accent+"CC",lineHeight:1,textAlign:"center",maxWidth:80}}>
                  {sdg.label.split(" ").slice(0,2).join(" ")}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* list view */}
        {showList&&(
          <div style={{flex:1,minHeight:0,overflowY:"auto",padding:"4px 16px 20px"}}>
            {Object.entries(OCOL).map(([organ,col])=>{
              const list=AGENCIES.filter(a=>a.organ===organ);
              if(!list.length)return null;
              return(
                <div key={organ} style={{marginBottom:12}}>
                  <div style={{fontSize:9,color:col,fontWeight:700,letterSpacing:1.1,textTransform:"uppercase",marginBottom:5,paddingTop:8,borderTop:`1px solid ${col}22`}}>
                    {organ} — {ONAME[organ]} ({list.length})
                  </div>
                  {list.map(a=>(
                    <div key={a.id} onClick={()=>{setSelId(a.id);setShowList(false);}} style={{display:"flex",gap:8,padding:"4px 0",cursor:"pointer",borderBottom:"1px solid #0D1422",alignItems:"flex-start"}}>
                      <div style={{width:5,height:5,borderRadius:"50%",background:col,flexShrink:0,marginTop:4}}/>
                      <div style={{flex:1,minWidth:0}}>
                        <span style={{fontSize:11,fontWeight:600,color:col}}>{a.label}</span>
                        <span style={{fontSize:10,color:"#253040"}}> — {a.full}</span>
                        <span style={{marginLeft:5,fontSize:7.5,color:"#182030",background:"#0D1422",borderRadius:3,padding:"1px 4px"}}>{a.cat}</span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* network view */}
        {!showList&&(
          <div style={{flex:1,minHeight:0,position:"relative",background:"#060A12",overflow:"hidden"}} onClick={()=>setSelId(null)}>
            <div style={{position:"absolute",top:2,left:0,right:0,textAlign:"center",fontSize:9,pointerEvents:"none",fontWeight:500,opacity:0.7,color:active?active.accent:"#1A2535"}}>
              {active?`${active.tagline} · tap a glowing node`:!search?"Pick a Theme or SDG above  ·  tap any dot to identify it":""}
            </div>
            <svg viewBox="0 0 450 540" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{display:"block"}}>
              {active&&<ellipse cx="225" cy="270" rx="200" ry="240" fill={active.accent} opacity="0.025"/>}
              {Object.entries(OHEX).map(([o,{x,y}])=>(
                <g key={o}>
                  <circle cx={x} cy={y} r={14} fill={OCOL[o]+"1A"} stroke={OCOL[o]} strokeWidth={1.5}/>
                  <text x={x} y={y+4} textAnchor="middle" fill={OCOL[o]} fontSize="7.5" fontWeight="800" fontFamily={ff}>{o}</text>
                </g>
              ))}
              {[["ICJ","Court"],["TC","Trust.C"]].map(([o,lbl])=>(
                <text key={o} x={OHEX[o].x} y={OHEX[o].y+22} textAnchor="middle" fill={OCOL[o]} fontSize="5.5" fontWeight="600" fontFamily={ff} opacity="0.6">{lbl}</text>
              ))}
              {active&&active.edges.map((edge,i)=>{
                const fn=NMAP[edge.from],tn=NMAP[edge.to];
                if(!fn||!tn)return null;
                const isHL=selId?(edge.from===selId||edge.to===selId):true;
                const{d,lx,ly}=arc(fn.x,fn.y,tn.x,tn.y);
                const vw=edge.verb.length*5.6+14;
                return(
                  <g key={i}>
                    {isHL&&<path d={d} fill="none" stroke={edge.color} strokeWidth={7} opacity={0.1}/>}
                    <path d={d} fill="none" stroke={edge.color} strokeWidth={isHL?2.2:1} strokeDasharray={isHL?undefined:"4 4"} opacity={isHL?0.88:0.18}/>
                    {isHL&&selId&&(
                      <g>
                        <rect x={lx-vw/2} y={ly-8} width={vw} height={16} rx={8} fill={edge.color} opacity={0.93}/>
                        <text x={lx} y={ly+4.5} textAnchor="middle" fill="#000" fontSize="7.5" fontWeight="800" fontFamily={ff}>{edge.verb}</text>
                      </g>
                    )}
                  </g>
                );
              })}
              {LAYOUT.map(node=>{
                const col=OCOL[node.organ];
                const inTheme=activeSet?activeSet.has(node.id):false;
                const inConn=connSet.size>0?connSet.has(node.id):false;
                const isSel=node.id===selId;
                const inSrch=searchSet.has(node.id);
                const isDim=(activeSet&&!inTheme&&!inSrch)||(selId&&connSet.size>0&&!inConn&&!isSel);
                const showLabel=isSel||inTheme||inConn||inSrch;
                const fs=node.label.length>6?5.5:node.label.length>4?6.5:7.5;
                return(
                  <g key={node.id} onClick={e=>{e.stopPropagation();tap(node.id);}} style={{cursor:"pointer"}}>
                    {isSel&&<circle cx={node.x} cy={node.y} r={NR+10} fill="none" stroke={col} strokeWidth={1.5} opacity={0.35}/>}
                    {(inTheme||inConn||inSrch)&&!isDim&&<circle cx={node.x} cy={node.y} r={NR+4} fill={col} opacity={isSel?0.3:0.1} style={{filter:"blur(7px)"}}/>}
                    <circle cx={node.x} cy={node.y} r={NR}
                      fill={isDim?col+"0A":col+(isSel?"30":"1C")}
                      stroke={isDim?col+"18":col}
                      strokeWidth={isSel?2.2:inTheme||inConn||inSrch?1.2:0.5}
                      opacity={isDim?0.18:1}/>
                    {showLabel&&(
                      <text x={node.x} y={node.y+fs*0.4} textAnchor="middle"
                        fill={inSrch?"#FFF176":isDim?"#1A1F2A":"#fff"}
                        fontSize={fs} fontWeight={isSel?"800":"600"} fontFamily={ff}>{node.label}</text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div style={{position:"absolute",bottom:4,left:10,right:10,display:"flex",flexWrap:"wrap",gap:"3px 10px"}}>
              {Object.entries(OCOL).map(([o,c])=>(
                <div key={o} style={{display:"flex",alignItems:"center",gap:3}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:c}}/>
                  <span style={{fontSize:7.5,color:"#1C2840",fontFamily:ff}}>{o}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* info panel */}
        <div style={{flexShrink:0,background:"#0B111E",borderTop:`1px solid ${selNode?(OCOL[selNode.organ]+"33"):"#121B28"}`,
          maxHeight:selNode?215:(search&&searchRes.length>0)?160:46,minHeight:46,
          overflowY:"auto",transition:"max-height .3s ease",padding:selNode||searchRes.length?"10px 16px 14px":"8px 16px"}}>
          {search&&searchRes.length>0&&!selNode&&(
            <>
              <div style={{fontSize:8,color:"#1C2840",textTransform:"uppercase",letterSpacing:1,fontWeight:700,marginBottom:5}}>{searchRes.length} result{searchRes.length>1?"s":""}</div>
              {searchRes.map((r,i)=>(
                <div key={i} onClick={()=>{setSelId(r.id);setSearch("");}} style={{display:"flex",gap:8,marginBottom:4,cursor:"pointer",padding:"4px 8px",borderRadius:7,background:"#0D1422",alignItems:"center"}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:OCOL[r.organ],flexShrink:0}}/>
                  <span style={{fontSize:11,fontWeight:700,color:OCOL[r.organ]}}>{r.label}</span>
                  <span style={{fontSize:10,color:"#253040",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.full}</span>
                  <span style={{fontSize:8,color:"#1C2840"}}>{r.organ}</span>
                </div>
              ))}
            </>
          )}
          {selNode&&(
            <>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                <span style={{fontSize:14,fontWeight:700,color:"#C8D4E8"}}>{selNode.label}</span>
                <span style={{background:OCOL[selNode.organ]+"25",color:OCOL[selNode.organ],fontSize:8,fontWeight:700,borderRadius:4,padding:"2px 6px"}}>{selNode.organ}</span>
                <span style={{fontSize:8,color:"#1C2840",background:"#0D1422",borderRadius:4,padding:"2px 6px"}}>{selNode.cat}</span>
              </div>
              <div style={{fontSize:11,color:"#3A5070",lineHeight:1.5,marginBottom:selEdges.length?7:0}}>{selNode.full}</div>
              {!active&&<div style={{fontSize:10,color:"#1C2840"}}>↑ Pick a Theme or SDG above to see how {selNode.label} connects to other agencies.</div>}
              {selEdges.length>0&&(
                <>
                  <div style={{fontSize:7.5,color:"#182030",textTransform:"uppercase",letterSpacing:1,fontWeight:700,marginBottom:5}}>
                    {active?.emoji} {active?.label} connections
                  </div>
                  {selEdges.map((edge,i)=>{
                    const oth=NMAP[edge.from===selId?edge.to:edge.from];
                    const desc=active?.desc?.[`${edge.from}→${edge.to}`]??"";
                    return(
                      <div key={i} style={{display:"flex",gap:8,marginBottom:5,alignItems:"flex-start"}}>
                        <div style={{width:5,height:5,borderRadius:"50%",background:edge.color,flexShrink:0,marginTop:4}}/>
                        <div>
                          <span style={{fontSize:11,fontWeight:700,color:edge.color}}>{oth?.label}</span>
                          <span style={{fontSize:10,color:"#2A3C50"}}> · {edge.verb}</span>
                          {desc&&<div style={{fontSize:10,color:"#2A3C50",lineHeight:1.45,marginTop:1}}>{desc}</div>}
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </>
          )}
          {!selNode&&!(search&&searchRes.length>0)&&(
            <div style={{color:"#182030",fontSize:11,textAlign:"center"}}>👆 Tap any dot · use List view for the full directory</div>
          )}
        </div>

        {/* home bar */}
        <div style={{background:"#080C14",display:"flex",justifyContent:"center",padding:"5px 0 9px",flexShrink:0}}>
          <div style={{width:90,height:4,borderRadius:2,background:"#fff",opacity:0.1}}/>
        </div>
      </div>
    </div>
  );
}
