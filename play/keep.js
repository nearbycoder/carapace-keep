var fv=Object.defineProperty;var pv=(s,e)=>{for(var t in e)fv(s,t,{get:e[t],enumerable:!0})};var Cr={Unit:{size:19,fields:{serial:{index:0,count:1,stride:1,type:"i32"},kind:{index:1,count:1,stride:1,type:"i32"},hp:{index:2,count:1,stride:1,type:"i32"},life:{index:3,count:1,stride:1,type:"i32"},a:{index:4,count:1,stride:1,type:"i32"},r:{index:5,count:1,stride:1,type:"i32"},speed:{index:6,count:1,stride:1,type:"i32"},drift:{index:7,count:1,stride:1,type:"i32"},age:{index:8,count:1,stride:1,type:"i32"},clock:{index:9,count:1,stride:1,type:"i32"},burn:{index:10,count:1,stride:1,type:"i32"},wet:{index:11,count:1,stride:1,type:"i32"},stun:{index:12,count:1,stride:1,type:"i32"},slow:{index:13,count:1,stride:1,type:"i32"},hit:{index:14,count:1,stride:1,type:"i32"},mark:{index:15,count:1,stride:1,type:"i32"},shell:{index:16,count:1,stride:1,type:"i32"},side:{index:17,count:1,stride:1,type:"i32"},lunge:{index:18,count:1,stride:1,type:"i32"}}},Gun:{size:6,fields:{kind:{index:0,count:1,stride:1,type:"i32"},delay:{index:1,count:1,stride:1,type:"i32"},shot:{index:2,count:1,stride:1,type:"i32"},dir:{index:3,count:1,stride:1,type:"i32"},streak:{index:4,count:1,stride:1,type:"i32"},target:{index:5,count:1,stride:1,type:"i32"}}},Signal:{size:7,fields:{kind:{index:0,count:1,stride:1,type:"i32"},a:{index:1,count:1,stride:1,type:"i32"},r:{index:2,count:1,stride:1,type:"i32"},age:{index:3,count:1,stride:1,type:"i32"},fill:{index:4,count:1,stride:1,type:"i32"},value:{index:5,count:1,stride:1,type:"i32"},serial:{index:6,count:1,stride:1,type:"i32"}}},Event:{size:7,fields:{kind:{index:0,count:1,stride:1,type:"i32"},a:{index:1,count:1,stride:1,type:"i32"},r:{index:2,count:1,stride:1,type:"i32"},b:{index:3,count:1,stride:1,type:"i32"},s:{index:4,count:1,stride:1,type:"i32"},power:{index:5,count:1,stride:1,type:"i32"},detail:{index:6,count:1,stride:1,type:"i32"}}},World:{size:4117,fields:{version:{index:0,count:1,stride:1,type:"i32"},seed:{index:1,count:1,stride:1,type:"i32"},rng:{index:2,count:1,stride:1,type:"i32"},phase:{index:3,count:1,stride:1,type:"i32"},mode:{index:4,count:1,stride:1,type:"i32"},leg:{index:5,count:1,stride:1,type:"i32"},biome:{index:6,count:1,stride:1,type:"i32"},track:{index:7,count:1,stride:1,type:"i32"},left:{index:8,count:1,stride:1,type:"i32"},right:{index:9,count:1,stride:1,type:"i32"},boon:{index:10,count:1,stride:1,type:"i32"},aspect:{index:11,count:1,stride:1,type:"i32"},molts:{index:12,count:1,stride:1,type:"i32"},route_seed:{index:13,count:1,stride:1,type:"i32"},variant:{index:14,count:1,stride:1,type:"i32"},total:{index:15,count:1,stride:1,type:"i32"},tick:{index:16,count:1,stride:1,type:"i32"},wave:{index:17,count:1,stride:1,type:"i32"},waves:{index:18,count:1,stride:1,type:"i32"},until:{index:19,count:1,stride:1,type:"i32"},wave_time:{index:20,count:1,stride:1,type:"i32"},next_pack:{index:21,count:1,stride:1,type:"i32"},packs:{index:22,count:1,stride:1,type:"i32"},heading:{index:23,count:1,stride:1,type:"i32"},boss:{index:24,count:1,stride:1,type:"i32"},boss_type:{index:25,count:1,stride:1,type:"i32"},boss_done:{index:26,count:1,stride:1,type:"i32"},escort:{index:27,count:1,stride:1,type:"i32"},launched:{index:28,count:1,stride:1,type:"i32"},saved:{index:29,count:1,stride:1,type:"i32"},need:{index:30,count:1,stride:1,type:"i32"},missed:{index:31,count:1,stride:1,type:"i32"},rescues:{index:32,count:1,stride:1,type:"i32"},next_flare:{index:33,count:1,stride:1,type:"i32"},guard:{index:34,count:1,stride:1,type:"i32"},hp:{index:35,count:1,stride:1,type:"i32"},shield:{index:36,count:1,stride:1,type:"i32"},heat:{index:37,count:1,stride:1,type:"i32"},jam:{index:38,count:1,stride:1,type:"i32"},vent:{index:39,count:1,stride:1,type:"i32"},wings:{index:40,count:1,stride:1,type:"i32"},pulse:{index:41,count:1,stride:1,type:"i32"},recall:{index:42,count:1,stride:1,type:"i32"},flare:{index:43,count:1,stride:1,type:"i32"},hurt:{index:44,count:1,stride:1,type:"i32"},grace:{index:45,count:1,stride:1,type:"i32"},revives:{index:46,count:1,stride:1,type:"i32"},retries:{index:47,count:1,stride:1,type:"i32"},bearing:{index:48,count:1,stride:1,type:"i32"},aim:{index:49,count:1,stride:1,type:"i32"},pilot:{index:50,count:1,stride:1,type:"i32"},manual:{index:51,count:1,stride:1,type:"i32"},spin:{index:52,count:1,stride:1,type:"i32"},swept:{index:53,count:1,stride:1,type:"i32"},surge:{index:54,count:1,stride:1,type:"i32"},storm_lock:{index:55,count:1,stride:1,type:"i32"},warning:{index:56,count:1,stride:1,type:"i32"},gust:{index:57,count:1,stride:1,type:"i32"},squall:{index:58,count:1,stride:1,type:"i32"},blocked:{index:59,count:1,stride:1,type:"i32"},parries:{index:60,count:1,stride:1,type:"i32"},charge:{index:61,count:1,stride:1,type:"i32"},brass:{index:62,count:1,stride:1,type:"i32"},spent:{index:63,count:1,stride:1,type:"i32"},earned:{index:64,count:1,stride:1,type:"i32"},income:{index:65,count:1,stride:1,type:"i32"},kills:{index:66,count:1,stride:1,type:"i32"},run_kills:{index:67,count:1,stride:1,type:"i32"},hits:{index:68,count:1,stride:1,type:"i32"},shots:{index:69,count:1,stride:1,type:"i32"},rebounds:{index:70,count:1,stride:1,type:"i32"},chain:{index:71,count:1,stride:1,type:"i32"},combo:{index:72,count:1,stride:1,type:"i32"},best:{index:73,count:1,stride:1,type:"i32"},cells:{index:74,count:1,stride:1,type:"i32"},blooms:{index:75,count:1,stride:1,type:"i32"},drones:{index:76,count:1,stride:1,type:"i32"},mine:{index:77,count:1,stride:1,type:"i32"},line:{index:78,count:1,stride:1,type:"i32"},serial:{index:79,count:1,stride:1,type:"i32"},event_id:{index:80,count:1,stride:1,type:"i32"},last_buy:{index:81,count:1,stride:1,type:"i32"},contract:{index:82,count:1,stride:1,type:"i32"},work:{index:83,count:1,stride:1,type:"i32"},medals:{index:84,count:5,stride:1,type:"i32"},watch:{index:89,count:1,stride:1,type:"i32"},vigil:{index:90,count:1,stride:1,type:"i32"},lacquer:{index:91,count:1,stride:1,type:"i32"},watches:{index:92,count:3,stride:1,type:"i32"},beacon:{index:95,count:1,stride:1,type:"i32"},chase:{index:96,count:1,stride:1,type:"i32"},lit:{index:97,count:1,stride:1,type:"i32"},stars:{index:98,count:1,stride:1,type:"i32"},history:{index:99,count:3,stride:1,type:"i32"},tech:{index:102,count:99,stride:1,type:"i32"},guns:{index:201,count:8,stride:6,type:"Gun"},signals:{index:249,count:36,stride:7,type:"Signal"},units:{index:501,count:96,stride:19,type:"Unit"},events:{index:2325,count:256,stride:7,type:"Event"}}}},Hc=[{name:"Foundry",label:"Brass guns & ricochets",icon:"cannon"},{name:"Automata",label:"Aim & salvage",icon:"helm"},{name:"Bastion",label:"Armor & retaliation",icon:"shield"},{name:"Pinion",label:"Speed & heat",icon:"wing"},{name:"Alembic",label:"Fire & sap reactions",icon:"flask"},{name:"Mirrors",label:"Light & piercing",icon:"ray"},{name:"Anchors",label:"Chains & crowd control",icon:"mine"},{name:"Garden",label:"Healing & living weapons",icon:"leaf"},{name:"Convoy",label:"Friends & support",icon:"flag"}],vn=[{id:0,key:"TWIN",name:"Twin Trunnion",description:"Open a second socket with a brass cannon opposite the first.",icon:"socket",branch:0},{id:1,key:"SKIP",name:"Skipping Stone",description:"Cannon balls ricochet to one extra target.",icon:"rebound",branch:0},{id:2,key:"BORE",name:"Rifled Bronze",description:"Add 6 damage to every brass cannon hit.",icon:"cannon",branch:0},{id:3,key:"LONG",name:"Long Carom",description:"Shots can bounce 230 paces farther.",icon:"rebound",branch:0},{id:4,key:"GRAPE",name:"Grape Cluster",description:"Each fourth cannon volley fires a second, full-power shot.",icon:"volley",branch:0},{id:5,key:"RETAIN",name:"Perfect Circle",description:"Bounces keep 100% of damage instead of 70%.",icon:"rebound",branch:0},{id:6,key:"BREACH",name:"Gate Cracker",description:"Cannons strip plating on impact and deal 40% more to giants.",icon:"crack",branch:0},{id:7,key:"SPLINTER",name:"Stinging Shards",description:"The last bounce sprays nearby targets for half damage.",icon:"burst",branch:0},{id:8,key:"DRUM",name:"Drum Loader",description:"Brass cannons reload 5 ticks sooner.",icon:"speed",branch:0},{id:9,key:"FINALE",name:"Brass Orchestra",description:"Every sixth cannon volley jumps twice more and ignites its targets.",icon:"flame",branch:0},{id:10,key:"HELM",name:"Clockwork Helm",description:"Track threats automatically. Manual turns take priority for two seconds.",icon:"helm",branch:1},{id:11,key:"RAKE",name:"Brass Rake",description:"Sweep up all loose salvage, even outside firing arcs.",icon:"magnet",branch:1},{id:12,key:"SPOT",name:"Glass Lookout",description:"Widen every firing half-angle by 9°.",icon:"sight",branch:1},{id:13,key:"MELT",name:"Pocket Smelter",description:"Every fourth kill drops 2 additional brass.",icon:"coin",branch:1},{id:14,key:"VALVE",name:"Relief Valve",description:"Automatically vent at 85% heat when ready.",icon:"wing",branch:1},{id:15,key:"NET",name:"Lantern Net",description:"Auto-rescue stragglers after 5 seconds. Heavy caravans need half the aim time.",icon:"rope",branch:1},{id:16,key:"ADAPT",name:"Threat Ledger",description:"Helm gives priority to exposed joints and ranged attackers.",icon:"sight",branch:1},{id:17,key:"SALARY",name:"Night Shift",description:"Double capped offline earnings and gain 3 brass every 15 seconds in combat.",icon:"coin",branch:1},{id:18,key:"WATCH",name:"Bell Keeper",description:"Trigger a ready pulse automatically if three threats close in.",icon:"burst",branch:1},{id:19,key:"REDLINE",name:"Second Watch",description:"Automated helm turns at full speed and gains the manual aiming bonus.",icon:"helm",branch:1},{id:20,key:"PLATE",name:"Cobalt Plates",description:"Add 42 maximum shell and reinforce the new plates immediately.",icon:"shield",branch:2},{id:21,key:"MAIL",name:"Woven Mail",description:"Reduce each incoming hit by 2, to a minimum of 1.",icon:"shield",branch:2},{id:22,key:"SPIKE",name:"Acacia Spines",description:"A close attacker takes 24 damage each time it strikes.",icon:"spike",branch:2},{id:23,key:"WARD",name:"Ward Drum",description:"Start each crossing with a 32-point barrier. Gain it now.",icon:"ward",branch:2},{id:24,key:"STOMP",name:"Thunder Step",description:"A heavy footfall hits and stuns nearby ground threats every 7 seconds.",icon:"stomp",branch:2},{id:25,key:"DOME",name:"Dawn Dome",description:"Each new wave replenishes 24 barrier, up to 90.",icon:"ward",branch:2},{id:26,key:"ECHO",name:"Echo Plates",description:"Any hit to the shell charges the pulse 1 second faster.",icon:"burst",branch:2},{id:27,key:"VAULT",name:"Gatehouse",description:"Open another socket and fit it with a brass cannon.",icon:"socket",branch:2},{id:28,key:"RAM",name:"Horn Butler",description:"Charge straight ahead with each pulse, doubling damage in front of Pip.",icon:"horn",branch:2},{id:29,key:"LAST",name:"Last Lantern",description:"Once per crossing, survive a lethal blow with half a shell and invulnerability.",icon:"lantern",branch:2},{id:30,key:"GEAR",name:"Saffron Ratchet",description:"Turn the ring 2° faster per tick.",icon:"speed",branch:3},{id:31,key:"FLUE",name:"High Chimneys",description:"Gain 30 heat capacity.",icon:"heat",branch:3},{id:32,key:"GYRO",name:"Flywheel",description:"Spin 90° to supercharge all guns for 2 seconds, +30% damage.",icon:"spin",branch:3},{id:33,key:"DEW",name:"Dew Collector",description:"Passive cooling sheds 5 more heat per second.",icon:"wing",branch:3},{id:34,key:"WHIP",name:"Rim Whip",description:"Each quarter turn also sweeps nearby threats for 12 damage.",icon:"spin",branch:3},{id:35,key:"GUST",name:"Downburst",description:"Venting flings nearby threats back 210 paces and briefly stuns them.",icon:"burst",branch:3},{id:36,key:"RESET",name:"Fast Escapement",description:"A half turn trims 8 ticks from all current reloads.",icon:"speed",branch:3},{id:37,key:"PLUME",name:"Blue Plume",description:"Vent 3 seconds sooner and gain 7 barrier on each use.",icon:"wing",branch:3},{id:38,key:"WIND",name:"Slipstream",description:"While wings are open, guns reload twice as fast.",icon:"speed",branch:3},{id:39,key:"STORM",name:"Copper Cyclone",description:"A full turn discharges a free pulse, at most once every 5.5 seconds.",icon:"spin",branch:3},{id:40,key:"FLASK",name:"Sap Mortar",description:"Fit a new socket with a mortar. Sticky splashes slow targets and prime a reaction.",icon:"flask",branch:4},{id:41,key:"FIRE",name:"Cinder Caps",description:"Every third cannon volley sets targets alight for 3 seconds.",icon:"flame",branch:4},{id:42,key:"SYRUP",name:"Amber Rain",description:"Increase mortar splash radius from 245 to 370 paces.",icon:"splash",branch:4},{id:43,key:"CHAR",name:"Pitch Black",description:"Burning targets take 6 damage per second instead of 3.",icon:"flame",branch:4},{id:44,key:"GLUE",name:"Root Sugar",description:"Mortar splashes stun for half a second on top of slowing.",icon:"root",branch:4},{id:45,key:"FLASH",name:"Flash Boil",description:"Fire plus sap erupts for 56 damage instead of 28.",icon:"burst",branch:4},{id:46,key:"HAZE",name:"Perfume Still",description:"A mortar splash strips enemy plating.",icon:"crack",branch:4},{id:47,key:"FUSE",name:"Salt Wick",description:"Fire plus sap also scorches everyone within 275 paces.",icon:"flame",branch:4},{id:48,key:"OIL",name:"Resin Veil",description:"Venting coats all enemies within 850 paces in sticky sap.",icon:"splash",branch:4},{id:49,key:"SUN",name:"Bottled Sun",description:"Pulse ignites every enemy it hits, triggering sap reactions.",icon:"sun",branch:4},{id:50,key:"LANCE",name:"Mirror Lance",description:"Fit a new socket with a beam that hits every target along a narrow line.",icon:"ray",branch:5},{id:51,key:"WIDE",name:"Fan of Light",description:"Double the beam half-width from 8° to 16°.",icon:"sight",branch:5},{id:52,key:"FOCUS",name:"Glass Kiln",description:"Add 10 damage to mirror beams.",icon:"ray",branch:5},{id:53,key:"BACK",name:"Rear Prism",description:"Each lance projects a second beam in the opposite direction.",icon:"prism",branch:5},{id:54,key:"SCALD",name:"Hot Glass",description:"Mirror light ignites enemies. Combine with sap.",icon:"flame",branch:5},{id:55,key:"CUT",name:"Lens Cutter",description:"Mirror beams cut straight through armor and giant wards.",icon:"crack",branch:5},{id:56,key:"GLEAM",name:"Dew Lens",description:"A beam hitting sap refunds 5 heat per soaked target.",icon:"wing",branch:5},{id:57,key:"SCAN",name:"Sweep Array",description:"Each quarter turn fires a free beam along the main sight.",icon:"spin",branch:5},{id:58,key:"POLISH",name:"Diamond Polish",description:"A beam leaving three or more hit marks grants 5 barrier.",icon:"ward",branch:5},{id:59,key:"ZENITH",name:"Double Noon",description:"Two additional beams fire at right angles to each lance.",icon:"sun",branch:5},{id:60,key:"CHAIN",name:"Anchor Mine",description:"Drag a spiked mine at 510 paces along the main sight. It strikes every half second.",icon:"mine",branch:6},{id:61,key:"BARB",name:"Fishhooks",description:"Mine hits snare for 2 seconds.",icon:"rope",branch:6},{id:62,key:"IRON",name:"Iron Heart",description:"Increase mine impact from 20 to 36.",icon:"mine",branch:6},{id:63,key:"TETHER",name:"Long Leash",description:"Drag mines in and out between 375 and 755 paces.",icon:"rope",branch:6},{id:64,key:"REEF",name:"Black Reef",description:"Mines also strike airborne targets and ranged attackers.",icon:"spike",branch:6},{id:65,key:"PAIR",name:"Counterweight",description:"Tow a second anchor opposite the first.",icon:"mine",branch:6},{id:66,key:"WIRE",name:"Live Wire",description:"Mine chains strike enemies between anchor and shell.",icon:"ray",branch:6},{id:67,key:"REEL",name:"Winch Brake",description:"A mine contact removes 3 ticks of vent cooldown.",icon:"speed",branch:6},{id:68,key:"CHARGE",name:"Fire Pots",description:"Mines set their victims ablaze.",icon:"flame",branch:6},{id:69,key:"QUAKE",name:"Fault Line",description:"Vent to detonate a full ring at anchor range for 80 damage.",icon:"burst",branch:6},{id:70,key:"BUD",name:"Repair Garden",description:"Sprout a garden that restores 4 shell every 6 seconds.",icon:"leaf",branch:7},{id:71,key:"SAP",name:"Honey Gourd",description:"Venting restores 7 shell.",icon:"drop",branch:7},{id:72,key:"HIVE",name:"Wasp Nursery",description:"Open a socket with a hive. Wasps seek threats in every direction.",icon:"bee",branch:7},{id:73,key:"DRINK",name:"Sweetroot",description:"Every 8 kills restore 5 shell.",icon:"leaf",branch:7},{id:74,key:"STING",name:"Blue Stinger",description:"Wasps mark targets to take 35% more damage for 3 seconds.",icon:"sight",branch:7},{id:75,key:"NECTAR",name:"Night Bloom",description:"Garden heals 4 more per cycle below half shell.",icon:"leaf",branch:7},{id:76,key:"BROOD",name:"Queen Cell",description:"Each hive launches two independent seekers.",icon:"bee",branch:7},{id:77,key:"MOSS",name:"Living Wall",description:"Excess garden healing becomes barrier, up to 90.",icon:"ward",branch:7},{id:78,key:"POLLEN",name:"Gold Pollen",description:"Wasps dust their targets with reactive sap.",icon:"splash",branch:7},{id:79,key:"CANOPY",name:"Hanging Orchard",description:"Triple garden ticks while wings are spread and grow 60 maximum shell.",icon:"leaf",branch:7},{id:80,key:"HOOK",name:"Silk Cable",description:"Cast the rescue line 3 seconds sooner and double directional pickup speed.",icon:"rope",branch:8},{id:81,key:"TRADE",name:"Spice Exchange",description:"Earn 8 additional brass per rescue.",icon:"coin",branch:8},{id:82,key:"ARROW",name:"Sand Skiff",description:"A companion skiff fires at the nearest enemy every 2 seconds.",icon:"skiff",branch:8},{id:83,key:"TENT",name:"Field Surgery",description:"Rescue crews patch 12 shell on arrival.",icon:"drop",branch:8},{id:84,key:"HORN",name:"War Horn",description:"Pulse cooldown falls from 15 to 11 seconds.",icon:"horn",branch:8},{id:85,key:"BANK",name:"Waystation Bank",description:"At each well, collect 12 brass plus 7 per outpost.",icon:"coin",branch:8},{id:86,key:"RALLY",name:"Rally Signal",description:"A rescue instantly readies all mounted weapons.",icon:"flag",branch:8},{id:87,key:"GUIDE",name:"Map of Stars",description:"Keep a signal alive 5 seconds longer and earn 12 brass at every wave start.",icon:"lantern",branch:8},{id:88,key:"PARADE",name:"Royal Escort",description:"A second skiff joins the first and attacks from the other flank.",icon:"skiff",branch:8},{id:89,key:"LIGHT",name:"Beacon Chain",description:"Every rescue releases a free pulse and grants 12 barrier.",icon:"lantern",branch:8},{id:90,key:"T_POWER",name:"Tempered Barrels",description:"+2 base volley damage per rank.",icon:"cannon",branch:0},{id:91,key:"T_YIELD",name:"Assay Office",description:"+5% end-of-crossing bounty per rank.",icon:"coin",branch:1},{id:92,key:"T_SHELL",name:"Deep Carapace",description:"+12 maximum shell per rank.",icon:"shield",branch:2},{id:93,key:"T_HEAT",name:"Bellows",description:"+6 heat capacity per rank.",icon:"wing",branch:3},{id:94,key:"T_MIX",name:"Strong Spirits",description:"+4 mortar and reaction damage per rank.",icon:"flask",branch:4},{id:95,key:"T_GLASS",name:"Crystal Facets",description:"+4 lance damage per rank.",icon:"ray",branch:5},{id:96,key:"T_CHAIN",name:"Dense Links",description:"+4 anchor damage per rank.",icon:"mine",branch:6},{id:97,key:"T_WASP",name:"Bee Bread",description:"+3 damage per wasp per rank.",icon:"bee",branch:7},{id:98,key:"T_PULSE",name:"Deep Drums",description:"+5 pulse damage per rank.",icon:"burst",branch:8}];function Xm(s,e,t=0){let n={};for(let[i,r]of Object.entries(Cr[e].fields)){let a=t+r.index;r.count===1?Object.defineProperty(n,i,{enumerable:!0,get:()=>s[a]}):r.type==="i32"?n[i]=s.subarray(a,a+r.count):n[i]=Array.from({length:r.count},(o,l)=>Xm(s,r.type,a+r.stride*l))}return n}var us=class{constructor(e,t=173902,n=0){this.module=e;let i=new WebAssembly.Instance(e,{}).exports;i.__wasm_call_ctors?.(),this.e=i;let r=i.game_size();if(r!==Cr.World.size*4)throw Error("Mismatched simulator and interface");if(this.p=i.blood_alloc(r,16)>>>0,!this.p)throw Error("Could not allocate world");this.data=new Int32Array(i.memory.buffer,this.p,r/4),this.w=Xm(this.data,"World"),this.init(t,n)}init(e,t){this.data.fill(0),this.e.game_init(this.p,e,t),this.read=0}stat(e){return this.e.game_stat(this.p,e)}preview(e,t){return this.e.game_preview(this.p,e,t)}price(e){return this.e.game_price(this.p,e)}status(e){return this.e.game_status(this.p,e)}parent(e){return this.e.game_parent(e)}gate(e){return this.e.game_gate(e)}buy(e){return!!this.e.game_buy(this.p,e)}training(e,t=30,n=!1){let i=this.e.game_training(this.p,e,t,Number(n));return{count:i%32,cost:Math.floor(i/32)}}mount(e,t){return!!this.e.game_mount(this.p,e,t)}refund(){return this.e.game_refund(this.p)}aspect(e){return!!this.e.game_aspect(this.p,e)}choose(e){return!!this.e.game_choose(this.p,e)}action(e,t=0){return!!this.e.game_action(this.p,e,t)}step(e=0){return this.e.game_step(this.p,e)}offline(e){return this.e.game_offline(this.p,Math.min(14400,Math.max(0,e)))}valid(){return!!this.e.game_valid(this.p)}drain(e){let t=this.w.event_id,n=Math.min(256,(t-this.read+1073741824)%1073741824);for(let i=n;i>0;i--)e(this.w.events[(t-i+256)%256]);this.read=t}snapshot(){return Array.from(this.data.subarray(0,Cr.World.fields.events.index))}restore(e){if(!Array.isArray(e)||e.length!==Cr.World.fields.events.index)return!1;let t=Cr.World.fields;for(let r=0;r<e.length;r++){let a=e[r];if(!Number.isInteger(a)||a<-1e6||a>2147483647)return!1;if(!(r===t.seed.index||r===t.rng.index||r===t.route_seed.index||r===t.total.index)&&(r<t.guns.index&&r!==t.spin.index&&r!==t.last_buy.index&&a<0||a>11e8||r>=t.guns.index&&(a<-2||a>1e8)))return!1}let n=this.data.slice();this.data.fill(0),this.data.set(e);let i=!1;try{i=this.valid()}catch{}return i?(this.read=this.w.event_id,!0):(this.data.set(n),!1)}};var De={};pv(De,{ACESFilmicToneMapping:()=>td,AddEquation:()=>Ns,AddOperation:()=>yp,AdditiveAnimationBlendMode:()=>dd,AdditiveBlending:()=>$u,AgXToneMapping:()=>id,AlphaFormat:()=>hd,AlwaysCompare:()=>md,AlwaysDepth:()=>Ao,AlwaysStencilFunc:()=>Ep,AmbientLight:()=>Rl,AnimationAction:()=>Bl,AnimationClip:()=>Is,AnimationLoader:()=>su,AnimationMixer:()=>xu,AnimationObjectGroup:()=>gu,AnimationUtils:()=>iu,ArcCurve:()=>Jo,ArrayCamera:()=>Ul,ArrowHelper:()=>Bu,AttachedBindMode:()=>kh,Audio:()=>Ol,AudioAnalyser:()=>mu,AudioContext:()=>La,AudioListener:()=>fu,AudioLoader:()=>uu,AxesHelper:()=>zu,BackSide:()=>Sn,BasicDepthPacking:()=>Tp,BasicShadowMap:()=>p0,BatchedMesh:()=>Vo,BezierInterpolant:()=>Ml,Bone:()=>ha,BooleanKeyframeTrack:()=>Ui,Box2:()=>zl,Box3:()=>Qt,Box3Helper:()=>Ou,BoxGeometry:()=>Ni,BoxHelper:()=>Fu,BufferAttribute:()=>wt,BufferGeometry:()=>et,BufferGeometryLoader:()=>Nl,ByteType:()=>ad,Cache:()=>vi,Camera:()=>mr,CameraHelper:()=>Uu,CanvasTexture:()=>fa,CapsuleGeometry:()=>qo,CatmullRomCurve3:()=>cr,CineonToneMapping:()=>ed,CircleGeometry:()=>$o,ClampToEdgeWrapping:()=>Rn,Clock:()=>Su,Color:()=>we,ColorKeyframeTrack:()=>Ea,ColorManagement:()=>ht,Compatibility:()=>nx,CompressedArrayTexture:()=>Qh,CompressedCubeTexture:()=>eu,CompressedTexture:()=>or,CompressedTextureLoader:()=>ru,ConeGeometry:()=>ga,ConstantAlphaFactor:()=>xp,ConstantColorFactor:()=>mp,Controls:()=>Vu,CubeCamera:()=>xr,CubeDepthTexture:()=>pa,CubeReflectionMapping:()=>ai,CubeRefractionMapping:()=>Oi,CubeTexture:()=>ws,CubeTextureLoader:()=>au,CubicBezierCurve:()=>xa,CubicBezierCurve3:()=>Ko,CubicInterpolant:()=>yl,CullFaceBack:()=>qu,CullFaceFront:()=>Qf,CullFaceFrontBack:()=>f0,CullFaceNone:()=>jf,Curve:()=>On,CurvePath:()=>Qo,CustomBlending:()=>tp,CustomToneMapping:()=>nd,CylinderGeometry:()=>Ts,Cylindrical:()=>Tu,Data3DTexture:()=>ir,DataArrayTexture:()=>nr,DataTexture:()=>un,DataTextureLoader:()=>ou,DataUtils:()=>Hu,DecrementStencilOp:()=>D0,DecrementWrapStencilOp:()=>U0,DefaultLoadingManager:()=>zp,DepthFormat:()=>_i,DepthStencilFormat:()=>Si,DepthTexture:()=>Di,DetachedBindMode:()=>bp,DirectionalLight:()=>El,DirectionalLightHelper:()=>Nu,DiscreteInterpolant:()=>bl,DodecahedronGeometry:()=>Yo,DoubleSide:()=>$n,DstAlphaFactor:()=>hp,DstColorFactor:()=>dp,DynamicCopyUsage:()=>J0,DynamicDrawUsage:()=>W0,DynamicReadUsage:()=>$0,EdgesGeometry:()=>Zo,EllipseCurve:()=>lr,EqualCompare:()=>Pp,EqualDepth:()=>Ro,EqualStencilFunc:()=>B0,EquirectangularReflectionMapping:()=>yr,EquirectangularRefractionMapping:()=>br,Euler:()=>Fn,EventDispatcher:()=>Un,ExternalTexture:()=>ma,ExtrudeGeometry:()=>il,FileLoader:()=>ri,Float16BufferAttribute:()=>Yh,Float32BufferAttribute:()=>Se,FloatType:()=>dn,Fog:()=>Uo,FogExp2:()=>No,FramebufferTexture:()=>jh,FrontSide:()=>is,Frustum:()=>Li,FrustumArray:()=>ua,GLBufferAttribute:()=>bu,GLSL1:()=>j0,GLSL3:()=>gd,GreaterCompare:()=>Ip,GreaterDepth:()=>Po,GreaterEqualCompare:()=>pd,GreaterEqualDepth:()=>Co,GreaterEqualStencilFunc:()=>H0,GreaterStencilFunc:()=>G0,GridHelper:()=>Lu,Group:()=>xi,HTMLTexture:()=>tu,HalfFloatType:()=>li,HemisphereLight:()=>wl,HemisphereLightHelper:()=>Iu,IcosahedronGeometry:()=>sl,ImageBitmapLoader:()=>hu,ImageLoader:()=>Ls,ImageUtils:()=>Do,IncrementStencilOp:()=>L0,IncrementWrapStencilOp:()=>N0,InstancedBufferAttribute:()=>Qi,InstancedBufferGeometry:()=>Ll,InstancedInterleavedBuffer:()=>Dl,InstancedMesh:()=>Go,Int16BufferAttribute:()=>qh,Int32BufferAttribute:()=>$h,Int8BufferAttribute:()=>Hh,IntType:()=>Hl,InterleavedBuffer:()=>ar,InterleavedBufferAttribute:()=>Ss,Interpolant:()=>ns,InterpolateBezier:()=>Bh,InterpolateDiscrete:()=>ea,InterpolateLinear:()=>Lo,InterpolateSmooth:()=>yo,InterpolationSamplingMode:()=>tx,InterpolationSamplingType:()=>ex,InvertStencilOp:()=>F0,KeepStencilOp:()=>bo,KeyframeTrack:()=>Pn,LOD:()=>ko,LatheGeometry:()=>rl,Layers:()=>sr,LessCompare:()=>Cp,LessDepth:()=>Eo,LessEqualCompare:()=>fd,LessEqualDepth:()=>er,LessEqualStencilFunc:()=>z0,LessStencilFunc:()=>k0,Light:()=>bi,LightProbe:()=>Pl,LightShadow:()=>pr,Line:()=>yi,Line3:()=>Eu,LineBasicMaterial:()=>rn,LineCurve:()=>va,LineCurve3:()=>jo,LineDashedMaterial:()=>_l,LineLoop:()=>Ho,LineSegments:()=>qn,LinearFilter:()=>Ct,LinearInterpolant:()=>Aa,LinearMipMapLinearFilter:()=>_0,LinearMipMapNearestFilter:()=>v0,LinearMipmapLinearFilter:()=>oi,LinearMipmapNearestFilter:()=>rd,LinearSRGBColorSpace:()=>na,LinearToneMapping:()=>ju,LinearTransfer:()=>ia,Loader:()=>fn,LoaderUtils:()=>Ia,LoadingManager:()=>Ca,LoopOnce:()=>Mp,LoopPingPong:()=>wp,LoopRepeat:()=>Sp,MOUSE:()=>u0,Material:()=>Zt,MaterialBlending:()=>m0,MaterialLoader:()=>Il,MathUtils:()=>ux,Matrix2:()=>Au,Matrix3:()=>Ke,Matrix4:()=>Je,MaxEquation:()=>rp,Mesh:()=>Ut,MeshBasicMaterial:()=>ii,MeshDepthMaterial:()=>wa,MeshDistanceMaterial:()=>Ta,MeshLambertMaterial:()=>xl,MeshMatcapMaterial:()=>vl,MeshNormalMaterial:()=>gl,MeshPhongMaterial:()=>pl,MeshPhysicalMaterial:()=>fl,MeshStandardMaterial:()=>Ps,MeshToonMaterial:()=>ml,MinEquation:()=>sp,MirroredRepeatWrapping:()=>Qr,MixOperation:()=>_p,MultiplyBlending:()=>Zu,MultiplyOperation:()=>Na,NearestFilter:()=>Et,NearestMipMapLinearFilter:()=>x0,NearestMipMapNearestFilter:()=>g0,NearestMipmapLinearFilter:()=>Vl,NearestMipmapNearestFilter:()=>Ua,NeutralToneMapping:()=>sd,NeverCompare:()=>Rp,NeverDepth:()=>To,NeverStencilFunc:()=>O0,NoBlending:()=>Ds,NoColorSpace:()=>Bi,NoNormalPacking:()=>E0,NoToneMapping:()=>Mi,NormalAnimationBlendMode:()=>Tc,NormalBlending:()=>_r,NormalGAPacking:()=>C0,NormalRGPacking:()=>R0,NotEqualCompare:()=>Lp,NotEqualDepth:()=>Io,NotEqualStencilFunc:()=>V0,NumberKeyframeTrack:()=>dr,Object3D:()=>bt,ObjectLoader:()=>cu,ObjectSpaceNormalMap:()=>Ap,OctahedronGeometry:()=>Rs,OneFactor:()=>op,OneMinusConstantAlphaFactor:()=>vp,OneMinusConstantColorFactor:()=>gp,OneMinusDstAlphaFactor:()=>up,OneMinusDstColorFactor:()=>fp,OneMinusSrcAlphaFactor:()=>Ku,OneMinusSrcColorFactor:()=>cp,OrthographicCamera:()=>gr,PCFShadowMap:()=>Da,PCFSoftShadowMap:()=>ep,PMREMGenerator:()=>Pc,Path:()=>As,PerspectiveCamera:()=>jt,Plane:()=>ti,PlaneGeometry:()=>ts,PlaneHelper:()=>ku,PointLight:()=>Al,PointLightHelper:()=>Pu,Points:()=>Wo,PointsMaterial:()=>da,PolarGridHelper:()=>Du,PolyhedronGeometry:()=>es,PositionalAudio:()=>pu,PropertyBinding:()=>yt,PropertyMixer:()=>kl,QuadraticBezierCurve:()=>_a,QuadraticBezierCurve3:()=>ya,Quaternion:()=>Wt,QuaternionKeyframeTrack:()=>fr,QuaternionLinearInterpolant:()=>Sl,R11_EAC_Format:()=>nc,RED_GREEN_RGTC2_Format:()=>Va,RED_RGTC1_Format:()=>Mc,REVISION:()=>Kf,RG11_EAC_Format:()=>Ga,RGBADepthPacking:()=>w0,RGBAFormat:()=>Cn,RGBAIntegerFormat:()=>Yl,RGBA_ASTC_10x10_Format:()=>gc,RGBA_ASTC_10x5_Format:()=>fc,RGBA_ASTC_10x6_Format:()=>pc,RGBA_ASTC_10x8_Format:()=>mc,RGBA_ASTC_12x10_Format:()=>xc,RGBA_ASTC_12x12_Format:()=>vc,RGBA_ASTC_4x4_Format:()=>rc,RGBA_ASTC_5x4_Format:()=>ac,RGBA_ASTC_5x5_Format:()=>oc,RGBA_ASTC_6x5_Format:()=>lc,RGBA_ASTC_6x6_Format:()=>cc,RGBA_ASTC_8x5_Format:()=>hc,RGBA_ASTC_8x6_Format:()=>uc,RGBA_ASTC_8x8_Format:()=>dc,RGBA_BPTC_Format:()=>_c,RGBA_ETC2_EAC_Format:()=>tc,RGBA_PVRTC_2BPPV1_Format:()=>jl,RGBA_PVRTC_4BPPV1_Format:()=>Kl,RGBA_S3TC_DXT1_Format:()=>ka,RGBA_S3TC_DXT3_Format:()=>Ba,RGBA_S3TC_DXT5_Format:()=>za,RGBDepthPacking:()=>T0,RGBFormat:()=>ud,RGBIntegerFormat:()=>y0,RGB_BPTC_SIGNED_Format:()=>yc,RGB_BPTC_UNSIGNED_Format:()=>bc,RGB_ETC1_Format:()=>Ql,RGB_ETC2_Format:()=>ec,RGB_PVRTC_2BPPV1_Format:()=>Jl,RGB_PVRTC_4BPPV1_Format:()=>Zl,RGB_S3TC_DXT1_Format:()=>Oa,RGDepthPacking:()=>A0,RGFormat:()=>ss,RGIntegerFormat:()=>$l,RawShaderMaterial:()=>Sa,Ray:()=>ji,Raycaster:()=>Mu,RectAreaLight:()=>Cl,RedFormat:()=>ql,RedIntegerFormat:()=>Fa,ReinhardToneMapping:()=>Qu,RenderObjectRefreshType:()=>ix,RenderTarget:()=>aa,RenderTarget3D:()=>vu,RepeatWrapping:()=>_s,ReplaceStencilOp:()=>I0,ReverseSubtractEquation:()=>ip,RingGeometry:()=>al,SIGNED_R11_EAC_Format:()=>ic,SIGNED_RED_GREEN_RGTC2_Format:()=>wc,SIGNED_RED_RGTC1_Format:()=>Sc,SIGNED_RG11_EAC_Format:()=>sc,SRGBColorSpace:()=>cn,SRGBTransfer:()=>_t,Scene:()=>Fo,ShaderChunk:()=>st,ShaderLib:()=>wi,ShaderMaterial:()=>si,ShadowMaterial:()=>dl,Shape:()=>Es,ShapeGeometry:()=>ol,ShapePath:()=>Gu,ShapeUtils:()=>ni,ShortType:()=>od,Skeleton:()=>zo,SkeletonHelper:()=>Cu,SkinnedMesh:()=>Bo,Source:()=>zh,Sphere:()=>Yt,SphereGeometry:()=>Cs,Spherical:()=>wu,SphericalHarmonics3:()=>Pa,SplineCurve:()=>ba,SpotLight:()=>Tl,SpotLightHelper:()=>Ru,Sprite:()=>Oo,SpriteMaterial:()=>ca,SrcAlphaFactor:()=>Ju,SrcAlphaSaturateFactor:()=>pp,SrcColorFactor:()=>lp,StaticCopyUsage:()=>Z0,StaticDrawUsage:()=>Ac,StaticReadUsage:()=>q0,StereoCamera:()=>du,StreamCopyUsage:()=>K0,StreamDrawUsage:()=>X0,StreamReadUsage:()=>Y0,StringKeyframeTrack:()=>Fi,SubtractEquation:()=>np,SubtractiveBlending:()=>Yu,TOUCH:()=>d0,TangentSpaceNormalMap:()=>ki,TetrahedronGeometry:()=>ll,Texture:()=>Vt,TextureLoader:()=>lu,TextureSource:()=>Xn,TextureUtils:()=>Wu,Timer:()=>Fl,TimestampQuery:()=>Q0,TorusGeometry:()=>ur,TorusKnotGeometry:()=>cl,Triangle:()=>Ms,TriangleFanDrawMode:()=>S0,TriangleStripDrawMode:()=>M0,TrianglesDrawMode:()=>b0,TubeGeometry:()=>hl,UVMapping:()=>Gl,Uint16BufferAttribute:()=>oa,Uint32BufferAttribute:()=>la,Uint8BufferAttribute:()=>Wh,Uint8ClampedBufferAttribute:()=>Xh,Uniform:()=>_u,UniformsGroup:()=>yu,UniformsLib:()=>Me,UniformsUtils:()=>Bp,UnsignedByteType:()=>In,UnsignedInt101111Type:()=>cd,UnsignedInt248Type:()=>Us,UnsignedInt5999Type:()=>ld,UnsignedIntType:()=>Yn,UnsignedShort4444Type:()=>Wl,UnsignedShort5551Type:()=>Xl,UnsignedShortType:()=>Mr,VSMShadowMap:()=>vr,Vector2:()=>te,Vector3:()=>P,Vector4:()=>gt,VectorKeyframeTrack:()=>Ra,VideoFrameTexture:()=>Kh,VideoTexture:()=>Xo,WebGL3DRenderTarget:()=>Vh,WebGLArrayRenderTarget:()=>Gh,WebGLCoordinateSystem:()=>Nn,WebGLCubeRenderTarget:()=>Wa,WebGLRenderTarget:()=>Mn,WebGLRenderer:()=>rm,WebGLUtils:()=>Qx,WebGPUCoordinateSystem:()=>ys,WebXRController:()=>rr,WireframeGeometry:()=>ul,WrapAroundEnding:()=>ta,ZeroCurvatureEnding:()=>xs,ZeroFactor:()=>ap,ZeroSlopeEnding:()=>vs,ZeroStencilOp:()=>P0,createCanvasElement:()=>Dp,error:()=>Ne,getConsoleFunction:()=>ox,log:()=>ra,setConsoleFunction:()=>ax,warn:()=>xe,warnOnce:()=>hn});var Kf="188",u0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},d0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jf=0,qu=1,Qf=2,f0=3,p0=0,Da=1,ep=2,vr=3,is=0,Sn=1,$n=2,Ds=0,_r=1,$u=2,Yu=3,Zu=4,tp=5,m0=6,Ns=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,lp=202,cp=203,Ju=204,Ku=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=211,gp=212,xp=213,vp=214,To=0,Ao=1,Eo=2,er=3,Ro=4,Co=5,Po=6,Io=7,Na=0,_p=1,yp=2,Mi=0,ju=1,Qu=2,ed=3,td=4,nd=5,id=6,sd=7,kh="attached",bp="detached",Gl=300,ai=301,Oi=302,yr=303,br=304,_s=1e3,Rn=1001,Qr=1002,Et=1003,Ua=1004,g0=1004,Vl=1005,x0=1005,Ct=1006,rd=1007,v0=1007,oi=1008,_0=1008,In=1009,ad=1010,od=1011,Mr=1012,Hl=1013,Yn=1014,dn=1015,li=1016,Wl=1017,Xl=1018,Us=1020,ld=35902,cd=35899,hd=1021,ud=1022,Cn=1023,_i=1026,Si=1027,ql=1028,Fa=1029,ss=1030,$l=1031,y0=1032,Yl=1033,Oa=33776,ka=33777,Ba=33778,za=33779,Zl=35840,Jl=35841,Kl=35842,jl=35843,Ql=36196,ec=37492,tc=37496,nc=37488,ic=37489,Ga=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,vc=37821,_c=36492,yc=36494,bc=36495,Mc=36283,Sc=36284,Va=36285,wc=36286,Mp=2200,Sp=2201,wp=2202,ea=2300,Lo=2301,yo=2302,Bh=2303,xs=2400,vs=2401,ta=2402,Tc=2500,dd=2501,b0=0,M0=1,S0=2,Tp=3200,w0=3201,T0=3202,A0=3203,ki=0,Ap=1,Bi="",cn="srgb",na="srgb-linear",ia="linear",_t="srgb",E0="",R0="rg",C0="ga",P0=0,bo=7680,I0=7681,L0=7682,D0=7683,N0=34055,U0=34056,F0=5386,O0=512,k0=513,B0=514,z0=515,G0=516,V0=517,H0=518,Ep=519,Rp=512,Cp=513,Pp=514,fd=515,Ip=516,Lp=517,pd=518,md=519,Ac=35044,W0=35048,X0=35040,q0=35045,$0=35049,Y0=35041,Z0=35046,J0=35050,K0=35042,j0="100",gd="300 es",Nn=2e3,ys=2001,Q0={COMPUTE:"compute",RENDER:"render"},ex={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},tx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},nx={TEXTURE_COMPARE:"depthTextureCompare"},ix={NONE:0,SHARED:1,FULL:2};function mv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qm(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function $m(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var sx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sx.Float16Array=Float16Array);function Jr(s,e){return new sx[s](e)}function rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dp(){let s=sa("canvas");return s.style.display="block",s}var Ym={},bs=null;function ax(s){bs=s}function ox(){return bs}function ra(...s){let e="THREE."+s.shift();bs?bs("log",e,...s):console.log(e,...s)}function lx(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function xe(...s){s=lx(s);let e="THREE."+s.shift();if(bs)bs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ne(...s){s=lx(s);let e="THREE."+s.shift();if(bs)bs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function hn(...s){let e=s.join(" ");e in Ym||(Ym[e]=!0,xe(...s))}function cx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hx={[To]:To,[Eo]:Po,[Ro]:Ro,[er]:Co,[Ao]:Ao,[Po]:Eo,[Io]:Io,[Co]:er},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zm=1234567,Qs=Math.PI/180,tr=180/Math.PI;function ci(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function Np(s,e){return(s%e+e)%e}function gv(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function xv(s,e,t){return s!==e?(t-s)/(e-s):0}function Mo(s,e,t){return(1-t)*s+t*e}function vv(s,e,t,n){return Mo(s,e,1-Math.exp(-t*n))}function _v(s,e=1){return e-Math.abs(Np(s,e*2)-e)}function yv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function bv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Mv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Sv(s,e){return s+Math.random()*(e-s)}function wv(s){return s*(.5-Math.random())}function Tv(s){s!==void 0&&(Zm=s);let e=Zm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Av(s){return s*Qs}function Ev(s){return s*tr}function Rv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Cv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ec(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Pv(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=xd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Fp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=xd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ux={DEG2RAD:Qs,RAD2DEG:tr,generateUUID:ci,clamp:Ye,euclideanModulo:Np,mapLinear:gv,inverseLerp:xv,lerp:Mo,damp:vv,pingpong:_v,smoothstep:yv,smootherstep:bv,randInt:Mv,randFloat:Sv,randFloatSpread:wv,seededRandom:Tv,degToRad:Av,radToDeg:Ev,isPowerOfTwo:Rv,ceilPowerOfTwo:Cv,floorPowerOfTwo:Ec,setQuaternionFromProperEuler:Pv,normalize:Fp,denormalize:Up},Hp=class Hp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hp.prototype.isVector2=!0;var te=Hp,Wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(u!==g||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);x=Math.sin(x*v)/y,o=Math.sin(o*v)/y,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+g*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wp=class Wp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ef.copy(this).projectOnVector(e),this.sub(ef)}reflect(e){return this.sub(ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wp.prototype.isVector3=!0;var P=Wp,ef=new P,Jm=new Wt,Xp=class Xp{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],g=i[0],m=i[3],x=i[6],v=i[1],y=i[4],b=i[7],E=i[2],S=i[5],_=i[8];return r[0]=a*g+o*v+l*E,r[3]=a*m+o*y+l*S,r[6]=a*x+o*b+l*_,r[1]=c*g+h*v+u*E,r[4]=c*m+h*y+u*S,r[7]=c*x+h*b+u*_,r[2]=d*g+f*v+p*E,r[5]=d*m+f*y+p*S,r[8]=d*x+f*b+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tf.makeScale(e,t)),this}rotate(e){return hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tf.makeRotation(-e)),this}translate(e,t){return hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xp.prototype.isMatrix3=!0;var Ke=Xp,tf=new Ke,Km=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jm=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){let s={enabled:!0,workingColorSpace:na,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=jr(i.r),i.g=jr(i.g),i.b=jr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bi?ia:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[na]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:Km,fromXYZ:jm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Km,fromXYZ:jm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}var ht=Iv();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function jr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pr,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=sa("canvas")),Pr.width=e.width,Pr.height=e.height;let i=Pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lv=0,Xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(nf(i[a].image)):r.push(nf(i[a]))}else r=nf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function nf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Do.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var zh=class extends Xn{constructor(e=null){hn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},Dv=0,sf=new P,Vt=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Rn,i=Rn,r=Ct,a=oi,o=Cn,l=In,c=s.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=ci(),this.name="",this.source=new Xn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){xe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Gl;Vt.DEFAULT_ANISOTROPY=1;var qp=class qp{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(f+1)/2,E=(x+1)/2,S=(h+d)/4,_=(u+g)/4,w=(p+m)/4;return y>b&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=_/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=S/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=w/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qp.prototype.isVector4=!0;var gt=qp,aa=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xn(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Gh=class extends Mn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new nr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ir=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Vh=class extends Mn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ir(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Xu=class Xu{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,g,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;t[0]=d+g*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,g=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nv,e,Uv)}lookAt(e,t,n){let i=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ds.crossVectors(n,Hn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ds.crossVectors(n,Hn)),ds.normalize(),Wc.crossVectors(Hn,ds),i[0]=ds.x,i[4]=Wc.x,i[8]=Hn.x,i[1]=ds.y,i[5]=Wc.y,i[9]=Hn.y,i[2]=ds.z,i[6]=Wc.z,i[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],y=n[7],b=n[11],E=n[15],S=i[0],_=i[4],w=i[8],I=i[12],R=i[1],D=i[5],O=i[9],N=i[13],k=i[2],V=i[6],$=i[10],H=i[14],Q=i[3],X=i[7],ee=i[11],ue=i[15];return r[0]=a*S+o*R+l*k+c*Q,r[4]=a*_+o*D+l*V+c*X,r[8]=a*w+o*O+l*$+c*ee,r[12]=a*I+o*N+l*H+c*ue,r[1]=h*S+u*R+d*k+f*Q,r[5]=h*_+u*D+d*V+f*X,r[9]=h*w+u*O+d*$+f*ee,r[13]=h*I+u*N+d*H+f*ue,r[2]=p*S+g*R+m*k+x*Q,r[6]=p*_+g*D+m*V+x*X,r[10]=p*w+g*O+m*$+x*ee,r[14]=p*I+g*N+m*H+x*ue,r[3]=v*S+y*R+b*k+E*Q,r[7]=v*_+y*D+b*V+E*X,r[11]=v*w+y*O+b*$+E*ee,r[15]=v*I+y*N+b*H+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],g=e[7],m=e[11],x=e[15],v=l*f-c*d,y=o*f-c*u,b=o*d-l*u,E=a*f-c*h,S=a*d-l*h,_=a*u-o*h;return t*(g*v-m*y+x*b)-n*(p*v-m*E+x*S)+i*(p*y-g*E+x*_)-r*(p*b-g*S+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],g=e[13],m=e[14],x=e[15],v=t*o-n*a,y=t*l-i*a,b=t*c-r*a,E=n*l-i*o,S=n*c-r*o,_=i*c-r*l,w=h*g-u*p,I=h*m-d*p,R=h*x-f*p,D=u*m-d*g,O=u*x-f*g,N=d*x-f*m,k=v*N-y*O+b*D+E*R-S*I+_*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(o*N-l*O+c*D)*V,e[1]=(i*O-n*N-r*D)*V,e[2]=(g*_-m*S+x*E)*V,e[3]=(d*S-u*_-f*E)*V,e[4]=(l*R-a*N-c*I)*V,e[5]=(t*N-i*R+r*I)*V,e[6]=(m*b-p*_-x*y)*V,e[7]=(h*_-d*b+f*y)*V,e[8]=(a*O-o*R+c*w)*V,e[9]=(n*R-t*O-r*w)*V,e[10]=(p*S-g*b+x*v)*V,e[11]=(u*b-h*S-f*v)*V,e[12]=(o*I-a*D-l*w)*V,e[13]=(t*D-n*I+i*w)*V,e[14]=(g*y-p*E-m*v)*V,e[15]=(h*E-u*y+d*v)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,g=a*h,m=a*u,x=o*u,v=l*c,y=l*h,b=l*u,E=n.x,S=n.y,_=n.z;return i[0]=(1-(g+x))*E,i[1]=(f+b)*E,i[2]=(p-y)*E,i[3]=0,i[4]=(f-b)*S,i[5]=(1-(d+x))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+y)*_,i[9]=(m-v)*_,i[10]=(1-(d+g))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ir.set(i[0],i[1],i[2]).length(),o=Ir.set(i[4],i[5],i[6]).length(),l=Ir.set(i[8],i[9],i[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Nn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ys)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Nn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Nn)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===ys)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xu.prototype.isMatrix4=!0;var Je=Xu,Ir=new P,di=new Je,Nv=new P(0,0,0),Uv=new P(1,1,1),ds=new P,Wc=new P,Hn=new P,Qm=new Je,eg=new Wt,Fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eg.setFromEuler(this),this.setFromQuaternion(eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fv=0,tg=new P,Lr=new Wt,Wi=new Je,Xc=new P,ao=new P,Ov=new P,kv=new Wt,ng=new P(1,0,0),ig=new P(0,1,0),sg=new P(0,0,1),rg={type:"added"},Bv={type:"removed"},Dr={type:"childadded",child:null},rf={type:"childremoved",child:null},af=!0,of=!0,bt=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Fn,n=new Wt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ke}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=af,this.matrixWorldAutoUpdate=of,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(ng,e)}rotateY(e){return this.rotateOnAxis(ig,e)}rotateZ(e){return this.rotateOnAxis(sg,e)}translateOnAxis(e,t){return tg.copy(e).applyQuaternion(this.quaternion),this.position.add(tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ng,e)}translateY(e){return this.translateOnAxis(ig,e)}translateZ(e){return this.translateOnAxis(sg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xc.copy(e):Xc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ao,Xc,this.up):Wi.lookAt(Xc,ao,this.up),this.quaternion.setFromRotationMatrix(Wi),i&&(Wi.extractRotation(i.matrixWorld),Lr.setFromRotationMatrix(Wi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rg),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bv),rf.child=e,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rg),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,Ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),af}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),af=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),of}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),of=e}};bt.DEFAULT_UP=new P(0,1,0);var xi=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zv={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function lf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Np(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lf(a,r,e+1/3),this.g=lf(a,r,e),this.b=lf(a,r,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=dx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ht.workingToColorSpace(yn.copy(this),e),Math.round(Ye(yn.r*255,0,255))*65536+Math.round(Ye(yn.g*255,0,255))*256+Math.round(Ye(yn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(yn.copy(this),t);let n=yn.r,i=yn.g,r=yn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=cn){ht.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,i=yn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Vs),fi.s===0&&(fi.h=Vs.h),Vs.s===0&&(Vs.h=fi.h);let n=Mo(fi.h,Vs.h,t),i=Mo(fi.s,Vs.s,t),r=Mo(fi.l,Vs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new we;we.NAMES=dx;var No=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Uo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fo=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new P,Xi=new P,cf=new P,qi=new P,Nr=new P,Ur=new P,ag=new P,hf=new P,uf=new P,df=new P,ff=new gt,pf=new gt,mf=new gt,Ms=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pi.subVectors(e,t),i.cross(pi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){pi.subVectors(i,t),Xi.subVectors(n,t),cf.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(Xi),l=pi.dot(cf),c=Xi.dot(Xi),h=Xi.dot(cf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ff.setScalar(0),pf.setScalar(0),mf.setScalar(0),ff.fromBufferAttribute(e,t),pf.fromBufferAttribute(e,n),mf.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ff,r.x),a.addScaledVector(pf,r.y),a.addScaledVector(mf,r.z),a}static isFrontFacing(e,t,n,i){return pi.subVectors(n,t),Xi.subVectors(e,t),pi.cross(Xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),pi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Nr.subVectors(i,n),Ur.subVectors(r,n),hf.subVectors(e,n);let l=Nr.dot(hf),c=Ur.dot(hf);if(l<=0&&c<=0)return t.copy(n);uf.subVectors(e,i);let h=Nr.dot(uf),u=Ur.dot(uf);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Nr,a);df.subVectors(e,r);let f=Nr.dot(df),p=Ur.dot(df);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ur,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ag.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(ag,o);let x=1/(m+g+d);return a=g*x,o=d*x,t.copy(n).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qc.copy(n.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oo),$c.subVectors(this.max,oo),Fr.subVectors(e.a,oo),Or.subVectors(e.b,oo),kr.subVectors(e.c,oo),!gf(Gv,Fr,Or,kr,$c)))return!1;fs.subVectors(Or,Fr),ps.subVectors(kr,Or),Hs.subVectors(Fr,kr);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Hs.z,Hs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Hs.z,0,-Hs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Hs.y,Hs.x,0];return gf(t,Fr,Or,kr,$c)?(Yc.crossVectors(fs,ps),t=[Yc.x,Yc.y,Yc.z],gf(t,Fr,Or,kr,$c)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new P,new P,new P,new P,new P,new P,new P,new P],mi=new P,qc=new Qt,Fr=new P,Or=new P,kr=new P,fs=new P,ps=new P,Hs=new P,oo=new P,$c=new P,Yc=new P,Ws=new P,Gv=[1,0,0,0,1,0,0,0,1];function gf(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ws.fromArray(s,r);let o=i.x*Math.abs(Ws.x)+i.y*Math.abs(Ws.y)+i.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $t=new P,Zc=new te,Vv=0,wt=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?xd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.array)}},Hh=class extends wt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Wh=class extends wt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Xh=class extends wt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},qh=class extends wt{constructor(e,t,n){super(new Int16Array(e),t,n)}},oa=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},$h=class extends wt{constructor(e,t,n){super(new Int32Array(e),t,n)}},la=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Yh=class extends wt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(hn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Se=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hv=new Qt,lo=new P,xf=new P,Yt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(lo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(xf)),this.expandByPoint(lo.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wv=0,ei=new Je,vf=new bt,Br=new P,Wn=new Qt,co=new Qt,Ri=new P,Jc=new P,Kc=new P,et=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mv(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return vf.lookAt(e),vf.updateMatrix(),this.applyMatrix4(vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jc.addVectors(this.boundingBox.min,Wn.min),Kc.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Jc),this.boundingBox.expandByPoint(Kc)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?(Jc.addVectors(Wn.min,co.min),Kc.addVectors(Wn.max,co.max),Wn.expandByPoint(Jc),Wn.expandByPoint(Kc)):(Wn.expandByPoint(co.min),Wn.expandByPoint(co.max))}Wn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),Ri.add(Br)),i=Math.max(i,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let h=new P,u=new P,d=new P,f=new te,p=new te,g=new te,m=new P,x=new P;function v(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),g.sub(f);let O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(O),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(O),o[I].add(m),o[R].add(m),o[D].add(m),l[I].add(x),l[R].add(x),l[D].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,R=y.length;I<R;++I){let D=y[I],O=D.start,N=D.count;for(let k=O,V=Math.min(e.count,O+N);k<V;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new P,E=new P,S=new P,_=new P;function w(I){S.fromBufferAttribute(i,I),_.copy(S);let R=o[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),E.crossVectors(_,R);let O=E.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new wt(d,h,u)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function og(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var En=new P,Ss=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?xd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.data.array)}},_f=new P,Xv=new P,qv=new Ke,ti=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_f.subVectors(n,t).cross(Xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_f),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qv.getNormalMatrix(e),i=this.coplanarPoint(_f).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$v=0,Zt=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=_r,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Ku,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ca=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,ho=new P,Gr=new P,Vr=new P,Hr=new te,uo=new te,fx=new Je,jc=new P,fo=new P,Qc=new P,lg=new te,yf=new te,cg=new te,Oo=class extends bt{constructor(e=new ca){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ar(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new Ss(n,3,0,!1)),zr.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=zr,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),fx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;eh(jc.set(-.5,-.5,0),Vr,a,Gr,i,r),eh(fo.set(.5,-.5,0),Vr,a,Gr,i,r),eh(Qc.set(.5,.5,0),Vr,a,Gr,i,r),lg.set(0,0),yf.set(1,0),cg.set(1,1);let o=e.ray.intersectTriangle(jc,fo,Qc,!1,ho);if(o===null&&(eh(fo.set(-.5,.5,0),Vr,a,Gr,i,r),yf.set(0,1),o=e.ray.intersectTriangle(jc,Qc,fo,!1,ho),o===null))return;let l=e.ray.origin.distanceTo(ho);l<e.near||l>e.far||t.push({distance:l,point:ho.clone(),uv:Ms.getInterpolation(ho,jc,fo,Qc,lg,yf,cg,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function eh(s,e,t,n,i,r){Hr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(uo.x=r*Hr.x-i*Hr.y,uo.y=i*Hr.x+r*Hr.y):uo.copy(Hr),s.copy(e),s.x+=uo.x,s.y+=uo.y,s.applyMatrix4(fx)}var th=new P,hg=new P,ko=class extends bt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){th.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(th);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){th.setFromMatrixPosition(e.matrixWorld),hg.setFromMatrixPosition(this.matrixWorld);let n=th.distanceTo(hg)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Yi=new P,bf=new P,nh=new P,ih=new P,ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bf.copy(e).add(t).multiplyScalar(.5),nh.copy(t).sub(e).normalize(),ih.copy(this.origin).sub(bf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(nh),o=ih.dot(this.direction),l=-ih.dot(nh),c=ih.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bf).addScaledVector(nh,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=n.x-a.x,v=n.y-a.y,y=n.z-a.z,b=Math.abs(l),E=Math.abs(c),S=Math.abs(h),_,w,I,R,D,O,N,k,V,$,H,Q;if(b>=E&&b>=S?(I=l,O=u,V=p,Q=x,l>=0?(_=c,w=h,R=d,D=f,N=g,k=m,$=v,H=y):(_=h,w=c,R=f,D=d,N=m,k=g,$=y,H=v)):E>=S?(I=c,O=d,V=g,Q=v,c>=0?(_=h,w=l,R=f,D=u,N=m,k=p,$=y,H=x):(_=l,w=h,R=u,D=f,N=p,k=m,$=x,H=y)):(I=h,O=f,V=m,Q=y,h>=0?(_=l,w=c,R=u,D=d,N=p,k=g,$=x,H=v):(_=c,w=l,R=d,D=u,N=g,k=p,$=v,H=x)),I===0)return null;let X=_/I,ee=w/I,ue=1/I,Ae=R-X*O,tt=D-ee*O,Y=N-X*V,ve=k-ee*V,Re=$-X*Q,Ve=H-ee*Q,_e=Re*ve-Ve*Y,He=Ae*Ve-tt*Re,Dt=Y*tt-ve*Ae;if(i){if(_e<0||He<0||Dt<0)return null}else if((_e<0||He<0||Dt<0)&&(_e>0||He>0||Dt>0))return null;let Xe=_e+He+Dt;if(Xe===0)return null;let at=ue*(_e*O+He*V+Dt*Q);return(Xe>0?at<0:at>0)?null:this.at(at/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ug=new Je,Xs=new ji,sh=new Yt,dg=new P,rh=new P,ah=new P,oh=new P,fg=new P,pg=new P,mg=new P,lh=new te,ch=new te,hh=new te,Mf=new gt,uh=new gt,gg=new P,dh=new P,Ut=class extends bt{constructor(e=new et,t=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){uh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Mf.fromBufferAttribute(a[c],t),o?uh.addScaledVector(Mf,u):uh.addScaledVector(Mf.sub(n),u))}n.add(uh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sh.copy(n.boundingSphere),sh.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(sh.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(sh,dg)===null||Xs.origin.distanceToSquared(dg)>(e.far-e.near)**2))&&(ug.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(ug),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=y;b<E;b+=3){let S=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);i=fh(this,x,e,n,c,h,u,S,_,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);i=fh(this,a,e,n,c,h,u,v,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=y;b<E;b+=3){let S=b,_=b+1,w=b+2;i=fh(this,x,e,n,c,h,u,S,_,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let v=m,y=m+1,b=m+2;i=fh(this,a,e,n,c,h,u,v,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Yv(s,e,t,n,i,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===is,o),l===null)return null;dh.copy(o),dh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(dh);return c<t.near||c>t.far?null:{distance:c,point:dh.clone(),object:s}}function fh(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,rh),s.getVertexAttribute("position",l,ah),s.getVertexAttribute("position",c,oh);let h=Yv(s,e,t,n,rh,ah,oh,gg);if(h){let u=new P;Ms.getBarycoord(gg,rh,ah,oh,u),i&&(s.getVertexAttribute("uv",o,lh),s.getVertexAttribute("uv",l,ch),s.getVertexAttribute("uv",c,hh),h.uv=new te().addScaledVector(lh,u.x).addScaledVector(ch,u.y).addScaledVector(hh,u.z)),r&&(s.getVertexAttribute("uv1",o,lh),s.getVertexAttribute("uv1",l,ch),s.getVertexAttribute("uv1",c,hh),h.uv1=new te().addScaledVector(lh,u.x).addScaledVector(ch,u.y).addScaledVector(hh,u.z)),a&&(s.getVertexAttribute("normal",o,fg),s.getVertexAttribute("normal",l,pg),s.getVertexAttribute("normal",c,mg),h.normal=new P().addScaledVector(fg,u.x).addScaledVector(pg,u.y).addScaledVector(mg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Ms.getNormal(rh,ah,oh,d.normal),h.face=d,h.barycoord=u}return h}var po=new gt,xg=new gt,vg=new gt,_g=new gt,mo=new gt,ph=new P,Sf=new Yt,yg=new Je,wf=new ji,Bo=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ph),this.boundingBox.expandByPoint(ph)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ph),this.boundingSphere.expandByPoint(ph)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sf.copy(this.boundingSphere),Sf.applyMatrix4(i),e.ray.intersectsSphere(Sf)!==!1&&(yg.copy(i).invert(),wf.copy(e.ray).applyMatrix4(yg),!(this.boundingBox!==null&&wf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,mo),n.x=mo.x,n.y=mo.y,n.z=mo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xg.fromBufferAttribute(i.attributes.skinIndex,e),vg.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(po.copy(t),t.set(0,0,0,0)):(po.set(t.x,t.y,t.z,1),t.set(0,0,0)),po.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=vg.getComponent(r);if(a!==0){let o=xg.getComponent(r);_g.copy(po).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(_g,a)}}return t.isVector4&&(t.w=po.w),t.applyMatrix4(this.bindMatrixInverse)}},ha=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},un=class extends Vt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Et,h=Et,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bg=new Je,Zv=new Je,zo=class s{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Zv;bg.multiplyMatrices(o,t[r]),bg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new un(t,e,e,Cn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(xe("Skeleton: No bone found with UUID:",r),a=new ha),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Qi=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Je,Mg=new Je,mh=[],Sg=new Qt,Jv=new Je,go=new Ut,xo=new Yt,Go=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Sg.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Sg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),xo.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wr),Mg.multiplyMatrices(n,Wr),go.matrixWorld=Mg,go.raycast(e,mh);for(let a=0,o=mh.length;a<o;a++){let l=mh[a];l.instanceId=r,l.object=this,t.push(l)}mh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new un(new Float32Array(i*this.count),i,this.count,ql,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new Yt,Kv=new te(.5,.5),gh=new P,Li=class{constructor(e=new ti,t=new ti,n=new ti,i=new ti,r=new ti,a=new ti){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],y=r[13],b=r[14],E=r[15];if(i[0].setComponents(c-a,f-h,x-p,E-v).normalize(),i[1].setComponents(c+a,f+h,x+p,E+v).normalize(),i[2].setComponents(c+o,f+u,x+g,E+y).normalize(),i[3].setComponents(c-o,f-u,x-g,E-y).normalize(),n)i[4].setComponents(l,d,m,b).normalize(),i[5].setComponents(c-l,f-d,x-m,E-b).normalize();else if(i[4].setComponents(c-l,f-d,x-m,E-b).normalize(),t===Nn)i[5].setComponents(c+l,f+d,x+m,E+b).normalize();else if(t===ys)i[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=Kv.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(gh.x=i.normal.x>0?e.max.x:e.min.x,gh.y=i.normal.y>0?e.max.y:e.min.y,gh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wg=new Je,ua=class s{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];wg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Li),n[i].setFromProjectionMatrix(wg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Li),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function jv(s,e){return s-e}function Qv(s,e){return s.z-e.z}function e_(s,e){return e.z-s.z}var Bf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Dn=new Je,t_=new we(1,1,1),n_=new Li,i_=new ua,xh=new Qt,Ci=new Yt,Tf=new P,Tg=new P,Ag=new P,s_=new P,Af=new Bf,bn=new Ut,vh=[];function r_(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Pi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Vo=class extends Ut{constructor(e,t,n=t*2,i){super(new et,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new un(t,e,e,Fa,Yn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new un(t,e,e,Cn,dn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new un(t,e,e,Cn,dn);n.colorSpace=ht.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new wt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new wt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingBoxAt(r,xh).applyMatrix4(Dn),e.union(xh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingSphereAt(r,Ci).applyMatrix4(Dn),e.union(Ci)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=$m(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Dn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(t_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=$m(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);r_(u,d,l);let f=u.itemSize;for(let p=u.count,g=c;p<g;p++){let m=l+p;for(let x=0;x<f;x++)d.setComponent(m,x,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(h+d,l+a.getX(d));for(let d=a.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,qm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,qm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,p=f.array,g=e-u;for(let m=h;m<h+d;m++)p[m]=p[m]+g;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let p=d[f],{array:g,itemSize:m}=p;g.copyWithin(e*m,h*m,(h+u)*m),p.addUpdateRange(e*m,u*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Qt,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Tf.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Yt;this.getBoundingBoxAt(e,xh),xh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Tf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Tf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(jv);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);Pi(this._multiDrawCounts,i),Pi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Pi(this._mergedDrawCounts,a),Pi(this._mergedDrawStarts,o),Pi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Pi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Pi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Pi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new et,this._initializeGeometry(r));let a=this.geometry;r.index&&Pi(r.index.array,a.index.array);for(let o in r.attributes)Pi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(r),e.ray.intersectsSphere(Ci)!==!1){bn.material=this.material,bn.geometry.index=a.index,bn.geometry.attributes=a.attributes,bn.geometry.boundingBox===null&&(bn.geometry.boundingBox=new Qt),bn.geometry.boundingSphere===null&&(bn.geometry.boundingSphere=new Yt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];bn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,bn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,bn.geometry.boundingBox),this.getBoundingSphereAt(c,bn.geometry.boundingSphere),bn.raycast(e,vh);for(let u=0,d=vh.length;u<d;u++){let f=vh[u];f.object=this,f.batchId=o,t.push(f)}vh.length=0}bn.material=null,bn.geometry.index=null,bn.geometry.attributes={},bn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,g=this._geometryInfo,m=this.perObjectFrustumCulled,x=r.image.data,v=e.isArrayCamera?i_:n_;m&&(e.isArrayCamera?v.setFromArrayCamera(e):(Dn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Dn,e.coordinateSystem,e.reversedDepth)));let y=0,b=0;if(this.sortObjects){Dn.copy(this.matrixWorld).invert(),Tg.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Dn),Ag.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Dn);for(let _=0,w=c.length;_<w;_++)if(c[_].visible&&c[_].active){let I=c[_].geometryIndex;this.getMatrixAt(_,Dn),this.getBoundingSphereAt(I,Ci).applyMatrix4(Dn);let R=!1;if(m&&(R=!v.intersectsSphere(Ci)),!R){let D=g[I],O=s_.subVectors(Ci.center,Tg).dot(Ag);Af.push(D.start,D.count,O,_)}}let E=Af.list,S=this.customSort;S===null?E.sort(n.transparent?e_:Qv):S.call(this,E,e);for(let _=0,w=E.length;_<w;_++){let I=E[_],R=I.start*o*l,D=I.count*l;i==="merged"?b>0&&d[b-1]===R&&f[b-1]===D?p[b-1]++:(d[b]=R,f[b]=D,p[b]=1,b++):(h[y]=R,u[y]=D),x[y]=I.index,y++}Af.reset()}else for(let E=0,S=c.length;E<S;E++)if(c[E].visible&&c[E].active){let _=c[E].geometryIndex,w=!1;if(m&&(this.getMatrixAt(E,Dn),this.getBoundingSphereAt(_,Ci).applyMatrix4(Dn),w=!v.intersectsSphere(Ci)),!w){let I=g[_],R=I.start*o*l,D=I.count*l;i==="merged"?b>0&&d[b-1]===R&&f[b-1]===D?p[b-1]++:(d[b]=R,f[b]=D,p[b]=1,b++):(h[y]=R,u[y]=D),x[y]=E,y++}}r.needsUpdate=!0,this._multiDrawCount=y,this._mergedDrawCount=b,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},rn=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zh=new P,Jh=new P,Eg=new Je,vo=new ji,_h=new Yt,Ef=new P,Rg=new P,yi=class extends bt{constructor(e=new et,t=new rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Zh.fromBufferAttribute(t,i-1),Jh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zh.distanceTo(Jh);e.setAttribute("lineDistance",new Se(n,1))}else xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_h.copy(n.boundingSphere),_h.applyMatrix4(i),_h.radius+=r,e.ray.intersectsSphere(_h)===!1)return;Eg.copy(i).invert(),vo.copy(e.ray).applyMatrix4(Eg);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,m=p-1;g<m;g+=c){let x=h.getX(g),v=h.getX(g+1),y=yh(this,e,vo,l,x,v,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(f),x=yh(this,e,vo,l,g,m,p-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,m=p-1;g<m;g+=c){let x=yh(this,e,vo,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=yh(this,e,vo,l,p-1,f,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yh(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Zh.fromBufferAttribute(o,i),Jh.fromBufferAttribute(o,r),t.distanceSqToSegment(Zh,Jh,Ef,Rg)>n)return;Ef.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ef);if(!(c<e.near||c>e.far))return{distance:c,point:Rg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Cg=new P,Pg=new P,qn=class extends yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cg.fromBufferAttribute(t,i),Pg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cg.distanceTo(Pg);e.setAttribute("lineDistance",new Se(n,1))}else xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends yi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},da=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ig=new Je,zf=new ji,bh=new Yt,Mh=new P,Wo=class extends bt{constructor(e=new et,t=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bh.copy(n.boundingSphere),bh.applyMatrix4(i),bh.radius+=r,e.ray.intersectsSphere(bh)===!1)return;Ig.copy(i).invert(),zf.copy(e.ray).applyMatrix4(Ig);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,g=f;p<g;p++){let m=c.getX(p);Mh.fromBufferAttribute(u,m),Lg(Mh,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,g=f;p<g;p++)Mh.fromBufferAttribute(u,p),Lg(Mh,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lg(s,e,t,n,i,r,a){let o=zf.distanceSqToPoint(s);if(o<t){let l=new P;zf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xo=class extends Vt{constructor(e,t,n,i,r=Ct,a=Ct,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Kh=class extends Xo{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},jh=class extends Vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Et,this.minFilter=Et,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Xn(Object.assign({},e.image)),this}},or=class extends Vt{constructor(e=[],t,n,i,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Qh=class extends or{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Rn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},eu=class extends or{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ai),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ws=class extends Vt{constructor(e=[],t=ai,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fa=class extends Vt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tu=class extends Vt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Di=class extends Vt{constructor(e,t,n=Yn,i,r,a,o=Et,l=Et,c,h=_i,u=1){if(h!==_i&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends Di{constructor(e,t=Yn,n=ai,i,r,a=Et,o=Et,l,c=_i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class s extends et{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function p(g,m,x,v,y,b,E,S,_,w,I){let R=b/_,D=E/w,O=b/2,N=E/2,k=S/2,V=_+1,$=w+1,H=0,Q=0,X=new P;for(let ee=0;ee<$;ee++){let ue=ee*D-N;for(let Ae=0;Ae<V;Ae++){let tt=Ae*R-O;X[g]=tt*v,X[m]=ue*y,X[x]=k,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[x]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ae/_),u.push(1-ee/w),H+=1}}for(let ee=0;ee<w;ee++)for(let ue=0;ue<_;ue++){let Ae=d+ue+V*ee,tt=d+ue+V*(ee+1),Y=d+(ue+1)+V*(ee+1),ve=d+(ue+1)+V*ee;l.push(Ae,tt,ve),l.push(tt,Y,ve),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qo=class s extends et{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,g=i+1,m=new P,x=new P;for(let v=0;v<=p;v++){let y=0,b=0,E=0,S=0;if(v<=n){let I=v/n,R=I*Math.PI/2;b=-h-e*Math.cos(R),E=e*Math.sin(R),S=-e*Math.cos(R),y=I*u}else if(v<=n+r){let I=(v-n)/r;b=-h+I*t,E=e,S=0,y=u+I*d}else{let I=(v-n-r)/n,R=I*Math.PI/2;b=h+e*Math.sin(R),E=e*Math.cos(R),S=e*Math.sin(R),y=u+d+I*u}let _=Math.max(0,Math.min(1,y/f)),w=0;v===0?w=-.5/i:v===p&&(w=.5/i);for(let I=0;I<=i;I++){let R=I/i,D=R*Math.PI*2,O=Math.sin(D),N=Math.cos(D);x.x=-E*N,x.y=b,x.z=E*O,o.push(x.x,x.y,x.z),m.set(-E*N,S,E*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+w,_)}if(v>0){let I=(v-1)*g;for(let R=0;R<i;R++){let D=I+R,O=I+R+1,N=v*g+R,k=v*g+R+1;a.push(D,O,N),a.push(O,k,N)}}}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$o=class s extends et{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ts=class s extends et{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],m=n/2,x=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(f,2));function v(){let b=new P,E=new P,S=0,_=(t-e)/n;for(let w=0;w<=r;w++){let I=[],R=w/r,D=R*(t-e)+e;for(let O=0;O<=i;O++){let N=O/i,k=N*l+o,V=Math.sin(k),$=Math.cos(k);E.x=D*V,E.y=-R*n+m,E.z=D*$,u.push(E.x,E.y,E.z),b.set(V,_,$).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-R),I.push(p++)}g.push(I)}for(let w=0;w<i;w++)for(let I=0;I<r;I++){let R=g[I][w],D=g[I+1][w],O=g[I+1][w+1],N=g[I][w+1];(e>0||I!==0)&&(h.push(R,D,N),S+=3),(t>0||I!==r-1)&&(h.push(D,O,N),S+=3)}c.addGroup(x,S,0),x+=S}function y(b){let E=p,S=new te,_=new P,w=0,I=b===!0?e:t,R=b===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=i;O++){let k=O/i*l+o,V=Math.cos(k),$=Math.sin(k);_.x=I*$,_.y=m*R,_.z=I*V,u.push(_.x,_.y,_.z),d.push(0,R,0),S.x=V*.5+.5,S.y=$*.5*R+.5,f.push(S.x,S.y),p++}for(let O=0;O<i;O++){let N=E+O,k=D+O;b===!0?h.push(k,k+1,N):h.push(k+1,k,N),w+=3}c.addGroup(x,w,b===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class s extends Ts{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},es=class s extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new P,b=new P,E=new P;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],b),f(t[S+2],E),l(y,b,E,v)}function l(v,y,b,E){let S=E+1,_=[];for(let w=0;w<=S;w++){_[w]=[];let I=v.clone().lerp(b,w/S),R=y.clone().lerp(b,w/S),D=S-w;for(let O=0;O<=D;O++)O===0&&w===S?_[w][O]=I:_[w][O]=I.clone().lerp(R,O/D)}for(let w=0;w<S;w++)for(let I=0;I<2*(S-w)-1;I++){let R=Math.floor(I/2);I%2===0?(d(_[w][R+1]),d(_[w+1][R]),d(_[w][R])):(d(_[w][R+1]),d(_[w+1][R+1]),d(_[w+1][R]))}}function c(v){let y=new P;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=m(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;a.push(b,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],E=a[v+4],S=Math.max(y,b,E),_=Math.min(y,b,E);S>.9&&_<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function p(){let v=new P,y=new P,b=new P,E=new P,S=new te,_=new te,w=new te;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),E.copy(v).add(y).add(b).divideScalar(3);let D=m(E);g(S,R+0,v,D),g(_,R+2,y,D),g(w,R+4,b,D)}}function g(v,y,b,E){E<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Yo=class s extends es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Sh=new P,wh=new P,Rf=new P,Th=new Ms,Zo=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Qs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:x}=Th;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),Th.getNormal(Rf),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,b=u[v],E=u[y],S=Th[h[v]],_=Th[h[y]],w=`${b}_${E}`,I=`${E}_${b}`,R=d.get(I);R?(Rf.dot(R.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(_.x,_.y,_.z)),d.set(I,null)):d.has(w)||d.set(w,{index0:c[v],index1:c[y],normal:Rf.clone()})}}for(let p of d.values())if(p){let{index0:g,index1:m}=p;Sh.fromBufferAttribute(o,g),wh.fromBufferAttribute(o,m),f.push(Sh.x,Sh.y,Sh.z),f.push(wh.x,wh.y,wh.z)}this.setAttribute("position",new Se(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new te:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new Je;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends On{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends lr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Op(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Dg=new P,Ng=new P,Cf=new Op,Pf=new Op,If=new Op,cr=class extends On{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ng.subVectors(i[0],i[1]).add(i[0]),c=Ng);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Dg.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Dg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Cf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,g,m),Pf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,g,m),If.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),If.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Cf.calc(l),Pf.calc(l),If.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ug(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function a_(s,e){let t=1-s;return t*t*e}function o_(s,e){return 2*(1-s)*s*e}function l_(s,e){return s*s*e}function So(s,e,t,n){return a_(s,e)+o_(s,t)+l_(s,n)}function c_(s,e){let t=1-s;return t*t*t*e}function h_(s,e){let t=1-s;return 3*t*t*s*e}function u_(s,e){return 3*(1-s)*s*s*e}function d_(s,e){return s*s*s*e}function wo(s,e,t,n,i){return c_(s,e)+h_(s,t)+u_(s,n)+d_(s,i)}var xa=class extends On{constructor(e=new te,t=new te,n=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,i.x,r.x,a.x,o.x),wo(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends On{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,i.x,r.x,a.x,o.x),wo(e,i.y,r.y,a.y,o.y),wo(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends On{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends On{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends On{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(So(e,i.x,r.x,a.x),So(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends On{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(So(e,i.x,r.x,a.x),So(e,i.y,r.y,a.y),So(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ug(o,l.x,c.x,h.x,u.x),Ug(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new te().fromArray(i))}return this}},nu=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:cr,CubicBezierCurve:xa,CubicBezierCurve3:Ko,EllipseCurve:lr,LineCurve:va,LineCurve3:jo,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:ba}),Qo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new nu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},As=class extends Qo{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new _a(this.currentPoint.clone(),new te(e,t),new te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new xa(this.currentPoint.clone(),new te(e,t),new te(n,i),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new lr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends As{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new As().fromJSON(i))}return this}};function f_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=px(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=v_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return el(r,a,t,o,l,c,0),a}function px(s,e,t,n,i){let r;if(i===C_(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fg(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fg(a/n|0,s[a],s[a+1],r);return r&&Ma(r,r.next)&&(nl(r),r=r.next),r}function hr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ma(t,t.next)||Ft(t.prev,t,t.next)===0)){if(nl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function el(s,e,t,n,i,r,a){if(!s)return;!a&&r&&S_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?m_(s,n,i,r):p_(s)){e.push(l.i,s.i,c.i),nl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=g_(hr(s),e),el(s,e,t,n,i,r,2)):a===2&&x_(s,e,t,n,i,r):el(hr(s),e,t,n,i,r,1);break}}}function p_(s){let e=s.prev,t=s,n=s.next;if(Ft(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&_o(i,o,r,l,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ft(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),x=Gf(f,p,e,t,n),v=Gf(g,m,e,t,n),y=s.prevZ,b=s.nextZ;for(;y&&y.z>=x&&b&&b.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&_o(o,h,l,u,c,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&_o(o,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=x;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&_o(o,h,l,u,c,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&_o(o,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function g_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ma(n,i)&&gx(n,t,t.next,i)&&tl(n,i)&&tl(i,n)&&(e.push(n.i,t.i,i.i),nl(t),nl(t.next),t=s=i),t=t.next}while(t!==s);return hr(t)}function x_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&A_(a,o)){let l=xx(a,o);a=hr(a,a.next),l=hr(l,l.next),el(a,e,t,n,i,r,0),el(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function v_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=px(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(T_(c))}i.sort(__);for(let r=0;r<i.length;r++)t=y_(i[r],t);return t}function __(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function y_(s,e){let t=b_(s,e);if(!t)return e;let n=xx(t,s);return hr(n,n.next),hr(t,t.next)}function b_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ma(s,t))return t;do{if(Ma(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mx(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);tl(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&M_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function M_(s,e){return Ft(s.prev,s,e.prev)<0&&Ft(e.next,s,s.next)<0}function S_(s,e,t,n){let i=s;do i.z===0&&(i.z=Gf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,w_(i)}function w_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Gf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function T_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function mx(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function _o(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&mx(s,e,t,n,i,r,a,o)}function A_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!E_(s,e)&&(tl(s,e)&&tl(e,s)&&R_(s,e)&&(Ft(s.prev,s,e.prev)||Ft(s,e.prev,e))||Ma(s,e)&&Ft(s.prev,s,s.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ma(s,e){return s.x===e.x&&s.y===e.y}function gx(s,e,t,n){let i=Eh(Ft(s,e,t)),r=Eh(Ft(s,e,n)),a=Eh(Ft(t,n,s)),o=Eh(Ft(t,n,e));return!!(i!==r&&a!==o||i===0&&Ah(s,t,e)||r===0&&Ah(s,n,e)||a===0&&Ah(t,s,n)||o===0&&Ah(t,e,n))}function Ah(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Eh(s){return s>0?1:s<0?-1:0}function E_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&gx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function tl(s,e){return Ft(s.prev,s,s.next)<0?Ft(s,e,s.next)>=0&&Ft(s,s.prev,e)>=0:Ft(s,e,s.prev)<0||Ft(s,s.next,e)<0}function R_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function xx(s,e){let t=Vf(s.i,s.x,s.y),n=Vf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fg(s,e,t,n){let i=Vf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function nl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Hf=class{static triangulate(e,t,n=2){return f_(e,t,n)}},ni=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Og(e),kg(n,e);let a=e.length;t.forEach(Og);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,kg(n,t[l]);let o=Hf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Og(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function kg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var il=class s extends et{constructor(e=new Es([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Se(i,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:P_,y,b=!1,E,S,_,w;if(x){y=x.getSpacedPoints(h),b=!0,d=!1;let j=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,j),S=new P,_=new P,w=new P}d||(m=0,f=0,p=0,g=0);let I=o.extractPoints(c),R=I.shape,D=I.holes;!ni.isClockWise(R)&&(R=R.reverse());for(let j=0,ce=D.length;j<ce;j++){let ae=D[j];ni.isClockWise(ae)&&(D[j]=ae.reverse())}function N(j){let ae=10000000000000001e-36,Ee=j[0];for(let me=1;me<=j.length;me++){let nt=me%j.length,ke=j[nt],ot=ke.x-Ee.x,dt=ke.y-Ee.y,xt=ot*ot+dt*dt,F=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ee.x),Math.abs(Ee.y)),Xt=ae*F*F;if(xt<=Xt){j.splice(nt,1),me--;continue}Ee=ke}}N(R),D.forEach(N);let k=D.length,V=R;for(let j=0;j<k;j++){let ce=D[j];R=R.concat(ce)}function $(j,ce,ae){return ce||Ne("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ce,ae)}let H=R.length;function Q(j,ce,ae){let Ee,me,nt,ke=j.x-ce.x,ot=j.y-ce.y,dt=ae.x-j.x,xt=ae.y-j.y,F=ke*ke+ot*ot,Xt=ke*xt-ot*dt;if(Math.abs(Xt)>Number.EPSILON){let lt=Math.sqrt(F),Tt=Math.sqrt(dt*dt+xt*xt),oe=ce.x-ot/lt,Bt=ce.y+ke/lt,qe=ae.x-xt/Tt,Qe=ae.y+dt/Tt,C=((qe-oe)*xt-(Qe-Bt)*dt)/(ke*xt-ot*dt);Ee=oe+ke*C-j.x,me=Bt+ot*C-j.y;let T=Ee*Ee+me*me;if(T<=2)return new te(Ee,me);nt=Math.sqrt(T/2)}else{let lt=!1;ke>Number.EPSILON?dt>Number.EPSILON&&(lt=!0):ke<-Number.EPSILON?dt<-Number.EPSILON&&(lt=!0):Math.sign(ot)===Math.sign(xt)&&(lt=!0),lt?(Ee=-ot,me=ke,nt=Math.sqrt(F)):(Ee=ke,me=ot,nt=Math.sqrt(F/2))}return new te(Ee/nt,me/nt)}let X=[];for(let j=0,ce=V.length,ae=ce-1,Ee=j+1;j<ce;j++,ae++,Ee++)ae===ce&&(ae=0),Ee===ce&&(Ee=0),X[j]=Q(V[j],V[ae],V[Ee]);let ee=[],ue,Ae=X.concat();for(let j=0,ce=k;j<ce;j++){let ae=D[j];ue=[];for(let Ee=0,me=ae.length,nt=me-1,ke=Ee+1;Ee<me;Ee++,nt++,ke++)nt===me&&(nt=0),ke===me&&(ke=0),ue[Ee]=Q(ae[Ee],ae[nt],ae[ke]);ee.push(ue),Ae=Ae.concat(ue)}let tt;if(m===0)tt=ni.triangulateShape(V,D);else{let j=[],ce=[];for(let ae=0;ae<m;ae++){let Ee=ae/m,me=f*Math.cos(Ee*Math.PI/2),nt=p*Math.sin(Ee*Math.PI/2)+g;for(let ke=0,ot=V.length;ke<ot;ke++){let dt=$(V[ke],X[ke],nt);He(dt.x,dt.y,-me),Ee===0&&j.push(dt)}for(let ke=0,ot=k;ke<ot;ke++){let dt=D[ke];ue=ee[ke];let xt=[];for(let F=0,Xt=dt.length;F<Xt;F++){let lt=$(dt[F],ue[F],nt);He(lt.x,lt.y,-me),Ee===0&&xt.push(lt)}Ee===0&&ce.push(xt)}}tt=ni.triangulateShape(j,ce)}let Y=tt.length,ve=p+g;for(let j=0;j<H;j++){let ce=d?$(R[j],Ae[j],ve):R[j];b?(_.copy(E.normals[0]).multiplyScalar(ce.x),S.copy(E.binormals[0]).multiplyScalar(ce.y),w.copy(y[0]).add(_).add(S),He(w.x,w.y,w.z)):He(ce.x,ce.y,0)}for(let j=1;j<=h;j++)for(let ce=0;ce<H;ce++){let ae=d?$(R[ce],Ae[ce],ve):R[ce];b?(_.copy(E.normals[j]).multiplyScalar(ae.x),S.copy(E.binormals[j]).multiplyScalar(ae.y),w.copy(y[j]).add(_).add(S),He(w.x,w.y,w.z)):He(ae.x,ae.y,u/h*j)}for(let j=m-1;j>=0;j--){let ce=j/m,ae=f*Math.cos(ce*Math.PI/2),Ee=p*Math.sin(ce*Math.PI/2)+g;for(let me=0,nt=V.length;me<nt;me++){let ke=$(V[me],X[me],Ee);He(ke.x,ke.y,u+ae)}for(let me=0,nt=D.length;me<nt;me++){let ke=D[me];ue=ee[me];for(let ot=0,dt=ke.length;ot<dt;ot++){let xt=$(ke[ot],ue[ot],Ee);b?He(xt.x,xt.y+y[h-1].y,y[h-1].x+ae):He(xt.x,xt.y,u+ae)}}}Re(),Ve();function Re(){let j=i.length/3;if(d){let ce=0,ae=H*ce;for(let Ee=0;Ee<Y;Ee++){let me=tt[Ee];Dt(me[2]+ae,me[1]+ae,me[0]+ae)}ce=h+m*2,ae=H*ce;for(let Ee=0;Ee<Y;Ee++){let me=tt[Ee];Dt(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let ce=0;ce<Y;ce++){let ae=tt[ce];Dt(ae[2],ae[1],ae[0])}for(let ce=0;ce<Y;ce++){let ae=tt[ce];Dt(ae[0]+H*h,ae[1]+H*h,ae[2]+H*h)}}n.addGroup(j,i.length/3-j,0)}function Ve(){let j=i.length/3,ce=0;_e(V,ce),ce+=V.length;for(let ae=0,Ee=D.length;ae<Ee;ae++){let me=D[ae];_e(me,ce),ce+=me.length}n.addGroup(j,i.length/3-j,1)}function _e(j,ce){let ae=j.length;for(;--ae>=0;){let Ee=ae,me=ae-1;me<0&&(me=j.length-1);for(let nt=0,ke=h+m*2;nt<ke;nt++){let ot=H*nt,dt=H*(nt+1),xt=ce+Ee+ot,F=ce+me+ot,Xt=ce+me+dt,lt=ce+Ee+dt;Xe(xt,F,Xt,lt)}}}function He(j,ce,ae){l.push(j),l.push(ce),l.push(ae)}function Dt(j,ce,ae){at(j),at(ce),at(ae);let Ee=i.length/3,me=v.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);pt(me[0]),pt(me[1]),pt(me[2])}function Xe(j,ce,ae,Ee){at(j),at(ce),at(Ee),at(ce),at(ae),at(Ee);let me=i.length/3,nt=v.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);pt(nt[0]),pt(nt[1]),pt(nt[3]),pt(nt[1]),pt(nt[2]),pt(nt[3])}function at(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function pt(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nu[i.type]().fromJSON(i)),new s(n,e.options)}},P_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new te(r,a),new te(o,l),new te(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new te(a,1-l),new te(c,1-u),new te(d,1-p),new te(g,1-x)]:[new te(o,1-l),new te(h,1-u),new te(f,1-p),new te(m,1-x)]}};function I_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sl=class s extends es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},rl=class s extends et{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new te,f=new P,p=new P,g=new P,m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let v=0;v<=t;v++){let y=n+v*h*i,b=Math.sin(y),E=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*E,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let _=l[3*S+0]*b,w=l[3*S+1],I=l[3*S+0]*E;c.push(_,w,I)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,E=b,S=b+e.length,_=b+e.length+1,w=b+1;r.push(E,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Rs=class s extends es{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ts=class s extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let y=0;y<c;y++){let b=y*u-r;p.push(b,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let y=v+c*x,b=v+c*(x+1),E=v+1+c*(x+1),S=v+1+c*x;f.push(y,b,S),f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(g,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},al=class s extends et{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new P,p=new te;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let v=x+m,y=v,b=v+n+1,E=v+n+2,S=v+1;o.push(y,b,S),o.push(b,E,S)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ol=class s extends et{constructor(e=new Es([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(i,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(a,2));function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=p.length;m<x;m++){let v=p[m];ni.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=ni.triangulateShape(f,p);for(let m=0,x=p.length;m<x;m++){let v=p[m];f=f.concat(v)}for(let m=0,x=f.length;m<x;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],y=v[0]+u,b=v[1]+u,E=v[2]+u;n.push(y,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return L_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function L_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Cs=class s extends et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let v=[],y=x/n,b=a+y*o,E=e*Math.cos(b),S=Math.sqrt(e*e-E*E),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let I=w/t,R=i+I*r;u.x=-S*Math.cos(R),u.y=E,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(I+_,1-y),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let y=h[x][v+1],b=h[x][v],E=h[x+1][v],S=h[x+1][v+1];(x!==0||a>0)&&f.push(y,b,S),(x!==n-1||l<Math.PI)&&f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(g,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ll=class s extends es{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ur=class s extends et{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=i;x++){let v=x/i*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/i),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,v=(i+1)*(g-1)+m-1,y=(i+1)*(g-1)+m,b=(i+1)*g+m;l.push(x,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},cl=class s extends et{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new P,d=new P,f=new P,p=new P,g=new P,m=new P,x=new P;for(let y=0;y<=n;++y){let b=y/n*r*Math.PI*2;v(b,r,a,e,f),v(b+.01,r,a,e,p),m.subVectors(p,f),x.addVectors(p,f),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let E=0;E<=i;++E){let S=E/i*Math.PI*2,_=-t*Math.cos(S),w=t*Math.sin(S);u.x=f.x+(_*x.x+w*g.x),u.y=f.y+(_*x.y+w*g.y),u.z=f.z+(_*x.z+w*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(E/i)}}for(let y=1;y<=n;y++)for(let b=1;b<=i;b++){let E=(i+1)*(y-1)+(b-1),S=(i+1)*y+(b-1),_=(i+1)*y+b,w=(i+1)*(y-1)+b;o.push(E,S,w),o.push(S,_,w)}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2));function v(y,b,E,S,_){let w=Math.cos(y),I=Math.sin(y),R=E/b*y,D=Math.cos(R);_.x=S*(2+D)*.5*w,_.y=S*(2+D)*I*.5,_.z=S*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hl=class s extends et{constructor(e=new ya(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new te,h=new P,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(f,2));function g(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),x()}function m(y){h=e.getPointAt(y/t,h);let b=a.normals[y],E=a.binormals[y];for(let S=0;S<=i;S++){let _=S/i*Math.PI*2,w=Math.sin(_),I=-Math.cos(_);l.x=I*b.x+w*E.x,l.y=I*b.y+w*E.y,l.z=I*b.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let y=1;y<=t;y++)for(let b=1;b<=i;b++){let E=(i+1)*(y-1)+(b-1),S=(i+1)*y+(b-1),_=(i+1)*y+b,w=(i+1)*(y-1)+b;p.push(E,S,w),p.push(S,_,w)}}function v(){for(let y=0;y<=t;y++)for(let b=0;b<=i;b++)c.x=y/t,c.y=b/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new nu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ul=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,g=Math.min(o.count,d+f);p<g;p+=3)for(let m=0;m<3;m++){let x=o.getX(p+m),v=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,x),r.fromBufferAttribute(a,v),Bg(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Bg(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bg(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var zg=Object.freeze({__proto__:null,BoxGeometry:Ni,CapsuleGeometry:qo,CircleGeometry:$o,ConeGeometry:ga,CylinderGeometry:Ts,DodecahedronGeometry:Yo,EdgesGeometry:Zo,ExtrudeGeometry:il,IcosahedronGeometry:sl,LatheGeometry:rl,OctahedronGeometry:Rs,PlaneGeometry:ts,PolyhedronGeometry:es,RingGeometry:al,ShapeGeometry:ol,SphereGeometry:Cs,TetrahedronGeometry:ll,TorusGeometry:ur,TorusKnotGeometry:cl,TubeGeometry:hl,WireframeGeometry:ul}),dl=class extends Zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new we(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Sr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Gg(i))i.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Gg(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function wn(s){let e={};for(let t=0;t<s.length;t++){let n=Sr(s[t]);for(let i in n)e[i]=n[i]}return e}function Gg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function D_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function kp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Bp={clone:Sr,merge:wn},N_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N_,this.fragmentShader=U_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=D_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(i.value);break;case"v2":this.uniforms[n].value=new te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ps=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends Ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pl=class extends Zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new we(16777215),this.specular=new we(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends Zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new we(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gl=class extends Zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},xl=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ta=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vl=class extends Zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new we(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends rn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function gi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function vx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Wf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function _x(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function F_(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<t||p>=n)){u.push(c.times[f]);for(let g=0;g<h;++g)d.push(c.values[f*h+g])}}u.length!==0&&(c.times=gi(u,c.times.constructor),c.values=gi(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function O_(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(x){return x.name===o.name&&x.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,g;if(r<=o.times[0]){let x=h,v=u-h;g=o.values.slice(x,v)}else if(r>=o.times[p]){let x=p*u+h,v=x+u-h;g=o.values.slice(x,v)}else{let x=o.createInterpolant();x.evaluate(r),g=x.resultBuffer.slice()}l==="quaternion"&&new Wt().fromArray(g).normalize().conjugate().toArray(g);let m=c.times.length;for(let x=0;x<m;++x)if(l==="quaternion")for(let v=0;v<f;v+=4){let y=x*f+v;Wt.multiplyQuaternionsFlat(c.values,y,g,0,c.values,y)}else{let v=x*f+d,y=f-d*2;for(let b=0;b<y;++b)c.values[v+b]-=g[b]}}return s.blendMode=dd,s}var iu=class{static convertArray(e,t){return gi(e,t)}static isTypedArray(e){return rx(e)}static hasTangents(e){return Kr(e)}static getKeyframeOrder(e){return vx(e)}static sortedArray(e,t,n){return Wf(e,t,n)}static flattenJSON(e,t,n,i){_x(e,t,n,i)}static subclip(e,t,n,i,r=30){return F_(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return O_(e,t,n,i)}},ns=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends ns{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xs,endingEnd:xs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case vs:r=e,o=2*t-n;break;case ta:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vs:a=e,l=2*n-t;break;case ta:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,x=-d*m+2*d*g-d*p,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*g+.5*p,b=f*m-f*g;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+v*a[c+E]+y*a[l+E]+b*a[u+E];return r}},Aa=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},bl=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends ns{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=f*d+p*2,v=u[x],y=u[x+1],b=e*d+p*2,E=h[b],S=h[b+1],_=B_(n,t,v,E,i);r[p]=yx(_,g,y,S,m)}return r}};function yx(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function k_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function B_(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=yx(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=k_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gi(t,this.TimeBufferType),this.values=gi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gi(e.times,Array),values:gi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Kr(e.settings)&&(n.settings={inTangents:gi(e.settings.inTangents,Array),outTangents:gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case Bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Kr(this.settings)&&(Vg(this.settings.inTangents,e),Vg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Kr(this.settings)&&(Hg(this.settings.inTangents,e),Hg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&rx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let g=t[u+p];if(g!==t[d+p]||g!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Kr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Vg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Hg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Lo;var Ui=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ea;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Ea.prototype.ValueTypeName="color";var dr=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};dr.prototype.ValueTypeName="number";var Sl=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},fr=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ea;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Ra.prototype.ValueTypeName="vector";var Is=class{constructor(e="",t=-1,n=[],i=Tc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(G_(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vx(l);l=Wf(l,1,h),c=Wf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new dr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function z_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dr;case"vector":case"vector2":case"vector3":case"vector4":return Ra;case"color":return Ea;case"quaternion":return fr;case"bool":case"boolean":return Ui;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function G_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=z_(s.type);if(s.times===void 0){let n=[],i=[];_x(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Kr(s.settings)&&(t.settings={inTangents:gi(s.settings.inTangents,Float32Array),outTangents:gi(s.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Wg(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Wg(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Wg(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ca=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zp=new Ca,fn=class{constructor(e){this.manager=e!==void 0?e:zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},Xf=class extends Error{constructor(e,t){super(e),this.response=t}},ri=class extends fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:n,onError:i});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,g=0,m=new ReadableStream({start(x){v();function v(){u.read().then(({done:y,value:b})=>{if(y)x.close();else{g+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:f});for(let S=0,_=h.length;S<_;S++){let w=h[S];w.onProgress&&w.onProgress(E)}x.enqueue(b),v()}},y=>{x.error(y)})}}});return new Response(m)}else throw new Xf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{vi.add(`file:${e}`,c);let h=Zi[e];delete Zi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},su=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ne(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Is.parse(e[n]);t.push(i)}return t}},ru=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new or,l=new ri(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(d){let f=r.parse(d,!0);a[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Ct),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let g=0;g<d.mipmapCount;g++)a[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+g]),a[p].format=d.format,a[p].width=d.width,a[p].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Ct),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Xr=new WeakMap,Ls=class extends fn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Xr.get(a);u===void 0&&(u=[],Xr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=sa("img");function l(){h(),t&&t(this);let u=Xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),vi.remove(`image:${e}`);let d=Xr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},au=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=new ws;r.colorSpace=cn;let a=new Ls(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},ou=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new un,o=new ri(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Ne(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new un;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Rn,e.wrapT=t.wrapT!==void 0?t.wrapT:Rn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ct,e.minFilter=t.minFilter!==void 0?t.minFilter:Ct,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=oi),t.mipmapCount===1&&(e.minFilter=Ct),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},lu=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,a=new Ls(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},bi=class extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wl=class extends bi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lf=new Je,Xg=new P,qg=new P,pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xg),qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rh=new P,Ch=new Wt,Ii=new P,mr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rh,Ch,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rh,Ch,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Rh,Ch,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rh,Ch,Ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ms=new P,$g=new te,Yg=new te,jt=class extends mr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,$g,Yg),t.subVectors(Yg,$g)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qf=class extends pr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Tl=class extends bi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$f=class extends pr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Al=class extends bi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gr=class extends mr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yf=class extends pr{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},El=class extends bi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Rl=class extends bi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Cl=class extends bi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Pa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new P)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Pl=class extends bi{constructor(e=new Pa,t=1){super(void 0,t),hn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Zg={},Il=class s extends fn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new ri(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ne(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:dl,SpriteMaterial:ca,RawShaderMaterial:Sa,ShaderMaterial:si,PointsMaterial:da,MeshPhysicalMaterial:fl,MeshStandardMaterial:Ps,MeshPhongMaterial:pl,MeshToonMaterial:ml,MeshNormalMaterial:gl,MeshLambertMaterial:xl,MeshDepthMaterial:wa,MeshDistanceMaterial:Ta,MeshBasicMaterial:ii,MeshMatcapMaterial:vl,LineDashedMaterial:_l,LineBasicMaterial:rn,Material:Zt,...Zg}[e],i;return n===void 0?(hn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new Zt):i=new n,i}static registerMaterial(e,t){Zg[e]=t}},Ia=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ll=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Dl=class extends ar{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Nl=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new ri(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ne(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];let m=f.interleavedBuffers[p],x=r(f,m.buffer),v=Jr(m.type,x),y;return m.isInstancedInterleavedBuffer?y=new Dl(v,m.stride,m.meshPerAttribute):y=new ar(v,m.stride),y.uuid=m.uuid,m.usage!==void 0&&y.setUsage(m.usage),t[p]=y,y}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],x=new Uint32Array(m).buffer;return n[p]=x,x}let a=e.isInstancedBufferGeometry?new Ll:new et;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let f=Jr(o.type,o.array);a.setIndex(new wt(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],g;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);g=new Ss(m,p.itemSize,p.offset,p.normalized)}else{let m=Jr(p.type,p.array);p.isInstancedBufferAttribute?g=new Qi(m,p.itemSize,p.normalized,p.meshPerAttribute):g=new wt(m,p.itemSize,p.normalized)}p.name!==void 0&&(g.name=p.name),p.usage!==void 0&&g.setUsage(p.usage),p.gpuType!==void 0&&(g.gpuType=p.gpuType),a.setAttribute(f,g)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],g=[];for(let m=0,x=p.length;m<x;m++){let v=p[m],y;if(v.isInterleavedBufferAttribute){let b=i(e.data,v.data);y=new Ss(b,v.itemSize,v.offset,v.normalized)}else{let b=Jr(v.type,v.array);y=new wt(b,v.itemSize,v.normalized)}v.name!==void 0&&(y.name=v.name),v.usage!==void 0&&y.setUsage(v.usage),v.gpuType!==void 0&&(y.gpuType=v.gpuType),g.push(y)}a.morphAttributes[f]=g}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){let g=u[f],m=g.count===null?1/0:g.count;a.addGroup(g.start,m,g.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new Yt().fromJSON(d)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Df={},cu=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?Ia.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ri(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),Ne("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),Ne("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Ia.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new ri(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Df[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Es().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new zo().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Nl;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in zg?o=zg[l.type].fromJSON(l,t):l.type in Df?o=Df[l.type].fromJSON(l,t):xe(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Il;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Is.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Jr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Ca(t);r=new Ls(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],d=u.url;if(Array.isArray(d)){let f=[];for(let p=0,g=d.length;p<g;p++){let m=d[p],x=o(m);x!==null&&(x instanceof HTMLImageElement?f.push(x):f.push(new un(x.data,x.width,x.height)))}i[u.uuid]=new Xn(f)}else{let f=o(u.url);i[u.uuid]=new Xn(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Jr(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new Ls(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new un(p.data,p.width,p.height)))}n[l.uuid]=new Xn(h)}else{let h=await r(l.url);n[l.uuid]=new Xn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(xe("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&xe('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&xe("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new un:h=new Vt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,V_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Jg),h.wrapT=n(o.wrap[1],Jg)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Kg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Kg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(d){return t[d]===void 0&&xe("ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,g=d.length;p<g;p++){let m=d[p];n[m]===void 0&&xe("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[d]===void 0&&xe("ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&xe("ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(e.type){case"Scene":a=new Fo,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new we(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Uo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new No(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new jt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new gr(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Rl(e.color,e.intensity);break;case"DirectionalLight":a=new El(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Al(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Cl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Tl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new wl(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new Pa().fromArray(e.sh);a=new Pl(d,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new Bo(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Ut(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let f=e.count,p=e.instanceMatrix,g=e.instanceColor;a=new Go(h,u,f),a.instanceMatrix=new Qi(new Float32Array(p.array),16),g!==void 0&&(a.instanceColor=new Qi(new Float32Array(g.array),g.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new Vo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let x=null,v=null;return m.boundingBox!==void 0&&(x=new Qt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Yt().fromJSON(m.boundingSphere)),{...m,boundingBox:x,boundingSphere:v}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,x)=>m-x),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,x)=>m-x),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Yt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Qt().fromJSON(e.boundingBox));break;case"LOD":a=new ko;break;case"Line":a=new yi(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ho(o(e.geometry),l(e.material));break;case"LineSegments":a=new qn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Wo(o(e.geometry),l(e.material));break;case"Sprite":a=new Oo(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new xi;break;case"Bone":a=new ha;break;default:a=new bt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new P().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],t,n,i,r))}if(e.animations!==void 0){let d=e.animations;for(let f=0;f<d.length;f++){let p=d[f];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let d=e.levels;for(let f=0;f<d.length;f++){let p=d[f],g=a.getObjectByProperty("uuid",p.object);g!==void 0&&a.addLevel(g,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?xe("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new bt}})}},V_={UVMapping:Gl,CubeReflectionMapping:ai,CubeRefractionMapping:Oi,EquirectangularReflectionMapping:yr,EquirectangularRefractionMapping:br},Jg={RepeatWrapping:_s,ClampToEdgeWrapping:Rn,MirroredRepeatWrapping:Qr},Kg={NearestFilter:Et,NearestMipmapNearestFilter:Ua,NearestMipmapLinearFilter:Vl,LinearFilter:Ct,LinearMipmapNearestFilter:rd,LinearMipmapLinearFilter:oi},Nf=new WeakMap,hu=class extends fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Nf.has(a)===!0?(i&&i(Nf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Nf.set(l,c),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ph,La=class{static getContext(){return Ph===void 0&&(Ph=new(window.AudioContext||window.webkitAudioContext)),Ph}static setContext(e){Ph=e}},uu=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=La.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){t(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Ne(l),r.manager.itemError(e)}}},jg=new Je,Qg=new Je,$s=new Je,du=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new jt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new jt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,$s.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Qs*t.fov*.5)/t.zoom,o,l;Qg.elements[12]=-i,jg.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,$s.elements[0]=2*t.near/(l-o),$s.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy($s),o=-a*t.aspect-r,l=a*t.aspect-r,$s.elements[0]=2*t.near/(l-o),$s.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy($s)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Qg),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(jg),this.cameraR.matrixWorldNeedsUpdate=!0}},qr=-90,$r=1,xr=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(qr,$r,e,t);i.layers=this.layers,this.add(i);let r=new jt(qr,$r,e,t);r.layers=this.layers,this.add(r);let a=new jt(qr,$r,e,t);a.layers=this.layers,this.add(a);let o=new jt(qr,$r,e,t);o.layers=this.layers,this.add(o);let l=new jt(qr,$r,e,t);l.layers=this.layers,this.add(l);let c=new jt(qr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ul=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=H_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function H_(){this._document.hidden===!1&&this.reset()}var Ys=new P,Uf=new Wt,W_=new P,Zs=new P,Js=new P,fu=class extends bt{constructor(){super(),this.type="AudioListener",this.context=La.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Fl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ys,Uf,W_),Zs.set(0,0,-1).applyQuaternion(Uf),Js.set(0,1,0).applyQuaternion(Uf),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ys.x,n),t.positionY.linearRampToValueAtTime(Ys.y,n),t.positionZ.linearRampToValueAtTime(Ys.z,n),t.forwardX.linearRampToValueAtTime(Zs.x,n),t.forwardY.linearRampToValueAtTime(Zs.y,n),t.forwardZ.linearRampToValueAtTime(Zs.z,n),t.upX.linearRampToValueAtTime(Js.x,n),t.upY.linearRampToValueAtTime(Js.y,n),t.upZ.linearRampToValueAtTime(Js.z,n)}else t.setPosition(Ys.x,Ys.y,Ys.z),t.setOrientation(Zs.x,Zs.y,Zs.z,Js.x,Js.y,Js.z)}},Ol=class extends bt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){xe("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){xe("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){xe("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){xe("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){xe("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(xe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){xe("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(xe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Ks=new P,e0=new Wt,X_=new P,js=new P,pu=class extends Ol{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ks,e0,X_),js.set(0,0,1).applyQuaternion(e0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ks.x,n),t.positionY.linearRampToValueAtTime(Ks.y,n),t.positionZ.linearRampToValueAtTime(Ks.z,n),t.orientationX.linearRampToValueAtTime(js.x,n),t.orientationY.linearRampToValueAtTime(js.y,n),t.orientationZ.linearRampToValueAtTime(js.z,n)}else t.setPosition(Ks.x,Ks.y,Ks.z),t.setOrientation(js.x,js.y,js.z)}},mu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},kl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Wt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Gp="\\[\\]\\.:\\/",q_=new RegExp("["+Gp+"]","g"),Vp="[^"+Gp+"]",$_="[^"+Gp.replace("\\.","")+"]",Y_=/((?:WC+[\/:])*)/.source.replace("WC",Vp),Z_=/(WCOD+)?/.source.replace("WCOD",$_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vp),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vp),j_=new RegExp("^"+Y_+Z_+J_+K_+"$"),Q_=["material","materials","bones","map"],Ih=["__proto__","constructor","prototype"],Zf=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(e){let t=j_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Q_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ih.includes(n)||Ih.includes(t.objectIndex)||Ih.includes(i)||Ih.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Zf;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ci(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(d);for(let g=0,m=a;g!==m;++g)r[g].push(new yt(d,n[g],i[g]))}else if(p<c){o=e[p];let g=--c,m=e[g];t[m.uuid]=p,e[p]=m,t[f]=g,e[g]=d;for(let x=0,v=a;x!==v;++x){let y=r[x],b=y[g],E=y[p];y[p]=b,E===void 0&&(E=new yt(d,n[x],i[x])),y[g]=E}}else e[p]!==o&&Ne("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let f=0,p=i;f!==p;++f){let g=n[f],m=g[u],x=g[h];g[h]=m,g[u]=x}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let d=--r,f=e[d],p=--a,g=e[p];u!==d&&(t[f.uuid]=u),e[u]=f,d!==p&&(t[g.uuid]=d),e[d]=g,e.pop();for(let m=0,x=i;m!==x;++m){let v=n[m],y=v[d],b=v[p];v[u]=y,v[d]=b,v.pop()}}else{let d=--a,f=e[d];u!==d&&(t[f.uuid]=u),e[u]=f,e.pop();for(let p=0,g=i;p!==g;++p){let m=n[p];m[u]=m[d],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(u);for(let d=h,f=l.length;d!==f;++d){let p=l[d];u[d]=new yt(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Bl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:xs,endingEnd:xs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Sp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case dd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Tc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===wp;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Mp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=vs,i.endingEnd=vs):(e?i.endingStart=this.zeroSlopeAtStart?vs:xs:i.endingStart=ta,t?i.endingEnd=this.zeroSlopeAtEnd?vs:xs:i.endingEnd=ta),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},ey=new Float32Array(1),xu=class extends Un{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=i[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;p=new kl(yt.create(n,f,g),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Aa(new Float32Array(2),new Float32Array(2),1,ey),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Is.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Tc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Bl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Is.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},vu=class extends aa{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ir(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},_u=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},ty=0,yu=class extends Un{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:ty++}),this.name="",this.usage=Ac,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},bu=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},t0=new Je,Mu=class{constructor(e,t,n=0,i=1/0){this.ray=new ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return t0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(t0),this}intersectObject(e,t=!0,n=[]){return Jf(e,this,n,t),n.sort(n0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jf(e[i],this,n,t);return n.sort(n0),n}};function n0(s,e){return s.distance-e.distance}function Jf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Jf(r[a],e,t,!0)}}var Su=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,xe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},wu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Tu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},$p=class $p{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};$p.prototype.isMatrix2=!0;var Au=$p,i0=new te,zl=class{constructor(e=new te(1/0,1/0),t=new te(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=i0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,i0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},s0=new P,Lh=new P,Yr=new P,Zr=new P,Ff=new P,ny=new P,iy=new P,Eu=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){s0.subVectors(e,this.start),Lh.subVectors(this.end,this.start);let n=Lh.dot(Lh);if(n===0)return 0;let r=Lh.dot(s0)/n;return t&&(r=Ye(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=ny,n=iy){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Yr.subVectors(c,o),Zr.subVectors(h,l),Ff.subVectors(o,l);let u=Yr.dot(Yr),d=Zr.dot(Zr),f=Zr.dot(Ff);if(u<=i&&d<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=i)r=0,a=f/d,a=Ye(a,0,1);else{let p=Yr.dot(Ff);if(d<=i)a=0,r=Ye(-p/u,0,1);else{let g=Yr.dot(Zr),m=u*d-g*g;m!==0?r=Ye((g*f-p*d)/m,0,1):r=0,a=(g*r+f)/d,a<0?(a=0,r=Ye(-p/u,0,1)):a>1&&(a=1,r=Ye((g-p)/u,0,1))}}return t.copy(o).addScaledVector(Yr,r),n.copy(l).addScaledVector(Zr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},r0=new P,Ru=class extends bt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new et,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Se(i,3));let r=new rn({fog:!1,toneMapped:!1});this.cone=new qn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),r0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(r0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},gs=new P,Dh=new Je,Of=new Je,Cu=class extends qn{constructor(e){let t=bx(e),n=new et,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Se(i,3)),n.setAttribute("color",new Se(r,3));let a=new rn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new we(255),l=new we(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Of.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Dh.multiplyMatrices(Of,o.matrixWorld),gs.setFromMatrixPosition(Dh),i.setXYZ(a,gs.x,gs.y,gs.z),Dh.multiplyMatrices(Of,o.parent.matrixWorld),gs.setFromMatrixPosition(Dh),i.setXYZ(a+1,gs.x,gs.y,gs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function bx(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...bx(s.children[t]));return e}var Pu=class extends Ut{constructor(e,t,n){let i=new Cs(t,4,2),r=new ii({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},sy=new P,a0=new we,o0=new we,Iu=class extends bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Rs(t);i.rotateY(Math.PI*.5),this.material=new ii({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new wt(a,3)),this.add(new Ut(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");a0.copy(this.light.color),o0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?a0:o0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(sy.setFromMatrixPosition(this.light.matrixWorld).negate())}},Lu=class extends qn{constructor(e=10,t=10,n=4473924,i=8947848){n=new we(n),i=new we(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let g=d===r?n:i;g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3}let h=new et;h.setAttribute("position",new Se(l,3)),h.setAttribute("color",new Se(c,3));let u=new rn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Du=class extends qn{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new we(r),a=new we(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),f=Math.sin(d)*e,p=Math.cos(d)*e;o.push(0,0,0),o.push(f,0,p);let g=u&1?r:a;l.push(g.r,g.g,g.b),l.push(g.r,g.g,g.b)}for(let u=0;u<n;u++){let d=u&1?r:a,f=e-e/n*u;for(let p=0;p<i;p++){let g=p/i*(Math.PI*2),m=Math.sin(g)*f,x=Math.cos(g)*f;o.push(m,0,x),l.push(d.r,d.g,d.b),g=(p+1)/i*(Math.PI*2),m=Math.sin(g)*f,x=Math.cos(g)*f,o.push(m,0,x),l.push(d.r,d.g,d.b)}}let c=new et;c.setAttribute("position",new Se(o,3)),c.setAttribute("color",new Se(l,3));let h=new rn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},l0=new P,Nh=new P,c0=new P,Nu=class extends bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new et;i.setAttribute("position",new Se([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new rn({fog:!1,toneMapped:!1});this.lightPlane=new yi(i,r),this.add(this.lightPlane),i=new et,i.setAttribute("position",new Se([0,0,0,0,0,1],3)),this.targetLine=new yi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),l0.setFromMatrixPosition(this.light.matrixWorld),Nh.setFromMatrixPosition(this.light.target.matrixWorld),c0.subVectors(Nh,l0),this.lightPlane.lookAt(Nh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Nh),this.targetLine.scale.z=c0.length()}},Uh=new P,Gt=new mr,Uu=class extends qn{constructor(e){let t=new et,n=new rn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,g){l(p),l(g)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Se(i,3)),t.setAttribute("color",new Se(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new we(16755200),h=new we(16711680),u=new we(43775),d=new we(16777215),f=new we(3355443);this.setColors(c,h,u,d,f)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(Gt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Nn)r=-1,a=1;else if(this.camera.coordinateSystem===ys)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ht("c",t,e,Gt,0,0,r),Ht("t",t,e,Gt,0,0,a),Ht("n1",t,e,Gt,-n,-i,r),Ht("n2",t,e,Gt,n,-i,r),Ht("n3",t,e,Gt,-n,i,r),Ht("n4",t,e,Gt,n,i,r),Ht("f1",t,e,Gt,-n,-i,a),Ht("f2",t,e,Gt,n,-i,a),Ht("f3",t,e,Gt,-n,i,a),Ht("f4",t,e,Gt,n,i,a),Ht("u1",t,e,Gt,n*.7,i*1.1,r),Ht("u2",t,e,Gt,-n*.7,i*1.1,r),Ht("u3",t,e,Gt,0,i*2,r),Ht("cf1",t,e,Gt,-n,0,a),Ht("cf2",t,e,Gt,n,0,a),Ht("cf3",t,e,Gt,0,-i,a),Ht("cf4",t,e,Gt,0,i,a),Ht("cn1",t,e,Gt,-n,0,r),Ht("cn2",t,e,Gt,n,0,r),Ht("cn3",t,e,Gt,0,-i,r),Ht("cn4",t,e,Gt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ht(s,e,t,n,i,r,a){Uh.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Uh.x,Uh.y,Uh.z)}}var Fh=new Qt,Fu=class extends qn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new et;r.setIndex(new wt(n,1)),r.setAttribute("position",new wt(i,3)),super(r,new rn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Fh.setFromObject(this.object),Fh.isEmpty())return;let e=Fh.min,t=Fh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ou=class extends qn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new et;r.setIndex(new wt(n,1)),r.setAttribute("position",new Se(i,3)),super(r,new rn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ku=class extends yi{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new et;a.setAttribute("position",new Se(r,3)),a.computeBoundingSphere(),super(a,new rn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new et;l.setAttribute("position",new Se(o,3)),l.computeBoundingSphere(),this.add(new Ut(l,new ii({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},h0=new P,Oh,kf,Bu=class extends bt{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Oh===void 0&&(Oh=new et,Oh.setAttribute("position",new Se([0,0,0,0,1,0],3)),kf=new ga(.5,1,5,1),kf.translate(0,-.5,0)),this.position.copy(t),this.line=new yi(Oh,new rn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ut(kf,new ii({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{h0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(h0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},zu=class extends qn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new et;i.setAttribute("position",new Se(t,3)),i.setAttribute("color",new Se(n,3));let r=new rn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new we,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Gu=class{constructor(){this.type="ShapePath",this.color=new we,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new As,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],g=c[f];p.y>l.y!=g.y>l.y&&l.x<(g.x-p.x)*(l.y-p.y)/(g.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new te);if(e(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let g=l[p],m=l[(p+1)%f];if(g.y>u!=m.y>u){let x=g.x+(u-g.y)*(m.x-g.x)/(m.y-g.y);d.push(x)}}return d.length>1&&(d.sort((p,g)=>p-g),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(xe('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ni.area(c);if(h===0)continue;let u=new zl;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Es;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new As;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Vu=class extends Un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ji=ry();function ry(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function ay(s){Math.abs(s)>65504&&xe("DataUtils.toHalfFloat(): Value out of range."),s=Ye(s,-65504,65504),Ji.floatView[0]=s;let e=Ji.uint32View[0],t=e>>23&511;return Ji.baseTable[t]+((e&8388607)>>Ji.shiftTable[t])}function oy(s){let e=s>>10;return Ji.uint32View[0]=Ji.mantissaTable[Ji.offsetTable[e]+(s&1023)]+Ji.exponentTable[e],Ji.floatView[0]}var Hu=class{static toHalfFloat(e){return ay(e)}static fromHalfFloat(e){return oy(e)}};function ly(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function cy(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function hy(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function vd(s,e,t,n){let i=uy(n);switch(t){case hd:return s*e;case ql:return s*e/i.components*i.byteLength;case Fa:return s*e/i.components*i.byteLength;case ss:return s*e*2/i.components*i.byteLength;case $l:return s*e*2/i.components*i.byteLength;case ud:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case Yl:return s*e*4/i.components*i.byteLength;case Oa:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jl:case jl:return Math.max(s,16)*Math.max(e,8)/4;case Zl:case Kl:return Math.max(s,8)*Math.max(e,8)/2;case Ql:case ec:case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tc:case Ga:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _c:case yc:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Va:case wc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(s){switch(s){case In:case ad:return{byteLength:1,components:1};case Mr:case od:case li:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Yn:case Hl:case dn:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Wu=class{static contain(e,t){return ly(e,t)}static cover(e,t){return cy(e,t)}static fill(e){return hy(e)}static getByteLength(e,t,n,i){return vd(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hx(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dy(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let g=d[f],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var fy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,py=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,my=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_y=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,My=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ty=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ay=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ey=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Oy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,By=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ib=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ab=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ub=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ab=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ub=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Vb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_M=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,AM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,EM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,DM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,NM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,OM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,GM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,WM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:fy,alphahash_pars_fragment:py,alphamap_fragment:my,alphamap_pars_fragment:gy,alphatest_fragment:xy,alphatest_pars_fragment:vy,aomap_fragment:_y,aomap_pars_fragment:yy,batching_pars_vertex:by,batching_vertex:My,begin_vertex:Sy,beginnormal_vertex:wy,bsdfs:Ty,iridescence_fragment:Ay,bumpmap_pars_fragment:Ey,clipping_planes_fragment:Ry,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:Py,clipping_planes_vertex:Iy,color_fragment:Ly,color_pars_fragment:Dy,color_pars_vertex:Ny,color_vertex:Uy,common:Fy,defaultnormal_vertex:Oy,displacementmap_pars_vertex:ky,displacementmap_vertex:By,emissivemap_fragment:zy,emissivemap_pars_fragment:Gy,colorspace_fragment:Vy,colorspace_pars_fragment:Hy,envmap_fragment:Wy,envmap_common_pars_fragment:Xy,envmap_pars_fragment:qy,envmap_pars_vertex:$y,envmap_physical_pars_fragment:sb,envmap_vertex:Yy,fog_vertex:Zy,fog_pars_vertex:Jy,fog_fragment:Ky,fog_pars_fragment:jy,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:eb,lights_lambert_fragment:tb,lights_lambert_pars_fragment:nb,lights_pars_begin:ib,lights_toon_fragment:rb,lights_toon_pars_fragment:ab,lights_phong_fragment:ob,lights_phong_pars_fragment:lb,lights_physical_fragment:cb,lights_physical_pars_fragment:hb,lights_fragment_begin:ub,lights_fragment_maps:db,lights_fragment_end:fb,lightprobes_pars_fragment:pb,logdepthbuf_fragment:mb,logdepthbuf_pars_fragment:gb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:vb,map_fragment:_b,map_pars_fragment:yb,map_particle_fragment:bb,map_particle_pars_fragment:Mb,metalnessmap_fragment:Sb,metalnessmap_pars_fragment:wb,morphinstance_vertex:Tb,morphcolor_vertex:Ab,morphnormal_vertex:Eb,morphtarget_pars_vertex:Rb,morphtarget_vertex:Cb,normal_fragment_begin:Pb,normal_fragment_maps:Ib,normal_pars_fragment:Lb,normal_pars_vertex:Db,normal_vertex:Nb,normalmap_pars_fragment:Ub,clearcoat_normal_fragment_begin:Fb,clearcoat_normal_fragment_maps:Ob,clearcoat_pars_fragment:kb,iridescence_pars_fragment:Bb,opaque_fragment:zb,packing:Gb,premultiplied_alpha_fragment:Vb,project_vertex:Hb,dithering_fragment:Wb,dithering_pars_fragment:Xb,roughnessmap_fragment:qb,roughnessmap_pars_fragment:$b,shadowmap_pars_fragment:Yb,shadowmap_pars_vertex:Zb,shadowmap_vertex:Jb,shadowmask_pars_fragment:Kb,skinbase_vertex:jb,skinning_pars_vertex:Qb,skinning_vertex:eM,skinnormal_vertex:tM,specularmap_fragment:nM,specularmap_pars_fragment:iM,tonemapping_fragment:sM,tonemapping_pars_fragment:rM,transmission_fragment:aM,transmission_pars_fragment:oM,uv_pars_fragment:lM,uv_pars_vertex:cM,uv_vertex:hM,worldpos_vertex:uM,background_vert:dM,background_frag:fM,backgroundCube_vert:pM,backgroundCube_frag:mM,cube_vert:gM,cube_frag:xM,depth_vert:vM,depth_frag:_M,distance_vert:yM,distance_frag:bM,equirect_vert:MM,equirect_frag:SM,linedashed_vert:wM,linedashed_frag:TM,meshbasic_vert:AM,meshbasic_frag:EM,meshlambert_vert:RM,meshlambert_frag:CM,meshmatcap_vert:PM,meshmatcap_frag:IM,meshnormal_vert:LM,meshnormal_frag:DM,meshphong_vert:NM,meshphong_frag:UM,meshphysical_vert:FM,meshphysical_frag:OM,meshtoon_vert:kM,meshtoon_frag:BM,points_vert:zM,points_frag:GM,shadow_vert:VM,shadow_frag:HM,sprite_vert:WM,sprite_frag:XM},Wa=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ws(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ni(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ds});r.uniforms.tEquirect.value=t;let a=new Ut(i,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=Ct),new xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},bd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Ut(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ai||e.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Md(s,e,t){return new Wa(s,{minFilter:oi,generateMipmaps:e,type:li,colorSpace:na,depthBuffer:t})}function Xa(s,e,t){return new si({name:s,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Sn,blending:Ds,depthTest:!1,depthWrite:!1})}function Mx(s){return Xa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sx(s){return Xa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qM=256,wx=256,$M=512,Jp=class{constructor(e){this._cubeMapGenerator=new bd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ec(6/r),16),qM),o=Math.min(2*a,wx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Md(a,!1,!1),n.texture.minFilter=Ct);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=YM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ai||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ec(i),wx),$M);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Md(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function YM(){return Xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Me={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},wi={basic:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:wn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:wn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new we(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:wn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:wn([Me.points,Me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:wn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:wn([Me.common,Me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:wn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:wn([Me.sprite,Me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:wn([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:wn([Me.lights,Me.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};wi.physical={uniforms:wn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var _d={r:0,b:0,g:0},ZM=new Je,Wx=new Ke;Wx.set(-1,0,0,0,1,0,0,0,1);function JM(s,e,t,n,i,r){let a=new we(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function g(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let _=S.mapping;(_===ai||_===Oi||_===yr||_===br)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){let S=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let w=E.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Jp(s)),_.renderTarget=p.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function x(E){let S=!1,_=g(E);_===null?y(a,o):_&&_.isColor&&(y(_,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,S){let _=g(S);_&&_.isCubeTexture?(c===void 0&&(c=new Ut(new Ni(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Sr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wx),c.material.toneMapped=ht.getTransfer(_.colorSpace)!==_t,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new ts(2,2),new si({name:"BackgroundMaterial",uniforms:Sr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,S){E.getRGB(_d,kp(s)),t.buffers.color.setClear(_d.r,_d.g,_d.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,y(a,o)},render:x,addToRenderList:v,dispose:b}}function KM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,O,N,k,V){let $=!1,H=u(D,k,N,O);r!==H&&(r=H,c(r.object)),$=f(D,k,N,V),$&&p(D,k,N,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(D,O,N,k),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,O,N,k){let V=k.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let H=D.isInstancedMesh===!0?D.id:0,Q=$[H];Q===void 0&&(Q={},$[H]=Q);let X=Q[N.id];X===void 0&&(X={},Q[N.id]=X);let ee=X[V];return ee===void 0&&(ee=d(l()),X[V]=ee),ee}function d(D){let O=[],N=[],k=[];for(let V=0;V<t;V++)O[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,O,N,k){let V=r.attributes,$=O.attributes,H=0,Q=N.getAttributes();for(let X in Q)if(Q[X].location>=0){let ue=V[X],Ae=$[X];if(Ae===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Ae=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Ae=D.instanceColor)),ue===void 0||ue.attribute!==Ae||Ae&&ue.data!==Ae.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function p(D,O,N,k){let V={},$=O.attributes,H=0,Q=N.getAttributes();for(let X in Q)if(Q[X].location>=0){let ue=$[X];ue===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor));let Ae={};Ae.attribute=ue,ue&&ue.data&&(Ae.data=ue.data),V[X]=Ae,H++}r.attributes=V,r.attributesNum=H,r.index=k}function g(){let D=r.newAttributes;for(let O=0,N=D.length;O<N;O++)D[O]=0}function m(D){x(D,0)}function x(D,O){let N=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;N[D]=1,k[D]===0&&(s.enableVertexAttribArray(D),k[D]=1),V[D]!==O&&(s.vertexAttribDivisor(D,O),V[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let N=0,k=O.length;N<k;N++)O[N]!==D[N]&&(s.disableVertexAttribArray(N),O[N]=0)}function y(D,O,N,k,V,$,H){H===!0?s.vertexAttribIPointer(D,O,N,V,$):s.vertexAttribPointer(D,O,N,k,V,$)}function b(D,O,N,k){g();let V=k.attributes,$=N.getAttributes(),H=O.defaultAttributeValues;for(let Q in $){let X=$[Q];if(X.location>=0){let ee=V[Q];if(ee===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),ee!==void 0){let ue=ee.normalized,Ae=ee.itemSize,tt=e.get(ee);if(tt===void 0)continue;let Y=tt.buffer,ve=tt.type,Re=tt.bytesPerElement,Ve=ve===s.INT||ve===s.UNSIGNED_INT||ee.gpuType===Hl;if(ee.isInterleavedBufferAttribute){let _e=ee.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Dt=ee.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Xe=0;Xe<X.locationSize;Xe++)x(X.location+Xe,_e.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Xe=0;Xe<X.locationSize;Xe++)m(X.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Xe=0;Xe<X.locationSize;Xe++)y(X.location+Xe,Ae/X.locationSize,ve,ue,He*Re,(Dt+Ae/X.locationSize*Xe)*Re,Ve)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)x(X.location+_e,ee.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let _e=0;_e<X.locationSize;_e++)y(X.location+_e,Ae/X.locationSize,ve,ue,Ae*Re,Ae/X.locationSize*_e*Re,Ve)}}else if(H!==void 0){let ue=H[Q];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(X.location,ue);break;case 3:s.vertexAttrib3fv(X.location,ue);break;case 4:s.vertexAttrib4fv(X.location,ue);break;default:s.vertexAttrib1fv(X.location,ue)}}}}v()}function E(){I();for(let D in n){let O=n[D];for(let N in O){let k=O[N];for(let V in k){let $=k[V];for(let H in $)h($[H].object),delete $[H];delete k[V]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let N in O){let k=O[N];for(let V in k){let $=k[V];for(let H in $)h($[H].object),delete $[H];delete k[V]}}delete n[D.id]}function _(D){for(let O in n){let N=n[O];for(let k in N){let V=N[k];if(V[D.id]===void 0)continue;let $=V[D.id];for(let H in $)h($[H].object),delete $[H];delete V[D.id]}}}function w(D){for(let O in n){let N=n[O],k=D.isInstancedMesh===!0?D.id:0,V=N[k];if(V!==void 0){for(let $ in V){let H=V[$];for(let Q in H)h(H[Q].object),delete H[Q];delete V[$]}delete N[k],Object.keys(N).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function jM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function QM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Cn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==In&&_!==dn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:E,samples:S}}function eS(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ti,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,b=x.clippingState||null;l.value=b,b=h(p,d,y,f);for(let E=0;E!==y;++E)b[E]=t[E];x.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,b=f;y!==g;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Tx=256,tS=3,nS=20,Xx=256,qx=16,iS=3,sS=new P,rS=new we,Pc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=sS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(rS));let m=new xr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tx,Ec(e))}_fromTexture(e,t){e.mapping===ai||e.mapping===Oi?this._setSize(e.image.length===0?Tx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Md(e,!1,!1),n=Math.log2(e)-tS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aS(),this._integrationMaterial=oS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-iS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function aS(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oS(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lS(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yr||f===br)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Wa(p.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===yr||f===br,g=f===ai||f===Oi;if(p||g){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Pc(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Pc(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===yr?d.mapping=ai:f===br&&(d.mapping=Oi),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function hS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&hn("WebGLRenderer: "+n+" extension not supported."),i}}}function uS(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,y=m.count>=65535?la:oa,b=new y(Math.ceil(v/3)*6,1),E=b.array;if(g!==null){let _=g.array;x=g.version;for(let w=0,I=0;w<v;w+=3){let R=_[w+0],D=_[w+1],O=_[w+2];E[I++]=R,E[I++]=D,E[I++]=D,E[I++]=O,E[I++]=O,E[I++]=R}}else{x=m.version;for(let _=0,w=0;_<v;_+=3){let I=_+0,R=_+1,D=_+2;E[w++]=I,E[w++]=R,E[w++]=R,E[w++]=D,E[w++]=D,E[w++]=I}}b.version=x;let S=r.get(p);S&&e.remove(S),r.set(p,b)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function dS(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fS(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function pS(s,e,t){let n=new WeakMap,i=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let b=o.attributes.position.count*y,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*u),_=new nr(S,b,E,u);_.type=dn,_.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let D=m[R],O=x[R],N=v[R],k=b*E*4*R;for(let V=0;V<D.count;V++){let $=V*w;f===!0&&(i.fromBufferAttribute(D,V),S[k+$+0]=i.x,S[k+$+1]=i.y,S[k+$+2]=i.z,S[k+$+3]=0),p===!0&&(i.fromBufferAttribute(O,V),S[k+$+4]=i.x,S[k+$+5]=i.y,S[k+$+6]=i.z,S[k+$+7]=0),g===!0&&(i.fromBufferAttribute(N,V),S[k+$+8]=i.x,S[k+$+9]=i.y,S[k+$+10]=i.z,S[k+$+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new te(b,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function mS(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gS={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function xS(s,e,t,n,i,r){let a=new Mn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new et;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let u=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(h,u),f=new gr(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,v=null,y=[],b=!1,E=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let w=0;w<y.length;w++){let I=y[w];I.setSize&&I.setSize(S,_)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let _=a.width,w=a.height;y.length>0&&o===null&&(o=new Mn(_,w,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,w,{type:li,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&y.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Di(_,w),r===!0&&(c.format=Si,c.type=Us)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<y.length;R++){let D=y[R];D.setSize&&D.setSize(_,w),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===Mi&&y.length===0)return!1;if(v=_,_!==null){let w=_.width,I=_.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return b===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Mi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=x,m=!0;let _=performance.now(),w=(_-E)/1e3;E=_;let I=a,R=o;for(let D=0;D<y.length;D++){let O=y[D];O.enabled!==!1&&(O.render(S,R,I,w),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,u.defines={},ht.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let D=gS[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var $x=new Vt,Yx=new Di(1,1),Zx=new pa(1),Jx=new nr,Kx=new ir,jx=new ws,Ax=[],Ex=[],Rx=new Float32Array(16),Cx=new Float32Array(9),Px=new Float32Array(4);function qa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ax[i];if(r===void 0&&(r=new Float32Array(i),Ax[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function en(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function tn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Sd(s,e){let t=Ex[e];t===void 0&&(t=new Int32Array(e),Ex[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function vS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _S(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2fv(this.addr,e),tn(t,e)}}function yS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;s.uniform3fv(this.addr,e),tn(t,e)}}function bS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4fv(this.addr,e),tn(t,e)}}function MS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Px.set(n),s.uniformMatrix2fv(this.addr,!1,Px),tn(t,n)}}function SS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Cx.set(n),s.uniformMatrix3fv(this.addr,!1,Cx),tn(t,n)}}function wS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Rx.set(n),s.uniformMatrix4fv(this.addr,!1,Rx),tn(t,n)}}function TS(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function AS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2iv(this.addr,e),tn(t,e)}}function ES(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3iv(this.addr,e),tn(t,e)}}function RS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4iv(this.addr,e),tn(t,e)}}function CS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function PS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2uiv(this.addr,e),tn(t,e)}}function IS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3uiv(this.addr,e),tn(t,e)}}function LS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4uiv(this.addr,e),tn(t,e)}}function wd(s){return s.version===0&&(s.compareFunction=md,s.needsUpdate=!0),s}function DS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wd(Yx):r=$x,t.setTexture2D(e||r,i)}function NS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kx,i)}function US(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wd(Zx):r=jx,t.setTextureCube(e||r,i)}function FS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jx,i)}function OS(s){switch(s){case 5126:return vS;case 35664:return _S;case 35665:return yS;case 35666:return bS;case 35674:return MS;case 35675:return SS;case 35676:return wS;case 5124:case 35670:return TS;case 35667:case 35671:return AS;case 35668:case 35672:return ES;case 35669:case 35673:return RS;case 5125:return CS;case 36294:return PS;case 36295:return IS;case 36296:return LS;case 35678:case 36198:case 36298:case 36306:case 35682:return DS;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return FS}}function kS(s,e){s.uniform1fv(this.addr,e)}function BS(s,e){let t=qa(e,this.size,2);s.uniform2fv(this.addr,t)}function zS(s,e){let t=qa(e,this.size,3);s.uniform3fv(this.addr,t)}function GS(s,e){let t=qa(e,this.size,4);s.uniform4fv(this.addr,t)}function VS(s,e){let t=qa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function HS(s,e){let t=qa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function WS(s,e){let t=qa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function XS(s,e){s.uniform1iv(this.addr,e)}function qS(s,e){s.uniform2iv(this.addr,e)}function $S(s,e){s.uniform3iv(this.addr,e)}function YS(s,e){s.uniform4iv(this.addr,e)}function ZS(s,e){s.uniform1uiv(this.addr,e)}function JS(s,e){s.uniform2uiv(this.addr,e)}function KS(s,e){s.uniform3uiv(this.addr,e)}function jS(s,e){s.uniform4uiv(this.addr,e)}function QS(s,e,t){let n=this.cache,i=e.length,r=Sd(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=wd(Yx):a=$x;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function e2(s,e,t){let n=this.cache,i=e.length,r=Sd(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Kx,r[a])}function t2(s,e,t){let n=this.cache,i=e.length,r=Sd(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=wd(Zx):a=jx;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function n2(s,e,t){let n=this.cache,i=e.length,r=Sd(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jx,r[a])}function i2(s){switch(s){case 5126:return kS;case 35664:return BS;case 35665:return zS;case 35666:return GS;case 35674:return VS;case 35675:return HS;case 35676:return WS;case 5124:case 35670:return XS;case 35667:case 35671:return qS;case 35668:case 35672:return $S;case 35669:case 35673:return YS;case 5125:return ZS;case 36294:return JS;case 36295:return KS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return QS;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}var Kp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=OS(t.type)}},jp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i2(t.type)}},Qp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Yp=/(\w+)(\])?(\[|\.)?/g;function Ix(s,e){s.seq.push(e),s.map[e.id]=e}function s2(s,e,t){let n=s.name,i=n.length;for(Yp.lastIndex=0;;){let r=Yp.exec(n),a=Yp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ix(t,c===void 0?new Kp(o,s,e):new jp(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Qp(o),Ix(t,u)),t=u}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);s2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Lx(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var r2=37297,a2=0;function o2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dx=new Ke;function l2(s){ht._getMatrix(Dx,ht.workingColorSpace,s);let e=`mat3( ${Dx.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case ia:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nx(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o2(s.getShaderSource(e),o)}else return r}function c2(s,e){let t=l2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h2={[ju]:"Linear",[Qu]:"Reinhard",[ed]:"Cineon",[td]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function u2(s,e){let t=h2[e];return t===void 0?(xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yd=new P;function d2(){ht.getLuminanceCoefficients(yd);let s=yd.x.toFixed(4),e=yd.y.toFixed(4),t=yd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function p2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Cc(s){return s!==""}function Ux(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function em(s){return s.replace(g2,x2)}function x2(s,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return em(t)}var v2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ox(s){return s.replace(v2,_2)}function _2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kx(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var y2={[Da]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function b2(s){return y2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M2={[Oi]:"ENVMAP_MODE_REFRACTION"};function S2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":M2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w2={[Na]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function T2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":w2[s.combine]||"ENVMAP_BLENDING_NONE"}function A2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=b2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S2(t),u=T2(t),d=f2(t),f=p2(r),p=i.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Cc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Cc).join(`
`),m.length>0&&(m+=`
`)):(g=[kx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),m=[kx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?st.tonemapping_pars_fragment:"",t.toneMapping!==Mi?u2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,c2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cc).join(`
`)),a=em(a),a=Ux(a,t),a=Fx(a,t),o=em(o),o=Ux(o,t),o=Fx(o,t),a=Ox(a),o=Ox(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+a,y=x+m+o,b=Lx(i,i.VERTEX_SHADER,v),E=Lx(i,i.FRAGMENT_SHADER,y);i.attachShader(p,b),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(b)||"",N=i.getShaderInfoLog(E)||"",k=D.trim(),V=O.trim(),$=N.trim(),H=!0,Q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,E);else{let X=Nx(i,b,"vertex"),ee=Nx(i,E,"fragment");Ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+X+`
`+ee)}else k!==""?xe("WebGLProgram: Program Info Log:",k):(V===""||$==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:k,vertexShader:{log:V,prefix:g},fragmentShader:{log:$,prefix:m}})}i.deleteShader(b),i.deleteShader(E),_=new Ha(i,p),w=m2(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,r2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var E2=0,tm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nm(e),t.set(e,n)),n}},nm=class{constructor(e){this.id=E2++,this.code=e,this.usedTimes=0}};function R2(s){return s===ss||s===Ga||s===Va}function C2(s,e,t,n,i,r){let a=new sr,o=new tm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,I,R,D,O){let N=R.fog,k=D.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||V,$),Q=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&xe("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=ee!==void 0?ee.length:0,Ae=0;k.morphAttributes.position!==void 0&&(Ae=1),k.morphAttributes.normal!==void 0&&(Ae=2),k.morphAttributes.color!==void 0&&(Ae=3);let tt,Y,ve,Re;if(Q){let be=wi[Q];tt=be.vertexShader,Y=be.fragmentShader}else{tt=_.vertexShader,Y=_.fragmentShader;let be=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,be,rt),ve=be.id,Re=rt.id}let Ve=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,Xe=!!_.map,at=!!_.matcap,pt=!!H,j=pt&&H.isPMREMTexture===!0,ce=!!_.aoMap,ae=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,nt=!!_.displacementMap,ke=!!_.emissiveMap,ot=!!_.metalnessMap,dt=!!_.roughnessMap,xt=_.anisotropy>0,F=_.clearcoat>0,Xt=_.diffuseRoughness>0,lt=_.dispersion>0,Tt=_.retroreflectivity>0,oe=_.iridescence>0,Bt=_.sheen>0,qe=_.transmission>0,Qe=xt&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,T=F&&!!_.clearcoatNormalMap,B=F&&!!_.clearcoatRoughnessMap,ne=Xt&&!!_.diffuseRoughnessMap,K=oe&&!!_.iridescenceMap,le=oe&&!!_.iridescenceThicknessMap,de=Bt&&!!_.sheenColorMap,Z=Bt&&!!_.sheenRoughnessMap,J=!!_.specularMap,he=!!_.specularColorMap,Pe=!!_.specularIntensityMap,L=qe&&!!_.transmissionMap,q=qe&&!!_.thicknessMap,ie=!!_.gradientMap,re=!!_.alphaMap,ge=_.alphaTest>0,ye=!!_.alphaHash,Ze=!!_.extensions,se=Mi;_.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(se=s.toneMapping);let it=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:tt,fragmentShader:Y,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:Ve===null?s.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:at,envMap:pt,envMapMode:pt&&H.mapping,envMapPMREM:j,envMapMaxLod:j?it.length-1:null,envMapSize:j?it[0].width:null,aoMap:ce,lightMap:ae,bumpMap:Ee,normalMap:me,displacementMap:nt,emissiveMap:ke,normalMapObjectSpace:me&&_.normalMapType===Ap,normalMapTangentSpace:me&&_.normalMapType===ki,packedNormalMap:me&&_.normalMapType===ki&&R2(_.normalMap.format),metalnessMap:ot,roughnessMap:dt,anisotropy:xt,anisotropyMap:Qe,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:Xt,diffuseRoughnessMap:ne,dispersion:lt,retroreflection:Tt,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:le,sheen:Bt,sheenColorMap:de,sheenRoughnessMap:Z,specularMap:J,specularColorMap:he,specularIntensityMap:Pe,transmission:qe,transmissionMap:L,thicknessMap:q,gradientMap:ie,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:ge,alphaHash:ye,combine:_.combine,mapUv:Xe&&f(_.map.channel),aoMapUv:ce&&f(_.aoMap.channel),lightMapUv:ae&&f(_.lightMap.channel),bumpMapUv:Ee&&f(_.bumpMap.channel),normalMapUv:me&&f(_.normalMap.channel),displacementMapUv:nt&&f(_.displacementMap.channel),emissiveMapUv:ke&&f(_.emissiveMap.channel),metalnessMapUv:ot&&f(_.metalnessMap.channel),roughnessMapUv:dt&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:he&&f(_.specularColorMap.channel),specularIntensityMapUv:Pe&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:re&&f(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||xt),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Xe||re),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$n,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function g(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(w,_),x(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],I;if(w){let R=wi[w];I=Bp.clone(R.uniforms)}else I=_.uniforms;return I}function y(_,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new A2(s,w,_,i),c.push(I),h.set(w,I)),I}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:S}}function P2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function I2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Bx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zx(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,g,m,x){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=x),e++,v}function l(d,f,p,g,m,x,v){v.reversedDepth===!0&&(m=-m);let y=o(d,f,p,g,m,x);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function c(d,f,p,g,m,x){let v=o(d,f,p,g,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||I2),n.length>1&&n.sort(f||Bx),i.length>1&&i.sort(f||Bx)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function L2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new zx,s.set(n,[a])):i>=r.length?(a=new zx,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function D2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new we};break;case"SpotLight":t={position:new P,direction:new P,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function N2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var U2=0;function F2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function O2(s){let e=new D2,t=N2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new Je,a=new Je;function o(c){let h=0,u=0,d=0,f=0,p=0,g=0,m=0,x=0,v=0,y=0,b=0,E=0,S=0,_=0,w=0,I=0;c.sort(F2);for(let D=0,O=c.length;D<O;D++){let N=c[D],k=N.color,V=N.intensity,$=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ss?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,ee=t.get(N);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=H;let ue=X.getViewportCount();for(let Ae=0;Ae<ue;Ae++)n.sunShadowMatrix[g+Ae]=X.getMatrix(Ae),n.sunShadowCascade[g+Ae]=X._cascadeData[Ae];g+=ue,p++}n.sun[f]=Q,f++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,ee=t.get(N);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=Q,m++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(k).multiplyScalar(V),Q.distance=$,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[v]=Q;let X=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,X.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=X.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=H,_++}v++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(k).multiplyScalar(V),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=Q,y++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let X=N.shadow,ee=t.get(N);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,n.pointShadow[x]=ee,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=N.shadow.matrix,S++}n.point[x]=Q,x++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(V),Q.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[b]=Q,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==b||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=x,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=b,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=w,n.version=U2++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),u++}else if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(x),d++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Gx(s){let e=new O2(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gx(s),e.set(i,[o])):r>=a.length?(o=new Gx(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,G2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],V2=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Vx=new Je,Rc=new P,Zp=new P;function H2(s,e,t){let n=new Li,i=new te,r=new te,a=new gt,o=new wa,l=new Ta,c={},h=t.maxTextureSize,u={[is]:Sn,[Sn]:is,[$n]:$n},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:B2,fragmentShader:z2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new et;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ut(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let x=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ep&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Ds),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=x!==this.type;N&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=S.length;k<V;k++){let $=S[k],H=$.shadow;if(H===void 0){xe("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Q=H.getFrameExtents();i.multiply(Q),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===vr){if($.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mn(i.x,i.y,{format:ss,type:li,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Di(i.x,i.y,dn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=_i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et}else $.isPointLight?(H.map=new Wa(i.x),H.map.depthTexture=new pa(i.x,Yn)):(H.map=new Mn(i.x,i.y),H.map.depthTexture=new Di(i.x,i.y,Yn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=_i,this.type===Da?(H.map.depthTexture.compareFunction=X?pd:fd,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,w);let ue=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Ae=0;Ae<ee;Ae++){let tt=H.getCamera(Ae);if($.isPointLight){let Y=H.camera,ve=H.matrix,Re=$.distance||Y.far;Re!==Y.far&&(Y.far=Re,Y.updateProjectionMatrix()),Rc.setFromMatrixPosition($.matrixWorld),Y.position.copy(Rc),Zp.copy(Y.position),Zp.add(G2[Ae]),Y.up.copy(V2[Ae]),Y.lookAt(Zp),Y.updateMatrixWorld(),ve.makeTranslation(-Rc.x,-Rc.y,-Rc.z),Vx.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Vx,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Ae),s.clear();else{Ae===0&&(s.setRenderTarget(H.map),s.clear());let Y=H.getViewport(Ae);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=H.getFrustum(Ae),b(_,w,tt,$,ue,this.type)}H.isPointLightShadow!==!0&&this.type===vr&&v(H,w),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,D)};function v(S,_){let w=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mn(i.x,i.y,{format:ss,type:li}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,w,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,w,f,g,null)}function y(S,_,w,I){let R=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,N=_.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let V=k[N];V===void 0&&(V=R.clone(),k[N]=V,_.addEventListener("dispose",E)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,I===vr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=w}return R}function b(S,_,w,I,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===vr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let k=e.update(S),V=S.material;if(Array.isArray(V)){let $=k.groups;for(let H=0,Q=$.length;H<Q;H++){let X=$[H],ee=V[X.materialIndex];if(ee&&ee.visible){let ue=y(S,ee,I,D);S.onBeforeShadow(s,S,_,w,k,ue,X),s.renderBufferDirect(w,null,k,ue,S,X),S.onAfterShadow(s,S,_,w,k,ue,X)}}}else if(V.visible){let $=y(S,V,I,D);S.onBeforeShadow(s,S,_,w,k,$,null),s.renderBufferDirect(w,null,k,$,S,null),S.onAfterShadow(s,S,_,w,k,$,null)}}let N=S.children;for(let k=0,V=N.length;k<V;k++)b(N[k],_,w,I,R,D)}function E(S){S.target.removeEventListener("dispose",E);for(let w in c){let I=c[w],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function W2(s,e){function t(){let L=!1,q=new gt,ie=null,re=new gt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!L&&(s.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){L=ge},setClear:function(ge,ye,Ze,se,it){it===!0&&(ge*=se,ye*=se,Ze*=se),q.set(ge,ye,Ze,se),re.equals(q)===!1&&(s.clearColor(ge,ye,Ze,se),re.copy(q))},reset:function(){L=!1,ie=null,re.set(-1,0,0,0)}}}function n(){let L=!1,q=!1,ie=null,re=null,ge=null;return{setReversed:function(ye){if(q!==ye){let Ze=e.get("EXT_clip_control");ye?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),q=ye;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return q},setTest:function(ye){ye?_e(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!L&&(s.depthMask(ye),ie=ye)},setFunc:function(ye){if(q&&(ye=hx[ye]),re!==ye){switch(ye){case To:s.depthFunc(s.NEVER);break;case Ao:s.depthFunc(s.ALWAYS);break;case Eo:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case Ro:s.depthFunc(s.EQUAL);break;case Co:s.depthFunc(s.GEQUAL);break;case Po:s.depthFunc(s.GREATER);break;case Io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=ye}},setLocked:function(ye){L=ye},setClear:function(ye){ge!==ye&&(ge=ye,q&&(ye=1-ye),s.clearDepth(ye))},reset:function(){L=!1,ie=null,re=null,ge=null,q=!1}}}function i(){let L=!1,q=null,ie=null,re=null,ge=null,ye=null,Ze=null,se=null,it=null;return{setTest:function(Oe){L||(Oe?_e(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(Oe){q!==Oe&&!L&&(s.stencilMask(Oe),q=Oe)},setFunc:function(Oe,be,rt){(ie!==Oe||re!==be||ge!==rt)&&(s.stencilFunc(Oe,be,rt),ie=Oe,re=be,ge=rt)},setOp:function(Oe,be,rt){(ye!==Oe||Ze!==be||se!==rt)&&(s.stencilOp(Oe,be,rt),ye=Oe,Ze=be,se=rt)},setLocked:function(Oe){L=Oe},setClear:function(Oe){it!==Oe&&(s.clearStencil(Oe),it=Oe)},reset:function(){L=!1,q=null,ie=null,re=null,ge=null,ye=null,Ze=null,se=null,it=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],g=null,m=!1,x=null,v=null,y=null,b=null,E=null,S=null,_=null,w=new we(0,0,0),I=0,R=!1,D=null,O=null,N=null,k=null,V=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Q>=2);let ee=null,ue={},Ae=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),Y=new gt().fromArray(Ae),ve=new gt().fromArray(tt);function Re(L,q,ie,re){let ge=new Uint8Array(4),ye=s.createTexture();s.bindTexture(L,ye),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<ie;Ze++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(q+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return ye}let Ve={};Ve[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),Ve[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ve[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(s.DEPTH_TEST),a.setFunc(er),me(!1),nt(qu),_e(s.CULL_FACE),ae(Ds);function _e(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function He(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Dt(L,q){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===q&&d[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),d[s.DRAW_FRAMEBUFFER]=q,d[s.READ_FRAMEBUFFER]=q,!0):d[L]===q?!1:(s.bindFramebuffer(L,q),d[L]=q,!0)}function Xe(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function at(L,q){let ie=p,re=!1;if(L){ie=f.get(q),ie===void 0&&(ie=[],f.set(q,ie));let ge=L.textures;if(ie.length!==ge.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Ze=ge.length;ye<Ze;ye++)ie[ye]=s.COLOR_ATTACHMENT0+ye;ie.length=ge.length,re=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,re=!0);re&&s.drawBuffers(ie)}function pt(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let j={[Ns]:s.FUNC_ADD,[np]:s.FUNC_SUBTRACT,[ip]:s.FUNC_REVERSE_SUBTRACT};j[sp]=s.MIN,j[rp]=s.MAX;let ce={[ap]:s.ZERO,[op]:s.ONE,[lp]:s.SRC_COLOR,[Ju]:s.SRC_ALPHA,[pp]:s.SRC_ALPHA_SATURATE,[dp]:s.DST_COLOR,[hp]:s.DST_ALPHA,[cp]:s.ONE_MINUS_SRC_COLOR,[Ku]:s.ONE_MINUS_SRC_ALPHA,[fp]:s.ONE_MINUS_DST_COLOR,[up]:s.ONE_MINUS_DST_ALPHA,[mp]:s.CONSTANT_COLOR,[gp]:s.ONE_MINUS_CONSTANT_COLOR,[xp]:s.CONSTANT_ALPHA,[vp]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(L,q,ie,re,ge,ye,Ze,se,it,Oe){if(L===Ds){m===!0&&(He(s.BLEND),m=!1);return}if(m===!1&&(_e(s.BLEND),m=!0),L!==tp){if(L!==x||Oe!==R){if((v!==Ns||E!==Ns)&&(s.blendEquation(s.FUNC_ADD),v=Ns,E=Ns),Oe)switch(L){case _r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $u:s.blendFunc(s.ONE,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case _r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $u:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yu:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}y=null,b=null,S=null,_=null,w.set(0,0,0),I=0,x=L,R=Oe}return}ge=ge||q,ye=ye||ie,Ze=Ze||re,(q!==v||ge!==E)&&(s.blendEquationSeparate(j[q],j[ge]),v=q,E=ge),(ie!==y||re!==b||ye!==S||Ze!==_)&&(s.blendFuncSeparate(ce[ie],ce[re],ce[ye],ce[Ze]),y=ie,b=re,S=ye,_=Ze),(se.equals(w)===!1||it!==I)&&(s.blendColor(se.r,se.g,se.b,it),w.copy(se),I=it),x=L,R=!1}function Ee(L,q){L.side===$n?He(s.CULL_FACE):_e(s.CULL_FACE);let ie=L.side===Sn;q&&(ie=!ie),me(ie),L.blending===_r&&L.transparent===!1?ae(Ds):ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let re=L.stencilWrite;o.setTest(re),re&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(L){D!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),D=L)}function nt(L){L!==jf?(_e(s.CULL_FACE),L!==O&&(L===qu?s.cullFace(s.BACK):L===Qf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),O=L}function ke(L){L!==N&&(H&&s.lineWidth(L),N=L)}function ot(L,q,ie){L?(_e(s.POLYGON_OFFSET_FILL),(k!==q||V!==ie)&&(k=q,V=ie,a.getReversed()&&(q=-q,ie=-ie),s.polygonOffset(q,ie))):He(s.POLYGON_OFFSET_FILL)}function dt(L){L?_e(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function xt(L){L===void 0&&(L=s.TEXTURE0+$-1),ee!==L&&(s.activeTexture(L),ee=L)}function F(L,q,ie){ie===void 0&&(ee===null?ie=s.TEXTURE0+$-1:ie=ee);let re=ue[ie];re===void 0&&(re={type:void 0,texture:void 0},ue[ie]=re),(re.type!==L||re.texture!==q)&&(ee!==ie&&(s.activeTexture(ie),ee=ie),s.bindTexture(L,q||Ve[L]),re.type=L,re.texture=q)}function Xt(){let L=ue[ee];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Tt(){try{s.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function oe(){try{s.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Bt(){try{s.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function T(){try{s.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function B(){try{s.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ne(){try{s.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function K(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function le(L,q){u[L]!==q&&(s.pixelStorei(L,q),u[L]=q)}function de(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function Z(L){ve.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function J(L,q){let ie=c.get(q);ie===void 0&&(ie=new WeakMap,c.set(q,ie));let re=ie.get(L);re===void 0&&(re=s.getUniformBlockIndex(q,L.name),s.uniformBlockBinding(q,re,re),ie.set(L,re))}function he(L,q,ie){let ge=c.get(q).get(L);l[ge]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,ge,ie),l[ge]=ie)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ue={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,x=null,v=null,y=null,b=null,E=null,S=null,_=null,w=new we(0,0,0),I=0,R=!1,D=null,O=null,N=null,k=null,V=null,Y.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:He,bindFramebuffer:Dt,getBoundFramebuffer:Xe,drawBuffers:at,useProgram:pt,setBlending:ae,setMaterial:Ee,setFlipSided:me,setCullFace:nt,setLineWidth:ke,setPolygonOffset:ot,setScissorTest:dt,activeTexture:xt,bindTexture:F,unbindTexture:Xt,compressedTexImage2D:lt,compressedTexImage3D:Tt,texImage2D:B,texImage3D:ne,pixelStorei:le,getParameter:K,updateUBOMapping:J,uniformBlockBinding:he,texStorage2D:C,texStorage3D:T,texSubImage2D:oe,texSubImage3D:Bt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Qe,scissor:de,viewport:Z,reset:Pe}}function X2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return m?new OffscreenCanvas(C,T):sa("canvas")}function v(C,T,B){let ne=1,K=Qe(C);if((K.width>B||K.height>B)&&(ne=B/Math.max(K.width,K.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(ne*K.width),de=Math.floor(ne*K.height);d===void 0&&(d=x(le,de));let Z=T?x(le,de):d;return Z.width=le,Z.height=de,Z.getContext("2d").drawImage(C,0,0,le,de),xe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+de+")."),Z}else return"data"in C&&xe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function y(C){return C.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,T,B,ne,K,le=!1){if(C!==null){if(s[C]!==void 0)return s[C];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8),B===s.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),B===s.SHORT&&de&&(Z=de.R16_SNORM_EXT)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),T===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8),B===s.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),B===s.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&(B===s.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),B===s.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),T===s.RGBA){let J=le?ia:ht.getTransfer(K);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=J===_t?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),B===s.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,T){let B;return C?T===null||T===Yn||T===Us?B=s.DEPTH24_STENCIL8:T===dn?B=s.DEPTH32F_STENCIL8:T===Mr&&(B=s.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yn||T===Us?B=s.DEPTH_COMPONENT24:T===dn?B=s.DEPTH_COMPONENT32F:T===Mr&&(B=s.DEPTH_COMPONENT16),B}function w(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Et&&C.minFilter!==Ct?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),g.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function D(C){N(C.target)}function O(C){k(C.target)}function N(C){C.removeEventListener("dispose",D),R(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function k(C){C.removeEventListener("dispose",O),R(C),Q(C)}function V(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):N(T))}p.clear(),u.clear()}function $(C){let T=n.get(C);if(T.__webglInit===void 0)return;let B=C.source,ne=f.get(B);if(ne){let K=ne[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(C),Object.keys(ne).length===0&&f.delete(B)}n.remove(C)}function H(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let B=C.source,ne=f.get(B);delete ne[T.__cacheKey],a.memory.textures--}function Q(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&N(B),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let le=0;le<T.__webglFramebuffer[K].length;le++)s.deleteFramebuffer(T.__webglFramebuffer[K][le]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=C.textures;for(let K=0,le=ne.length;K<le;K++){let de=n.get(ne[K]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ne[K])}n.remove(C)}let X=0;function ee(){X=0}function ue(){return X}function Ae(C){X=C}function tt(){let C=X;return C>=i.maxTextures&&xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function Y(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ve(C,T){let B=n.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let ne=C.image;if(ne===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(B,C,T);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}function Re(C,T){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ae(B,C,T);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)}function Ve(C,T){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ae(B,C,T);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)}function _e(C,T){let B=n.get(C);if(C.version>0&&B.__version!==C.version){Ee(B,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)}let He={[_s]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[Qr]:s.MIRRORED_REPEAT},Dt={[Et]:s.NEAREST,[Ua]:s.NEAREST_MIPMAP_NEAREST,[Vl]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[rd]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},Xe={[Rp]:s.NEVER,[md]:s.ALWAYS,[Cp]:s.LESS,[fd]:s.LEQUAL,[Pp]:s.EQUAL,[pd]:s.GEQUAL,[Ip]:s.GREATER,[Lp]:s.NOTEQUAL};function at(C,T){let B=T.magFilter,ne=T.minFilter;if(T.type===dn&&T.format!==_i&&T.format!==Si&&e.has("OES_texture_float_linear")===!1&&((B!==Et||ne!==Et&&ne!==Ua)&&hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Et,ne=ne!==Et&&ne!==Ct&&T.mipmaps.length>0?Ua:Et),s.texParameteri(C,s.TEXTURE_WRAP_S,He[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,He[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,He[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Dt[B]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Dt[ne]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Et||T.minFilter!==Vl&&T.minFilter!==oi||T.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function pt(C,T){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),I(T));let ne=T.source,K=f.get(ne);K===void 0&&(K={},f.set(ne,K));let le=Y(T);if(le!==C.__cacheKey){K[le]===void 0&&(K[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[le].usedTimes++;let de=K[C.__cacheKey];de!==void 0&&(K[C.__cacheKey].usedTimes--,de.usedTimes===0&&H(T)),C.__cacheKey=le,C.__webglTexture=K[le].texture}return B}function j(C,T,B){return Math.floor(Math.floor(C/B)/T)}function ce(C,T,B,ne){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,B,ne,T.data);else{le.sort((Pe,L)=>Pe.start-L.start);let de=0;for(let Pe=1;Pe<le.length;Pe++){let L=le[de],q=le[Pe],ie=L.start+L.count,re=j(q.start,T.width,4),ge=j(L.start,T.width,4);q.start<=ie+1&&re===ge&&j(q.start+q.count-1,T.width,4)===re?L.count=Math.max(L.count,q.start+q.count-L.start):(++de,le[de]=q)}le.length=de+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Pe=0,L=le.length;Pe<L;Pe++){let q=le[Pe],ie=Math.floor(q.start/4),re=Math.ceil(q.count/4),ge=ie%T.width,ye=Math.floor(ie/T.width),Ze=re,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,ge,ye,Ze,se,B,ne,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function ae(C,T,B){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);let K=pt(C,T),le=T.source;t.bindTexture(ne,C.__webglTexture,s.TEXTURE0+B);let de=n.get(le);if(le.version!==de.__version||K===!0){if(t.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=ht.getPrimaries(ht.workingColorSpace),it=T.colorSpace===Bi?null:ht.getPrimaries(T.colorSpace),Oe=T.colorSpace===Bi||se===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=v(T.image,!1,i.maxTextureSize);J=qe(T,J);let he=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),L=S(T.internalFormat,he,Pe,T.normalized,T.colorSpace,T.isVideoTexture);at(ne,T);let q,ie=T.mipmaps,re=T.isVideoTexture!==!0,ge=de.__version===void 0||K===!0,ye=le.dataReady,Ze=w(T,J);if(T.isDepthTexture)L=_(T.format===Si,T.type),ge&&(re?t.texStorage2D(s.TEXTURE_2D,1,L,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,he,Pe,null));else if(T.isDataTexture)if(ie.length>0){re&&ge&&t.texStorage2D(s.TEXTURE_2D,Ze,L,ie[0].width,ie[0].height);for(let se=0,it=ie.length;se<it;se++)q=ie[se],re?ye&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,q.width,q.height,he,Pe,q.data):t.texImage2D(s.TEXTURE_2D,se,L,q.width,q.height,0,he,Pe,q.data);T.generateMipmaps=!1}else re?(ge&&t.texStorage2D(s.TEXTURE_2D,Ze,L,J.width,J.height),ye&&ce(T,J,he,Pe)):t.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,he,Pe,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ze,L,ie[0].width,ie[0].height,J.depth);for(let se=0,it=ie.length;se<it;se++)if(q=ie[se],T.format!==Cn)if(he!==null)if(re){if(ye)if(T.layerUpdates.size>0){let Oe=vd(q.width,q.height,T.format,T.type);for(let be of T.layerUpdates){let rt=q.data.subarray(be*Oe/q.data.BYTES_PER_ELEMENT,(be+1)*Oe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,be,q.width,q.height,1,he,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,he,q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,L,q.width,q.height,J.depth,0,q.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,he,Pe,q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,L,q.width,q.height,J.depth,0,he,Pe,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&ge&&t.texStorage2D(s.TEXTURE_2D,Ze,L,ie[0].width,ie[0].height);for(let se=0,it=ie.length;se<it;se++)q=ie[se],T.format!==Cn?he!==null?re?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,q.width,q.height,he,q.data):t.compressedTexImage2D(s.TEXTURE_2D,se,L,q.width,q.height,0,q.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ye&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,q.width,q.height,he,Pe,q.data):t.texImage2D(s.TEXTURE_2D,se,L,q.width,q.height,0,he,Pe,q.data)}else if(T.isDataArrayTexture)if(re){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ze,L,J.width,J.height,J.depth),ye)if(T.layerUpdates.size>0){let se=vd(J.width,J.height,T.format,T.type);for(let it of T.layerUpdates){let Oe=J.data.subarray(it*se/J.data.BYTES_PER_ELEMENT,(it+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,J.width,J.height,1,he,Pe,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,Pe,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,he,Pe,J.data);else if(T.isData3DTexture)re?(ge&&t.texStorage3D(s.TEXTURE_3D,Ze,L,J.width,J.height,J.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,Pe,J.data)):t.texImage3D(s.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,he,Pe,J.data);else if(T.isFramebufferTexture){if(ge)if(re)t.texStorage2D(s.TEXTURE_2D,Ze,L,J.width,J.height);else{let se=J.width,it=J.height;for(let Oe=0;Oe<Ze;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,L,se,it,0,he,Pe,null),se>>=1,it>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let se=s.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==se){se.appendChild(J),u.add(T),se.onpaint=rt=>{let qt=rt.changedElements;for(let hi of u)qt.includes(hi.image)&&(hi.needsUpdate=!0)},se.requestPaint();return}let it;try{it=se.getElementImageDefaultSize(J)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;se.requestPaint();return}let Oe=Math.ceil(it.width),be=Math.ceil(it.height);if(Oe===0||be===0)return;(ge||C.__width!==Oe||C.__height!==be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Oe,be,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Oe,C.__height=be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Oe,height:be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&ge){let se=Qe(ie[0]);t.texStorage2D(s.TEXTURE_2D,Ze,L,se.width,se.height)}for(let se=0,it=ie.length;se<it;se++)q=ie[se],re?ye&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,he,Pe,q):t.texImage2D(s.TEXTURE_2D,se,L,he,Pe,q);T.generateMipmaps=!1}else if(re){if(ge){let se=Qe(J);t.texStorage2D(s.TEXTURE_2D,Ze,L,se.width,se.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,Pe,J)}else t.texImage2D(s.TEXTURE_2D,0,L,he,Pe,J);y(T)&&T.mipmapsAutoUpdate===!0&&b(ne),de.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ee(C,T,B){if(T.image.length!==6)return;let ne=pt(C,T),K=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+B);let le=n.get(K);if(K.version!==le.__version||ne===!0){t.activeTexture(s.TEXTURE0+B);let de=ht.getPrimaries(ht.workingColorSpace),Z=T.colorSpace===Bi?null:ht.getPrimaries(T.colorSpace),J=T.colorSpace===Bi||de===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,Pe=T.image[0]&&T.image[0].isDataTexture,L=[];for(let be=0;be<6;be++)!he&&!Pe?L[be]=v(T.image[be],!0,i.maxCubemapSize):L[be]=Pe?T.image[be].image:T.image[be],L[be]=qe(T,L[be]);let q=L[0],ie=r.convert(T.format,T.colorSpace),re=r.convert(T.type),ge=S(T.internalFormat,ie,re,T.normalized,T.colorSpace),ye=T.isVideoTexture!==!0,Ze=le.__version===void 0||ne===!0,se=K.dataReady,it=w(T,q);at(s.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(ge=_(T.format===Si,T.type),Ze)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ge,q.width,q.height);else for(let be=0;be<6;be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,q.width,q.height,0,ie,re,null)}else if(he){ye&&Ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,it,ge,q.width,q.height);for(let be=0;be<6;be++){Oe=L[be].mipmaps;for(let rt=0;rt<Oe.length;rt++){let qt=Oe[rt];T.format!==Cn?ie!==null?ye?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,qt.width,qt.height,ie,qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,ge,qt.width,qt.height,0,qt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,qt.width,qt.height,ie,re,qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,ge,qt.width,qt.height,0,ie,re,qt.data)}}}else{if(Oe=T.mipmaps,ye&&Ze){Oe.length>0&&it++;let be=Qe(L[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,it,ge,be.width,be.height)}for(let be=0;be<6;be++)if(Pe){ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,L[be].width,L[be].height,ie,re,L[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,L[be].width,L[be].height,0,ie,re,L[be].data);for(let rt=0;rt<Oe.length;rt++){let hi=Oe[rt].image[be].image;ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,hi.width,hi.height,ie,re,hi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,ge,hi.width,hi.height,0,ie,re,hi.data)}}else{ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie,re,L[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,ie,re,L[be]);for(let rt=0;rt<Oe.length;rt++){let qt=Oe[rt];ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,ie,re,qt.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,ge,ie,re,qt.image[be])}}}y(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),le.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function me(C,T,B,ne,K,le){let de=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=S(B.internalFormat,de,Z,B.normalized,B.colorSpace),he=n.get(T),Pe=n.get(B);if(Pe.__renderTarget=T,!he.__hasExternalTextures){let L=Math.max(1,T.width>>le),q=Math.max(1,T.height>>le);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,le,J,L,q,T.depth,0,de,Z,null):t.texImage2D(K,le,J,L,q,0,de,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),oe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,K,Pe.__webglTexture,0,Tt(T)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,K,Pe.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(C,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let ne=T.depthTexture,K=ne&&ne.isDepthTexture?ne.type:null,le=_(T.stencilBuffer,K),de=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;oe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(T),le,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(T),le,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,le,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,C)}else{let ne=T.textures;for(let K=0;K<ne.length;K++){let le=ne[K],de=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),J=S(le.internalFormat,de,Z,le.normalized,le.colorSpace);oe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(T),J,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(C,T,B){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(T.depthTexture);K.__renderTarget=T;let le=ne?T.depthTexture.image[0]:T.depthTexture.image;(!K.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),ne?_e(T.depthTexture,0):ve(T.depthTexture,0);let de=K.__webglTexture,Z=Tt(T),J=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,he=T.depthTexture.format===Si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)oe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,J,de,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,he,J,de,0);else if(T.depthTexture.format===Si)oe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,J,de,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,he,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){let T=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",K)};ne.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=ne}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let ne=0;ne<6;ne++)ke(T.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?ke(T.__webglFramebuffer[0],C,0):ke(T.__webglFramebuffer,C,0);else if(B){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),nt(T.__webglDepthbuffer[ne],C,!1);else{let K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),nt(T.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(C,T,B){let ne=n.get(C);T!==void 0&&me(ne.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ot(C)}function xt(C){let T=C.texture,B=n.get(C),ne=n.get(T);C.addEventListener("dispose",O),I(C);let K=C.textures,le=C.isWebGLCubeRenderTarget===!0,de=K.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=s.createFramebuffer()}else B.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)B.__webglFramebuffer[Z]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(de)for(let Z=0,J=K.length;Z<J;Z++){let he=n.get(K[Z]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];B.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let he=r.convert(J.format,J.colorSpace),Pe=r.convert(J.type),L=S(J.internalFormat,he,Pe,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),q=Tt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),at(s.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)me(B.__webglFramebuffer[Z][J],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else me(B.__webglFramebuffer[Z],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Z=0,J=K.length;Z<J;Z++){let he=K[Z],Pe=n.get(he),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(L,Pe.__webglTexture),at(L,he),me(B.__webglFramebuffer,C,he,s.COLOR_ATTACHMENT0+Z,L,0),y(he)&&b(L)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),at(Z,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)me(B.__webglFramebuffer[J],C,T,s.COLOR_ATTACHMENT0,Z,J);else me(B.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,Z,0);y(T)?b(Z):T.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ot(C)}function F(C){let T=C.textures;for(let B=0,ne=T.length;B<ne;B++){let K=T[B];if(y(K)&&K.mipmapsAutoUpdate===!0){let le=E(C),de=n.get(K).__webglTexture;t.bindTexture(le,de),b(le),t.unbindTexture()}}}let Xt=[];function lt(C){if(C.samples>0){if(oe(C)===!1){let T=C.textures,B=C.width,ne=C.height,K=s.COLOR_BUFFER_BIT,le=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(C),Z=T.length>1;if(Z)for(let he=0;he<T.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<T.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let Pe=n.get(T[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,B,ne,0,0,B,ne,K,s.NEAREST),l===!0&&(Xt.length=0,Xt.push(s.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xt.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<T.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let Pe=n.get(T[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Tt(C){return Math.min(i.maxSamples,C.samples)}function oe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function qe(C,T){let B=C.colorSpace,ne=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==na&&B!==Bi&&(ht.getTransfer(B)===_t?(ne!==Cn||K!==In)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",B)),T}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=ee,this.getTextureUnits=ue,this.setTextureUnits=Ae,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=Ve,this.setTextureCube=_e,this.rebindTextures=dt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=me,this.useMultisampledRTT=oe,this.dispose=V}function Qx(s,e){function t(n,i=Bi){let r,a=ht.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===Wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return s.BYTE;if(n===od)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Hl)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===li)return s.HALF_FLOAT;if(n===hd)return s.ALPHA;if(n===ud)return s.RGB;if(n===Cn)return s.RGBA;if(n===_i)return s.DEPTH_COMPONENT;if(n===Si)return s.DEPTH_STENCIL;if(n===ql)return s.RED;if(n===Fa)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===$l)return s.RG_INTEGER;if(n===Yl)return s.RGBA_INTEGER;if(n===Oa||n===ka||n===Ba||n===za)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Jl||n===Kl||n===jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===Ga||n===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===ec)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return r.COMPRESSED_R11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===yc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===Va||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,im=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:q2,fragmentShader:$2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sm=class extends Un{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new im,x={},v=t.getContextAttributes(),y=null,b=null,E=[],S=[],_=new te,w=null,I=null,R=new jt;R.viewport=new gt;let D=new jt;D.viewport=new gt;let O=[R,D],N=new Ul,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ve=E[Y];return ve===void 0&&(ve=new rr,E[Y]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Y){let ve=E[Y];return ve===void 0&&(ve=new rr,E[Y]=ve),ve.getGripSpace()},this.getHand=function(Y){let ve=E[Y];return ve===void 0&&(ve=new rr,E[Y]=ve),ve.getHandSpace()};function $(Y){let ve=S.indexOf(Y.inputSource);if(ve===-1)return;let Re=E[ve];Re!==void 0&&(Re.update(Y.inputSource,Y.frame,c||a),Re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<E.length;Y++){let ve=S[Y];ve!==null&&(S[Y]=null,E[Y].disconnect(ve))}k=null,V=null,m.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(y),f=null,d=null,u=null,i=null,b=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ve=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Si:_i,Ve=v.stencil?Us:Yn);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Mn(d.textureWidth,d.textureHeight,{format:Cn,type:In,depthTexture:new Di(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let ve=0;ve<Y.removed.length;ve++){let Re=Y.removed[ve],Ve=S.indexOf(Re);Ve>=0&&(S[Ve]=null,E[Ve].disconnect(Re))}for(let ve=0;ve<Y.added.length;ve++){let Re=Y.added[ve],Ve=S.indexOf(Re);if(Ve===-1){for(let He=0;He<E.length;He++)if(He>=S.length){S.push(Re),Ve=He;break}else if(S[He]===null){S[He]=Re,Ve=He;break}if(Ve===-1)break}let _e=E[Ve];_e&&_e.connect(Re)}}function X(Y,ve){ve===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ve.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ve=Y.near,Re=Y.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),N.near=D.near=R.near=ve,N.far=D.far=R.far=Re,(k!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ve=Y.parent,_e=N.cameras;X(N,Ve);for(let He=0;He<_e.length;He++)X(_e[He],Ve);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,N,Ve)};function ee(Y,ve,Re){Re===null?Y.matrix.copy(ve.matrixWorld):(Y.matrix.copy(Re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ve.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ve.projectionMatrix),Y.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return x[Y]};let ue=null;function Ae(Y,ve){if(h=ve.getViewerPose(c||a),p=ve,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ve=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,Ve=!0);for(let Xe=0;Xe<Re.length;Xe++){let at=Re[Xe],pt=null;if(f!==null)pt=f.getViewport(at);else{let ce=u.getViewSubImage(d,at);pt=ce.viewport,Xe===0&&(e.setRenderTargetTextures(b,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(b))}let j=O[Xe];j===void 0&&(j=new jt,j.layers.enable(Xe),j.viewport=new gt,O[Xe]=j),j.matrix.fromArray(at.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(at.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(pt.x,pt.y,pt.width,pt.height),Xe===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ve===!0&&N.cameras.push(j)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Xe=u.getDepthInformation(Re[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,i.renderState)}if(_e&&_e.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Xe=0;Xe<Re.length;Xe++){let at=Re[Xe].camera;if(at){let pt=x[at];pt||(pt=new ma,x[at]=pt);let j=u.getCameraImage(at);pt.sourceTexture=j}}}}for(let Re=0;Re<E.length;Re++){let Ve=S[Re],_e=E[Re];Ve!==null&&_e!==void 0&&_e.update(Ve,ve,c||a)}ue&&ue(Y,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let tt=new Hx;tt.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){ue=Y},this.dispose=function(){}}},Y2=new Je,e1=new Ke;e1.set(-1,0,0,0,1,0,0,0,1);function Z2(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,kp(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,y,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Sn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Sn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),y=v.envMap,b=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(e1),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=y*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function J2(s,e,t,n){let i={},r={};function a(v,y){let b=y.program;n.uniformBlockBinding(v,b,i[v.id])}function o(v,y){let b=i[v.id];b===void 0&&(p(v),b=l(v),i[v.id]=b,v.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=s.createBuffer(),b=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=i[v.id],b=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,_=b.length;S<_;S++){let w=b[S];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],S,I,E);else h(w,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,b,E){if(d(v,y,b,E)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let R=_[I],D=g(R,!0);u(R,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function d(v,y,b,E){let S=v.value,_=y+"_"+b;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);let w=E[_],I=!1;for(let R=0;R<S.length;R++)f(S[R],w,R)===!0&&(I=!0);return I}return f(S,E,_)}function f(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let E=y[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let y=v.uniforms,b=0,E=16;for(let _=0,w=y.length;_<w;_++){let I=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,D=I.length;R<D;R++){let O=I[R],N=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(y[_])||Array.isArray(O.value),V=b;for(let H=0,Q=N.length;H<Q;H++){let X=N[H],ee=g(X,k),ue=b%E,Ae=ue%ee.boundary,tt=ue+Ae;b+=Ae,tt!==0&&E-tt<ee.storage&&(b+=E-tt),H===0&&(V=b),b+=ee.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let S=b%E;return S>0&&(b+=E-S),v.__size=b,v.__cache={},this}function g(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let y=v.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var K2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function j2(){return zi===null&&(zi=new un(K2,16,16,ss,li),zi.name="DFG_LUT",zi.minFilter=Ct,zi.magFilter=Ct,zi.wrapS=Rn,zi.wrapT=Rn,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var rm=class{constructor(e={}){let{canvas:t=Dp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=f,m=new Set([Yl,$l,Fa]),x=new Set([In,Yn,Mr,Us,Wl,Xl]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,_=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,N=null,k=null,V=null;this._outputColorSpace=cn;let $=0,H=0,Q=null,X=-1,ee=null,ue=new gt,Ae=new gt,tt=null,Y=new we(0),ve=0,Re=t.width,Ve=t.height,_e=1,He=null,Dt=null,Xe=new gt(0,0,Re,Ve),at=new gt(0,0,Re,Ve),pt=!1,j=new Li,ce=new ua,ae=!1,Ee=!1,me=new Je,nt=new P,ke=new gt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function xt(){return Q===null?_e:1}let F=n;function Xt(A,U){return t.getContext(A,U)}let lt,Tt,oe,Bt,qe,Qe,C,T,B,ne,K,le,de,Z,J,he,Pe,L,q,ie,re,ge,ye;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){let U="webgl2";if(F=Xt(U,A),F===null)throw Xt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ne("WebGLRenderer: "+A.message),A}function Ze(){lt=new hS(F),lt.init(),re=new Qx(F,lt),Tt=new QM(F,lt,e,re),oe=new W2(F,lt),Tt.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),N=F.createFramebuffer(),k=F.createFramebuffer(),V=F.createFramebuffer(),Bt=new fS(F),qe=new P2,Qe=new X2(F,lt,oe,qe,Tt,re,Bt),C=new cS(R),T=new dy(F),ge=new KM(F,T),B=new uS(F,T,Bt,ge),ne=new mS(F,B,T,ge,Bt),L=new pS(F,Tt,Qe),J=new eS(qe),K=new C2(R,C,lt,Tt,ge,J),le=new Z2(R,qe),de=new L2,Z=new k2(lt),Pe=new JM(R,C,oe,ne,p,l),he=new H2(R,ne,Tt),ye=new J2(F,Bt,Tt,oe),q=new jM(F,lt,Bt),ie=new dS(F,lt,Bt),Bt.programs=K.programs,R.capabilities=Tt,R.extensions=lt,R.properties=qe,R.renderLists=de,R.shadowMap=he,R.state=oe,R.info=Bt}g!==In&&(I=new xS(g,t.width,t.height,o,i,r));let se=new sm(R,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A===void 0||A===_e||(_e=A,this.setSize(Re,Ve,!1))},this.getSize=function(A){return A.set(Re,Ve)},this.setSize=function(A,U,W=!0){if(se.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Ve=U,t.width=Math.floor(A*_e),t.height=Math.floor(U*_e),W===!0&&(t.style.width=A+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Re*_e,Ve*_e).floor()},this.setDrawingBufferSize=function(A,U,W){Re=A,Ve=U,_e=W,t.width=Math.floor(A*W),t.height=Math.floor(U*W),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(g===In){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,U,W,z){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,U,W,z),oe.viewport(ue.copy(Xe).multiplyScalar(xt()).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,U,W,z){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,U,W,z),oe.scissor(Ae.copy(at).multiplyScalar(xt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){oe.setScissorTest(pt=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){Dt=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,W=!0){let z=0;if(A){let G=!1;if(Q!==null){let fe=Q.texture.format;G=m.has(fe)}if(G){let fe=Q.texture.type,Ie=x.has(fe),pe=Pe.getClearColor(),Te=Pe.getClearAlpha(),Ge=pe.r,je=pe.g,ft=pe.b;Ie?(v[0]=Ge,v[1]=je,v[2]=ft,v[3]=Te,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Ge,y[1]=je,y[2]=ft,y[3]=Te,F.clearBufferiv(F.COLOR,0,y))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),Pe.dispose(),de.dispose(),Z.dispose(),Qe.dispose(),qe.dispose(),C.dispose(),ne.dispose(),B.dispose(),ge.dispose(),ye.dispose(),K.dispose(),se.dispose(),se.removeEventListener("sessionstart",Um),se.removeEventListener("sessionend",Fm),Bs.stop()};function it(A){A.preventDefault(),ra("WebGLRenderer: Context Lost."),D=!0}function Oe(){ra("WebGLRenderer: Context Restored."),D=!1;let A=Bt.autoReset,U=he.enabled,W=he.autoUpdate,z=he.needsUpdate,G=he.type;Ze(),Bt.autoReset=A,he.enabled=U,he.autoUpdate=W,he.needsUpdate=z,he.type=G}function be(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){let U=A.target;U.removeEventListener("dispose",rt),qt(U)}function qt(A){hi(A),qe.remove(A)}function hi(A){let U=qe.get(A).programs;U!==void 0&&(U.forEach(function(W){K.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,z,G,fe){U===null&&(U=ot);let Ie=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=hv(A,U,W,z,G);oe.setMaterial(z,Ie);let Te=W.index,Ge=1;if(z.wireframe===!0){if(Te=B.getWireframeAttribute(W),Te===void 0)return;Ge=2}let je=W.drawRange,ft=W.attributes.position,Ue=je.start*Ge,ct=(je.start+je.count)*Ge;fe!==null&&(Ue=Math.max(Ue,fe.start*Ge),ct=Math.min(ct,(fe.start+fe.count)*Ge)),Te!==null?(Ue=Math.max(Ue,0),ct=Math.min(ct,Te.count)):ft!=null&&(Ue=Math.max(Ue,0),ct=Math.min(ct,ft.count));let zt=ct-Ue;if(zt<0||zt===1/0)return;ge.setup(G,z,pe,W,Te);let Rt,At=q;if(Te!==null&&(Rt=T.get(Te),At=ie,At.setIndex(Rt)),G.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*xt()),At.setMode(F.LINES)):At.setMode(F.TRIANGLES);else if(G.isLine){let gn=z.linewidth;gn===void 0&&(gn=1),oe.setLineWidth(gn*xt()),G.isLineSegments?At.setMode(F.LINES):G.isLineLoop?At.setMode(F.LINE_LOOP):At.setMode(F.LINE_STRIP)}else G.isPoints?At.setMode(F.POINTS):G.isSprite&&At.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let gn=G._multiDrawStarts,Le=G._multiDrawCounts,An=G._multiDrawCount,vt=Te?T.get(Te).bytesPerElement:1,zs=qe.get(z).currentProgram.getUniforms();for(let xn=0;xn<An;xn++)zs.setValue(F,"_gl_DrawID",xn),At.render(gn[xn]/vt,Le[xn])}else if(G.isInstancedMesh)At.renderInstances(Ue,zt,G.count);else if(W.isInstancedBufferGeometry){let gn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,gn);At.renderInstances(Ue,zt,Le)}else At.render(Ue,zt)};function Nm(A,U,W,z){O!==null&&A.isNodeMaterial&&O.setObject(z,A),ae===!0&&J.setState(A,W,!1),A.transparent===!0&&A.side===$n&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,ro(A,U,z),A.side=is,A.needsUpdate=!0,ro(A,U,z),A.side=$n):ro(A,U,z)}this.compile=function(A,U,W=null){W===null&&(W=A),O!==null&&O.renderStart(A,U,W),S=Z.get(W),S.init(U),w.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ee=this.localClippingEnabled,ae=J.init(this.clippingPlanes,Ee),ae===!0&&J.setGlobalState(this.clippingPlanes,U),O!==null&&he.render(S.state.shadowsArray,W,U);let z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Ie=0;Ie<fe.length;Ie++){let pe=fe[Ie];Nm(pe,W,U,G),z.add(pe)}else Nm(fe,W,U,G),z.add(fe)}),S=w.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(A,U,W=null){let z=this.compile(A,U,W);return new Promise(G=>{function fe(){if(z.forEach(function(Ie){let Te=qe.get(Ie).currentProgram;(Te===void 0||Te.isReady())&&z.delete(Ie)}),z.size===0){G(A);return}setTimeout(fe,10)}lt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let jd=null;function lv(A){jd&&jd(A)}function Um(){Bs.stop()}function Fm(){Bs.start()}let Bs=new Hx;Bs.setAnimationLoop(lv),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(A){jd=A,se.setAnimationLoop(A),A===null?Bs.stop():Bs.start()},se.addEventListener("sessionstart",Um),se.addEventListener("sessionend",Fm),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,U);let W=se.enabled===!0&&se.isPresenting===!0,z=I!==null&&(Q===null||W)&&I.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,Q),S=Z.get(A,w.length),S.init(U),S.state.textureUnits=Qe.getTextureUnits(),w.push(S),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ce.setFromArrayCamera(U):j.setFromProjectionMatrix(me,Nn,U.reversedDepth),Ee=this.localClippingEnabled,ae=J.init(this.clippingPlanes,Ee),E=de.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Qd(Ie,U,-1/0,R.sortObjects)}Qd(A,U,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(He,Dt),dt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,dt&&Pe.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ae===!0&&J.beginShadows();let G=S.state.shadowsArray;if(he.render(G,A,U),ae===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){let Ie=E.opaque,pe=E.transmissive;if(S.setupLights(),U.isArrayCamera){let Te=U.cameras;if(pe.length>0)for(let Ge=0,je=Te.length;Ge<je;Ge++){let ft=Te[Ge];km(Ie,pe,A,ft)}dt&&Pe.render(A);for(let Ge=0,je=Te.length;Ge<je;Ge++){let ft=Te[Ge];Om(E,A,ft,ft.viewport)}}else pe.length>0&&km(Ie,pe,A,U),dt&&Pe.render(A),Om(E,A,U)}Q!==null&&H===0&&(Qe.updateMultisampleRenderTarget(Q),Qe.updateRenderTargetMipmap(Q)),z&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ge.resetDefaultState(),X=-1,ee=null,w.pop(),w.length>0?(S=w[w.length-1],Qe.setTextureUnits(S.state.textureUnits),ae===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function Qd(A,U,W,z){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ie=U.isArrayCamera?ce:j;if(!A.frustumCulled||A.intersectsFrustum(Ie)){z&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let pe=ne.update(A),Te=A.material;Te.visible&&E.push(A,pe,Te,W,ke.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=U.isArrayCamera?ce:j;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let pe=ne.update(A),Te=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ke.copy(pe.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(Te)){let Ge=pe.groups;for(let je=0,ft=Ge.length;je<ft;je++){let Ue=Ge[je],ct=Te[Ue.materialIndex];ct&&ct.visible&&E.push(A,pe,ct,W,ke.z,Ue,U)}}else Te.visible&&E.push(A,pe,Te,W,ke.z,null,U)}}}let fe=A.children;for(let Ie=0,pe=fe.length;Ie<pe;Ie++)Qd(fe[Ie],U,W,z)}function Om(A,U,W,z){let{opaque:G,transmissive:fe,transparent:Ie}=A;S.setupLightsView(W),ae===!0&&J.setGlobalState(R.clippingPlanes,W),z&&oe.viewport(ue.copy(z)),G.length>0&&Gc(G,U,W),fe.length>0&&Gc(fe,U,W),Ie.length>0&&Gc(Ie,U,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function km(A,U,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ue=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Mn(1,1,{generateMipmaps:!0,type:Ue?li:In,minFilter:oi,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let fe=S.state.transmissionRenderTarget[z.id],Ie=z.viewport||ue;fe.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Te=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Y),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),dt&&Pe.render(W);let je=R.toneMapping;R.toneMapping=Mi;let ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ae===!0&&J.setGlobalState(R.clippingPlanes,z),Gc(A,W,z),Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ct=0,zt=U.length;ct<zt;ct++){let Rt=U[ct],{object:At,geometry:gn,material:Le,group:An}=Rt;if(Le.side===$n&&At.layers.test(z.layers)){let vt=Le.side;Le.side=Sn,Le.needsUpdate=!0,Bm(At,W,z,gn,Le,An),Le.side=vt,Le.needsUpdate=!0,Ue=!0}}Ue===!0&&(Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,Te,Ge),R.setClearColor(Y,ve),ft!==void 0&&(z.viewport=ft),R.toneMapping=je}function Gc(A,U,W){let z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,fe=A.length;G<fe;G++){let Ie=A[G],{object:pe,geometry:Te,group:Ge}=Ie,je=Ie.material;je.allowOverride===!0&&z!==null&&(je=z),pe.layers.test(W.layers)&&Bm(pe,U,W,Te,je,Ge)}}function Bm(A,U,W,z,G,fe){O!==null&&G.isNodeMaterial&&O.setObject(A,G),A.onBeforeRender(R,U,W,z,G,fe),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(R,U,W,z,A,fe),G.transparent===!0&&G.side===$n&&G.forceSinglePass===!1?(G.side=Sn,G.needsUpdate=!0,R.renderBufferDirect(W,U,z,G,A,fe),G.side=is,G.needsUpdate=!0,R.renderBufferDirect(W,U,z,G,A,fe),G.side=$n):R.renderBufferDirect(W,U,z,G,A,fe),A.onAfterRender(R,U,W,z,G,fe)}function zm(A){let U=0;for(let W of A)W.texture!==null&&U++;return U}function ro(A,U,W){U.isScene!==!0&&(U=ot);let z=qe.get(A),G=S.state.lights,fe=S.state.shadowsArray,Ie=G.state.version,pe=K.getParameters(A,G.state,fe,U,W,S.state.lightProbeGridArray),Te=K.getProgramCacheKey(pe),Ge=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=C.get(A.envMap||z.environment,je),z.envMapRotation=z.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",rt),Ge=new Map,z.programs=Ge,z.programVariants=new Map);let ft=Ge.get(Te);if(ft!==void 0){if(z.currentProgram===ft&&z.lightsStateVersion===Ie)return Vm(A,pe),ft}else pe.uniforms=K.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,W,pe),A.onBeforeCompile(pe,R),ft=K.acquireProgram(pe,Te),Ge.set(Te,ft),z.uniforms=pe.uniforms;let Ue=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=J.uniform),Vm(A,pe),z.needsLights=dv(A),z.lightsStateVersion=Ie,z.needsLights&&(Ue.ambientLightColor.value=G.state.ambient,Ue.sunLights.value=G.state.sun,Ue.sunLightShadows.value=G.state.sunShadow,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.sunShadowMatrix.value=G.state.sunShadowMatrix,Ue.sunShadowCascade.value=G.state.sunShadowCascade,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=zm(S.state.lightProbeGridArray),z.currentProgram=ft,z.uniformsList=null,ft}function cv(A,U,W,z,G){let fe=qe.get(A),Ie=fe.currentProgram.id+","+z+","+G,pe=fe.programVariants.get(Ie);return pe===void 0?(pe=ro(A,U,W),fe.programVariants.set(Ie,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=G),pe}function Gm(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ha.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Vm(A,U){let W=qe.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function hv(A,U,W,z,G){U.isScene!==!0&&(U=ot),Qe.resetTextureUnits();let fe=U.fog,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,pe=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ht.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ge=C.get(z.envMap||Ie,Te),je=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ft=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ue=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,zt=!!W.morphAttributes.color,Rt=Mi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let At=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gn=At!==void 0?At.length:0,Le=qe.get(z),An=S.state.lights;if(ae===!0&&(Ee===!0||A!==ee)){let Nt=A===ee&&z.id===X;J.setState(z,A,Nt)}let vt=!1,zs=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==An.state.version||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==Ge||z.fog===!0&&Le.fog!==fe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==je||Le.vertexTangents!==ft||Le.morphTargets!==Ue||Le.morphNormals!==ct||Le.morphColors!==zt||Le.morphTargetsCount!==gn||Le.numLightProbeGrids!==zm(S.state.lightProbeGridArray)?vt=!0:(Le.outputColorSpace!==pe||Le.toneMapping!==Rt)&&(zs=!0):(vt=!0,Le.__version=z.version);let xn=Le.currentProgram;(vt===!0||zs===!0)&&(xn=zs===!0?cv(z,U,G,pe,Rt):ro(z,U,G),O&&z.isNodeMaterial&&O.onUpdateProgram(z,xn,Le));let Vc=!1,hs=!1,Gs=!1,mt=xn.getUniforms(),sn=Le.uniforms;if(oe.useProgram(xn.program)&&(Vc=!0,hs=!0,Gs=!0),z.id!==X&&(X=z.id,hs=!0),Vc||ee!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),mt.setValue(F,"projectionMatrix",A.projectionMatrix),mt.setValue(F,"viewMatrix",A.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(F,nt.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,hs=!0,Gs=!0)}if(Le.needsLights&&(An.state.sunShadowMap.length>0&&mt.setValue(F,"sunShadowMap",An.state.sunShadowMap,Qe),An.state.directionalShadowMap.length>0&&mt.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,Qe),An.state.spotShadowMap.length>0&&mt.setValue(F,"spotShadowMap",An.state.spotShadowMap,Qe),An.state.pointShadowMap.length>0&&mt.setValue(F,"pointShadowMap",An.state.pointShadowMap,Qe)),G.isSkinnedMesh){mt.setOptional(F,G,"bindMatrix"),mt.setOptional(F,G,"bindMatrixInverse");let Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(F,"boneTexture",Nt.boneTexture,Qe))}G.isBatchedMesh&&(mt.setOptional(F,G,"batchingTexture"),mt.setValue(F,"batchingTexture",G._matricesTexture,Qe),mt.setOptional(F,G,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",G._indirectTexture,Qe),mt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",G._colorsTexture,Qe));let ui=W.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&L.update(G,W,xn),(hs||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,mt.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=j2()),hs){if(mt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&uv(sn,Gs),fe&&z.fog===!0&&le.refreshFogUniforms(sn,fe),le.refreshMaterialUniforms(sn,z,_e,Ve,S.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Nt=b,Kt=0;for(let Ei of S.state.lightProbeGridArray)Ei.texture!==null&&(Nt.textures[Kt]=Ei.texture,Nt.min[Kt]=Ei.boundingBox.min,Nt.max[Kt]=Ei.boundingBox.max,Nt.resolution[Kt]=Ei.resolution,Nt.intensity[Kt]=Ei.intensity,Kt++);for(let Ei in Nt)Nt[Ei].length=Kt;sn.probesSH.value=Nt.textures,sn.probesMin.value=Nt.min,sn.probesMax.value=Nt.max,sn.probesResolution.value=Nt.resolution,sn.probesIntensity.value=Nt.intensity}Ha.upload(F,Gm(Le),sn,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ha.upload(F,Gm(Le),sn,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(F,"center",G.center),mt.setValue(F,"modelViewMatrix",G.modelViewMatrix),mt.setValue(F,"normalMatrix",G.normalMatrix),mt.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Nt=z.uniformsGroups;for(let Kt=0,Ei=Nt.length;Kt<Ei;Kt++){let Wm=Nt[Kt];ye.update(Wm,xn),ye.bind(Wm,xn)}}return xn}function uv(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function dv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,U,W){let z=qe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=U,qe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let W=qe.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,W=0){Q=A,$=U,H=W;let z=null,G=!1,fe=!1;if(A){let pe=qe.get(A);if(pe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(F.FRAMEBUFFER,pe.__webglFramebuffer),ue.copy(A.viewport),Ae.copy(A.scissor),tt=A.scissorTest,oe.viewport(ue),oe.scissor(Ae),oe.setScissorTest(tt),X=-1;return}else if(pe.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(pe.__hasExternalTextures)Qe.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(pe.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(fe=!0);let Ge=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?z=Ge[U][W]:z=Ge[U],G=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?z=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?z=Ge[W]:z=Ge,ue.copy(A.viewport),Ae.copy(A.scissor),tt=A.scissorTest}else ue.copy(Xe).multiplyScalar(_e).round(),Ae.copy(at).multiplyScalar(_e).round(),tt=pt;if(W!==0&&(z=N),oe.bindFramebuffer(F.FRAMEBUFFER,z)&&oe.drawBuffers(A,z),oe.viewport(ue),oe.scissor(Ae),oe.setScissorTest(tt),G){let pe=qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,W)}else if(fe){let pe=U;for(let Te=0;Te<A.textures.length;Te++){let Ge=qe.get(A.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Ge.__webglTexture,W,pe)}}else if(A!==null&&W!==0){let pe=qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,W)}X=-1};function Hm(A){let U=qe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Tt.textureFormatReadable(A.format),U.__typeReadable=Tt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,W,z,G,fe,Ie,pe=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Te=Te[Ie]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ge=oe.getBoundFramebuffer(F.READ_FRAMEBUFFER);oe.bindFramebuffer(F.READ_FRAMEBUFFER,Te);try{let je=A.textures[pe],ft=je.format,Ue=je.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);let ct=Hm(je);if(ct.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-z&&W>=0&&W<=A.height-G&&F.readPixels(U,W,z,G,re.convert(ft),re.convert(Ue),fe)}finally{oe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,z,G,fe,Ie,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Te=Te[Ie]),Array.isArray(Te)&&(Te=Te[0]),Te)if(U>=0&&U<=A.width-z&&W>=0&&W<=A.height-G){let Ge=oe.getBoundFramebuffer(F.READ_FRAMEBUFFER);oe.bindFramebuffer(F.READ_FRAMEBUFFER,Te);let je=A.textures[pe],ft=je.format,Ue=je.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);let ct=Hm(je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,zt),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(U,W,z,G,re.convert(ft),re.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cx(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(zt),F.deleteSync(Rt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,W=0){let z=Math.pow(2,-W),G=Math.floor(A.image.width*z),fe=Math.floor(A.image.height*z),Ie=U!==null?U.x:0,pe=U!==null?U.y:0;Qe.setTexture2D(A,0),oe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ie,pe,G,fe),oe.unbindTexture()},this.copyTextureToTexture=function(A,U,W=null,z=null,G=0,fe=0){let Ie,pe,Te,Ge,je,ft,Ue,ct,zt,Rt=A.isCompressedTexture?A.mipmaps[fe]:A.image;if(W!==null)Ie=W.max.x-W.min.x,pe=W.max.y-W.min.y,Te=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,je=W.min.y,ft=W.isBox3?W.min.z:0;else{let mt=Math.pow(2,-G);Ie=Math.floor(A.width*mt),pe=Math.floor(A.height*mt),A.isDataArrayTexture?Te=Rt.depth:A.isData3DTexture?Te=Math.floor(Rt.depth*mt):Te=1,Ge=0,je=0,ft=0}z!==null?(Ue=z.x,ct=z.y,zt=z.z):(Ue=0,ct=0,zt=0);let At=re.convert(U.format),gn=re.convert(U.type),Le;U.isData3DTexture?(Qe.setTexture3D(U,0),Le=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Qe.setTexture2DArray(U,0),Le=F.TEXTURE_2D_ARRAY):(Qe.setTexture2D(U,0),Le=F.TEXTURE_2D),oe.activeTexture(F.TEXTURE0),oe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let An=oe.getParameter(F.UNPACK_ROW_LENGTH),vt=oe.getParameter(F.UNPACK_IMAGE_HEIGHT),zs=oe.getParameter(F.UNPACK_SKIP_PIXELS),xn=oe.getParameter(F.UNPACK_SKIP_ROWS),Vc=oe.getParameter(F.UNPACK_SKIP_IMAGES);oe.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),oe.pixelStorei(F.UNPACK_SKIP_ROWS,je),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,ft);let hs=A.isDataArrayTexture||A.isData3DTexture,Gs=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let mt=qe.get(A),sn=qe.get(U),ui=qe.get(mt.__renderTarget),Nt=qe.get(sn.__renderTarget);oe.bindFramebuffer(F.READ_FRAMEBUFFER,ui.__webglFramebuffer),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Kt=0;Kt<Te;Kt++)hs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,G,ft+Kt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(U).__webglTexture,fe,zt+Kt)),F.blitFramebuffer(Ge,je,Ge+Ie,je+pe,Ue,ct,Ue+Ie,ct+pe,F.DEPTH_BUFFER_BIT,F.NEAREST);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||qe.has(A)){let mt=qe.get(A),sn=qe.get(U);oe.bindFramebuffer(F.READ_FRAMEBUFFER,k),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let ui=0;ui<Te;ui++)hs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,G,ft+ui):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,G),Gs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,fe,zt+ui):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,fe),G!==0?F.blitFramebuffer(Ge,je,Ge+Ie,je+pe,Ue,ct,Ue+Ie,ct+pe,F.COLOR_BUFFER_BIT,F.NEAREST):Gs?F.copyTexSubImage3D(Le,fe,Ue,ct,zt+ui,Ge,je,Ie,pe):F.copyTexSubImage2D(Le,fe,Ue,ct,Ge,je,Ie,pe);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gs?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Le,fe,Ue,ct,zt,Ie,pe,Te,At,gn,Rt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Le,fe,Ue,ct,zt,Rt.width,Rt.height,Te,At,Rt.data):F.texSubImage3D(Le,fe,Ue,ct,zt,Ie,pe,Te,At,gn,Rt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,Ue,ct,Ie,pe,At,gn,Rt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,Ue,ct,Rt.width,Rt.height,At,Rt.data):F.texSubImage2D(F.TEXTURE_2D,fe,Ue,ct,Ie,pe,At,gn,Rt);oe.pixelStorei(F.UNPACK_ROW_LENGTH,An),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,zs),oe.pixelStorei(F.UNPACK_SKIP_ROWS,xn),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,Vc),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Le),oe.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){$=0,H=0,Q=null,oe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Fe=Math.PI,ut=Fe*2,$e=Fe/180,an=(s=0,e=0,t=0)=>new P(s,e,t),Ic=an(0,1,0),M={ink:1578544,iron:2498884,black:922668,steel:4604005,band:4925762,blue:1522852,sky:3768300,cobalt:2105977,navy:1320536,sea:1080453,jade:769959,mint:6094796,pale:16773050,gold:16759614,sun:16767589,brass:12675873,rust:8337701,oak:9324843,stone:16763780,wall:15832386,orange:16749575,saffron:16757259,red:15021593,ruby:11083314,violet:6435729,leaf:1152130,lime:9821003,darkleaf:1205349,pink:16736867,white:16775128};function rs(s=13){let e=s|0;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296)}var ze=(s,e,t=0)=>[Math.sin(s)*e,t,-Math.cos(s)*e],Zn=(s,e,t)=>s+(e-s)*t,Pt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),kn=s=>(s=Pt(s))*s*(3-2*s);function Mt(s,e=0,t=0,n=0){let i=new xi;return i.position.set(e,t,n),s&&s.add(i),i}var am=new Map,om=new Map,$a=(s,e)=>(om.has(s)||om.set(s,e()),om.get(s)),n1=s=>s?.isColor?s:(am.has(s)||am.set(s,new we(s)),am.get(s)),lm=new Je,Td=new Wt,Q2=new Fn,ew=an(),Gi=an(),t1=new Ke,tw=s=>[M.gold,M.brass,M.sun,M.rust].includes(s),nw=s=>tw(s)?.92:[M.blue,M.cobalt,M.sea,M.sky,M.navy,M.jade,M.ink].includes(s)?.6:0,Be=class{constructor(){this.xyz=[],this.nrm=[],this.rgb=[],this.finish=[],this.idx=[],this.inlays=[]}add(e,t,n,i=[1,1,1],r=null,a=nw(t)){let o=this.xyz.length/3,l=e.attributes.position,c=e.attributes.normal,h=n1(t);this.inlays.at(-1)!==t&&this.inlays.push(o,t),r?.isQuaternion?Td.copy(r):r?Td.setFromEuler(Q2.set(...r)):Td.identity(),lm.compose(Gi.set(...n),Td,ew.set(...i)),t1.getNormalMatrix(lm);for(let u=0;u<l.count;u++){Gi.fromBufferAttribute(l,u).applyMatrix4(lm),this.xyz.push(Gi.x,Gi.y,Gi.z),Gi.fromBufferAttribute(c,u).applyMatrix3(t1).normalize(),this.nrm.push(Gi.x,Gi.y,Gi.z);let d=.9+.1*Gi.y;this.rgb.push(h.r*d,h.g*d,h.b*d),this.finish.push(a)}if(e.index)for(let u of e.index.array)this.idx.push(o+u);else for(let u=0;u<l.count;u++)this.idx.push(o+u);return this}orb(e,t,n,i=12,r=null,a){return this.add($a("s"+i,()=>new Cs(1,i,Math.max(5,Math.round(i*.65)))),e,t,typeof n=="number"?[n,n,n]:n,r,a)}gem(e,t,n,i=null,r=1.6){return this.add($a("o",()=>new Rs(1)),e,t,typeof n=="number"?[n,n,n]:n,i,r)}box(e,t,n,i=null,r){return this.add($a("b",()=>new Ni),e,t,n,i,r)}drum(e,t,n,i,r,a=16,o=null,l){let c=Math.max(n,i);return this.add($a("d"+a+":"+(n/c).toFixed(3)+":"+(i/c).toFixed(3),()=>new Ts(n/c,i/c,1,a)),e,t,[c,r,c],o,l)}ring(e,t,n,i,r=32,a=[Fe/2,0,0],o,l=1){let c=i/n;return this.add($a("r"+r+":"+c.toFixed(3),()=>new ur(1,c,6,r)),e,t,[n,n*l,n],a,o)}rod(e,t,n,i,r=i,a=8,o){let l=an(...t),c=an(...n),h=c.clone().sub(l),u=h.length();if(u<.001)return this;let d=new Wt().setFromUnitVectors(Ic,h.normalize());return this.drum(e,l.add(c).multiplyScalar(.5).toArray(),r,i,u,a,d,o)}curl(e,t,n,i=8,r=12,a=1,o){let l=new cr(t.map(p=>an(...p))),c=l.computeFrenetFrames(r,!1),h=l.getSpacedPoints(r),u=[],d=[];for(let p=0;p<=r;p++){let g=p/r*(n.length-1),m=Math.floor(g),x=Zn(n[m],n[m+1]??n[m],g-m);for(let v=0;v<i;v++){let y=v*ut/i,b=h[p].clone().addScaledVector(c.normals[p],x*Math.cos(y)).addScaledVector(c.binormals[p],x*Math.sin(y)*a);if(u.push(...b.toArray()),p>0){let E=(p-1)*i+v,S=(p-1)*i+(v+1)%i;d.push(E,S,E+i,S,S+i,E+i)}}}let f=new et;return f.setAttribute("position",new Se(u,3)),f.setIndex(d),f.computeVertexNormals(),this.add(f,e,[0,0,0],void 0,null,o)}geometry(){let e=new et;for(let[t,n,i]of[["position",this.xyz,3],["normal",this.nrm,3],["color",this.rgb,3],["finish",this.finish,1]])e.setAttribute(t,new Se(n,i));return e.setIndex(this.idx),e.userData.inlays=this.inlays,e.computeBoundingSphere(),e}mesh(e,t,n=0,i=0,r=0,a=!0){let o=new Ut(this.geometry(),t);return o.castShadow=a,o.receiveShadow=!0,o.position.set(n,i,r),e?.add(o),o}};function i1(s=987){let e=rs(s),t=256,n=new Uint8Array(t*t*4);for(let r=0;r<n.length;r+=4)n[r]=e()*256,n[r+1]=e()*256,n[r+2]=0,n[r+3]=255;for(let r=0;r<380;r++){let a=e()*t,o=e()*t,l=e()*2-1,c=e()*14+1;for(let h=0;h<c;h++)n[4*(((o+h*l|0)&255)*t+((a+h|0)&255))+2]=e()*120+135}let i=new un(n,t,t);return i.needsUpdate=!0,i.wrapS=i.wrapT=_s,i.minFilter=oi,i.magFilter=Ct,i.generateMipmaps=!0,i}function s1(s){let e=new Ps({vertexColors:!0,roughness:.6,metalness:.06});return e.onBeforeCompile=t=>{t.uniforms.uWear={value:s};let n=`varying float vFinish; varying vec3 vPiece;
`;t.vertexShader=`attribute float finish;
`+n+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vFinish=finish; vPiece=position;
    `),t.fragmentShader=`uniform sampler2D uWear;
`+n+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 coord = (vPiece.xz + vPiece.y * vec2(.53,-.71)) * .004;
        vec3 chips = texture2D(uWear,coord).rgb;
        float burnish = min(vFinish,1.);
        float sap = max(vFinish - 1.,0.);
        float broad = texture2D(uWear,coord*.032).r;
        diffuseColor.rgb *= .82 + .18*chips.g + .21*broad;
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.94,.53,.15),chips.b * burnish * .57);
        totalEmissiveRadiance += diffuseColor.rgb*sap*1.45;
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor = .06 + .37 * burnish;
        roughnessFactor = .86 - .57*burnish + .13*(chips.r-.5);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal = normalize(normal + .043*(chips - vec3(.5,.5,.0)));
      `).replace("#include <opaque_fragment>",`
        float rim = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        vec3 sky = mix(vec3(.035,.12,.19),vec3(.34,.32,.25),smoothstep(-.5,.7,normal.y));
        outgoingLight += (rim*.63+.045)*burnish*sky;
        outgoingLight += burnish*vec3(.12,.22,.36)*pow(max(0.,dot(normal,normalize(vec3(-.25,.42,.86)))),18.);
        #include <opaque_fragment>
      `)},e}var cm=new WeakMap;function wr(s,e,t,n,i,r,a,o=M.red,l=.65){let c=new et,h=[],u=[],d=[],f=[],p=12;for(let m=0;m<=p;m++)for(let x=0;x<=4;x++){let v=m*5+x;h.push(0,0,0);let y=n1(x===0||x===4||m===1?M.sun:o);d.push(y.r,y.g,y.b),f.push(0),m&&x&&u.push(v-6,v-5,v-1,v-1,v-5,v)}if(c.setAttribute("position",new Se(h,3)),c.setAttribute("color",new Se(d,3)),c.setAttribute("finish",new Se(f,1)),c.setIndex(u),!cm.has(e)){let m=e.clone();m.side=$n,m.onBeforeCompile=e.onBeforeCompile,cm.set(e,m)}let g=new Ut(c,cm.get(e));return g.position.set(t,n,i),g.rotation.y=l,g.frustumCulled=!1,s.add(g),m=>{let x=c.attributes.position;for(let v=0;v<=p;v++){let y=v/p,b=Math.sin(y*9-m*5+t),E=Math.cos(y*11-m*4+i);for(let S=0;S<=4;S++){let _=S/4;x.setXYZ(v*5+S,r*y,-a*(_*(1-.84*y)+y*.26)+y*(b*a*.25-3),y*(E*r*.098+_*b*6))}}x.needsUpdate=!0,c.computeVertexNormals()}}function r1(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"rgba(30,13,36,.7)"),t.addColorStop(.58,"rgba(47,20,42,.32)"),t.addColorStop(1,"rgba(45,18,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new fa(s);return n.colorSpace=cn,new ii({map:n,transparent:!0,depthWrite:!1})}function Ya(s,e,t,n,i,r,a=2){let o=new Ut($a("flat",()=>new ts(1,1)),e);return o.rotation.x=-Fe/2,o.position.set(t,a,n),o.scale.set(i,r,1),s.add(o),o}var iw={pip:0,wing:1,burst:2,rope:3,cannon:4,helm:5,shield:6,gear:7,flask:8,ray:9,mine:10,leaf:11,coin:12,forge:13,skiff:14,fruit:15},sw={socket:"gear",rebound:"cannon",volley:"cannon",crack:"cannon",speed:"gear",flame:"burst",magnet:"gear",sight:"helm",ward:"shield",spike:"mine",stomp:"pip",horn:"burst",lantern:"skiff",heat:"wing",spin:"gear",splash:"flask",root:"leaf",sun:"ray",prism:"ray",drop:"flask",bee:"wing",flag:"skiff"},Tn=(s,e="")=>{let t=iw[sw[s]||s]??0;return'<i aria-hidden="true" class="relic '+e+'" style="--ix:'+t%4*100/3+"%;--iy:"+Math.floor(t/4)*100/3+'%"></i>'},a1={play:"M8 5 20 12 8 19Z",pause:"M8 5v14M16 5v14",close:"M6 6l12 12M18 6 6 18",down:"M5 9l7 7 7-7",prev:"m14.5 5-7 7 7 7",next:"m9.5 5 7 7-7 7",go:"M4 12h16M13 5l7 7-7 7",return:"M19 12H4m7-7-7 7 7 7",lock:"M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",sound:"M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",mute:"M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6",check:"m4 12 5 5L20 6",reset:"M4 11a8 8 0 1 1 1 5M4 4v7h7",ccw:"M4 11a8 8 0 1 1 1 6M4 4v7h7",cw:"M20 11a8 8 0 1 0-1 6M20 4v7h-7",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6Zm0 0v14",camp:"M4 20V8l8-5 8 5v12H4Zm5 0v-8h6v8M2 8l10-6 10 6",map:"M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2V5Zm7-2v16m6-14v16",export:"M4 15v5h16v-5m-8 0V3M7 8l5-5 5 5",import:"M4 15v5h16v-5M12 3v12M7 10l5 5 5-5",settings:"M3 6h3m4 0h11M3 12h11m4 0h3M3 18h6m4 0h8M6 4h4v4H6zm8 6h4v4h-4zm-5 6h4v4H9Z",route:"M5 19h11a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6h10m-3-3 3 3-3 3M3 17h4v4H3Z",bolt:"m14 2-10 12h7l-1 8 10-13h-7z",flame:"M12 22c-5 0-8-3-8-7q0-4 4-8l1 5q5-5 3-10 8 6 8 13 0 7-8 7Z",gem:"M12 2 22 12 12 22 2 12Z",heart:"M12 21 4 13Q0 7 6 4q4-1 6 3 2-4 6-3 6 3 2 9Z",time:"M5 3h14M5 21h14M7 3c0 5 1 7 5 9-4 2-5 4-5 9m10-18c0 5-1 7-5 9 4 2 5 4 5 9",shield:"M12 2 21 6v5q0 7-9 11-9-4-9-11V6Z",eye:"M2 12Q12-2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.1",plus:"M4 12h16M12 4v16",minus:"M4 12h16",external:"M14 4h6v6m0-6L10 14m9-1v7H4V5h7",target:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v6m0 10v6M1 12h6m10 0h6",fast:"M3 5l9 7-9 7ZM12 5l9 7-9 7Z",star:"m12 2 2.8 6.6L22 12l-7.2 3.4L12 22l-2.8-6.6L2 12l7.2-3.4Z"},We=(s,e="")=>'<svg aria-hidden="true" class="ico '+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(s==="pause"?4:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+(a1[s]||a1.star)+'"/></svg>',as=(s="Nima")=>'<span class="face '+s.toLowerCase()+'" aria-hidden="true"></span>',os=s=>'<span class="money">'+Tn("coin")+"<span>"+Number(s).toLocaleString("en-US")+"</span></span>",o1='<span class="ornament" aria-hidden="true"><i></i><b></b><i></i></span>',Ce=(s,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+s+'" '+n+">"+e+"</button>",hm=s=>String(s).replace(/[&"<>'`]/g,e=>"&#"+e.charCodeAt(0)+";"),Lc=(s,e)=>'<kbd data-code="'+hm(e||s)+'">'+s+"</kbd>",Vi=s=>String(s).padStart(2,"0"),rw=[[52,146,239,332,429],[52,146,241,337,433],[53,148,244,339,436],[55,147,243,338,432],[54,151,245,339,435]];function Tr(s){let e=Math.floor(s/20),t=(s%4*100+50-46)/308*100,n=(rw[e][Math.floor(s%20/4)]-46)/408*100;return`<i class="relic glyph-${e+1}" aria-hidden="true" style="--ix:${t.toFixed(3)}%;--iy:${n.toFixed(3)}%"></i>`}function aw(s){let e={grain:{value:s},hour:{value:0},land:{value:0}},t=new De.Mesh(new De.SphereGeometry(6500,36,20),new De.ShaderMaterial({side:De.BackSide,depthWrite:!1,uniforms:e,toneMapped:!1,vertexShader:`
        varying vec3 ray;
        void main(){
          ray=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform sampler2D grain;
        uniform float hour;
        uniform float land;
        varying vec3 ray;
        float field(vec2 v){return texture2D(grain,v/256.).r;}
        float cloud(vec2 p){
          return .52*field(p)+.275*field(p*2.04)+.136*field(p*4.3)+.069*field(p*9.);
        }
        void main(){
          vec3 d=normalize(ray);
          float y=d.y;
          vec2 edge=normalize(d.xz+vec2(.000001));
          float x=atan(d.x,-d.z);
          float t=hour;
          float night=float(land==2.);
          float heat=float(land==3.);
          float sea=float(land==4.||land==1.);
          vec3 horizon=mix(mix(mix(vec3(1.,.85,.65),vec3(1.,.906,.76),sea),vec3(.827,.65,.85),night),vec3(1.,.55,.24),heat);
          vec3 peak=mix(mix(vec3(.17,.42,.79),vec3(.12,.13,.39),night),vec3(.4,.12,.23),heat);
          float phase=smoothstep(-.1,.5,y);
          vec3 col=mix(horizon,peak,pow(phase,.58));
          float f=length(d-normalize(vec3(-.38,.143,-1.)));
          float glow=exp(-f*4.6);
          col+=vec3(.66,.47,.18)*glow;
          float disc=1.-smoothstep(.046,.047,f);
          col=mix(col,mix(vec3(1.,1.,.86),vec3(.95,.95,1.),night),disc);
          vec2 uv=(12.+38.*y)*edge+vec2(t*.26,11.);
          float v=cloud(uv+vec2(1.,2.)*field(uv*.53));
          vec3 milk=mix(vec3(1.,.93,.8),vec3(.63,.44,.72),night);
          col=mix(col,milk,.54*smoothstep(.53,.71,v)*smoothstep(-.05,.17,y));
          col+=.1*vec3(1.,.78,.59)*smoothstep(.63,.68,v);
          if(heat>0.){
            vec2 wind=vec2(x*40.7436654,24.*y-1.38*t);
            wind.x+=1.84*field(vec2(wind.x,wind.y*.42))+sin(y*16.-t)*.6;
            float plume=.56*field(wind)+.33*field(2.*wind)+.11*field(4.*wind);
            float fire=plume*(1.-smoothstep(.02,.36,y))+.3*(1.-smoothstep(.01,.125,y));
            col=mix(col,vec3(.46,.14,.18),smoothstep(.25,.51,fire));
            col+=vec3(.75,.26,.06)*smoothstep(.43,.78,fire);
            col+=vec3(.59,.49,.18)*smoothstep(.69,1.04,fire);
          }
          if(night>0.){
            vec2 stars=floor(vec2(x*651.899,y*640.));
            float glint=field(stars+.5);
            col+=vec3(.8,.8,1.)*smoothstep(.99,1.,glint)*smoothstep(.05,.4,y)*(.67+.33*sin(t*2.+stars.x));
          }
          // Several distant ridges, with abrupt spires interrupting the sand.
          for(int i=0;i<3;i++){
            float j=float(i);
            float p=x*9.+61.*j;
            vec2 path=edge*9.+vec2(31.,61.*j);
            float n=cloud(path);
            float m=field(path*2.3);
            float rim=.126*(n-.29)+.024*cos(p*2.)-.049*j;
            float pinnacle=smoothstep(.58,.71,m);
            rim+=.083*pinnacle*(.6+.4*field(path*5.));
            rim+=night*.14*pow(abs(fract(x*10.185916+j*.15)*2.-1.),7.)*m;
            rim-=sea*.043;
            vec3 ink=mix(mix(vec3(.69,.32,.31),vec3(.22,.16,.38),night),vec3(.45,.1,.12),heat);
            vec3 rock=mix(horizon,ink,(.33+j*.16)*(.65+.37*field(path*4.)));
            rock+=.065*vec3(1.,.66,.48)*(1.-smoothstep(.003,.014,rim-y));
            col=mix(col,rock,1.-smoothstep(rim-.001,rim+.001,y));
          }
          col=mix(col,horizon,1.-smoothstep(-.108,.024,y));
          float graininess=field(gl_FragCoord.xy)-.5;
          gl_FragColor=vec4(col+.014*graininess,1.);
        }`}));return t.frustumCulled=!1,t.renderOrder=-10,{sky:t,uniforms:e}}function ow(){let e=new Float32Array(288),t=new Float32Array(96),n=new De.BufferAttribute(e,3),i=new De.BufferAttribute(t,1),r=new De.BufferGeometry;r.setAttribute("position",n),r.setAttribute("fade",i);let a={tint:{value:new De.Color},resolution:{value:1}},o=new De.ShaderMaterial({uniforms:a,depthWrite:!1,transparent:!0,vertexShader:`
      attribute float fade;
      varying float density;
      uniform float resolution;
      void main(){
        density=abs(fade);
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        float scale=fade>0.?10.:44.+65.*(1.-density);
        gl_PointSize=clamp(resolution*scale/max(1.,-p.z),1.,180.);
      }`,fragmentShader:`
      varying float density;
      uniform vec3 tint;
      void main(){
        float r=length(gl_PointCoord-.5);
        float densityAtPoint=1.-smoothstep(.0,.5,r);
        gl_FragColor=vec4(tint,densityAtPoint*density);
      }`}),l=new De.Points(r,o),c=[];l.frustumCulled=!1;let h=0;return{cloud:l,particles:c,lift(u,d,f){for(let p=0;p<9;p++){let g=h++%96,m=g*1.57;c[g]={x:u+Math.sin(g*45)*19,z:d+Math.cos(g*23)*14,t:f,v:21+23*Math.sin(g)**2,b:m,speck:p%3===1}}},update(u,d,f){a.tint.value.setHex(l1[f],De.LinearSRGBColorSpace),a.resolution.value=u.height*u.pixel*1.62;for(let p=0;p<96;p++){let g=c[p];if(!g){t[p]=0;continue}let m=d-g.t,x=m/(g.speck?.74:1.4);if(x>=1||x<0){t[p]=0;continue}e[p*3]=g.x+(57+Math.sin(g.b)*64)*m,e[p*3+1]=g.speck?11+230*m-314*m*m:g.v*(.28+m)+6,e[p*3+2]=g.z-(77+Math.cos(g.b)*57)*m,t[p]=(g.speck?.94:-.4)*(1-x)**1.3}n.needsUpdate=i.needsUpdate=!0}}}var l1=[16767398,16771011,13870809,16747581,16771011],Ad=s=>document.getElementById(s),Za=(s,e,t)=>Ce("lens:"+s,We(e),"small-round metal",'title="'+t+'" aria-label="'+t+'"');function c1(){return`<section class="lookout" role="dialog" aria-modal="true" aria-label="Lookout. The crossing is paused." tabindex="-1">
    <div class="pane">
      <div class="lens-menu">
        ${Ce("back",We("return")+" Back","dark-btn","data-first")}
        <span class="lens-title">Lookout <small>Time paused</small></span>
        ${Ce("lens:snap",We("export")+" Photo","bronze",'aria-label="Save a photo"')}
      </div>
      <div class="lens-tools">
        <div class="lens-tip">Drag to orbit · Tap the scene to bring controls back</div>
        <div class="lens-strip">
          ${Za("left","ccw","Orbit left")+Za("right","cw","Orbit right")+Za("rise","down","Raise camera")+Za("lower","down","Lower camera")+Za("far","minus","Zoom out")+Za("near","plus","Zoom in")}
        </div>
        <div class="lens-actions">
          ${Ce("lens:crew","Crew","dark-btn")+Ce("lens:freeze","Still","dark-btn")+Ce("lens:drift","Orbit","dark-btn")+Ce("lens:hide",We("eye")+" Hide","dark-btn")}
        </div>
      </div>
    </div>
  </section>`}var Ed=class{constructor(e){this.app=e;let t=this.scene=e.scene;this.camera=new De.PerspectiveCamera(34,1,2,8e3),this.target=new De.Vector3,this.fog=new De.Fog(16767398,1300,3200),this.active=!1;let n=Ad("veil");n.addEventListener("pointerdown",r=>{!this.active||r.button!==0||r.target.closest("button")||(this.drag={id:r.pointerId,x:r.clientX,y:r.clientY,yaw:this.yaw,pitch:this.pitch},n.setPointerCapture(r.pointerId))}),n.addEventListener("pointermove",r=>{if(!this.drag||r.pointerId!==this.drag.id)return;let{x:a,y:o,yaw:l,pitch:c}=this.drag,h=(a-r.clientX)*212/t.width,u=(r.clientY-o)*116/t.height;Math.abs(h)+Math.abs(u)>1&&(this.drag.moved=!0,this.yaw=l+h,this.pitch=Pt(c+u,this.person?-9:1.2,this.person?38:80),this.limit(),this.drift=!1,this.labels(),this.freeze&&e.draw())});let i=r=>{!this.drag||r.pointerId!==this.drag.id||(!this.drag.moved&&r.type==="pointerup"&&(this.clean?this.hide(!1):(t.greet(),e.sound.fx("pip",.46,.8))),this.drag=null)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("wheel",r=>{this.active&&(r.preventDefault(),this.zoom(r.deltaY*.001),e.draw())},{passive:!1})}enter(){let e=this.scene;this.sky||(Object.assign(this,aw(e.texture)),this.dust=ow(),e.scene.add(this.sky,this.dust.cloud)),Object.assign(this,{active:!0,yaw:8,pitch:6.2,dist:1360,drift:!1,freeze:e.options.reduced,drag:null,origin:[e.time,e.travel,e.pip.helloAt],clean:!1,person:0}),this.dust.particles.length=0,this.dust.cloud.visible=!e.options.reduced&&!e.options.lite,this.sky.visible=!0,e.scene.fog=this.fog,Ad("app").classList.add("tour"),this.labels(),this.app.draw()}leave(){if(!this.active)return;this.active=!1,this.drag=null;let e=this.scene;e.time=this.origin[0],e.travel=this.origin[1],e.pip.helloAt=this.origin[2];for(let t of e.pip.crew)t.focus=!1;this.fill&&(this.fill.visible=!1),e.scene.fog=null,this.sky.visible=!1,this.dust.cloud.visible=!1,Ad("app").classList.remove("tour","no-tools"),this.app.draw()}zoom(e){this.dist=Pt(this.dist*Math.exp(e),this.person?39:500,this.person?147:1860)}limit(){if(!this.person)return;let e=this.scene.pip.crew[this.person-1].yaw;this.yaw=Pt(this.yaw,e-58,e+58)}crew(){this.person||(this.previous={yaw:this.yaw,pitch:this.pitch,dist:this.dist}),this.person=(this.person+1)%3;let e=this.scene.pip.crew;e.forEach((t,n)=>t.focus=n+1===this.person),this.person?(this.fill||(this.fill=new De.DirectionalLight(16769468,1.88),this.scene.scene.add(this.fill,this.fill.target)),this.fill.visible=!0,this.yaw=e[this.person-1].yaw+6,this.pitch=2.4,this.dist=67,this.scene.greet()):(this.fill.visible=!1,Object.assign(this,this.previous)),this.drift=!1,this.labels(),this.app.draw()}labels(){let e=t=>document.querySelector('[data-do="lens:'+t+'"]');e("crew").textContent=["Crew","Oren","Pip"][this.person],e("crew").ariaLabel=["Crew · Visit Nima and Oren","Oren · Visit the workshop","Pip · Return to the keep"][this.person],document.querySelector(".lens-title").firstChild.data=["Lookout ","Nima ","Oren "][this.person],document.querySelector(".lens-tip").textContent=this.person?"Tap to wave · Choose "+(this.person===1?"Oren":"Pip")+" to switch views":"Drag to orbit · Tap the scene to bring controls back";for(let t of["freeze","drift"]){let n=e(t);n&&(n.ariaPressed=""+this[t],n.classList.toggle("selected",this[t]))}}hide(e){this.clean=e,Ad("app").classList.toggle("no-tools",e),e?document.querySelector(".lookout").focus({preventScroll:!0}):document.querySelector('[data-do="lens:hide"]').focus({preventScroll:!0})}command(e){if(e==="crew")return this.crew();if(e==="hide")return this.hide(!this.clean);if(e==="drift"||e==="freeze"){this[e]=!this[e],this.labels();return}if(e==="snap"){this.app.draw(),this.scene.canvas.toBlob(t=>{if(!t)return this.app.toast("Couldn’t take that photo.");let n=document.createElement("a");n.href=URL.createObjectURL(t),n.download="Pip-crossing-"+this.app.w.leg+".png",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}),this.app.sound.fx("lock");return}e==="near"||e==="far"?this.zoom(e==="near"?-.16:.16):(this.drift=!1,this.labels(),this.yaw+=e==="left"?-18:e==="right"?18:0,this.pitch=Pt(this.pitch+(e==="rise"?9:e==="lower"?-9:0),this.person?-9:1.2,this.person?38:80),this.limit()),this.app.draw()}view(e){let t=this.scene,n=t.game.w,i=this.camera;this.drift&&!this.person&&(this.yaw+=e*6.8);let r=(this.person&&this.drift?this.scene.pip.crew[this.person-1].yaw+Math.sin(t.time*.37)*30:this.yaw)*$e,a=this.pitch*$e,o=t.width/t.height,l=Math.min(4200,this.dist/Math.min(1,o*(this.person?1.55:1.04))),c=149+40*Math.sin(a)+107*Pt((this.pitch-12)/14)*Pt((1280-this.dist)/355),h=l*Math.cos(a),u=this.target.set(0,c,0);this.person&&(this.scene.pip.crew[this.person-1].mark.getWorldPosition(u),u.y+=5*Pt((64-this.dist)/23)),i.position.set(h*Math.sin(r),l*Math.sin(a),h*Math.cos(r)).add(u),this.person&&(this.fill.position.copy(i.position),this.fill.position.y+=20,this.fill.target.position.copy(u)),i.aspect=o,i.fov=34,i.lookAt(u),i.updateProjectionMatrix(),i.updateMatrixWorld(),this.sky.position.copy(i.position);let d=n.watch?2:n.escort?4:n.biome;return this.dust.cloud.visible&&this.dust.update(t,t.time,d),this.uniforms.land.value=d,this.uniforms.hour.value=t.time,this.fog.color.set(l1[d]),this.fog.near=l+(this.person?10:315),this.fog.far=l+(this.person?530:1860),i}};var{sin:Dc,cos:h1}=Math;function um(s){let e=new Be,t=s?15022632:M.sky;e.orb(4725044,[0,3,0],[32,21,41],12),e.orb(t,[0,14,-7],[34,28,39],14),e.orb(s?M.ruby:M.navy,[0,2,27],[23,19,21],12);for(let n of[-1,1])e.orb(M.ink,[n*13,9,39],[9,8,9],9),e.orb(M.white,[n*13,11,44],[6,5,6],8,null,1.84),e.curl(M.gold,[[n*18,-5,35],[n*28,-3,51],[n*12,6,56]],[5,3,.3],6,6),e.box(M.oak,[n*26,24,-10],[22,16,38],[0,0,-n*.24]),e.box(M.gold,[n*29,31,-10],[16,5,29],[0,0,-n*.24]),e.rod(M.wall,[n*25,24,-24],[n*20,64,-24],2,2,5);return e.drum(M.brass,[0,38,-9],22,25,7,10),e.orb(M.pale,[0,44,-10],[19,21,18],12),e.orb(M.leaf,[0,58,-12],[25,13,24],10),e.ring(M.gold,[0,60,-12],25,3,12),e.rod(M.oak,[0,60,-21],[0,102,-21],2.3,1.7,6),e.box(M.pale,[13,95,-21],[27,16,3],[.1,.16,-.15]),e.gem(M.mint,[0,102,-21],6,null,1.67),e.orb(M.navy,[0,29,17],[11,16,12],9),e.orb(M.oak,[0,45,18],[9,11,10],10),e.orb(M.saffron,[0,51,17],[12,7,13],9),e.geometry()}function Rd(s,e,t){let n=s%3-1,i=Math.floor(s/3),r=34*$e,a=516+i*148+(s%3===1?55:0)+Dc(e*2.2+s)*12,o=n*160+Dc(e*1.35+s*2)*14,l=Dc(r)*a+h1(r)*o,c=-h1(r)*a+Dc(r)*o;return[l,29+Dc(12*e+s*7)*2,c*(1+(t-1)*.53)]}function u1(){let s=new Be;s.orb(2627116,[0,0,3],[32,25,41],12),s.orb(16729366,[0,13,-4],[28,24,38],12,null,1.79);for(let e of[-1,1])s.orb(4793152,[e*17,18,-11],[17,21,34],10,[.02,-e*.25,0]),s.rod(16771774,[e*28,11,12],[e*43,26,-28],7,1,5),s.curl(16233077,[[e*20,21,-24],[e*29,20,5],[e*15,20,32]],[3,4,1],5,5),s.gem(16760630,[e*14,14,33],[10,5,13],[0,.02,e*.2],2.1),s.rod(M.iron,[e*12,-4,30],[e*21,-3,57],7,.3,4);for(let e=0;e<4;e++)s.gem(e%2?16758576:16728609,[0,36,-29+e*16],[5,22-e*2,9],[.72,0,0],1.85);return s.geometry()}var{sin:on,cos:ls,abs:d1}=Math,Bn=s=>s<300?s*1.33:399+(s-300)*.604;function Ja(s,e,t,n=26,i=26,r=0){let a=e*$e,o=on(a)*t*s.ratio,l=-(ls(a)*t*s.stretch*s.sin+r*s.cos)*s.ratio,c=1;for(let h of s.occupied||[]){let u=h.left-27-s.cx,d=h.right+27-s.cx,f=h.top-i-s.cy,p=h.bottom+n-s.cy;if(d1(o)<.001&&(u>0||d<0)||d1(l)<.001&&(f>0||p<0))continue;let g=u/(o||1e-4),m=d/(o||1e-4),x=f/(l||1e-4),v=p/(l||1e-4),y=Math.max(Math.min(g,m),Math.min(x,v)),b=Math.min(Math.max(g,m),Math.max(x,v));y<=b&&y>0&&(c=Math.min(c,y))}return[s.cx+o*c,s.cy+l*c]}var Ka=(s,e)=>Ja(s,e,Bn(680),26,36),Ld=(s,e)=>Ja(s,e.a,Bn(e.r),50,27,76);function mm(s,e,t=0,n=1){let[i,,r]=ze(s*$e,Bn(e));return[i,t,r*n]}var Nc=(s,e,t)=>s===7||s===12?78+on(e*5+t)*16:s===9?70:s===10?53:31,lw=[0,1,1,1.29,1.17,.98,1.22,1.06,1.25,2.65,1.59,.77,1.03],pm=class{constructor(e,t,n,i=96,r=!0){let a=this.mesh=new De.InstancedMesh(t,n,i);a.count=0,a.frustumCulled=!1,a.instanceMatrix.setUsage(De.DynamicDrawUsage),a.castShadow=r,a.receiveShadow=r,e.add(a),this.object=new De.Object3D}reset(){this.mesh.count=0}add(e,t=1,n=0,i=0,r=0,a=null){let o=this.mesh,l=this.object;o.count>=o.instanceMatrix.count||(l.position.set(...e),Array.isArray(t)?l.scale.set(...t):l.scale.setScalar(t),n?.isQuaternion?l.quaternion.copy(n):l.rotation.set(i,n,r,"YXZ"),l.updateMatrix(),o.setMatrixAt(o.count,l.matrix),a&&o.setColorAt(o.count,a),o.count++)}commit(){let e=this.mesh;e.visible=!!e.count,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}},Pd=12919856,gm=7738164,f1=5773127,dm=16748322;function fm(s,e=1){let t=new Be;if(s===12){t.gem(5903669,[0,0,0],[29,29,47],[.24,0,.4],.45);for(let r=0;r<6;r++){let a=r*Fe/3;t.gem(r%2?16730148:dm,[on(a)*18,ls(a)*18,-16-r*3],[10,14,38+r*4],[.23,0,a],1.7)}return t.orb(M.sun,[0,0,27],[16,16,19],10,null,2),t.geometry()}if(s===10){t.orb(f1,[0,1,-14],[32,27,34],14),t.ring(M.brass,[0,0,-28],27,5,12,[0,0,0]);for(let r of[-1,1])t.curl(r>0?16667940:Pd,[[r*6,2,0],[r*27,11,21],[r*22,17,53],[r*6,22,65]],[17,19,9,.3],8,9),t.curl(M.pale,[[r*36,16,26],[r*28,19,51],[r*7,22,65]],[4,4,.3],5,6),t.gem(M.white,[r*11,24,-2],[5,5,11],null,1.9);return t.geometry()}let n=[0,Pd,10039686,12400201,9053270,10043697,8722517,16738101,10757689,[Pd,6960053,7543879][e-1],0,16667708][s],i=s===9?2299193:gm;t.orb(M.ink,[0,-7,0],[29,19,38],12),t.orb(n,[0,7,-6],[31,24,37],14),t.orb(i,[0,0,23],[25,21,23],12);for(let r of[-1,1])t.orb(M.black,[r*14,6,33],[12,10,9],8,[0,0,r*.32]),t.orb(16772229,[r*15,9,37],[8,7,6],8,[-.2,0,r*.46],1.85),t.rod(M.ink,[r*8,-5,32],[r*21,-9,48],7,2.5,6),t.rod(M.pale,[r*20,-8,46],[r*8,-10,53],4,.2,6),t.orb(s===2?13845935:n,[r*14,10,-11],[16,19,32],10,[.12,-r*.15,0]),t.rod(M.ink,[r*14,8,26],[r*32,20,44],2,.7,5),t.orb(dm,[r*32,20,44],2.7,6,null,1.35);if(t.rod(i,[0,27,-28],[0,28,6],2.3,3,6),s===1||s===11)for(let r of[-1,1])t.gem(M.orange,[r*14,28,-15],[6,3,10],[0,r*.35,0],.25),t.orb(M.ruby,[r*24,10,11],8,8);else if(s===2)for(let r of[-1,1])t.curl(M.white,[[r*16,8,-10],[r*26,16,-36],[r*39,26,-62]],[7,5,.5],6,6),t.gem(16742589,[r*13,28,-13],[8,5,24],[0,-r*.18,0]);else if(s===3){for(let r=0;r<3;r++){let a=-23+r*18;t.orb(M.iron,[0,14,a],[36,25,13],10),t.orb(r===2?M.rust:9582151,[0,18,a+3],[35,24,11],10),t.rod(M.pale,[0,32,a],[0,54,a-9],8,.3,6)}t.curl(M.white,[[0,16,23],[0,28,44],[0,52,62]],[12,8,.2],7,8)}else if(s===4)t.curl(8525380,[[0,-6,-31],[0,17,-60],[0,53,-49],[0,60,-19]],[10,11,8,9],8,11),t.orb(M.ruby,[0,55,-13],[17,17,19],10),t.gem(16751408,[0,56,3],[11,12,25],[.36,0,0],1.7);else if(s===5)t.gem(M.iron,[0,25,-5],[17,39,36],[.34,0,0],.5),t.gem(M.red,[0,42,-11],[8,22,26],[.34,0,0],1.15);else if(s===6){t.orb(f1,[0,13,-11],[35,33,38],11);for(let r=0;r<6;r++){let a=r*ut/6;t.orb(r%2?dm:M.sun,[21*on(a),34,21*ls(a)-9],10,8,null,1.2)}}else if(s===7)t.orb(M.darkleaf,[0,8,-14],[11,15,42],9),t.rod(M.sun,[0,21,-27],[0,29,-41],7,.4);else if(s===8){for(let r=0;r<7;r++){let a=r*ut/7;t.gem(r%2?M.ruby:16732182,[23*on(a),25,23*ls(a)-15],[10,38,12],[ls(a)*.65,0,-on(a)*.65],r%2?.74:1.76)}t.orb(M.sun,[0,33,-12],15,9,null,1.8)}else if(s===9){t.orb(n,[0,9,-17],[43,32,46],18);for(let r=0;r<5;r++){let a=-44+r*12;t.orb(i,[0,22,a],[42,25,11],16),t.orb(n,[0,25,a+2],[41,25,10],16);for(let o of[-1,1])t.rod(M.pale,[o*33,26,a],[o*(53+r*2),35,a-13],6,.4,7)}t.orb(M.black,[0,47,-12],[17,11,21],14),t.gem(e===2?16730091:16732433,[0,55,-11],[13,17,17],null,1.95);for(let r of[-1,1])t.curl(M.pale,[[r*14,4,23],[r*28,12,47],[r*26,25,69],[r*14,39,77]],[9,10,6,.2],9,14),t.curl(M.gold,[[r*26,13,11],[r*18,20,27],[r*3,21,31]],[5,5,.5]),e===2&&t.gem(14111406,[r*44,31,-27],[17,12,56],[.41,-r*.94,0],.83),e===3&&t.curl(M.black,[[r*16,16,-43],[r*25,39,-68],[r*16,77,-63],[r*22,96,-24]],[12,10,7,.5]);e===1&&t.curl(M.ruby,[[0,10,-53],[0,42,-80],[0,91,-58],[0,81,-18]],[14,12,11,.3])}return t.geometry()}function p1(s){let e=new Be;for(let t of[-1,1])for(let n=0;n<3;n++){if((t+1)/2===(n+s)%2)continue;let i=24-n*23,r=43-n%2*-5;e.rod(M.ink,[t*14,-3,i*.56],[t*r,9,i],6,5,5),e.rod(gm,[t*r,9,i],[t*(r+4),-21,i*1.37],6,3,6),e.rod(M.black,[t*(r+4),-21,i*1.37],[t*(r+12),-30,i*1.5],4,.1,5),e.orb(Pd,[t*r,9,i],7,7)}return e.geometry()}function cw(){let s=new Be;return s.orb(16540730,[36,0,-10],[44,4,19],12,[0,.39,0]),s.orb(16759388,[30,1,13],[35,3,14],10,[0,-.33,0]),s.orb(M.ruby,[52,2,-15],[18,3,14],9),s.orb(M.pale,[54,3,-15],[10,2,10],9),s.geometry()}function m1(s){let e=new Be;e.orb(M.oak,[0,12,0],[29,15,50],14),e.orb(M.wall,[0,19,0],[28,10,47],12);for(let t of[-1,1])e.rod(M.rust,[t*29,5,-39],[t*29,5,37],4,4),e.rod(M.gold,[t*29,5,37],[t*29,17,51],4,2);if(s){e.rod(M.rust,[0,17,-11],[0,85,-11],3,2),e.drum(M.leaf,[0,49,-12],10,42,22,10),e.orb(M.white,[0,62,-12],9,9),e.box(M.white,[14,78,-12],[29,20,3],[.1,.15,.11]),e.orb(M.blue,[0,32,23],[12,14,10],9),e.orb(M.rust,[0,50,23],10,9),e.orb(M.orange,[0,55,23],[13,9,12],9);for(let t of[-1,1])e.rod(M.brass,[t*6,34,24],[t*21,53,26],4,3)}else e.rod(M.gold,[0,27,0],[0,31,51],12,10,9),e.orb(M.cobalt,[0,34,2],15),e.gem(M.orange,[0,50,0],[10,18,10]);return e.geometry()}function hw(){let s=new Be;s.orb(M.ink,[0,0,0],31,14),s.ring(M.gold,[0,0,0],31,4,16),s.orb(M.orange,[0,28,0],10,10,null,1.65);for(let e=0;e<8;e++){let t=e*Fe/4;s.rod(M.brass,ze(t,22),ze(t,49),11,.4)}return s.geometry()}var Cd=new De.Color,g1=an(),uw=new De.Quaternion,Id=class{constructor(e,t,n){let i=[],r=(a,o,l=t,c=!0)=>{let h=new pm(e,a,l,o,c);return i.push(h),h};this.batches=i,this.bodies=Array.from({length:13},(a,o)=>o===0?null:r(fm(o),o===9?1:96)),this.giants=[this.bodies[9],r(fm(9,2),1),r(fm(9,3),1)],this.sets=[r(p1(0),114),r(p1(1),114)],this.migrants=[r(um(!0),12),r(um(!1),12)],this.cinder=r(u1(),96),this.wings=r(cw(),192),this.shadows=r(new De.PlaneGeometry(1,1),144,n,!1),this.skiffs=r(m1(!1),3),this.boats=r(m1(!0),8),this.mines=r(hw(),2),this.chain=r(new Be().ring(M.brass,[0,0,0],9,2.6,8,[0,0,0],.95,1.6).geometry(),80),this.joint=r(new Be().drum(gm,[0,0,0],1,1,1,9).geometry(),40),this.knob=r(new Be().orb(M.ruby,[0,0,0],1,9).geometry(),40),this.drops=r(new Be().drum(M.sun,[0,0,0],10,10,6,8,void 0,1.2).geometry(),40)}segment(e,t,n){let i=g1.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]).length();this.joint.add([(e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5],[n,i,n],uw.setFromUnitVectors(Ic,g1.normalize())),this.knob.add(e,n*1.25)}update(e,t,n,i=1,r){let a=(l,c,h)=>mm(l,c,h,i);for(let l of this.batches)l.reset();for(let l of e.units){let c=l.kind;if(!c)continue;let h=-l.a*$e,u=t*16+l.serial*.75,d=lw[c],f=c===5&&l.r>545,p=f?-22:Nc(c,t,l.serial)+3*on(u)+l.lunge,g=a(l.a,l.r-l.lunge*3,p),[m,,x]=g;f||r?.add(g,d);let v=on(u*.5)*.075,y=l.hit>0&&!n.flashes?Cd.setRGB(2.2,1.9,1.4):l.burn?Cd.setRGB(1.9,.8,.3):l.wet?Cd.setRGB(.65,1.6,1.3):Cd.setRGB(1,1,1);if((e.leg>18&&e.leg<=24&&[1,2,7,11].includes(c)?this.cinder:c===9?this.giants[e.boss_type-1]||this.bodies[9]:this.bodies[c]).add(g,d,h+v,c===12?t*4:l.lunge*.05,v,y),this.shadows.add([m,3,x],[d*158,d*146,1],0,-Fe/2),c===10&&e.boss){let S=e.units[e.boss-1],_=a(S.a,S.r,72),w=a(l.a-6*l.side,S.r+77,99);this.segment(_,w,24),this.segment(w,g,21)}else if(c===7)for(let S of[-1,1])this.wings.add(g,d,h+(S>0?0:Fe),0,on(t*29)*.86);else if(c!==12&&!f)for(let S=0;S<2;S++){let _=S?1:-1;this.sets[S].add([m,p+Math.max(0,_*ls(u))*9,x],d,h+v+_*on(u)*.145,0,_*ls(u)*.16)}}let o=e.escort?e.saved:e.leg>18&&e.leg<=23?Math.min(3,1+e.saved):0;for(let l=0;l<o;l++){let c=Rd(l,t,i),h=-34*$e+on(t*1.3+l)*.075;this.migrants[l%2].add(c,1.01,h,0,on(7*t+l)*.026);let[u,d,f]=c;this.shadows.add([u,2,f],[141,165,1],0,-Fe/2);for(let p=0;p<2;p++){let g=p?1:-1,m=l*7+t*12;this.sets[p].add([u,d+Math.max(0,g*ls(m))*7,f],.94,h+g*on(m)*.117,0,g*ls(m)*.11)}}for(let l of e.signals)if(l.kind===1&&this.drops.add(a(l.a,l.r,27+on(7*t+l.serial)*8),1,0,t*4.8),l.kind>1){let c=a(l.a,l.r,0);r?.add([c[0],45,c[2]],l.kind===3?1.45:1),this.boats.add(c,l.kind===3?1.45:1.2,-34*$e,0,on(t*3)*.1),this.shadows.add([c[0],2,c[2]],[148,192,1],0,-Fe/2)}if(e.tech[82])for(let l of e.tech[88]?[69,354]:[69]){let c=a(l,381,7+on(t*4)*5);this.skiffs.add(c,1.04,-34*$e,0,on(t*2.6)*.14),this.shadows.add([c[0],3,c[2]],[119,146,1],0,-Fe/2)}if(e.tech[60])for(let l=0;l<1+e.tech[65];l++){let c=e.bearing+180*l,h=Bn(e.mine),u=Math.floor((h-180)/19),d=a(c,e.mine,38+on(t*7)*6);this.mines.add(d,1,t*2),this.shadows.add([d[0],2,d[2]],[107,107,1],0,-Fe/2);for(let f=0;f<u;f++){let p=f/u,g=ze(c*$e,Zn(203,h,p),33+159*(1-p)**3);g[2]*=Zn(1,i,p),this.chain.add(g,1,-c*$e+Fe/2,0,f%2?Fe/2:Fe/3)}}for(let l of this.batches)l.commit()}};var{sin:It,cos:pn}=Math,v1=4726841,Fs=3282983,vm=7025714,Ar=10241320,Dd=9379894,ja=11096368,xm=14915414,dw=16758082,fw=16772544,Er=2368625;function pw(s,e,t,n,i,r){let a=r?M.red:M.sea;s.drum(M.oak,[e,48,n],6,12,14,10),s.drum(M.stone,[e,(t+41)/2,n],6,7,t-41,12);for(let l=0;l<12;l++){let c=l*ut/12;s.rod(M.brass,[e+It(c)*7,40,n+pn(c)*7],[e+It(c)*6,t-8,n+pn(c)*6],.53,.56,5),l%2&&s.box(Er,[e+It(c)*6.2,t-22,n+pn(c)*6.2],[2.1,10,1],[0,c,0]),s.rod(M.rust,[e+It(c)*5,t-14,n+pn(c)*5],[e+It(c)*12,t-3,n+pn(c)*12],1.4,.73,6),s.rod(M.gold,[e+It(c)*12,t,n+pn(c)*12],[e+It(c)*12,t+5.5,n+pn(c)*12],.44,.33,7),s.orb(M.sun,[e+It(c)*12,t+5.6,n+pn(c)*12],.71,8),l%3===1&&s.gem(M.mint,[e+It(c)*12.7,t-2.5,n+pn(c)*12.7],[1.4,2.2,1.3])}s.ring(M.gold,[e,t-11,n],7,.72,12),s.drum(M.gold,[e,t-4.1,n],13,9,2.4,16),s.drum(a,[e,t-2.3,n],13.1,13.1,2,16),s.drum(M.gold,[e,t-1,n],13.8,13.8,1.1,16),s.drum(M.oak,[e,t-.3,n],13,13,.7,20),s.ring(M.brass,[e,t+.03,n],10.5,.3,20);for(let l=0;l<5;l++)s.box(M.rust,[e+(l-2)*4.4,t+.06,n],[.23,.15,l===2?24:20]);s.ring(M.gold,[e,t+5.25,n],12,.35,24),s.ring(M.rust,[e,t+3.92,n],12,.18,24);let o=i*$e;for(let l of[-1,1]){let c=e-8*It(o)+l*7*pn(o),h=n-8*pn(o)-l*7*It(o);s.rod(M.brass,[c,t,h],[c,t+27,h],.45,.31,7),s.gem(M.sun,[c,t+27,h],[.89,1.7,.89])}}function mw(s,e){for(let t of[-1,1]){let n=t*(e?1.65:2.1);s.rod(Er,[n,1.2,t*.46],[t*1.41,8.2,0],1.15,1.63,11),s.rod(v1,[n,1,t*.46],[n,4.38,t*.26],1.19,1.47,12),s.orb(Fs,[n,1,t*.45+.6],[1.4,1.05,2.05],12,[0,t*.29,0]),s.drum(Ar,[n,4.42,t*.26],1.53,1.54,.76,10),s.ring(M.gold,[n,4.48,t*.26],1.52,.15,10)}}function gw(s,e){let t=e?Er:Dd,n=e?3.2:4.1;s.drum(t,[0,-1,0],n-.64,n+.6,3.8,16),s.drum(M.gold,[0,-2.78,0],n+.56,n+.63,.24,16),s.drum(t,[0,2.7,0],n+.57,n-.7,5.65,16),s.orb(e?1386881:9313324,[0,4.4,0],[n+1,2.24,n+.2],15),s.rod(ja,[0,4,0],[0,7.6,0],2,1.56,12),s.drum(vm,[0,.09,0],n-.12,n,1.64,16),s.ring(M.gold,[0,.66,0],n-.16,.15,16),s.box(M.gold,[0,.07,n],[1.85,1.33,.33]),s.box(M.oak,[0,.1,n+.22],[1,.66,.2]);for(let i of[-1,1])s.rod(M.gold,[i*1.22,1,n-.7],[i*2.66,5,n-.15],.15,.21,7),s.box(Ar,[i*(n-.1),-.6,1.75],[1.5,2.1,2],[0,i*.85,0]),s.orb(M.gold,[i*n,-.2,2.5],.31,7),e||(s.drum(M.gold,[i*3.17,5,0],2.6,2.88,1.4,9,[0,0,-i*.33]),s.orb(14057769,[i*3.17,5.69,0],[2.6,.82,2.63],10,[0,0,-i*.33]));if(s.curl(Ar,[[3.13,5,.8],[1.8,4,n+.14],[-2.2,.6,n-.8],[-2.9,.1,1.5]],[.54,.65,.58,.5],8,12),s.gem(M.gold,[.55,2.98,n+.07],[.66,.9,.33]),e){for(let i=0;i<3;i++)s.ring(i===2?3949240:3416961,[0,5.6+i*.48,.28],3.45-i*.12,.7,22,[Fe/2,.13,i===1?.26:-.13]);s.curl(M.gold,[[-3.6,5.48,.9],[-2.43,5.05,2.88],[.15,4.4,3.9],[2.8,5,2.77],[3.5,5.5,1.22]],[.13,.14,.14,.14,.13],5,16),s.gem(M.jade,[-1.5,4.1,3.78],[.67,.88,.53])}else{for(let i=0;i<3;i++)for(let r=-2;r<=2;r++){let a=r*1.37;s.orb(i===2?M.gold:14060600,[a,1.44+i*1.21,n+.02-a*a*.079],[.82,.95,.4],7)}s.drum(Dd,[0,6,-.66],4.65,3.45,1.86,16),s.ring(M.sun,[0,6.86,-.66],4.63,.17,16)}}function xw(s,e,t){let n=Mt(s,0,7.5,.3),i=Mt(n,0,2.43,0),r=new Be,a=t?12872510:10899244,o=[];r.orb(a,[0,0,0],[4.1,4.49,3.91],26),r.orb(a,[0,-1.22,.56],[3.72,2.83,3.46],22),r.orb(Fs,[0,1.51,-1.02],[4.74,4.93,4.44],20);for(let l of[-1,1]){r.orb(a,[4*l,-.66,.24],[.92,1.27,.52],10),r.orb(ja,[4.15*l,-.6,.61],[.46,.7,.26],10),r.ring(M.gold,[4.26*l,-1.78,.82],.63,.14,15,[0,l*.4,0]),t&&(r.gem(M.gold,[4.27*l,-2.92,.93],[.58,1.03,.29]),r.gem(M.jade,[4.27*l,-2.92,1.04],[.48,.76,.32]));let c=Mt(i,1.65*l,-.13,3.6);c.rotation.y=l*.35;let h=new Be;if(h.orb(Fs,[0,.13,0],[1.18,1.17,.42],14),h.orb(fw,[0,-.01,.1],[1.07,1.03,.44],14),h.orb(5644834,[-l*.08,.09,.37],[.77,.99,.4],14),h.orb(1380133,[-l*.08,.17,.56],[.57,.77,.3],14),h.orb(16776150,[.21,.45,.84],.216,9,null,1.34),h.orb(M.sun,[-.39,-.18,.79],.074,8,null,1.23),h.mesh(c,e),o.push(c),r.curl(Fs,[[l*.59,1.53,3.68],[l*1.44,1.71,3.56],[l*2.36,1.69,3.16],[l*3.02,1.35,2.53]],[.09,.23,.25,.05],7,12),r.orb(13132860,[2.44*l,-1.25,3.1],[.68,.34,.23],9,[0,l*.6,0]),t)for(let u=0;u<3;u++)r.orb(8664105,[l*(2.49-.3*u),-1.19-.15*(u%2),3.33+.17*u],.076,6);for(let u=0;u<5;u++){let d=.3+u*.36,f=l*(3.57+It(d)*.93),p=2.97-u*1.19;r.orb(u%2?Fs:4268337,[f,p,-.89+It(d*2.61)],[1.46,1.52,1.94],11,[.23,0,l*.39])}r.curl(Fs,[[l*1.82,3.7,2],[l*3.86,2.2,1.78],[l*3.74,.06,1.9],[l*3.61,-.74,1.32]],[.7,.93,.45,.04],9,15)}if(r.orb(12869172,[0,-.93,4.01],t?[.46,.4,.44]:[.8,.62,.87],13),r.curl(6693686,[[-1.55,-1.79,3.55],[-.25,-2.18,3.79],[.73,-2.07,3.72],[1.54,-1.61,3.55]],[.04,.43,.33,.04],9,14),r.curl(16771262,[[-1.24,-1.86,3.72],[-.21,-1.97,4.083],[.82,-1.87,3.885],[1.4,-1.66,3.65]],[.02,.137,.134,.04],8,13),t){r.orb(16750610,[0,4.16,-1.36],[5.75,3.37,5.8],22,[.08,-.18,-.14]),r.drum(dw,[0,3.46,-.65],5.74,5.43,1.79,25);for(let l=0;l<3;l++)r.ring(l%2?M.saffron:15297808,[0,3.23+l*.7,-.93],5.34,.43,24,[Fe/2,-.09,.081*l]);r.ring(Ar,[0,4.6,-.94],5.71,.58,26);for(let l of[-1,1]){r.orb(M.brass,[l*2.24,4.47,4.38],[2.29,2.12,.84],20,[0,l*.28,0]),r.orb(2642015,[l*2.25,4.5,4.82],[1.97,1.84,.73],18,[0,l*.28,0]),r.ring(M.gold,[l*2.31,4.5,5.31],1.9,.26,22,[0,l*.28,0]),r.orb(8245193,[l*2.25-.53,5.13,5.45],[.81,.4,.2],10,[0,l*.28,-.55],1.2);for(let c=0;c<3;c++)r.orb(M.sun,[l*(3.98-c*.32),4.54-c*.74,4.56],.16,7)}r.curl(Fs,[[2.81,3,2.52],[.91,2.85,3.81],[-1.73,2.5,3.53],[-2.99,1.35,2.74]],[.53,.63,.41,.02],10,14)}else{r.orb(2433908,[0,4.09,-1.1],[5.04,3.64,5.13],22,[.09,.19,.15]),r.drum(Er,[0,3.35,-.53],5.2,5,1.88,23),r.ring(M.gold,[0,2.6,-.54],4.96,.19,23),r.ring(M.gold,[0,4.19,-.54],5.19,.23,23);for(let l=0;l<20;l++)r.gem(M.gold,[It(l*Fe/10)*5.21,3.44,pn(l*Fe/10)*5.21-.58],[.38,.61,.32],null,.9);r.orb(Fs,[0,-3.12,1.36],[3.91,2.66,3.04],18);for(let l=-4;l<=4;l++){let c=l*.3;r.orb(Math.abs(l)<2?9864830:6177602,[3.58*It(c),-3.39+.23*Math.abs(l),3.97*pn(c)+.18],[1.01,2.14,.7],11,[.1,c,0])}for(let l of[-1,1])r.curl(4203315,[[0,-1.33,4.45],[l*1.27,-1.33,4.41],[l*2.28,-1.81,3.95],[l*3.45,-1.21,2.92]],[.45,.79,.53,.03],10,12);r.curl(16570030,[[-1.06,-2.19,4.87],[-.11,-2.39,4.97],[1.2,-2.07,4.82]],[.02,.18,.01],7,11)}return r.mesh(i,e),{pivot:n,eyes:o,tail:t?wr(i,e,-4.3,5.75,-3.9,14,3.5,M.saffron,2.4):null}}function x1(s,e,t,n){let i=Mt(s,(t?3.36:4.03)*n,4.23,0),r=Mt(i,0,-3.7,0),a=new Be,o=new Be,l=t?2829436:9314869;a.orb(l,[0,-1.12,0],[1.41,2.46,1.41],14),a.drum(M.gold,[0,-2,0],1.46,1.41,.58,13),a.rod(t?xm:ja,[0,-2.26,0],[0,-4,0],1.12,.88,11),a.mesh(i,e),o.orb(t?xm:ja,[0,0,0],1.03,11),o.drum(Ar,[0,-1.63,0],1.17,1.01,2.13,11);for(let h of[-.69,-2.36])o.ring(M.gold,[0,h,0],1.12,.16,12);if(o.orb(vm,[0,-3.16,0],[1.08,1.24,1.05],13),o.orb(v1,[-n*.78,-3.19,.67],[.53,.72,.61],8),n===-1)for(let h=0;h<4;h++){let u=(h-1.5)*.51,d=[u*1.56,-4.78+.29*Math.abs(h-1.4),.31];o.rod(vm,[u,-3.42,.15],d,.35,.27,8),o.orb(t?xm:ja,d,.31,9)}o.mesh(r,e);let c;if(n===1){let h=new Be;if(t){h.drum(Ar,[0,0,0],1.14,.93,3.68,14),h.drum(M.gold,[0,3,0],1.34,1.18,2.52,14),h.drum(M.brass,[0,4.94,0],1.68,1.35,1.38,14),h.drum(1142907,[0,5.66,0],1.53,1.51,.35,14,null,1.51),h.drum(M.brass,[0,-2.66,0],.92,.78,1.89,12);for(let[u,d]of[[5.5,1.68],[3.94,1.36],[1.7,1.2],[-1.64,.97],[-3.51,.81]])h.ring(M.gold,[0,u,0],d,.19,14)}else{h.drum(Ar,[0,.48,0],.48,.62,8.3,11),h.drum(M.gold,[0,-4,0],.66,.6,1,9),h.gem(M.mint,[0,-4.6,0],.58),h.box(3420231,[0,4.9,0],[2.31,2.74,5.96]);for(let u of[-1,1])h.box(M.brass,[0,4.9,u*2.34],[2.64,3,.61]),h.box(M.gold,[0,4.9,u*3.2],[2.43,2.79,.39]);h.gem(M.sun,[1.29,4.9,0],[.35,1.12,1.16],null,1)}c=h.mesh(r,e,.18,-3.36,.75)}return(h,u)=>{n===-1?(i.rotation.z=-.47-u*(.91+It(h*9)*.16),i.rotation.x=-.21-u*.33,r.rotation.x=-.37-u*.29,r.rotation.z=-.1-u*(1.56+It(h*9)*.29)):(i.rotation.z=.51,i.rotation.x=-.48-.09*It(h*2),r.rotation.x=-.69+It(h*2.2)*.2,c.rotation.x=1.43+.28*pn(h*1.62),c.rotation.z=.32)}}function vw(s,e,t){let n=Mt(s),i=Mt(n,0,8.26,0),r=new Be,a=new Be;mw(r,t),gw(a,t),r.mesh(n,e),a.mesh(i,e);let o=xw(i,e,t),l=[x1(i,e,t,-1),x1(i,e,t,1)];return{root:n,animate(c,h){let u=It(c*2.6);i.position.y=8.26+.13*u+.41*h,i.rotation.z=.026*It(c*1.77)+h*.12,i.rotation.y=.08*pn(c*1.1),o.pivot.rotation.y=(1-h)*(.46*It(c*.88)+.12*It(c*2.86)),o.pivot.rotation.x=-.06+.1*It(c*1.7)-.12*h,o.pivot.rotation.z=.058*pn(c*2.4);let d=1-.97*Math.pow(Math.max(0,pn(1+c*1.71+.3*It(c*3))),167);for(let f of o.eyes)f.scale.y=d;for(let f of l)f(c,h);o.tail?.(c)}}}function _w(s,e,t){let n=new Be;return n.drum(t?Er:Dd,[0,7,0],5,4,14,7),n.orb(ja,[0,17,0],[4.5,5,4.5],7),n.orb(t?M.saffron:Er,[0,22,-1],[6,4,6],8),n.ring(M.gold,[0,21,0],5,.72,8),n.rod(M.gold,[4,13,0],[7,17,7],1.42,1.69,6),n.rod(t?Er:Dd,[-4,13,0],[-9,17,3],2,1.25,5),n.mesh(s,e)}function _1(s,e,t){return[[-44,117,110,-22,!0],[87,125,79,48,!1]].map(([n,i,r,a,o])=>{pw(e,n,i,r,a,o);let l=Mt(s,n,i,r);l.rotation.y=a*$e;let c=Mt(l,0,13,0),h=_w(l,t,o),u;return{mark:c,yaw:a,focus:!1,update(d,f){if(this.focus&&!u&&(u=vw(l,t,o)),h.visible=!this.focus,!!u&&(u.root.visible=this.focus,this.focus)){let p=d+(o?0:4.88),g=Math.max(f,kn((It(p*.82)-.58)*3.8));u.animate(p,g)}}}})}var y1=[["ink","iron","navy","cobalt","blue","sky","sea"],[1123378,1261887,348228,229232,968082,11009999,2457966],[3149350,5969974,6492205,10097450,15019550,16747590,13718564],[2168894,5846670,6967966,14670847,16774366,16776171,9602270]],yw=new Map(y1[0].map((s,e)=>[M[s],y1.map((t,n)=>new De.Color(n?t[e]:M[s]))]));function b1(s,e){s.traverse(t=>{let n=t.geometry?.userData.inlays;if(!n)return;let{color:i,normal:r}=t.geometry.attributes,a=!1;for(let o=0;o<n.length;o+=2){let l=yw.get(n[o+1])?.[e];if(!l)continue;a=!0;let c=n[o+2]??i.count;for(let h=n[o];h<c;h++){let u=.9+.1*r.getY(h);i.setXYZ(h,l.r*u,l.g*u,l.b*u)}}a&&(i.needsUpdate=!0)})}var Nd=[0,180,90,270,45,225,135,315],{sin:Lt,cos:Jn}=Math,Uc=-34*$e;function bw(s,e){let t=Mt(s,0,113,226),n=new Be,i=[],r=[];n.orb(M.ink,[0,-5,18],[124,83,110],32),n.orb(M.cobalt,[0,16,8],[125,79,102],36),n.orb(M.navy,[0,-30,71],[92,43,66],24),n.orb(M.sea,[0,21,-31],[128,75,92],32);for(let l of[-1,1]){n.orb(M.blue,[l*64,33,17],[67,63,103],28,[.18,l*.15,0]),n.curl(M.gold,[[l*113,57,-40],[l*105,76,7],[l*75,80,56],[l*17,53,109]],[3,4,6,2],7,18),n.curl(M.brass,[[l*118,13,-18],[l*122,7,35],[l*97,-6,78],[l*47,-15,117],[0,-17,129]],[7,7,6,5,3],8,14),n.curl(M.gold,[[l*118,15,-18],[l*124,9,35],[l*97,-3,81],[l*49,-12,120],[0,-14,133]],[3,4,4,4,3],8,16);let c=Mt(t,l*83,49,90);c.rotation.set(-.61,l*.65,l*.36,"YXZ"),c.scale.set(1.08,1.17,1);let h=new Be;h.orb(M.gold,[0,0,0],[42,24,19],24),h.orb(M.ink,[0,-1,5],[39,22,19],24),h.mesh(c,e);let u=new Be;u.orb(M.sea,[0,0,11],[33,17,18],24),u.orb(M.mint,[0,1,15],[29,14,16],24,null,1.9),u.orb(405821,[-l*2,1,27],[9,12,5],16),u.orb(M.white,[-l*6,6,31],[6,5,4],10,null,1.8),i.push(u.mesh(c,e)),n.curl(M.gold,[[l*116,65,5],[l*94,91,42],[l*78,92,63],[l*48,69,99],[l*43,29,119]],[3,5,3,5,1],7,13),n.curl(M.sun,[[l*88,90,26],[l*70,99,37],[l*54,91,54]],[2,4,.4]),n.curl(M.brass,[[l*122,55,-37],[l*126,66,-3],[l*131,50,24],[l*121,35,70]],[4,6,4,1]),n.curl(M.gold,[[l*64,91,-28],[l*68,98,7],[l*62,101,16],[l*46,96,0],[l*50,97,-11]],[1,3,3,2,.3]),n.gem(M.mint,[l*66,99,-24],[6,5,12],[.12,0,.1]),n.orb(M.ink,[l*98,-17,51],[27,36,23],14),n.curl(M.ruby,[[l*109,-12,66],[l*131,-33,63],[l*136,-52,54],[l*124,-88,38]],[9,12,14,3],11),n.orb(M.gold,[l*108,-14,62],20,14),n.orb(M.sea,[l*114,-8,70],14,14),n.gem(M.mint,[l*118,-5,72],12),n.curl(M.black,[[l*61,-28,78],[l*75,-38,119],[l*62,-49,157],[l*23,-43,174]],[28,24,15,.7],12,18),n.curl(M.brass,[[l*72,-19,98],[l*88,-27,125],[l*72,-38,155],[l*27,-43,174]],[6,5,4,.3],8,13),n.curl(M.ink,[[l*50,-44,92],[l*45,-53,130],[l*23,-55,143]],[13,11,.7]);let d=new Be;d.curl(M.ink,[[0,0,0],[l*27,4,25],[l*49,13,62],[l*52,33,93]],[7,4.7,3,4]);for(let f=0;f<3;f++)d.orb(f===2?M.sun:M.brass,[l*(51+f*4),33+f*5,93+f*4],[8,5,11],10,[.6,l*.2,0]);r.push(d.mesh(t,e,l*93,1,65))}n.orb(M.ink,[0,69,52],[56,43,71],24),n.curl(M.cobalt,[[0,40,69],[0,78,93],[0,104,119],[0,105,163],[0,120,193]],[44,39,29,23,16],16,26,1.04),n.curl(M.gold,[[0,45,115],[0,64,131],[0,79,158],[0,106,196]],[4,8,5,.4],9,16);for(let l of[-1,1])n.curl(M.ink,[[l*7,105,160],[l*22,114,188],[l*45,141,220],[l*83,188,249]],[22,21,11,.35],12,18),n.curl(M.gold,[[l*17,127,162],[l*25,134,190],[l*47,152,214],[l*82,188,248]],[3,4,2,.15]),n.curl(M.ink,[[l*95,58,4],[l*111,77,47],[l*135,114,58],[l*153,157,54]],[22,20,12,.1],12,15),n.curl(M.sun,[[l*74,69,6],[l*94,85,46],[l*127,119,55],[l*153,157,54]],[3,4,2,.3]),n.curl(M.gold,[[l*18,112,101],[l*23,123,118],[l*12,129,151]],[6,3,.3]);n.curl(M.gold,[[0,90,0],[0,114,38],[0,117,75],[0,124,107],[0,127,131]],[2,5,4,6,.1]),n.curl(M.gold,[[0,88,75],[0,116,102],[0,126,149],[0,132,170]],[8,9,6,.6],7),n.gem(M.gold,[0,113,104],[17,10,24],null,.9),n.gem(M.mint,[0,120,105],[10,6,18]),n.gem(M.gold,[0,-7,132],[23,23,9],null,1),n.mesh(t,e);let a=new Be;a.curl(M.gold,[[0,0,0],[0,-13,0],[1,-18,3]],[2,1.4,1.7],5,4),a.orb(M.ruby,[2,-34,1],[16,18,16],13),a.orb(M.red,[5,-29,7],10,10),a.ring(M.gold,[2,-35,1],16,1.5,13),a.orb(M.leaf,[13,-15,0],[13,6,7],10,[0,.2,.31]),a.gem(M.sun,[2,-53,1],[6,7,6]);let o=a.mesh(t,e,48,147,220);return(l,c,h,u,d,f)=>{o.visible=!!f,o.rotation.z=Lt(c)*.18+d*.45,t.rotation.x=-.14+Lt(c+.3)*.055+Lt(l*1.4)*.024+h*.08,t.rotation.y=-.145+Lt(l*.94)*.074+Lt(c*.5)*.019,t.position.y=113+Jn(c)*3+u*5,t.rotation.x-=d*.32,t.rotation.y+=d*.25,t.position.y+=d*24;let p=Math.pow(Math.max(0,Jn(l*1.35+Lt(l*.51))),105);for(let g=0;g<2;g++)i[g].scale.y=Math.max(.06,1-p-.43*h),r[g].rotation.x=Lt(l*4.1+g*1.8)*.19+u*.16,r[g].rotation.y=Jn(l*2.5+g*2.1)*.18}}function Mw(s,e){let t=new Be,n=[],i=[];t.orb(M.black,[0,98,-10],[213,95,261],32);for(let r=0;r<6;r++){let a=-225+r*70,o=201-Math.abs(r-3)*19;t.orb(r%2===1?M.ink:M.navy,[0,91,a],[o,80,57],22),t.orb(M.brass,[0,92,a+14],[o+1,75,28],20)}t.orb(M.navy,[0,136,130],[205,88,104],30),t.ring(M.gold,[0,151,109],180,7,38,[Fe/2,0,0],1,.54),t.mesh(s,e);for(let r of[-1,1]){let a=Mt(s,r*84,140,98),o=new Be;o.orb(M.blue,[r*39,0,-140],[114,78,209],32,[.07,-r*.08,r*.08]),o.orb(M.sea,[r*46,2,-138],[114,70,204],28,[.07,-r*.08,r*.08]),o.orb(M.cobalt,[r*34,14,-138],[111,71,202],32,[.07,-r*.08,r*.08]);for(let d=0;d<3;d++){let f=-70-d*71;o.curl(M.gold,[[r*54,74,f+28],[r*97,62,f+14],[r*134,34,f-3],[r*147,7,f-25]],[3,5,4,1],7,12),o.gem(M.mint,[r*137,30,f-5],[7,7,14])}o.curl(M.brass,[[r*53,12,54],[r*131,29,-10],[r*152,20,-151],[r*117,17,-283],[r*53,20,-344]],[4,7,8,5,2],9,32),o.curl(M.sun,[[r*82,40,34],[r*140,37,-32],[r*150,32,-158],[r*119,26,-278],[r*54,24,-343]],[3,2,4,2,.5],8,32),o.mesh(a,e),n.push(a);let l=Mt(s,r*128,128,95),c=new Be,h=new De.MeshStandardMaterial({color:5832666,emissive:1416328,emissiveIntensity:.4,transparent:!0,opacity:.44,roughness:.2,side:De.DoubleSide,depthWrite:!1}),u=new De.Mesh(new De.SphereGeometry(1,24,14),h);u.scale.set(117,5,232),u.position.set(r*40,-6,-174),l.add(u);for(let d=0;d<5;d++){let f=(d-2)*.57;c.curl(d%2?M.jade:M.mint,[[0,0,0],[r*(24+Lt(f)*55),1,-132],[r*(40+Lt(f)*91),0,-174-Jn(f)*207]],[4,2,.8],6,14,1,1.5)}c.mesh(l,e,0,0,0,!1),i.push(l)}return(r,a)=>{for(let o=0;o<2;o++){let l=o?1:-1,c=i[o];n[o].rotation.y=-l*a*.46,n[o].position.x=l*(84+a*69),n[o].rotation.z=l*a*.22,c.visible=a>.025,c.rotation.y=-l*(.35+a*.83),c.rotation.x=a*(.26+Lt(r*16)*.25),c.scale.setScalar(.26+.74*a)}}}function Sw(s,e,t){let n=[];for(let u of[-1,1])for(let d=0;d<3;d++){let f=new Be,p=new Be,g=new Be;f.rod(M.ink,[0,0,0],[0,115,0],21,18,12),f.orb(M.cobalt,[0,62,0],[34,57,38],16),f.orb(M.blue,[0,74,5],[31,47,35],16),f.drum(M.gold,[0,90,0],31,34,9,16),f.orb(M.navy,[0,120,0],31,16),f.orb(M.brass,[u*17,121,0],[18,24,24],14),f.ring(M.gold,[0,127,0],30,3,15),f.gem(M.mint,[u*31,121,0],[7,13,13]),p.rod(M.black,[0,0,0],[0,147,0],26,12,12),p.orb(M.navy,[0,54,0],[25,64,27],16),p.drum(M.cobalt,[0,40,0],28,32,58,12);for(let m=0;m<4;m++){let x=m*Fe*.5;p.curl(M.gold,[ze(x,31,14),ze(x+.23,32,35),ze(x+.1,29,61)],[2.7,3,.5],5,6),p.gem(M.jade,ze(x+.27,30,32),[3.6,9,3.6],[0,-x,0],1.2),f.gem(M.gold,ze(x+.11,35,64),[5,16,6],null,.95)}p.drum(M.brass,[0,13,0],33,32,10,12),p.drum(M.gold,[0,65,0],27,29,6,12),p.drum(M.gold,[0,118,0],16,18,7,12);for(let m=0;m<3;m++)p.rod(M.ink,[u*12,60+m*19,5],[u*(32-m*2),51+m*19,15],10,.6);g.orb(M.ink,[0,7,0],[18,19,23],14),g.curl(M.black,[[0,7,0],[u*16,-12,16],[u*28,-10,39]],[14,10,.5],9),g.curl(M.brass,[[0,5,3],[-u*3,-11,20],[u*5,-10,38]],[10,6,.4]),n.push({s:u,i:d,hip:an(u*[136,159,132][d],94,[110,0,-136][d]),upper:f.mesh(s,e),lower:p.mesh(s,e),claw:g.mesh(s,e),shadow:Ya(s,t,0,0,103,100)})}let i=an(),r=an(),a=an(),o=an(),l=an(),c=an();function h(u,d,f,p){c.subVectors(f,d),u.position.copy(d),u.scale.y=c.length()/p,u.quaternion.setFromUnitVectors(Ic,c.normalize())}return(u,d,f,p)=>{for(let g of n){let{s:m,i:x}=g,v=(u+x*.5+(m===1?.5:0)+10)%1,y=v>.62?Lt((v-.62)/.38*Fe):0,b=v<.62?.5-v/.62:kn((v-.62)/.38)-.5;i.copy(g.hip),i.y+=d,a.set(m*[271,306,270][x],17+y*62*(1-f),[240,2,-224][x]+b*107*(1-f)),o.subVectors(a,i);let E=o.length();o.normalize(),l.set(.38*m,1.4,(1-x)*.54),l.addScaledVector(o,-l.dot(o)).normalize();let S=141,_=173,w=(S*S+E*E-_*_)/(2*E);r.copy(i).addScaledVector(o,w).addScaledVector(l,Math.sqrt(Math.max(1,S*S-w*w))),h(g.upper,i,r,120),h(g.lower,r,a,147),g.claw.position.copy(a),g.claw.rotation.y=m*(.3+.69*x),g.shadow.position.set(a.x,3,a.z),g.shadow.scale.set(100-y*42,100-y*42,1),g.air&&y<.08&&f<.1&&p(a.x,a.z),g.air=y>.08}}}function ww(s){let e=new Be;if(e.drum(M.black,[0,2,0],30,34,12,16),e.drum(M.brass,[0,10,0],28,32,9,16),e.ring(M.sun,[0,14,0],26,3,18),s===1){for(let t of[-1,1])e.box(M.rust,[t*17,23,0],[9,22,38],[.2,0,0]),e.orb(M.gold,[t*22,27,-2],[5,11,11],12),e.orb(M.ink,[t*26,27,-2],[3,6,6],9);e.orb(M.brass,[0,29,12],[19,20,19],14),e.rod(M.gold,[0,28,9],[0,37,-55],18,13,16),e.rod(M.ink,[0,32,-14],[0,33,-22],18,17,16),e.rod(M.sun,[0,34,-29],[0,34,-33],16,16,16),e.rod(M.brass,[0,36,-46],[0,38,-60],17,20,16),e.rod(M.sun,[0,38,-57],[0,39,-62],20,20,16),e.rod(M.black,[0,39,-62],[0,39,-63],15,15,16),e.rod(M.orange,[0,39,-63],[0,39,-64],8,8,12,1.3),e.gem(M.red,[0,50,11],8)}if(s===2){e.orb(M.leaf,[0,29,0],[24,24,24],16),e.rod(M.jade,[0,30,-6],[0,55,-35],19,25,14),e.rod(M.gold,[0,49,-31],[0,59,-39],25,28,14),e.rod(M.ink,[0,59,-39],[0,60,-40],22,22,16),e.orb(M.lime,[0,60,-41],16,12,null,1.35);for(let t=0;t<4;t++)e.orb(M.mint,ze(t*1.2+1.3,23,23),8,9)}if(s===3){e.drum(M.sea,[0,29,0],14,25,30,9),e.gem(10943999,[0,51,-6],[17,18,44],[.31,0,0],2.2);for(let t of[-1,1])e.curl(M.gold,[[0,21,9],[t*27,31,6],[t*32,55,-10],[t*17,68,-35]],[8,7,6,.4]),e.gem(M.sky,[t*25,50,-2],[8,19,8])}if(s===4){e.orb(M.ruby,[0,37,0],[23,30,23],12);for(let t=0;t<4;t++)e.ring(M.gold,[0,20+t*10,0],23-Math.abs(t-1.5)*3,5,12);for(let t of[-1,1])e.orb(M.orange,[t*13,58,0],[9,20,11],10,[0,0,-t*.52]);e.orb(M.ink,[0,34,-21],[10,10,7]),e.gem(M.mint,[0,36,-26],7)}return e.geometry()}function Tw(s,e){let t=Mt(s,0,205,-8),n=new Be,i=new Be,r=[];n.drum(M.ink,[0,-20,0],212,172,42,48),n.drum(M.rust,[0,-4,0],216,217,24,56),n.ring(M.gold,[0,-15,0],214,5,60),n.drum(M.navy,[0,9,0],202,213,14,56),n.ring(M.brass,[0,12,0],205,7,60),n.ring(M.sun,[0,17,0],203,2.7,60),n.ring(M.mint,[0,16,0],155,3,55,void 0,1.8),n.ring(M.gold,[0,17,0],150,5,56);for(let l=0;l<32;l++){let c=l*ut/32;n.box(l%2?M.wall:M.stone,ze(c,138,27),[22,20,21],[0,-c,0]),n.box(M.gold,ze(c,138,39),[23,6,22],[0,-c,0]),l%4===0&&n.gem(M.mint,ze(c,148,37),9)}n.mesh(t,e);let a=Mt(t);for(let l=0;l<64;l++){let c=l*ut/64;i.box(l%2?M.gold:M.brass,ze(c,185,18),[14,5,27],[0,-c,0]),l%2===0&&i.orb(M.gold,ze(c,216,-2),5,7)}for(let l=0;l<8;l++){let c=l*Fe/4;i.drum(M.ink,ze(c,197,19),37,34,14,12),i.drum(M.brass,ze(c,197,27),34,38,9,12),i.drum(M.navy,ze(c,197,32),30,32,6,12),i.ring(M.gold,ze(c,197,34),28,2,16),i.gem(M.gold,ze(c,197,36),[11,4,11],null,.9),i.box(M.ruby,ze(c,226,-2),[38,47,6],[0,-c,0]),i.box(M.gold,ze(c,230,11),[40,6,5],[0,-c,0]),i.gem(M.sun,ze(c,231,-6),[11,15,11],[0,-c,0],.9)}i.mesh(a,e);let o=[null,...[1,2,3,4].map(ww)];for(let l=0;l<8;l++){let c=Mt(a,...ze(Nd[l]*$e,197,37)),h=new De.Mesh(o[1],e);h.castShadow=!0,h.receiveShadow=!0,c.add(h),r.push([c,h])}return(l,c)=>{a.rotation.y=-l.bearing*$e;for(let h=0;h<8;h++){let u=l.guns[h],[d,f]=r[h],p=c?.slot===h,g=p?c.kind:u.kind;if(d.visible=!!g,!g)continue;let m=p?Nd[h]:u.dir-l.bearing;d.rotation.y=-m*$e,f.geometry=o[g],f.position.z=u.shot*2,f.rotation.x=u.shot*.023,f.scale.setScalar(p?1.25:h===0?1.23:1.02)}}}function Qa(s,e,t,n,i,r,a,o=12){s.drum(M.rust,[e,t+3,n],i+4,i+7,9,o),s.drum(M.stone,[e,t+r/2,n],i*.92,i,r,o),s.drum(M.wall,[e,t+r*.62,n],i+2,i+1,5,o),s.drum(M.gold,[e,t+r-2,n],i+4,i+1,6,o),s.drum(M.rust,[e,t+r+2,n],i+3,i+4,4,o);for(let l=0;l<o;l++){let c=l*ut/o,h=Lt(c),u=Jn(c);s.box(l%4===0?M.mint:M.navy,[e+h*i*.948,t+r*.78,n+u*i*.948],[i*.26,r*.22,3],[0,c,0],l%4===0?1.9:0),l%2===0&&s.rod(M.brass,[e+h*i*.93,t+8,n+u*i*.93],[e+h*i*.93,t+r,n+u*i*.93],2,2,5)}s.orb(a,[e,t+r+5,n],[i+2,i*.9,i+2],o+4),s.drum(a,[e,t+r+i*.78,n],2,i*.74,i*.88,o),s.ring(M.gold,[e,t+r+7,n],i+2,2.3,o);for(let l=0;l<8;l++){let c=l*Fe/4;s.curl(M.sun,[[e+Lt(c)*(i+2),t+r+5,n+Jn(c)*(i+2)],[e+Lt(c)*i*.85,t+r+i*.57,n+Jn(c)*i*.85],[e,t+r+i*1.23,n]],[1.2,1.6,.4],5,6)}s.orb(M.gold,[e,t+r+i*1.19,n],i*.15,9),s.rod(M.sun,[e,t+r+i*1.15,n],[e,t+r+i*1.73,n],2.7,.55,7)}function Aw(s,e,t){let n=Mt(s,0,224,-8),i=new Be,r=[],a=[];i.drum(M.wall,[0,0,0],130,132,35,28),i.drum(M.stone,[0,17,0],129,132,8,28),i.drum(M.brass,[0,23,0],98,105,14,22),i.drum(M.rust,[0,36,0],83,98,19,18),i.drum(M.sea,[0,45,0],84,82,6,20);for(let c=0;c<16;c++){let h=c*ut/16,u=ze(h,105,28);i.box(c%2?M.wall:M.stone,u,[34,17+9*(c%3),23],[0,-h,0]),i.box(M.rust,ze(h,106,39+5*(c%3)),[37,5,28],[0,-h,0]),i.box(c%3===0?M.red:M.orange,ze(h,106,42+5*(c%3)),[34,4,24],[0,-h,0]),i.box(M.navy,ze(h,117,30),[7,13,4],[0,-h,0]),i.rod(M.mint,ze(h,128,19),ze(h,94,48),1.3,1.5,6,1.4)}Qa(i,-9,43,-22,46,92,M.blue,16),Qa(i,-67,27,20,21,57,M.sea),Qa(i,66,27,-56,21,74,M.cobalt),Qa(i,42,34,48,24,45,M.blue),i.drum(M.gold,[-14,60,58],24,29,51,10),i.orb(M.jade,[-14,89,58],[22,30,22],18,null,1.45),i.gem(M.mint,[-14,100,58],[11,29,11]),i.ring(M.sun,[-14,85,58],24,3,16);for(let c=0;c<6;c++){let h=c*Fe/3;i.curl(M.gold,[[Lt(h)*23-14,69,Jn(h)*23+58],[Lt(h)*25-14,93,Jn(h)*25+58],[-14,117,58]],[3,2,1],5,10)}for(let[c,h,u,d,f]of[[-9,-22,263,177,M.red],[-94,-44,195,119,M.orange],[93,36,177,103,M.red],[-62,75,128,82,M.orange]])i.rod(M.brass,[c,26,h],[c,u,h],2.9,1.6,7),i.gem(M.gold,[c,u+3,h],[4,8,4]),r.push(wr(n,e,c,u-3,h,d,d*.33,f,.27));for(let c=0;c<6;c++){let h=(c+.43)*ut/6,[u,,d]=ze(h,88);Qa(i,u,25,d,10,58+c%3*18,c%2?M.red:M.blue,8)}for(let c=0;c<14;c++){let[h,,u]=ze(c*ut/14,126);i.orb(c%3?M.darkleaf:M.leaf,[h,36,u],[10,15,10],8),c%2===0&&i.orb(M.pink,[h+3,44,u],7,8)}t.push(..._1(n,i,e)),i.mesh(n,e);for(let c=0;c<3;c++){let h=new Be;for(let u=0;u<2;u++){let d=[-.9,.79,-2.07,2.5,-.15,1.59][c*2+u],[f,,p]=ze(d,100);Qa(h,f,29,p,15+c*1.7,54+24*c+u*16,u?M.sea:M.blue,10)}a.push(h.mesh(n,e))}let o=new Be;for(let c=0;c<10;c++){let h=c*ut/10,[u,,d]=ze(h,122);o.rod(M.oak,[u,16,d],[u,64,d],4,3);for(let f=0;f<6;f++){let p=f*ut/6;o.orb([M.leaf,M.jade,M.lime][(f+c)%3],[u+10*Lt(p),62+5*(f%2),d+10*Jn(p)],[7,8,22],8,[f%2?.41:-.5,p,0,"YXZ"])}o.orb(M.pink,[u,67,d],9,8)}let l=o.mesh(n,e);return(c,h)=>{r.forEach(u=>u(h)),a.forEach((u,d)=>u.visible=c.molts>d),l.visible=!!c.tech[70]||c.aspect===3}}function Ew(s,e){let t=[],n=[],i=[],r=[];for(let u of[-1,1]){let d=new Be;d.drum(M.navy,[0,0,0],40,39,21,14),d.ring(M.brass,[0,12,0],41,6,24),d.ring(M.gold,[0,18,0],33,3,24),d.drum(M.sea,[0,13,0],27,27,10,14),d.gem(M.mint,[0,17,0],[18,23,18],null,1.87);for(let g=0;g<12;g++){let m=g*Fe/6;d.box(M.gold,ze(m,43,4),[12,13,18],[0,-m,0]),d.rod(M.sun,ze(m,18,18),ze(m,36,19),2.3)}let f=Mt(s,u*216,164,15);f.rotation.z=-u*.72,t.push(d.mesh(f,e));let p=new Be;for(let g=0;g<6;g++){let m=g*Fe/3;p.rod(M.leaf,[0,8,0],ze(m,46,28),8,.21,6),p.orb(g%3?M.leaf:M.lime,ze(m,35,25),[13,7,27],8,[.16,-m,0])}p.drum(M.rust,[0,12,0],32,26,28,8),p.orb(M.orange,[0,30,0],[30,36,30],13);for(let g=0;g<4;g++)p.ring(M.gold,[0,14+g*13,0],30-Math.abs(g-1)*4,4.1,15);p.orb(M.ink,[0,32,22],12,9),p.orb(M.sun,[0,65,0],9,8,null,1.4),n.push(p.mesh(s,e,u*197,147,55))}let a=new Be;a.orb(M.ink,[0,0,0],[10,9,18],10),a.orb(M.sun,[0,0,9],10,10),a.orb(M.gold,[0,0,-5],[10,9,5],8);for(let u of[-1,1])a.orb(M.mint,[u*12,6,0],[15,3,8],8,[0,u*.28,.15],1.34);let o=a.geometry();for(let u=0;u<4;u++){let d=new De.Mesh(o,e);i.push(d),s.add(d)}let l=[M.sea,M.pink,M.orange,M.sky,M.leaf];for(let u=0;u<5;u++){let[d,f,p]=ze((u-2)*.57,151,265),g=Mt(s,d,f,p),m=new Be;m.rod(M.brass,[0,-14,0],[0,98,0],2.8,1.4,6),m.gem(M.sun,[0,103,0],[4,8,4]),m.mesh(g,e),r.push([g,wr(g,e,0,97,0,66,22,l[u],.55)])}let c=new Be;for(let u=0;u<11;u++){let d=u*ut/11,[f,p,g]=ze(d,128,309+u%3*6);c.orb(M.orange,[f,p,g],10,10),c.orb(M.lime,[f+8,p+9,g],[11,3,6],8,[.1,d,.5])}let h=c.mesh(s,e);return(u,d)=>{h.visible=!!u.tech[79],t.forEach((f,p)=>{f.visible=u.aspect===2,f.rotation.y=d*(p?1:-1)*(u.surge?7:3)}),n.forEach(f=>f.visible=u.aspect===3);for(let f=0;f<i.length;f++){let p=i[f],g=d*(1.5+f*.13)+f*1.8;p.visible=u.aspect===3||u.tech[72]&&f<2,p.visible&&(p.position.set(...ze(g,272+Lt(f*19+d*3)*48,226+Lt(7*d+f)*36)),p.rotation.set(.14,Fe*.5-g,Jn(g*7)*.28))}r.forEach(([f,p],g)=>{f.visible=u.medals[g]>0,f.visible&&p(d)})}}var Ud=class{constructor(e,t,n){this.base=Mt(e);let i=Mt(this.base),r=Mt(i),a=Mt(this.base);r.rotation.y=a.rotation.y=Uc,Ya(this.base,n,0,0,675,720);let o=Sw(a,t,n),l=bw(r,t),c=Mw(r,t);this.crew=[];let h=Tw(i,t),u=Aw(i,t,this.crew),d=new Be;for(let m=0;m<18;m++){let x=m*ut/18;d.rod(M.gold,ze(x,203,153),ze(x,257,174),14,.8,6)}let f=d.mesh(i,t),p=Ew(i,t),g=0;this.helloAt=-10,this.greet=m=>{this.helloAt=m},this.update=(m,x,v,y,b,E)=>{let S=E?.lacquer??m.lacquer;g!==S&&(b1(this.base,S),g=S);let _=v/172,w=_*ut,I=+(m.phase!==0),R=y.reduced?.24:1,D=Lt(w*2-1)*4.1*(1-I)*R+Lt(x*2)*2.4,O=y.flashes?0:m.hurt/10;i.position.y=D,i.rotation.z=(Lt(w)*.028*(1-I)+O*.038)*R,i.rotation.x=Lt(w*2)*.009*R;let N=(x-this.helloAt)/(y.reduced?.44:1),k=N>=0&&N<1.48?Math.sin(N/1.48*Fe)*(.65+.35*Lt(N*12)):0;l(x,w,O,I,k,y.fruit),p(m,x),o(_,D,I,(V,$)=>b(V*Jn(Uc)+$*Lt(Uc),-V*Lt(Uc)+$*Jn(Uc))),c(x,kn(Math.min(m.wings/18,(91-m.wings)/14))),h(m,E),u(m,x);for(let V of this.crew)V.update(x,k);f.visible=!!m.tech[22]||m.aspect===1}}};var{sin:kt,cos:Ln,abs:Fd}=Math,Ai="#ffcc4b",Ot="#fff2bc",St="#5bffcb",zn="#261c35",M1="#ef442b";var Kn=(s,e,t,n,i,r,a=1)=>{s.beginPath(),s.arc(e,t,Math.max(.01,n),0,ut),i&&(s.fillStyle=i,s.fill()),r&&(s.strokeStyle=r,s.lineWidth=a,s.stroke())};function Os(s,e,t,n,i=1){s.beginPath(),e.forEach((r,a)=>a?s.lineTo(...r):s.moveTo(...r)),s.closePath(),t&&(s.fillStyle=t,s.fill()),n&&(s.lineWidth=i,s.strokeStyle=n,s.stroke())}function ln(s,e,t,n,i,r,a){s.beginPath(),s.moveTo(e,t),s.lineTo(n,i),s.lineWidth=a,s.strokeStyle=r,s.stroke()}function Ti(s,e,t,n,i,r=1){if(n<.1||r<=0)return;let a=s.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,i),a.addColorStop(1,i+"00");let o=s.globalAlpha;s.globalAlpha=o*r,s.fillStyle=a,s.fillRect(e-n,t-n,n*2,n*2),s.globalAlpha=o}function jn(s,e,t,n,i){s.save(),s.translate(e,t),s.rotate(.25),Os(s,[[0,-n],[n*.18,-n*.15],[n*.74,0],[n*.16,n*.16],[0,n],[-n*.16,n*.16],[-n*.74,0],[-n*.16,-n*.16]],i),s.restore()}var Od=class{constructor(e,t,n){this.game=t;let i=document.createElement("canvas");i.width=i.height=n?768:1536;let r=this.map=new De.CanvasTexture(i);r.colorSpace=De.SRGBColorSpace;let a=new De.MeshBasicMaterial({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}),o=this.plane=new De.Mesh(new De.PlaneGeometry(1920,1920),a);o.rotation.x=-Fe/2,this.ground=new De.Group,this.ground.add(o),this.ground.position.y=6,e.add(this.ground)}update(e,t,n){this.ground.scale.z=t,this.plane.rotation.order="YXZ",this.plane.rotation.y=-e.bearing*$e;let i=this.game.stat(4),r=t>1.12||n.lite,a=i+"-"+Array.from(e.guns,d=>d.kind).join("")+"-"+n.contrast+"-"+n.arcs+"-"+r;if(this.ground.visible=e.phase===0,a===this.key)return;this.key=a;let o=this.map.image,l=o.getContext("2d"),c=o.width/1920;l.setTransform(c,0,0,c,o.width/2,o.height/2),l.clearRect(-960,-960,1920,1920);let h=(d,f,p,g,m,x=[])=>{l.beginPath(),l.setLineDash(x),l.arc(0,0,d,f-Fe/2,p-Fe/2),l.strokeStyle=m,l.lineWidth=g,l.stroke(),l.setLineDash([])},u=n.contrast?1:.92;l.globalAlpha=u,h(380,0,ut,2,"#723d36aa",[17,8]),h(385,0,ut,2,"#fff6bdca",[17,8]);for(let d=0;d<72;d++)l.rotate(Fe/36),d%9===8?Os(l,[[0,-369],[-6,-383],[0,-397],[6,-383]],"#fff0bc","#966033",1.8):ln(l,0,-377,0,-(d%3===2?394:388),"#76382d99",2.3);for(let d=7;d>=0;d--){let f=e.guns[d].kind;if(!f)continue;l.save(),l.rotate(Nd[d]*$e);let p=i*$e,g=Bn(895),m=d===0,x=["",Ai,"#75ff9a","#5cefff","#f78c98"][f];if(!m){n.arcs!==!1&&(h(404,-p,p,10,"#411f337e"),h(404,-p,p,6,x+"de")),l.restore();continue}l.globalAlpha=1;let v=l.createRadialGradient(0,0,317,0,0,g);v.addColorStop(0,x+"08"),v.addColorStop(.25,x+"7a"),v.addColorStop(.76,x+"39"),v.addColorStop(1,x+"22"),l.beginPath(),l.arc(0,0,g,-Fe/2-p,-Fe/2+p),l.arc(0,0,340,-Fe/2+p,-Fe/2-p,!0),l.closePath(),l.fillStyle=v,l.fill();for(let y of[-1,1]){let b=p*y;ln(l,342*kt(b),-342*Ln(b),g*kt(b),-g*Ln(b),n.contrast?"#271127":"#53222dcc",r?13:8),ln(l,340*kt(b),-340*Ln(b),g*kt(b),-g*Ln(b),"#fff2b6",r?5:3.5),l.save(),l.rotate(b),Os(l,[[0,-g-11],[11,-g],[0,-g+11],[-11,-g]],x,zn,r?5:3),l.restore()}h(g,-p,p,r?13:8,n.contrast?"#271127":"#562133c9",[20,8]),h(g,-p,p,r?6:3.5,"#fff2b6",[20,8]),h(g-14,-18*$e,18*$e,r?13:9,"#8a4123cc"),h(g-14,-18*$e,18*$e,r?8:5,x),h(384,-p,p,10,"#ab562f"),h(384,-p,p,6,"#ffcd43"),h(390,-p,p,3,"#fff1aa"),l.setLineDash([8,10]),ln(l,0,-450,0,-g,"#fff8c8d0",3),l.setLineDash([]),l.restore()}this.map.needsUpdate=!0}},kd=class{constructor(e){this.view=e,this.particles=[],this.events=[],this.prints=[],this.rng=rs(77249),this.shake=0,this.wind=Array.from({length:110},()=>[this.rng(),this.rng(),this.rng(),this.rng()])}project(e,t,n){let i=this.view;return[i.cx+e*i.ratio,i.cy+(n*i.sin-t*i.cos)*i.ratio]}pos(e,t,n=0){return this.project(...mm(e,t,n,this.view.stretch))}land(e,t){let n=this.view;n.options.reduced||n.game.w.phase!==0||(this.prints.push({x:e,z:t,d:n.travel}),this.spray(this.project(e,10,t),7,"#fff2c7",.68,0,2))}spray([e,t],n,i,r=.52,a=0,o=0){let{view:l,rng:c}=this;l.options.reduced&&(n=Math.ceil(n*.28)),l.options.lite&&(n=Math.ceil(n*.6));let h=l.ratio;for(let u=0;u<n&&!(this.particles.length>560);u++){let d=c()*ut,f=c()*h,p=o===2?112:o===1?186:350;this.particles.push({x:e,y:t,age:-a,life:r*(.4+c()*.7),vx:Ln(d)*f*p+(o===2?35*h:0),vy:kt(d)*f*p-76*h,angle:d,size:(o===2?18+c()*29:o===1?9+c()*13:3+c()*7)*h,color:i,kind:o})}}event(e){let t=this.view,n=t.options,i=e.kind;if(i===7){let a=e.detail===9,o=this.pos(e.a,e.r,34);this.spray(o,a?45:8,Ai,.6,.106,0),this.spray(o,a?24:4,e.detail===12?"#ff844e":"#a22c38",.59,.128,1),this.spray(o,a?32:6,"#ffe1ac",.69,.12,2),a&&(this.shake=8)}if(i===12||i===5||i===8||i===14||i===29){let a=this.pos(e.a,e.r,41);this.spray(a,i===12?16:7,i===14||i===29?St:i===8?M1:Ai,.6,.03),i===8&&(this.shake=Math.max(this.shake,4))}if(i===1&&e.power===0||i===2||i===3){let a=this.project(kt(e.a*$e)*248,272,-Ln(e.a*$e)*248);this.spray(a,8,i===2?St:i===3?"#8befff":"#ffd772",.28)}let r=[0,.39,.57,.28,.56,.34,.78,.6,.59,.65,.8,.74,.52,1.45,1.12,1,.86,.5,1,.44,.74,1,.45,.32,1.1,0,0,1,.75][i]??.4;if(!(r===0||i===6&&!n.numbers)){if(i===6){let a=this.events.find(o=>o.kind===6&&o.b===e.b&&o.age<.1);if(a){a.power+=e.power;return}if(this.events.length>60)return}this.events.push({...e,car:i===14?t.game.w.saved-1:0,age:-(i===1?e.power*.102:i===6||i===7?.11:0),length:r,drift:this.rng()-.5})}}clear(){this.events.length=0,this.particles.length=0,this.prints.length=0,this.shake=0}draw(e){let t=this.view,n=t.ctx;if(!n)return;let{width:i,height:r,game:{w:a},ratio:o,time:l,options:c}=t;n.clearRect(0,0,i,r),n.save(),n.lineJoin="round",n.lineCap="round";let h=n.createRadialGradient(i*.5,r*.47,Math.min(i,r)*.3,i*.5,r*.47,Math.max(i,r)*.62);h.addColorStop(0,"#24062500"),h.addColorStop(.72,"#27042410"),h.addColorStop(1,"#37082062"),n.fillStyle=h,n.fillRect(0,0,i,r);let u=n.createLinearGradient(0,0,0,r*.27),d=a.watch?"#8363c5":a.biome===2?"#ffcbe3":a.biome===3?"#ffbd8e":"#fff1c5";if(u.addColorStop(0,d+"99"),u.addColorStop(1,d+"00"),n.fillStyle=u,n.fillRect(0,0,i,r*.27),a.watch){n.save();for(let[f,p,g,m]of this.wind){let x=(f+1+(c.reduced?0:l*.006*g))%1*i,v=p*r;n.globalAlpha=.34+.28*(c.reduced?.5:kt(l*1.45+g*74)),m>.84?jn(n,x,v,3+g*4,"#ffebaa"):Kn(n,x,v,.7+m,Ot)}n.restore()}if(!c.reduced){n.save();for(let[f,p,g,m]of this.wind){let x=(f+l*(.014+g*.02))%1*i,v=(p+2-l*.006+kt(3*m+l*.34)*.016)%1*r,y=(1+g*2)*Math.max(.6,o);n.globalAlpha=.35+kt(l*2+m*41)*.16,a.biome===3?jn(n,x,v,y*1.6,"#fff15b"):ln(n,x,v,x+y*(g>.91?17:2.2),v-y*(g>.91?5:1),Ot,y)}n.restore()}this.prints=this.prints.filter(f=>{let p=t.travel-f.d;if(p>535)return!1;let[g,m]=this.project(f.x+p*.559,3,f.z-p*.829);n.save(),n.translate(g,m),n.rotate(.48),n.globalAlpha=Pt(p/18)*.33*(1-p/535);for(let x of[-1,1])n.beginPath(),n.ellipse(x*6*o,0,5*o,15*o,x*.27,0,ut),n.fillStyle="#9b4726",n.fill();return n.restore(),!0}),this.events=this.events.filter(f=>(f.age+=e,f.age>f.length?!1:(f.age>=0&&this.paint(n,f),!0))),this.markers(n,a,l),this.particles=this.particles.filter(f=>{if(f.age+=e,f.age>f.life)return!1;if(f.age<0)return!0;let p=f.age,g=p/f.life,m=f.x+f.vx*p,x=f.y+f.vy*p+(f.kind===2?0:235*o*p*p);if(n.save(),n.globalAlpha=(1-g*g)*(f.kind===2?.25:1),f.kind===2)Ti(n,m,x,f.size*(.4+g),f.color);else if(f.kind===1){n.translate(m,x),n.rotate(f.angle+p*9);let v=f.size*(1-g*.58);Os(n,[[-v*.6,0],[v*.2,-v*.55],[v*.63,.1*v],[0,.8*v]],f.color,zn,.6)}else jn(n,m,x,Math.max(1,f.size*(1-g*.6)),f.color);return n.restore(),!0}),a.chase&&this.star(n,a),this.shake=Math.max(0,this.shake-e*29),!c.flashes&&!c.reduced&&this.shake>0?t.canvas.style.transform="translate("+Math.round(kt(l*68)*this.shake)+"px,"+Math.round(Ln(l*76)*this.shake)+"px) scale(1.015)":t.canvas.style.transform&&(t.canvas.style.transform=""),n.restore()}text(e,t,n,i,r=Ot,a=14){e.font="700 "+a+'px "Barlow", sans-serif',e.textAlign="center",e.lineWidth=3.5,e.strokeStyle=zn,e.fillStyle=r,e.strokeText(i,t,n),e.fillText(i,t,n)}star(e,t){let n=this.view,i=n.game,r=i.stat(47),[a,o]=Ka(n,t.beacon),c=i.stat(46)?St:"#ffdc83",h=Pt(n.ratio*32,18,28);e.save();let u=t.beacon*$e,d=Math.atan2(kt(u)*r*n.stretch*n.sin,Ln(u)*r);for(let f=9;f>0;f--){let[p,g]=Ka(n,t.beacon-r*f*3);e.globalAlpha=(10-f)*.08,Ti(e,p,g,h,c,.57),Kn(e,p,g,h*(10-f)*.051,c)}e.globalAlpha=1,Ti(e,a,o,h*2.9,c,.82),Kn(e,a,o,h,"#301e56",zn,8),Kn(e,a,o,h,null,"#8f69bc",3),e.beginPath(),e.arc(a,o,h,-Fe/2,ut*t.chase/240-Fe/2),e.strokeStyle=Ot,e.lineWidth=3,e.stroke(),e.beginPath(),e.arc(a,o,h-4,-Fe/2,ut*t.lit/i.stat(30)-Fe/2),e.strokeStyle=St,e.lineWidth=4,e.stroke(),jn(e,a,o,h*.76,c);for(let f=-1;f<=1;f++)Kn(e,a+f*11,o+h+10,4,t.stars>f+1?St:zn,Ot,1.25);e.translate(a,o),e.rotate(d),e.translate(h+9,0),Os(e,[[0,-7],[10,0],[0,7]],c,zn,2.5),e.restore()}markers(e,t,n){let i=this.view,r=i.ratio,a=i.options;if(t.phase!==0)return;let o=Pt(r,.36,.88);t.shield>0&&(e.save(),e.globalAlpha=.36+.12*kt(n*3),e.beginPath(),e.ellipse(i.cx,i.cy-r*64,r*346,r*270,0,0,ut),e.strokeStyle=St,e.lineWidth=2,e.stroke(),e.restore());{let h=t.bearing*$e,u=Math.max(0,Ln(h)),[d,f]=this.pos(t.bearing,346+262*u**3,0),p=Pt(r*1.54,.69,1.3);e.save(),e.translate(d,f),e.rotate(Math.atan2(kt(h),Ln(h)*i.sin*i.stretch)),e.scale(p,p),t.surge>0&&Ti(e,0,0,34,"#74ffed",.91),Os(e,[[-14,10],[0,-18],[14,10],[0,5]],t.surge?St:"#ffb41c",zn,3.5),Os(e,[[-8,5],[0,-11],[8,5],[0,1]],Ot),t.manual>0&&ln(e,0,-22,0,-36,Ot,2),e.restore()}if(t.manual>0&&Math.abs((t.bearing-t.aim+540)%360-180)>4){let[h,u]=this.pos(t.aim,650,0);Kn(e,h,u,14,null,zn,3),Kn(e,h,u,14,null,Ot,1.7),jn(e,h,u,9,Ot)}if(t.warning>0){let h=t.gust,u=t.wings>0||Fd((t.bearing-h+540)%360-180)<=i.game.stat(14),d=u?St:"#ff5f37",[f,p]=Ja(i,h,Bn(706));e.save();for(let g=0;g<5;g++){let m=435+(g*100+t.warning*4)%500,[x,v]=this.pos(h-6,m),[y,b]=this.pos(h+6,m),[E,S]=this.pos(h,m-66);e.globalAlpha=.75,ln(e,x,v,E,S,zn,5),ln(e,y,b,E,S,zn,5),ln(e,x,v,E,S,d,3),ln(e,y,b,E,S,d,3)}e.restore(),Kn(e,f,p,16,zn,d,2),this.text(e,f,p+5,u?"✓":Math.ceil(t.warning/30),d,16)}for(let h of t.units){if(!h.kind)continue;let[u,d]=this.pos(h.a,h.r,Nc(h.kind,n,h.serial)),f=h.kind===9,p=h.kind===10,g=d-(f?145:p?56:46)*o,m=!!(h.stun||h.wet||h.burn||h.mark);if(h.hp<h.life||f||p||m||a.contrast){let v=Pt((f?118:p?70:48)*o,17,100),y=h.wet?St:h.burn?"#ffab27":h.mark?"#f98bfa":p?"#ffd859":"#ff553d";e.fillStyle=zn,e.fillRect(u-v/2-1,g-2,v+2,f?7:5),e.fillStyle=y,e.fillRect(u-v/2,g-1,v*h.hp/h.life,f?5:3),h.stun>0?jn(e,u,g-6,5,Ai):h.burn>0&&Ti(e,u,d,24,"#ff8222",.58)}if([4,8,9,10,12].includes(h.kind)&&h.clock<=30&&h.r<=735||h.kind===12){let y=t.manual>30&&Fd((t.bearing-h.a+540)%360-180)<=(t.mode===1?28:18)||t.wings>69,b=y?St:"#ff5126",E=(f?93:p?62:48)*o,S=Pt(1-h.clock/(h.kind===12?12:30));Kn(e,u,d,E,null,"#451531aa",4.3),Kn(e,u,d,E,null,b,1.25),e.beginPath(),e.arc(u,d,E,-Fe*.5,ut*S-Fe*.5),e.strokeStyle=b,e.lineWidth=3.6,e.stroke(),this.text(e,u+E*.84,g-4,y?"✓":"!",y?St:Ot,17)}}for(let h of t.signals){if(h.kind<2)continue;let[u,d]=Ld(i,h),f=Math.max(17,31*o),p=h.fill/(h.kind===3&&t.tech[15]&&t.mode!==1?10:20),g=i.game.stat(23)-h.age,m=g<90?"#ffac6d":St;Ti(e,u,d,f*2.5,m,.56),Kn(e,u,d,f,"#15424a",Ot,2.3),e.beginPath(),e.arc(u,d,f+3,-Fe*.5,ut*Pt(p)-Fe*.5),e.strokeStyle=St,e.lineWidth=4,e.stroke(),ln(e,u,d-f*.55,u,d+f*.55,m,3),ln(e,u-f*.54,d,u+f*.54,d,m,3),this.text(e,u,d-f-9,"SOS  "+Math.ceil(g/30),Ot,14)}let[l,c]=this.project(-14,325,50);if(Ti(e,l,c,55*r,St,.36+.21*kt(n*4)),t.wings>0){let h=Math.min(1,t.wings/30,(91-t.wings)/15);for(let u=0;u<15;u++){let d=i.cx+kt(u*17.8)*r*394,f=i.cy+Ln(u*7.4)*139*r-r*((n*200+u*23)%130);e.save(),e.globalAlpha=h*.71,jn(e,d,f,(u%4+3)*r*2,St),e.restore()}}}paint(e,t){let n=this.view,{ratio:i,options:r}=n,a=t.age/t.length,o=t.kind,l=Pt((1-a)*3),c=Pt(i,.39,1.1),[h,u]=this.pos(t.a,t.r,o===7?32:58),d=n.width<600,[f,p]=o===6?[0,0]:this.pos(t.b,t.s,35),g=(m,x,v,y,b=1,E=4,S=1)=>{e.save(),e.globalAlpha*=Pt(b),e.beginPath(),e.ellipse(m,x,v*i,v*i*n.sin*S,0,0,ut),e.strokeStyle=y,e.lineWidth=Math.max(.75,E*c),e.stroke(),e.restore()};if(e.save(),e.globalAlpha=l,o===1||o===2||o===4||o===19||o===23){let m=o===1&&t.power>0,x=o===19,v=o===4,y=m||x||o===23?[h,u]:this.project(kt(t.a*$e)*239,266,-Ln(t.a*$e)*239),b=x?this.project(kt(t.a*$e)*220,167,-Ln(t.a*$e)*220):[f,p],E=x?"#ff4925":o===2?St:v?"#ffab43":m?"#ff8b22":"#ffb52f",S=Pt(a*(o===2||v?1.5:2.7)),_=R=>[Zn(y[0],b[0],R)+(v?kt(R*10)*i*32:0),Zn(y[1],b[1],R)-kt(R*Fe)*i*(o===2?123:v?80:m?24:36)];e.save(),e.globalAlpha=(1-a)*.88,e.beginPath();for(let R=0;R<18;R++)e.lineTo(..._(S*R/17));e.lineWidth=8*c,e.strokeStyle=E,e.stroke(),e.lineWidth=3*c,e.strokeStyle=Ot,e.stroke(),e.restore();let[w,I]=_(S);r.flashes||Ti(e,w,I,41*c,E,.84*l),S<1?(Kn(e,w,I,(v?7:9)*c,zn,E,2.8*c),Kn(e,w-1.5,I-2,3*c,Ot)):o===2?g(f,p,t.detail*.64*kn((a-.6)*3),St,(1-a)*3,6):jn(e,w,I,24*c*l,Ot),a<.37&&!m&&!r.flashes&&jn(e,...y,(1-a/.37)*43*c,Ot)}else if(o===3){let m=this.project(kt(t.a*$e)*235,284,-Ln(t.a*$e)*235),x="#68feff";e.globalAlpha=(1-a)*.42,ln(e,...m,f,p,x,36*c),e.globalAlpha=l,ln(e,...m,f,p,x,(1-a)*17*c+.2),ln(e,...m,f,p,"#fffceb",5*c),jn(e,...m,45*c*l,x)}else if(o===6&&r.numbers&&!t.hidden){if(t.ox===void 0){let m=h+t.drift*24,x=u-c*58,v=d?24:31,y=d?15:18,b=this.events.filter(E=>E!==t&&E.kind===6&&E.ox!==void 0&&!E.hidden&&E.age<E.length*.87);for(let[E,S]of[[0,0],[1,0],[-1,0],[0,-1],[1,-1],[-1,-1]]){let _=Pt(m+v*E,14,n.width-14),w=x+y*S;if(b.every(I=>Fd(I.ox-_)>=v||Fd(I.oy-w)>=y)){t.ox=_,t.oy=w;break}}t.ox===void 0&&(t.hidden=!0)}t.hidden||this.text(e,t.ox,t.oy-c*82*a,String(t.power),t.detail===9?"#ffa861":Ot,d?12:15)}else if(o===7)g(h,u,91*kn(a),Ot,1-a,4),t.detail===9&&g(h,u,230*kn(a),Ai,1-a,8);else if(o===8)this.text(e,h,u-25*a,"−"+t.power,t.detail===t.power?St:"#ff9b76",17),r.flashes||Ti(e,h,u,70*c,M1,.7*l);else if(o===9){let m=kn(a),x=this.project(0,262,0),v=Zn(h,x[0],m),y=Zn(u,x[1],m)-57*kt(a*Fe);r.reduced||jn(e,v,y,10*c,Ai),r.numbers&&t.power>1&&this.text(e,h,u-19-a*38,"+"+t.power,Ai,13)}else if(o===10)this.text(e,n.cx,n.cy-(185+a*160)*i,"+"+t.power,St,17);else if(o===11||o===16||o===22||o===20||o===21){let m=o===11?t.detail?"#ff934f":St:o===16?St:o===20?Ai:Ot,x=o===22&&t.r?[h,u]:[n.cx,n.cy],v=o===22?t.power:o===11?Bn(970):o===16?Bn(570):410;g(...x,v*(1-(1-a)**3),m,1-a,12,n.stretch),g(...x,v*(1-(1-a)**2),Ot,1-a,3,n.stretch),o===16&&t.detail&&g(n.cx,n.cy,Bn(n.game.w.mine),Ai,l,14,n.stretch)}else if(o===12||o===5)g(h,u,(o===12?177:70)*kn(a),Ai,1-a,6),r.flashes||Ti(e,h,u,100*c,"#ffe77d",.75*(1-a)),jn(e,h,u,28*c*l,Ot);else if(o===13||o===15)g(h,u,139*a,St,1-a,6);else if(o===14){let m=t.detail===3?this.project(...Rd(t.car,n.time,n.stretch)):this.project(0,255,0),x=kn(a*1.4),v=Zn(h,m[0],x),y=Zn(u,m[1],x)-kt(x*Fe)*31;e.beginPath(),e.moveTo(...m),e.quadraticCurveTo((v+n.cx)*.5,y+40*(1-a),v,y),e.strokeStyle=zn,e.lineWidth=4,e.stroke(),e.strokeStyle=St,e.lineWidth=2,e.stroke(),jn(e,v,y,17,Ot),this.text(e,h,u-a*38-25,"+"+t.power+"  RESCUED",St,14)}else if(o===29){let[m,x]=this.pos(t.a,224,151),v=kn(a*4);ln(e,m,x,Zn(m,h,v),Zn(x,u,v),St,4*c*l),g(h,u,100*kn(a*2),St,1-a,5),this.text(e,h,u-48*a-22,"PARRY  +4",St,d?13:17)}else if(o===31){let m=Math.max(n.width,n.height),[x,v]=Ka(n,t.a);r.flashes||Ti(e,x,v,c*87,Ai,.76*l);for(let y of[-1,0,1]){let b=n.cx+y*m*.74;ln(e,b,-30,x,v,"#b1faff9a",(1-a)*c*19),ln(e,b,-30,x,v,Ot,Math.max(1,(1-a)*c*5))}g(x,v,1230*a,St,1-a,9)}else if(o===24){let m=t.a*$e,[x,v]=this.pos(t.a,945);e.save(),e.translate(Pt(x,22,n.width-22),Pt(v,74,n.height-94)),e.rotate(Math.atan2(kt(m),Ln(m)*n.sin*n.stretch)),e.globalAlpha=.9*l,Os(e,[[-9,-5],[0,5],[9,-5],[0,-1]],"#ef512c","#6f2133",1.6),e.restore()}else o===28&&this.text(e,h,u-65*a,t.detail?"BLOCK  +8":"SALT FIRE",t.detail?St:"#ffa654",16);e.restore()}};var{sin:mn,cos:Gn}=Math,ym=34*$e,S1=mn(ym),w1=Gn(ym);function _m(s,e,t,n,i,r,a,o=M.mint){let l=[t+mn(a)*r,r*Gn(a),n-r*.2],c=[l[0]+mn(a)*i*1.42,l[1]+i*1.42,l[2]-i*.4];s.rod(e,[t,-44,n],l,i,i*.85,6,.82),s.rod(e,l,c,i*.85,.015,6,1.27),s.rod(o,[t,i,n+i*.84],[l[0],l[1],l[2]+i*.73],i*.082,i*.039,4,1.7)}function Rw(s){let e=rs(83+s*56),t=new Be;if(s===1){for(let n of[-1,1])t.box(10114646,[n*109,16,-42],[57,83,68]),t.box(M.wall,[n*109,77,-42],[46,111,47]),t.box(M.stone,[n*109,89,-16],[14,113,8]),t.box(M.sea,[n*109,118,-42],[61,18,68]);for(let n=0;n<17;n++){let i=n*Fe/16;t.box(n%2?M.wall:M.stone,[Gn(i)*107,122+mn(i)*107,-42],[27,36,51],[0,0,i])}t.box(M.stone,[0,218,-42],[288,34,68]),t.box(M.gold,[0,240,-42],[304,12,73]),t.box(M.jade,[0,247,-42],[304,3,47],null,1.8);for(let n of[-17,31]){t.ring(M.rust,[0,92,n],75,9,24,[0,0,0]),t.ring(M.gold,[0,92,n+3],71,3,24,[0,0,0]);for(let i=0;i<8;i++){let r=i*Fe/4;t.rod(M.oak,[0,92,n],[mn(r)*78,92+Gn(r)*78,n],5,6,5),t.box(M.rust,[mn(r)*78,92+Gn(r)*78,6],[34,6,57],[0,0,-r])}}t.rod(M.gold,[0,92,-45],[0,92,44],19,14),t.gem(M.mint,[0,92,48],[11,11,6])}if(s===2){t.drum(M.stone,[0,7,0],74,91,56,10),t.drum(M.sea,[0,38,0],83,70,13,10),t.drum(M.wall,[0,66,0],62,67,45,10),t.orb(M.jade,[0,98,0],[63,47,63],14),t.rod(M.gold,[0,93,0],[0,177,0],8,2),t.gem(M.orange,[0,170,0],[12,18,12]);for(let n=0;n<10;n++){let i=ut*n/10;t.rod(M.stone,ze(i,62,23),ze(i,62,102),6,7),t.orb(M.leaf,ze(i,102,14),[38,19,24],8,[0,-i,0])}}for(let n=0;n<4+s;n++){let i=e()*ut,r=mn(i)*(91+s*23),a=Gn(i)*149;for(let l=0;l<7;l++){let c=e()*64+45,h=e()*6,u=[r+mn(h)*26,c,a+Gn(h)*26];t.rod(l%2?M.leaf:1803106,[r,0,a],u,5,2.2,4),l%3===1&&t.rod(M.saffron,u,[u[0]+3,c+24,u[2]],4,2,5),t.orb(l%2?4163671:M.leaf,[r+mn(h)*14,13,a+Gn(h)*14],[26,10,30],8,[.2,h,.1])}let o=[M.white,M.pink,16734523][(n+s)%3];for(let l=0;l<6;l++){let c=l*ut/6;t.orb(o,[r+mn(c)*19,44,a+Gn(c)*19],[10,7,21],7,[-.29,c,.1],.3)}t.orb(M.sun,[r,44,a],[16,21,16],8)}return t.geometry()}function Cw(s){let e=new Be,t=rs(98+111*s),n=[9875455,6084343,13535980,8166143],i=[4605340,4352692,8605607,4012423];for(let r=0;r<6;r++){let a=r*ut/6,o=50+t()*62;e.drum(3482446,[Gn(a)*94,4,mn(a)*94],o*.83,o,60+t()*74,6,[t()*.28,t(),t()*.25]),e.drum(7885965,[Gn(a)*94,40,mn(a)*94],o*.77,o*.9,15+t()*38,6)}for(let r=0;r<13;r++){let a=t()*242-121,o=t()*188-94,l=(100+t()*144)*(r<5?1.29:.58),c=(r+s)%4;_m(e,r%2?n[c]:i[c],a,o,17+t()*32,l,a*.005,n[(c+1)%4])}for(let r=0;r<11;r++)e.gem(r%2?M.pink:8912875,[t()*331-164,t()*40+10,t()*325-162],[11,17,13],[.33,0,.08],1.72);return e.geometry()}function Pw(s){let e=new Be,t=rs(76+s*3);for(let n=0;n<13;n++){let i=t()*198-98,r=t()*195-98,a=(70+t()*245)*(n<5?1:.39),o=20+t()*33;e.drum(n%2?4461618:5578806,[i,a*.27,r],o*.91,o,a*.93,6),e.drum(16737304,[i,a*.71,r],o*.93,o*.91,13,6,null,2.12),e.drum(5451849,[i,a*.84,r],o*.87,o*.93,a*.21,6),e.drum(n%3?16767404:15903656,[i,a*.96,r],o*.77,o*.89,16,6),n%3===1&&_m(e,16757606,i+51,r-24,o*.45,a*.7,.22,M.orange)}for(let n=0;n<14;n++)_m(e,16243387,t()*279-140,t()*242-121,13+t()*15,18+t()*45,t()*1.6-.8,M.white);return e.geometry()}function Iw(s,e){let t=Mt(e),n=new Be;for(let a of[-1,1]){let o=a*657;for(let l=0;l<4;l++){let c=l*112-168;n.box(M.rust,[o,-16,c],[61,51,113]),n.box(l%2?12352596:14586458,[o,10,c],[64,22,109]),n.box(M.stone,[o,23,c],[55,7,107]),n.box(l%2?M.sky:M.ruby,[o,27,c],[24,3,24],[0,.78,0])}n.drum(12020294,[o,26,0],58,61,99,8),n.drum(M.stone,[o,76,0],64,59,23,8),n.orb(a<0?M.cobalt:M.ruby,[o,93,0],[52,38,52],14),n.ring(M.gold,[o,94,0],53,4,16),n.rod(M.brass,[o,92,0],[o,134,0],12,6,8),n.gem(M.mint,[o,137,0],[12,21,12],null,1.45);for(let l=0;l<8;l++){let c=l*Fe/4;n.box(M.sea,[o+58.5*mn(c),54,58.5*Gn(c)],[21,25,4],[0,c,0]),n.rod(M.gold,[o+52*mn(c),37,52*Gn(c)],[o+50*mn(c),96,50*Gn(c)],4,3,6)}}let i=n.geometry(),r=[];t.rotation.y=-ym;for(let a=0;a<12;a++){let o=new De.Mesh(i,s);o.castShadow=o.receiveShadow=!0,t.add(o),r.push(o)}return(a,o)=>{if(t.visible=!!a.escort,!!t.visible)for(let l=0;l<r.length;l++)r[l].position.z=2688-(o+l*448)%5376}}function T1(s,e,t){let n=[null],i=-1,r;return(a,o,l,c)=>{let h=a.escort?4:a.biome;if(h!==i){if(i=h,a.escort&&!r&&(r=Iw(e,s)),h>0&&h<4&&!n[h]){let u=[null,Rw,Cw,Pw][h];n[h]=[0,1,2].map(d=>u(d))}for(let[u,d]of t.entries()){let{m:f}=d,p=f.children[0],g=h>0&&h!==4&&(h>1||u%3!==0);d.base||(d.base=p.geometry),p.geometry=g?n[h][u%3]:d.base,f.rotation.y=g?.52*mn(u*23):0}}r&&r(a,o);for(let[u,{m:d,side:f,along:p}]of t.entries()){let g=(o+p+2080)%4160-2080,m=f*(h===4?1.39:h===2?1.13:1.02);d.position.set(m*w1+g*S1,0,m*S1-g*w1),d.visible=Math.abs(d.position.z)<1700&&Math.abs(d.position.x)<2210,h===4&&u%4!==0&&(d.visible=!1);let x=Math.hypot(d.position.x,d.position.z),v=h===4?.67:h>0?.81+.18*mn(u*28):1;if(d.scale.setScalar(v),c){let y=c.position,b=(d.position.x*y.x+d.position.z*y.z)/Math.max(1,Math.hypot(y.x,y.z));b>450&&d.scale.multiplyScalar(Math.max(0,1-(b-450)/410)),b>860&&(d.visible=!1)}x<1100&&d.visible&&(d.scale.y*=.52+.48*Math.min(1,Math.max(0,(x-760)/340)))}}}var Bd=32,zd=class{constructor(e){let t=this.material=e.clone();this.count={value:0},this.points=Array.from({length:Bd},()=>new De.Vector4),this.p=an(),t.onBeforeCompile=n=>{e.onBeforeCompile(n),n.uniforms.visibleTargets=this.count,n.uniforms.sightlines={value:this.points},n.fragmentShader=`
        uniform vec4 sightlines[${Bd}];
        uniform int visibleTargets;
      `+n.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        for (int i=0; i<${Bd}; ++i) {
          if (i >= visibleTargets) break;
          vec4 mark = sightlines[i];
          vec3 delta = vViewPosition - mark.xyz;
          float r2 = dot(delta.xy, delta.xy) * mark.w;
          if (r2 < 1.0 && delta.z < 45.0) {
            // A fixed screen-space pattern avoids cumulative transparency
            // where a prop has many layers of overlapping triangles.
            float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
            if (r2 < .30 + .70 * grain) discard;
          }
        }
      `)}}reset(e,t){this.view=e?.matrixWorldInverse,this.station=t,this.count.value=0}add([e,t,n],i){if(!this.view||this.count.value>=Bd||!this.station&&Math.abs(.829038*e+.559193*n)<300)return;let r=this.p.set(e,t,n).applyMatrix4(this.view),a=Math.min(174,84*i);this.points[this.count.value++].set(-r.x,-r.y,-r.z,1/(a*a))}};var{sin:eo,cos:Fc}=Math,A1=eo(34*$e),E1=Fc(34*$e),bm=[[16762484,16554328,12737081,16773053,12538678,1409402,16770494],[16769957,15381357,10380629,16772544,11556678,294258,16772555],[11250642,8485553,5718383,16762781,7551316,3657389,14663149],[16755297,14054483,7615046,16772004,8139329,12628324,16758914]];function Lw(s,e){let t=new De.PlaneGeometry(6500,5400,174,148);t.rotateX(-Fe/2);let n=new De.MeshStandardMaterial({roughness:1,metalness:0}),i={uD:{value:0},uTone:{value:0},uWatch:{value:0},uTide:{value:0},uPepper:{value:e},uLo:{value:new De.Color},uHi:{value:new De.Color},uDark:{value:new De.Color}};n.onBeforeCompile=a=>{Object.assign(a.uniforms,i);let o=`
      varying vec2 vSand;
      varying float vSlope;
      uniform float uD;
      uniform float uTone;
      uniform float uTide;
      uniform float uWatch;
      uniform sampler2D uPepper;
      vec2 ride(vec2 p){
        return p-vec2(.559193,-.829038)*uD;
      }
      float dune(vec2 p){
        if(uTone==4.)return 0.;
        float wall=smoothstep(770.,1730.,length(p*vec2(1.,1.08)));
        p=ride(p);
        return wall*(65.+45.*sin(.008*p.x+.005*p.y+1.8*sin(.005*p.y))+
          62.*cos(.004*p.x-.009*p.y)+36.*sin(.011*p.y+.007*p.x));
      }
    `;a.vertexShader=o+a.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      vec2 xz=position.xz;
      objectNormal=normalize(vec3(dune(xz-vec2(4.,0.))-dune(xz+vec2(4.,0.)),8.,dune(xz-vec2(0.,4.))-dune(xz+vec2(0.,4.))));
      vSlope=objectNormal.x;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSand=ride(position.xz);
      transformed.y=dune(position.xz);
    `),a.fragmentShader=o+`
      uniform vec3 uLo;
      uniform vec3 uHi;
      uniform vec3 uDark;
      float speck(vec2 p){
        return texture2D(uPepper,p/256.).r;
      }
      float valueNoise(vec2 p){
        vec2 h=floor(p),d=fract(p);
        d=d*d*(3.-2.*d);
        return mix(mix(speck(h+.5),speck(h+vec2(1.5,.5)),d.x),
        mix(speck(h+vec2(.5,1.5)),speck(h+1.5),d.x),d.y);
      }
      vec3 sea(vec2 p,float n,float latitude) {
        vec2 water=p*.033;
        float t=uTide;
        float offset=sin(.47*water.x+sin(water.y*.83-t*.44)+t*.5);
        float caustic=cos(water.x*.83+1.72*sin(water.y*.67+t*.66)+t*.37);
        float lace=sin(water.y*.62+t*.59+offset*2.1);
        float shimmer=sin(.16*p.y+sin(.081*p.x+.39*t)*3.+5.*n+t);
        float waves=.41+.33*lace+.21*caustic+.12*shimmer;
        vec3 waterTint=mix(vec3(.008,.115,.215),vec3(.011,.61,.49),.23+.55*n+(1.-latitude)*.38);
        waterTint+=vec3(.05,.105,.13)*(waves+.75*pow(max(0.,shimmer),12.));
        waterTint+=vec3(.36,.46,.35)*pow(max(0.,.4*caustic+.6*lace),5.);
        waterTint+=vec3(.57,.37,.19)*pow(max(0.,lace*.32+shimmer*.68),19.);
        return waterTint;
      }
    `+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 p=vSand;
      float n=valueNoise(p*.0028)*.64+valueNoise(p*.009)*.27+valueNoise(p*.023)*.09;
      float wash=sin(p.y*.013+p.x*.005+4.*n+sin(p.x*.006));
      float r = p.y*.27+p.x*.058+n*11.+sin(p.x*.028)*1.4+sin(p.y*.019)*2.;
      float ripple = max(0.,sin(r))*max(.0,cos(n*18.))*.135;
      float fleck=speck(.47*p)-.5;
      float ridges = .21*wash+.08*sin(p.y*.027+p.x*.012+7.*n);
      float sun = smoothstep(-.8,.87,vSlope*1.1+(n-.53)*1.9+ridges);
      vec3 color=mix(uLo,uHi,sun);
      color=mix(color,uDark,.52*smoothstep(.68,1.,n)+.19*(1.-smoothstep(-1.,-.8,wash)));
      float line=abs(p.x*.829038+p.y*.559193);
      float lane=smoothstep(160.,650.,line);
      color*=1.-ripple+.105*fleck+.026*step(.9,speck(p*.135));
      color+=.11*pow(max(0.,wash),17.)*uHi;
      if(uTone==1.){
        float water=smoothstep(.51,.58,n+.28*lane+.05*wash-.23);
        color=mix(color,sea(p,n,lane),water);
        color+=vec3(.15,.27,.18)*smoothstep(.001,.024,water)*(1.-smoothstep(.03,.49,water));
      }
      if(uTone==2.){
        float dust=step(.967,speck(p*.24))*smoothstep(.42,.72,n);
        float crystal=abs(sin(.013*p.y+.017*p.x+sin(.003*p.y)+2.*n));
        color+=vec3(.03,.19,.19)*pow(1.-crystal,18.)*lane;
        color+=vec3(.18,.2,.17)*dust;
      }
      if(uTone==3.){
        float sediment=pow(max(0.,cos(n*23.+.006*p.x+sin(.009*p.y))),6.);
        float salt=smoothstep(.46,.73,n+.09*lane-.11*wash);
        color=mix(color,vec3(.96,.73,.58),salt*.8);
        color+=vec3(.13,.07,.04)*sediment;
        float fracture=abs(sin(n*17.+p.y*.008+p.x*.005+sin(p.x*.017)));
        float lava=(1.-smoothstep(.01,.16+.1*lane,fracture))*smoothstep(.28,.66,n+lane*.2);
        color=mix(color,vec3(.34,.04,.014),lava*.67);
        color+=vec3(1.62,.282,.006)*pow(lava,4.)*(.9+.16*sin(p.x*.03+uTide*2.));
      }
      if(uTone==4.){
        float along=p.y*.829038-p.x*.559193;
        vec2 tile=vec2(line/191.,along/112.);
        tile.x+=.5*mod(floor(tile.y),2.);
        vec2 edge=abs(fract(tile)-.5);
        float grout=smoothstep(.476,.5,max(edge.x,edge.y));
        float big=smoothstep(.48,.495,abs(fract(along/448.-.5)-.5));
        float m=speck(floor(tile)+.5);
        vec3 path=mix(vec3(.63,.31,.185),vec3(.95,.67,.355),.43+.21*n+.32*m);
        path*=1.-.28*grout-.21*big+.085*fleck+.026*wash;
        float band=abs(line-522.);
        if(band<38.){
          path=vec3(.26,.066,.06);
          if(band<29.)path=vec3(.035,.182,.257);
          if(band<17.-abs(fract(along/53.)-.5)*60. || abs(band-27.)<3.)path=vec3(1.,.51,.075);
        }
        float channel=smoothstep(660.,1420.,line);
        vec3 tide=sea(p,n,channel);
        tide+=vec3(.22,.26,.15)*(1.-smoothstep(664.,750.+n*124.,line))*(.71+.32*wash);
        color=line<660.?path:tide;
      }
      if(uWatch>0.){
        float moon=dot(color,vec3(.28,.56,.16));
        color=mix(color*.41,moon*vec3(.27,.32,.84),.46+uWatch*.12);
        color+=vec3(.02,.025,.12)*pow(max(0.,wash),5.);
      }
      diffuseColor.rgb=color;
    `)};let r=new De.Mesh(t,n);return r.receiveShadow=!0,s.add(r),(a,o,l,c,h)=>{i.uWatch.value=h,i.uD.value=a,i.uTone.value=c?4:o,i.uTide.value=l;let[u,d,f]=bm[o];i.uHi.value.set(u),i.uLo.value.set(d),i.uDark.value.set(f)}}function Dw(s,e,t,n,i,r,a=0){let o=5+a%3,l=[a*.03,a*2.1,.13*eo(a)];s.drum(r,[e,i*.32,t],n*.82,n,i*.95,o,l),s.drum(15898460,[e+n*.05,i*.71,t],n*.76,n*.85,i*.21,o,l),s.drum(r,[e+n*.08,i*.87,t],n*.61,n*.74,i*.23,o,l)}function Nw(s,e,t,n,i){let r=n*(1+i()*.5),a=i()*32-16;s.curl(M.rust,[[e,-4,t],[e+a,r*.43,t+4],[e+a,r,t]],[n*.12,n*.067,n*.063],6,7);for(let o=0;o<10;o++){let l=o*ut/10+r*.7,c=(o%2?.48:.69)*n;s.curl([M.leaf,4429134,358760,5485430][o%4],[[e+a,r,t],[e+a+Fc(l)*c*.58,r+c*.24,t+eo(l)*c*.58],[e+a+Fc(l)*c,r-c*(.21+i()*.55),t+eo(l)*c]],[4,n*.103,.2],5,6,.47)}s.orb(M.orange,[e+a,r-5,t],n*.115,7)}function Uw(s,e){let t=180+e*7;s.drum(M.oak,[0,18,0],88,110,49,6),s.drum(M.wall,[0,47,0],83,92,22,6),s.drum(M.stone,[0,t*.54,0],51,74,t*.75,6),s.drum(M.rust,[0,t*.8,0],63,65,25,6),s.drum(M.brass,[0,t*.85,0],67,62,14,6),s.drum(M.wall,[0,t*.94,0],56,68,t*.14,6),s.drum(M.stone,[0,t,0],47,51,16,6),s.gem(M.blue,[0,t+12,0],[28,27,29],null,.41);for(let n=0;n<6;n++){let i=n*Fe/3+Fe/6;s.box(M.rust,ze(i,55,t*.62),[15,t*.26,7],[0,-i,0]),s.box(M.jade,ze(i,59,t*.67),[6,t*.14,5],[0,-i,0])}}function Fw(s,e,t){let n=Mt(s),i=new Be;i.drum(M.brass,[0,4,0],112,117,18,12),i.drum(M.stone,[0,23,0],94,109,32,12),i.drum(M.wall,[0,55,0],60,76,58,12),i.orb(M.cobalt,[0,83,0],[62,49,62],16),i.ring(M.sun,[0,85,0],60,4),i.rod(M.brass,[0,100,0],[0,190,0],4,2);let r=wr(n,e,0,188,0,93,27);for(let a=0;a<6;a++){let o=a*ut/6;i.drum(M.rust,ze(o,89,41),21,23,37,10),i.rod(M.gold,ze(o,87,62),ze(o,131,72),13,10,10),i.gem(M.mint,ze(o,94,45),7)}return i.mesh(n,e),Ya(n,t,0,0,332,310),{root:n,wave:r}}var Gd=class{constructor(e,t,n,i){this.sightlines=new zd(t);let r=this.sightlines.material,a=Lw(e,i),o=rs(722),l=[];for(let d=0;d<40;d++){let f=Mt(e),p=new Be,m=(d<20?1:-1)*(d%4===0?1090+o()*360:735+o()*620),x=d%20*208-2e3+o()*120,v=Math.floor(o()*11);if(d%5===0||d===14)Uw(p,v),p.box(M.wall,[93,13,55],[53,52,124],[.31,.61,.13]),p.box(M.stone,[110,22,-50],[47,48,130],[-.24,.45,-.21]);else if(d%3===0)for(let y=0;y<3;y++)Nw(p,o()*145-60,o()*131-72,70+o()*94,o);else{let y=65+o()*175;for(let b=0;b<5;b++){let E=24+o()*75;Dw(p,o()*182-91,o()*164-82,E,y*(1-.14*b),b%2?12277058:13461826,b)}}for(let y=0;y<8;y++){let b=o()*330-165,E=o()*280-140;p.gem(y%3?10897201:M.wall,[b,13,E],[19+o()*32,8+o()*34,15+o()*27],[.2,o()*3,.3],0)}p.mesh(f,r),Ya(f,n,22,30,354,359),l.push({m:f,side:m,along:x})}let c=[];for(let d=0;d<8;d++){let f=new Be;for(let g=0;g<120;g++){let m=(o()-.5)*3500,x=(o()-.5)*560,v=2+5*o()+(Math.abs(m)>686?10*o():0);for(let y=0;y<1+Math.floor(o()*4);y++){let b=v*(.7+o()*.9);f.gem([12999477,16770732,13267777,15442264][(g+y)%4],[m+o()*32,1,x+o()*35],[b,1+b*.76,b*.78],[.38,o()*2,.2],0)}if(g%19===0)for(let y=0;y<8;y++)f.rod(g%2?13926709:15380552,[m,0,x],[m+eo(y*2)*15,7+20*o(),x+Fc(y*2)*12],3,.2,4);if(g%17===5&&Math.abs(m)>575){for(let y=0;y<10;y++)f.orb(y%2?M.darkleaf:M.leaf,[m+eo(y)*13,9,x+Fc(y)*11],[7,6,21],7,[-.2-o(),y,0,"YXZ"]);f.orb(M.saffron,[m,18,x],8,8)}}let p=f.mesh(e,t,0,0,0,!1);p.rotation.y=-34*$e,c.push(p)}let h=Fw(e,r,n),u=T1(e,r,l);this.update=(d,f,p,g,m)=>{a(p,d.biome,f,d.escort,d.watch),u(d,p,f,g);for(let v=0;v<c.length;v++){let y=(p+v*560+2240)%4480-2240;c[v].visible=!d.escort,c[v].position.set(y*A1,0,-y*E1)}let x=d.tick*2;h.root.visible=d.leg>1&&!d.escort&&d.phase===0&&x<1330,this.sightlines.reset(g?null:m,h.root.visible),h.root.visible&&(h.root.position.set((x+557)*A1,0,-(x+557)*E1),h.wave(f))}}};var Vd=class{constructor(e,t,n,i={}){this.game=n,this.options=i;let r=this.renderer=new De.WebGLRenderer({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1});r.setClearColor(16766349),r.shadowMap.enabled=!0,r.shadowMap.type=De.PCFShadowMap,r.outputColorSpace=De.SRGBColorSpace,r.toneMapping=De.ACESFilmicToneMapping,r.toneMappingExposure=.96;let a=this.scene=new De.Scene,o=this.camera=new De.OrthographicCamera(-1200,1200,700,-700,5,9e3),l=this.sun=new De.DirectionalLight(16769198,3.3);l.position.set(-830,1460,380),l.castShadow=!0;let c=l.shadow;c.mapSize.set(2048,2048),Object.assign(c.camera,{left:-1150,right:1150,top:1180,bottom:-1180,near:10,far:3600}),c.bias=-33e-5,c.normalBias=1.75,c.radius=3.3,c.camera.updateProjectionMatrix();let h=this.sky=new De.HemisphereLight(16774889,16028579,1.34),u=this.rim=new De.DirectionalLight(11394814,.8);u.position.set(380,336,-1120),a.add(o,l,h,u),this.texture=i1(),this.material=s1(this.texture);let d=this.contact=r1();this.desert=new Gd(a,this.material,d,this.texture),this.pip=new Ud(a,this.material,d),this.actors=new Id(a,this.material,d),this.effects=new kd(this),this.sight=new Od(a,n,i.lite),this.travel=n.w.total*79/30,this.time=n.w.total/30,this.tilt=44,this.zoom=1.095,this.cx=0,this.cy=0,this.canvas=e,this.overlay=t,this.resize()}resize(){let{canvas:e,overlay:t,renderer:n}=this,i=this.sun.shadow,r=this.options.lite?768:e.clientWidth<730?1024:2048;i.mapSize.width!==r&&(i.mapSize.set(r,r),i.map?.dispose(),i.map=null);let a=this.width=Math.max(1,e.clientWidth),o=this.height=Math.max(1,e.clientHeight),l=this.pixel=Math.min(window.devicePixelRatio||1,this.options.lite?1:1.75,Math.sqrt((this.options.lite?125e4:36e5)/(a*o)));n.setPixelRatio(l),n.setSize(a,o,!1),t&&(t.width=Math.round(a*l),t.height=Math.round(o*l),this.ctx=t.getContext("2d"),this.ctx.setTransform(l,0,0,l,0,0)),this.view()}view(){let{width:e,height:t,camera:n}=this,i=Math.sin(this.tilt*$e),r=Math.cos(this.tilt*$e);this.sin=i,this.cos=r;let a=Math.max(1480,1880*t/e)/this.zoom;this.stretch=Pt(t/(e*.965),1,1.67),this.ratio=t/a,n.top=a*.5,n.bottom=-n.top,n.right=a*e/t*.5,n.left=-n.right,n.position.set(0,i*3600,r*3600),n.lookAt(0,0,0),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.cx=e/2,this.cy=t/2}greet(){this.pip.greet(this.time)}land(e,t){this.effects.land(e,t)}event(e){this.effects.event(e)}angle(e,t){return Math.round(Math.atan2(e-this.cx,(this.cy-t)/(this.stretch*this.sin))/$e+360)%360}update(e,t){let{game:{w:n},options:i}=this,r=this.lookout?.active?this.lookout:null,a=r?.freeze?0:e,o=this.time+=a*(i.reduced?.24:1),l=this.travel+=a*(n.phase===0?79:0)*(i.reduced?.35:1);if(this.biome!==n.biome||this.escort!==n.escort||this.watch!==n.watch){this.watch=n.watch,this.escort=n.escort,this.biome=n.biome;let h=bm[n.biome];this.sky.color.set(n.biome===2?10075391:16774889),this.sky.groundColor.set(n.biome===2?15696825:16028579),this.sun.color.set(n.escort?16773080:h[3]),this.sun.intensity=n.biome===2?1.3:3.15,this.rim.color.set(n.biome===3?16741442:n.biome===2?7568895:10341119),n.watch&&(this.sun.color.set(16766140),this.sun.intensity=1.73,this.sky.color.set(11578111),this.sky.groundColor.set(6775257),this.rim.color.set(3600383))}this.pip.update(n,o,l,i,(h,u)=>r?r.dust.lift(h,u,o):this.land(h,u),t);let c=r?r.view(e):this.camera;this.desert.update(n,o,l,r?c:null,this.camera),this.actors.update(n,o,i,this.stretch,this.desert.sightlines),this.sight.update(n,this.stretch,i),r&&(this.sight.ground.visible=!1),this.renderer.render(this.scene,c),r||this.effects.draw(e)}};var R1={pip:{person:"nima",text:"That’s Pip. Six legs, two wings, and the last city in the world.",file:"nima-pip",duration:4.76},turn:{person:"nima",text:"Swarm ahead! Turn the guns!",file:"nima-turn",duration:3.12},bounce:{person:"nima",text:"Oh, did you see that bounce?",file:"nima-bounce",duration:2.84},hot:{person:"nima",text:"Too hot! Open the wings!",file:"nima-hot",duration:2.75},signal:{person:"nima",text:"A signal flare! Cast a line!",file:"nima-signal",duration:3.14},welcome:{person:"nima",text:"Got you. Welcome aboard.",file:"nima-welcome",duration:2.58},forest:{person:"nima",text:"There’s a whole forest growing on his back.",file:"nima-forest",duration:3.64},tracks:{person:"nima",text:"Look at their tracks. They’re moving the same way we are.",file:"nima-tracks",duration:4.18},cradles:{person:"nima",text:"Those are cradles. They’re running from the salt fire, too.",file:"nima-cradles",duration:4.62},bridges:{person:"nima",text:"Lower the bridges! Everyone crosses!",file:"nima-bridges",duration:3.51},rain:{person:"nima",text:"Hear that, Pip? That’s rain.",file:"nima-rain",duration:2.88},walking:{person:"oren",text:"Still walking. That’s my boy.",file:"oren-walking",duration:3.46},brass:{person:"oren",text:"Enough brass for a new gun!",file:"oren-brass",duration:3.32},bolted:{person:"oren",text:"Bolted down and ready.",file:"oren-bolted",duration:2.94},wheel:{person:"oren",text:"I’ll take the wheel.",file:"oren-wheel",duration:2.91},joints:{person:"oren",text:"Strike the joints! Break its grip!",file:"oren-joints",duration:3.16},patch:{person:"oren",text:"Easy, Pip. We’ll patch you up.",file:"oren-patch",duration:3.98},town:{person:"oren",text:"A whole town, right where he shed his shell.",file:"oren-town",duration:4.49},brace:{person:"oren",text:"Brace for impact!",file:"oren-brace",duration:2.84},table:{person:"oren",text:"We saved them a place at the table.",file:"oren-table",duration:3.55}};var Ow="../assets/sound/";var Hd=class{constructor(e,t){this.o=e,this.caption=t,this.buffers=new Map,this.loading=new Map,this.last={},this.pageHidden=!1,this.score="",this.voiceToken=0,this.active=new Set}unlock(){if(!(this.pageHidden||this.o.mute)){if(!this.ctx)try{let e=this.ctx=new(window.AudioContext||window.webkitAudioContext),t=this.bus={},n=e.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=7,n.ratio.value=5,n.attack.value=.004,n.release.value=.2,n.connect(e.destination);for(let i of["music","speech","effects"])t[i]=e.createGain(),t[i].connect(n);this.apply();for(let i of["gun","ratchet","ping","nima-pip","nima-bounce","nima-signal","lock","vent","pulse","coins"])this.load(i)}catch{return}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.music(this.score||"march")}}async load(e){if(!this.ctx)return null;if(this.buffers.has(e))return this.buffers.get(e);if(this.loading.has(e))return this.loading.get(e);let t=fetch(Ow+e+".mp3").then(n=>n.arrayBuffer()).then(n=>this.ctx.decodeAudioData(n)).then(n=>(this.buffers.set(e,n),n)).catch(()=>null).finally(()=>this.loading.delete(e));return this.loading.set(e,t),t}apply(){if(this.ctx)for(let[e,t]of Object.entries(this.bus)){let n=e==="music"?this.duck?.28:.76:e==="effects"?this.duck?.51:.85:1,i=t.gain,r=this.ctx.currentTime;i.cancelScheduledValues(r),i.setTargetAtTime(this.o.mute?0:n*this.o[e]/100,r,.045)}}async music(e){if(this.score=e,!this.ctx||this.o.mute||this.current?.name===e||this.waiting===e)return;this.waiting=e;let t=await this.load(e);if(this.waiting===e&&(this.waiting=""),!t||this.score!==e||this.current?.name===e)return;let n=this.ctx,i=n.currentTime,r=this.current;r&&(r.gain.gain.cancelScheduledValues(i),r.gain.gain.setTargetAtTime(0,i,.31),r.source.stop(i+1.65),r.name!==e&&this.buffers.size>12&&this.buffers.delete(r.name));let a=n.createBufferSource(),o=n.createGain();a.buffer=t,a.loop=!0,a.connect(o),o.connect(this.bus.music),o.gain.value=0,o.gain.linearRampToValueAtTime(1,i+.75),a.start(),this.current={source:a,gain:o,name:e}}play(e,t,n,i=1,r=0,a=0){if(!e||!this.ctx||this.pageHidden||this.o.mute)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain();if(l.buffer=e,l.playbackRate.value=i,c.gain.value=n,l.connect(c),a&&o.createStereoPanner){let h=o.createStereoPanner();h.pan.value=a,c.connect(h),h.connect(this.bus[t])}else c.connect(this.bus[t]);return l.start(o.currentTime+r),l}async fx(e,t=.5,n=0,i=0,r=0,a=.08){if(!this.ctx||this.o.mute||!this.o.effects||this.pageHidden||this.active.size>17)return;let o=this.ctx.currentTime;if(o-(this.last[e]??-10)<n)return;this.last[e]=o;let l=await this.load(e);if(!l||this.ctx.currentTime-o>.65)return;let c=this.play(l,"effects",t,1+(Math.random()-.5)*a,i,r);c&&(this.active.add(c),c.onended=()=>this.active.delete(c))}async say(e,t=!1){let n=R1[e];if(!n||!t&&this.duck)return;this.stopVoice();let i=++this.voiceToken;this.duck=!0,this.apply();let r=this.ctx&&!this.o.mute&&this.o.speech?await this.load(n.file):null;i!==this.voiceToken||this.pageHidden||(this.o.captions&&this.caption(n),this.line=this.play(r,"speech",.94),this.timer=setTimeout(()=>{i===this.voiceToken&&this.stopVoice()},(n.duration+.45)*1e3))}stopVoice(){clearTimeout(this.timer),this.voiceToken++;try{this.line?.stop()}catch{}this.line=null,this.duck=!1,this.caption(null),this.apply()}suspend(){this.pageHidden=!0,this.stopVoice(),this.ctx&&this.ctx.suspend().catch(()=>{})}wake(){this.pageHidden=!1}event(e){let t=Math.sin(e.a*Math.PI/180)*.57;switch(e.kind){case 1:e.power?this.fx("ping",.41,.08,.083*e.power,t,.23):(this.fx("gun",.51,.085,0,t,.17),this.fx("punch",.34,.12,.027,t,.26));break;case 2:this.fx("splash",.65,.15,.04,t);break;case 3:this.fx("lance",.42,.32,0,t,.12);break;case 4:this.fx("ratchet",.25,.15,0,t,.3);break;case 5:this.fx("chain",.39,.23,0,t);break;case 7:this.fx("shatter",.65,.11,.09,t,.2);break;case 8:this.fx("step",.36,.23,0,t);break;case 9:this.fx("coins",.58,.25,.05,t);break;case 11:this.fx("pulse",.71,.26);break;case 12:this.fx("gun",.34,.3,.04,t,.36);break;case 13:this.fx("bell",.66);break;case 14:this.fx("build",.65,.28);break;case 16:this.fx("vent",.95,.7);break;case 17:this.fx("lock",.6,.7);break;case 18:this.fx("roar",.56,2);break;case 20:this.fx("build",.68,.27);break;case 21:this.fx("pip",.55);break;case 26:this.fx("build",.74);break;case 27:this.fx("chain",.44,.3,0,t);break;case 28:e.detail&&this.fx("bell",.64);break;case 29:this.fx("ping",.89,.17,0,t),this.fx("punch",.6,.18,.07,t);break;case 30:this.fx("bell",.77,.1,0,t);break;case 31:this.fx("lance",.72,.1,0,t),this.fx("build",.68,.1,.18);break;case 32:this.fx("roar",.52,.3);break}}};var I1=["The Walking City","The Borrowed River","A Thousand Footprints","The Salt Fire"],to=[["Sunspoke Pass","Nima","I used to count the doors in our city. Seven hundred and three. Now I count the legs underneath it. Still six, thank the skies.","The Clockwork Helm can take over aiming. You can always turn the ring yourself."],["The Dry Aqueduct","Oren","The water wheel is turning in an empty riverbed. Wind from the east. Same direction as those little red backs.","A Sap Mortar slows a whole pack. Mix sap with flame to make it burst."],["Bellglass Well","Nima","Someone hung a hundred brass bells over the well. Every time a red shell passes underneath, one rings. Listen.","Salt gusts are coming. Face the red chevrons at impact or open Pip’s wings."],["Cairn Market","Oren","Found the stone merchants’ wagon. Two wheels, fourteen umbrellas, no merchants. Pip insists on taking the umbrellas.","When a spitter’s red ring is nearly full, aim at it to parry. A fresh vent also works."],["The Stone Choir","Nima","I thought that was thunder. Look under the bridge. That’s a claw.","Break the joints to drop the giant’s guard. The gold sight gives a damage bonus."],["The Gatekeeper","Oren","Pip left his old shell in the pass. By dawn, the well keepers had a gate, two towers and a roof. They named the town First Light.","Choose a body at the forge. You can change it for free at any well."],["Mintwater","Nima","Cool water! Pip soaked us right through. Oren stood in the fountain, laughing like I’ve never heard him laugh.","Watch for buried fins. Divers surface near the city. Pulse to catch them early."],["The Reed Roads","Oren","These reed knots aren’t traps. I used to tie the same ones to keep a cradle level on a ship.","Wasp nurseries cover all angles. Fit another hive at any socket for free."],["Marble Orchard","Nima","The orchard is carved from marble, but in the hollow of every stone fruit there’s a seed. I’ve filled my pockets.","The big round nests split into two hatchlings. Keep a pulse ready."],["Lantern Ferry","Nima","A ferryman says the red-backed folk call themselves the Rill. He wanted to know why our cannons were pointed at the ferry.","Some Rill carry lights. The gold and green rescue signal marks a friendly boat."],["Hollow Crown","Oren","Found a piece of glass as tall as my workshop. Whatever passed through here cut it clean in half.","The second giant calls in sailwings. Watch its joints when it drops to half strength."],["The Glass Regent","Nima","We leave a town called Silverwake behind us. Its tallest tower has a mirror. On clear days, they can flash a message to First Light.","Your second molt opens another socket. Try aiming a lance opposite a mortar."],["The Amethyst Cut","Nima","Look at their tracks. They’re moving the same way we are. Even the ones that fought us doubled back toward the sea.","Sailwings weave. Wasps and the Black Reef graft can reach them."],["Falling Stars","Oren","We found a map in a broken saddle. They’ve marked the wells with little drawings of the same brass bells we heard.","A branch crown needs both paths. Reset the forge at a well to try a different build."],["Cobalt Vault","Nima","Oren taught me the mirror code. I sent a question to the Rill. Where are you going? A red wing flashed back. Home.","Save the rescue line for a signal outside the gold arc."],["A Choir of Dust","Oren","The red on those shells is paint. Beneath it the edges are scorched white. Something out there burns hotter than my furnace.","Fast packs can circle behind the city. Anchor mines reward a steady spin."],["Cinder Stair","Nima","I can see a red line from horizon to horizon. The largest of the Rill has turned to meet it. The others shelter at her feet.","Four joints guard the final giant. Direct hits on an exposed joint matter most."],["Mother of Embers","Nima","Those are cradles. They’re running from the salt fire, too. I sent every bell we have ringing the signal for safe passage.","The Rill have joined the caravan. Save them from the burning husks behind them."],["Whitewater Kiln","Oren","Third outpost’s called Open Door. We hung a blue flag and a red one on the same rope. Good strong wind for both.","A ready vent can block a salt gust even when the guns are cold."],["Ash on the Wind","Nima","The Rill sent a gift. Seven hundred and three little wooden nameplates, and a blank one for the door we haven’t built yet.","Ward drums and the Repair Garden can keep Pip walking through a long siege."],["The Last Beacon","Oren","We’ve taken the railings off the east balcony. Riveted them end to end, they make half a bridge. The Rill are building the other half.","A steady aim collects a signal even while the cable is cooling."],["Saltbreak","Nima","The last beacon went dark. A moment later, a thousand little lanterns came on. They’re showing Pip the way.","Fast comets strike once and break. Turn toward them or pulse before impact."],["The Burning Narrows","Oren","There’s only one way over. Pip has to be the bridge. I’ve rigged every winch on his back. Captain, bring them home.","Lead six of nine caravans across. Use Rescue or hold the gold sight on each signal."],["Bridge of Wings","Nima","For the first time in seven years, Pip folded his legs beneath him and slept. At dawn we hung the last nameplate on the gate. It said Everyone.","A new caravan is gathering. Your city and every graft go with you."]],L1={1:["Spring road","Full repair and slower approach","The swarm loses one step in six.","drop"],2:["Wind wells","Repair 60 shell and gain 20 heat capacity","The cool air lasts one crossing.","wing"],3:["Brass canyon","Extra brass every second kill","Enemies have 12% more base health.","coin"],4:["Sunward rush","15% stronger guns and 50% more bounty","Enemies gain one pace per step.","sun"]},no=[["Unmolted","Reach the first great well.","pip"],["Heavy Bastion","+60 shell, 20 barrier, 3 armor and 6° wider arcs. Turn 1° slower per tick.","shield"],["Spin Engine","Turn 3° faster per tick. Vent 1.5 seconds sooner. Pair with the Pinion branch.","gear"],["Living Swarm","Double garden growth, a free roaming wasp, stronger stings and faster hives.","leaf"]],Oc=["","Iron procession","Nursery trail","High winds","Siege spitters","Crowded road"],kw=["Tamarind","Windward","Golden","Hushed","Jade","Glass","Saffron","Echo","Orchid","Thousand","Copper","Salt","Ember","Indigo","Willow","Morning","Sleeping"],C1=["Bluffs","Reeds","Road","Crossing","Pass","Cairns","Beacon","Wells","Banks","Tide","Basin","Valley","Spire"];function Qn(s){return to[s.leg-1]?.[0]||kw[s.track]+" "+C1[(s.leg+s.biome*3+s.track)%C1.length]}function D1(s){return to[s.leg-1]||Bw(s)}var io=[null,["Brass cannon","cannon","A quick shot that jumps between close targets.",0],["Sap mortar","flask","Slow a cluster and prime it for a fire reaction.",40],["Mirror lance","ray","Pierce a narrow line of enemies with sunlight.",50],["Wasp hive","bee","Send a seeker after a threat in any direction.",72]];var N1=["","The Gatekeeper","The Glass Regent","Mother of Embers"],U1=[["Hold the line","Guns fire automatically inside their arcs. Tap a direction or use the turn controls. Keep the gold sight within 18° of a threat for 25% more damage while aiming manually."],["Stay cool","At full heat, guns jam for just under three seconds. Vent clears a jam and opens the wings for three seconds of heat-free fire. A pulse pushes back and stuns nearby threats."],["Read the sand","Red arrows warn of a salt gust. Hold the gold sight within 24° at impact, or open the wings, to earn 8 brass and 5 barrier. At a giant, attack the bright joints to collapse its guard."],["Parry a heavy blow","Spitters, cinders, comets and giants show a red ring. In the last second before impact, steer within 18° or vent in the last two-thirds of a second. A jade ring means you can reflect the strike and earn 4 brass."],["Bring them aboard","Press Rescue when a green SOS appears or aim the main sight there for two-thirds of a second. A heavy caravan needs your help even with Lantern Net on Standard and Peril."],["Grow the keep","Turn the gold sight toward loose brass to collect it before it sinks. The Brass Rake does it for you. Any mounted gun can be changed freely in the forge. The forge pauses time."],["Combine grafts","Coat the swarm with reactive sap, then set it alight for an explosion. Swing an anchor as the pinion charges, or let a wasp mark a giant for your cannons."],["Rest at wells","Finish a crossing for repairs and a choice of roads. The first three giants leave a shell outpost behind. Change bodies and rebuild all branches for a full refund at a well."],["Command at your pace","Hide the tab to suspend play. Foragers bring back brass for up to four hours. You can change pace, difficulty, contrast, subtitles and motion in Settings without losing progress."]],Rr=[null,["Still in the wind","Block 2 salt gusts","shield"],["Open doors","Rescue 3 crews","skiff"],["Dervish","Spin 20 quarter turns","gear"],["Strike the bell","Chain 8 defeats","burst"],["Catch and carry","Cast 2 rescue lines","rope"]],ks=["Day","Dusk","Midnight","Eclipse"],kc=["Cobalt sky","River jade","Fire poppy","Moon ivory"],P1=[["Oren","The first time we stopped here, I couldn’t get the old pump to draw water. Today there were two boys swinging from its handle."],["Nima","Pip still stops for every pomegranate tree. Now he holds out a leaf for the small ones to stand on."],["Oren","The Rill taught us a new lashing for the signal mirrors. Three turns against the wind. It held until morning."],["Nima","One of the little red backs carried my telescope up the tower. I didn’t even ask."],["Nima","At first we had a blue flag and a red one. One ripped in a gale. Look up. See the patch?"],["Oren","Beneath the ash we found a tiled floor. A house used to stand here. Another will."],["Nima","You can hear the bells of the old dry well from here. The Rill use them to teach the children to count."],["Oren","A gardener rode with us for just one well. I found a packet of seeds on the workbench."],["Nima","The youngest Rill call our city the Hat. Pip has earned the right to wear it at a jaunty angle."],["Oren","I showed a Rill smith how to make a cannon spring. She turned it into a music box."],["Nima","We waited for the wind to die. It didn’t, so we sailed a wagon instead."],["Oren","I stopped measuring how far we’ve marched. Now I count how many wells have a light in the window."],["Nima","Another picture from the school at First Light. Someone has drawn me even taller than Pip."]];function Bw(s){if(s.leg===9999)return[Qn(s),"Nima","Last page in the book, Captain. I saved it for a drawing of Pip. I still owe him a leg.","The logbook is full. Keep a copy of the journey in Saves."];let[e,t]=P1[(s.leg+s.seed)%P1.length];return s.watch&&s.stars===3&&s.watches[s.watch-1]===1?(e="Oren",t=["","Three lights, three bright mirrors. The glassmakers at First Light sent Pip a pot of river jade.","Silverwake’s gift is the color of a poppy. A spot of fire to wear proudly this time.","Open Door sent their finest white lacquer. On a moonless night we’ll be a little moon ourselves."][s.watch]):s.escort&&s.saved===s.flare?(e="Nima",t="Nine lighted cars, no gaps in the line. Even the last one made the crossing."):s.watch&&s.stars<3&&(e="Nima",t="We lost the light for a moment, but we made the well. Our outposts will try again on the next watch."),[Qn(s),e,t,"The next fork changes the landscape and the swarm."]}var Jt=s=>document.getElementById(s),F1=(s,e,t,n)=>Ce("spin:"+s,We(e)+'<span class="sr-only">'+t+"</span>"+Lc(n),"spin metal",'data-turn="'+s+'"'),Mm=(s,e,t,n)=>Ce("use:"+s,'<span class="skillname">'+t+'</span><span class="round">'+Tn(e)+'<i class="shade"></i><span class="count"></span></span>'+Lc(n),"ability",'id="skill'+s+'"'),O1=(s,e,t)=>Ce(s,We(e),"metal small-round",'id="hud-'+s+'" aria-label="'+t+'"'),zw=s=>{let e=s>=1e6?1e6:1e3;return Math.floor(s*10/e)/10+(s>=1e6?"M":"K")},Wd=class{constructor(e){this.app=e,Jt("hud").innerHTML=`
      <div class="vignette"></div>
      <div id="vitals" class="hud-plate">
        <button data-do="pip" aria-label="Greet Pip" class="avatar">${Tn("pip")}</button>
        <div class="meters">
          <div class="meter-label"><span>Shell</span><strong id="health"></strong><span id="barrier"></span></div>
          <div class="meter"><i id="hp"></i></div>
          <div class="meter-label heat-line">${We("flame")}<em id="heatlabel">Heat</em><div class="meter heat"><i id="heat"></i></div><strong id="temp"></strong></div>
        </div>
      </div>
      <button id="stage" data-do="chart" aria-labelledby="land wave route-action">
        <span id="land"></span>
        <span class="stage-wave"><span id="wave"></span><span id="beads"></span></span>
        <span id="route-action" hidden>View the route map</span>
      </button>
      <div id="top-tools">
        <button class="hud-plate" id="wallet" data-do="forge">${Tn("coin")}<span id="brass">0</span><span class="sr-only">brass · Open the forge</span></button>
        ${O1("mute","sound","Mute audio")}
        ${O1("pause","pause","Pause and settings")}
      </div>
      <div id="threat" class="battle-notice" hidden></div>
      <div id="announce" hidden></div>
      <div id="goals" class="hud-plate"><span class="guide-face">${as()}</span><div><small id="guide-name">Nima · Scout</small><span id="goal"></span></div></div>
      <div id="actionbar">
        ${F1(-1,"ccw","Turn counterclockwise","A")}
        ${Mm(2,"wing","Vent","V")}
        ${Mm(3,"burst","Pulse","Space")}
        ${Mm(4,"rope","Rescue","R")}
        ${F1(1,"cw","Turn clockwise","D")}
      </div>
      <div id="orders">
        <div class="quick">
        ${Ce("helm",We("target")+'<span id="pilot">Helm</span>'+Lc("H"),"quick-btn",'id="helm-btn" hidden')}
        ${Ce("speed",'<span id="pace">1×</span><span id="speed-action" hidden>Change game speed</span>',"quick-btn",'id="rate" aria-labelledby="pace speed-action"')}
        </div>
        ${Ce("forge",Tn("forge")+'<span>Forge<small id="craftable"></small></span>'+Lc("F"),"bronze",'id="forge"')}
      </div>
      ${Ce("start",We("play")+"<span>Begin crossing</span>","bronze",'id="begin"')}
      <div id="start-tip">Tap a swarm to aim · Cannons fire on their own</div>
      <span id="autosave" aria-live="off" hidden></span>
    `,this.changed=new Map,this.refresh();let t=[...document.querySelectorAll("#hud button, #vitals, #threat, #goals, #voice, #hud")];this.observer=new ResizeObserver(()=>{e.scene.occupied=t.filter(n=>n.id!=="hud"&&n.getClientRects().length).map(n=>n.getBoundingClientRect())}),t.forEach(n=>this.observer.observe(n))}mark(e,t,n=!1){this.changed.get(e)!==t&&(this.changed.set(e,t),Jt(e)[n?"innerHTML":"textContent"]=t)}caption(e){let t=Jt("voice");if(!e){t.hidden=!0,Jt("app").classList.remove("speaking");return}let n=e.person==="nima"?"Nima":"Oren";t.innerHTML=as(n)+"<div><small>"+n+" · "+(n==="Nima"?"Scout":"Engineer")+"</small><p>"+e.text+"</p></div>",t.hidden=!1,Jt("app").classList.add("speaking")}refresh(){let{g:e,o:t,started:n}=this.app,i=e.w;this.mark("land","<b>"+Vi(i.leg)+"</b> "+Qn(i),!0),this.mark("beads",Array.from({length:i.waves},(f,p)=>'<i class="'+(p<i.wave?"on":"")+'"></i>').join(""),!0),this.mark("wave",i.escort?"Escorted "+i.saved+" / "+(i.saved>=i.need?i.flare:i.need):"Wave "+i.wave+" / "+i.waves),this.mark("health",i.hp+" / "+e.stat(0)),this.mark("barrier",i.shield?"+"+i.shield:""),Jt("hp").style.width=i.hp/e.stat(0)*100+"%",Jt("vitals").classList.toggle("low",i.hp<e.stat(0)*.26);let r=Math.round(i.heat/e.stat(1)*100);if(this.mark("heatlabel",i.jam?"Jam":i.wings?"Cool":"Heat"),this.mark("temp",i.jam?(i.jam/30).toFixed(1)+"s":r+"%"),Jt("heat").style.width=r+"%",Jt("vitals").classList.toggle("hot",r>77||!!i.jam),this.lastBrass!==i.brass){this.lastBrass=i.brass;let f=i.brass.toLocaleString("en-US");this.mark("brass",i.brass<1e3?f:"<span>"+f+'</span><span class="compact">'+zw(i.brass)+'<i class="sr-only"> ('+f+")</i></span>",!0)}this.mark("pace",t.speed+"×"),this.mark("hud-mute",We(t.mute?"mute":"sound"),!0),Jt("hud-mute").ariaLabel=t.mute?"Enable audio":"Mute audio";let a=i.signals.some(f=>f.kind>1);for(let[f,p,g]of[[2,i.vent,5],[3,i.pulse,6],[4,i.recall,7]]){let m=Jt("skill"+f),x=f===4&&!a;m.classList.toggle("waiting",x),m.classList.toggle("cooling",p>0),m.classList.toggle("urgent",!p&&(f===4&&a||f===2&&(i.jam||r>=78)));let v=p>0?Math.ceil(p/30)+"":"";m.style.setProperty("--cd",p/e.stat(g)*100+"%"),m.querySelector(".count").textContent!==v&&(m.querySelector(".count").textContent=v,m.ariaDescription=v?"Ready in "+v+(v==="1"?" second":" seconds"):""),m.setAttribute("aria-disabled",x||p>0?"true":"false")}Jt("helm-btn").hidden=!i.tech[10],Jt("helm-btn").classList.toggle("selected",!!i.pilot),this.mark("pilot",i.pilot?"Auto aim":"Manual");let o=i.leg+"|"+i.phase+"|"+i.brass+"|"+i.spent;if(o!==this.stamp){this.stamp=o;let f=0,p=1/0;for(let g=0;g<99;g++){let m=e.status(g);m||f++,(m===4||m===0)&&(p=Math.min(p,e.price(g)))}Jt("forge").classList.toggle("ready",f>0),this.mark("craftable",f>0?f+" ready":p<1/0?"Next at "+p:"Grafts"),this.ready=f}let l=Jt("threat"),c="",h="";if(i.warning){let f=i.wings||Math.abs((i.gust-i.bearing+540)%360-180)<=e.stat(14);h=f?"safe":"danger",c=f?"Gust covered · Hold "+Math.ceil(i.warning/30)+"s":"Face the arrows or vent · "+Math.ceil(i.warning/30)+"s"}else if(i.chase)h=e.stat(46)?"safe":"star",c="Track the star · "+Math.floor(i.lit*100/e.stat(30))+"% · "+Math.ceil(i.chase/30)+"s";else if(i.boss&&!i.boss_done){let f=i.units[i.boss-1];h="boss",c=N1[i.boss_type]+" · "+(i.guard?i.guard+(i.guard===1?" joint":" joints"):Math.ceil(f.hp/f.life*100)+"%")}else i.escort?(c=i.saved>=i.need?"Crossing secured · Keep rescuing":"Guide "+i.need+" caravans · "+i.missed+" missed",h="safe"):i.jam?(c="Guns hot · Vent to clear",h="danger"):a&&!i.recall&&(c="Signal spotted · Rescue now");l.hidden=!c,l.className="battle-notice "+h,this.mark("threat",c),Jt("begin").hidden=n,Jt("start-tip").hidden=n,Jt("app").classList.toggle("ready-state",!n);let u="",d="Nima · Scout";n?i.chase?u="Keep turning toward the moving star. Use the gold sight.":i.escort?u=i.saved>=i.need?"Six are safe! Bring the others in and clear the bridge.":"Rescue or aim at the green SOS. Bring six caravans across.":i.boss&&!i.boss_done?u=i.guard?"Target the joints first. They’re shielding the giant.":"The guard is down. Aim at the giant!":i.warning?u="Face the red arrows at impact or shield us with a vent.":i.leg===1&&!i.tech[0]?u=i.brass>=24?"Open the forge to add a second cannon.":i.tick<315?"Tap a swarm or hold the arrows. Stay inside the gold arc.":"We need "+(24-i.brass)+" more brass for a second cannon.":!i.tech[10]&&i.leg===1?u="Finish this crossing to unlock automatic aim.":i.tech[10]?a?u="Cast a line or hold the gold sight on the green signal.":i.leg>=5&&i.parries<2&&i.units.some(f=>f.kind===4)?u="Red ring? Aim at the spitter just before it fires for a parry.":i.heat>e.stat(1)*.8?u="Open the wings to cool the guns.":i.tech[11]===0?u="Turn toward loose brass, or fit a Brass Rake.":i.leg<=18?(d="Next molt",u="Reach crossing "+Math.min(18,6*(i.molts+1))+" and break the giant’s guard."):i.leg<24?u="The Rill are with us. Get them to the coast.":i.contract?(d="Charter · "+Rr[i.contract][0],u=i.work===e.stat(26)?"Pennant secured · +"+e.stat(27)+" brass at the well":Rr[i.contract][1]+" · "+i.work+" / "+e.stat(26)):(d="Caravan",u="Bring the convoy to the next well."):u="Find Clockwork Helm in the forge for automatic aim.":u="Turn the gold sight toward the swarm. I’ll call the shots.",Jt("goals").hidden=!t.hints&&n,Jt("app").classList.toggle("star-run",i.chase>0),this.mark("guide-name",d),this.mark("goal",u)}};var Gw={A:"LB",D:"RB",V:"X",Space:"A",R:"Y",F:"B",H:"R3"},k1={Escape:"pause",KeyP:"pause",KeyV:"use:2",Space:"use:3",KeyR:"use:4",KeyF:"forge",KeyH:"helm",KeyM:"mute",KeyG:"chart",Enter:"start"},Sm=["KeyA","ArrowLeft"],B1=["KeyD","ArrowRight"],Hi=s=>document.getElementById(s),z1=s=>[...s.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]")].filter(e=>e.getClientRects().length&&!e.inert),wm=s=>s?.matches("input[type=text],textarea");function G1(s){let e=s.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2]}function Tm(s){s&&(s.focus({preventScroll:!0}),s.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"}))}var Xd=class{constructor(e){this.app=e,this.held=new Set,this.pointing=null,this.spin=0,this.padTurn=0,this.scrollTimer=0,this.gamepad=null,this.prev=[],this.repeat=[],this.padAt=0;let t=Hi("app");this.device(matchMedia("(pointer:coarse)").matches?"touch":"keys"),t.addEventListener("pointerdown",n=>{n.button===0&&(this.device(n.pointerType==="touch"?"touch":"keys"),e.sound.unlock(),this.down(n))}),t.addEventListener("pointermove",n=>{n.pointerId===this.pointing&&this.aim(n)}),t.addEventListener("pointerup",n=>this.release(n)),t.addEventListener("pointercancel",n=>this.release(n)),t.addEventListener("contextmenu",n=>{wm(n.target)||n.preventDefault()}),t.addEventListener("click",n=>{let i=n.target.closest("button[data-do]");i&&!(i.dataset.turn&&n.detail)&&e.do(i.dataset.do),i&&n.detail&&!e.modal&&document.activeElement===i&&i.blur()}),t.addEventListener("input",n=>{let i=n.target.dataset.volume;i&&(n.target.nextElementSibling.value=n.target.value,e.o[i]=+n.target.value,e.commitOptions())}),window.addEventListener("keydown",n=>this.keys(n)),window.addEventListener("keyup",n=>this.held.delete(n.code)),window.addEventListener("blur",()=>this.reset()),window.addEventListener("gamepadconnected",({gamepad:n})=>{n.mapping==="standard"&&this.connect(n)}),window.addEventListener("gamepaddisconnected",({gamepad:n})=>this.disconnect(n.index))}device(e){this.source!==e&&(this.source=e,Hi("app").classList.toggle("touch",e==="touch"),Hi("app").classList.toggle("pad",e==="pad"),this.prompts())}prompts(){let e=this.source==="pad";for(let n of document.querySelectorAll("kbd[data-code]"))n.textContent=e&&Gw[n.dataset.code]||n.dataset.code;let t=Hi("start-tip");t.textContent=e?"A to begin · Left stick to aim · LB / RB to turn":"Tap a swarm to aim · Cannons fire on their own",Hi("begin").querySelector("span").textContent=e?"A · Begin crossing":"Begin crossing",Hi("hud-pause").ariaLabel=e?"Start · Pause and settings":"Pause and settings"}reset(){this.held.clear(),this.pointing=null,this.pressed=null,this.spin=0,this.padTurn=0}get turn(){return this.padTurn||this.spin||Number(B1.some(e=>this.held.has(e)))-Number(Sm.some(e=>this.held.has(e)))}down(e){let t=this.app;if(!t.modal)if(e.target===t.scene.canvas)this.pointing=e.pointerId,e.target.setPointerCapture(e.pointerId),this.aim(e);else{let n=e.target.closest("[data-turn]");n&&(this.pressed=e.pointerId,n.setPointerCapture(e.pointerId),this.spin=Number(n.dataset.turn),t.do("spin:"+this.spin))}}release(e){e.pointerId===this.pressed&&(this.spin=0,this.pressed=null),e.pointerId===this.pointing&&(this.pointing=null)}aim(e){let t=this.app,{scene:n,g:{w:i}}=t;if(t.modal)return;let r=e.clientX,a=e.clientY;if(t.started||t.start(),Math.hypot(r-n.cx,a-n.cy)<24)return;let o=n.angle(r,a),l=36;if(i.chase){let[c,h]=Ka(n,i.beacon);if(Math.hypot(r-c,a-h)<(t.o.aimAssist?58:32)){t.aim(i.beacon);return}}if(i.warning){let[c,h]=Ja(n,i.gust,Bn(706));if(Math.hypot(r-c,a-h)<(t.o.aimAssist?49:24)){t.aim(i.gust);return}}for(let c of[i.units,i.signals])for(let h of c){if(!h.kind)continue;let u=h.a*Math.PI/180,d=c===i.signals;if(d&&h.kind>1){let[x,v]=Ld(n,h);if(Math.hypot(r-x,a-v)<Math.max(24,31*n.ratio+4)){t.aim(h.a);return}}let f=r-(n.cx+Math.sin(u)*Bn(h.r)*n.ratio),p=a-(n.cy-Math.cos(u)*Bn(h.r)*n.sin*n.stretch*n.ratio),g=Math.hypot(f,p+(d?76:Nc(h.kind,n.time,h.serial))*n.ratio*n.cos),m=(d?40:30)+(t.o.aimAssist?38:0);g<m&&g<m*l/36&&(l=g*36/m,o=h.a)}t.aim(o)}keys(e){let t=this.app,n=e.code;if(!(e.metaKey||e.altKey||e.ctrlKey)&&(this.device("keys"),t.sound.unlock(),!(wm(e.target)&&!["Escape","Tab","Enter"].includes(n)))){if(t.lens.active){if(n==="KeyC"||t.lens.clean&&n!=="Escape"){e.preventDefault(),e.repeat||t.lens.hide(!t.lens.clean);return}let i={KeyW:"rise",KeyA:"left",KeyS:"lower",KeyD:"right",Minus:"far",Equal:"near"}[n];if(i){e.preventDefault(),t.lens.command(i);return}}if(n==="Tab"&&t.modal){e.preventDefault(),this.advance(e.shiftKey?-1:1);return}if(t.modal){n==="Escape"||n==="KeyP"||n==="KeyF"&&t.modal==="forge"?(e.preventDefault(),e.repeat||t.do("back")):n==="Enter"&&wm(e.target)?(e.preventDefault(),e.repeat||t.do("new")):n.startsWith("Arrow")&&!e.target.matches("input[type=range]")?(e.preventDefault(),this.move(n.slice(5))):n==="KeyF"&&["camp","pause","resume","failed"].includes(t.modal)&&!e.repeat?t.do("forge"):(n==="Space"||n==="Enter")&&e.repeat&&e.preventDefault();return}if(n!=="Tab"){if(e.target.matches("button,a")&&e.target.matches(":focus-visible")&&(n==="Enter"||n==="Space")){e.repeat&&e.preventDefault();return}Sm.includes(n)||B1.includes(n)?(e.preventDefault(),e.repeat||(this.held.add(n),t.do("spin:"+(Sm.includes(n)?-1:1)))):k1[n]&&(e.preventDefault(),e.repeat||t.do(k1[n]))}}}advance(e){let t=z1(Hi("veil")),n=t.indexOf(document.activeElement);t.length&&Tm(t[n<0?e<0?t.length-1:0:(n+e+t.length)%t.length])}move(e){let t=document.activeElement;if(t.matches("input[type=range]")&&(e==="Left"||e==="Right")){t.value=+t.value+(e==="Left"?-5:5),t.dispatchEvent(new Event("input",{bubbles:!0}));return}let n=z1(Hi("veil"));if(!n.includes(t)){Tm(n[0]);return}let[i,r]=G1(t),a=e==="Left"||e==="Right",o=e==="Left"||e==="Up"?-1:1,l,c=1/0;for(let h of n){if(h===t)continue;let[u,d]=G1(h),f=(a?u-i:d-r)*o,p=Math.abs(a?r-d:i-u);if(f<5)continue;let g=f+p*1.85+p*p/Math.max(12,f)*.38;g<c&&(c=g,l=h)}l?Tm(l):this.advance(o)}hint(e){let t=Hi("controller");t.textContent=e,t.hidden=!1,clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>t.hidden=!0,4100)}connect(e){this.gamepad=e.index,this.hint("Controller · A confirm · B back · D-pad navigate"),this.device("pad"),this.prev=[],this.repeat=[]}disconnect(e){if(this.gamepad!==e)return;let t=this.source==="pad";this.gamepad=null,this.prev=[],this.repeat=[],this.padTurn=0,t&&(this.device("keys"),this.app.pause(),this.hint("Controller disconnected · Use keys, touch or reconnect"))}poll(e){if(document.hidden||!navigator.getGamepads||this.gamepad===null&&e<this.padAt)return;this.padAt=e+350;let t;try{t=navigator.getGamepads()}catch{return}if(this.gamepad===null){let d=[...t].find(f=>f?.connected&&f.mapping==="standard");if(!d)return;this.connect(d)}let n=t[this.gamepad];if(!n?.connected){this.disconnect(this.gamepad);return}let i=this.app,{axes:r,buttons:a}=n,o=r[0]||0,l=r[1]||0,c=a.map(d=>d?.pressed||d?.value>.57);i.modal&&(c[12]||(c[12]=l<-.62),c[13]||(c[13]=l>.62),c[14]||(c[14]=o<-.62),c[15]||(c[15]=o>.62));let h=d=>c[d]&&!this.prev[d],u=Math.hypot(o,l)>.39;if((u||c.some((d,f)=>h(f)))&&(this.device("pad"),i.sound.unlock()),this.padTurn=0,i.lens.active&&(h(2)||i.lens.clean&&(c.some((d,f)=>h(f))||u)))h(1)||h(9)?i.do("back"):i.lens.hide(!i.lens.clean);else if(h(9))i.modal?i.do("back"):i.do("pause");else if(i.modal){if(h(1))i.do("back");else if(h(0))Hi("veil").contains(document.activeElement)&&document.activeElement.matches("button,a")?document.activeElement.click():this.advance(1);else for(let d of[12,13,14,15,4,5])if(c[d]&&(h(d)||e>this.repeat[d])){d<6?this.advance(d===4?-1:1):this.move(["Up","Down","Left","Right"][d-12]),this.repeat[d]=e+(h(d)?380:145);break}}else if(h(1))i.do("forge");else if(h(8))i.do("chart");else if(!i.started&&h(0))i.do("start");else{this.padTurn=+!!(c[5]||c[15])-+!!(c[4]||c[14]),this.padTurn&&!i.started&&i.start(),u&&!this.padTurn&&i.aim(Math.round(Math.atan2(o,-l)*180/Math.PI+360)%360);for(let[d,f]of[[0,"use:3"],[2,"use:2"],[3,"use:4"],[11,"helm"]])h(d)&&i.do(f)}this.prev=c}};var Vw=["#396ce9","#21d39b","#ff4b2e","#ede3ff"];function V1(s){let e="Follow three stars to earn new lacquer";return s.vigil?e=ks[s.vigil]+" on next road":s.watch&&(e=ks[s.watch]+" · "+s.stars+"/3 stars"+(s.stars===3&&s.watches[s.watch-1]===1?" · New lacquer!":"")),Ce("watch",We("star")+"<span>Star Watch<small>"+e+"</small></span>"+We("go"),"watch-link"+(s.vigil?" active-watch":""))}function H1(s,e){let t=s.w,n=s.stat(29),i=t.vigil,r=Math.min(3,n+1),a=ks.map((c,h)=>{let u=h>n+1;return Ce("vigil:"+h,(u?We("lock"):"")+c,i===h?"selected":"",(u?'disabled aria-label="'+c+" · Complete "+ks[h-1]+' to unlock"':'aria-pressed="'+(i===h)+'"')+(i===h?" data-first":""))}).join(""),o=kc.map((c,h)=>{let u=h>n?" · Preview, locked":h===t.lacquer?" · Equipped":" · Apply";return Ce("dye:"+h,'<i style="--stain:'+Vw[h]+'">'+(h>n?We("lock"):h===t.lacquer?We("check"):"")+"</i>",h===e?"selected":"",'aria-label="'+c+u+'" aria-pressed="'+(e===h)+'"')}).join(""),l=i||r;return`<div class="watch-layout"><div class="watch-steps">
    <small>Choose the next crossing</small>
    <div class="switcher watches">${a}</div>
    <div class="watch-risk">
      ${i?`<strong>${ks[i]} · Win ${kc[i]}</strong>
      <p>+${i} enemy pace per step. Strikes hit ${s.stat(33+i)}% harder. A lost star calls down a ${s.stat(42+i)}-point strike.</p>`:"<strong>Day · Normal passage</strong><p>Choose a night watch above to guide the mirrors of your three outposts. Clear all three stars to earn a new shell color.</p>"}
    </div>
    <div class="starlight"><b>${We("star")} ${ks[l]} · ${s.stat(36+l)}° per second</b>
      <p>Each wave, follow the moving star with the gold sight. Steer by hand for ${(s.stat(39+l)/30).toFixed(1)} seconds in total before its eight seconds run out.</p>
      <p>Each catch strips armor, calls down mirror fire and gives 20 barrier and ${s.stat(42+l)} brass. Finish with three stars to win.</p>
    </div>
  </div>
  <div class="lacquer">
    <canvas width="550" height="550" id="portrait" aria-label="Pip in ${kc[e]}"></canvas>
    <h3>${kc[e]}</h3>
    <div class="swatches">${o}</div>
    <span>${e>n?"Preview · Win "+ks[e]+" to wear":e?"Equipped · "+t.watches[e-1]+(t.watches[e-1]===1?" watch won":" watches won"):"Equipped · Original lacquer"}</span>
  </div></div>`}var Hw=[["Shell"],["Capacity"],["Sockets"],["Turn",s=>s*30+"°/s"],["Half arc",s=>s+"°"],["Vent",Bc],["Pulse delay",Bc],["Rescue",Bc],["Cannon"],["Pulse damage"],null,["Brass/min"],["Ricochets"],["Reload",Bc],null,["Mine"],["Lance"],["Mortar"],["Sting"],["Barrier"],["Armor"],["Cooling",s=>s+"/s"],["Reaction"],["SOS time",Bc]];function Bc(s){return+(s/30).toFixed(2)+"s"}function W1(s,e){let t=[];for(let[n,i]of Hw.entries()){if(!i)continue;let r=s.stat(n),a=s.preview(e,n),o=i[1]||String;r!==a&&t.push(`<span>${i[0]} <s>${o(r)}</s> ${We("go")} <b>${o(a)}</b></span>`)}return t.length?' <div class="compare">'+t.slice(0,2).join("")+"</div>":""}function Am(s,e){if(s.status(e)===1)return We("check")+(e>=90?"Trained to the limit":"Fitted");let n=[],i=s.parent(e);return s.stat(10)<s.gate(e)&&n.push("Clear crossing "+s.gate(e)),i>=0&&!s.w.tech[i]&&n.push(vn[i].name),e<90&&e%10===9&&!s.w.tech[e-1]&&n.push(vn[e-1].name),n.length?We("lock")+n.join(" + "):s.status(e)===4?s.price(e)-s.w.brass+" more brass needed":"Ready to fit"}var X1=(s,e)=>[0,4].includes(s.status(e)),qd=s=>vn[s].branch,zc=s=>s.tech.subarray(0,90).reduce((e,t)=>e+t,0),q1=s=>s.tech.subarray(90).reduce((e,t)=>e+t,0),$d=class{constructor(e){this.g=e,this.reset()}reset(){this.tab=0,this.node=0,this.slot=0,this.type=null,this.focus=null,this.receipt=-1}picks(){let e=this.g,t=e.w,n=[0,10,11,12,14,20,70,40,50,60,72,80,82,2,1,4,41,54,74,30,32,21,22,24,13,15,18,16,...[[21,23,24,25,27,28,29,6],[32,34,36,57,65,37,39,69],[71,74,76,73,75,77,78,79]][(t.aspect||1)-1],...vn.map(a=>a.id)],i=Array.from(new Set(n)).filter(a=>X1(e,a)),r=[];for(let a of[0,1,2,3])for(let o of i){if(r.length===3)break;r.includes(o)||a<2&&e.status(o)!==0||a%2===0&&r.some(l=>qd(l)===qd(o))||r.push(o)}if(r.length<3)for(let a of n){if(r.length===3)break;!r.includes(a)&&e.status(a)===2&&r.push(a)}return r}inspect(e){this.tab=1,this.node=e}branch(e){let t=e*10,n=Array.from({length:10},(i,r)=>r+t);n.push(90+e),this.inspect(n.find(i=>this.g.status(i)===0)??n.find(i=>X1(this.g,i))??n.find(i=>this.g.status(i)!==1)??t+9)}get preview(){return this.tab===2&&this.type?{slot:this.slot,kind:this.type}:null}buyButton(e,t=!1){let n=this.g,i=n.status(e),r=i===0;if(i===1)return' <div class="fitted">'+Am(n,e)+"</div>";let a=os(n.price(e)),o=!t&&r&&e>=90&&n.training(e),l=o&&o.count>1?Ce("bulk:"+e,"+"+o.count+" "+os(o.cost)+'<span class="sr-only"> brass · Train '+o.count+" ranks of "+vn[e].name+"</span>","dark-btn purchase"):"";return Ce("buy:"+e,(r?e<90?"Fit":"Train":We("lock"))+a+'<span class="sr-only"> brass · '+vn[e].name+"</span>",r?"bronze purchase":"subtle purchase",r?"":"disabled")+l+(r||t&&i>1&&i!==4?"":'<small class="cost-note">'+Am(n,e)+"</small>")}suggest(){let e=this.g,t=e.w,i=this.picks().map(a=>{let{name:o,description:l,icon:c}=vn[a],h=e.status(a);return`<div class="suggestion ${h?"":"possible"}">
        ${Ce("node:"+a,Tr(a)+"<span><small>"+Hc[qd(a)].name+(a>=90?" · Rank "+(1+t.tech[a]):"")+"</small><strong>"+o+We("next")+"</strong></span>","suggest-label")}
        <div class="description"><p>${l}</p>${W1(e,a)}${h===2?"<small>"+Am(e,a)+"</small>":""}</div>
        <div class="quote">${this.buyButton(a,!0)}</div>
      </div>`}).join(""),r=t.tech[10]===0?t.leg===1&&!t.phase?"Clear the first crossing for automatic aim.":"Fit the Clockwork Helm and I’ll take the wheel.":t.tech[11]===0?"The Brass Rake gathers loose salvage while you steer.":t.molts>0&&t.phase===1?"Here at the well, you can try a new body or get all your brass back.":t.tech[40]&&t.tech[50]?"Heat that sap with Hot Glass for a beautiful blast.":"Choose any branch to see what we can build together.";return`<div class="suggest-intro">${as("Oren")}<div><small>Oren’s picks</small><p>${r}</p></div></div>
      <div class="suggestions">${i||'<div class="empty">Every graft has taken root. Every crew is fully trained.</div>'}</div>
      <div class="tally"><span>${zc(t)} / 90 grafts · ${q1(t)} training ranks</span>${Ce("tab:1","All branches "+We("next"),"text-btn")}</div>`}tree(){let e=this.g,t=e.w,n=this.node,i=qd(n),r=Hc.map((g,m)=>{let x=0,v=0;for(let y=0;y<10;y++){let b=m*10+y;x+=t.tech[b],e.status(b)||v++}return Ce("branch:"+m,`${Tn(g.icon)}<span>${g.name}</span><em>${x}/10</em>${v?"<b></b>":""}`,"branch "+(m===i?"chosen":""),'aria-pressed="'+(i===m)+'"')}).join(""),a=[[0,1],[1,0],[1,2],[2,0],[2,2],[3,0],[3,2],[4,0],[4,2],[5,1]],o=[],l=a.map(([g,m],x)=>{let v=i*10+x;if(x){let S=x===1?[0]:x===9?[7,8]:[x-2];for(let _ of S){let[w,I]=a[_];o.push(`<path class="${t.tech[v]?"filled":t.tech[i*10+_]?"edge":""}" d="M${w*20} ${I*14} L${g*20} ${m*14}"/>`)}}let y=!!t.tech[v],b=e.status(v),E='aria-pressed="'+(v===n)+'" aria-label="'+vn[v].name+(y?", fitted":b?", "+e.price(v)+" brass":", ready")+'" title="'+vn[v].name+'" style="grid-column:'+(g+1)+";grid-row:"+(m+1)+'"';return Ce("node:"+v,Tr(v)+"<em>"+(y?We("check"):b===0?We("plus"):b===4?e.price(v):We("lock"))+"</em>","bud "+(y?"grown":b===0?"possible":b===4?"later":"locked")+(v===n?" inspected":""),E)}).join(""),c=90+i,h=Hc[i],{name:u,description:d,icon:f}=vn[n],p=`<section class="details">
      <div class="details-top"><span class="big-relic">${Tr(n)}</span><div>
        <small>${n>=90?"Training · Rank "+t.tech[n]+" / 30":h.name+(n%10===9?" · Crown":" · Graft "+(1+n%10))}</small>
        <h3>${u}</h3></div></div>
      <div class="details-text"><p>${d}</p>${W1(e,n)}</div>
      <div class="quote">${this.buyButton(n)}</div>
    </section>`;return`<div class="branch-view"><nav aria-label="Branches">${r}</nav>
      <div class="cultivate">
        <div class="branch-title"><h3>${h.name}</h3><span>${h.label}</span></div>
        <div class="tree">
          <svg class="connections" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">${o.join("")}</svg>${l}
        </div>
        ${Ce("node:"+c,Tr(c)+"<span>Train · "+vn[c].name+"</span><em>"+t.tech[c]+" / 30</em>","train "+(n===c?"chosen":""),'aria-pressed="'+(c===n)+'"')}
        ${p}
      </div>
    </div>`}sockets(){let e=this.g,t=e.w,n=e.stat(2),i=this.slot=Math.min(n-1,this.slot),r=t.guns[i].kind,a=this.type||r,o=io[a],l=a!==1&&!t.tech[o[3]],c=[0,180,90,270,45,225,135,315],h=c.map((d,f)=>{let p=io[t.guns[f].kind],g=`style="--deg:${d}deg" `;return f>=n?'<span class="peg" '+g+">"+We("lock")+"</span>":Ce("peg:"+f,(p[3]?Tr(p[3]):Tn(p[1]))+"<em>"+(f+1)+"</em>","peg "+(f===i?"equipped":""),g+'aria-pressed="'+(i===f)+'" aria-label="Socket '+(f+1)+" · "+p[0]+'"')}).join(""),u=io.slice(1).map(([d,f,p,g],m)=>{let x=m+1;return Ce("weapon:"+x,(g?Tr(g):Tn(f))+d+(x===r?We("check"):g&&!t.tech[g]?We("lock"):""),"fixture "+(x===a?"chosen":""),'aria-pressed="'+(a===x)+'"')}).join("");return`<div class="refit">
      <div class="layout">
        <small>${n} / 8 sockets · gold sight at top</small>
        <div class="orbit"><canvas width="480" height="480" id="portrait" aria-label="Preview of Pip and the selected weapon"></canvas>${h}</div>
        <small>${e.stat(4)*2}° cannon arc · ${e.stat(3)*30}° per second</small>
      </div>
      <div class="refit-info">
        <h3>Socket ${i+1} <em>${c[i]}°</em></h3>
        <p>Select a socket, then a weapon. Refits are free.</p>
        <div class="fixture-list">${u}</div>
        <p class="preview-text">${o[2]}</p>
        ${l?Ce("node:"+o[3],"Find "+vn[o[3]].name+We("next"),"dark-btn"):a===r?'<div class="fitted">'+We("check")+" Equipped</div>":Ce("mount","Fit "+o[0],"bronze")}
      </div>
    </div>`}body(){let e=this.g.w,t=e.phase===1&&e.molts>0;return`<div class="bodies">
      <p>${e.molts?t?"Choose a body for the road ahead. Change it at any well.":"Change your body for free at any well.":"Defeat the first giant on crossing 6 to molt and choose a body."}</p>
      <div class="body-list">${no.slice(1).map(([n,i,r],a)=>{let o=a+1;return Ce("aspect:"+o,Tn(r)+"<span><strong>"+n+"</strong>"+i+"</span>"+(o===e.aspect?We("check"):t?We("next"):We("lock")),"mutation "+(e.aspect===o?"chosen":""),'aria-pressed="'+(e.aspect===o)+'"'+(t?"":" disabled"))}).join("")}</div>
      <div class="rebuild"><span>${zc(e)} / 90 grafts · ${q1(e)} ranks<br>${e.phase===1?"Refund all grafts and training.":"Rebuild for a full refund at a well."}</span>
      ${Ce("refund",We("reset")+" Rebuild "+os(e.spent),"dark-btn",e.phase!==1||!e.spent?"disabled":"")}</div>
    </div>`}html(){return`<nav class="tabs" aria-label="Forge sections">${["Picks","Branches","Sockets","Body"].map((t,n)=>Ce("tab:"+n,t,"tab "+(this.tab===n?"active":""),'aria-pressed="'+(this.tab===n)+'"')).join("")}</nav>
      <div class="forge-content">${[this.suggest,this.tree,this.sockets,this.body][this.tab].call(this)}</div>`}};var $1=s=>new Date(s).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}),j1=["Standard","Gentle","Peril"],Ww=["First Light","Silverwake","Open Door"],Xw=s=>s.leg<=24?"Act "+["I","II","III","IV"][s.biome]+" · "+I1[s.biome]:"Caravan "+(s.leg-24)+" · "+Oc[s.variant],Q1=(s,e="")=>'<div class="totals '+e+'">'+s.map(([t,n])=>"<span><b>"+n.toLocaleString("en-US")+"</b><small>"+t+"</small></span>").join("")+"</div>",Y1=s=>Q1([["Brass earned",s.income],["Rescues",s.saved],["Defeated",s.run_kills]]),Em=s=>Q1([["Rescued",s.rescues],["Shots",s.shots],["Best chain",s.best],["Grafts",zc(s)]]),Vn=(s,e,t,n="")=>Ce(s,We(e)+t,"dark-btn "+n),Yd=(s,e,t="")=>`<div class="storybeat">${as(s)}
  <div><small>${s} · ${t||(s==="Nima"?"Scout":"Engineer")}</small><p>“${e}”</p></div></div>`,cs=s=>'<div class="separator"><i></i><small>'+s+"</small><i></i></div>",qw=s=>s.phase===1?"Back to the well":s.phase===3?"Back to the rain":s.phase===2?"Recovery":"Resume",Z1=[.5,1,1.5,2],Rm=(s,e,t,n=e.map((i,r)=>r))=>'<div class="switcher">'+e.map((i,r)=>Ce(s+":"+n[r],i,n[r]===t?"selected":"",'aria-pressed="'+(n[r]===t)+'"')).join("")+"</div>";function Cm(s,e=!1,t=0){let n=[[91,295],[135,332],[195,360],[260,319],[235,229],[281,189],[352,185],[368,238],[322,298],[356,355],[427,369],[471,279],[535,252],[500,183],[535,126],[628,107],[681,179],[617,248],[623,326],[697,350],[761,303],[794,234],[861,198],[921,240]],i=Math.min(24,s.leg-1+ +(s.phase===1||s.phase===3)),r=Math.min(s.leg,24)-1,a=`<svg class="trail" aria-hidden="true" viewBox="0 0 1000 500">
    <polyline points="${n.join(" ")}"/><polyline class="done" points="${n.slice(0,r+1).join(" ")}"/>
    ${n.map(([o,l],c)=>`<circle class="${c<i?"done":""}" cx="${o}" cy="${l}" r="9"/>`).join("")}
    </svg>`;return`<div class="map ${e?"complete":""}" role="img" aria-label="Across the dunes, green wells, crystal cliffs and salt flats. ${i} of 24 crossings complete.">
    ${a}
    ${n.map(([o,l],c)=>{let h=(c+1)/6-1,u=Number.isInteger(h)&&s.history[h],d=c===r,f=e&&t===c;if(!u&&!d&&!f)return"";let p=f&&!d?We("eye"):d?Tn("pip"):We("camp");return`<span class="point ${f?"viewing":""} ${u?"outpost":""} ${d?"you":""}" style="left:${o/10}%;top:${l/5}%">${p}</span>`}).join("")}
  </div>`}function $w(s){return`<div class="mini-map">${Cm(s)}<div><small>${Xw(s)}</small><strong>${Vi(s.leg)} · ${Qn(s)}</strong></div></div>`}var Zd=class{constructor(e){this.app=e,this.logId=0,this.guideTab=0}header(e,t,n="back",i=""){return`<header class="dialog-title">
      <div><small>${e}</small><h2 id="dialog-title">${t}</h2></div>
      ${i}
      ${n?Ce(n,We(n==="pause"?"settings":"close"),"close small-round",'aria-label="'+(n==="pause"?"Pause menu":"Close")+'"'):""}
    </header>`}markup(e){let t=this.app,{g:n,o:i,forge:r,book:a,recap:o,alternate:l}=t,c=n.w,h=this.header.bind(this),u=a.error?'<p class="warning">'+hm(a.error)+"</p>":"",d,f,p="";switch(e){case"lookout":return c1();case"watch":p="wide",f=h("Outpost trials · Optional","Star Watch")+H1(n,this.paint),d=Ce("back","Back to the well","bronze");break;case"forge":p="wide",f=h("Time paused","The forge","back",os(c.brass))+r.html();break;case"refund":f=h("Workshop","Rebuild the keep")+`<div class="prose"><p>Return all ${zc(c)} grafts and ${c.tech.subarray(90).reduce((g,m)=>g+m,0)} training ranks for ${os(c.spent)}. Your molt, body and journey stay with you. All remaining sockets will hold brass cannons.</p><p>We’ll keep a copy of your current build in the archive.</p></div>`,d=Ce("back","Cancel","subtle")+Ce("rebuild","Refund all","bronze");break;case"pause":case"resume":{let g=e==="resume";if(f=h(g?"Carapace Keep":"Time paused",g?"Welcome back":"At the helm")+$w(c),g&&o){let m=Math.floor(o.elapsed/60);f+=`<div class="recap">
            ${o.repaired?'<p class="warning">The latest save was damaged. We restored the previous crossing.</p>':""}
            ${m?`<p>While you were away · ${m>59?Math.floor(m/60)+"h ":""}${m%60}m</p>
            <b>Foragers brought home ${os(o.income)}</b><p>${o.minutes} min counted at ${n.stat(11)} brass/min. Four-hour cap. No waves passed.</p>`:"<p>Your crossing is safe. Time will start when you resume.</p>"}
          </div>`}f+=u+`<div class="pause-list">
          ${Vn("forge","bolt","Forge")}
          ${Vn("chart","map","Route log")}
          ${Vn("guide","book","Field guide")}
          ${Vn("settings","settings","Settings")}
          ${Vn("saves","export","Saves")}
          ${Vn("credits","heart","Credits")}
          ${Vn("lookout","eye","Lookout · Photo mode","lookout-link")}
        </div>`,d=Ce("restart","New journey","text-btn")+Ce("resume",We("play")+(t.started||g?qw(c):"Begin crossing"),"bronze","data-first");break}case"chart":{p="atlas-dialog";let g=n.stat(10),m=Math.min(24,g)-1,x=this.logId=Math.min(m,Math.max(0,this.logId));if(f=h("Route log · "+n.stat(10)+" clear",c.leg<=24?Qn(c):"Beyond the salt")+Cm(c,!0,x)+`<div class="outposts">
          ${Ww.map((v,y)=>"<span>"+We(c.history[y]?"camp":"lock")+(c.history[y]?v+" · "+no[c.history[y]][0]:"Molt "+(y+1)+" · Crossing "+(y+1)*6)+"</span>").join("")}</div>`,m>=0){let[v,y,b]=to[x];f+=`<div class="leaf-through">
            ${Ce("leaf:-1",We("prev"),"small-round",'aria-label="Previous log entry" '+(x?"":" disabled"))}
            <div><small>Field log · ${Vi(x+1)} / ${Vi(m+1)}</small><h3>${v}</h3></div>
            ${Ce("leaf:1",We("next"),"small-round",'aria-label="Next log entry" '+(x===m?" disabled":""))}
          </div>${Yd(y,b)}`}else f+=Yd("Nima","I’ll write a page each time we reach a well. Twenty-four crossings stand between us and the coast.");c.leg>24&&(f+='<div class="note">'+Qn(c)+" · "+Oc[c.variant]+" · Seed "+c.seed+"</div>"+cs("Caravan pennants")+'<div class="honors">'+Rr.slice(1).map(([v,y,b],E)=>Tn(b)+"<span>"+v+"</span><b>"+c.medals[E]+"</b>").join("")+"</div>");break}case"camp":{p="wide well-dialog";let[g,m,x,v]=D1(c),y=c.contract&&Rr[c.contract],b=c.contract&&c.work===n.stat(26),E=y?b?y[0]+" pennant · +"+n.stat(27)+" brass":"Charter · "+y[1]+" · "+c.work+" / "+n.stat(26):v,S=c.leg%6===0&&c.leg<=18,_=c.leg>=24?"Caravan "+(c.leg-23):Vi(c.leg+1)+" · "+to[c.leg][0];f=h("Well "+Vi(c.leg)+" · "+(S?"A new molt":"Crossing clear"),g,"pause",os(c.brass))+`<div class="campgrid">
          <div class="diary">
            ${Yd(m,x)}
            ${Y1(c)}
            <div class="pro-tip">${We("gem")}<span>${E}</span></div>
            ${c.leg>=24&&c.leg<9999?V1(c):""}
            <div class="camp-tools">${Ce(S?"body":"forge",Tn(S?"pip":"forge")+(S?"Choose body":"Visit forge"),"bronze","data-first")}
              ${Vn(S?"forge":"chart",S?"bolt":"map",S?"Forge":"Route log")}</div>
          </div>
          <div class="trail-side">
            ${Cm(c)}
            ${cs(c.leg>=9999?"Caravan complete":"Next · "+_)}
            ${c.leg>=9999?Ce("restart","Another journey","bronze"):[c.left,c.right].map((w,I)=>{let[R,D,O,N]=L1[w],k=c.leg>=24?'<span class="bonus">'+Rr[n.stat(24+I)][1]+" · +"+n.stat(28)+" brass</span>":"";return Ce("road:"+(I+1),Tn(N)+"<span><strong>"+R+"</strong><span>"+D+"</span><small>"+O+"</small>"+k+"</span>"+We("go"),"road")}).join("")}
          </div></div>`;break}case"failed":{let g=c.escort&&c.missed>c.flare-c.need;f=h("Recovery · "+Qn(c),g?"The line broke":"Catch your breath","pause")+Yd("Oren",g?"We left too many behind. Let’s circle back. Listen for the signal and cast a rescue line.":"Pip’s dug himself in for a rest. The shell mends, and we kept every piece of brass.")+Y1(c)+`<div class="pro-tip">${We("shield")}<p>Retry with full shell and ${Math.min(32,8*(c.retries+1))}% extra protection. Your grafts and brass carry over.</p></div>
          ${cs("Difficulty")+J1(c)}`,d=Vn("forge","bolt","Forge")+Ce("retry",We("reset")+"Try again","bronze","data-first"),c.watch&&(f+=Ce("day","Retry by daylight · End watch","subtle retry-day"));break}case"rain":p="wide ending",f=`<div class="rain-scene"><span>The fourth act · Journey’s end</span></div>
          <div class="epilogue"><h2 id="dialog-title">A place at the table</h2>
          <p>${to[23][2]}</p></div>${Em(c)}`,d=Vn("credits","heart","Credits")+Ce("beyond","Lead a new caravan "+We("go"),"bronze","data-first");break;case"beyond":f=h("After the rain","Endless roads")+'<div class="prose"><p>Keep Pip and all your grafts. Your seed and route choices shape the next landscape and swarm.</p><p>A giant awaits every fifth crossing, with an escort two wells before it. Complete a road’s optional charter for a pennant and extra brass. Your collection is in the route log.</p><p>Try <strong>Star Watch</strong> at a well. Guide the light from all three outposts to unlock new lacquer for Pip.</p></div>',d=Ce("back","Return","subtle")+Ce("continue","Choose a road","bronze");break;case"settings":f=h("Preferences","Settings")+`<section class="settings-group">
            ${cs("Challenge")}
            ${J1(c)}
            ${cs("March speed")}
            ${Rm("speed",Z1.map(g=>g+"×"),i.speed,Z1)}
            ${cs("Audio")}
            ${["music","effects","speech"].map(g=>`<label class="slider"><span>${g}</span><input type="range" min="0" max="100" value="${i[g]}" data-volume="${g}"><output>${i[g]}</output></label>`).join("")}
            <div class="toggles">${K1(i,{mute:"Mute all",captions:"Voice captions"})}</div>
            ${cs("Tools & access")}
            <div class="toggles">${K1(i,{hints:"Scout hints",arcs:"Firing arcs",aimAssist:"Aim snap",numbers:"Hit numbers",contrast:"High contrast",reduced:"Less motion",flashes:"Fewer flashes",lite:"Light graphics"})}</div>
            <p class="help">Aim snap brings taps close to a threat or signal onto its bearing. Light graphics reduces resolution and shadows.</p>
          </section>`,d=Ce("back","Done","bronze");break;case"saves":{let g=a.alternate();f=h("Local logbook","Your journey")+u+`<section class="prose"><h3>${Vi(c.leg)} · ${Qn(c)}</h3>
          ${Em(c)}
          <p>Seed ${c.seed} · ${j1[c.mode]} · ${Math.floor(c.total/1800)} min walked</p>
          <p>This browser saves every six seconds and after each decision. Foragers earn ${n.stat(11)} brass per whole minute away, up to four hours. The battle waits for you.</p></section>
          <div class="pause-list">${Vn("export","export","Export file")+Vn("import","import","Import file")}</div>
          ${cs("Safety copy")}
          <div class="prose"><p>${g?"Crossing "+g.g.w.leg+" · "+$1(g.at):"No backup yet."} Restore a checkpoint or a copy from before a restart, rebuild or import.</p></div>
          <div class="pause-list">${Vn("checkpoint","book","Keep a copy")+Ce("restore",We("reset")+" Restore","dark-btn",g?"":"disabled")}</div>`,d=Ce("restart","New journey","text-btn")+Ce("back","Done","bronze");break}case"confirm":f=h("Replace this crossing","Open a save")+`<div class="prose"><p>${$1(l.at)}</p><h3>${Vi(l.g.w.leg)} · ${Qn(l.g.w)}</h3>
          ${Em(l.g.w)}
          <p>We’ll replace the current local journey. Your current game will move to the archive if saving is available.</p>${u}</div>`,d=Ce("back","Cancel","subtle","data-first")+Ce("replace","Open save","bronze");break;case"restart":f=h("Begin again","New journey")+`<div class="prose"><p>Return to Sunspoke Pass with Pip and a single cannon. We’ll move this journey to the archive. Export it now for a permanent copy.</p>${u}
            <label class="seed">Route seed <input id="seed" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="10" placeholder="Random" value=""></label>
            <p class="help">Enter a number from 1 to 2,000,000,000 to replay a route.</p>
            ${Vn("export","export","Export this game")}</div>`,d=Ce("back","Cancel","subtle","data-first")+Ce("new","Start over","bronze");break;case"guide":{let g=["Controls","Tactics","Wildlife"];f=h("Captain’s handbook","Field guide")+Rm("guideTab",g,this.guideTab)+[Yw,Zw,Jw][this.guideTab](),d=Ce("back","Done","bronze");break}case"credits":f=h("An original game by nearbycoder","Carapace Keep")+`<section class="prose credits">
            <div class="crew-pair">${as("Nima")+as("Oren")}</div>
            ${cs("The caravan")}
            <p>Nima · Scout & narrator<br>Oren · Engineer<br>Pip · Himself</p>
            <p>Design, code, story, art direction & production<br><strong>nearbycoder with Codex</strong></p>
            <p>Illustrations · OpenAI ImageGen<br>Original music, voices & foley · Sound<br>3D diorama · Three.js<br>Simulation · Blood & WebAssembly</p>
            <p class="help">Six Footfalls · Crown of Thorns · Silt and Starlight</p>
            ${o1}
            <p>For everyone who saved a seat.</p>
            <div class="links"><a href="../">Home</a><a href="https://github.com/nearbycoder/carapace-keep" target="_blank" rel="noopener">Source & credits</a><a href="https://buymeacoffee.com/nearbycoder" target="_blank" rel="noopener">Support</a></div></section>`,d=Ce("back","Back","bronze");break}return`<section class="dialog ${p} ${e}" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabindex="-1">
      <div class="pane">${f}${d?"<footer>"+d+"</footer>":""}</div>
    </section>`}};function J1(s){return Rm("mode",j1,s.mode)+'<p class="help">'+["Balanced waves. Every upgrade and route is available.","45% less incoming damage, wider arcs and easier rescues.","45% harder hits. 30% more base health for attackers."][s.mode]+"</p>"}function K1(s,e){return Object.entries(e).map(([t,n])=>Ce("toggle:"+t,n+" <span><i></i></span>","toggle",'role="switch" aria-checked="'+s[t]+'"')).join("")}function Yw(){return`<div class="guide-page"><p>Tap anywhere on the field to aim. Hold either arrow to spin. Weapons fire automatically.</p>
    <table><thead><tr><th>Action</th><th>Keys</th><th>Controller</th></tr></thead><tbody>${[["Aim","A D or ← →","Left stick"],["Rotate","A D or ← →","LB / RB"],["Wing vent","V","X"],["Pulse","Space","A"],["Rescue","R","Y"],["Auto aim","H","R3"],["Forge","F","B"],["Pause","Esc / P","Start"],["Map","G","View"],["Mute","M","Settings"],["Navigate","Tab / arrows","D-pad"],["Confirm","Enter","A"],["Back","Esc","B"]].map(([s,e,t])=>"<tr><td>"+s+"</td><td>"+e+"</td><td>"+t+"</td></tr>").join("")}</tbody></table>
    <p>Touch or click the upper corners to open the map, settings or forge. Sound starts with a click, tap or key press. If your browser blocks controller audio, tap once to enable it.</p></div>`}function Zw(){return'<div class="guide-page">'+U1.map(([s,e])=>"<h3>"+s+"</h3><p>"+e+"</p>").join("")+"</div>"}function Jw(){return'<div class="guide-page">'+[["Skitter & outrider","The little red runners follow a direct line. Outriders curve sideways. Aim for the center of a pack to set up a ricochet."],["Plated ram","Knock off its armor with Gate Cracker or coat it in sap with Perfume Still."],["Spitter","Hangs back to fire at range. Threat Ledger helps the helm pick it out."],["Diver","A fin tracks its position under the sand. Hit it with a pulse or wait for it to surface."],["Nest","Releases two hatchlings when broken. Keep a second firing arc nearby."],["Sailwing","Weaves through the air. A hive covers the sky from any bearing."],["Cinder & comet","A burning husk races for the shell. Interrupt it before impact."],["Giant","The bright limbs are targets. Break the guard before the next blow. Some giants can regrow joints."]].map(([s,e])=>"<h3>"+s+"</h3><p>"+e+"</p>").join("")+"</div>"}var so="carapace-keep:v1",Pm=so+":previous",ev=so+":archive",tv=so+":settings",Kw={music:58,effects:74,speech:86,mute:!1,captions:!0,reduced:!1,flashes:!1,numbers:!0,contrast:!1,arcs:!0,lite:!1,speed:1,hints:!0,aimAssist:!1};function nv(s){let e=2166136261;for(let t=0;t<s.length;t++)e=Math.imul(e^s.charCodeAt(t),16777619);return(e>>>0).toString(16).padStart(8,"0")}function Im(s,e=Date.now()){if(!s.valid())throw Error("The current crossing could not be verified.");let t={format:"Carapace Keep",version:1,at:e,world:s.snapshot()};return JSON.stringify({...t,check:nv(JSON.stringify(t))})}function Jd(s,e){if(!e||typeof e!="string"||e.length>95e3)throw Error("Select a Carapace Keep save file under 95 KB.");let t;try{t=JSON.parse(e)}catch{throw Error("This file is not valid JSON.")}let{format:n,version:i,at:r,world:a}=t||{};if(n!=="Carapace Keep"||i!==1)throw Error("This is not a supported Carapace Keep save.");if(!Number.isSafeInteger(r)||r<=0||r>864e13)throw Error("This save has an invalid date.");if(t.check!==nv(JSON.stringify({format:n,version:i,at:r,world:a})))throw Error("This save is incomplete or has changed. The original game is safe.");let o=new us(s);if(!o.restore(a))throw Error("The crossing or grafts failed validation. The original game is safe.");return{at:r,g:o}}function iv(s,e=!1){let t={...Kw,reduced:e,flashes:e};try{let n=JSON.parse(s.getItem(tv));for(let[i,r]of Object.entries(t))typeof n?.[i]==typeof r&&(typeof r=="number"&&(!Number.isFinite(n[i])||n[i]<0||n[i]>100)||i==="speed"&&![.5,1,1.5,2].includes(n[i])||(t[i]=n[i]))}catch{}return t}function sv(s,e){try{return s.setItem(tv,JSON.stringify(e)),!0}catch{return!1}}var Kd=class{constructor(e,t){this.module=e,this.storage=t,this.error="",this.frozen=!1,this.revision=null}read(e){try{return this.storage.getItem(e)}catch{return this.error="Local saving is unavailable. Export a file before leaving.",null}}open(e,t=Date.now()){let n=this.revision=this.read(so),i=this.read(Pm);for(let r of[n,i])if(r)try{let{at:a,g:o}=Jd(this.module,r);if(!e.restore(o.snapshot()))continue;let l=Math.max(0,Math.floor((t-a)/1e3)),c=e.offline(l),h={elapsed:l,minutes:Math.min(240,Math.floor(l/60)),income:c,repaired:r!==n};return(h.repaired||c>0)&&this.save(e,!0,h.repaired),h}catch{}return(n||i)&&(this.frozen=!0,this.error="Both autosaves are unreadable. Import a file or confirm a new journey to replace them."),null}save(e,t=!1,n=!1){if(this.frozen&&!t)return!1;try{let i=Im(e),r=this.read(so);return!t&&r!==this.revision?(this.frozen=!0,this.error="Another tab saved a different crossing. Reload to use it, or export this game first.",!1):(r&&!n&&this.storage.setItem(Pm,r),this.storage.setItem(so,i),this.revision=i,this.error="",this.frozen=!1,!0)}catch{return this.error="Could not save locally. Export a file to keep this crossing.",!1}}checkpoint(e){try{return this.storage.setItem(ev,Im(e)),!0}catch{return!1}}alternate(){for(let e of[ev,Pm]){let t=this.read(e);try{if(t)return Jd(this.module,t)}catch{}}return null}replace(e,t){if(!t.valid())return!1;let n=e.snapshot();if(!e.restore(t.snapshot()))return!1;try{let i=new us(this.module);i.restore(n)&&this.checkpoint(i)}catch{}return this.save(e,!0),!0}};function rv(s){let e=URL.createObjectURL(new Blob([Im(s)],{type:"application/json"})),t=document.createElement("a");t.href=e,t.download="Carapace-Keep-"+String(s.w.leg).padStart(2,"0")+"-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),4e3)}var nn=s=>document.getElementById(s),av=()=>1+Math.floor(Math.random()*1999999999),Lm=[.5,1,1.5,2],ov=1/30,Dm=class{constructor(e,t){this.module=e,this.storage=t,this.g=new us(e,av()),this.o=iv(t,matchMedia("(prefers-reduced-motion: reduce)").matches);try{this.o.fruit=t.getItem("carapace-keep:fruit")==="1"}catch{}this.book=new Kd(e,t),this.recap=this.book.open(this.g),this.started=!!this.recap,this.stack=[],this.bank=0,this.clock=0,this.saveIn=6,this.lastAt=null,this.spoken=new Set,this.scene=new Vd(nn("scene"),nn("fx"),this.g,this.o),this.sound=new Hd(this.o,n=>this.hud.caption(n)),this.scene.lookout=this.lens=new Ed(this),this.hud=new Wd(this),this.input=new Xd(this),this.panels=new Zd(this),this.forge=new $d(this.g),this.apply(),this.draw(),this.saveNote(),this.bind(),this.recap&&this.open("resume"),this.book.frozen&&this.open("saves"),nn("loading").hidden=!0,this.g.drain(()=>{}),this.frame=n=>{this.update(n),requestAnimationFrame(this.frame)},requestAnimationFrame(this.frame)}get w(){return this.g.w}get modal(){return this.stack.at(-1)?.name}bind(){window.addEventListener("resize",()=>{this.scene.resize(),this.draw()}),document.addEventListener("visibilitychange",()=>document.hidden?this.sleep():this.wake()),window.addEventListener("pagehide",()=>this.sleep()),window.addEventListener("pageshow",()=>this.wake()),window.addEventListener("storage",e=>{e.key==="carapace-keep:v1"&&e.newValue!==this.book.revision&&(this.book.frozen=!0,this.book.error="Another tab saved this game. Reload for that copy, or export your progress.",this.pause(),this.saveNote(),this.toast(this.book.error,5e3))}),this.scene.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.pause(),this.save(),this.toast("Graphics paused. Waiting for the display to recover.",6e3)}),this.scene.canvas.addEventListener("webglcontextrestored",()=>{this.scene.resize(),this.draw(),this.toast("Display restored")}),nn("load-save").addEventListener("change",async e=>{let t=e.target.files[0];if(t){e.target.value="";try{if(t.size>95e3)throw Error("Select a Carapace Keep file under 95 KB.");this.alternate=Jd(this.module,await t.text()),this.open("confirm")}catch(n){this.toast(n.message,4800)}}})}sleep(){this.asleep||(this.modal==="lookout"&&this.back(),this.asleep=Date.now(),this.input.reset(),this.lastAt=null,this.sound.suspend(),this.started&&(this.modal||this.open("pause"),this.save()))}wake(){if(this.lastAt=null,!this.asleep||document.hidden)return;let e=Math.max(0,Math.floor((Date.now()-this.asleep)/1e3));if(this.asleep=null,this.sound.wake(),this.started&&e>=60&&!this.book.frozen){let t=this.g.offline(e);this.recap={elapsed:e,minutes:Math.min(240,Math.floor(e/60)),income:t},this.save(),this.stack.length=0,this.open("resume")}}save(){!this.started||this.book.frozen||(this.book.save(this.g),this.saveIn=6,this.saveNote())}saveNote(){let e=nn("autosave");e.textContent=this.book.error,e.hidden=!this.book.error}apply(){for(let e of["contrast","reduced","flashes","lite"])nn("app").classList.toggle(e,this.o[e]);this.sound.apply(),this.hud.refresh()}commitOptions(){sv(this.storage,this.o),this.apply()}toast(e,t=2150){let n=nn("message");clearTimeout(this.toastTimer),n.textContent=e,n.classList.add("shown"),this.toastTimer=setTimeout(()=>n.classList.remove("shown"),t)}draw(e=0){let t=nn("portrait"),n=this.scene;if(n.update(e,this.modal==="watch"?{lacquer:this.panels.paint}:t?this.forge.preview:null),t){let i=945*n.ratio*n.pixel;t.getContext("2d").drawImage(n.canvas,(n.canvas.width-i)/2,(n.canvas.height-i)/2-45*n.ratio*n.pixel,i,i,0,0,t.width,t.height)}}speak(e,t=!1,n=!0){!t&&(this.sound.duck||this.clock<(this.nextCall||0))||n&&this.spoken.has(e)||(this.spoken.add(e),this.nextCall=this.clock+(this.w.leg===1?6.2:11),this.sound.say(e,t))}score(){let e=this.w;this.sound.music(e.phase?"watering-hole":e.escort||e.boss_type&&e.wave===e.waves||e.leg===23?"tempest":"march")}drain(){let e=this.w;this.g.drain(t=>{this.scene.event(t),this.sound.event(t),e.phase===0&&(t.kind===1&&t.power>0&&e.tick>160&&this.speak("bounce"),t.kind===13&&e.leg<=2&&this.speak("signal"),t.kind===14&&this.speak("welcome"),t.kind===17&&this.speak("hot",!1,!1),t.kind===18&&!t.power&&(this.score(),this.speak("joints",!0,!1)),t.kind===25&&t.power>1&&(this.toast("Wave "+t.power+" of "+t.detail,1400),e.leg===1&&this.speak("turn")),t.kind===27&&e.leg%3===1&&this.speak("brace",!1,!1),t.kind===28&&t.detail&&this.toast("Gust blocked · +8 brass · +5 barrier"),t.kind===21&&this.toast("Last Lantern · Shell restored"),t.kind===31&&this.toast("Mirror fire · +"+t.power+" brass · +20 barrier"),t.kind===32&&this.toast("Star lost · The watch continues"))}),!e.tech[0]&&e.leg===1&&this.g.status(0)===0&&!this.spoken.has("brass")&&(this.speak("brass",!0),this.toast("Second cannon ready · Open the forge",3800))}start(){if(this.modal||this.w.phase!==0)return;let e=!this.started;this.started=!0,this.hud.refresh(),this.score(),e&&(this.g.drain(()=>{}),this.speak("pip",!0),this.save())}update(e){if(this.input.poll(e),this.asleep||document.hidden){this.lastAt=null;return}let t=this.lastAt===null?0:Math.min(.175,Math.max(0,(e-this.lastAt)/1e3));if(this.lastAt=e,this.modal){this.lens.active&&(!this.lens.freeze||this.lens.drift||this.lens.drag)&&this.draw(t);return}if(!this.started){!this.o.reduced&&(!this.idle||e-this.idle>=1e3/30)&&(this.draw(Math.min(.05,(e-(this.idle||e))/1e3)),this.idle=e);return}this.clock+=t;let n=t*this.o.speed;this.bank+=n,this.saveIn-=t;let i=!1;for(;this.bank>=ov-1e-9;){this.bank-=ov;let r=this.g.step(this.input.turn);if(i||(i=!!this.w.spin),this.drain(),r){this.bank=0;break}}i&&this.sound.fx("ratchet",this.w.manual?.36:.17,.135,0,0,.15),this.draw(n),this.hud.refresh(),this.w.phase?this.arrive():this.saveIn<=0&&this.save()}arrive(){let e=this.w;if(this.save(),this.score(),this.basePanel(),e.phase===3)this.speak("rain",!0,!1);else if(e.phase===2)this.speak("patch",!0,!1);else{let t={1:"walking",6:"town",12:"town",13:"tracks",18:"cradles",21:"table"};t[e.leg]&&this.speak(t[e.leg],!0,!1)}}depart(e){this.g.choose(e)&&(this.started=!0,this.bank=0,this.scene.effects.clear(),this.g.drain(()=>{}),this.save(),this.basePanel(),this.score(),!this.w.phase&&(this.w.escort?this.speak("bridges",!0,!1):this.toast(Qn(this.w)+(this.w.variant?" · "+Oc[this.w.variant]:""))))}pause(){this.modal||(this.save(),this.open("pause"))}basePanel(){this.stack.length=0;let e=["","camp","failed","rain"][this.w.phase];e?this.open(e):this.returnToGame()}returnToGame(){this.stack.length=0,nn("veil").hidden=!0,nn("veil").replaceChildren(),nn("app").classList.remove("modal"),nn("hud").inert=!1,this.input.reset(),this.lastAt=null,this.draw(),this.hud.refresh(),this.score(),this.started&&this.start(),this.input.source==="keys"?nn("scene").focus({preventScroll:!0}):document.activeElement?.matches("button")&&document.activeElement.blur()}open(e){if(this.stack.length){let t=this.stack.at(-1);t.focus=document.activeElement?.dataset?.do,t.scroll=document.querySelector(".pane")?.scrollTop}this.sound.stopVoice(),this.input.reset(),e==="chart"&&(this.panels.logId=Math.min(23,this.g.stat(10)-1)),e==="guide"&&(this.panels.guideTab=0),e==="forge"&&(this.forge.tab=0,this.forge.type=null),this.stack.push({name:e}),this.render(null,0)}render(e,t){let n=nn("veil"),i=t??document.querySelector(".pane")?.scrollTop??0;n.hidden=!1,nn("app").classList.add("modal"),nn("hud").inert=!0,n.innerHTML=this.panels.markup(this.modal);let r=n.querySelector(".pane");r.scrollTop=i;let a=n.querySelector("[data-first],.active:not(:disabled)")||n.querySelector("button:not(:disabled)")||r.parentElement,o=e&&[...n.querySelectorAll("[data-do]:not(:disabled)")].find(c=>c.dataset.do===e),l=o||a;this.input.source==="touch"?r.parentElement.focus({preventScroll:!0}):(l.focus({preventScroll:!0}),o&&l.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"})),(this.modal==="forge"||this.modal==="watch")&&this.draw(),this.modal==="lookout"&&this.lens.enter(),this.hud.refresh()}back(){let e=this.modal;if(!e){this.pause();return}if(e==="lookout"&&this.lens.leave(),["rain","failed","camp"].includes(e))return this.open("pause");if(this.stack.length>1){this.stack.pop();let t=this.stack.at(-1);this.render(t.focus,t.scroll)}else e==="resume"?this.basePanel():this.basePanel()}aim(e){this.modal||(this.started||this.start(),this.g.action(1,e))}purchase(e){let t=this.g,n=this.w,i=this.forge;if(!t.buy(e))return;this.drain(),this.save();let r=vn[e].name,a=e===10?"wheel":e===70?"forest":e===0?"bolted":"";a&&this.speak(a,!0),this.toast(r+(e>=90?" · Rank "+n.tech[e]:" fitted"));let o;if(i.tab===0){let l=i.picks().find(c=>t.status(c)===0);o=l===void 0?"back":"buy:"+l}else o=t.status(e)===0?"buy:"+e:"node:"+e;this.render(o)}changeGame(e){if(!this.book.replace(this.g,e))return this.toast("A valid crossing is required.");this.started=!0,this.recap=null,this.spoken.clear(),this.forge.reset(),this.sound.stopVoice(),this.bank=0,this.clock=0,this.nextCall=0,this.scene.travel=this.w.total*79/30,this.scene.time=this.w.total/30,this.scene.effects.clear(),this.saveNote(),this.hud.refresh(),this.basePanel(),this.score(),!this.w.tick&&this.w.leg===1&&this.speak("pip",!0)}do(e){let[t,n]=e.split(":"),i=Number(n),{g:r,w:a,sound:o,forge:l}=this,c=this.modal;switch(c&&!["buy","spin","toggle","mount","aspect"].includes(t)&&o.fx("lock",.23,.05),t){case"start":this.start();return;case"use":if(this.start(),!r.action(i)){let h=[0,0,a.vent,a.pulse,a.recall][i];this.toast(h?"Ready in "+Math.ceil(h/30)+"s":"Rescue when the green SOS appears",1250)}this.drain();return;case"spin":this.aim((360+a.bearing+18*i)%360);return;case"helm":r.action(5)?(o.fx("ratchet"),this.toast(a.pilot?"Automatic aim · Turn to override":"Manual aim"),this.save()):this.toast("Fit Clockwork Helm at the forge");return;case"pip":o.fx("pip",.77,1),this.scene.greet?.(),this.speak("pip",!0,!1);return;case"pause":c?this.open("pause"):this.pause();return;case"back":this.back();return;case"resume":this.basePanel(),this.started||this.start();return;case"body":this.open("forge"),l.tab=3,this.render("aspect:"+a.aspect);return;case"lens":this.lens.command(n);return;case"watch":this.panels.paint=a.lacquer,this.open("watch");return;case"vigil":r.action(7,i)&&this.save();break;case"dye":this.panels.paint=i,r.action(8,i)&&(o.fx("build",.54),this.save());break;case"day":this.depart(3);return;case"lookout":case"chart":case"guide":case"settings":case"saves":case"credits":case"forge":case"refund":case"restart":case"beyond":t==="forge"&&o.fx("lock",.5,.08),this.open(t);return;case"mode":r.action(6,i),this.save(),this.draw();break;case"speed":this.o.speed=n?i:Lm[(Lm.indexOf(this.o.speed)+1)%Lm.length],this.commitOptions();break;case"mute":case"toggle":{let h=n||"mute";this.o[h]=!this.o[h],h==="captions"&&!this.o.captions&&this.hud.caption(null),h==="mute"&&!this.o.mute&&o.unlock(),this.commitOptions(),h==="lite"&&this.scene.resize(),this.draw();break}case"tab":l.tab=i,this.render(e,0);return;case"branch":l.branch(i);break;case"node":l.inspect(i),this.render(e),(this.input.source==="touch"||!document.activeElement.matches(":focus-visible"))&&document.querySelector(".details")?.scrollIntoView({block:"nearest",behavior:"instant"});return;case"peg":l.slot=i,l.type=null;break;case"weapon":l.type=i;break;case"mount":r.mount(l.slot,l.type)&&(o.fx("build",.58),this.toast(io[l.type][0]+" equipped"),this.save(),l.type=null),this.render("peg:"+l.slot);return;case"aspect":r.aspect(i)&&(o.fx("build",.62),this.save(),this.toast(no[i][0]+" · Body changed"));break;case"bulk":{let{count:h,cost:u}=r.training(i,30,!0);h&&(this.drain(),this.save(),this.toast(vn[i].name+" · +"+h+" ranks for "+u+" brass"),this.render("node:"+i));return}case"buy":this.purchase(i);return;case"rebuild":this.book.checkpoint(r),this.toast("Returned "+r.refund()+" brass"),this.save(),l.reset(),this.back();return;case"leaf":this.panels.logId+=i;break;case"guideTab":this.panels.guideTab=i;break;case"road":this.depart(i);return;case"continue":case"retry":this.depart(0);return;case"checkpoint":this.toast(this.book.checkpoint(r)?"Copy archived":"Storage unavailable. Export this crossing.");break;case"restore":this.alternate=this.book.alternate(),this.alternate?this.open("confirm"):this.toast("No valid backup found");return;case"export":try{rv(r)}catch(h){this.toast(h.message)}return;case"import":nn("load-save").click();return;case"replace":this.changeGame(this.alternate.g);return;case"new":{let h=nn("seed").value.trim();if(h&&(!/^\d+$/.test(h)||+h<1||+h>2e9))return this.toast("Choose a seed from 1 to 2,000,000,000");this.changeGame(new us(this.module,+h||av(),a.mode));return}}c?this.render(e):this.hud.refresh()}};async function jw(){let s=await fetch("game.wasm");if(!s.ok)throw Error("The walking engine did not load.");let e=await WebAssembly.compile(await s.arrayBuffer()),t;try{t=window.localStorage}catch{}new Dm(e,t)}jw().catch(s=>{console.error("Carapace Keep",s),nn("load-copy").innerHTML='Couldn’t start the crossing. Please check your connection and enable WebGL 2 and WebAssembly. <a href="./">Retry</a> · <a href="../">Home</a>'});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
