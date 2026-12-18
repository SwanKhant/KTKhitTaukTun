const translations = {
  en: {
    company: "Company", companyFullName: "Livestock and Marine Products Co., Ltd.", contact: "Contact", roadmap: "Roadmap", futureProjects: "Future projects", futureProjectsLead: "What we are planning next.", fpFeedmillTitle: "Myit Kyi Nar Feedmill Project", fpBreederTitle: "Myit Kyi Nar Breeder Farm", fpHatcheryTitle: "Myit Kyi Nar Hatchery", fpLocation: "Location", fpCapacity: "Machine capacity", fpProduction: "Production", fpProducts: "Products", fpQuantity: "Quantity", fpBreed: "Breed", fpPlaceShwePyiThar: "Shwe Pyi Thar", fpPlaceMawPhaung: "Maw Phaung village", fpFeedmillCapacity: "5 ton/hr pellet, 10 ton/hr mesh form", fpFeedmillProduction: "15 ton/hr", fpFeedmillProducts: "Broiler feed, layer feed, cattle feed", fpHatcheryProduction: "265,000 day-old chicks (DOC) per month", fpHatcheryProducts: "Broiler chicks, layer chicks, native chicks", fpBreederQuantity: "8,000 × 3 farms", fpBreederBreed: "Layer parent stock, broiler parent stock", planned: "Planned", inDesign: "In design", concept: "Concept", futureMill: "Feed mill expansion", futureMillDescription: "More storage and milling capacity for growing demand.", futureFarm: "Smart farm monitoring", futureFarmDescription: "Sensors and records that help farms track feed use and flock health.", futureNetwork: "Regional distribution", futureNetworkDescription: "Closer delivery points so more farmers can reach KT feed.", feedMillEyebrow: "KT feed range", feedMillProducts: "Feed mill products", feedMillLead: "Feed for cattle, poultry and fish from our own mill.", askAboutProduct: "Ask about this product", catCattle: "Cattle", catHiChick: "Hi-Chick", catBroiler: "Broiler", catLayer: "Layer", catFish: "Fish", p103: "Concentrate feed for beef cattle. Crude protein min. 18%.", p211: "Starter crumble for Hi-Chick chicks.", p212: "Grower mini-pellet for Hi-Chick birds.", p311: "Pre-starter crumble for young broilers.", p312: "Starter mini-pellet for broilers.", p313: "Grower pellet feed for broilers.", p501: "Mash for layer chicks, day 1 to week 5.", p502: "Mash for growing layers, weeks 10 to 16.", p503: "Mash for laying hens.", p503c: "Concentrate to blend with locally sourced grain.", p504: "Mash for late layers, over 50 weeks.", p514: "Finisher feed for rohu and carp. Crude protein min. 19%.", tableEggs: "Table eggs", tableEggsDescription: "Fresh eggs from our layer houses.", broilerChicken: "Broiler chicken", broilerChickenDescription: "Broilers raised on KT broiler feed.", dayOldChicks: "Day-old chicks", dayOldChicksDescription: "Healthy chicks for broiler and layer farms.", allRightsReserved: "All rights reserved.", history: "History", projects: "Projects", products: "Products", livestock: "Livestock", portalLogin: "Portal login", home: "Home", portal: "Portal",
    slideShweboTitle: "Shwe Bo Feed Mill", slideShweboLead: "Our feed mill in the Shwebo industrial zone.", slideBellinTitle: "Bellin Feed Mill", slideBellinLead: "Our feed mill at the Bellin factory.", slideBreederTitle: "Breeder Farm", slideBreederLead: "Our parent-stock poultry farm in Ohm Daw village.", slideHatcheryTitle: "Hatchery", slideHatcheryLead: "Breeding and chick hatching at our Sagaing site.", slideChicksTitle: "Day-Old Chicks", slideChicksLead: "Quality day-old chicks for farmers across Myanmar.", heroEyebrow: "Feed mill and livestock", heroTitle: "Always Serving the Best Quality", heroLead: "KT feed and livestock products for farmers in Myanmar.", exploreProjects: "Explore projects", ourStory: "Our story", storyTitle: "History", storyLead: "Khit Tauk Tun Company was founded in Shwe Bo by a young engineer. The purpose of the company is to give the best quality feed to Myanmar livestock farmers.", history1991Title: "KT is founded", history1991Body: "KT was founded together with the Shwe Bo feed mill factory, starting with small equipment and machinery.", history2012Title: "Breeder Farm and Hatchery", history2012Body: "The Breeder Farm and Hatchery were founded. KT now serves farmers with not only the best quality feed, but also the best quality layer chicks and broiler chicks.", history2014Title: "Bellin Feed Mill", history2014Body: "The Bellin Feed Mill Factory was founded to serve a growing customer base. It produces 20 tons of feed per hour, alongside the Shwe Bo feed mill at 12 tons per hour.", history2026Title: "Among Myanmar’s largest", history2026Body: "KT is now one of the largest feed mill companies in Myanmar, competing with the international giant brands. We are based in Shwe Bo, Bellin and Myit Kyi Nar for feed mills, and in Myit Kyi Nar and Sagaing for chicks.",
    companyFounded: "Company founded", companyFoundedBody: "A focused team began delivering reliable engineering services.", innovationHub: "Innovation hub", innovationHubBody: "New technology and automation capabilities expanded our reach.", globalExpansion: "Global expansion", globalExpansionBody: "Partnerships helped us support projects across markets.", buildingNext: "Building what is next", buildingNextBody: "Our next chapter combines infrastructure, energy and digital tools.",
    activeDeployments: "Active deployments", currentProjects: "Current projects", currentProjectsLead: "Selected programs currently moving from plan to delivery.", cpShweboTitle: "Shwe Bo Feed Mill", cpBellinTitle: "Bellin Feed Mill", cpOhmdawBreederTitle: "Ohm Daw Breeder Farm", cpOhmdawHatcheryTitle: "Ohm Daw Hatchery", cpBroilerTitle: "Commercial Broiler Farm", cpLayerTitle: "Commercial Layer Farm", cpBuilt: "Built", cpCapacity: "Capacity", cpDetails: "Details", cpBirds: "Birds raised", cpDelivery: "Delivery", cpPlaceShwebo: "Shwe Bo Industrial Zone", cpPlaceBellin: "Bellin, Kyaukse", cpShweboCapacity: "10–12 ton/hr", cpShweboProduction: "12 ton/hr", cpShweboProducts: "Broiler feed, layer feed, cattle feed, fish feed", cpBellinCapacity: "20 ton/hr", cpBellinProduction: "20 ton/hr", cpBellinProducts: "Broiler feed, layer feed, cattle feed, fish feed", cpOhmdawCapacity: "1,000,000 chicks (broiler and layer) per month", cpOhmdawDetails: "High-quality hatching eggs, produced with GSI systems from the USA", cpBroilerBirds: "250,000", cpBroilerDelivery: "6,000 live chickens delivered across Mandalay daily", cpBroilerNote: "One of the largest broiler farms in Upper Myanmar.", cpLayerBirds: "120,000", cpLayerDelivery: "2,400,000 eggs per month, delivered across Mandalay daily", cpLayerNote: "One of the largest layer farms in Upper Myanmar.", inProgress: "In progress", phaseTwo: "Phase two", betaRollout: "Beta rollout", finalTesting: "Final testing", cityTechDescription: "Smart infrastructure for modern urban services.", ecoPowerDescription: "Renewable energy systems for resilient communities.", globalConnectDescription: "A secure platform for connected operations.", urbanLogisticsDescription: "Smarter movement of products and materials.",
    enterpriseCatalog: "Enterprise catalog", productsTitle: "Products and solutions", productsLead: "Practical tools designed for measurable outcomes.", smartGridDescription: "Monitoring and control for distributed energy systems.", ecoFabDescription: "Lower-impact materials for efficient construction.", alphaLinkDescription: "A digital workspace for connected teams.", techSecureDescription: "Security and visibility for critical operations.",
    agritech: "Agritech", livestockProducts: "Livestock products", livestockLead: "Eggs, chicken and day-old chicks raised on KT feed.", lsBroilerTitle: "Broiler Breed", lsLayerTitle: "Layer Breed", lsEthnicTitle: "Ethnic Chicken Breed", lsHychickTitle: "Hy-Chick Breed", lsBreedName: "Breed name", lsOrigin: "Origin", lsBenefits: "Benefits", lsEthnicName: "Native Chicken Breed", lsOriginUSA: "USA", lsOriginFrance: "France", lsOriginMyanmar: "Myanmar", lsBenGrowth: "Fast growth rate", lsBenFcr: "Excellent feed conversion ratio (FCR)", lsBenMeatYield: "High meat yield", lsBenBreast: "Large breast size", lsBenUniformity: "Good uniformity", lsBenLivability: "Good livability", lsBenIntensive: "Suitable for intensive farming", lsBenProcessing: "Good processing yield", lsBenEggProduction: "High egg production", lsBenEggQuality: "Good egg quality", lsBenFeedEff: "Good feed efficiency", lsBenAdapt: "Good adaptability", lsBenCalm: "Calm temperament", lsBenBrownEggs: "Large brown eggs", lsBenCycle: "Long production cycle", poultryFeed: "Poultry feed and premix", poultryFeedDescription: "Balanced nutrition for broiler and layer growth.", automatedFeeding: "Automated feeding", automatedFeedingDescription: "Reliable systems that reduce waste and labour.", farmHealth: "Farm health monitoring", farmHealthDescription: "Early signals for better farm decisions.", startConversation: "Start a conversation", agritechLead: "Call us to ask about prices and orders.", contactUs: "Contact us", getInTouch: "Get in touch", contactLead: "Call us to ask about feed, eggs, chicken and day-old chicks.", phone: "Phone", ourLocations: "Our locations", locBellin: "Bellin factory", regionMandalay: "Mandalay Region", locShwebo: "Shwebo industrial zone", regionSagaing: "Sagaing Region", secureCompanyPortal: "Secure company portal", emailAddress: "Email address", 
    securePortal: "Secure portal", signIn: "Sign in", loginDescription: "Use your company account to continue.", password: "Password", rememberMe: "Remember me", needAccess: "Need access? Contact an administrator.", financePortal: "Finance portal", changePassword: "Change password", shareholderPortal: "Shareholder portal", signOut: "Sign out", financialSummary: "Financial summary", readOnlyDescription: "Your financial information is read-only.", liveLedger: "Live ledger", totalAmountMoney: "Total amount", cumulativeFunds: "Cumulative funds", currentFyRevenue: "Current FY revenue", yearToDate: "Year to date", previousFyRevenue: "Previous FY revenue", auditedFinalized: "Audited and finalized", dueAmount: "Due amount", multiYearPerformance: "Multi-year performance", financialHistory: "Financial history", currency: "Currency", financialYear: "Financial year", revenue: "Revenue", status: "Status", importedRecords: "Imported records", myFinancialRecords: "My financial records", paid: "Paid", unpaid: "Unpaid", noData: "No data available.",
    adminPortal: "Admin portal", manageFinancialOverview: "Manage financial overview", changesVisible: "Changes are recorded in the audit trail.", companySummary: "Company summary", editCurrentValues: "Edit current values", totalCompanyFunds: "Total company funds", markDuePaid: "Mark due paid", saveFinancialValues: "Save financial values", newAccount: "New account", createShareholder: "Create shareholder", displayName: "Display name", temporaryPassword: "Temporary password", createShareholderAccount: "Create shareholder account", csvImport: "CSV or Excel import", importFinancialData: "Import financial data", csvHelp: "Columns: MemberCode, Name, Branch, FinancialYear, TotalAmount, UpdatedRevenueAmount, TotalRevenue, CalculatedPercentage.", downloadTemplate: "Download Excel template", importCsv: "Import CSV or Excel", accounts: "Accounts", currentUsers: "Current users", name: "Name", role: "Role", auditTrail: "Audit trail", recentChanges: "Recent changes", time: "Time", action: "Action", details: "Details", accountSecurity: "Account security", changePasswordTitle: "Change password", currentPassword: "Current password", newPassword: "New password", confirmNewPassword: "Confirm new password", updatePassword: "Update password", accessDenied: "Access denied", accessDeniedHeading: "You do not have permission to view this page.", accessDeniedDescription: "Return to the public site or sign in with another account.", returnHome: "Return home"
  },
  "my-MM": {
    company: "ကုမ္ပဏီ", companyFullName: "မွေးမြူရေးနှင့် ရေထွက်ကုန်ပစ္စည်း ကုမ္ပဏီလီမိတက်", contact: "ဆက်သွယ်ရန်", roadmap: "လမ်းပြမြေပုံ", futureProjects: "အနာဂတ်စီမံကိန်းများ", futureProjectsLead: "ကျွန်ုပ်တို့ နောက်ထပ်စီစဉ်နေသည်များ။", fpFeedmillTitle: "မြစ်ကြီးနား အစာစက် စီမံကိန်း", fpBreederTitle: "မြစ်ကြီးနား မျိုးကြက်ခြံ", fpHatcheryTitle: "မြစ်ကြီးနား သားဖောက်ရုံ", fpLocation: "တည်နေရာ", fpCapacity: "စက်စွမ်းအား", fpProduction: "ထုတ်လုပ်မှု", fpProducts: "ထုတ်ကုန်များ", fpQuantity: "ပမာဏ", fpBreed: "မျိုးစိတ်", fpPlaceShwePyiThar: "ရွှေပြည်သာ", fpPlaceMawPhaung: "မော်ဖောင်းကျေးရွာ", fpFeedmillCapacity: "5 ton/hr Pellet, 10 ton/hr Mesh Form", fpFeedmillProduction: "15 ton/hr", fpFeedmillProducts: "အသားတိုးကြက်စာ၊ ဥစားကြက်စာ၊ နွားစာ", fpHatcheryProduction: "265,000 DOC/month", fpHatcheryProducts: "အသားတိုးကြက်ပေါက်၊ ဥစားကြက်ပေါက်၊ တိုင်းရင်းကြက်ပေါက်", fpBreederQuantity: "8,000 × 3 ခြံ", fpBreederBreed: "ဥစားကြက် မိဘမျိုးကြက်၊ အသားတိုးကြက် မိဘမျိုးကြက်", planned: "စီစဉ်ထားသည်", inDesign: "ဒီဇိုင်းဆွဲနေသည်", concept: "စိတ်ကူးအဆင့်", futureMill: "အစာစက် တိုးချဲ့ခြင်း", futureMillDescription: "တိုးလာသော လိုအပ်ချက်အတွက် သိုလှောင်မှုနှင့် ကြိတ်ခွဲနိုင်စွမ်း တိုးမြှင့်ခြင်း။", futureFarm: "စမတ်ခြံ စောင့်ကြည့်စနစ်", futureFarmDescription: "အစာသုံးစွဲမှုနှင့် ကြက်များ၏ ကျန်းမာရေးကို ခြေရာခံနိုင်သော အာရုံခံကိရိယာနှင့် မှတ်တမ်းများ။", futureNetwork: "ဒေသအလိုက် ဖြန့်ဖြူးရေး", futureNetworkDescription: "လယ်သမားများ KT အစာကို ပိုမိုလွယ်ကူစွာ ရယူနိုင်ရန် ပို့ဆောင်ရေးနေရာများ ပိုမိုနီးကပ်စေခြင်း။", feedMillEyebrow: "KT အစာအမျိုးအစားများ", feedMillProducts: "အစာစက်ထုတ်ကုန်များ", feedMillLead: "ကျွန်ုပ်တို့၏ အစာစက်မှ နွား၊ ကြက်နှင့် ငါးအတွက် အစာများ။", askAboutProduct: "ဤထုတ်ကုန်အကြောင်း မေးရန်", catCattle: "နွား", catHiChick: "Hi-Chick", catBroiler: "အသားကြက်", catLayer: "ဥကြက်", catFish: "ငါး", p103: "အသားနွားအတွက် အာဟာရဖြည့်စာ။ ပရိုတင်း အနည်းဆုံး ၁၈%။", p211: "Hi-Chick ကြက်ငယ်များအတွက် ကြက်ငယ်စာ (Crumble)။", p212: "Hi-Chick ကြက်လတ်များအတွက် ကြက်လတ်စာ (Mini-Pellet)။", p311: "အသားတိုးကြက်ငယ်များအတွက် ကြက်ငယ်စာ (Crumble)။", p312: "အသားတိုးကြက်လတ်များအတွက် ကြက်လတ်စာ (Mini-Pellet)။", p313: "အသားတိုးကြက်ကြီးများအတွက် ကြက်ကြီးစာ (Pellet)။", p501: "ဥကြက်မ ကြက်ငယ်များအတွက် (၁ ရက်မှ ၅ ပတ်) အမှုန့်စာ။", p502: "ကြီးထွားလာသော ဥကြက်မများအတွက် (၁၀ ပတ်မှ ၁၆ ပတ်) အမှုန့်စာ။", p503: "ဥဥနေသော ကြက်မများအတွက် အမှုန့်စာ။", p503c: "ဒေသထွက် ကုန်ကြမ်းများနှင့် ရောစပ်ရန် အာဟာရဖြည့်စာ။", p504: "၅၀ ပတ်ကျော် ဥကြက်မအိုများအတွက် အမှုန့်စာ။", p514: "Rohu နှင့် Carp ငါးများအတွက် ငါးကြီးစာ။ ပရိုတင်း အနည်းဆုံး ၁၉%။", tableEggs: "စားပွဲတင် ကြက်ဥ", tableEggsDescription: "ကျွန်ုပ်တို့၏ ဥကြက်ခြံများမှ လတ်ဆတ်သော ကြက်ဥများ။", broilerChicken: "အသားကြက်", broilerChickenDescription: "KT အသားတိုးကြက်စာဖြင့် မွေးမြူထားသော အသားကြက်များ။", dayOldChicks: "ကြက်ပေါက်စ", dayOldChicksDescription: "အသားကြက်နှင့် ဥကြက်ခြံများအတွက် ကျန်းမာသော ကြက်ပေါက်စများ။", allRightsReserved: "မူပိုင်ခွင့်အားလုံး ရယူပြီး။", history: "သမိုင်း", projects: "စီမံကိန်းများ", products: "ထုတ်ကုန်များ", livestock: "မွေးမြူရေး", portalLogin: "Portal ဝင်ရန်", home: "ပင်မစာမျက်နှာ", portal: "Portal",
    slideShweboTitle: "ရွှေဘို အစာစက်", slideShweboLead: "ရွှေဘိုစက်မှုဇုန်ရှိ ကျွန်ုပ်တို့၏ အစာစက်။", slideBellinTitle: "ဘယ်လင်း အစာစက်", slideBellinLead: "ဘယ်လင်းစက်ရုံရှိ ကျွန်ုပ်တို့၏ အစာစက်။", slideBreederTitle: "မျိုးကြက်ခြံ", slideBreederLead: "Ohm Daw ကျေးရွာရှိ ကျွန်ုပ်တို့၏ မျိုးကြက်မွေးမြူရေးခြံ။", slideHatcheryTitle: "သားဖောက်ရုံ", slideHatcheryLead: "စစ်ကိုင်းတိုင်းဒေသကြီးရှိ ကျွန်ုပ်တို့၏ မျိုးကြက်မွေးမြူရေးနှင့် သားဖောက်လုပ်ငန်း။", slideChicksTitle: "ကြက်ပေါက်စများ", slideChicksLead: "မြန်မာနိုင်ငံရှိ လယ်သမားများအတွက် အရည်အသွေးမြင့် ကြက်ပေါက်စများ။", heroEyebrow: "အစာစက်နှင့် မွေးမြူရေး", heroTitle: "အမြဲတမ်း အကောင်းဆုံးအရည်အသွေးဖြင့် ဝန်ဆောင်ပေးနေပါသည်။", heroLead: "မြန်မာနိုင်ငံရှိ လယ်သမားများအတွက် KT အစာနှင့် မွေးမြူရေးထုတ်ကုန်များ။", exploreProjects: "စီမံကိန်းများကြည့်ရန်", ourStory: "ကျွန်ုပ်တို့၏သမိုင်း", storyTitle: "သမိုင်း", storyLead: "Khit Tauk Tun ကုမ္ပဏီကို ရွှေဘိုမြို့တွင် လူငယ်အင်ဂျင်နီယာတစ်ဦးက တည်ထောင်ခဲ့ပါသည်။ ကုမ္ပဏီ၏ ရည်ရွယ်ချက်မှာ မြန်မာနိုင်ငံရှိ မွေးမြူရေးလယ်သမားများအတွက် အရည်အသွေးအကောင်းဆုံး အစာများ ပေးအပ်ရန် ဖြစ်ပါသည်။", history1991Title: "KT စတင်တည်ထောင်ခြင်း", history1991Body: "ရွှေဘိုအစာစက်ရုံနှင့်အတူ KT ကို တည်ထောင်ခဲ့ပြီး ကိရိယာနှင့် စက်ယန္တရားအသေးစားများဖြင့် စတင်ခဲ့ပါသည်။", history2012Title: "မျိုးကြက်ခြံနှင့် သားဖောက်ရုံ", history2012Body: "မျိုးကြက်ခြံနှင့် သားဖောက်ရုံကို တည်ထောင်ခဲ့ပါသည်။ ယခုအခါ KT သည် အရည်အသွေးအကောင်းဆုံး အစာများသာမက အရည်အသွေးအကောင်းဆုံး ဥကြက်ကလေးများနှင့် အသားကြက်ကလေးများကိုပါ လယ်သမားများအတွက် ဝန်ဆောင်ပေးနေပါသည်။", history2014Title: "ဘယ်လင်း အစာစက်", history2014Body: "ဖောက်သည်အရေအတွက် တိုးပွားလာသဖြင့် ၎င်းတို့ကို ဝန်ဆောင်ပေးနိုင်ရန် ဘယ်လင်းအစာစက်ရုံကို တည်ထောင်ခဲ့ပါသည်။ ဘယ်လင်းစက်ရုံသည် တစ်နာရီလျှင် အစာ တန် ၂၀ ထုတ်လုပ်ပြီး ရွှေဘိုအစာစက်ရုံသည် တစ်နာရီလျှင် တန် ၁၂ ထုတ်လုပ်ပါသည်။", history2026Title: "မြန်မာနိုင်ငံ၏ အကြီးဆုံးများထဲမှ တစ်ခု", history2026Body: "KT သည် ယခုအခါ မြန်မာနိုင်ငံရှိ အကြီးဆုံး အစာစက်ကုမ္ပဏီများထဲမှ တစ်ခုဖြစ်ပြီး နိုင်ငံတကာ ကြီးမားသော အမှတ်တံဆိပ်များနှင့် ယှဉ်ပြိုင်နေပါသည်။ အစာစက်အတွက် ရွှေဘို၊ ဘယ်လင်းနှင့် မြစ်ကြီးနားတို့တွင်ရော၊ ကြက်ကလေးများအတွက် မြစ်ကြီးနားနှင့် စစ်ကိုင်းတို့တွင်ပါ အခြေစိုက်လျက်ရှိပါသည်။",
    companyFounded: "ကုမ္ပဏီစတင်တည်ထောင်ခြင်း", companyFoundedBody: "ယုံကြည်စိတ်ချရသော အင်ဂျင်နီယာဝန်ဆောင်မှုများကို စတင်ပေးခဲ့ပါသည်။", innovationHub: "တီထွင်မှုဗဟိုဌာန", innovationHubBody: "နည်းပညာနှင့် အလိုအလျောက်စနစ်များကို တိုးချဲ့ခဲ့ပါသည်။", globalExpansion: "ကမ္ဘာလုံးဆိုင်ရာတိုးချဲ့မှု", globalExpansionBody: "မိတ်ဖက်များနှင့်အတူ စျေးကွက်များစွာကို ဝန်ဆောင်မှုပေးခဲ့ပါသည်။", buildingNext: "အနာဂတ်ကို တည်ဆောက်နေသည်", buildingNextBody: "အခြေခံအဆောက်အအုံ၊ စွမ်းအင်နှင့် ဒစ်ဂျစ်တယ်ကိရိယာများကို ပေါင်းစပ်နေပါသည်။",
    activeDeployments: "လက်ရှိအကောင်အထည်ဖော်မှုများ", currentProjects: "လက်ရှိစီမံကိန်းများ", currentProjectsLead: "အစီအစဉ်မှ လက်တွေ့အကောင်အထည်ဖော်မှုသို့ ရွေ့လျားနေသော အစီအစဉ်များ။", cpShweboTitle: "ရွှေဘို အစာစက်", cpBellinTitle: "ဘယ်လင်း အစာစက်", cpOhmdawBreederTitle: "Ohm Daw မျိုးကြက်ခြံ", cpOhmdawHatcheryTitle: "Ohm Daw သားဖောက်ရုံ", cpBroilerTitle: "စီးပွားဖြစ် အသားတိုးကြက်ခြံ", cpLayerTitle: "စီးပွားဖြစ် ဥစားကြက်ခြံ", cpBuilt: "တည်ဆောက်သည့်နှစ်", cpCapacity: "စွမ်းဆောင်ရည်", cpDetails: "အသေးစိတ်", cpBirds: "မွေးမြူထားသော ကြက်", cpDelivery: "ပို့ဆောင်မှု", cpPlaceShwebo: "ရွှေဘို စက်မှုဇုန်", cpPlaceBellin: "ဘယ်လင်း၊ ကျောက်ဆည်", cpShweboCapacity: "10–12 ton/hr", cpShweboProduction: "12 ton/hr", cpShweboProducts: "အသားတိုးကြက်စာ၊ ဥစားကြက်စာ၊ နွားစာ၊ ငါးစာ", cpBellinCapacity: "20 ton/hr", cpBellinProduction: "20 ton/hr", cpBellinProducts: "အသားတိုးကြက်စာ၊ ဥစားကြက်စာ၊ အစာနူ၊ နွားစာ၊ ငါးစာ", cpOhmdawCapacity: "တစ်လလျှင် ကြက်ပေါက် 1,000,000 (အသားတိုးနှင့် ဥစားကြက်)", cpOhmdawDetails: "GSI စနစ်များ (အမေရိကန်) ဖြင့် အရည်အသွေးမြင့် မျိုးကြက်ဥများ ထုတ်လုပ်သည်", cpBroilerBirds: "250,000 ကောင်", cpBroilerDelivery: "နေ့စဉ် မန္တလေးတစ်ဝန်းသို့ အသက်ရှင်ကြက် 6,000 ကောင် ပို့ဆောင်သည်", cpBroilerNote: "အထက်မြန်မာပြည်ရှိ အကြီးဆုံး အသားတိုးကြက်ခြံများထဲမှ တစ်ခု။", cpLayerBirds: "120,000 ကောင်", cpLayerDelivery: "တစ်လလျှင် ကြက်ဥ 2,400,000 ကို နေ့စဉ် မန္တလေးတစ်ဝန်းသို့ ပို့ဆောင်သည်", cpLayerNote: "အထက်မြန်မာပြည်ရှိ အကြီးဆုံး ဥစားကြက်ခြံများထဲမှ တစ်ခု။", inProgress: "လုပ်ဆောင်နေဆဲ", phaseTwo: "အဆင့်နှစ်", betaRollout: "စမ်းသပ်အသုံးပြုနေဆဲ", finalTesting: "နောက်ဆုံးစမ်းသပ်မှု", cityTechDescription: "ခေတ်မီမြို့ပြဝန်ဆောင်မှုများအတွက် စမတ်အခြေခံအဆောက်အအုံ။", ecoPowerDescription: "ခံနိုင်ရည်ရှိသော လူမှုအသိုင်းအဝိုင်းများအတွက် ပြန်လည်အသုံးပြုနိုင်သော စွမ်းအင်။", globalConnectDescription: "ချိတ်ဆက်လုပ်ငန်းများအတွက် လုံခြုံသော ပလက်ဖောင်း။", urbanLogisticsDescription: "ကုန်ပစ္စည်းနှင့် ပစ္စည်းများကို ပိုမိုထိရောက်စွာ ရွှေ့ပြောင်းခြင်း။",
    enterpriseCatalog: "လုပ်ငန်းသုံးစာရင်း", productsTitle: "ထုတ်ကုန်နှင့် ဖြေရှင်းချက်များ", productsLead: "တိုင်းတာနိုင်သော ရလဒ်များအတွက် ဖန်တီးထားသော ကိရိယာများ။", smartGridDescription: "ဖြန့်ဝေထားသော စွမ်းအင်စနစ်များကို စောင့်ကြည့်ထိန်းချုပ်ခြင်း။", ecoFabDescription: "ထိရောက်သော ဆောက်လုပ်ရေးအတွက် သဘာဝပတ်ဝန်းကျင်ထိခိုက်မှုနည်းသော ပစ္စည်းများ။", alphaLinkDescription: "ချိတ်ဆက်အဖွဲ့များအတွက် ဒစ်ဂျစ်တယ်လုပ်ငန်းခွင်။", techSecureDescription: "အရေးကြီးလုပ်ငန်းများအတွက် လုံခြုံရေးနှင့် မြင်သာမှု။",
    agritech: "စိုက်ပျိုးမွေးမြူရေးနည်းပညာ", livestockProducts: "မွေးမြူရေးထုတ်ကုန်များ", livestockLead: "KT အစာဖြင့် မွေးမြူထားသော ကြက်ဥ၊ ကြက်သားနှင့် ကြက်ပေါက်စများ။", lsBroilerTitle: "အသားတိုးကြက်မျိုး", lsLayerTitle: "ဥစားကြက်မျိုး", lsEthnicTitle: "တိုင်းရင်းကြက်မျိုး", lsHychickTitle: "Hy-Chick ကြက်မျိုး", lsBreedName: "မျိုးစိတ်အမည်", lsOrigin: "မူလနိုင်ငံ", lsBenefits: "အားသာချက်များ", lsEthnicName: "တိုင်းရင်းကြက်မျိုး", lsOriginUSA: "အမေရိကန်", lsOriginFrance: "ပြင်သစ်", lsOriginMyanmar: "မြန်မာ", lsBenGrowth: "ကြီးထွားနှုန်း မြန်ဆန်ခြင်း", lsBenFcr: "အစာပြောင်းလဲနှုန်း (FCR) အလွန်ကောင်းမွန်ခြင်း", lsBenMeatYield: "အသားထွက်နှုန်း မြင့်မားခြင်း", lsBenBreast: "ရင်သားအသား ကြီးမားခြင်း", lsBenUniformity: "အရွယ်အစား ညီညာမှု ကောင်းမွန်ခြင်း", lsBenLivability: "အသက်ရှင်ရှင်သန်မှုနှုန်း ကောင်းမွန်ခြင်း", lsBenIntensive: "Intensive farming စနစ်နှင့် သင့်လျော်ခြင်း", lsBenProcessing: "ပြုပြင်ထုတ်လုပ်မှု ထွက်ရှိနှုန်း ကောင်းမွန်ခြင်း", lsBenEggProduction: "ဥထွက်နှုန်း မြင့်မားခြင်း", lsBenEggQuality: "ဥအရည်အသွေး ကောင်းမွန်ခြင်း", lsBenFeedEff: "အစာအသုံးချမှု ထိရောက်ခြင်း", lsBenAdapt: "ပတ်ဝန်းကျင်နှင့် လိုက်လျောညီထွေမှု ကောင်းမွန်ခြင်း", lsBenCalm: "အကျင့်စရိုက် ငြိမ်သက်ခြင်း", lsBenBrownEggs: "အညိုရောင် ဥကြီးများ ဥခြင်း", lsBenCycle: "ဥဥချိန် ကာလ ရှည်ကြာခြင်း", poultryFeed: "ကြက်စာနှင့် premix", poultryFeedDescription: "အသားစားကြက်နှင့် ဥစားကြက်များအတွက် အာဟာရမျှတမှု။", automatedFeeding: "အလိုအလျောက်အစာကျွေးစနစ်", automatedFeedingDescription: "အလေအလွင့်နှင့် လုပ်အားကို လျှော့ချနိုင်သော စနစ်များ။", farmHealth: "မွေးမြူရေးကျန်းမာရေးစောင့်ကြည့်မှု", farmHealthDescription: "မွေးမြူရေးဆုံးဖြတ်ချက်များအတွက် အစောပိုင်းအချက်ပြမှုများ။", startConversation: "ဆက်သွယ်စကားပြောရန်", agritechLead: "စျေးနှုန်းနှင့် မှာယူမှုအကြောင်း မေးမြန်းရန် ဖုန်းခေါ်ပါ။", contactUs: "ဆက်သွယ်ရန်", getInTouch: "ဆက်သွယ်ပါ", contactLead: "ကျွန်ုပ်တို့၏ အစာ၊ ကြက်ဥ၊ ကြက်သားနှင့် ကြက်ပေါက်စများအကြောင်း မေးမြန်းရန် ဖုန်းခေါ်ပါ။", phone: "ဖုန်း", ourLocations: "ကျွန်ုပ်တို့၏ တည်နေရာများ", locBellin: "ဘယ်လင်းစက်ရုံ", regionMandalay: "မန္တလေးတိုင်းဒေသကြီး", locShwebo: "ရွှေဘိုစက်မှုဇုန်", regionSagaing: "စစ်ကိုင်းတိုင်းဒေသကြီး", secureCompanyPortal: "လုံခြုံသောကုမ္ပဏီ Portal", emailAddress: "အီးမေးလ်", 
    securePortal: "လုံခြုံသော Portal", signIn: "ဝင်ရောက်ရန်", loginDescription: "ကုမ္ပဏီအကောင့်ဖြင့် ဆက်လက်လုပ်ဆောင်ပါ။", password: "စကားဝှက်", rememberMe: "မှတ်ထားရန်", needAccess: "ဝင်ရောက်ခွင့်လိုပါက စီမံခန့်ခွဲသူကို ဆက်သွယ်ပါ။", financePortal: "ဘဏ္ဍာရေး Portal", changePassword: "စကားဝှက်ပြောင်းရန်", shareholderPortal: "ရှယ်ယာရှင် Portal", signOut: "ထွက်ရန်", financialSummary: "ဘဏ္ဍာရေးအနှစ်ချုပ်", readOnlyDescription: "သင့်ဘဏ္ဍာရေးအချက်အလက်ကို ဖတ်ရှုရန်သာဖြစ်သည်။", liveLedger: "လက်ရှိမှတ်တမ်း", totalAmountMoney: "စုစုပေါင်းငွေ", cumulativeFunds: "စုစုပေါင်းရန်ပုံငွေ", currentFyRevenue: "လက်ရှိဘဏ္ဍာရေးနှစ်ဝင်ငွေ", yearToDate: "ယနေ့အထိ", previousFyRevenue: "ယခင်ဘဏ္ဍာရေးနှစ်ဝင်ငွေ", auditedFinalized: "စစ်ဆေးပြီး အတည်ပြုထားသည်", dueAmount: "ပေးရန်ငွေ", multiYearPerformance: "နှစ်စဉ်ရလဒ်များ", financialHistory: "ဘဏ္ဍာရေးမှတ်တမ်း", currency: "ငွေကြေး", financialYear: "ဘဏ္ဍာရေးနှစ်", revenue: "ဝင်ငွေ", status: "အခြေအနေ", importedRecords: "တင်သွင်းထားသောမှတ်တမ်းများ", myFinancialRecords: "ကျွန်ုပ်၏ဘဏ္ဍာရေးမှတ်တမ်းများ", paid: "ပေးပြီး", unpaid: "မပေးရသေး", noData: "အချက်အလက်မရှိပါ။",
    adminPortal: "စီမံခန့်ခွဲသူ Portal", manageFinancialOverview: "ဘဏ္ဍာရေးအနှစ်ချုပ်စီမံရန်", changesVisible: "ပြောင်းလဲမှုများကို audit မှတ်တမ်းတွင် သိမ်းဆည်းသည်။", companySummary: "ကုမ္ပဏီအနှစ်ချုပ်", editCurrentValues: "လက်ရှိတန်ဖိုးများပြင်ရန်", totalCompanyFunds: "ကုမ္ပဏီရန်ပုံငွေစုစုပေါင်း", markDuePaid: "ပေးရန်ငွေပေးပြီးဟု မှတ်ရန်", saveFinancialValues: "ဘဏ္ဍာရေးတန်ဖိုးများသိမ်းရန်", newAccount: "အကောင့်အသစ်", createShareholder: "ရှယ်ယာရှင်ဖန်တီးရန်", displayName: "ပြသမည့်အမည်", temporaryPassword: "ယာယီစကားဝှက်", createShareholderAccount: "ရှယ်ယာရှင်အကောင့်ဖန်တီးရန်", csvImport: "CSV သို့မဟုတ် Excel တင်သွင်းမှု", importFinancialData: "ဘဏ္ဍာရေးအချက်အလက်တင်သွင်းရန်", csvHelp: "ကော်လံများ: MemberCode, Name, Branch, FinancialYear, TotalAmount, UpdatedRevenueAmount, TotalRevenue, CalculatedPercentage။", downloadTemplate: "Excel နမူနာဒေါင်းလုဒ်", importCsv: "CSV သို့မဟုတ် Excel တင်သွင်းရန်", accounts: "အကောင့်များ", currentUsers: "လက်ရှိအသုံးပြုသူများ", name: "အမည်", role: "အခန်းကဏ္ဍ", auditTrail: "Audit မှတ်တမ်း", recentChanges: "လတ်တလောပြောင်းလဲမှုများ", time: "အချိန်", action: "လုပ်ဆောင်ချက်", details: "အသေးစိတ်", accountSecurity: "အကောင့်လုံခြုံရေး", changePasswordTitle: "စကားဝှက်ပြောင်းရန်", currentPassword: "လက်ရှိစကားဝှက်", newPassword: "စကားဝှက်အသစ်", confirmNewPassword: "စကားဝှက်အသစ်အတည်ပြုရန်", updatePassword: "စကားဝှက်ပြောင်းရန်", accessDenied: "ဝင်ရောက်ခွင့်မရှိပါ", accessDeniedHeading: "ဤစာမျက်နှာကို ကြည့်ရှုခွင့်မရှိပါ။", accessDeniedDescription: "ပင်မစာမျက်နှာသို့ ပြန်သွားပါ သို့မဟုတ် အခြားအကောင့်ဖြင့် ဝင်ပါ။", returnHome: "ပင်မစာမျက်နှာသို့ပြန်ရန်"
  }
};

const extraTranslations = {
  en: {
    securePortal: "Secure company login",
    loginDescription: "Use your username and password to continue.",
    adminPortal: "Shareholder data",
    manageFinancialOverview: "Manage shareholder records",
    importFinancialData: "Import shareholder data",
    changesVisible: "Import CSV data and keep each financial-year snapshot.",
    csvHelp: "Columns: MemberCode, Name, Branch, FinancialYear, TotalAmount, UpdatedRevenueAmount, TotalRevenue, CalculatedPercentage.",
    username: "Username",
    records: "Records",
    currentRecords: "Current financial records",
    memberCode: "Member code",
    branch: "Branch",
    financialYear: "Financial period",
    updatedRevenueAmount: "Updated revenue",
    totalRevenue: "Total revenue",
    actions: "Actions",
    addRecord: "Add record",
    editRecord: "Edit record",
    deleteRecord: "Delete record",
    recordEditor: "Record editor",
    saveRecord: "Save record",
    cancel: "Cancel",
    close: "Close",
    deleteRecordConfirm: "Delete this record?",
    recordAdded: "Record added.",
    recordUpdated: "Record updated.",
    recordDeleted: "Record deleted.",
    financialYearFilter: "Financial period",
    memberHistory: "Member history",
    memberHistoryDescription: "All financial-year records for this member.",
    recordsMemberCode: "Member code",
    recordsName: "Name",
    recordsBranch: "Branch",
    recordsPeriod: "Financial period",
    recordsTotalAmount: "Total capital",
    exportMemberCode: "Member code",
    exportName: "Name",
    exportBranch: "Branch",
    exportPeriod: "Financial period",
    exportTotalCapital: "Total capital",
    historyExportName: "Name",
    historyExportBranch: "Branch",
    historyExportMemberCode: "MemberCode",
    historyExportPeriod: "FY",
    historyExportTotalAmount: "Total capital",
    historyExportCalculationCapital: "Weekly profit calculation capital",
    historyExportProfitPayment: "Profit payment",
    historyExportRevenue: "Profit balance (%)",
    historyExportPercentage: "Calculated percentage",
    exportHistory: "Export Excel",
    recordsProfitBalance: "Profit balance",
    recordsActions: "Actions",
    recordsCurrentPaymentHeader: "Current week profit payment",
    recordsPreviousPaymentHeader: "Previous week profit payment",
    recordsCurrentCalculationCapital: "Profit calculation capital",
    recordsCurrentBalanceHeader: "Current profit balance",
    recordsPercentageSuffix: " (calculated percentage)",
    exportRecords: "Export Excel",
    searchRecords: "Search",
    searchRecordsPlaceholder: "Name or branch",
    historyProfitPayment: "Profit payment amount",
    historyCalculationCapital: "Weekly profit calculation capital",
    historyBalance: "Profit balance (%)",
    historyCalculatedPercentage: "Calculated percentage",
    calculatedPercentage: "Calculated percentage",
    viewHistory: "View history",
    connectWithUs: "Connect with us",
    cpBreederCapacity: "70,000 (layer + broiler)",
    cpColorBirds: "100,000",
    cpColorDelivery: "800 live chickens delivered across Mandalay daily",
    cpColorNote: "One of the largest color chicken farms in Upper Myanmar.",
    cpColorTitle: "Commercial Color Chicken Farm",
    cpHichickBirds: "100,000",
    cpHichickDelivery: "1,000 live chickens delivered across Mandalay daily",
    cpHichickNote: "One of the largest Hi-Chick farms in Upper Myanmar.",
    cpHichickTitle: "Commercial Hi-Chick Farm",
    cpMinaDelivery: "4,000 chickens delivered daily",
    cpMinaNote: "Halal Certified.",
    cpMinaTitle: "Mina Poultry Processing Plant",
    fpCanProducts: "Chicken SPAM (Luncheon), chicken curry (green, red, Indian), egg",
    fpCanTitle: "Ready-to-eat Canned Foods",
    fpDeliProducts: "Sausage, salami, frankfurter, chicken ball",
    fpDeliTitle: "Deli Meat, Sausage and Frozen Food",
    fpLocationTba: "To be announced",
    fpPetProducts: "Wet pet food, dry pet food, pet treats, litter products",
    fpPetTitle: "Pet Food",
    history2006Body: "Moved to the Shwe Bo Industrial Zone and established the industrial feed mill.",
    history2006Title: "Move to the Industrial Zone",
    history2011Body: "The Shwe Bo pellet machine was established in the Shwe Bo Industrial Zone.",
    history2011Title: "Pellet machine",
    history2013Body: "The breeder farm project began in OhnTaw, and commercial broiler farms were started.",
    history2013Title: "Breeder and broiler farms",
    videoEyebrow: "Our video",
    videoPlay: "Play video",
    videoTitle: "Watch our story",
    noFinancialYears: "No financial years"
  },
  "my-MM": {
    securePortal: "လုံခြုံသောကုမ္ပဏီဝင်ရောက်မှု",
    loginDescription: "ဆက်လက်လုပ်ဆောင်ရန် အသုံးပြုသူအမည်နှင့် စကားဝှက်ကို အသုံးပြုပါ။",
    adminPortal: "ရှယ်ယာရှင်အချက်အလက်",
    manageFinancialOverview: "ရှယ်ယာရှင်မှတ်တမ်းများ စီမံရန်",
    importFinancialData: "ရှယ်ယာရှင်အချက်အလက် တင်သွင်းရန်",
    changesVisible: "CSV အချက်အလက်များကို တင်သွင်းပြီး ဘဏ္ဍာရေးနှစ်အလိုက် မှတ်တမ်းများကို သိမ်းဆည်းပါ။",
    csvHelp: "ကော်လံများ: MemberCode, Name, Branch, FinancialYear, TotalAmount, UpdatedRevenueAmount, TotalRevenue, CalculatedPercentage။",
    username: "အသုံးပြုသူအမည်",
    records: "မှတ်တမ်းများ",
    currentRecords: "လက်ရှိဘဏ္ဍာရေးမှတ်တမ်းများ",
    memberCode: "အဖွဲ့ဝင်ကုဒ်",
    branch: "ဌာနခွဲ",
    financialYear: "ဘဏ္ဍာရေးကာလ",
    updatedRevenueAmount: "ပြင်ဆင်ပြီးဝင်ငွေ",
    totalRevenue: "ဝင်ငွေစုစုပေါင်း",
    actions: "လုပ်ဆောင်ချက်များ",
    addRecord: "မှတ်တမ်းအသစ်ထည့်ရန်",
    editRecord: "မှတ်တမ်းပြင်ရန်",
    deleteRecord: "မှတ်တမ်းဖျက်ရန်",
    recordEditor: "မှတ်တမ်းပြင်ဆင်ရန်",
    saveRecord: "မှတ်တမ်းသိမ်းရန်",
    cancel: "ပယ်ဖျက်ရန်",
    close: "ပိတ်ရန်",
    deleteRecordConfirm: "ဤမှတ်တမ်းကို ဖျက်မည်လား။",
    recordAdded: "မှတ်တမ်းထည့်ပြီးပါပြီ။",
    recordUpdated: "မှတ်တမ်းပြင်ပြီးပါပြီ။",
    recordDeleted: "မှတ်တမ်းဖျက်ပြီးပါပြီ။",
    financialYearFilter: "ဘဏ္ဍာရေးကာလ",
    memberHistory: "အဖွဲ့ဝင်မှတ်တမ်း",
    memberHistoryDescription: "ဤအဖွဲ့ဝင်၏ ဘဏ္ဍာရေးနှစ်အလိုက် မှတ်တမ်းများ။",
    recordsMemberCode: "Member code",
    recordsName: "အမည်",
    recordsBranch: "Branch",
    recordsPeriod: "အပတ်စဉ်",
    recordsTotalAmount: "စုစုပေါင်းငွေရင်း",
    exportMemberCode: "အဖွဲ့ဝင်ကုဒ်",
    exportName: "အမည်",
    exportBranch: "ဌာနခွဲ",
    exportPeriod: "အပတ်စဉ်",
    exportTotalCapital: "စုစုပေါင်းငွေရင်း",
    historyExportName: "အမည်",
    historyExportBranch: "ဌာနခွဲ",
    historyExportMemberCode: "အဖွဲ့ဝင်ကုဒ်",
    historyExportPeriod: "ဘဏ္ဍာရေးကာလ",
    historyExportTotalAmount: "စုစုပေါင်းငွေရင်း",
    historyExportCalculationCapital: "အမြတ်တွက်ချက်ငွေရင်း",
    historyExportProfitPayment: "အမြတ်ပေးငွေ",
    historyExportRevenue: "အမြတ်လက်ကျန်(%)",
    historyExportPercentage: "တွက်ချက်ရာခိုင်နှုန်း",
    exportHistory: "မှတ်တမ်း Excel ထုတ်ယူရန်",
    recordsProfitBalance: "အမြတ်လက်ကျန်",
    recordsActions: "Actions",
    recordsCurrentPaymentHeader: "ယခုအပတ်အမြတ်ပေးငွေ",
    recordsPreviousPaymentHeader: "ယခင်အပတ်အမြတ်ပေးငွေ",
    recordsCurrentCalculationCapital: "အမြတ်တွက်ချက်ငွေရင်း",
    recordsCurrentBalanceHeader: "ယခုအမြတ်လက်ကျန်",
    recordsPercentageSuffix: "(တွက်ချက်ရာခိုင်နှုန်း)",
    exportRecords: "Excel ထုတ်ယူရန်",
    searchRecords: "မှတ်တမ်းရှာရန်",
    searchRecordsPlaceholder: "အမည် သို့မဟုတ် ဌာနခွဲဖြင့် ရှာရန်",
    historyProfitPayment: "အမြတ်ပေးငွေ",
    historyCalculationCapital: "အမြတ်တွက်ချက်ငွေရင်း",
    historyBalance: "အမြတ်လက်ကျန်(%)",
    historyCalculatedPercentage: "တွက်ချက်ရာခိုင်နှုန်း",
    calculatedPercentage: "တွက်ချက်ရာခိုင်နှုန်း",
    viewHistory: "မှတ်တမ်းကြည့်ရန်",
    connectWithUs: "ဆက်သွယ်မေးမြန်းရန်",
    cpBreederCapacity: "70,000 (ဥစားကြက် + အသားတိုးကြက်)",
    cpColorBirds: "100,000 ကောင်",
    cpColorDelivery: "မန္တလေးတစ်ဝန်းသို့ နေ့စဉ် ကြက်အရှင် 800 ကောင် ပို့ဆောင်ဖြန့်ဖြူးပေးသည်",
    cpColorNote: "အထက်မြန်မာပြည်ရှိ အကြီးဆုံး အရောင်စုံကြက်ခြံကြီးများထဲမှ တစ်ခု။",
    cpColorTitle: "စီးပွားဖြစ် အရောင်စုံကြက်ခြံ",
    cpHichickBirds: "100,000 ကောင်",
    cpHichickDelivery: "မန္တလေးတစ်ဝန်းသို့ နေ့စဉ် ကြက်အရှင် 1,000 ကောင် ပို့ဆောင်ဖြန့်ဖြူးပေးသည်",
    cpHichickNote: "အထက်မြန်မာပြည်ရှိ အကြီးဆုံး Hi-Chick ကြက်ခြံကြီးများထဲမှ တစ်ခု။",
    cpHichickTitle: "စီးပွားဖြစ် Hi-Chick ကြက်ခြံ",
    cpMinaDelivery: "နေ့စဉ် ကြက် 4,000 ကောင် ပို့ဆောင်ဖြန့်ဖြူးပေးသည်",
    cpMinaNote: "ဟလာလ် အသိအမှတ်ပြုလက်မှတ် ရရှိထားသည်။",
    cpMinaTitle: "မီနာ ကြက်သားပြုပြင်ထုတ်လုပ်ရေးစက်ရုံ",
    fpCanProducts: "ကြက်သား SPAM (Luncheon)၊ ကြက်သားဟင်း (အစိမ်း၊ အနီ၊ အိန္ဒိယ)၊ ကြက်ဥ",
    fpCanTitle: "အသင့်စား စည်သွပ်ဘူးများ",
    fpDeliProducts: "ဆော့ဆေ့ချ်၊ ဆလာမီ၊ ဖရန့်ဖာတာ၊ ကြက်သားလုံး",
    fpDeliTitle: "ဒယ်လီအသား၊ ဆော့ဆေ့ချ်နှင့် ရေခဲအစားအစာများ",
    fpLocationTba: "နောက်မှ ကြေညာပါမည်",
    fpPetProducts: "အစိုအစာ (Wet)၊ အခြောက်အစာ (Dry)၊ ဆုမုန့်များ (Treats)၊ Litter ထုတ်ကုန်များ",
    fpPetTitle: "အိမ်မွေးတိရစ္ဆာန်အစာ",
    history2006Body: "ရွှေဘိုစက်မှုဇုံသို့ ရွှေ့ပြောင်းခဲ့ပြီး စက်မှုလုပ်ငန်းသုံး အစာစက်ကို တည်ထောင်ခဲ့ပါသည်။",
    history2006Title: "စက်မှုဇုံသို့ ရွှေ့ပြောင်းခြင်း",
    history2011Body: "ရွှေဘိုစက်မှုဇုံတွင် ရွှေဘို အစာအတောင့်စက်ကို တည်ထောင်ခဲ့ပါသည်။",
    history2011Title: "အစာအတောင့်စက်",
    history2013Body: "အုန်းတော မျိုးကြက်ခြံ စီမံကိန်းကို စတင်ခဲ့ပြီး စီးပွားဖြစ် အသားတိုးကြက်ခြံများလည်း စတင်ခဲ့ပါသည်။",
    history2013Title: "မျိုးကြက်ခြံနှင့် အသားကြက်ခြံများ",
    videoEyebrow: "ကျွန်ုပ်တို့၏ ဗီဒီယို",
    videoPlay: "ဗီဒီယိုဖွင့်ရန်",
    videoTitle: "ကျွန်ုပ်တို့၏ ဇာတ်လမ်းကို ကြည့်ရန်",
    noFinancialYears: "ဘဏ္ဍာရေးနှစ် မရှိပါ"
  }
};

const state = { culture: localStorage.getItem("khittoktun-culture") || "en" };

function languageKey() {
  return state.culture === "my-MM" ? "my-MM" : "en";
}

function t(key) {
  return extraTranslations[languageKey()][key] || translations[languageKey()][key] || translations.en[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = state.culture;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.classList.toggle("active", button.dataset.language === state.culture);
  });
  const yearPlaceholder = document.querySelector("#financial-year-filter option[value='']");
  if (yearPlaceholder) yearPlaceholder.textContent = t("noFinancialYears");
  updateFinancialRecordHeaders(selectedFinancialYear);
  updateMemberHistoryHeader();
}

function setCulture(culture) {
  state.culture = culture === "my-MM" ? "my-MM" : "en";
  localStorage.setItem("khittoktun-culture", state.culture);
  applyTranslations();
}

async function api(url, options = {}) {
  const response = await fetch(url, {
    credentials: "same-origin",
    headers: { ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }), ...(options.headers || {}) },
    ...options
  });
  if (response.status === 204) return null;
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return body;
}

async function currentUser() {
  return api("/api/auth/me");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
}

function downloadExcel(fileName, headers, rows, sheetName = "Records") {
  if (window.XLSX) {
    const worksheet = window.XLSX.utils.aoa_to_sheet([headers, ...rows]);
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(workbook, worksheet, sheetName.slice(0, 31));
    window.XLSX.writeFile(workbook, fileName);
    return;
  }

  const tableRows = [headers, ...rows].map((row) => `<tr>${row.map((value) => `<td>${escapeHtml(value)}</td>`).join("")}</tr>`).join("");
  const fallbackHtml = `<!doctype html><html><head><meta charset="utf-8"></head><body><table>${tableRows}</table></body></html>`;
  const fallbackName = fileName.replace(/\.xlsx$/i, ".xls");
  const objectUrl = URL.createObjectURL(new Blob([fallbackHtml], { type: "application/vnd.ms-excel" }));
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fallbackName;
  link.click();
  URL.revokeObjectURL(objectUrl);
}

function formatDate(value) {
  return new Intl.DateTimeFormat(state.culture === "my-MM" ? "my-MM" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

const currencyRates = { USD: 1, EUR: 0.92, GBP: 0.78, MMK: 3500 };
const currencySymbols = { USD: "$", EUR: "€", GBP: "£", MMK: "Ks" };

function money(value, currency = "USD") {
  const amount = Number(value || 0) * (currencyRates[currency] || 1);
  if (currency === "MMK") return `${currencySymbols[currency]} ${Math.round(amount).toLocaleString("en-US")}`;
  return new Intl.NumberFormat(state.culture === "my-MM" ? "my-MM" : "en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount);
}

function showMessage(id, message, type = "error") {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = message || "";
  element.classList.toggle("success", type === "success");
  element.classList.toggle("error", type !== "success");
  element.hidden = !message;
}

function setupLogout() {
  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", async () => {
      await api("/api/auth/logout", { method: "POST" }).catch(() => null);
      window.location.href = "/";
    });
  });
}

async function setupLogin() {
  const form = document.getElementById("login-form");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("login-error", "");
    try {
      const result = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ username: document.getElementById("login-username").value, password: document.getElementById("login-password").value, rememberMe: document.getElementById("login-remember").checked }) });
      const redirectUrl = result.redirect || `/AdminPortal?from=login&v=${Date.now()}`;
      window.location.replace(redirectUrl);
    } catch (error) {
      showMessage("login-error", error.message || t("invalidCredentials"));
    }
  });
}

async function requireUser(role) {
  try {
    const user = await currentUser();
    if (!user.authenticated) {
      window.location.href = `/login?returnUrl=${encodeURIComponent(window.location.pathname)}`;
      return null;
    }
    if (role === "Admin" && !user.isAdmin) {
      window.location.href = "/login";
      return null;
    }
    return user;
  } catch {
    window.location.href = "/login";
    return null;
  }
}

let adminRecords = [];
let selectedFinancialYear = null;
let memberHistoryRecords = [];
let memberHistoryMemberCode = "";

async function setupAdmin() {
  if (document.body.dataset.page !== "admin") return;
  if (window.location.search) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
  const user = await requireUser("Admin");
  if (!user) return;

  const financialYearFilter = document.getElementById("financial-year-filter");
  const recordsSearch = document.getElementById("records-search");
  const visibleRecords = () => {
    const searchTerm = recordsSearch?.value.trim().toLocaleLowerCase() || "";
    return selectedFinancialYear
      ? adminRecords.filter((record) => record.financialYear === selectedFinancialYear && (!searchTerm ||
          String(record.name || "").toLocaleLowerCase().includes(searchTerm) ||
          String(record.branch || "").toLocaleLowerCase().includes(searchTerm)))
      : [];
  };

  const refreshFinancialYearFilter = () => {
    if (!financialYearFilter) return;
    const years = [...new Set(adminRecords.map((record) => record.financialYear).filter(Boolean))]
      .sort((left, right) => right.localeCompare(left, undefined, { numeric: true }));
    if (!years.includes(selectedFinancialYear)) selectedFinancialYear = years[0] ?? "";
    financialYearFilter.innerHTML = years.length
      ? years.map((year) => `<option value="${escapeHtml(year)}">${escapeHtml(year)}</option>`).join("")
      : `<option value="">${escapeHtml(t("noFinancialYears"))}</option>`;
    financialYearFilter.value = selectedFinancialYear;
    updateFinancialRecordHeaders(selectedFinancialYear);
  };

  const refreshRecords = async () => {
    adminRecords = await api("/api/admin/records");
    refreshFinancialYearFilter();
    renderFinancialRecords(visibleRecords());
  };

  try {
    await refreshRecords();
  } catch (error) {
    showMessage("admin-error", error.message);
  }

  document.getElementById("add-record")?.addEventListener("click", () => { void openRecordModal(); });
  document.getElementById("record-modal-close")?.addEventListener("click", closeRecordModal);
  document.getElementById("record-modal-cancel")?.addEventListener("click", closeRecordModal);
  financialYearFilter?.addEventListener("change", (event) => {
    selectedFinancialYear = event.target.value;
    updateFinancialRecordHeaders(selectedFinancialYear);
    renderFinancialRecords(visibleRecords());
  });
  recordsSearch?.addEventListener("input", () => renderFinancialRecords(visibleRecords()));
  document.getElementById("member-history-close")?.addEventListener("click", closeMemberHistoryModal);
  document.getElementById("member-history-cancel")?.addEventListener("click", closeMemberHistoryModal);
  document.getElementById("export-member-history")?.addEventListener("click", () => {
    const headers = [
      t("historyExportName"),
      t("historyExportBranch"),
      t("historyExportMemberCode"),
      t("historyExportPeriod"),
      t("historyExportTotalAmount"),
      t("historyExportCalculationCapital"),
      t("historyExportPercentage"),
      t("historyExportProfitPayment"),
      historyBalanceHeaderLabel(memberHistoryRecords[0]?.calculatedPercentage),
    ];
    const rows = memberHistoryRecords.map((record) => [
      record.name,
      record.branch,
      record.memberCode,
      record.financialYear,
      record.totalAmount,
      record.totalAmount,
      `${record.calculatedPercentage ?? 0}%`,
      record.updatedRevenueAmount,
      record.totalRevenue
    ]);
    downloadExcel(`history-${memberHistoryMemberCode || "member"}.xlsx`, headers, rows, "MemberHistory");
  });
  document.getElementById("member-history-table")?.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-history-edit]");
    if (!editButton) return;
    const record = adminRecords.find((item) => String(item.id) === editButton.dataset.historyEdit);
    if (!record) return;
    closeMemberHistoryModal();
    openRecordModal(record);
  });

  document.getElementById("record-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("record-form-error", "");
    const id = document.getElementById("record-id").value;
    const payload = readRecordForm();
    try {
      await api(id ? `/api/admin/records/${encodeURIComponent(id)}` : "/api/admin/records", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload)
      });
      closeRecordModal();
      showMessage("admin-result", t(id ? "recordUpdated" : "recordAdded"), "success");
      await refreshRecords();
    } catch (error) {
      showMessage("record-form-error", error.message);
    }
  });

  document.getElementById("records-table")?.addEventListener("click", async (event) => {
    const historyButton = event.target.closest("[data-record-history]");
    if (historyButton) {
      openMemberHistory(historyButton.dataset.recordHistory);
      return;
    }

    const editButton = event.target.closest("[data-record-edit]");
    if (editButton) {
      const record = adminRecords.find((item) => String(item.id) === editButton.dataset.recordEdit);
      if (record) openRecordModal(record);
      return;
    }

    const deleteButton = event.target.closest("[data-record-delete]");
    if (!deleteButton) return;
    if (!window.confirm(t("deleteRecordConfirm"))) return;
    try {
      await api(`/api/admin/records/${encodeURIComponent(deleteButton.dataset.recordDelete)}`, { method: "DELETE" });
      showMessage("admin-result", t("recordDeleted"), "success");
      await refreshRecords();
    } catch (error) {
      showMessage("admin-error", error.message);
    }
  });

  document.getElementById("csv-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const file = document.getElementById("csv-file").files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const result = await api("/api/admin/import-financials", { method: "POST", body: formData });
      event.target.reset();
      showMessage("admin-result", result.message, "success");
      await refreshRecords();
    } catch (error) { showMessage("admin-error", error.message); }
  });

  document.getElementById("csv-template").addEventListener("click", () => {
    const headers = ["MemberCode", "Name", "Branch", "FinancialYear", "TotalAmount", "UpdatedRevenueAmount", "TotalRevenue", "CalculatedPercentage"];
    const rows = [
      ["KT-0001", "Example Member", "Mandalay", "2026-04", 100000, 50000, 50000, 15],
      ["KT-0001", "Example Member", "Mandalay", "2026-10", 100000, 80000, 80000, 15]
    ];
    downloadExcel("financial-import-template.xlsx", headers, rows, "Import");
  });

  document.getElementById("export-records")?.addEventListener("click", () => {
    const previousPeriod = previousFinancialPeriod(selectedFinancialYear);
    const previousRecords = new Map(adminRecords
      .filter((record) => record.financialYear === previousPeriod)
      .map((record) => [record.memberCode, record]));
    const headerLabels = financialRecordHeaderLabels(selectedFinancialYear);
    const headers = [
      t("exportMemberCode"),
      t("exportName"),
      t("exportBranch"),
      t("exportPeriod"),
      t("exportTotalCapital"),
      headerLabels.calculationCapital,
      headerLabels.current,
      headerLabels.previous,
      headerLabels.balance
    ];
    const rows = visibleRecords().map((record) => {
      const previousRecord = previousRecords.get(record.memberCode);
      return [
        record.memberCode,
        record.name,
        record.branch,
        record.financialYear,
        record.totalAmount,
        record.totalAmount,
        record.updatedRevenueAmount,
        previousRecord?.updatedRevenueAmount ?? "—",
        record.totalRevenue
      ];
    });
    downloadExcel(`shareholder-records-${selectedFinancialYear || "selected-period"}.xlsx`, headers, rows, "Records");
  });
}

async function openRecordModal(record = null) {
  const modal = document.getElementById("record-modal");
  if (!modal) return;
  const memberCodeInput = document.getElementById("record-member-code");
  const nameInput = document.getElementById("record-name");
  document.getElementById("record-id").value = record?.id ?? "";
  memberCodeInput.value = record?.memberCode ?? "";
  memberCodeInput.readOnly = true;
  nameInput.value = record?.name ?? "";
  nameInput.readOnly = Boolean(record);
  document.getElementById("record-branch").value = record?.branch ?? "";
  document.getElementById("record-financial-year").value = record?.financialYear ?? "";
  document.getElementById("record-total-amount").value = record?.totalAmount ?? 0;
  document.getElementById("record-updated-revenue").value = record?.updatedRevenueAmount ?? 0;
  document.getElementById("record-total-revenue").value = record?.totalRevenue ?? 0;
  document.getElementById("record-calculated-percentage").value = record?.calculatedPercentage ?? 15;
  document.getElementById("record-modal-title").textContent = t(record ? "editRecord" : "addRecord");
  showMessage("record-form-error", "");
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
  if (!record) {
    memberCodeInput.value = "...";
    try {
      const nextCode = await api("/api/admin/member-code/next");
      memberCodeInput.value = nextCode.memberCode;
    } catch (error) {
      memberCodeInput.value = "";
      showMessage("record-form-error", error.message);
    }
  }
  (record ? document.getElementById("record-branch") : nameInput).focus();
}

function closeRecordModal() {
  const modal = document.getElementById("record-modal");
  if (!modal) return;
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
}

function openMemberHistory(memberCode) {
  const modal = document.getElementById("member-history-modal");
  const table = document.getElementById("member-history-table");
  if (!modal || !table) return;

  const records = adminRecords
    .filter((record) => record.memberCode === memberCode)
    .sort((left, right) => right.financialYear.localeCompare(left.financialYear, undefined, { numeric: true }));
  memberHistoryRecords = records;
  memberHistoryMemberCode = memberCode;
  updateMemberHistoryHeader();
  const memberName = records[0]?.name || "";
  const memberBranch = records[0]?.branch || "";
  document.getElementById("member-history-title").textContent = [memberCode, memberName, memberBranch]
    .filter(Boolean)
    .join(" - ");
  table.innerHTML = records.map((record) => {
    return `<tr><td>${escapeHtml(record.financialYear)}</td><td>${Number(record.totalAmount || 0).toLocaleString()}</td><td>${Number(record.totalAmount || 0).toLocaleString()}</td><td>${Number(record.calculatedPercentage || 0).toLocaleString()}%</td><td>${Number(record.updatedRevenueAmount || 0).toLocaleString()}</td><td>${Number(record.totalRevenue || 0).toLocaleString()}</td></tr>`;
  }).join("") || `<tr><td colspan="6">${escapeHtml(t("noData"))}</td></tr>`;
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}

function closeMemberHistoryModal() {
  const modal = document.getElementById("member-history-modal");
  if (!modal) return;
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
}

function readRecordForm() {
  return {
    memberCode: document.getElementById("record-member-code").value,
    name: document.getElementById("record-name").value,
    branch: document.getElementById("record-branch").value,
    financialYear: document.getElementById("record-financial-year").value,
    totalAmount: Number(document.getElementById("record-total-amount").value || 0),
    updatedRevenueAmount: Number(document.getElementById("record-updated-revenue").value || 0),
    totalRevenue: Number(document.getElementById("record-total-revenue").value || 0),
    calculatedPercentage: Number(document.getElementById("record-calculated-percentage").value || 0)
  };
}

function shortFinancialPeriod(value) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(value || ""));
  return match ? `${Number(match[2])}/${match[1].slice(-2)}` : String(value || "");
}

function previousFinancialPeriod(value) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(value || ""));
  if (!match) return "";
  let year = Number(match[1]);
  let month = Number(match[2]) - 6;
  if (month <= 0) {
    month += 12;
    year -= 1;
  }
  return `${year}-${String(month).padStart(2, "0")}`;
}

function storedPercentageLabel(period) {
  const record = adminRecords.find((item) => item.financialYear === period);
  if (!record || record.calculatedPercentage === null || record.calculatedPercentage === undefined) {
    return t("recordsPercentageSuffix");
  }
  const percentage = Number(record.calculatedPercentage);
  return Number.isFinite(percentage)
    ? `(${percentage.toLocaleString(state.culture === "my-MM" ? "my-MM" : "en-US")}%)`
    : t("recordsPercentageSuffix");
}

function historyBalanceHeaderLabel(percentage) {
  const template = t("historyBalance");
  const value = Number(percentage);
  if (!Number.isFinite(value)) return template;
  const base = template.replace(/\s*\(%\)$/, "");
  return base + "(" + value.toLocaleString(state.culture === "my-MM" ? "my-MM" : "en-US") + "%)";
}

function updateMemberHistoryHeader() {
  const header = document.querySelector("#member-history-modal th[data-i18n='historyBalance']");
  if (header) header.textContent = historyBalanceHeaderLabel(memberHistoryRecords[0]?.calculatedPercentage);
}

function financialRecordHeaderLabels(selectedPeriod) {
  const previousPeriod = previousFinancialPeriod(selectedPeriod);
  const currentPercentage = storedPercentageLabel(selectedPeriod);
  const previousPercentage = storedPercentageLabel(previousPeriod);
  return {
    current: selectedPeriod
      ? `${t("recordsCurrentPaymentHeader")}(${shortFinancialPeriod(selectedPeriod)})${currentPercentage}`
      : `${t("recordsCurrentPaymentHeader")}${currentPercentage}`,
    previous: previousPeriod
      ? `${t("recordsPreviousPaymentHeader")}(${shortFinancialPeriod(previousPeriod)})${previousPercentage}`
      : `${t("recordsPreviousPaymentHeader")}${previousPercentage}`,
    calculationCapital: t("recordsCurrentCalculationCapital"),
    balance: `${t("recordsCurrentBalanceHeader")}${currentPercentage}`
  };
}

function updateFinancialRecordHeaders(selectedPeriod) {
  const currentHeader = document.getElementById("current-profit-header");
  const previousHeader = document.getElementById("previous-profit-header");
  const currentCalculationCapitalHeader = document.getElementById("current-calculation-capital-header");
  const currentBalanceHeader = document.getElementById("current-balance-header");
  if (!currentHeader || !previousHeader || !currentCalculationCapitalHeader || !currentBalanceHeader) return;
  const labels = financialRecordHeaderLabels(selectedPeriod);
  currentHeader.textContent = labels.current;
  previousHeader.textContent = labels.previous;
  currentCalculationCapitalHeader.textContent = labels.calculationCapital;
  currentBalanceHeader.textContent = labels.balance;
}

function renderFinancialRecords(records) {
  const table = document.getElementById("records-table");
  if (!table) return;
  const editLabel = escapeHtml(t("editRecord"));
  const deleteLabel = escapeHtml(t("deleteRecord"));
  const historyLabel = escapeHtml(t("viewHistory"));
  const previousPeriod = previousFinancialPeriod(selectedFinancialYear);
  const previousRecords = new Map(adminRecords
    .filter((record) => record.financialYear === previousPeriod)
    .map((record) => [record.memberCode, record]));
  table.innerHTML = records.map((record) => {
    const previousRecord = previousRecords.get(record.memberCode);
    const previousBalance = previousRecord
      ? Number(previousRecord.updatedRevenueAmount || 0).toLocaleString()
      : "—";
    return `<tr><td>${escapeHtml(record.memberCode)}</td><td>${escapeHtml(record.name)}</td><td>${escapeHtml(record.branch)}</td><td>${escapeHtml(record.financialYear)}</td><td>${Number(record.totalAmount || 0).toLocaleString()}</td><td>${Number(record.totalAmount || 0).toLocaleString()}</td><td>${Number(record.updatedRevenueAmount || 0).toLocaleString()}</td><td>${previousBalance}</td><td>${Number(record.totalRevenue || 0).toLocaleString()}</td><td><div class="record-actions"><button class="icon-button" type="button" data-record-history="${escapeHtml(record.memberCode)}" title="${historyLabel}" aria-label="${historyLabel}"><span aria-hidden="true">◷</span></button><button class="icon-button" type="button" data-record-edit="${escapeHtml(record.id)}" title="${editLabel}" aria-label="${editLabel}"><span aria-hidden="true">✎</span></button><button class="icon-button icon-button-danger" type="button" data-record-delete="${escapeHtml(record.id)}" title="${deleteLabel}" aria-label="${deleteLabel}"><span aria-hidden="true">🗑</span></button></div></td></tr>`;
  }).join("") || `<tr><td colspan="10">${escapeHtml(t("noData"))}</td></tr>`;
}

async function setupPasswordChange() {
  if (document.body.dataset.page !== "change-password") return;
  if (!(await requireUser())) return;
  document.getElementById("password-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const result = document.getElementById("password-result");
    try {
      await api("/api/auth/change-password", { method: "POST", body: JSON.stringify({ currentPassword: document.getElementById("current-password").value, newPassword: document.getElementById("new-password").value, confirmPassword: document.getElementById("confirm-password").value }) });
      event.target.reset();
      result.textContent = t("updatePassword");
      result.className = "form-result success";
    } catch (error) {
      result.textContent = error.message;
      result.className = "form-result";
    }
  });
}

function setupCleanSectionNavigation() {
  const sectionLinks = [...document.querySelectorAll('a[href^="/"]')].filter((link) => {
    const path = link.getAttribute("href").replace(/^\/+|\/+$/g, "");
    return path && document.getElementById(path);
  });

  const scrollToPath = (path, behavior = "smooth") => {
    const sectionId = path.replace(/^\/+|\/+$/g, "") || "home";
    const section = document.getElementById(sectionId);
    if (!section) return false;
    section.scrollIntoView({ behavior, block: "start" });
    return true;
  };

  sectionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const path = link.getAttribute("href");
      if (!scrollToPath(path)) return;
      event.preventDefault();
      window.history.pushState({}, "", path);
      document.getElementById("mobile-menu")?.classList.add("hidden");
      document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("popstate", () => scrollToPath(window.location.pathname));

  const currentPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (currentPath && currentPath !== "index.html") {
    window.setTimeout(() => scrollToPath(currentPath, "auto"), 0);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => setCulture(button.dataset.language)));
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
  setupLogout();
  setupLogin();
  setupAdmin();
  setupPasswordChange();
  setupCleanSectionNavigation();
});
